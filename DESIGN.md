---
name: Gym Log
description: A personal strength-training log inked like a dojo attendance card; paper, sumi ink, indigo, one vermilion seal.
colors:
  shu: "#c23a22"
  shu-dark: "#ee6a4c"
  on-shu: "#ffffff"
  on-shu-dark: "#10141c"
  indigo: "#2c3b57"
  indigo-dark: "#a9bbdf"
  sumi-ink: "#1c1f26"
  paper-ink-dark: "#eceae4"
  ink-secondary: "#464b55"
  ink-secondary-dark: "#c2c5cc"
  ink-tertiary: "#5f6470"
  ink-tertiary-dark: "#9aa0ab"
  cool-paper: "#f2f2ee"
  indigo-black: "#10141c"
  paper-raised: "#fafaf7"
  indigo-raised-dark: "#182030"
  paper-pressed: "#e9e9e3"
  indigo-pressed-dark: "#1f2839"
  hairline: "#d8d8d0"
  hairline-dark: "#283143"
  control-edge: "#8c8c84"
  control-edge-dark: "#5f6c85"
  danger: "#a32116"
  danger-dark: "#ff8a78"
  danger-wash: "#f6e3df"
  danger-wash-dark: "#3a1f1d"
  chart-grid: "#e0e0d8"
  chart-grid-dark: "#232c3d"
  chart-axis: "#b9b9af"
  chart-axis-dark: "#3d485d"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, 'Segoe UI', Roboto, sans-serif"
    fontSize: "2rem"
    fontWeight: 750
    lineHeight: 1.1
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.012em"
  numeral:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "min(1.625rem, 34px)"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 650
    lineHeight: 1.4
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"
  body-secondary:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
  caption:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
  tab-label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "min(0.6875rem, 13px)"
    fontWeight: 500
    lineHeight: 1.2
rounded:
  seal: "0.375rem"
  sm: "0.5rem"
  md: "0.625rem"
  lg: "0.75rem"
  sheet: "1rem"
spacing:
  2xs: "0.125rem"
  xs: "0.375rem"
  sm: "0.625rem"
  md: "0.75rem"
  lg: "1rem"
  gutter: "1.25rem"
  group: "1.75rem"
components:
  button-primary:
    backgroundColor: "{colors.shu}"
    textColor: "{colors.on-shu}"
    typography: "{typography.title}"
    rounded: "{rounded.lg}"
    padding: "0 1.125rem"
    height: "3.375rem"
  button-primary-disabled:
    backgroundColor: "{colors.paper-pressed}"
    textColor: "{colors.ink-tertiary}"
  button-secondary:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.sumi-ink}"
    rounded: "{rounded.lg}"
    padding: "0 1.125rem"
    height: "2.75rem"
  button-quiet:
    textColor: "{colors.indigo}"
    rounded: "{rounded.lg}"
    padding: "0 1.125rem"
    height: "2.75rem"
  button-destructive:
    backgroundColor: "{colors.danger-wash}"
    textColor: "{colors.danger}"
    rounded: "{rounded.lg}"
    padding: "0 1.125rem"
    height: "3.25rem"
  button-start:
    backgroundColor: "{colors.sumi-ink}"
    textColor: "{colors.cool-paper}"
    rounded: "{rounded.lg}"
    padding: "0 1rem"
    height: "2.75rem"
  stepper-button:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.sumi-ink}"
    rounded: "{rounded.md}"
    size: "clamp(44px, 2.75rem, 52px)"
  reps-cell:
    textColor: "{colors.sumi-ink}"
    typography: "{typography.numeral}"
    rounded: "{rounded.md}"
    width: "clamp(60px, 3.75rem, 76px)"
    height: "clamp(56px, 3.5rem, 68px)"
  reps-cell-done:
    backgroundColor: "{colors.paper-raised}"
  set-seal:
    backgroundColor: "{colors.shu}"
    textColor: "{colors.on-shu}"
    typography: "{typography.caption}"
    rounded: "{rounded.seal}"
    size: "1.375rem"
  text-field:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.sumi-ink}"
    rounded: "{rounded.md}"
    padding: "0 1rem"
    height: "3rem"
  segmented:
    backgroundColor: "{colors.paper-pressed}"
    rounded: "{rounded.lg}"
    padding: "0.1875rem"
  segmented-selected:
    backgroundColor: "{colors.paper-raised}"
    textColor: "{colors.sumi-ink}"
    height: "2.75rem"
  tab-bar:
    textColor: "{colors.ink-tertiary}"
    typography: "{typography.tab-label}"
    height: "3.25rem"
  tab-bar-active:
    textColor: "{colors.sumi-ink}"
  list-row:
    backgroundColor: "{colors.cool-paper}"
    textColor: "{colors.sumi-ink}"
    padding: "0.75rem 0"
    height: "4rem"
  stamp-card:
    backgroundColor: "{colors.paper-raised}"
    rounded: "{rounded.md}"
    padding: "0.5rem"
  stamp-day-seal:
    backgroundColor: "{colors.shu}"
    textColor: "{colors.on-shu}"
    width: "78%"
  sheet:
    backgroundColor: "{colors.cool-paper}"
    rounded: "{rounded.sheet}"
    padding: "1rem 1.25rem"
  chart-card:
    backgroundColor: "{colors.paper-raised}"
    rounded: "{rounded.md}"
    padding: "1rem 1rem 0.5rem"
