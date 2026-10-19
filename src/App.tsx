import { useCallback, useState } from 'react'

import { AuthProvider, useAuth } from './context/AuthContext'
import { CurrencyProvider, useCurrency } from './context/CurrencyContext'
import { useMonthLedger } from './hooks/useMonthLedger'
import { AuthCard } from './pages/AuthCard'
import { SettingsPage } from './pages/SettingsPage'
import { JournalNav, PageShell, type ViewName } from './components/layout/PageShell'
import { Dashboard } from './components/Dashboard'
import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'
import { Visualizer } from './components/Visualizer'
import { StickyNote } from './components/ui'
import { formatMonthTitle } from './utils/formatDate'
import type { CreateTransactionInput, Transaction } from './types'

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
    <div className="flex flex-wrap items-center justify-center gap-3">
      <button
        type="button"
        onClick={onPrevious}
        disabled={disabled}
        aria-label="Previous month"
        className="ink-btn px-3 py-1 text-sm disabled:opacity-40"
      >
        ← back
      </button>

      <p className="font-display text-lg font-bold text-ink">{title}</p>

      <button
        type="button"
        onClick={onNext}
        disabled={disabled}
        aria-label="Next month"
        className="ink-btn px-3 py-1 text-sm disabled:opacity-40"
      >
        forward →
      </button>

      <button
        type="button"
        onClick={onToday}
        disabled={disabled}
        className="font-hand text-lg text-rust-text underline decoration-dashed underline-offset-4 disabled:opacity-40"
      >
        back to today
      </button>
    </div>
  )
}

const HEADINGS: Record<ViewName, string> = {
  today: "Today's Page",
  ledger: 'The Ledger',
  scrapbook: 'Scrapbook of the Month',
  notes: 'Margin Notes',
}

function LedgerApp() {
  const { user, initialising } = useAuth()
  const { display } = useCurrency()
  const [view, setView] = useState<ViewName>('today')
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [editing, setEditing] = useState<Transaction | null>(null)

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

  const caption =
    view === 'today'
      ? `${monthTitle} · every coin recorded, every month pressed between the pages`
      : view === 'ledger'
        ? `${monthTitle} · ${summary.entryCount} ${summary.entryCount === 1 ? 'entry' : 'entries'} pressed into the page`
        : view === 'scrapbook'
          ? `${monthTitle} · read in ${display}`
          : 'scribbled in the margin, beside the figures'

  return (
    <PageShell
      title={HEADINGS[view]}
      heading={HEADINGS[view]}
      caption={caption}
      nav={<JournalNav active={view} onNavigate={setView} disabled={saving} />}
      aside={
        view === 'notes' ? (
          <SettingsPage />
        ) : (
          <div className="flex flex-col gap-5">
            <MonthStepper
              title={monthTitle}
              onPrevious={goToPreviousMonth}
              onNext={goToNextMonth}
              onToday={goToCurrentMonth}
              disabled={saving}
            />

            {/* The form belongs beside the ledger pages, not the scrapbook. */}
            {view === 'scrapbook' ? null : (
              <TransactionForm
                // Remounts the form when the entry under edit changes, so it never
                // needs an effect to pull props into its own state.
                key={editing?._id ?? 'new-entry'}
                editing={editing}
                saving={saving}
                onSubmit={handleFormSubmit}
                onCancelEdit={() => setEditing(null)}
              />
            )}
          </div>
        )
      }
    >
      {error ? (
        <div className="mb-6">
          <StickyNote label="something went wrong" tone="warn">
            <span className="flex items-start justify-between gap-3">
              <span>{error}</span>
              <button
                type="button"
                onClick={clearError}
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
            loading={loading}
            onGoToLedger={() => setView('ledger')}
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