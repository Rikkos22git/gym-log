---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["src/screens/TodayScreen.tsx"]
---

# Surface: Gym Log app (all screens)

Scope: the whole app shell and its five tabs (Today, History, Progress, Workouts, Settings), plus the History session detail. Mode: Operate.
Audience/job: the owner, on iPhone between sets, logging weight and reps against last time; reviewing history and graphs later (also desktop).
Constraints: visual-only redesign (no feature, data or model change); standard controls; 44pt targets; system light/dark; reduced motion/transparency respected; no GitHub branding or copied assets; no new dependencies.
Memorable moment: the floating capsule tab bar whose active pill springs between tabs.
Unresolved: none.

## Direction contract

THESIS: A calm, list-first iPhone tool where color only ever means something, structured like a modern code-review app's detail and list screens. Refuses the dark-dashboard-with-neon gym default and card-grid stat tiles.

OWN-WORLD: Plate Blue. Light: ground #f3f5f8, surface #ffffff, ink #14181f, secondary #5a6472, plate blue #1d5fd1 (selection, links, primary action), plate green #1b7f3b success, plate yellow #8a6100 warning, plate red #cc2a2a destructive. Dark: #0c0f14 / #171c24 / #eef1f5 / #a3adba, blue #5b9bff, green #4cc070, yellow #f2c230, red #ff6b6b. System font, tabular numerals. Outline icons (24 grid, 1.75 stroke) before every row title and on actions; filled icons only in the tab bar. Glass only on the floating layer.

STORY: Open Today, tap a workout row, log numbers, tap the floating Save capsule; History lists sessions as icon rows; tap one for a detail screen with a floating back button, context line, big title and chips.

FIRST VIEWPORT: Today: 34px large title and date; workouts as a grouped section with a gray band header and full-width icon rows (dumbbell icon, name, exercise count, chevron); floating capsule tab bar (5 tabs, active pill) above the home indicator.

FORM: seed: none (pinned) — "Use them as the main visual reference, so the app ends up with a similar structure and feel. Add more icons so it feels livelier, and propose a new color scheme." Signature: the active pill springing between tabs in the floating capsule bar; floating glass back/action buttons on detail screens.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
