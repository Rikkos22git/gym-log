---
name: Gym Log
description: A personal strength-training log that looks and behaves like a built-in iPhone app; grouped lists, system type, one orange accent.
colors:
  accent-orange: "#ff9500"
  accent-orange-dark: "#ff9f0a"
  accent-orange-text: "#c93400"
  on-accent: "#000000"
  grouped-background: "#f2f2f7"
  grouped-background-dark: "#000000"
  cell: "#ffffff"
  cell-dark: "#1c1c1e"
  cell-elevated-dark: "#2c2c2e"
  fill: "#e9e9ee"
  fill-dark: "#2c2c2e"
  label: "#000000"
  label-dark: "#ffffff"
  secondary-label: "#48484d"
  secondary-label-dark: "#d1d1d6"
  tertiary-label: "#6c6c70"
  tertiary-label-dark: "#98989f"
  separator: "#c6c6c8"
  separator-dark: "#38383a"
  control-edge: "#8e8e93"
  control-edge-dark: "#6c6c70"
  destructive: "#d70015"
  destructive-dark: "#ff6961"
  destructive-tint: "#fde8e8"
  destructive-tint-dark: "#3b1a1a"
typography:
  large-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.01em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.005em"
  section-header:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.01em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.008em"
    fontFeature: "tnum"
  numeral:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 600
    lineHeight: 1
    fontFeature: "tnum"
  subhead:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.3
  footnote:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.35
  tab-label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    letterSpacing: "0.01em"
rounded:
  field: "10px"
  card: "12px"
  primary-button: "14px"
  sheet: "14px"
  pill: "999px"
spacing:
  inset: "16px"
  gap-sm: "8px"
  gap-md: "12px"
  section: "28px"
  target: "44px"
components:
  button-primary:
    backgroundColor: "{colors.accent-orange}"
    textColor: "{colors.on-accent}"
    typography: "{typography.body}"
    rounded: "{rounded.primary-button}"
    height: "52px"
  button-primary-disabled:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.tertiary-label}"
  button-gray:
    backgroundColor: "{colors.cell}"
    textColor: "{colors.accent-orange-text}"
    rounded: "{rounded.field}"
    height: "44px"
  button-plain:
    textColor: "{colors.accent-orange-text}"
    height: "44px"
  button-destructive:
    backgroundColor: "{colors.cell}"
    textColor: "{colors.destructive}"
    rounded: "{rounded.primary-button}"
    height: "52px"
  start-pill:
    backgroundColor: "{colors.accent-orange}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.pill}"
    height: "36px"
    padding: "0 14px"
  text-field:
    backgroundColor: "{colors.cell}"
    textColor: "{colors.label}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    height: "44px"
    padding: "0 16px"
  grouped-list:
    backgroundColor: "{colors.cell}"
    rounded: "{rounded.card}"
  list-row:
    backgroundColor: "{colors.cell}"
    textColor: "{colors.label}"
    padding: "11px 16px"
  exercise-card:
    backgroundColor: "{colors.cell}"
    rounded: "{rounded.card}"
    padding: "14px 16px 16px"
  stepper-button:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.label}"
    rounded: "{rounded.field}"
    size: "44px"
  reps-cell:
    backgroundColor: "{colors.cell}"
    textColor: "{colors.label}"
    typography: "{typography.numeral}"
    rounded: "{rounded.field}"
    width: "60px"
    height: "56px"
  reps-cell-done:
    backgroundColor: "{colors.fill}"
  done-mark:
    backgroundColor: "{colors.accent-orange}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.pill}"
    size: "22px"
  calendar-day-trained:
    backgroundColor: "{colors.accent-orange}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.pill}"
---

# Design System: Gym Log

## Overview

**Creative North Star: "The Native Logbook"**

Gym Log should feel like an app that came with the iPhone. Nothing is invented where iOS already has an answer. It uses grouped inset lists on the grouped gray, the system font with large bold titles, sheets that rise from the bottom, a translucent tab bar, a segmented control for the one setting, and swipe-left to delete. The owner glances at it between sets with tired hands, so recognition beats novelty. Every control should already be familiar before it is touched.

Identity lives in a single decision: **system orange is the only accent**, and it marks what you are doing right now. That covers the primary action, the active tab, a finished set, a day you trained. Everything else is black, white and Apple's grays. Numbers (weights and reps) are the largest, heaviest things in each card, because logging speed is the product.

Light and dark follow the system setting, and there is no in-app appearance switch. Dark mode is true black at the base, with raised gray surfaces for cards and an extra step lighter inside sheets, matching iOS's elevated materials.

**Key Characteristics:**
- Grouped inset lists and cards (12px corners) on the grouped background, with thin separators inset 16px from the leading edge.
- The system font only; a 34px bold large title on every screen; tabular numerals everywhere.
- One accent, system orange, used as a fill with black text, or as a deeper orange when it is text.
- 44px minimum for every tap target, and number controls that grow with Dynamic Type up to a clamp.
- Springs for anything that moves (sheets, swipe rows, new sets and exercises), all interruptible, all instant under Reduce Motion.