---

# Design System: Gym Log

## Overview

**Creative North Star: "The Stamp Card"**

Training as attendance. The app is a dojo keiko card kept in sumi ink on cool paper: every finished set is inked with a small vermilion seal, and every saved session earns its stamp on the month card. Everything else stays quiet so the numbers (weight and reps) are the largest, clearest marks on the page, readable at a glance between sets in uneven gym light.

The surface is flat and ruled rather than carded. Modules are divided by 1px hairlines, lists sit directly on the paper ground, and the few framed objects (the stamp card, chart cards, banners) carry a hairline border on a slightly raised paper, never a drop shadow. Controls are standard platform controls (tab bar, sheets, steppers, segmented control) drawn in the world's ink, so the app reads as an iPhone utility first and a stamp card second. It follows the system: light and dark come from `prefers-color-scheme` with no in-app switch, sizes are in rem so iOS Dynamic Type flows through (`font: -apple-system-body`), and `prefers-contrast: more` collapses secondary text to ink.

The system refuses the category default for fitness trackers: a dark dashboard with a neon accent and pill chips.

**Key Characteristics:**
- One vermilion, spent only on seals, stamped days, the primary Save action and the "Best" label.
- Hairline-ruled modules on a flat paper ground; no drop-shadowed cards.
- Tabular numerals everywhere; numbers outrank every label.
- Platform controls at 44px minimum, clamped so Dynamic Type grows them without breaking rows.
- Springs, not durations, for everything the hand moves; one 420ms seal press for the signature moment.

## Colors

A cool, near-monochrome ink-on-paper palette with one indigo for data and one vermilion for the seal. Each token has a light value and a `-dark` counterpart that swaps in under `prefers-color-scheme: dark`.

### Primary
- **Shu Vermilion** (`shu` / `shu-dark`): the seal. Fills the numbered seal on a done set cell, the stamped days on the History card, the primary "Save workout" button, the "Best" label in chart tooltips, the text caret, and (at 24%) text selection. Light text on it is white (`on-shu`, 5.35:1); in dark mode text on it is the indigo-black ground (`on-shu-dark`, 5.97:1). The light value is deliberately deeper than the contract's #D2462B so white button text passes 4.5:1.

### Secondary
- **Sumi Indigo** (`indigo` / `indigo-dark`): secondary data and actions. Links, quiet and text buttons, "Last time" values, per-set weight overrides, "+ Set", the chart series line and dots, and the focus ring (the focus and series roles alias this token in code).

