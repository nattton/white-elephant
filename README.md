# White Elephant Gift Exchange (Host-Only Party Web App)

A fast, offline-first, **host-only** web application for running a **White Elephant Gift Exchange** game at a party. Designed to be operated by an MC on a laptop or tablet and projected onto a 16:9 TV or projector screen.

## Features

- **Real-Time Bilingual UI (TH / EN):** Switch between Thai (`th`, default) and English (`en`) anytime from the top bar—including dynamic action logs and exported game summaries.
- **Offline-First Persistence:** Game state and selected language are automatically saved to `localStorage`, so refreshing the page never loses progress.
- **Quick Party Setup:** Paste player names in bulk (one per line), manually reorder the queue via drag-and-drop (or up/down buttons), shuffle the turn order with a dramatic one-by-one **Shuffle Reveal** spotlight animation & confetti, and configure house rules (`Max Steals` per gift and `Player #1 Final Turn`).
- **Complete White Elephant Rules Engine:**
  - **Steal Lock:** Gifts lock permanently once they reach the configured steal limit (default `3`), triggering confetti.
  - **No Steal-Backs:** Prevents a player from immediately stealing back the gift that was just taken from them.
  - **Steal Chains:** Immediately passes the turn to the player who was stolen from without advancing the turn queue until a new gift is opened.
  - **Player #1 Final Turn:** Optionally lets Player #1 keep their gift or swap with any unlocked gift once all gifts are opened.
- **50-Step Undo & Reset:** Safely undo mistakes or reset the game with confirmation while preserving the selected language.
- **Game Summary & Clipboard Export:** Displays final results, fun stats (e.g., Most Stolen Gift, Total Steals, Locked Gifts), confetti finale, and one-click copy to clipboard in the active language.
- **Projector-Ready Rules Page:** Accessible anytime from the top bar without losing game progress, featuring a 5-step **How to Play: Step by Step** walkthrough, core rules, and party tips that dynamically reflect the active `Max Steals` and `Player #1 Final Turn` house rules in both Thai and English.

## Tech Stack

- **Framework:** Vite + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + `lucide-react` + `canvas-confetti`
- **State Management:** Zustand (`persist` middleware)
- **Validation:** Zod
- **Testing:** Vitest
- **Formatting:** Prettier + EditorConfig
- **Deployment:** Cloudflare Workers Static Assets (Wrangler)

## Prerequisites

- [Node.js](https://nodejs.org/) v20+ (tested on v22)
- npm v10+

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm run dev
   ```

   Open the local URL shown in your terminal (typically `http://localhost:5173`).

## Available Scripts

| Command                | Description                                                 |
| ---------------------- | ----------------------------------------------------------- |
| `npm run dev`          | Start the Vite development server with HMR                  |
| `npm test`             | Run Vitest unit tests once                                  |
| `npm run test:watch`   | Run Vitest in watch mode                                    |
| `npm run build`        | Type-check (`tsc -b`) and build for production into `dist/` |
| `npm run preview`      | Preview the production build locally                        |
| `npm run format`       | Format all files with Prettier                              |
| `npm run format:check` | Check formatting with Prettier                              |
| `npm run deploy`       | Build and deploy to Cloudflare Workers (`wrangler.jsonc`)   |

## Deploying to Cloudflare Workers

This project is pre-configured for **Cloudflare Workers Static Assets** in `wrangler.jsonc`:

```bash
npx wrangler login
npm run deploy
```

## Project Structure

```text
src/
├── i18n/
│   ├── translations.ts      # Type-safe TH/EN dictionary & action log formatter
│   └── useTranslation.ts    # Hook returning { t, locale, setLocale, toggleLocale }
├── types/
│   └── game.ts              # Core TypeScript interfaces & types
├── store/
│   ├── useGameStore.ts      # Zustand store, game rules, undo stack, persistence
│   └── useGameStore.test.ts # Vitest unit tests for core game rules
├── components/
│   ├── common/              # TopBar (language toggle, rules, undo, reset) & Footer
│   ├── setup/               # PlayerInput (drag-to-reorder), ShuffleRevealModal, RuleConfig
│   ├── game/                # TurnBanner, GiftGrid, GiftCard, ActionModal, QueueSidebar
│   ├── rules/               # RulesPage (step-by-step guide & dynamic bilingual house rules)
│   └── summary/             # GameSummary (results table, stats, copy summary)
└── App.tsx                  # Phase router, confetti triggers, reset confirmation dialog
```

## License

This project is licensed under the [MIT License](LICENSE).
