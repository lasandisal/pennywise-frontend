import type { ReactNode } from 'react'

import { Ornament } from '../ui'

export type ViewName = 'today' | 'ledger' | 'scrapbook' | 'notes'

interface NavItem {
  key: ViewName
  label: string
  hint: string
  icon: string
}

const NAV: NavItem[] = [
  { key: 'today', label: "Today's Page", hint: 'balance at a glance', icon: '✦' },
  { key: 'ledger', label: 'The Ledger', hint: 'every entry', icon: '❦' },
  { key: 'scrapbook', label: 'Scrapbook of the Month', hint: 'charts', icon: '◔' },
  { key: 'notes', label: 'Margin Notes', hint: 'settings', icon: '✎' },
]

interface PageShellProps {
  children: ReactNode
  title: string
  /** The wavy-underlined heading. */
  heading: ReactNode
  caption?: ReactNode
  nav?: ReactNode
  aside?: ReactNode
}

/**
 * Every screen is a page in the journal: parchment ground, a double border, rust
 * diamonds at the corners, and darkened edges where the paper curls away.
 */
export function PageShell({
  children,
  title,
  heading,
  caption,
  nav,
  aside,
}: PageShellProps) {
  return (
    <div className="paper vignette min-h-screen">
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="double-border relative min-h-[85vh] bg-cream/55 px-5 py-7 sm:px-10 sm:py-10">
          {/* corner ornaments */}
          <span className="absolute -top-2 left-3 sm:left-6">
            <Ornament />
          </span>
          <span className="absolute -top-2 right-3 sm:right-6">
            <Ornament />
          </span>

          <header className="mb-7">
            <p className="text-center font-hand text-lg text-dusty-text">
              ~ a pocket ledger, kept like a diary ~
            </p>

            <h1 className="waveline mt-2 text-center text-3xl font-black text-ink sm:text-5xl">
              {heading}
            </h1>

            {caption ? (
              <p className="mt-3 text-center text-sm text-ink-soft">{caption}</p>
            ) : null}
          </header>

          {nav ? <div className="mb-8">{nav}</div> : null}

          <main className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
            <div className="min-w-0 flex-1">{children}</div>
            {aside ? <div className="w-full shrink-0 lg:w-72">{aside}</div> : null}
          </main>

          <footer className="mt-10 border-t border-dashed border-ink/20 pt-4 text-center">
            <p className="font-hand text-base text-ink-soft/80">
              Pennywise · {title} · No. {String(new Date().getFullYear()).slice(2)}
            </p>
          </footer>
        </div>
      </div>
    </div>
  )
}

interface NavProps {
  active: ViewName
  onNavigate: (view: ViewName) => void
  /** Keeps the nav usable while a write is in flight. */
  disabled?: boolean
}

/** Journal tabs, written as labels rather than icons alone. */
export function JournalNav({ active, onNavigate, disabled }: NavProps) {
  return (
    <nav aria-label="Journal pages">
      <ul className="flex flex-wrap items-stretch justify-center gap-x-2 gap-y-3 sm:gap-x-4">
        {NAV.map((item) => {
          const isActive = item.key === active

          return (
            <li key={item.key} className="min-w-0">
              <button
                type="button"
                onClick={() => onNavigate(item.key)}
                disabled={disabled}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex w-full min-w-0 flex-col items-center px-2 py-1.5 text-center transition-opacity disabled:opacity-40 sm:px-3 ${
                  isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <span
                  className={`font-hand text-xl leading-none sm:text-2xl ${
                    isActive ? 'text-rust-text' : 'text-dusty-text'
                  }`}
                >
                  {item.icon} {item.label}
                </span>
                <span className="mt-0.5 text-[0.65rem] text-ink-soft/80">
                  {item.hint}
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-1 h-0 w-full border-t-2 border-dashed ${
                    isActive ? 'border-rust' : 'border-transparent'
                  }`}
                />
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}