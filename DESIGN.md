---
name: Gym Log
description: A personal strength-training log for iPhone; calm graphite lists, floating glass navigation, and color that only ever means something.
colors:
  plate-blue: "#1d5fd1"
  plate-blue-dark: "#5b9bff"
  plate-blue-tint: "#e6eefb"
  plate-blue-tint-dark: "#1a2a45"
  on-plate-blue: "#ffffff"
  on-plate-blue-dark: "#0c0f14"
  plate-green: "#1b7f3b"
  plate-green-dark: "#4cc070"
  plate-green-tint: "#e4f3e8"
  plate-green-tint-dark: "#173323"
  plate-yellow: "#8a6100"
  plate-yellow-dark: "#f2c230"
  plate-red: "#cc2a2a"
  plate-red-dark: "#ff6b6b"
  plate-red-fill-dark: "#d93a3a"
  plate-red-tint: "#fbe9e9"
  plate-red-tint-dark: "#3a1c1f"
  ground: "#f3f5f8"
  ground-dark: "#0c0f14"
  surface: "#ffffff"
  surface-dark: "#171c24"
  fill: "#e8ecf1"
  fill-dark: "#232a35"
  ink: "#14181f"
  ink-dark: "#eef1f5"
  graphite: "#5a6472"
  graphite-dark: "#a3adba"
  graphite-muted: "#626c7a"
  graphite-muted-dark: "#8f99a7"
  separator: "#d5dbe3"
  separator-dark: "#2a313c"
  control-edge: "#8590a0"
  control-edge-dark: "#66717f"
typography:
  large-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.01em"
  detail-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.2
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
  field: "0.625rem"
  card: "0.75rem"
  tile: "0.5rem"
  capsule: "999px"
spacing:
  inset: "1rem"
  icon-column: "3.375rem"
  section: "1.75rem"
  tabbar: "3.75rem"
components:
  button-primary:
    backgroundColor: "{colors.plate-blue}"
    textColor: "{colors.on-plate-blue}"
    rounded: "{rounded.capsule}"
    height: "3.25rem"
  button-primary-disabled:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.graphite-muted}"
    rounded: "{rounded.capsule}"
  button-tinted:
    backgroundColor: "{colors.plate-blue-tint}"
    textColor: "{colors.plate-blue}"
    rounded: "{rounded.capsule}"
    height: "2.75rem"
  chip:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.capsule}"
    height: "2rem"
  chip-done:
    backgroundColor: "{colors.plate-green}"
    textColor: "{colors.on-plate-blue}"
    rounded: "{rounded.capsule}"
    height: "2rem"
  list-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    padding: "0.6875rem 1rem"
    height: "2.75rem"
  reps-cell:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.numeral}"
    rounded: "{rounded.field}"
    width: "3.75rem"
    height: "3.5rem"
  reps-cell-done:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
---

# Design System: Gym Log

## Overview

**Creative North Star: "The Calibrated Plate"**

In a gym, color is a code: competition plates are blue for 20 kg, green for 10, yellow for 15, red for 25, and nobody paints them for decoration. Gym Log works the same way. The structure is quiet graphite and white, built from lists the owner already knows from iPhone apps, and color appears only when it carries meaning: blue for where you are and what you do next, green for work that is done, red for anything destructive.

The shape of the app is a modern iPhone tool: a floating capsule tab bar with a pill marking the current tab, detail screens with floating round controls, a context line above a big title with status chips beneath it, and full-width rows led by outline icons. The owner glances at it between sets with tired hands, so every control is a familiar one at 44px or more, and numbers stay the largest thing in each block.

Light and dark follow the system. Dark is a deep blue-black ground with raised graphite surfaces, never pure black with a neon accent.

**Key Characteristics:**
- Color as code: blue = selection and the primary action, green = done or gaining, yellow = caution, red = delete. Never decorative.
- Floating navigation layer: a glass capsule tab bar and round glass buttons; content is always opaque.
- Full-width rows on phones with an outline icon, a regular title and a right-aligned figure; rounded containers only at desktop width.
- The system font only; 34px large titles on tabs, 28px titles on detail screens, tabular numerals everywhere.
- One icon language: outline at 1.75 stroke on a 24px grid, filled forms only in the tab bar.

## Colors

Cool graphite neutrals carry structure; four plate colors carry meaning.

### Primary
- **Plate Blue** (light and dark values in `plate-blue` / `plate-blue-dark`): the active tab's icon and label, links and plain-text actions (+ Set, Show numbers, Export backup), the filled Save capsule, the Start pill, trained days in the History calendar, the date chip, focus rings and the chart line. As a fill it sits under white text in light mode and under the dark ground color in dark mode.
- **Plate Blue Tint** (`plate-blue-tint`): the ground of tinted buttons (New, Create a workout, Go to Today), the date chip and empty-state icon discs. Blue text on it stays above 4.5:1.

