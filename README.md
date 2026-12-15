# Study Worlds

A top-down 2D pixel-art educational tycoon game. **English / The Grand Library** is the first playable world. Math, science, and history are placeholders for later subject-specific worlds.

## Quick start

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Run `npm run dev` and open the local URL.
4. Run `npm run build` to check production output.

## Deploy to Vercel

Import `Rgorin/StudyGames` into Vercel. Select **Vite** framework; build command `npm run build`; output directory `dist`. No environment variables or backend are required for this starter.

## Gameplay

- Enter English World from the subject selection hub.
- Answer built-in English grammar, literature, writing, and MLA practice questions.
- Earn coins and XP, plus streak bonuses.
- Unlock and upgrade six library rooms, hire four kinds of workers.
- Coins accumulate at a per-second rate based on rooms and workers while the page is open.
- See rooms and employees appear on a pixel-art top-down canvas.
- Progress auto-saves to browser `localStorage` (no cross-device sync yet).

## Architecture

- `src/game.ts` holds data for worlds, rooms, employees, questions, and save helpers.
- `src/App.tsx` owns the gameplay and Canvas 2D renderer.
- `src/styles.css` provides the responsive UI.
- Canvas uses deliberately crisp, pixelated 800 × 560 artwork; no external game asset dependencies.

## Scope and limitations

This is a **playable foundation**, not a finished production game. The English question bank is small and built in. There is not yet account login, AI question generation, walking NPC animation, movable furniture, multiplayer, server-side persistence, audio, or working alternative worlds. The top-down room layouts are preset rather than freely placed. Offline earnings are not awarded.

Future subject worlds can use the `subject` and `WORLD_INFO` structures to implement their own themes, progression and question sets. Server-side data should be considered before enabling competitive economies.
