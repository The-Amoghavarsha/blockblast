# Block Blast 🎮

A fully-featured Block Blast game built with **React + Vite**.

## Features
- 🎲 19 unique piece shapes
- 🌊 **Falling blocks** — pieces auto-drop from the top
- 🖱️ **Drag & Drop** — drag pieces from the tray directly onto the board
- 👻 Ghost piece preview (dashed outline showing where piece will land)
- 💥 Line/column clear combos with score multipliers
- 🌟 Neon dark theme with glow effects
- 💾 Best score saved in localStorage

## Controls
| Action | Key / Mouse |
|---|---|
| Move falling piece | ← → Arrow keys |
| Hard drop | ↓ or Space |
| Launch piece to fall | Click piece in tray |
| Place piece directly | Drag piece from tray → drop on board |

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## How to Play
1. **Drag** a piece from the right tray and drop it anywhere on the board — it snaps to grid
2. Or **click** a piece to launch it from the top — use arrow keys to position, Space to drop
3. Fill complete **rows or columns** to clear them and score points
4. Clear multiple lines at once for **combo multipliers**
5. Game ends when no remaining pieces can fit on the board