### Neutral
- **Sumi Ink** (`sumi-ink`) / **Paper Ink** (`paper-ink-dark`): all primary text and numerals; the Start button fill.
- **Ink Secondary** (`ink-secondary` / `-dark`): supporting copy, list subtitles, field labels, banners.
- **Ink Tertiary** (`ink-tertiary` / `-dark`): metadata, units, placeholders and ghosted last-time reps, inactive tab labels.
- **Cool Paper** (`cool-paper`) / **Indigo-Black** (`indigo-black`): the ground for screens, lists and sheets.
- **Paper Raised** (`paper-raised`) / **Indigo Raised** (`indigo-raised-dark`): framed objects (stamp card, chart cards, banners), fields, stepper buttons, filled cells, the selected segment.
- **Paper Pressed** (`paper-pressed`) / **Indigo Pressed** (`indigo-pressed-dark`): pressed rows, hover on icon buttons, the active sidebar item, the segmented track, disabled primary.
- **Hairline** (`hairline` / `-dark`): 1px dividers between modules, list rows, sheet heads and the tab bar edge. Decorative only.
- **Control Edge** (`control-edge` / `-dark`): the edge of anything you can operate (stepper buttons, fields, secondary buttons, dashed empty cells, the sheet grabber, chevrons). Meets 3:1 against the ground.
- **Danger** (`danger` / `-dark`) on **Danger Wash** (`danger-wash` / `-dark`): destructive buttons, swipe-to-delete, error banners and form errors.
- **Chart Grid / Chart Axis** (`chart-grid`, `chart-axis` / `-dark`): horizontal grid lines and axis strokes in Progress charts.

### Named Rules
**The One Seal Rule.** Vermilion appears only as a seal (done set, stamped day, the sidebar brand mark) or on the single primary Save action and the "Best" label. Never use it for decoration, headings, selection states, or anything destructive.

**The Separate Danger Rule.** Destructive actions use `danger` on `danger-wash`, never vermilion. A seal means "done"; it must never also mean "delete".

**The Two-Edge Rule.** Hairlines (`hairline`) divide; control edges (`control-edge`) bound things you can touch. Never draw a control with a hairline, or it falls below 3:1.

## Typography

**Display Font:** the system UI face (-apple-system / SF Pro, with system-ui, Segoe UI, Roboto fallbacks)
**Body Font:** the same system face
**Label/Mono Font:** none; tabular numerals (`font-variant-numeric: tabular-nums`, set on body) stand in for mono

**Character:** one platform face in heavy-to-regular weights. Hierarchy comes from size and weight steps (750 / 700 / 650 / 600), with tight negative tracking only on the two largest roles.

### Hierarchy
- **Display** (750, 2rem, 1.1, -0.022em): screen titles and the workout name at the top of a session.
- **Headline** (700, 1.375rem, 1.2, -0.012em): exercise names in the session editor.
- **Numeral** (700, min(1.625rem, 34px), tabular): weight in steppers and reps in set cells; compact steppers drop to 1.25rem. These are the largest marks inside an exercise block.
- **Title** (650, 1.125rem): list row titles, group titles (700), sheet and chart titles (700, 1.0625rem), the Save button (650).
- **Body** (400, 1rem, 1.4): the base, sized by Dynamic Type through `font: -apple-system-body`.
- **Body Secondary** (400, 0.9375rem): screen subtitles, "Last time", list subtitles (two-line clamp), the date field, units.
- **Label** (600, 0.8125rem): row labels ("Weight", "Reps"), chart subtitles, table headers, swipe action text.
- **Caption** (600, 0.75rem): the set number inside a seal (750), per-set weight overrides, weekday under the day number.
- **Tab Label** (500, min(0.6875rem, 13px); active 650): tab-bar labels, capped so they never wrap at large Dynamic Type.

### Named Rules
**The Numbers First Rule.** Within an exercise, the numerals are the largest type; nothing in the block may outsize the Numeral role except the exercise name.

**The Capped Growth Rule.** Type and controls are in rem so Dynamic Type flows through, but anything inside a fixed-width row is capped with `min()` or `clamp()` (numerals at 34px, tab labels at 13px, controls 44–52px, cells 60–76px).

## Layout

**Phone (below 56rem):** a single column, max 40rem, with a 1.25rem side gutter. A fixed tab bar (3.25rem plus the safe-area inset) carries five tabs over a translucent blurred ground (solid when `prefers-reduced-transparency`). Screen heads have 1.25rem top and 1rem bottom padding; groups are separated by 1.75rem.

