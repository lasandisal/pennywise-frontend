<p align="center">
  <h1>📒 <em>Pennywise</em> · Journal</h1>
  <p><em>~ a pocket ledger for the modern scrapbooker ~</em><br>
  The <b>React&nbsp;+&nbsp;Vite</b> frontend behind the <a href="https://github.com/lasandisal/pennywise-backend">Pennywise</a> scrapbook.</p>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19.2-3B2F2F?style=for-the-badge&logo=react&logoColor=F4ECD8" alt="React" />
  <img src="https://img.shields.io/badge/Vite-8.3-5B7C8D?style=for-the-badge&logo=vite&logoColor=F4ECD8" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3-7C8B6A?style=for-the-badge&logo=tailwindcss&logoColor=F4ECD8" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3B2F2F?style=for-the-badge&logo=typescript&logoColor=F4ECD8" alt="TypeScript" />
  <img src="https://img.shields.io/badge/ESLint-10-B5543A?style=for-the-badge&logo=eslint&logoColor=F4ECD8" alt="ESLint" />
  <img src="https://img.shields.io/badge/license-ISC-D9A441?style=for-the-badge" alt="License" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/theme-tea--stained%20paper-F4ECD8?style=flat-square&labelColor=3B2F2F" alt="Theme: tea-stained paper" />
  <img src="https://img.shields.io/badge/type-PLAYFAIR%20DISPLAY%20%2B%20SPECIAL%20ELITE%20%2B%20CAVEAT-5B7C8D?style=flat-square" alt="Typography" />
  <img src="https://img.shields.io/badge/voice-browser%20speech--recognition-7C8B6A?style=flat-square" alt="Browser speech recognition" />
</p>

<p align="center">
  <a href="https://docs.google.com/videos/d/1Vna6yeOrJYkXf_RyhPPGlaaT9_OcxYTr2AeTBzW61S0/play?usp=sharing">
    <img src="https://img.shields.io/badge/watch%20demo-Google%20Drive-4285F4?style=for-the-badge&logo=googledrive&logoColor=white" alt="Demo video" />
  </a>
  <a href="https://drive.google.com/file/d/1llY_EJdU4OSOPtvxvn_FLprOsIn9caED/view?usp=sharing">
    <img src="https://img.shields.io/badge/read%20documentation-Google%20Drive-34A853?style=for-the-badge&logo=googledrive&logoColor=white" alt="Project documentation" />
  </a>
</p>

<p align="center">
  <a href="#-the-scrapbook-theme">🎨 The scrapbook theme</a> ·
  <a href="#-features">✨ Features</a> ·
  <a href="#-what-i-learned">🎓 What I learned</a> ·
  <a href="#-getting-started">🚀 Getting started</a> ·
  <a href="#-screens">🗂️ Screens</a> ·
  <a href="#-voice-to-ledger">🎙️ Voice-to-ledger</a> ·
  <a href="#-roadmap">🧭 Roadmap</a>
</p>

<br>

> ### 📌 *Pennywise*
> A pocket ledger for the modern scrapbooker —
> **every coin recorded, every month pressed between the pages.**
>
> Most people know roughly what they earn and have a vague sense of where it goes.
> Spreadsheets feel like homework; bank apps feel cold. This app makes tracking a small,
> pleasant daily habit, like writing one line in a diary.

---

## 🎨 The scrapbook theme

The interface should feel like a **worn journal on a writing desk**.
Every screen is a page; every entry is a clipping.

> **📌 Remember:** vintage styling must never cost readability. Body text stays at
> WCAG AA contrast against parchment, colour is never the only signal (rust and sage are
> always paired with an icon or a label), and decorative textures stay out of text areas.

### 🎨 Colour palette — *"tea-stained paper"*

| Role | Name | Hex | Swatch |
| :--- | :--- | :--- | :--- |
| Page background | Parchment | `#F4ECD8` | ██ |
| Card surface | Cream paper | `#FBF6EA` | ██ |
| Primary text | Sepia ink | `#3B2F2F` | ██ |
| Expense accent | Faded rust | `#B5543A` *(text: `#9C4A32`)* | ██ |
| Income accent | Sage green | `#7C8B6A` | ██ |
| Highlight | Mustard | `#D9A441` | ██ |
| Secondary accent | Dusty blue | `#5B7C8D` *(text: `#456276`)* | ██ |
| Soft tea tint | Table headers | `#E8D9B5` | ██ |

