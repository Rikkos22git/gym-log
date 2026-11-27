---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["src/screens/TodayScreen.tsx"]
---

# Surface: Gym Log app (all screens)

Scope: the whole app shell and its five tabs (Today, History, Progress, Workouts, Settings). Mode: Operate.
Audience/job: the owner, on iPhone between sets, logging weight and reps against last time; reviewing history and graphs later (also 1280px desktop).
Constraints: standard platform controls (tab bar → sidebar on desktop, sheets, steppers, segmented control); 44pt targets; follows system light/dark; reduced motion respected.
Memorable moment: the vermilion seal pressing onto a set the instant its reps are entered.
Unresolved: none.

## Direction contract

THESIS: Training as attendance. Every finished set is inked with a small vermilion seal; every saved session earns its stamp on the card. Refuses the category default of a dark dashboard with a neon accent and pill chips.

OWN-WORLD: Light: plain cool paper ground #F2F2EE, sumi ink #1C1F26, indigo #2C3B57 for secondary data and links, vermilion shu #D2462B only for seals, the primary action and personal bests. Dark: indigo-black #10141C ground, raised #182030, paper-white ink #ECEAE4, vermilion #EE6A4C. Hairline rules (1px) divide modules; no drop-shadowed cards. System sans (SF Pro) with tabular numerals; numbers are the largest type.

STORY: Open Today, tap Push day, every exercise appears with its planned set cells showing last time's reps faintly; tap a cell, it fills, a seal presses on; Save workout; History shows the stamp.

FIRST VIEWPORT: Today with a draft: workout name (30px bold) and date on one line block, Discard at top right; first exercise block: name 22px, Last time line in indigo, weight stepper (44px buttons), reps cells 62x56 with seals on done sets, +Set; Save workout (vermilion, 54px) pinned above the 5-tab bar.

FORM: Stamp Card (dojo keiko attendance card), grounded list position 6 of 7, seed:dd455dbcfe33424d. Raises: hairline rule system (from high-density web), guide line naming position in header (from lexicon), fixed-width tabular cells (from split-flap), History as whole-cell stamp grid (from event catalog). Signature interaction: seal press (scale 1.35→1, rotate -14°→-8°, ink opacity 0→1, spring), set cell springs in on +Set, sheets spring with drag-to-dismiss, swipe-to-delete rows.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
