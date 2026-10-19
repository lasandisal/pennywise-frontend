import type {
  AuthResponse,
  CreateTransactionInput,
  ProfileUser,
  Transaction,
  TransactionFilters,
  TransactionType,
  UpdateTransactionInput,
} from '../types'

const API_URL: string =
  import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api'

const TOKEN_KEY = 'pennywise.token'

/** A failed request, carrying the API's own message where there is one. */
export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string | null): void {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token)
  } else {
    localStorage.removeItem(TOKEN_KEY)
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE'
  body?: unknown
  auth?: boolean
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, auth = true } = options

  const headers: Record<string, string> = {}

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  if (auth) {
    const token = getToken()

    if (!token) {
      throw new ApiError('You need to sign in first.', 401)
    }

    headers.Authorization = `Bearer ${token}`
  }

  let response: Response

  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError(
      'Could not reach the ledger. Is the backend running on port 5000?',
      0,
    )
  }

  // 204 has no body to read
  if (response.status === 204) {
    return undefined as T
  }

  let payload: unknown

  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  const envelope = payload as
    | { success?: boolean; message?: string }
    | null

  if (!response.ok) {
    throw new ApiError(
      envelope?.message ?? `Request failed (${response.status}).`,
      response.status,
    )
  }

  return payload as T
}

/* ── envelope unwrapping ──────────────────────────────────────── */

interface DataEnvelope<T> {
  success: boolean
  data: T
}

interface ListEnvelope<T> {
  success: boolean
  items: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

/* ── auth ────────────────────────────────────────────────────── */

export const api = {
  health: () =>
    request<{ success: boolean; message: string }>('/health', { auth: false }),

  register: (input: { name: string; email: string; password: string }) =>
    request<DataEnvelope<AuthResponse>>('/auth/register', {
      method: 'POST',
      auth: false,
      body: input,
    }),

  login: (input: { email: string; password: string }) =>
    request<DataEnvelope<AuthResponse>>('/auth/login', {
      method: 'POST',
      auth: false,
      body: input,
    }),

  me: () => request<DataEnvelope<ProfileUser>>('/auth/me'),

  /* ── the ledger ──────────────────────────────────────────── */

  listTransactions: (filters: TransactionFilters = {}) => {
    const query = new URLSearchParams()

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        query.set(key, String(value))
      }
    })

    const suffix = query.toString() ? `?${query.toString()}` : ''

    return request<ListEnvelope<Transaction>>(`/transactions${suffix}`)
  },

  createTransaction: (input: CreateTransactionInput) =>
    request<DataEnvelope<Transaction>>('/transactions', {
      method: 'POST',
      body: input,
    }),

  updateTransaction: (id: string, input: UpdateTransactionInput) =>
    request<DataEnvelope<Transaction>>(`/transactions/${id}`, {
      method: 'PATCH',
      body: input,
    }),

  deleteTransaction: (id: string) =>
    request<void>(`/transactions/${id}`, { method: 'DELETE' }),
}

/* ── helpers ─────────────────────────────────────────────────── */

/** One entry per category, grouped the way the pie chart wants it. */
export interface CategorySlice {
  name: string
  value: number
}

/**
 * Pulls every entry for a month, paging through the backend's 100-per-page cap.
 *
 * The dashboard and the Scrapbook charts are built from this list. Once the backend
 * grows its /api/stats aggregation endpoints (project documentation, Page Nine) these
 * totals should come from the server instead — for now they are summed in the browser.
 */
export async function fetchMonthEntries(
  filters: { from: string; to: string },
  signal?: AbortSignal,
): Promise<Transaction[]> {
  const all: Transaction[] = []
  let page = 1

  for (;;) {
    const response = await fetch(
      `${API_URL}/transactions?${new URLSearchParams({
        ...filters,
        page: String(page),
        limit: '100',
      })}`,
      {
        headers: { Authorization: `Bearer ${getToken() ?? ''}` },
        signal,
      },
    )

    if (!response.ok) {
      throw new ApiError('Could not load this month.', response.status)
    }

    const envelope = (await response.json()) as ListEnvelope<Transaction>
    all.push(...envelope.items)

    if (page >= envelope.pagination.totalPages || envelope.items.length === 0) {
      break
    }

    page += 1
  }

  return all
}

export function filterEntries(
  entries: Transaction[],
  filters: { type?: TransactionType; category?: string },
): Transaction[] {
  return entries.filter((entry) => {
    if (filters.type && entry.type !== filters.type) return false
    if (filters.category && entry.category !== filters.category) return false
    return true
  })
}