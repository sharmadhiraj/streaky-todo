# Streaky ToDo

Offline-first habit and goal streak tracker (React 19, TypeScript, Vite). Data lives in localStorage.

## Commands

- `npm run dev`: dev server
- `npm test`: vitest (needs Node 20.19+)
- `npm run build`: type-check and build into `dist/`

## Layout

- `src/lib`: pure logic (dates, streaks, storage, backup, migrate) with unit tests
- `src/hooks`: state (todos, toast, today)
- `src/components`: UI
- `public/sw.js`: service worker for offline use

## Rules

- Keep logic in `src/lib`, components thin.
- Weeks start on Monday. Today never breaks a streak.
- Keep the UI minimal: no accounts, sync or extra dependencies.
