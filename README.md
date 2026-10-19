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
  <img src="https://img.shields.io/badge/status-page%201%20of%2017-7C8B6A?style=flat-square" alt="Progress: Page 1 of 17" />
</p>

<p align="center">
  <a href="#-the-scrapbook-theme">🎨 The scrapbook theme</a> ·
  <a href="#-getting-started">🚀 Getting started</a> ·
  <a href="#-whats-on-the-page">📖 What's on the page</a> ·
  <a href="#-screens">🗂️ Planned screens</a> ·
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

<table>
<tr><td width="50%" valign="top">

**📄 Paper & texture**
- Subtle paper-grain background, faint tea-stain blotches, darkened edges
- Double borders: a solid thin line plus a dashed "stitched" line inside it
- Small diamond ornaments in rust at the page corners
- Soft offset shadows (2px right, 3px down, ~12% black) — paper lying on paper
- Dashed borders and dotted dividers instead of straight rules

</td><td width="50%" valign="top">

**📎 Objects**
- **Entry cards** — cream paper, ±1° random rotation, washi tape on one corner
- **Washi tape** — semi-transparent mustard / dusty blue / sage / rust, zig-zag ends, rotated 20–30°
- **Category badges** — rubber-stamp style, uppercase, worn-ink border, slightly rotated
- **Charts** — Recharts pie & bar inside a **polaroid frame** (thicker bottom border), a tape strip on top and a handwritten Caveat caption underneath
- **Buttons** — ticket-stub or wax-seal shapes; the primary action reads **"Pin it"** or **"Add to the ledger"**
- **Inputs** — underlined like writing lines on notebook paper, typewriter font
- **Notes** — pale mustard sticky note with a dashed rust border

</td></tr>
</table>

### 💬 Microcopy — the journal voice

| Standard wording | Pennywise wording |
| :--- | :--- |
| Dashboard | **Today's Page** |
| Transactions | **The Ledger** |
| Add transaction | **Pin a new entry** |
| Charts / reports | **Scrapbook of the Month** |
| Settings | **Margin Notes** |
| Empty state | *"Nothing pinned yet. Your first page is waiting."* |
| Delete confirmation | *"Tear this entry out?"* |

### 🎞️ Motion

- Gentle **page-turn** transition between views
- New entries **drop** onto the page with a small settle and bounce
- Hover on cards: lift slightly and **straighten the rotation**
- Subtle throughout, and `prefers-reduced-motion` is respected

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
                                                        │  MongoDB — transactions in integers │
                                                        └─────────────────────────────────────┘
