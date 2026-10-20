import { useMemo } from 'react'

import { useCurrency } from '../context/CurrencyContext'
import type { Investment, InvestmentKind } from '../types'
import { formatShortDate } from '../utils/formatDate'
import { EmptyState, InkButton, PaperCard, Stamp } from './ui'

const KIND_TONE: Record<InvestmentKind, 'sage' | 'mustard' | 'dusty' | 'rust'> = {
  savings: 'sage',
  fund: 'mustard',
  stock: 'dusty',
  other: 'rust',
}

const KIND_LABEL: Record<InvestmentKind, string> = {
  savings: 'savings',
  fund: 'fund',
  stock: 'stock',
  other: 'other',
}

interface VaultPageProps {
  holdings: Investment[]
  loading: boolean
  saving: boolean
  editingId: string | null
  onEdit: (holding: Investment) => void
  onCancelEdit: () => void
  onDelete: (holding: Investment) => void
}

export function VaultPage({
  holdings,
  loading,
  saving,
  editingId,
  onEdit,
  onCancelEdit,
  onDelete,
}: VaultPageProps) {
  const { convert, money, format } = useCurrency()

  const totals = useMemo(() => {
    let cost = 0
    let current = 0

    for (const holding of holdings) {
      cost += convert(holding.amountMinor, holding.currency)
      current += convert(holding.currentMinor, holding.currency)
    }

    return { cost, current, gain: current - cost }
  }, [holdings, convert])

  const gainPositive = totals.gain >= 0

  return (
    <section className="flex flex-col gap-8">
      <PaperCard tilt={-0.5} tape="sage" tapePosition="top-left" tapeLabel="vault" className="p-5 sm:p-7">
        <p className="font-hand text-xl text-dusty-text">Pressed into the vault</p>

        <p className="tabular mt-1 text-4xl font-black text-sage-text sm:text-5xl">
          {format(totals.current)}
        </p>

        <p className="mt-1 text-sm text-ink-soft">
          what it is worth now · {holdings.length}{' '}
          {holdings.length === 1 ? 'holding' : 'holdings'}
        </p>

        <hr className="dotted-rule my-5" />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="font-hand text-lg text-dusty-text">Put in</p>
            <p className="tabular text-2xl font-bold text-ink">{format(totals.cost)}</p>
          </div>
          <div>
            <p className="font-hand text-lg text-dusty-text">
              {gainPositive ? 'Grown by' : 'Shrunken by'}
            </p>
            <p
              className={`tabular text-2xl font-bold ${
                gainPositive ? 'text-sage-text' : 'text-rust-text'
              }`}
            >
              {format(Math.abs(totals.gain))}
            </p>
          </div>
        </div>
      </PaperCard>

      {loading ? (
        <p className="py-6 text-center font-hand text-xl text-ink-soft/70">
          opening the vault…
        </p>
      ) : holdings.length === 0 ? (
        <PaperCard tilt={0.4} className="p-2">
          <EmptyState
            message="The vault is empty."
            caption="Press a savings pot, a fund or a stock into the margin."
          />
        </PaperCard>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {holdings.map((holding) => {
            const editing = editingId === holding._id

            return (
              <li key={holding._id}>
                <PaperCard
                  tilt={(holding._id.charCodeAt(0) % 3) - 1}
                  tape={KIND_TONE[holding.kind]}
                  tapePosition="top-right"
                  tapeLabel={KIND_LABEL[holding.kind]}
                  className="p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Stamp tone={KIND_TONE[holding.kind]}>{holding.kind}</Stamp>
                      <p className="mt-2 truncate font-display text-lg font-bold text-ink">
                        {holding.name}
                      </p>
                      {holding.note ? (
                        <p className="truncate text-sm text-ink-soft">{holding.note}</p>
                      ) : null}
                      <p className="text-xs text-ink-soft/70">
                        opened {formatShortDate(holding.openedAt)}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="tabular text-lg font-bold text-sage-text">
                        {money(holding.currentMinor, holding.currency)}
                      </p>
                      <p className="text-xs text-ink-soft">
                        put in {money(holding.amountMinor, holding.currency)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {editing ? (
                      <InkButton onClick={onCancelEdit} disabled={saving} className="text-xs">
                        Leave it
                      </InkButton>
                    ) : (
                      <InkButton
                        onClick={() => onEdit(holding)}
                        disabled={saving}
                        className="text-xs"
                      >
                        Correct
                      </InkButton>
                    )}
                    <InkButton
                      onClick={() => onDelete(holding)}
                      disabled={saving}
                      className="text-xs"
                    >
                      Tear out
                    </InkButton>
                  </div>
                </PaperCard>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