## Colors

Apple's grouped palette with one warm accent. Gray carries structure, and orange carries "now".

### Primary
- **System Orange** (#ff9500 light, #ff9f0a dark): the fill for the Save workout button, the Start pill, the done-mark on a logged set, trained days in the History calendar, and the sidebar brand tile. It always sits under black text (9.5:1 light, 10.2:1 dark), never white, because white on orange fails contrast.
- **Deep Orange** (#c93400): the light-mode orange for anything that is *text* or a thin line: plain buttons (Cancel, Save, Done, + Set, Show numbers), the active tab, the date, links, focus rings, the caret, and the progress-chart line. It reads 5.3:1 on white and 4.7:1 on the grouped gray. In dark mode the regular orange (#ff9f0a) already passes, so it serves both roles.

### Neutral
- **Grouped Background** (#f2f2f7 light, #000000 dark): the page behind every list and card.
- **Cell** (#ffffff light, #1c1c1e dark; #2c2c2e inside sheets in dark): list rows, exercise cards, charts, text fields, the calendar.
- **Fill** (#e9e9ee light, #2c2c2e dark): stepper buttons, the segmented-control track, a logged reps cell, pressed rows, and disabled primary buttons.
- **Label** (#000000 / #ffffff): titles, names and numbers.
- **Secondary Label** (#48484d / #d1d1d6): list subtitles and supporting lines.
- **Tertiary Label** (#6c6c70 / #98989f): metadata, hints, field headers, tab labels and every placeholder. It is a solid color tuned to 4.5:1 or better, not iOS's translucent gray, which fails contrast.
- **Separator** (#c6c6c8 / #38383a): hairline dividers between rows.
- **Control Edge** (#8e8e93 / #6c6c70): the 1px border of text fields and empty reps cells, at 3:1 or better against the cell.
- **Destructive** (#d70015 / #ff6961, with a #fde8e8 / #3b1a1a tint for error banners): Discard, Delete workout, the swipe-delete action (always #d70015 with white text) and error text.

### Named Rules
**The One Accent Rule.** Orange is the only hue besides destructive red. A second accent, a gradient or a colored section background is never allowed. If something needs emphasis and isn't "now", use weight or size.

**The Fill-or-Text Rule.** Orange as a surface uses #ff9500 or #ff9f0a under black text. Orange as text or a line on a light surface uses #c93400. Never put white text on orange.

**The Hint Is Not a Value Rule.** Placeholders use Tertiary Label. Text fields say "e.g. …", and number fields show last time's figure as a hint only. Nothing in a placeholder is ever saved.

## Typography

**Display Font:** System (-apple-system, SF Pro on Apple devices, with system-ui fallbacks)
**Body Font:** System, the same stack

**Character:** One family doing everything, as iOS does. Hierarchy comes from size and weight steps, never from a second face. The root follows the iPhone's text-size setting (`font: -apple-system-body`), so every rem scales with it.

### Hierarchy
- **Large Title** (700, 2.125rem / 34px, 1.2): one per screen (Today, History, Progress, Workouts, Settings), or the workout name while you log.
- **Title** (700, 1.375rem / 22px, 1.25): exercise names in the session editor and empty-state headlines.
- **Section Header** (700, 1.25rem / 20px): month headers in History and section headers in Settings (iOS's "prominent" header style, not small capitals).
- **Body** (400–600, 1.0625rem / 17px, 1.3): list titles (600), fields, buttons (600) and sheet titles (600).
- **Numeral** (600, up to 1.625rem / 26px, tabular): weights in the stepper and reps in cells. These are the heaviest text inside a card.
- **Subhead** (400, 0.9375rem / 15px): list subtitles, "Last time …", progress counts.
- **Footnote** (500, 0.8125rem / 13px): field headers, hints, metadata, the Weight and Reps row labels.
- **Tab Label** (500, 0.6875rem / 11px, capped at 13px): under the tab icons.

### Named Rules
**The Numbers First Rule.** Within an exercise card, the weight and the reps are always larger and heavier than the label beside them. If a design makes "Weight" louder than "25", it is wrong.

## Layout

Phone first at 375–390px. Screens have 16px side padding, grouped lists run edge to edge within that padding, and row content and separators start 16px in from the card edge. Sections are separated by about 28px, and content inside a card by 8–12px.

The tab bar sits fixed at the bottom with five tabs: Today, History, Progress, Workouts, Settings. The Save workout button is sticky just above it, on a fade into the background. At 56rem (896px) and wider the tab bar becomes a 16rem translucent sidebar, iPad-style, with the "Gym Log" brand tile on top. Content centres in a column up to 50rem wide. History puts the month calendar (18rem, sticky) beside the session list, and Progress shows its two charts side by side.

Sheets rise from the bottom, are at most 34rem wide, and float 1.5rem above the bottom edge on desktop.

## Elevation & Depth

Depth is tonal first. Cells sit on the grouped background, and in light mode they carry an almost invisible 1px shadow (`0 1px 2px rgba(0,0,0,0.06)`) that disappears in dark mode, where lighter grays do the lifting instead. Real shadows are kept for things that float: sheets (`0 -4px 30px rgba(0,0,0,0.16)`), the exercise-suggestion dropdown and chart tooltips (`0 10px 30px rgba(0,0,0,0.16)` plus a hairline ring), and the selected segment.

Translucency is used in exactly one place: the tab bar and desktop sidebar, a material (`blur(20px) saturate(180%)` over 78–80% white or near-black) that content scrolls beneath. With Reduce Transparency on, it becomes solid.

### Named Rules
**The One Material Rule.** Only the navigation layer is translucent. Content, cards and sheets are opaque.

## Shapes

Continuous, gentle rounding with two main radii: 12px for containers (grouped lists, exercise cards, charts, the calendar) and 10px for controls (fields, stepper buttons, reps cells, secondary buttons). The large primary and destructive buttons use 14px, and the top corners of sheets use 14px. Pills (the Start button, the New button) and marks (the done-dot, trained calendar days) are full circles or capsules. There are no sharp corners, no rotated shapes and no decorative borders.

## Components

### Buttons
- **Shape:** 10px for standard, 14px for the 52px-tall primary and destructive buttons, capsules for Start and New.
- **Filled (primary):** orange fill, black 17px semibold text, full width. Disabled turns gray fill with tertiary text.
- **Gray:** a white (or raised gray) cell with deep-orange text, used for Export, Import, Create a workout and Cancel in confirmations.
- **Plain:** deep-orange text only, for sheet bar actions (Cancel, Save, Done), + Set, Show numbers and Start an empty workout.
- **Destructive:** a cell with red text, or red plain text for Discard.
- **States:** on press, scale to 0.97 and fade to 0.8 opacity; on desktop hover, a slight darkening. Under Reduce Motion the scale is dropped.

### Grouped Lists
- **Style:** a cell-colored container with 12px corners and clipped overflow. Each row is at least 44px tall with 11px × 16px padding. A hairline separator starts 16px in; a gray chevron trails rows that navigate.
- **Swipe to delete:** drag left to reveal an 88px red Delete action, or fling past 60% of the width to delete straight away. Either way a confirmation sheet follows.

### Exercise Card (signature)
A 12px card holding the name in Title type, a done/total count, a "⋯" button for set details, and "Last time" in Subhead with the figures in Label. Below that is a Weight row with the stepper (− value kg +) and a Reps row of cells.
- **Reps cell:** 60–76 × 56–68px with a 10px corner. Empty, it shows a 1px control edge, with last time's reps as a tertiary hint. Logged, it turns to a gray fill with a 22px orange done-dot carrying the set number, which pops in with a short overshoot.

### Inputs / Fields
- **Style:** a cell background, 10px corners, a 1px control-edge ring, 44px tall and 17px text. Every text field has a visible 13px header above it.
- **Focus:** the edge turns orange with a 1px orange ring.
- **Placeholder:** Tertiary Label, phrased "e.g. Push day" or "e.g. Bench press".

### Steppers
Square 44–52px buttons with a gray fill and an icon, either side of a typeable numeral. They snap to 2.5 kg or 5 lb steps.

### Segmented Control
A gray track with a 2px inset holding equal segments. The selected segment is a white thumb with a soft shadow (#636366 in dark).

### Navigation
- **Tab bar:** five icon-over-label tabs on the translucent material. The active tab is deep orange with a heavier stroke; inactive tabs are tertiary gray.
- **Sidebar (≥ 56rem):** rows with orange icons and 17px labels. The active row has a gray fill and semibold text.

### Sheets
Bottom sheets on a dimmed backdrop with a grabber, a 44px bar with a plain leading action, a centred semibold title and a trailing action, and a grouped-background body. They spring up (damping 0.86, response 0.32 s), can be dragged down to dismiss using velocity projection, and close on Escape or a backdrop tap.

### History Calendar
A month grid in a 12px card, Monday first, with narrow weekday letters in tertiary gray. Trained days are filled orange circles with black numerals that open that workout, and today's date is deep orange and bold.

## Do's and Don'ts

### Do:
- **Do** use an existing iOS pattern before inventing one: grouped lists, sheets, segmented controls, swipe actions, a large title.
- **Do** keep every tap target at 44px or more, including icon buttons.
- **Do** put orange fills under black text (9.5:1), and use #c93400 for orange text on light surfaces.
- **Do** write placeholders as "e.g. …" in Tertiary Label, and never save them.
- **Do** drive all motion through the shared spring so it can be interrupted, and make it instant under Reduce Motion.
- **Do** give dark-mode sheets the elevated grays (#1c1c1e background, #2c2c2e cells).

### Don't:
- **Don't** add a second accent color, gradients or tinted section backgrounds.
- **Don't** use iOS's translucent gray for text or placeholders. Use the solid tertiary label, which passes 4.5:1.
- **Don't** put white text on orange.
- **Don't** apply blur anywhere except the navigation material.
- **Don't** use Apple logos, trademarks or copied Apple assets. The style is matched, never the brand.
- **Don't** bring back the retired Stamp Card details (tilted seals, indigo, vermilion, paper tones).
