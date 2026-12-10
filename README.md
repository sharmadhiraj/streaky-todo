# Streaky ToDo

Track daily or weekly goals and keep your streaks going. Runs entirely in the browser, installable and usable offline.

**Live:** https://sharmadhiraj.github.io/streaky-todo/

![Streaky ToDo demo](demo.gif)

## Features

- A today view: goals due today with progress, the rest under "Not due today"
- Daily goals on the weekdays you choose, or weekly goals with a target count
- Mark today or yesterday from the list, or any past day from the history grid
- Current and longest streak per goal
- Start date, ongoing/completed status
- JSON export and import for backups, from the menu in the header
- Light and dark theme: follows your system, or switch with the header button

## Mobile apps

Prefer a native app? Streaky is also on the stores.

| | |
|---|---|
| **[App Store](https://apps.apple.com/us/app/streaky-todo-habit-tracker/id6841301164)** | iPhone and iPad |
| **[Google Play](https://play.google.com/store/apps/details?id=np.com.dhirajsharma.streaky_todo)** | Android |

## How streaks work

| Goal   | Streak counts                       | A streak breaks when                      |
|--------|-------------------------------------|-------------------------------------------|
| Daily  | Consecutive completed days          | A tracked weekday passes without a check  |
| Weekly | Consecutive weeks reaching the goal | A finished week falls short of the target |

Today (or the current week) never breaks a streak until it is over. Weeks start on Monday.
Updating a past day recalculates the streak.

## Data

Everything is stored in your browser's `localStorage`. Clearing site data deletes it, so use **Export** now and then.
Data from the first version of the app is migrated automatically.

## License

MIT

## Development

Requires Node 20.19 or newer.

```bash
npm install
npm run dev        # start the dev server
npm test           # unit tests
npm run build      # type-check and production build into dist/
```

Code layout: `src/lib` holds the pure logic (dates, streaks, storage, backup), `src/hooks` the state, and
`src/components` the UI.