**Desktop (56rem and up):** a 15rem sidebar (the tab bar turned vertical, with the brand mark) beside one centred 48rem column used by every screen. History sets the 17rem stamp card beside the session list, sticky at 1.5rem from the top. Progress lays its chart cards in two columns.

**Session editor:** the session header (workout name, then a guide line "N of M sets done" under the date) scrolls with the page; it is not sticky, because at 200% Dynamic Type a sticky header took a third of the screen. The Save bar is sticky, sitting 0.75rem above the tab bar on phones and 1rem from the bottom on desktop, faded into the ground by a short gradient. Each exercise is a ruled block (1.125rem top, 1.25rem bottom) with a 3.5rem label column ("Weight", "Reps") and a stepper or a wrapping row of set cells.

**Rhythm:** a small set of steps (0.125, 0.375, 0.625, 0.75, 1, 1.25, 1.75rem). Reps cells sit 0.625rem apart; rows within a block 0.875rem.

## Elevation & Depth

Flat by default. Depth comes from tone (raised paper on the ground, pressed paper for state) and hairlines, not shadows. Shadows exist only on things that float above the page.

### Shadow Vocabulary
- **Sheet lift** (`box-shadow: 0 -8px 32px rgba(16, 20, 28, 0.18)`): bottom sheets, over a `--scrim` backdrop.
- **Popover** (`box-shadow: 0 8px 24px rgba(16, 20, 28, 0.14)`): the exercise-name combobox list.
- **Tooltip** (`box-shadow: 0 4px 16px rgba(16, 20, 28, 0.14)`): chart tooltips.
- **Segment lift** (`box-shadow: 0 1px 3px rgba(16, 20, 28, 0.12)`): the selected segment of a segmented control, as on iOS.
- **Seal knockout** (`box-shadow: 0 0 0 2px var(--bg)`): a ground-coloured ring that separates a set seal from the cell edge it overlaps. Not a shadow.

### Named Rules
**The Floating-Only Rule.** Only sheets, popovers, tooltips and the selected segment cast a shadow. Cards, cells, lists and banners stay flat, framed by a hairline when they need a frame.

## Shapes

Gently rounded rectangles throughout: 0.625rem for cells, fields, steppers and framed cards; 0.75rem for buttons and the segmented track; 0.5rem for menu rows, sidebar items and tooltips; 1rem for sheet tops (all four corners on desktop, where the sheet floats 1.5rem above the bottom). Icon buttons are circles. Seals are small rounded squares (0.375rem, or 22% on stamp-card days) rotated a few degrees off true, like a hand-pressed hanko: -8deg on set seals and the brand mark, and a fixed per-weekday tilt between -2deg and -11deg on stamped days.

Empty reps cells have a 1.5px dashed control edge that turns solid once filled or focused. Icons are one authored SVG set on a 24px grid, 1.75 stroke with round caps and joins (2.25 on the active tab).

## Components

### Buttons
Tactile, plain and platform-shaped.
- **Shape:** rounded rectangle (0.75rem), 44px minimum height; pressing scales to 0.97 over 100ms.
- **Primary:** vermilion with `on-shu` text, 3.375rem tall, 650 weight. One per screen, for "Save workout". Disabled turns to pressed paper with tertiary text.
- **Secondary:** raised paper, control-edge border, ink text; the border darkens to ink on hover.
- **Quiet / Text:** transparent with indigo text; text buttons at 1.0625rem for sheet bars (strong variant 650).
- **Destructive:** danger text on danger wash, 3.25rem tall; a text-only danger variant for in-page delete links.
- **Start:** ink fill with paper text (inverted), 0.75rem radius, on workout rows.

### Steppers
`−  [ value unit ]  +`. Square buttons clamp 44–52px on raised paper with a control edge; press scales to 0.94 on pressed paper. The value field is borderless numeral type with the unit in tertiary; focus draws a 2px inset indigo ring on raised paper.

