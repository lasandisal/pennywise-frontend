import { useCallback, useState } from 'react'

import { AuthProvider, useAuth } from './context/AuthContext'
import { CurrencyProvider, useCurrency } from './context/CurrencyContext'
import { useMonthLedger } from './hooks/useMonthLedger'
import { useVault } from './hooks/useVault'
import { useStickers } from './hooks/useStickers'
import { AuthCard } from './pages/AuthCard'
import { SettingsPage } from './pages/SettingsPage'
import { PageShell, type ViewName } from './components/layout/PageShell'
import { Dashboard } from './components/Dashboard'
import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'
import { ReceiptClip } from './components/ReceiptClip'
import { VoiceClip } from './components/VoiceClip'
import { InvestmentForm } from './components/InvestmentForm'
import { VaultPage } from './components/VaultPage'
import { Visualizer } from './components/Visualizer'
import { StickyNote } from './components/ui'
import { formatMonthTitle, toDateInputValue } from './utils/formatDate'
import { toCurrencyCode } from './utils/money'
import type {
  CreateInvestmentInput,
  CreateTransactionInput,
  Investment,
  ReceiptDraft,
  Transaction,
} from './types'

/** The shape a receipt reading hands to the form. */
type FormPrefill = NonNullable<
  React.ComponentProps<typeof TransactionForm>['prefill']
>

/** The month stepper — flip back through earlier months like pages. */
function MonthStepper({
  title,
  onPrevious,
  onNext,
  onToday,
  disabled,
}: {
  title: string
  onPrevious: () => void
  onNext: () => void
  onToday: () => void
  disabled: boolean
}) {
  return (
    <div className="flex flex-nowrap items-center justify-center gap-2 xl:justify-end">
      <button
        type="button"
        onClick={onPrevious}
        disabled={disabled}
        aria-label="Previous month"
        className="ink-btn shrink-0 whitespace-nowrap px-2.5 py-1 text-xs disabled:opacity-40 sm:text-sm"
      >
        ← back
      </button>

      <p className="shrink-0 whitespace-nowrap font-display text-sm font-bold text-ink sm:text-lg">
        {title}
      </p>

      <button
        type="button"
        onClick={onNext}
        disabled={disabled}
        aria-label="Next month"
        className="ink-btn shrink-0 whitespace-nowrap px-2.5 py-1 text-xs disabled:opacity-40 sm:text-sm"
      >
        forward →
      </button>

      <button
        type="button"
        onClick={onToday}
        disabled={disabled}
        className="shrink-0 whitespace-nowrap font-hand text-base text-rust-text underline decoration-dashed underline-offset-4 disabled:opacity-40 sm:text-lg"
      >
        back to today
      </button>
    </div>
  )
}

const HEADINGS: Record<ViewName, string> = {
  today: "Today's Page",
  ledger: 'The Ledger',
  vault: 'The Vault',
  scrapbook: 'Scrapbook of the Month',
  notes: 'Margin Notes',
}

