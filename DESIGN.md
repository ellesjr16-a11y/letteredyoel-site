---
name: Lettered Yoel
description: Four profiles, one person, presented like a flagship product catalogue.
colors:
  ink: "#1d1d1f"
  ink-secondary: "#6e6e73"
  ink-secondary-on-gray: "#616165"
  paper: "#ffffff"
  catalogue-gray: "#f5f5f7"
  hairline: "#d2d2d7"
  link-blue: "#0066cc"
  action-blue: "#0071e3"
  action-blue-hover: "#0077ed"
  night: "#1d1d1f"
  night-raised: "#2c2c2e"
  night-ink: "#f5f5f7"
  night-ink-secondary: "#a1a1a6"
  night-link: "#2997ff"
  night-hairline: "#424245"
  nav-glass: "#fbfbfd"
  field-border: "#86868b"
  live-green: "#1a8f4c"
  error-red: "#c4001a"
typography:
  display:
    fontFamily: "Geist, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(44px, 7.2vw, 88px)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  h1:
    fontFamily: "Geist, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(40px, 5.6vw, 72px)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.028em"
  h2:
    fontFamily: "Geist, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(32px, 4.2vw, 56px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.024em"
  h3:
    fontFamily: "Geist, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(26px, 3vw, 40px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  h4:
    fontFamily: "Geist, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.17
    letterSpacing: "-0.015em"
  lede:
    fontFamily: "Geist, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(19px, 2vw, 28px)"
    fontWeight: 400
    lineHeight: 1.24
    letterSpacing: "-0.012em"
  sub:
    fontFamily: "Geist, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "21px"
    fontWeight: 400
    lineHeight: 1.38
    letterSpacing: "-0.012em"
  body:
    fontFamily: "Geist, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.47
    letterSpacing: "-0.011em"
    fontFeature: "'ss01'"
  prose:
    fontFamily: "Geist, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.63
    letterSpacing: "-0.008em"
  small:
    fontFamily: "Geist, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: "-0.006em"
  nav:
    fontFamily: "Geist, -apple-system, Helvetica Neue, Arial, sans-serif"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: "-0.01em"
rounded:
  tile: "22px"
  block: "18px"
  artwork: "14px"
  field: "12px"
  pill: "980px"
  circle: "50%"
spacing:
  gutter: "12px"
  page-inset: "22px"
  column-gap: "24px"
  row-gap: "48px"
  section: "clamp(72px, 10vw, 120px)"
  section-tight: "clamp(56px, 7vw, 88px)"
  nav-height: "48px"
  local-nav-height: "52px"
  wrap: "1024px"
  wide: "1240px"
components:
  button-primary:
    backgroundColor: "{colors.action-blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.action-blue-hover}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.action-blue}"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
  button-small:
    rounded: "{rounded.pill}"
    padding: "5px 14px"
    height: "30px"
    typography: "{typography.small}"
  chevron-link:
    textColor: "{colors.link-blue}"
    typography: "{typography.sub}"
  tile:
    backgroundColor: "{colors.catalogue-gray}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "56px 32px 0"
    height: "580px"
  tile-dark:
    backgroundColor: "{colors.night}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.tile}"
  card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.tile}"
    padding: "clamp(28px, 3.4vw, 44px)"
  panel:
    backgroundColor: "{colors.catalogue-gray}"
    rounded: "{rounded.tile}"
    padding: "clamp(32px, 4vw, 52px)"
  panel-dark:
    backgroundColor: "{colors.night-raised}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.tile}"
  global-nav:
    backgroundColor: "{colors.nav-glass}"
    typography: "{typography.nav}"
    height: "48px"
  local-nav:
    backgroundColor: "{colors.paper}"
    height: "52px"
  tag:
    backgroundColor: "{colors.catalogue-gray}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 13px"
    typography: "{typography.small}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "14px 16px"
    height: "52px"
  choice:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
    height: "52px"
  footer:
    backgroundColor: "{colors.catalogue-gray}"
    textColor: "{colors.ink-secondary-on-gray}"
    typography: "{typography.nav}"
---

# Design System: Lettered Yoel

## Overview

**Creative North Star: "The Flagship Catalogue"**

A personal site run like a flagship product site. Each of the four careers (Founder, Business & Product, Academic & Research, Creative) gets a tile the way a product line does, so four very different bodies of work read as one well-made catalogue. The register is the category standard executed at full craft: white and pale-gray surfaces, near-black tiles, one blue for links and one blue for actions, a single sans family with tight display tracking, and large centred headlines that say one thing each.