### Reps Cells and the Set Seal (signature)
Fixed-width tabular cells (clamp 60–76px by 56–68px). Empty: dashed control edge, transparent, last time's reps ghosted as the placeholder in tertiary. Tapping an empty cell fills last time's reps, selected. Focus: solid indigo edge with a 1px indigo ring. Done (reps > 0): solid edge on raised paper, and a 1.375rem vermilion seal carrying the set number presses onto the top-right corner (scale 1.6 to 0.92 to 1, rotate -16 to -7 to -8deg, opacity 0 to 1, 420ms on `cubic-bezier(0.16, 1, 0.3, 1)`). A per-set weight override shows in indigo caption type beneath the cell. "+ Set" is an indigo text control the height of a cell; a new cell springs in (scale 0.6 to 1, flick spring).

### Cards / Containers
- **Corner Style:** 0.625rem.
- **Background:** raised paper.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px hairline.
- **Internal Padding:** 0.5rem (stamp card), 1rem (chart cards), 0.75rem by 1rem (banners).

### Inputs / Fields
- **Style:** raised paper, control-edge border, 0.625rem radius, 3rem tall, 1.0625rem text; labels above in 600 0.875rem secondary ink. Selects add a drawn chevron.
- **Focus:** border turns indigo plus a 1px indigo ring; no glow.
- **Error:** danger text below the field; error banners use the danger wash with a danger border.
- **Combobox:** a field with a leading icon and a floating list (control edge, popover shadow, 0.5rem rows, pressed paper on the active row).

### Segmented Control
A pressed-paper track (0.75rem, 0.1875rem inset) with 44px segments; the checked segment lifts to raised paper with ink text and the segment shadow, animating 180ms.

### Lists
Rows sit on the ground between hairlines, 4rem minimum, 650 1.125rem titles with secondary subtitles and a control-edge chevron. Press fills pressed paper; on hover devices the title underlines in control edge. Swipe left reveals a 5.5rem danger action, with rubber-banding past the edge and momentum projection deciding open or closed.

### Navigation
Phone: a five-tab bar with 26px icons over 13px-capped labels, tertiary at rest, ink and 2.25 stroke when current. Desktop: the same items as a vertical sidebar list (44px rows, 0.5rem radius, pressed paper for the current item) under a brand line led by a small tilted vermilion seal.

### Sheets
Bottom sheets on the ground colour, max 34rem wide, with a control-edge grabber, a three-column bar (cancel / title / action) and a hairline under the head. They open and close on the sheet spring and drag to dismiss with rubber-banding and momentum. Confirmations are sheets with stacked buttons.

### History Stamp Card (signature)
A seven-column month grid on a framed card. Weekday initials in label type; days in tertiary; today ringed with a 1px inset control edge; a day with a saved session is filled by a tilted vermilion seal carrying the date, linking to that session.

### Motion
One spring helper (damping ratio + response, interruptible, velocity-carrying): default 1.0 / 0.35s, sheet 0.86 / 0.32s, flick 0.8 / 0.35s. Colour and border state changes use 160–180ms on `cubic-bezier(0.16, 1, 0.3, 1)`. Under `prefers-reduced-motion` springs jump to their target, sheets fade in over 180ms, and the seal appears without the press.

## Do's and Don'ts

### Do:
- **Do** keep vermilion to seals, stamped days, the one primary Save action and the "Best" label (The One Seal Rule).
- **Do** put white text on light-mode vermilion (#c23a22) and indigo-black text on dark-mode vermilion (#ee6a4c).
- **Do** divide modules with 1px hairlines and bound controls with the control edge (The Two-Edge Rule).
- **Do** set every number in tabular numerals and make weight and reps the largest type in an exercise block.
- **Do** size in rem for Dynamic Type and clamp touch controls (44–52px) and cells (60–76px).
- **Do** use the shared spring presets for anything that moves under the hand, and honour reduced motion and increased contrast.
- **Do** name position with a plain guide line ("N of M sets done") under the title.

### Don't:
- **Don't** use vermilion for destructive actions, errors, headings or selection; use `danger` on `danger-wash`.
- **Don't** put drop shadows on cards, cells or list rows; only floating layers cast shadows.
- **Don't** make the session header sticky; keep the Save bar as the one sticky element in the editor.
- **Don't** add an in-app appearance switch; light and dark follow the system.
- **Don't** add eyebrows or kickers above titles.
- **Don't** drift into the category default: a dark dashboard with a neon accent and pill chips.