*Never pure white. Never pure black.*

### ✒️ Typography

| Role | Face | Why |
| :--- | :--- | :--- |
| Headings | **Playfair Display** (700/900) | An old-book serif |
| Body & numbers | **Special Elite** | A typewriter face that suits ledger figures |
| Labels, captions, sub-headings | **Caveat** | Handwritten margin scribbles & tooltips |

### 🧵 Component language

**📄 Paper & texture**
- Subtle paper-grain background, faint tea-stain blotches, darkened edges
- Double borders: a solid thin line plus a dashed "stitched" line inside it
- Small diamond ornaments in rust at the page corners
- Soft offset shadows (2px right, 3px down, ~12% black) — paper lying on paper
- Dashed borders and dotted dividers instead of straight rules

**📎 Objects**
- **Entry cards** — cream paper, ±1° random rotation, washi tape on one corner
- **Washi tape** — semi-transparent mustard / dusty blue / sage / rust, zig-zag ends, rotated 20–30°
- **Category badges** — rubber-stamp style, uppercase, worn-ink border, slightly rotated
- **Buttons** — ticket-stub or wax-seal shapes; the primary action reads **"Pin it"** or **"Add to the ledger"**
- **Inputs** — underlined like writing lines on notebook paper, typewriter font
- **Notes** — pale mustard sticky note with a dashed rust border

### 💬 Microcopy — the journal voice

| Standard wording | Pennywise wording |
| :--- | :--- |
| Dashboard | **Today's Page** |
| Transactions | **The Ledger** |
| Add transaction | **Pin a new entry** |
| Charts / reports | **Scrapbook of the Month** |
| Settings | **Margin Notes** |
| Investments | **The Vault** |
| Empty state | *"Nothing pinned yet. Your first page is waiting."* |
| Delete confirmation | *"Tear this entry out?"* |

### 🎞️ Motion

- Gentle **page-turn** transition between views
- New entries **drop** onto the page with a small settle and bounce
- Hover on cards: lift slightly and **straighten the rotation**
- Subtle throughout, and `prefers-reduced-motion` is respected

---

## ✨ Features

| Screen | What it holds |
| :--- | :--- |
| **📖 Today's Page** | Balance at a glance, money in/out, vault total, recent entries, scrapbook stamps |
| **🧾 The Ledger** | Full list of entries with filters, edit and delete |
| **💰 The Vault** | Investment holdings (savings, fund, stock, other), cost vs current value, add/correct/tear out |
| **🎙️ Voice-to-ledger** | Wax-seal mic: dictate → review transcript → turn into entry → pin to the ledger. Type instead if the mic isn't available |
| **🏷️ Scrapbook stamps** | Computed stamps on Today's Page: first pin, ten entries, 7-day / 30-day streaks, first holding, savings pot — earned stamps are bold, locked ones are faint outlines |

## 🎓 What I learned

Building the frontend helped me connect modern React concepts with practical product
requirements:

- **React with TypeScript** — I learned how to model application data with interfaces,
  compose reusable components, and keep props, API responses, and form data type-safe.
- **State and custom hooks** — I learned to move repeated data-fetching and write
  behaviour into hooks such as `useMonthLedger`, `useVault`, and `useStickers`, rather
  than duplicating logic in every screen.
- **Reliable API integration** — I learned how to build a small `fetch` client that
  handles JSON responses, meaningful API errors, bearer tokens, HttpOnly refresh
  cookies, silent token refresh, and session-expiry recovery.
- **Asynchronous UI consistency** — I learned to refresh server data after writes and
  protect against an older, slower request overwriting a newer month selection.
- **Browser capabilities** — I learned how browser speech recognition can turn a
  spoken sentence into a reviewable draft, while keeping the final save under the
  user's control.
- **Safe money and currency presentation** — I learned why financial values should be
  sent as integer minor units, and how to convert currencies only for display without
  changing stored transactions.
- **Tailwind CSS and design systems** — I learned how reusable utility classes, theme
  tokens, responsive layouts, accessibility contrast, labels, and reduced-motion
  support can express a visual concept without sacrificing usability.
- **Data visualization** — I learned how to transform ledger data into meaningful
  monthly summaries and charts with Recharts, including empty and loading states.