```

---

## 📋 Progress — the seven pages

Honest status against the project checklist. Nothing is over-claimed here.

| # | Page | Status | Notes |
| :-: | :--- | :--: | :--- |
| 1 | Project setup | ✅ | Vite + TS + Tailwind 4 + ESLint, git remote live |
| 2 | Transaction management | ✅ | *(backend)* full CRUD API is ready to consume |
| 3 | Authentication | ⏳ | JWT + bcrypt — **not yet wired** |
| 4 | React → API wiring | ⏳ | Reusable API client is the next real step |
| 5 | Financial calculations | ⏳ | Aggregation endpoints pending on the API |
| 6 | Charts & currency | ⏳ | Recharts + `CurrencyContext` pending |
| 7 | Test & deploy | ⏳ | No tests yet |

> **⚠️ Heads up:** the app currently renders a **placeholder landing screen**
> (dark slate + emerald, the Vite starter look). The scrapbook theme above is the target,
> not the current state.

---

## 🚀 Getting started

**Prerequisites** — Node.js 18+ and npm. You'll also want the
[backend](https://github.com/lasandisal/pennywise-backend) running on port `5000`
for anything beyond the placeholder screen.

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
> **an exchange-rate API key must never live here.** That belongs on the server.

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

## 🧱 Project structure

```
pennywise-frontend/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── App.tsx                  # current placeholder screen
│   ├── App.css
│   ├── index.css                # Tailwind entry + base typography
│   ├── main.tsx                 # React root, StrictMode
│   └── assets/
│       ├── hero.png
│       ├── react.svg
│       └── vite.svg
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.ts               # React + Tailwind plugins
└── tsconfig.*.json
```

### 🗂️ Planned structure

Where this repo grows from here — straight out of the project documentation:

```
src/
├── components/
│   ├── Dashboard/          # Today's Page: balance, income, expense cards
│   ├── TransactionForm/    # amount, category dropdown, income/expense toggle
│   ├── TransactionList/    # The Ledger, with edit and delete
│   ├── Visualizer/         # pie and bar charts in polaroid frames
│   ├── CurrencySwitcher/   # preferred currency selector
│   └── ui/                 # PaperCard, WashiTape, Stamp, InkButton
├── context/                # AuthContext, CurrencyContext, TransactionContext
├── hooks/                  # useTransactions, useStats, useRates
├── pages/                  # Login, Register, Today, Ledger, Scrapbook, Settings
├── utils/                  # money.ts (toMinor, toDisplay), formatDate.ts
└── styles/                 # theme.css — tokens, paper texture, fonts
```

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

**The API is already strict about this:** `amountMinor` must be a positive
`Number.isSafeInteger`, and every transaction carries its own ISO 4217 `currency`.

---

## 🔄 Currency conversion

The user picks a preferred currency. Pennywise fetches a live rate and re-displays every
figure and chart in that currency.

> **📌 Remember:** stored data is **never** changed. Conversion happens only at display
> time, driven by `CurrencyContext`, which every money display reads from. Round to the
> currency's decimal places at the final step — never during intermediate maths.

---

## 🗂️ Planned screens

| Screen | What it holds |
| :--- | :--- |
| **Login / Register** | Account access, in the journal voice |
| **Today's Page** | Available balance, total income, total expenses + recent entries |
| **The Ledger** | Full list with filters, edit and delete |
| **Pin a new entry** | Amount, category dropdown, income/expense toggle, date picker, optional note |
| **Scrapbook of the Month** | Pie chart (share by category) and bar chart (income vs expenses), with month navigation |
| **Margin Notes** | Currency selector and profile |

**State flow**

1. The user submits the form → `POST /api/transactions`
2. On success, the transaction context refreshes the list **and** the stats
3. Charts and dashboard re-render from the new state — **no page reload**

---

## 🧭 Roadmap

| Version | Planned additions |
| :--- | :--- |
| **1.0** | ⏳ Reusable API client &middot; Auth screens &middot; The Ledger (list, filters, edit, delete) &middot; Today's Page dashboard &middot; Scrapbook charts &middot; Currency switcher |
| **1.1** | Category budgets with progress "ink bars", CSV export of the ledger |
| **1.2** | Recurring transactions, custom categories |
| **2.0** | Savings goals ("jars"), PDF month-end summary as a journal spread, receipt photos as scrapbook clippings, candle-lit dark mode |

**Accessibility gate for every screen**
- Body text meets WCAG AA on parchment
- Income/expense never distinguished by colour alone — icons and labels too
- Decorative textures kept out of text areas
- Layout responsive and mobile-first
- `prefers-reduced-motion` respected

---

## 🧪 Testing

Planned coverage, mirroring the backend:

| Level | What to check | Tool |
| :--- | :--- | :--- |
| Unit | `toMinor` / `toDisplay`, conversion maths, chart data mapper | Vitest |
| Component | Form validation, toggle behaviour, charts re-render on update | React Testing Library |
| Manual | Add, edit, delete an entry; switch currency; flip months | Browser |

Key cases worth guarding:
- Adding `10.50` stores `1050` and displays `10.50`
- Ten entries of `0.10` sum to exactly `1.00`
- Switching currency changes **displayed** values but not stored database values
- A month with no entries shows the friendly empty state, not a broken chart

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
| **Polaroid frame** | A white card with a thicker bottom border that a chart sits inside. |
| **Minor units** | The smallest denomination of a currency — cents, pence, rupees. Integers, so arithmetic is exact. |
| **Float drift** | Tiny inaccuracies from storing decimals in binary floating-point. |
| **Reversible stack** | Scrolling back to the previous page, where the transform is restored. |

---

<p align="center">
  <sub>
    <b>pennywise-frontend</b> · part of <a href="https://github.com/lasandisal/pennywise-frontend">Pennywise</a>
    · <a href="https://github.com/lasandisal/pennywise-backend">pennywise-backend</a><br>
    <em>Pennywise: small entries, kept faithfully, add up to a story.</em>
  </sub>
</p>