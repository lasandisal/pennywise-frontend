import { useState, type FormEvent } from 'react'

import { useCurrency } from '../context/CurrencyContext'
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  type Transaction,
  type TransactionType,
} from '../types'
import { formatDate, toDateInputValue } from '../utils/formatDate'
import { isValidAmount, toMinor } from '../utils/money'
import { InkButton, PaperCard, StickyNote, WaxSeal } from './ui'

interface TransactionFormProps {
  /** When present the card switches to "correct this entry" mode. */
  editing?: Transaction | null
  onSubmit: (input: {
    type: TransactionType
    amountMinor: number
    currency: string
    category: string
    description?: string
    date: string
  }) => Promise<boolean>
  onCancelEdit?: () => void
  saving: boolean
}

interface FormState {
  type: TransactionType
  amount: string
  category: string
  description: string
  date: string
}

function blankState(type: TransactionType): FormState {
  return {
    type,
    amount: '',
    category: type === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0],
    description: '',
    date: toDateInputValue(new Date()),
  }
}

/** Load an already-pinned entry into the form. */
function stateFromTransaction(entry: Transaction): FormState {
  return {
    type: entry.type,
    // Major units for the input box - the only place a decimal appears.
    amount: (entry.amountMinor / 100).toFixed(2),
    category: entry.category,
    description: entry.description ?? '',
    date: toDateInputValue(new Date(entry.date)),
  }
}

/**
 * Pin a new entry - or, when `editing` is set, correct one already pinned.
 *
 * The parent gives this component a `key` that changes with the entry under edit, so
 * switching targets remounts it with fresh state instead of needing an effect to sync
 * props into state after the first paint.
 */
export function TransactionForm({
  editing,
  onSubmit,
  onCancelEdit,
  saving,
}: TransactionFormProps) {
  const { options, display } = useCurrency()
  const [state, setState] = useState<FormState>(() =>
    editing ? stateFromTransaction(editing) : blankState('expense'),
  )
  const [touched, setTouched] = useState(false)

  const categories: readonly string[] =
    state.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES

  const amountError = touched && state.amount !== '' && !isValidAmount(state.amount)
  const categoryUnknown = !categories.includes(state.category)

  function switchType(next: TransactionType) {
    setState((current) => ({
      ...current,
      type: next,
      // Keep the category valid for the new direction.
      category: next === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0],
    }))
  }

  async function submit() {
    setTouched(true)

    if (!isValidAmount(state.amount) || categoryUnknown) {
      return
    }

    const ok = await onSubmit({
      type: state.type,
      // Typed decimal becomes exact integer cents, before it leaves the browser.
      amountMinor: toMinor(Number(state.amount)),
      currency: display,
      category: state.category,
      description: state.description.trim() || undefined,
      // The API insists on an ISO datetime WITH an offset.
      date: new Date(`${state.date}T12:00:00`).toISOString(),
    })

    if (ok && !editing) {
      setState(blankState(state.type))
      setTouched(false)
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    void submit()
  }

  return (
    <PaperCard
      tilt={editing ? 0.5 : -0.4}
      tape={editing ? 'rust' : 'mustard'}
      tapePosition="top-left"
      tapeLabel={editing ? 'correcting' : 'new entry'}
      className="p-5 sm:p-6"
    >
      <h2 className="font-display text-xl font-bold text-ink">
        {editing ? 'Correct this entry' : 'Pin a new entry'}
      </h2>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
        {/* income / expense toggle */}
        <fieldset>
          <legend className="mb-1.5 font-hand text-lg text-dusty-text">
            what kind of entry?
          </legend>

          <div className="flex gap-3">
            {(['expense', 'income'] as const).map((option) => {
              const selected = state.type === option

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => switchType(option)}
                  aria-pressed={selected}
                  className={`flex-1 border-2 border-dashed px-3 py-2 text-sm transition-colors ${
                    selected
                      ? option === 'income'
                        ? 'border-sage bg-sage/15 text-sage-text'
                        : 'border-rust bg-rust/15 text-rust-text'
                      : 'border-ink/25 text-ink-soft hover:border-ink/45'
                  }`}
                >
                  <span aria-hidden="true" className="mr-1">
                    {option === 'income' ? '↑' : '↓'}
                  </span>
                  {option === 'income' ? 'Money in' : 'Money out'}
                </button>
              )
            })}
          </div>
        </fieldset>

        {/* amount */}
        <div>
          <label
            htmlFor="amount"
            className="mb-1 block font-hand text-lg text-dusty-text"
          >
            how much?
          </label>

          <div className="flex items-baseline gap-2">
            <span className="font-body text-lg text-ink-soft">
              {options[display].symbol}
            </span>

            <input
              id="amount"
              name="amount"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              placeholder="0.00"
              value={state.amount}
              onChange={(event) =>
                setState((current) => ({ ...current, amount: event.target.value }))
              }
              aria-invalid={Boolean(amountError)}
              aria-describedby={amountError ? 'amount-error' : undefined}
              className="ink-input tabular"
            />
          </div>

          {amountError ? (
            <p
              id="amount-error"
              role="alert"
              className="mt-1 font-hand text-base text-rust-text"
            >
              enter an amount greater than zero
            </p>
          ) : null}
        </div>

        {/* category + date */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="category"
              className="mb-1 block font-hand text-lg text-dusty-text"
            >
              which category?
            </label>

            <select
              id="category"
              name="category"
              value={state.category}
              onChange={(event) =>
                setState((current) => ({ ...current, category: event.target.value }))
              }
              className="ink-input ink-select"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="date"
              className="mb-1 block font-hand text-lg text-dusty-text"
            >
              which day?
            </label>

            <input
              id="date"
              name="date"
              type="date"
              value={state.date}
              onChange={(event) =>
                setState((current) => ({ ...current, date: event.target.value }))
              }
              className="ink-input tabular"
            />
          </div>
        </div>

        {/* note */}
        <div>
          <label
            htmlFor="description"
            className="mb-1 block font-hand text-lg text-dusty-text"
          >
            a note for later? (optional)
          </label>

          <input
            id="description"
            name="description"
            type="text"
            maxLength={500}
            placeholder="Sunday market"
            value={state.description}
            onChange={(event) =>
              setState((current) => ({ ...current, description: event.target.value }))
            }
            className="ink-input"
          />
        </div>

        {/* actions */}
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <WaxSeal
            onClick={() => void submit()}
            disabled={saving}
            title={editing ? 'Save the corrected entry' : 'Pin it to the ledger'}
            label={editing ? 'Save' : 'Pin'}
          />

          <InkButton variant="primary" type="submit" disabled={saving}>
            {editing ? 'Save correction' : 'Add to the ledger'}
          </InkButton>

          {editing && onCancelEdit ? (
            <InkButton onClick={onCancelEdit} disabled={saving}>
              Leave it as it was
            </InkButton>
          ) : null}

          {saving ? (
            <span className="font-hand text-lg text-dusty-text">pinning…</span>
          ) : null}
        </div>
      </form>

      {state.type === 'income' ? (
        <div className="mt-5">
          <StickyNote label="good to know" tone="info">
            Income entries join the month&apos;s total straight away, so the balance
            updates as soon as this is pinned.
          </StickyNote>
        </div>
      ) : null}

      {editing ? (
        <p className="mt-4 border-t border-dashed border-ink/20 pt-3 text-xs text-ink-soft/80">
          Correcting {formatDate(editing.date)}. The owner of this entry stays the same
          - it is always read from your token, never from the form.
        </p>
      ) : null}
    </PaperCard>
  )
}