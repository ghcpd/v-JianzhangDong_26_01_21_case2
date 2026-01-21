# Habit Quest — Gamified Habit & Productivity Tracker

A colorful React + TypeScript UI that lets people add habits, track streaks, earn XP, and unlock playful achievements. Built as a single-page demo with Vite for instant startup.

## Real-world use case
Keep daily habits fun: log completions, pause or remove habits safely, and stay motivated with badges and XP that celebrate consistency.

## Features
1) Add & manage habits — form captures name, category, frequency, and custom color/icon; habits land on the board immediately.  
2) Update habit progress — mark today done to increment streaks, completions, and XP (10 XP per completion) while preventing double-counting.  
3) Delete or pause — pause/resume toggles visibility cues; delete includes a confirmation prompt.  
4) Dashboard & analytics — grid of habit cards with streak counters, progress bars, status chips, sorting, and category/status filters.  
5) Gamification & achievements — derived badges (streak, collector, XP hoarder) with lock/unlock states and vivid badge colors.

## Tech & design notes
- React 18 + TypeScript, Vite dev server.  
- Palette: energetic warm accents (#f97316, #ec4899) plus cool focus tones (#22d3ee, #7c3aed); dark base (#0f172a) for contrast.  
- Typography: Space Grotesk for headings, Manrope for body for a playful yet readable hierarchy.  
- Spacing: 4/8/12/16/24/32 scale; rounded cards (16–24px) and soft shadows for a tactile feel.  
- Layout: responsive grid; habit cards auto-fit; hero uses split grid with animated orbital accent.  
- Interactions: buttons lift on hover, progress bars animate width; paused habits are dashed/low-opacity.

## Quick start (Windows)
1. Install Node.js 18+ if you do not have it.  
2. Double-click `start.bat` (or run it from PowerShell). It will install dependencies on first run and open http://localhost:5173.  
3. To stop, close the dev server terminal.

## Project structure
- `index.html` — Vite entry with font imports.  
- `src/main.tsx` — mounts React root.  
- `src/App.tsx` — page shell, state, and feature wiring.  
- `src/components/*` — UI pieces: form, cards, filters, achievements, stats header.  
- `src/utils.ts` — streak/progress math and badge derivation.  
- `src/styles.css` — palette, typography, spacing, and component styles.  
- `start.bat` — one-click install + dev server for Windows.

## How the features are implemented
- Add & manage: `HabitForm` builds a typed `Habit` with UUID, user-picked color/icon, category, and frequency; pushes to state.  
- Update progress: `updateHabitCompletion` (in `src/utils.ts`) guards against double completion per day, bumps streak/XP/completions, and stamps `lastCompleted`.  
- Delete/pause: `HabitCard` wires `Pause` (toggle) and `Delete` (confirmation) to parent handlers.  
- Dashboard: `App` filters and sorts habits; `HabitCard` shows streak, XP, status chips, and a weekly-goal progress bar.  
- Gamification: `deriveAchievements` computes badge unlocks from totals, streaks, and completion counts; `AchievementsPanel` renders lock/unlock states.

## Development scripts
- `npm run dev` — start Vite dev server.  
- `npm run build` — production build.  
- `npm run preview` — preview build output.

Enjoy leveling up your habits!