The interface stays quiet so the content does the selling. Proof is set as large facts (spec numerals, rows, timelines), never as decoration. Tile artwork is real material only: a product screenshot (Founder), giant type (Business), and Joel's own photographs (the desk for Academic, a lamplit path for Creative), set flush to the tile's bottom edge. Never stock imagery or illustration. The portrait (walking under an umbrella) sits beside the About text on the home and About pages. Navigation is the familiar apparatus: a translucent sticky global nav with six areas (the four profile pages are reached from the home tiles, the Work page and the footer), a local sub-nav bar on every profile page, and a directory footer.

The world explicitly rejects the moody literary-portfolio look it replaced (cream paper, serif display, atmospheric texture) and rejects ornament generally: no gradients, no textures, no labels stacked above titles.

**Key Characteristics:**
- Light and near-black tiles alternating in a 12px-gutter grid with 22px corners.
- One sans family (Geist via next/font), weight 600 for every heading, negative tracking that tightens as size grows.
- Blue chevron links as the primary call to action; pill buttons only where a real form or action exists.
- Hairline (#d2d2d7) dividers carry structure in lists, specs, rows and timelines.
- Glass navigation: translucent white with saturate-and-blur behind it.

## Colors

A near-monochrome catalogue palette: white, one pale gray and one near-black, with blue reserved for things you can press.

### Primary
- **Link Blue** (#0066cc): every inline and chevron link on light surfaces; also the hover colour of row and list titles.
- **Action Blue** (#0071e3): filled pill buttons, focus rings, checked form choices, the active step marker. Hover deepens to **Action Blue Hover** (#0077ed).

### Neutral
- **Ink** (#1d1d1f): all body and heading text on light surfaces.
- **Ink Secondary** (#6e6e73): muted copy, meta lines, spec keys on white.
- **Ink Secondary on Gray** (#616165): the muted tone used on Catalogue Gray, darkened so it keeps contrast there.
- **Paper** (#ffffff): page background, cards set on gray sections, form fields.
- **Catalogue Gray** (#f5f5f7): light tiles, panels, tags, the ribbon and the footer.
- **Hairline** (#d2d2d7): every 1px divider on light surfaces.
- **Nav Glass** (#fbfbfd): the global nav and mobile menu, used at 80% opacity behind blur.
- **Night** (#1d1d1f): dark tiles and the contact section.
- **Night Raised** (#2c2c2e): panels, contact items, chips and tags on Night.
- **Night Ink** (#f5f5f7) and **Night Ink Secondary** (#a1a1a6): text on Night.
- **Night Link** (#2997ff): links on Night.
- **Night Hairline** (#424245): dividers on Night.

### Status
- **Live Green** (#1a8f4c): the "live" dot and check icons only.
- **Error Red** (#c4001a): field error text; the invalid field border is #e30000 on #fff2f4.

### Named Rules
**The Two Blues Rule.** Link Blue is for text links; Action Blue is for filled controls and focus; Night Link is Link Blue's on-dark counterpart. Nothing else is blue, and no other hue is used for emphasis.

**The Gray Contrast Rule.** Muted text on Catalogue Gray uses #616165, never #6e6e73.

## Typography

**Display and Body Font:** Geist (self-hosted through `geist/font/sans`, i.e. next/font, exposed as `--font-geist-sans`), falling back to -apple-system, Helvetica Neue, Arial. It stands in for an SF-like grotesque: neutral, tight and legible at every size. Stylistic set `ss01` is on globally; numerals that align use `.num` (tabular figures).

### Hierarchy
- **Display** (600, clamp 44 to 88px, 1.04, -0.03em): the home hero name only.
- **H1** (600, clamp 40 to 72px, 1.06, -0.028em): profile, essay and page heroes.
- **H2** (600, clamp 32 to 56px, 1.08, -0.024em): section heads; inside tiles it is clamped to 34 to 48px.
- **H3** (600, clamp 26 to 40px, 1.1, -0.02em): card and panel titles; list and poem rows clamp to roughly 24 to 34px.
- **H4** (600, 24px, 1.17, -0.015em): item titles in rows, timelines, cards and steps (often resized to 19 to 28px in context).
- **Lede** (400, clamp 19 to 28px, 1.24): the line under a hero headline, often muted.
- **Sub** (400, 21px, 1.38): tile and section supporting copy; also the size of chevron link rows.
- **Body** (400, 17px, 1.47, -0.011em): default text.
- **Prose** (400, 19px, 1.63): essay reading column, 680px measure.
- **Small** (400, 14px, 1.43): meta lines, tags, dates, field labels (600).
- **Nav** (400, 14px): global nav (six areas: Work, Research, Writing, Studio, About, Contact), local nav links and footer. Grey text on Night tiles is #b4b4b9; captions are never below 13px.
- **Spec numeral** (600, clamp 40 to 64px, -0.04em, line-height 1) and **Giant** (700, clamp 96 to 184px, -0.055em): proof-as-fact figures.

### Named Rules
**The Title-First Rule.** A heading is the first thing in its block. Context such as type, date or area goes in a `.meta-line` (14px, Ink Secondary, 8px below the title; 14px below an H1 or H2), never as a label or eyebrow above the title.

**The Tracking Ladder Rule.** Tracking tightens as size grows (-0.006em at 14px to -0.03em at display). Never set a heading at zero or positive tracking.

## Layout

Two containers: `.wrap` (min(100% - 44px, 1024px)) for text and sections, `.wide` (min(100% - 24px, 1240px)) for broader grids. Home tiles run edge to edge inside a 12px inset with 12px gutters, two columns above 834px and one below. Sections pad clamp(72px, 10vw, 120px) vertically (tight variant clamp 56 to 88px); section heads sit clamp(36 to 64px) above their content.

Information is structured by hairline-divided lists rather than boxes where possible: `.specs` (4 columns, 2 below 834px), `.rows` (0.9fr / 2fr), `.timeline` (180px / 1fr), `.list-item` (160px / 1fr / auto), `.poem-row`, `.facts` (3 or 4 columns). Card grids (`.now`, `.duo`, `.pieces`, `.steps`, `.story`, `.contact-list`) use the same 12px gutter. Text grids (`.grid3`, `.cols2`) open up to 40 to 48px gaps.

Breakpoints observed: 860px (global nav collapses to menu; duo, grid3, poem rows stack), 834px (tiles, specs, Now stack), 760px (local nav links hide; rows, timeline, framework table stack), 600px and 520px (forms and small grids single-column).

Hero text is centred on the home page and on tiles; profile and reading heroes are left-aligned with a 900px headline measure and 760px lede measure.

### Named Rules
**The Alternation Rule.** Adjacent tiles never share a surface: light (Catalogue Gray or white) and Night alternate. The home 2x2 grid runs gray, dark / dark, gray, and paired compact tiles follow the same rule.

## Elevation & Depth

Flat by default. Tiles, panels and cards sit on tonal contrast alone (white on gray, gray on white, raised gray on Night); none carries a resting shadow. Depth appears only in three places:

**Shadow Vocabulary**
- **Hover lift** (`0 4px 10px rgba(0,0,0,0.04), 0 18px 40px rgba(0,0,0,0.08)` with `scale(1.012)`): work cards in the horizontal scroller; writing pieces use the single `0 18px 40px rgba(0,0,0,0.08)` layer.
- **Artwork float** (`0 1px 2px rgba(0,0,0,0.06), 0 12px 32px rgba(0,0,0,0.08)`): the white address object inside the Founder tile artwork.
- **Focus halo** (`0 0 0 4px rgba(0,113,227,0.2)`): focused inputs.

Glass is the other depth device: global nav `rgba(251,251,253,0.8)` and local nav `rgba(255,255,255,0.72)`, both with `saturate(180%) blur(20px)`.

### Named Rules
**The Earned Shadow Rule.** Shadows answer a pointer or lift a single object inside tile artwork. A container at rest never has one.

## Shapes

Generous, consistent rounding. Tiles, cards, panels, work cards and contact items use 22px. Smaller inset blocks (concepts, steps, story cells, pager links, definitions, model nodes) use 18px. Form fields and choices use 12px; the address artwork 14px. Every button, tag, chip, filter and kind badge is a full pill (980px); the scroller arrows and step numbers are circles. Borders are 1px hairlines; fields use a heavier #86868b border so they read as editable. Icons are drawn inline SVG strokes (chevron, external arrow), 1.5 to 1.8px, round caps.

## Components

### Global Nav
Sticky, 48px, translucent glass. Wordmark at left (15px, 600), links at right (12.5px, rgba(0,0,0,0.8), full black on hover and for `aria-current`). Below 860px the list becomes a two-bar toggle that crosses into an X and opens a full-height #fbfbfd menu with 28px/600 links, fading and rising 8px on the house ease. A Catalogue Gray ribbon (14px, centred) can sit above it for site announcements.

### Local Nav
Sticky directly under the global nav, 52px, 72% white glass with a bottom hairline (rgba(0,0,0,0.16)). Page title at left (21px, 600; 19px on mobile), in-page anchor links at right (12.5px, Ink at 0.88 opacity, Link Blue on hover). Links hide below 760px; the title remains. Every profile page and case study carries one.

### Chevron Links
The primary call to action. Link Blue text followed by an inline chevron SVG (0.62em) that slides 3px right on hover over 0.3s. Grouped in `.links` rows: centred, 21px, 12px by 34px gaps; 17px inside tiles and panels; left-aligned variant for cards. External links share the chevron and open in a new tab.

### Pill Buttons
Used only where an action needs a control (newsletter subscribe, studio brief, actions rows). Action Blue fill, white 17px/500 text, 44px minimum height, 11px by 22px padding; hover to #0077ed. Ghost variant is an inset 1px Action Blue ring that fills on hover. Small variant is 30px tall at 14px. Disabled is #b8b8bd. Focus uses the global 2px Action Blue outline at 3px offset.

### Tiles
The signature component. 22px corners, min-height 580px (520px on mobile and for full-width tiles), centred column with 56px top padding: H2 title, Sub line, a chevron link row, then typographic artwork pinned to the bottom. Variants: default Catalogue Gray, `.white`, `.dark` (Night with Night Ink, Night Link and Night Raised chips), `.full` (spans both columns), `.compact` (no artwork, vertically centred).

### Cards, Panels and Work Cards
Cards are white 22px blocks on gray sections (padding clamp 28 to 44px). Panels are gray blocks on white sections (or white on gray), padding clamp 32 to 52px, with a dark variant on Night Raised; they hold a status line, H3, Sub, body, a hairline feature list, tags and a links row. Work cards live in a horizontal snap scroller (380px columns, 20px gap, hidden scrollbar, circular gray arrow controls) and lift on hover.

### Specs, Facts, Rows and Timeline
Proof is set as large facts. Specs: four columns between hairlines, big 600 numerals with a 15px muted key beneath. Facts: dt/dd pairs, 14px muted term over a 19px/600 value. Rows: title column and body column separated by hairlines, 34px vertical padding. Timeline: 180px date column (15px/600 with a muted second line) beside H4, meta, body and tags, 36px padding. All switch their hairlines to #424245 on Night.

### Tags, Chips and Kind Badges
Pills at 14px (tags 6px by 13px; chips 8px by 14px with an optional live dot; kind badges 12px/600, 3px by 9px). Gray on white, white on gray, Night Raised on Night.

### Filters
36px pill toggles with a hairline border on white; hover darkens the border to Ink Secondary; pressed state fills Ink with white text. Counts sit at 0.6 opacity in tabular figures.

### Form Fields and Choices
Labels 14px/600 with an optional 400 muted hint. Inputs and textareas: white, 1px #86868b border, 12px radius, 14px by 16px padding, 52px tall (textarea 120px, vertical resize). Focus swaps the border to Action Blue and adds a 4px 20% Action Blue halo. Invalid: #e30000 border on #fff2f4, with 14px Error Red message below. Choices are radio/checkbox cards in a two-column grid: same border and radius; checked adds an inset Action Blue ring on #f2f8ff; keyboard focus shows a 2px Action Blue outline. Legends are 21px/600. A white 22px success panel with a green check replaces the form on submit.

### Footer
Apple-style directory footer on Catalogue Gray, 12.5px, #616165. A breadcrumb row (wordmark, chevron, current page) over a hairline, four link columns with 600 headings (two columns below 760px), then a base row.

### Motion
One house ease, `cubic-bezier(0.16, 1, 0.3, 1)`, for transforms and reveals; plain `ease` at 0.2s for colour changes. Hero lines reveal from 0.25 opacity, 10px blur and 12px rise over 1.2s, staggered 0.12s. All reveal motion and smooth scrolling sit behind `prefers-reduced-motion: no-preference`.

## Do's and Don'ts

### Do:
- **Do** alternate light and Night tiles so no two adjacent tiles share a surface.
- **Do** lead every block with its heading and put context in a `.meta-line` below it (14px, Ink Secondary).
- **Do** load Geist through next/font (`geist/font/sans`) and reference it as `var(--font-geist-sans)`.
- **Do** use chevron links (Link Blue, 0.62em chevron) as the default call to action, and pill buttons only for real form actions.
- **Do** round tiles, cards and panels at 22px and inset blocks at 18px.
- **Do** separate list content with 1px #d2d2d7 hairlines (#424245 on Night).
- **Do** use #616165 for muted text on #f5f5f7.
- **Do** build tile artwork from real content: type, numbers, verse, live status.

### Don't:
- **Don't** place an eyebrow, kicker or small label above a title.
- **Don't** give a tile, card or panel a resting shadow; shadows are for hover lift, focused fields and one floating artwork object.
- **Don't** use gradients, textures, serif display type or cream backgrounds; that is the literary-portfolio look this world replaced.
- **Don't** introduce another blue or an accent hue for emphasis; green and red are status signals only.
- **Don't** set headings at a weight other than 600 (the Giant numeral at 700 is the one exception) or with positive tracking.
- **Don't** run reveal animation or smooth scroll without the reduced-motion guard.
