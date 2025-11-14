# KN‑Lang Games (Text Adventure + Quiz Master)

Modern React + Vite single‑page app featuring a Text Adventure and a Quiz Master game. Built with Material UI and Tailwind CSS. Local‑only quiz questions by default, adaptive difficulty, shuffle‑once queue, category balancing, save/load state, and playful KN‑Lang terminology (Squad/Doodle/Quark).

## Tech stack
- React + Vite
- React Router
- Material UI (MUI)
- Tailwind CSS v4 (with `@tailwindcss/postcss`)

## Features
- Text Adventure: room navigation, inventory, interactables, objective banner, tooltips, mobile action bar.
- Quiz Master: non‑repeating 10‑question session, adaptive difficulty, Mixed 4/3/3 category balance, witty feedback, end review with rank chip.
- Save/Load/Reset via localStorage for both games.
- Responsive AppBar + Drawer, full‑width content.

## Getting started
1) Install
```
npm install
```

2) Run dev server
```
npm run dev
```

3) Build
```
npm run build
```

## Environment variables (optional)
- `.env`
  - `VITE_GOOGLE_API_KEY=your_key_here` (AI question generation utility exists but the app currently runs local‑only by default.)

## Tailwind v4 / PostCSS note
This project uses Tailwind v4 with the new PostCSS plugin.
- `postcss.config.js` uses ESM and `@tailwindcss/postcss`.
- If you update Tailwind, restart the dev server to clear PostCSS cache.

## Project structure (key files)
- `src/App.jsx` – AppBar, Drawer, routes.
- `src/pages/TextAdventure.jsx` – Adventure UI/logic, hints banner, tooltips.
- `src/pages/QuizMaster.jsx` – Queue, adaptive difficulty, review screen, toasts.
- `src/utils/questionApi.js` – AI question utility (disabled by default).
- `postcss.config.js`, `tailwind.config.js` – Tailwind v4 setup.

## Usage
- Text Adventure
  - Move via N/E/S/W buttons or type commands like “go north”.
  - Pick items; use Interact where a room requires something.
  - Watch the Objective banner for guidance.
- Quiz Master
  - Choose Category and Difficulty (or Mixed).
  - Answer MCQs; Submit, then Next.
  - Review end screen for correctness and rank.

## Deployment
- Any static host (Netlify, Vercel, GitHub Pages) works.
  - Build with `npm run build`.
  - Deploy the `dist/` folder.

## Troubleshooting
- Tailwind/PostCSS errors: ensure `@tailwindcss/postcss` is installed and `postcss.config.js` is ESM.
- Styles not updating: restart dev server after editing Tailwind or `.env`.
- Port conflicts: pass `--port 5173` alternative via `npm run dev -- --port 5174`.

## License
MIT (or project‑specific). Update as needed.