- **Build and code quality tooling** — I learned how Vite, TypeScript, and ESLint work
  together to provide fast development feedback and catch problems before runtime.

---

## 🗂️ Where it sits

Pennywise is a **two-repository MERN project**. This repository is the journal;
the API that feeds it lives in the [backend](https://github.com/lasandisal/pennywise-backend).

```
   ┌──────────────────────────┐        JSON over HTTP        ┌──────────────────────────┐
   │  pennywise-frontend  ◀── you are here                    │  pennywise-backend       │
   │  React 19 · Vite 8       │  ────────────────────────▶   │  Express 5 · Mongoose 9  │
   │  Tailwind 4 · TypeScript │   ◀────────────────────────   │  Zod 4 · TypeScript 7    │
   └──────────────────────────┘                               └────────────┬─────────────┘
                                                                           │ documents
                                                         ┌──────────────────▼──────────────────┐
                                                         │  MongoDB — transactions & investments │
                                                         └─────────────────────────────────────┘
```

---

## 🚀 Getting started

**Prerequisites** — Node.js 18+ and npm. You'll also want the
[backend](https://github.com/lasandisal/pennywise-backend) running on port `5000`
for anything beyond the static shell.

```bash
# 1 · install
npm install

# 2 · run the dev server
npm run dev
```

```
  VITE v8.3.0  ready in 412 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

### 🔧 Environment variables

Create `.env.local` in this directory:

```env
VITE_API_URL=http://localhost:5000/api
```

| Variable | Required | Default | What it does |
| :--- | :--: | :--- | :--- |
| `VITE_API_URL` | — | `http://localhost:5000/api` | Base URL of the Pennywise API |

> Vite only exposes variables prefixed with `VITE_` to the browser bundle — and
> **an API key must never live here.** That belongs on the server.

### 📜 Scripts

| Script | What it does |
| :--- | :--- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Type-check with `tsc -b`, then build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint across the project |

The build runs the type-check **before** bundling, so a type error fails the build rather
than shipping. `noUnusedLocals`, `noUnusedParameters` and `noFallthroughCasesInSwitch` are
all on.

---

## 🎙️ Voice-to-ledger

The voice flow lives in `src/components/VoiceClip.tsx`:

1. **Click the wax-seal mic** ("Speak") — it pulses while recording ("recording…")
2. **Click again to stop** (or Pause / Resume) — the transcript appears in an editable box
3. **Review or edit** the transcript — fix any misheard words
4. **Click "Turn into entry"** — the transcript is sent to `POST /api/voice/parse` on the backend, which returns a `ReceiptDraft` that pre-fills the pin form
5. **Click "Pin it to the ledger"** — the entry is saved for real

If the browser doesn't support speech recognition (Firefox) or the mic is blocked, just
type the sentence in the "Or type it instead" box and press "Turn into entry" — both
paths hit the same backend endpoint.

Nothing is saved until you click **Pin**. A misheard "fifteen hundred" is never pinned
unseen.

---

## 💰 The money rule

> ### 🧠 *Never trust a float with a currency*
> `0.1 + 0.2` is `0.30000000000000004` in JavaScript, because decimals are stored as
> binary floating-point. Add up enough expenses and the error shows up in your balance.
>
> Every amount crosses the wire as **integer minor units** — `$10.50` is `1050` — and is
> only divided by 100 at render time.

```ts
const toMinor  = (value: number) => Math.round(value * 100);
const toDisplay = (minor: number) => (minor / 100).toFixed(2);

// ten entries of 0.10 sum to exactly 1.00 — not 0.9999999999999999
```

The API is strict about this: `amountMinor` must be a positive `Number.isSafeInteger`,
and every transaction carries its own ISO 4217 `currency`.

---

## 🔄 Currency conversion

The user picks a preferred currency (USD, EUR, GBP, LKR, INR, AUD, CAD, SGD). Every
figure is converted at display time through `CurrencyContext` — stored data is never
changed. Fixed fallback rates are used until a live rates endpoint lands on the backend.

---

## 🧱 Project structure

```
pennywise-frontend/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── App.tsx                  # app shell: views, prefill handling, nav
│   ├── main.tsx                 # React root, providers
│   ├── index.css                # Tailwind entry + tea-stained-paper theme
│   ├── types.ts                 # shared TS interfaces (Transaction, Investment, Sticker, ReceiptDraft…)
│   ├── api/
│   │   └── client.ts            # fetch wrapper with refresh-token retry + session expiry
│   ├── context/
│   │   ├── AuthContext.tsx      # login, register, logout, session restore
│   │   └── CurrencyContext.tsx  # preferred currency + conversion
│   ├── components/
│   │   ├── Dashboard.tsx        # Today's Page: balance, vault, stamps, recent entries
│   │   ├── TransactionForm.tsx  # pin a new entry (prefilled from voice/receipt)
│   │   ├── TransactionList.tsx  # The Ledger: list, edit, delete
│   │   ├── VoiceClip.tsx        # wax-seal mic: record → transcript → parse → draft
│   │   ├── ReceiptClip.tsx      # photo → OCR draft
│   │   ├── InvestmentForm.tsx   # press a holding into the vault
│   │   ├── VaultPage.tsx        # paper cards per holding, cost vs current value
│   │   ├── Visualizer.tsx       # Scrapbook of the Month charts
│   │   ├── layout/
│   │   │   └── PageShell.tsx    # double-border pages, side menu, journal tabs
│   │   └── ui/                  # PaperCard, WashiTape, Stamp, InkButton, WaxSeal, StickyNote
│   ├── hooks/
│   │   ├── useMonthLedger.ts    # entries + writes for a month
│   │   ├── useVault.ts          # holdings + writes
│   │   └── useStickers.ts       # computed stamp state
│   └── assets/
│       ├── hero.png
│   ├── .env.local               # VITE_API_URL (local, not committed)
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts           # React + Tailwind plugins
│   └── tsconfig.*.json
```

---

## 🧭 Roadmap

| Version | Planned additions |
| :--- | :--- |
| **1.0** | ✅ Today's Page · ✅ The Ledger · ✅ The Vault · ✅ Voice-to-ledger · ✅ Scrapbook stamps · ✅ Auth · ✅ Currency conversion |
| **1.1** | Category budgets with progress "ink bars", CSV export of the ledger |
| **1.2** | Recurring transactions, custom categories |
| **2.0** | Savings goals ("jars"), PDF month-end summary styled as a journal spread, receipt photos as scrapbook clippings, candle-lit dark mode |

**Accessibility gate for every screen**
- Body text meets WCAG AA on parchment
- Income/expense never distinguished by colour alone — icons and labels too
- Decorative textures kept out of text areas
- Layout responsive and mobile-first
- `prefers-reduced-motion` respected

---

## 🧪 Testing

| Level | What to check | Tool |
| :--- | :--- | :--- |
| Unit | `toMinor` / `toDisplay`, conversion maths | Vitest (planned) |
| Component | Form validation, voice flow, toggle behaviour | React Testing Library (planned) |
| Manual | Add/edit/delete entry; voice dictate → pin; switch currency; flip months | Browser |

Key cases worth guarding:
- Adding `10.50` stores `1050` and displays `10.50`
- Ten entries of `0.10` sum to exactly `1.00`
- Switching currency changes **displayed** values but not stored database values
- A month with no entries shows the friendly empty state, not a broken chart
- Voice draft pre-fills the form but is **not** saved until "Pin" is clicked

---

## 🤝 Contributing

1. Branch off `main` with a descriptive name.
2. Money in, money out — always as **integer minor units**.
3. Reuse the palette tokens; no pure white, no pure black.
4. Pair every colour cue with an icon or a label.
5. Keep animations subtle, and respect `prefers-reduced-motion`.

---

## 📖 Glossary

| Term | Meaning |
| :--- | :--- |
| **Washi tape** | Decorative Japanese paper tape — the UI motif for pinning cards down. |
| **ReceiptDraft** | The shared JSON shape used by both voice and receipt parsing before an entry is pinned. |
| **Minor units** | The smallest denomination of a currency — cents, pence, rupees. Integers, so arithmetic is exact. |
| **Float drift** | Tiny inaccuracies from storing decimals in binary floating-point. |

---

<p align="center">
  <sub>
    <b>pennywise-frontend</b> · part of <a href="https://github.com/lasandisal/pennywise-frontend">Pennywise</a>
    · <a href="https://github.com/lasandisal/pennywise-backend">pennywise-backend</a><br>
    <em>Pennywise: small entries, kept faithfully, add up to a story.</em>
  </sub>
</p>