function LedgerApp() {
  const { user, initialising, logout } = useAuth()
  const { display } = useCurrency()
  const [view, setView] = useState<ViewName>('today')
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [editing, setEditing] = useState<Transaction | null>(null)
  const [editingHolding, setEditingHolding] = useState<Investment | null>(null)

  // A receipt reading pre-fills the form. `prefillSeq` forces a remount so a second
  // reading replaces the first, without the form needing to watch props.
  const [prefill, setPrefill] = useState<FormPrefill | null>(null)
  const [prefillSeq, setPrefillSeq] = useState(0)

  const handleReceiptParsed = useCallback((draft: ReceiptDraft) => {
    setPrefill({
      type: draft.type,
      amount: draft.amount ?? '',
      // The receipt was PAID in this currency, which is what the entry must be stored
      // in - not whatever the reader happens to be displaying. An unsupported code
      // (a zero-decimal currency such as JPY, for instance) falls back to the display
      // currency rather than storing something we cannot represent.
      currency: toCurrencyCode(draft.currency),
      category: draft.category,
      description: draft.note ?? '',
      date: draft.date
        ? toDateInputValue(new Date(draft.date))
        : toDateInputValue(new Date()),
    })
    setPrefillSeq((sequence) => sequence + 1)
  }, [])

  const {
    cursor,
    entries,
    summary,
    loading,
    saving,
    error,
    clearError,
    goToPreviousMonth,
    goToNextMonth,
    goToCurrentMonth,
    create,
    update,
    remove,
  } = useMonthLedger()

  const {
    holdings,
    loading: vaultLoading,
    saving: vaultSaving,
    error: vaultError,
    clearError: clearVaultError,
    create: createHolding,
    update: updateHolding,
    remove: removeHolding,
  } = useVault()
  const stickers = useStickers(
    `${entries.map((entry) => entry.updatedAt).join(',')}|${holdings.map((holding) => holding.updatedAt).join(',')}`,
  )

  // One submit path for both modes: when an entry is open for correction we PATCH it,
  // otherwise we POST a new one. Either way the month is re-read from the server.
  const handleFormSubmit = useCallback(
    async (input: CreateTransactionInput) => {
      if (!editing) {
        return create(input)
      }

      const ok = await update(editing._id, input)

      if (ok) {
        setEditing(null)
      }

      return ok
    },
    [editing, create, update],
  )

  const handleHoldingSubmit = useCallback(
    async (input: CreateInvestmentInput) => {
      if (!editingHolding) {
        return createHolding(input)
      }

      const ok = await updateHolding(editingHolding._id, input)

      if (ok) {
        setEditingHolding(null)
      }

      return ok
    },
    [editingHolding, createHolding, updateHolding],
  )

  /* ── not signed in ───────────────────────────────────────── */

  if (initialising) {
    return (
      <div className="paper vignette flex min-h-screen items-center justify-center">
        <p className="relative z-10 font-hand text-2xl text-ink-soft/70">
          opening the ledger…
        </p>
      </div>
    )
  }

  if (!user) {
    return <AuthCard mode={authMode} onSwitch={() => setAuthMode(authMode === 'login' ? 'register' : 'login')} />
  }

  /* ── signed in ──────────────────────────────────────────── */

  const monthTitle = formatMonthTitle(cursor.year, cursor.month)
  // Margin Notes has no month to step through.
  const showMonthNav = view !== 'notes' && view !== 'vault'

  const caption =
    view === 'today'
      ? `${monthTitle} · every coin recorded, every month pressed between the pages`
      : view === 'ledger'
        ? `${monthTitle} · ${summary.entryCount} ${summary.entryCount === 1 ? 'entry' : 'entries'} pressed into the page`
        : view === 'vault'
        ? `${holdings.length} ${holdings.length === 1 ? 'holding' : 'holdings'} · read in ${display}`
        : view === 'scrapbook'
          ? `${monthTitle} · read in ${display}`
          : 'scribbled in the margin, beside the figures'

  return (
    <PageShell
      title={HEADINGS[view]}
      heading={HEADINGS[view]}
      caption={caption}
      activeView={view}
      onNavigate={setView}
      busy={saving || vaultSaving}
      headerAction={
        showMonthNav ? (
          <MonthStepper
            title={monthTitle}
            onPrevious={goToPreviousMonth}
            onNext={goToNextMonth}
            onToday={goToCurrentMonth}
            disabled={saving}
          />
        ) : null
      }
      sidebarFooter={
        <>
          <p className="font-hand text-lg leading-tight text-ink">
            {user?.name}
          </p>
          <p className="truncate text-xs text-ink-soft">{user?.email}</p>

          <button
            type="button"
            onClick={logout}
            disabled={saving}
            className="ink-btn mt-3 w-full px-3 py-1.5 text-xs disabled:opacity-40"
          >
            Close the ledger
          </button>
        </>
      }
      aside={
        view === 'notes' ? (
          <SettingsPage />
        ) : view === 'vault' ? (
          <InvestmentForm
            key={editingHolding?._id ?? 'new-holding'}
            editing={editingHolding}
            saving={vaultSaving}
            onSubmit={handleHoldingSubmit}
            onCancelEdit={() => setEditingHolding(null)}
          />
        ) : (
          <div className="flex flex-col gap-5">
            {/* The month stepper now lives in the page header's top-right corner. */}
            {view === 'scrapbook' ? null : (
              <>
                <ReceiptClip onParsed={handleReceiptParsed} />

                <VoiceClip onParsed={handleReceiptParsed} />

                <TransactionForm
                  // Remounts the form when the entry under edit changes, and whenever a
                  // new receipt is read, so it never needs an effect to pull props into
                  // its own state.
                  key={`${editing?._id ?? 'new'}-${prefillSeq}`}
                  editing={editing}
                  prefill={prefill}
                  saving={saving}
                  onSubmit={handleFormSubmit}
                  onCancelEdit={() => setEditing(null)}
                />
              </>
            )}
          </div>
        )
      }
    >
      {error || vaultError ? (
        <div className="mb-6">
          <StickyNote label="something went wrong" tone="warn">
            <span className="flex items-start justify-between gap-3">
              <span>{error ?? vaultError}</span>
              <button
                type="button"
                onClick={() => {
                  clearError()
                  clearVaultError()
                }}
                className="shrink-0 font-hand text-lg underline decoration-dashed underline-offset-2"
              >
                dismiss
              </button>
            </span>
          </StickyNote>
        </div>
      ) : null}

      <div key={view} className="page-turn">
        {view === 'today' ? (
          <Dashboard
            cursor={cursor}
            entries={entries}
            holdings={holdings}
            stickers={stickers}
            loading={loading}
            onGoToLedger={() => setView('ledger')}
            onGoToVault={() => setView('vault')}
          />
        ) : null}

        {view === 'ledger' ? (
          <TransactionList
            entries={entries}
            loading={loading}
            saving={saving}
            editingId={editing?._id ?? null}
            onEdit={(entry) => {
              setEditing(entry)
              setView('today')
            }}
            onCancelEdit={() => setEditing(null)}
            onDelete={(entry) => void remove(entry._id)}
          />
        ) : null}

        {view === 'vault' ? (
          <VaultPage
            holdings={holdings}
            loading={vaultLoading}
            saving={vaultSaving}
            editingId={editingHolding?._id ?? null}
            onEdit={(holding) => setEditingHolding(holding)}
            onCancelEdit={() => setEditingHolding(null)}
            onDelete={(holding) => void removeHolding(holding._id)}
          />
        ) : null}

        {view === 'scrapbook' ? (
          <Visualizer
            entries={entries}
            loading={loading}
            year={cursor.year}
            month={cursor.month}
          />
        ) : null}
      </div>
    </PageShell>
  )
}

export default function App() {
  return (
    <CurrencyProvider>
      <AuthProvider>
        <LedgerApp />
      </AuthProvider>
    </CurrencyProvider>
  )
}