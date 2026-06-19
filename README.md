# smart-chess-insight
# ♟️ Smart Chess Insight

A modern, browser-based chess analysis and gameplay platform built with **Next.js**, **React**, and **Stockfish**. Analyze your games from Lichess and Chess.com, play against the Stockfish engine directly in your browser, and manage a personal game database — all without any server-side processing.

---

## ✨ Features

### 🔍 Game Analysis
- Import games and setups via **PGN**, **FEN**, **Lichess**, or **Chess.com** integration
- Deep engine evaluation powered by **Stockfish** running in-browser via WebAssembly (dynamically loaded on-demand to optimize page load speeds)
- Move-by-move analysis with evaluation scores
- Move classification (brilliant, great, good, inaccuracy, mistake, blunder)
- Interactive evaluation graph with **Recharts**
- Beautiful **Analysis Summary Dashboard** showing side-by-side performance accuracies and category breakdowns for both players
- Export games easily by copying PGN to your clipboard or downloading `.pgn` files

### 🎮 Play vs Stockfish
- Play directly against the Stockfish engine in the browser
- Configurable engine settings (depth, skill level)
- Game recap after each match

### 📁 Game Database
- Store and manage analyzed games locally using **IndexedDB** with robust loading skeletons
- Sort and filter your game history
- Re-open any saved game for further analysis
- Delete games you no longer need

### 🖥️ User Experience
- Beautiful, responsive UI built with **Material UI (MUI v6)**
- Interactive chessboard via **react-chessboard**
- Fully client-side — your data never leaves your browser
- Deployed on **Firebase Hosting** with proper CORS headers for SharedArrayBuffer support

---

## 🛠️ Tech Stack

| Layer          | Technology                                                         |
| -------------- | ------------------------------------------------------------------ |
| Framework      | [Next.js 15](https://nextjs.org/) (Pages Router, static export)    |
| UI Library     | [React 18](https://react.dev/)                                     |
| Component Kit  | [MUI v6](https://mui.com/) (Material UI)                           |
| State Mgmt     | [Jotai](https://jotai.org/)                                        |
| Chess Logic    | [chess.js](https://github.com/jhlywa/chess.js)                     |
| Chessboard     | [react-chessboard](https://github.com/Clariity/react-chessboard)   |
| Engine         | [Stockfish](https://stockfishchess.org/) (WASM)                    |
| Charts         | [Recharts](https://recharts.org/)                                  |
| Local Storage  | [idb](https://github.com/nicedoc/idb) (IndexedDB wrapper)         |
| Icons          | [Iconify](https://iconify.design/)                                 |
| Error Tracking | [Sentry](https://sentry.io/)                                       |
| Hosting        | [Firebase Hosting](https://firebase.google.com/products/hosting)   |
| Language       | TypeScript                                                         |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/Smart-Chess-Insight.git
cd Smart-Chess-Insight

# Install dependencies
npm install
```

### Development

```bash
# Start the dev server with Turbopack
npm run dev
```

The app will be available at **http://localhost:3000**.

### Build & Export

```bash
# Create a static production build
npm run build
```

This generates a static export in the `out/` directory, ready for deployment.

### Linting

```bash
# Run ESLint and TypeScript type-checking
npm run lint
```

### Deploy to Firebase

```bash
# Lint, build, and deploy to Firebase Hosting
npm run deploy
```

---

## 📂 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── board/           #   Chessboard-related components
│   ├── LinearProgressBar.tsx
│   ├── NavLink.tsx
│   ├── pageTitle.tsx
│   └── slider.tsx
├── hooks/               # Custom React hooks
│   ├── useChessActions.ts
│   ├── useEngine.ts
│   ├── useGameData.ts
│   ├── useGameDatabase.ts
│   ├── useLocalStorage.ts
│   ├── usePlayerNames.ts
│   └── useScreenSize.ts
├── lib/                 # Core logic & utilities
│   ├── chess.ts         #   Chess game logic
│   ├── chessCom.ts      #   Chess.com API integration
│   ├── lichess.ts       #   Lichess API integration
│   ├── engine/          #   Stockfish engine wrapper
│   ├── firebase.ts      #   Firebase configuration
│   ├── helpers.ts       #   General helper utilities
│   ├── math.ts          #   Math utilities for evaluation
│   ├── sentry.ts        #   Sentry error tracking setup
│   └── sounds.ts        #   Sound effects
├── pages/               # Next.js pages
│   ├── index.tsx        #   Game analysis page (home)
│   ├── play.tsx         #   Play vs Stockfish
│   ├── database.tsx     #   Game database viewer
│   ├── _app.tsx         #   App wrapper
│   └── _document.tsx    #   Custom document
├── sections/            # Page-level feature sections
│   ├── analysis/        #   Analysis board, panel, tabs
│   ├── engineSettings/  #   Engine configuration UI
│   ├── layout/          #   App layout & navigation
│   ├── loadGame/        #   Game import dialogs
│   └── play/            #   Play mode components
└── types/               # TypeScript type definitions
    ├── chessCom.ts
    ├── engine.ts
    ├── enums.ts
    ├── eval.ts
    ├── game.ts
    └── lichess.ts
```

---

## 🔒 Privacy

Smart Chess Insight runs **entirely in your browser**. Game data is stored locally using IndexedDB, and engine analysis is performed client-side via WebAssembly. No game data is sent to any external server.

---

## 📄 License

This project is licensed under the **GNU General Public License v3.0** — see the [COPYING](COPYING) file for details.
