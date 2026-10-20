import { useEffect, useMemo, useState } from 'react'

import { useCurrency } from '../context/CurrencyContext'
import {
  DELETE_CONFIRM,
  EMPTY_STATE,
  type Transaction,
  type TransactionType,
  type Pagination,
} from '../types'
import { formatDateTime } from '../utils/formatDate'
import { distinctCategories } from '../utils/stats'
import { EmptyState, InkButton, PaperCard, Stamp } from './ui'

interface TransactionListProps {
  entries: Transaction[]
  loading: boolean
  saving: boolean
  editingId: string | null
  onEdit: (entry: Transaction) => void
  onCancelEdit: () => void
  onDelete: (entry: Transaction) => void
  onSearch: (query: string, page: number, limit: number) => Promise<{
    items: Transaction[]
    pagination: Pagination
  }>
}

type TypeFilter = TransactionType | 'all'

/** The Ledger: every entry for the month, with filters, correction and removal. */
export function TransactionList({
  entries,
  loading,
  saving,
  editingId,
  onEdit,
  onCancelEdit,
  onDelete,
  onSearch,
}: TransactionListProps) {
  const { money } = useCurrency()
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [pendingDelete, setPendingDelete] = useState<Transaction | null>(null)
  const [page, setPage] = useState(1)
  const [searchText, setSearchText] = useState('')
  const [searchResults, setSearchResults] = useState<Transaction[]>([])
  const [searchPagination, setSearchPagination] = useState<Pagination | null>(null)
  const [searchLoading, setSearchLoading] = useState(false)
  const pageSize = 10
  const searching = searchText.trim().length > 0

  useEffect(() => {
    if (!searching) {
      setSearchResults([])
      setSearchPagination(null)
      return
    }

    const timer = window.setTimeout(() => {
      setSearchLoading(true)
      void onSearch(searchText.trim(), page, pageSize)
        .then((result) => {
          setSearchResults(result.items)
          setSearchPagination(result.pagination)
        })
        .finally(() => setSearchLoading(false))
    }, 250)

    return () => window.clearTimeout(timer)
  }, [onSearch, page, searchText, searching])

  const categories = useMemo(() => distinctCategories(entries), [entries])

  const visible = useMemo(
    () =>
      entries
        .filter((entry) => (typeFilter === 'all' ? true : entry.type === typeFilter))
        .filter((entry) =>
          categoryFilter ? entry.category === categoryFilter : true,
        )
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [entries, typeFilter, categoryFilter],
  )
  const pageCount = Math.max(1, Math.ceil(visible.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const pageEntries = visible.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  if (loading) {
    return (
      <p className="py-10 text-center font-hand text-xl text-ink-soft/70">
        turning the page…
      </p>
    )
  }

  return (
    <section className="flex flex-col gap-5">
      {/* ── filters ─────────────────────────────────────────── */}
      <PaperCard tilt={-0.3} tape="dusty" tapePosition="top-left" tapeLabel="filters" className="p-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="ledger-search" className="mb-1 block font-hand text-lg text-dusty-text">
              search every page
            </label>
            <input
              id="ledger-search"
              type="search"
              value={searchText}
              onChange={(event) => {
                setSearchText(event.target.value)
                setPage(1)
              }}
              placeholder="category, note, or currency"
              className="ink-input"
            />
          </div>
          <div>
            <label
              htmlFor="type-filter"
              className="mb-1 block font-hand text-lg text-dusty-text"
            >
              show
            </label>

            <select
              id="type-filter"
              value={typeFilter}
              onChange={(event) => {
                setTypeFilter(event.target.value as TypeFilter)
                setPage(1)
              }}
              className="ink-input ink-select"
            >
              <option value="all">Everything</option>
              <option value="income">Money in</option>
              <option value="expense">Money out</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="category-filter"
              className="mb-1 block font-hand text-lg text-dusty-text"
            >
              in category
            </label>

            <select
              id="category-filter"
              value={categoryFilter}
              onChange={(event) => {
                setCategoryFilter(event.target.value)
                setPage(1)
              }}
              className="ink-input ink-select"
            >
              <option value="">Any category</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mt-3 text-xs text-ink-soft/80">
          {searching
            ? `found ${searchResults.length} of ${searchPagination?.total ?? 0} entries across all years`
            : `showing ${pageEntries.length} of ${visible.length} ${visible.length === 1 ? 'entry' : 'entries'}`}
        </p>
      </PaperCard>

      {/* ── the rows ───────────────────────────────────────── */}
      {searchLoading ? (
        <p className="py-10 text-center font-hand text-xl text-ink-soft/70">
          searching every page…
        </p>
      ) : (searching ? searchResults.length === 0 : visible.length === 0) ? (
        <PaperCard tilt={0.4} className="p-2">
          <EmptyState
            message={
              searching
                ? 'No entries match that search.'
                : entries.length === 0
                ? EMPTY_STATE
                : 'No entries match those filters.'
            }
            caption={
              entries.length === 0
                ? 'Pin one from the margin and it will be pressed into the page.'
                : undefined
            }
          />
        </PaperCard>
      ) : (
        <ul className="flex flex-col gap-2.5">
          {(searching ? searchResults : pageEntries).map((entry) => {
            const isEditing = editingId === entry._id
            const isIncome = entry.type === 'income'

            return (
              <li key={entry._id}>
                <PaperCard
                  as="article"
                  tilt={(entry._id.charCodeAt(entry._id.length - 1) % 3) - 1}
                  className={`overflow-hidden p-4 ${isEditing ? 'ring-2 ring-rust/50' : ''}`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Stamp tone={isIncome ? 'sage' : 'rust'}>
                          {entry.category}
                        </Stamp>

                        <span
                          className={`inline-flex items-center gap-1 text-xs ${
                            isIncome ? 'text-sage-text' : 'text-rust-text'
                          }`}
                        >
                          <span aria-hidden="true">{isIncome ? '↑' : '↓'}</span>
                          {isIncome ? 'Money in' : 'Money out'}
                        </span>
                      </div>

                      {entry.description ? (
                        <p className="mt-2 text-sm text-ink">{entry.description}</p>
                      ) : null}

                      <p className="mt-1 text-xs text-ink-soft/80">
                        {formatDateTime(entry.date)}
                        {entry.currency !== undefined ? (
                          <span className="ml-2 rounded-sm border border-ink/20 px-1 py-px text-[0.65rem]">
                            stored {entry.currency}
                          </span>
                        ) : null}
                      </p>
                    </div>

                    <p
                      className={`tabular shrink-0 text-xl font-bold ${
                        isIncome ? 'text-sage-text' : 'text-rust-text'
                      }`}
                    >
                      {isIncome ? '+' : '−'}
                      {money(entry.amountMinor, entry.currency)}
                    </p>
                  </div>

                  {/* ── actions ─────────────────────────────── */}
                  <div className="mt-3 flex flex-wrap gap-2 border-t border-dashed border-ink/15 pt-3">
                    <InkButton
                      onClick={() => onEdit(entry)}
                      disabled={saving}
                      className="px-3 py-1.5 text-xs"
                    >
                      Correct it
                    </InkButton>

                    <InkButton
                      variant="primary"
                      onClick={() => setPendingDelete(entry)}
                      disabled={saving}
                      className="px-3 py-1.5 text-xs"
                    >
                      Tear it out
                    </InkButton>

                    {isEditing ? (
                      <InkButton
                        onClick={onCancelEdit}
                        disabled={saving}
                        className="px-3 py-1.5 text-xs"
                      >
                        Cancel
                      </InkButton>
                    ) : null}
                  </div>

                  {/* ── tear-out confirmation ───────────────── */}
                  {pendingDelete?._id === entry._id ? (
                    <div
                      role="alertdialog"
                      aria-label="Confirm removal"
                      className="mt-3 border border-dashed border-rust/60 bg-rust/5 p-3"
                    >
                      <p className="font-hand text-xl text-rust-text">
                        {DELETE_CONFIRM}
                      </p>

                      <p className="mt-1 text-xs text-ink-soft">
                        {entry.category} · {formatDateTime(entry.date)} ·{' '}
                        {money(entry.amountMinor, entry.currency)} — this cannot be
                        undone.
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        <InkButton
                          variant="primary"
                          disabled={saving}
                          onClick={() => {
                            onDelete(entry)
                            setPendingDelete(null)
                          }}
                          className="px-3 py-1.5 text-xs"
                        >
                          Yes, tear it out
                        </InkButton>

                        <InkButton
                          disabled={saving}
                          onClick={() => setPendingDelete(null)}
                          className="px-3 py-1.5 text-xs"
                        >
                          Keep it
                        </InkButton>
                      </div>
                    </div>
                  ) : null}
                </PaperCard>
              </li>
            )
          })}
        </ul>
      )}

      {(searching ? (searchPagination?.totalPages ?? 1) : pageCount) > 1 ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-ink/20 pt-4">
          <p className="text-xs text-ink-soft">
            page {page} of {searching ? searchPagination?.totalPages : pageCount}
          </p>
          <div className="flex gap-2">
            <InkButton
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={saving || page === 1}
              className="px-3 py-1.5 text-xs"
            >
              ← newer
            </InkButton>
            <InkButton
              onClick={() => setPage((current) => Math.min(searching ? searchPagination?.totalPages ?? 1 : pageCount, current + 1))}
              disabled={saving || page === (searching ? searchPagination?.totalPages : pageCount)}
              className="px-3 py-1.5 text-xs"
            >
              older →
            </InkButton>
          </div>
        </div>
      ) : null}
    </section>
  )
}