### Secondary
- **Plate Green** (`plate-green`): logged sets (the numbered check-dot on a reps cell), the "All sets done" chip, and upward change figures on Progress ("+2.5 kg since Nov 28").

### Tertiary
- **Plate Yellow** (`plate-yellow`): reserved for warnings shown as text. No screen uses it yet; do not repurpose it as an accent.
- **Plate Red** (`plate-red`): Discard, the trash buttons, swipe-to-delete, error text and the error banner tint.

### Neutral
- **Ground** (`ground`): the page and the band behind section headers.
- **Surface** (`surface`): rows, exercise blocks, charts, the calendar, fields.
- **Fill** (`fill`): stepper buttons, chips, logged reps cells, pressed rows, the segmented track, disabled primary buttons.
- **Ink** (`ink`): titles, names, numbers, inactive tab icons.
- **Graphite** (`graphite`): row icons, list subtitles, chip text, figures.
- **Graphite Muted** (`graphite-muted`): metadata, hints, field headers, placeholders; tuned to at least 4.5:1 on ground and surface.
- **Separator** (`separator`) and **Control Edge** (`control-edge`, at least 3:1): hairlines between rows, and the 1px edge of fields and empty reps cells.

### Named Rules
**The Plate Code Rule.** Each plate color has one meaning and keeps it on every screen. If something needs emphasis and has no meaning to carry, use weight or size, never a color.

**The Done Is Green Rule.** Completion is plate green: a logged set, a finished session, a gain. Blue never marks "done", and green never marks "selected".

**The Hint Is Not a Value Rule.** Placeholders use Graphite Muted. Text fields say "e.g. …", number fields show last time's figure as a hint only, and nothing in a placeholder is ever saved.

## Typography

**Display Font:** System (-apple-system, SF Pro on Apple devices, with system-ui fallbacks)
**Body Font:** System, the same stack

**Character:** One family doing everything, as iOS does. Hierarchy comes from size and weight, never from a second face. The root follows the iPhone's text-size setting (`font: -apple-system-body`), so every rem scales with it.

### Hierarchy
- **Large Title** (700, 2.125rem, 1.2): one per tab screen, or the workout name while logging.
- **Detail Title** (700, 1.75rem, 1.2): the workout name on a History detail screen, under its context line.
- **Title** (700, 1.375rem, 1.25): exercise names and empty-state headlines.
- **Section Header** (700, 1.25rem, sentence case): month headers in History and section headers in Settings. Never small capitals.
- **Body** (400–600, 1.0625rem, 1.3): row titles, fields, buttons, sheet titles.
- **Numeral** (600, up to 1.625rem, tabular): weights in steppers and reps in cells; the heaviest text in an exercise block.
- **Subhead** (400–500, 0.9375rem): row subtitles, "Last time …", chips, context lines.
- **Footnote** (500, 0.8125rem): field headers, hints, metadata, the Weight and Reps labels, change figures.
- **Tab Label** (500, 0.6875rem, capped at 13px; 600 when selected).

### Named Rules
**The Numbers First Rule.** Within an exercise block, the weight and reps are always larger and heavier than the label beside them. If "Weight" is louder than "62.5", it is wrong.

## Layout

Phone first at 375–390px with 16px side padding. Rows, exercise blocks, charts and the calendar run edge to edge (they bleed through the padding) with hairlines above and below; row content starts 16px in. A row with a leading icon puts its separator at 54px, where the text starts. Sections are about 28px apart, and section headers sit on the gray ground above their rows.

The tab bar is a floating capsule up to 26rem wide, centred, 3.75rem tall, held 0.5rem above the bottom edge or just inside the home-indicator inset. Screens reserve bottom padding so nothing hides beneath it. The Save capsule is sticky just above the tab bar on a fade into the ground.

Detail screens put a sticky row of floating controls at the top (round back button at the leading edge, a capsule of actions at the trailing edge), then a context line with an icon ("History / December 2026"), the detail title, and a row of chips.

At 56rem (896px) and wider the tab bar becomes a 16rem sidebar with the brand tile on top, and content centres in a column up to 50rem. Lists, exercise blocks, charts and the calendar become 12px-rounded containers with a hairline ring. History puts the month calendar (18rem, sticky) beside its sessions, and Progress shows its two charts side by side.

## Elevation & Depth

Content is flat and opaque: surfaces sit on the ground, separated by hairlines rather than shadows. Depth belongs to the floating navigation layer only, which is translucent glass (`blur(24px) saturate(1.6)` over a 72% surface tint) with a hairline edge and a soft lifted shadow, so content visibly scrolls beneath it. The primary Save capsule casts a soft blue-tinted shadow while enabled, because it floats too.

