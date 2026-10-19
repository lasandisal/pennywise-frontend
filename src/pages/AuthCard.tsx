import { useState, type FormEvent } from 'react'

import { useAuth } from '../context/AuthContext'
import { InkButton, StickyNote, WaxSeal } from '../components/ui'

interface AuthCardProps {
  mode: 'login' | 'register'
  onSwitch: () => void
}

/** Login and Register share one card; only the fields and the title differ. */
export function AuthCard({ mode, onSwitch }: AuthCardProps) {
  const { login, register, signingIn, error, clearError } = useAuth()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const isRegister = mode === 'register'

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()

    if (isRegister) {
      await register(name, email, password)
    } else {
      await login(email, password)
    }
  }

  return (
    <div className="paper vignette flex min-h-screen items-center justify-center px-4 py-10">
      <div className="relative z-10 w-full max-w-md">
        <div className="double-border relative bg-cream/70 px-6 py-9 sm:px-10">
          <header className="text-center">
            <p className="font-hand text-lg text-dusty-text">
              ~ a pocket ledger, kept like a diary ~
            </p>

            <h1 className="waveline mt-2 text-4xl font-black text-ink sm:text-5xl">
              Pennywise
            </h1>

            <p className="mt-3 font-hand text-xl text-rust-text">
              {isRegister ? 'start your own ledger' : 'open your ledger'}
            </p>
          </header>

          <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4">
            {isRegister ? (
              <div>
                <label
                  htmlFor="name"
                  className="mb-1 block font-hand text-lg text-dusty-text"
                >
                  what should we call you?
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={80}
                  placeholder="Ada Ledger"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="ink-input"
                />
              </div>
            ) : null}

            <div>
              <label
                htmlFor="email"
                className="mb-1 block font-hand text-lg text-dusty-text"
              >
                your email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="ada@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="ink-input"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1 block font-hand text-lg text-dusty-text"
              >
                your password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                required
                minLength={isRegister ? 8 : 1}
                maxLength={72}
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="ink-input"
              />

              {isRegister ? (
                <p className="mt-1 text-xs text-ink-soft/80">
                  at least 8 characters, 72 bytes maximum
                </p>
              ) : null}
            </div>

            {error ? (
              <div role="alert">
                <StickyNote label="it did not work" tone="warn">
                  {error}
                </StickyNote>
              </div>
            ) : null}

            <div className="mt-1 flex items-center justify-center gap-4">
              <WaxSeal
                onClick={() =>
                  void handleSubmit({ preventDefault: () => {} } as FormEvent)
                }
                disabled={signingIn}
                label={signingIn ? '…' : isRegister ? 'New' : 'In'}
                title={isRegister ? 'Create the account' : 'Open the ledger'}
              />

              <InkButton type="submit" variant="primary" disabled={signingIn}>
                {isRegister ? 'Start the ledger' : 'Open my ledger'}
              </InkButton>
            </div>
          </form>

          <hr className="dotted-rule my-6" />

          <p className="text-center text-sm text-ink-soft">
            {isRegister ? 'already keeping a ledger?' : 'no ledger yet?'}{' '}
            <button
              type="button"
              onClick={() => {
                clearError()
                onSwitch()
              }}
              className="font-hand text-lg text-rust-text underline decoration-dashed underline-offset-4"
            >
              {isRegister ? 'sign in instead' : 'start one'}
            </button>
          </p>
        </div>

        <p className="mt-4 text-center font-hand text-base text-ink-soft/70">
          Pennywise: small entries, kept faithfully, add up to a story.
        </p>
      </div>
    </div>
  )
}