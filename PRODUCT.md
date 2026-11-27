# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript, Recharts for graphs, browser localStorage behind one storage module (`src/lib/storage.ts`) so it can be swapped later. No other dependencies without asking. No backend, no login.

## Users

One person: the owner, logging their own strength training. Primary use is on an iPhone in Safari, one-handed, between sets at the gym; secondary use is a desktop browser at 1280px for reviewing history and progress.

## Product Purpose

A personal workout log. The owner defines exercises (name + usual number of sets) and groups them into named workouts (e.g. "Push day"). On training day they open a workout, every exercise appears with its planned set rows, and they fill in today's weight and reps, seeing what they did last time. Saved sessions build a history and per-exercise progress graphs (heaviest weight per session, total volume per session = sum of reps × weight). Success: logging a set takes seconds and never loses data.

## Positioning

Built around the owner's own routine rather than a catalog: the plan (workouts → exercises → set count) is defined once, and each session is just filling in numbers against last time.

## Operating Context

- Mid-workout: tired, possibly sweaty hands, short rest windows, glancing at the phone between sets. Gym lighting varies; dark mode matters.
- Sessions are filled in over 45–90 minutes; Safari may reload the tab when switching apps, so the in-progress session is autosaved as a draft until "Save workout" or "Discard".
- Review happens later, on phone or desktop.
- Local-only for now: the app is served from the owner's Mac (Vite dev/preview on the LAN). Hosting on static HTTPS (GitHub Pages / Netlify) with offline support is a possible later step that needs explicit approval.

## Capabilities and Constraints

- Exercises: name + default set count. Renaming keeps history (sessions reference exercise ids).
- Workouts (templates): name + ordered list of exercises.
- Session logging: date auto-set and editable; start from a workout or add single exercises (name suggestions from existing exercises); one weight per exercise applied to all sets, overridable per set; reps per set; add/remove sets on the day; blank sets dropped on save; "last time" shown per exercise.
- History: list of saved sessions; view, edit, delete with confirmation.
- Progress: per-exercise graphs, friendly empty state until there is enough data.
- Settings: weight unit kg (default) or lbs, applied to every displayed weight; weights stored canonically in kg. Export / import a JSON backup file.
- Explicitly out of scope: accounts, sync, social, AI, notifications, any feature not listed above.
- Changing the saved data format after workouts exist requires asking the owner first.

## Brand Commitments

None. Requested feel: calm, focused, readable mid-workout.

## Evidence on Hand

No real workout data yet. Any demo data used for screenshots or tests is synthetic and must not ship as default content.

## Product Principles

1. Logging speed beats completeness: the common path (repeat last time, adjust a number, next set) is the fewest taps.
2. Never lose a set: autosave drafts, confirm destructive actions, offer a backup.
3. Last time is always visible while logging; it is the target to beat.
4. Numbers first: weights and reps are the largest, clearest things on screen.
5. Nothing beyond the owner's list.

## Accessibility & Inclusion

Apple HIG baseline: touch targets at least 44pt, Dynamic-Type-friendly sizing, sufficient contrast in light and dark, full keyboard/VoiceOver labels, motion respects prefers-reduced-motion.