### Shadow Vocabulary
- **Glass lift** (`0 6px 24px rgba(20,24,31,0.12), 0 1px 3px rgba(20,24,31,0.08)`; dark `0 6px 24px rgba(0,0,0,0.5)`): the tab bar capsule, floating back and action buttons.
- **Primary float** (`0 6px 20px` of plate blue at 35%, plus `0 1px 3px rgba(0,0,0,0.12)`): the enabled Save capsule.
- **Sheet** and **popover** shadows: unchanged from the sheet and suggestion-list components.

### Named Rules
**The One Material Rule.** Glass appears only on floating navigation and controls: the tab bar and the detail-screen buttons. Rows, cards, chips, charts and sheets are opaque. With Reduce Transparency on, glass becomes solid surface.

## Shapes

Capsules for anything you press that floats or acts (the tab bar, the tab pill, the Save button, Start, New, chips, round icon buttons); 10px corners for fields, stepper buttons and reps cells; 12px corners for containers, but only at desktop width. On phones content blocks are full width with square edges, like native list rows. The desktop brand tile uses 8px.

## Components

### Navigation
- **Tab bar (phone):** a floating glass capsule with five tabs, filled icons over 11px labels. Inactive tabs are ink; the selected tab is plate blue on a soft pill that glides between tabs on a critically damped spring (response 0.32s, no overshoot; instant under Reduce Motion). Tabs scale to 0.94 on press.
- **Sidebar (≥ 56rem):** filled icons with 17px labels in 44px rows; the same pill slides vertically to the selected row, which is plate blue and semibold.
- **Detail controls:** 44px round glass back button (chevron, labelled "Back to History") and a glass capsule holding icon actions; the delete action is plate red.

### Buttons
- **Primary:** plate blue capsule, 52px tall, full width, white semibold text with a leading check icon; disabled turns to fill with muted text and no shadow.
- **Tinted:** plate-blue-tint capsule with blue text and a leading icon (New, Create a workout, Go to Today).
- **Plain:** blue text with an optional leading icon (Start an empty workout, + Set, Show numbers, sheet bar actions).
- **Destructive:** red text (Discard) or a red trash icon.
- **Press:** scale 0.97 and fade to 0.8; the scale is dropped under Reduce Motion.

### Chips
- **Style:** 32px capsules with an 18px leading icon and 15px medium text: neutral fill for status, plate-blue tint for the date chip (which is also the date picker), solid plate green with white text once every set is done.

### Lists
- **Rows:** at least 44px, 11px × 16px padding, a 24px graphite outline icon, a regular or semibold 17px title, an optional subtitle, and a trailing figure, pill or chevron. Action rows (Export backup, Import backup) colour both icon and title plate blue. Swipe left to reveal an 88px red Delete action; a confirmation sheet always follows.
- **History rows:** lead with a day block (day number over a blue weekday) instead of an icon, since the date is the useful glyph.

### Exercise Block (signature)
The name in Title type with a done/total count and a "⋯" button; a "Last time" line led by a history icon; a Weight row with the stepper (− value kg +); a Reps row of cells.
- **Reps cell:** 60–76 × 56–68px, 10px corners. Empty: a 1px control edge with last time's reps as a muted hint. Logged: fill ground with a 22px plate-green dot carrying the set number, which pops in with a short overshoot.

### Inputs / Fields
- **Style:** surface background, 10px corners, a 1px control-edge ring, 44px tall, 17px text, with a visible 13px header above.
- **Focus:** the edge turns plate blue with a 1px ring.

### Empty States
A 56px plate-blue-tint disc holding the screen's own icon (dumbbell, clock, chart, list), a Title headline, one sentence in Subhead, and a tinted capsule button with an icon.

### Charts
Opaque blocks with the title and subtitle on the left, the latest value large on the right and the change underneath: plate green with a trend-up icon when it rose, muted otherwise. One plate-blue line with surface-ringed dots.

## Do's and Don'ts

### Do:
- **Do** give every color one meaning (The Plate Code Rule) and keep it on every screen.
- **Do** lead rows, empty states and main actions with an outline icon from the project's own set (24px grid, 1.75 stroke, round caps); use filled icons only in the tab bar.
- **Do** keep every tap target at 44px or more, including round floating buttons and icon actions.
- **Do** keep glass on the floating layer, with a solid fallback for Reduce Transparency.
- **Do** drive moving things (the tab pill, sheets, swipe rows) through the shared spring so they can be interrupted, and make them instant under Reduce Motion.
- **Do** write placeholders as "e.g. …" in Graphite Muted, and never save them.

### Don't:
- **Don't** use a plate color as decoration, a gradient, or a colored section background.
- **Don't** use green for selection or blue for completion.
- **Don't** put glass or blur on rows, cards, chips or charts.
- **Don't** use emoji or text glyphs as icons, or mix icon styles and stroke widths.
- **Don't** use logos, marks, brand names or copied assets from any app this design takes structural cues from.
- **Don't** bring back the retired looks: the orange-accent iOS logbook or the Stamp Card seals, indigo and paper tones.
