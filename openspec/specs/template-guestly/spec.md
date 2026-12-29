# Template: Guestly (Booking Forms / Room Reservation Widget)

## Purpose

Guestly is a single-page room-reservation widget template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Colorlib Booking Form V18 — Free Room Reservation Template"
website template (source: https://colorlib.com/wp/template/colorlib-booking-18/,
slug `colorlib-booking-18`), built under a DIFFERENT name (**Guestly** — "guest",
a person who stays at a hotel / books a room, plus the friendly "-ly" suffix,
matching the Booking Forms family convention: Reservly, Roomzy, Roostly, Stayly,
Ridely, Triply, Innly, Lodgely, Hostly; re-branded) per the monorepo naming
mandate (never reuse the ColorLib source name), with the monorepo stack: Next.js
App Router with static export, React 19, Tailwind CSS 4 + TypeScript.

Source: https://colorlib.com/wp/template/colorlib-booking-18/ (free room
reservation website template)
React twin (PRIMARY reference): `/root/free-react-templates/apps/guestly`

> NOTE (inherited from the React prep, re-verified for this repo): the
> official preview `https://preview.colorlib.com/theme/colorlib-booking-18/`
> returns HTTP 404 (as it does for the whole classic Booking Forms family —
> the `preview.colorlib.com/assets/js/products.js` product map only covers new
> Astro-era templates); the LIVE PREVIEW button on the ColorLib template page
> resolves to `https://colorlib.com/etc/bforms/colorlib-booking-18/` for the
> whole family. **The React twin fetched and analyzed that live demo (HTTP 200,
> ~5.2 KB HTML + `css/style.css` ~3.4 KB), and the TEMPLATES.md screenshot
> (`colorlib-booking-18.jpg`, 1200×972) matches the live render 1:1.** Per
> docs/replication.md the React twin is the governing implementation reference
> here; this spec records its measured findings.

## Design reference (replication findings)

- **Original:** ColorLib "Colorlib Booking Form V18" — page title "Colorlib
  Booking Form V18 - Free Room Reservation Template"; meta description "Take
  your online bookings to the next level with this free room reservation
  template based on Bootstrap Framework now." Category in TEMPLATES.md:
  **Booking Forms (22)**. Internal doc title: "Booking Form HTML Template".
  The recreation brands itself **Guestly** but keeps the same section
  structure, field set and copy kinds.
- **Live demo DOM analyzed (React prep, verified 2026-08-09):**
  `https://colorlib.com/etc/bforms/colorlib-booking-18/` (HTTP 200, ~5.2 KB
  HTML). Single-section document: `#booking.section` (height 100vh) with
  `.section-center` (absolute, top 50%, translateY(-50%)) vertically
  centering `.container > .row > .booking-form` card:
  - `#booking` — no background set (the page background stays WHITE), `height:
100vh`, `font-family: 'Lato', sans-serif`.
  - `.booking-form` — **`background: #0f0f0f`** (near-black, 642px-wide DARK
    card), **`max-width: 642px`, `width: 100%`, `margin: auto`**, NO
    border-radius, NO box-shadow.
  - `.form-header` — **the card's TOP HALF is a full-width PHOTO header
    panel**: `background-image: url('../img/background.jpg');
background-size: cover; background-position: center; padding: 85px 25px
25px; position: relative; z-index: 20` PLUS `::before` — full-bleed
    overlay **`background: rgba(81, 81, 81, 0.8)`** (a DARK grey scrim; the
    photo is a blurred hotel interior/lobby shot).
    - **h2 "Reserve your Room"** — `font-family: 'Medula One', cursive`,
      `color: #fff`, `font-size: 58px`, `text-transform: capitalize`,
      `margin: 0 0 15px`. NOTE: h2 (not h1), Medula One display font.
    - **p** — `color: #fff`, `font-size: 18px` (Lorem ipsum copy: "Lorem
      ipsum dolor sit amet consectetur adipisicing elit. Cupiditate laboriosam
      numquam at…").
  - `<form>` — **`padding: 30px`** (the DARK form area below the photo
    header).
  - Row 1 (Bootstrap `row` + `col-md-6` × 2, NO Bootstrap dependency in the
    recreation):
    - **Arrival date** (date input, `required`) — label above, `.form-label`.
    - **Departure date** (date input, `required`).
    - **NO `.in-out` divider** — no ⇔ symbol between the date fields.
  - Row 2 (Bootstrap `col-md-4` × 3 — THREE columns):
    - **Rooms** (select, options 1/2/3) + `.select-arrow`.
    - **Adults** (select, options 1/2/3) + `.select-arrow`.
    - **Kids** (select, options 0/1/2) + `.select-arrow`.
  - `.form-btn` (margin-top **10px**) → `.submit-btn` full-width **"Check
    availability"** button.
  - NO navbar, NO hero copy, NO footer, NO other sections — a one-section
    form demo (page ends with only the GA script). **NO custom media query in
    the source CSS** — the ≤768px responsive behavior comes entirely from
    Bootstrap's `col-md-*` grid (both rows collapse to a single column; the
    photo header stays full-width on top).
- **Visual design (TEMPLATES.md screenshot `colorlib-booking-18.jpg`, 1200×972,
  - live render):** stark, high-contrast design on a WHITE page background. A
    single near-black card (max-width 642px, sharp corners, no shadow) vertically
    centered. The card's TOP HALF is a full-width photo header — a dark, moody,
    slightly blurred hotel interior/lobby photo under a heavy dark-grey
    `rgba(81,81,81,0.8)` scrim — with the large white display headline "RESERVE
    YOUR ROOM" (condensed display serif, ~58px) and a small white 18px
    Lorem-ipsum paragraph. The BOTTOM HALF is the solid near-black `#0f0f0f` form
    area holding PILL-SHAPED (radius 40px) dark translucent inputs (2px
    `rgba(255,255,255,0.15)` borders, white text): row 1 = Arrival date /
    Departure date, row 2 = Rooms / Adults / Kids selects (each with a dim
    floating arrow), and a full-width pill-shaped bright-orange "CHECK
    AVAILABILITY" button (`#ff9000`, white bold uppercase 18px text). Small
    uppercase ORANGE `#ff9000` labels (ARRIVAL DATE, DEPARTURE DATE, ROOMS,
    ADULTS, KIDS) sit above each field, 20px indented. The ONLY accent is the
    vibrant orange — everything else is white/black/grey. Dark, upscale,
    high-contrast hotel aesthetic.
- **Section order (1:1, verified from live DOM):**
  1. `#booking.section` — full-viewport (100vh) section on the WHITE page
     background; content vertically centered via `.section-center`.
  2. `.booking-form` (max-width 642px, `#0f0f0f`, sharp corners, no shadow) —
     the card, containing:
     - `.form-header` — full-width PHOTO header panel (cover/center photo +
       `rgba(81,81,81,0.8)` scrim, padding 85px 25px 25px) holding:
       - **"Reserve your Room"** h2 (Medula One cursive, 58px, `#fff`,
         capitalized) + 18px white Lorem-ipsum paragraph.
     - `<form>` (padding 30px):
       - Row 1: **Arrival date** (date, required) · **Departure date** (date,
         required) — two columns, NO divider.
       - Row 2: **Rooms** (select 1/2/3) · **Adults** (select 1/2/3) ·
         **Kids** (select 0/1/2) — THREE columns, each with a floating dim
         arrow glyph.
       - `.form-btn` — **Check availability** (full-width pill `#ff9000`
         submit, white bold 18px uppercase text, height 55px).
  3. No design footer, no other content sections (single-section demo); the
     recreation adds only the Component Dock credit band below it.
- **Design tokens extracted from the live CSS (`css/style.css`, verified
  2026-08-09):**
  - Brand color: **orange `#ff9000`** — used for the `.form-label` text and
    the submit button background. The ONLY accent color; high-contrast against
    the near-black card.
  - Card: **`#0f0f0f`** (near-black), max-width 642px, NO border-radius, NO
    box-shadow.
  - Photo header: full card width, `background-size: cover;
background-position: center`, `padding: 85px 25px 25px`, scrim
    **`rgba(81, 81, 81, 0.8)`** (dark grey).
  - Headline: **`#fff`**, `font-family: 'Medula One', cursive` (a condensed
    display font), **58px**, `text-transform: capitalize` — h2 (NOT h1).
    Subtitle: `#fff`, 18px, Lato.
  - Font: **'Lato', sans-serif** for body/labels/inputs/button (weights 400 +
    700), **'Medula One', cursive (400)** for the headline. Google Fonts
    links: `family=Lato:wght@400;700` and `family=Medula+One` (single 400
    weight face).
  - Labels (`.form-label`): **`color: #ff9000`** (brand orange),
    `text-transform: uppercase`, `line-height: 24px`, `height: 24px`,
    `font-size: 14px`, `font-weight: 400`, **`margin-left: 20px`** (indented
    to align with the pill inputs' padding) — STATIC uppercase orange labels
    ABOVE the input (NOT floating, NOT bottom tab bars).
  - Inputs (`.form-control`): `background-color: transparent`, `height: 45px`,
    `padding: 0px 20px`, `color: #fff`, **`border: 2px solid
rgba(255, 255, 255, 0.15)`**, `font-size: 16px`, `font-weight: 700`,
    `box-shadow: none`, **`border-radius: 40px`** (PILL), `transition: 0.2s
all`; **focus → `background: #fff`, `color: #222`** (white fill, near-black
    text); placeholder `rgba(255,255,255,0.15)` (focus → `rgba(0,0,0,0.3)`).
    Empty date inputs render `rgba(255,255,255,0.15)` (`input[type="date"].form-control:invalid`).
  - `.form-group`: `position: relative`, `margin-bottom: 20px`.
  - Select: `appearance: none`; custom `.select-arrow` — absolute,
    `right: 10px`, `bottom: 7px`, 32×32px, `line-height: 32px`,
    `text-align: center`, `pointer-events: none`, **`color:
rgba(255,255,255,0.15)`** (dim white), `font-size: 14px`; `::after`
    content `'\279C'` (➜) rotated 90°; on focus the arrow becomes
    `rgba(0,0,0,0.3)` (matches the white-fill focus state). NOTE: the arrow
    is a floating DIM-WHITE glyph (matching the placeholder/border color, NOT
    white, NOT orange) — no tab background.
  - Button (`.submit-btn`): **`color: #fff`, `background-color: #ff9000`**
    (SOLID orange), `font-weight: 700`, `font-size: 18px`, `border: none`,
    **`border-radius: 40px`** (pill), `height: 55px`, `display: block`,
    `width: 100%`, **`text-transform: uppercase`**. `.form-btn` wrapper:
    `margin-top: 10px`. (No hover rule in the source CSS — the recreation
    darkens to `#e68200` on hover, a documented choice.)
  - Responsive: NO custom media query in the source; Bootstrap `col-md-*`
    stacking handles ≤768px (2-col and 3-col rows collapse to one column).
- **KEY DIFFERENCES vs Lodgely (Booking 16) — also dark, do NOT copy the
  Lodgely design:** Card `#0f0f0f` max-width 642px, sharp corners (Lodgely:
  `#1e1e1e` panel, max-width 586px, full-bleed section photo behind it) ·
  photo lives in a full-width header PANEL inside the card's top half ·
  headline **'Medula One' cursive 58px** (Lodgely: 'Hind' sans 700 42px),
  header is an **h2** (Lodgely: h1) · TWO rows (dates, then a THREE-column
  Rooms/Adults/Kids row) · **ORANGE `#ff9000`** labels + button (Lodgely:
  olive `#6c8f18`) · PILL inputs (radius 40px, transparent fill, 2px
  `rgba(255,255,255,0.15)` border, white text, focus → white fill `#222`
  text) vs Lodgely's borderless `#2d2d2d` inputs · pill orange button vs sharp
  olive button.
- **KEY DIFFERENCES vs Hostly (Booking 17) — also pill-shaped, do NOT merge
  the two:** Hostly is the LIGHT taupe variant (white 912px card on a
  `rgba(133,104,73,0.33)` wash, LEFT photo panel, Playfair Display 900
  headline, taupe `#856849` labels/button); Guestly is the DARK ORANGE variant
  (near-black 642px card on a WHITE page, full-width photo header, Medula One
  headline, orange `#ff9000` labels/button). Different field sets (Hostly:
  adults/children + full-width Room Type select; Guestly: Rooms/Adults/Kids in
  a 3-column row, no Room Type select). Both share: pill inputs/button,
  uppercase 20px-indented labels, "Check availability" button, static labels.
- **First in the family with this palette:** no other Booking Forms template
  uses orange `#ff9000` or the Medula One font — do not copy from roomzy
  (red-orange `#f14634`), roostly (hot pink `#ff0063`) or stayly (blue
  `#6499ff`).
- **Recreation decisions:** Tailwind re-implementation of the Bootstrap-era
  grid (NO Bootstrap dependency); page is a bare single-section form page —
  repo-standard Navbar/Footer chrome must NOT be added (only the Component Dock
  credit band); the photo header uses a seeded picsum placeholder
  (`picsum.photos/seed/guestly-1/1280/600`, an interior/lobby-style seed; the
  source `background.jpg` must not be copied) with an `rgba(81,81,81,0.8)`
  overlay (Tailwind `bg-scrim` theme token); date inputs are native `<input
type="date">` styled with Tailwind (no datepicker dependency); select arrows
  = rotated `➜` glyph (U+279C) as a floating `rgba(255,255,255,0.15)` 32×32
  glyph at `right 10px bottom 7px` (NO tab background); headline in Medula One
  (NOT the body font), body in Lato 400/700; both via Google Fonts `<link>` in
  the root layout; document title "Guestly — Room Reservation Widget Template"
  via the `metadata` export; brand "Booking"/"Colorlib Booking" → "Guestly"
  everywhere. The "Check availability" button validates the form (arrival and
  departure dates required; departure ≥ arrival) and reveals a summary line
  (arrival → departure, rooms, adults, kids) — the original demo is static, so
  this minimal interactive behavior is a documented recreation choice, kept in
  a pure exported function for 100%-coverage tests. Labels are static,
  uppercase, orange, ABOVE the input — NOT floating, NOT bottom tab bars.

Guestly lives in `apps/guestly` and uses shared components from `packages/ui`
(Button, cn).

## Requirements

### Requirement: Full-viewport booking section with dark card on white

The system SHALL render a full-viewport (100vh) booking section on a WHITE
page background vertically centering a sharp-cornered near-black form card
(`#0f0f0f`, max-width 642px, no radius, no shadow). The page SHALL NOT render
any navbar or hero copy (single-section form demo).

#### Scenario: Full-viewport section with white background and dark card

- **GIVEN** the Guestly page is rendered
- **WHEN** the page loads
- **THEN** a section spanning the full viewport height SHALL be shown
- **AND** the section SHALL use the white page background (`bg-white`)
- **AND** a near-black card (`#0f0f0f`, max-width 642px, sharp corners, no
  box-shadow) SHALL be vertically and horizontally centered
- **AND** the page SHALL NOT contain a navigation bar or an h1

### Requirement: Photo header panel with dark scrim

The system SHALL render a full-width photo header panel as the card's top
half: a cover-positioned photograph dimmed by a dark-grey `rgba(81,81,81,0.8)`
scrim, padded 85px top / 25px sides+bottom, containing the form header.

#### Scenario: Photo header with grey scrim and headline

- **GIVEN** the Guestly page is rendered
- **WHEN** the form card is displayed
- **THEN** the top half of the card SHALL be a full-width photo panel using a
  cover/center-positioned photograph (seeded picsum interior image
  `guestly-1/1280/600`)
- **AND** the photograph SHALL be dimmed by an `rgba(81,81,81,0.8)` overlay
- **AND** the panel SHALL have padding 85px 25px 25px
- **AND** a `h2` reading "Reserve your Room" SHALL appear inside the panel
- **AND** the headline SHALL use the Medula One display font, size ~58px,
  white `#fff`, capitalized
- **AND** an 18px white paragraph (Lorem-ipsum copy) SHALL appear below the
  headline

### Requirement: Arrival and departure date fields

The system SHALL render Arrival date and Departure date inputs side by side
in the booking form, with no divider between them.

#### Scenario: Date fields without divider

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** an "Arrival date" date input and a "Departure date" date input
  SHALL be present side by side
- **AND** both inputs SHALL be required
- **AND** NO divider symbol SHALL appear between the two fields
- **AND** an empty date input SHALL display dim-white
  `rgba(255,255,255,0.15)` text until a value is picked
- **AND** the inputs SHALL be pill-shaped (border-radius ~40px) with a
  transparent fill, a 2px `rgba(255,255,255,0.15)` border, white bold text
  and height 45px
- **AND** on focus the input SHALL flip to a white fill with near-black
  `#222` text

#### Scenario: Departure not before arrival

- **GIVEN** the user has picked an arrival date
- **WHEN** the user picks a departure date earlier than the arrival date
- **THEN** the form SHALL flag the departure field as invalid
- **AND** submission SHALL be blocked until departure is on or after arrival

### Requirement: Rooms, Adults and Kids selects

The system SHALL render three selects (Rooms, Adults, Kids) side by side in
one row with the source option sets and a floating dim-white arrow glyph at
the right edge of each select.

#### Scenario: Three-column select row

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** a "Rooms" select SHALL offer options 1, 2 and 3
- **AND** an "Adults" select SHALL offer options 1, 2 and 3
- **AND** a "Kids" select SHALL offer options 0, 1 and 2
- **AND** the three selects SHALL be laid out side by side in a single row
  (three equal columns on desktop)
- **AND** each select SHALL display an arrow (rotated `➜` glyph) as a
  floating `rgba(255,255,255,0.15)` 32×32 glyph at `right 10px bottom 7px`
  inside the input
- **AND** the arrow SHALL have no tab background (no grey/branded tab)

### Requirement: Check availability button

The system SHALL render a full-width "Check availability" submit button
(solid orange `#ff9000` background with white bold uppercase text,
pill-shaped) that validates the form and shows a summary.

#### Scenario: Submit with valid input

- **GIVEN** arrival and departure dates are filled in (departure ≥ arrival)
- **WHEN** the user clicks "Check availability"
- **THEN** the form SHALL show a summary line with the reservation details
  (e.g. "Arrival 2026-08-10 → Departure 2026-08-13 · 2 rooms · 2 adults ·
  1 kid")
- **AND** the summary SHALL be styled with the orange `#ff9000` brand color
  or on an orange-tinted background

#### Scenario: Submit with missing fields

- **GIVEN** the booking form is displayed
- **WHEN** the user clicks "Check availability" with missing required fields
  (dates)
- **THEN** the form SHALL show validation messages for the missing required
  fields
- **AND** no summary SHALL be shown

### Requirement: Static uppercase orange labels

The system SHALL render each field with a static, uppercase, orange `#ff9000`
label ABOVE the input, indented 20px (matching the source — NOT floating
labels, NOT bottom-edge tab bars).

#### Scenario: Label placement and styling

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** every field (Arrival date, Departure date, Rooms, Adults, Kids)
  SHALL have a label directly above its input
- **AND** each label SHALL be 14px, weight 400, uppercase, orange `#ff9000`,
  line-height 24px, with a 20px left indent
- **AND** each label SHALL be associated with its control via
  `htmlFor`/`id` (accessible)

### Requirement: Mobile stacking

The system SHALL collapse the multi-column rows to a single column on small
screens (≤768px), matching the source's Bootstrap `col-md-*` behavior.

#### Scenario: Single column below 768px

- **GIVEN** the Guestly page is rendered on a viewport narrower than 768px
- **WHEN** the page is displayed
- **THEN** the Arrival date / Departure date row SHALL stack vertically
- **AND** the Rooms / Adults / Kids row SHALL stack vertically
- **AND** the photo header SHALL remain full-width on top of the card
- **AND** the card SHALL stay centered with max-width 642px

### Requirement: Component Dock attribution

The design ships no footer (single-section demo), so the system SHALL render
the Component Dock credit — the marketplace that publishes this template — as a
minimal link to `https://www.componentdock.com/` in the page's last band
(AGENTS.md rule 5). The credit SHALL NOT add a design footer the source does
not have.

#### Scenario: Last-band attribution

- **GIVEN** the template is rendered
- **WHEN** the last band of the page is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock
- **AND** no design footer SHALL be introduced

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/guestly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/guestly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing
  at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (this repo vs. the React twin)

1. Vite `document.title` effect in `App.tsx` → `metadata` export of
   `src/app/layout.tsx` (title "Guestly — Room Reservation Widget Template";
   description from the twin's `index.html` with "React" → "Next.js").
2. `index.html` Google Fonts `<link>` (Lato 400;700 + Medula One) → root
   layout `<head>` (React 19 hoists the tags into the head; `next/font`
   avoided because its bundler-only loader does not run under vitest).
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` + 2
   `@source` lines for the app root and `packages/ui` + the class-based
   `@custom-variant dark` + `@theme` tokens ported 1:1: brand `#ff9000`,
   brand-dark `#e68200`, panel `#0f0f0f`, ink `#222`, dim
   `rgba(255,255,255,0.15)`, scrim `rgba(81,81,81,0.8)`, Lato `--font-sans`,
   Medula One `--font-display`).
4. `App.tsx` body → `src/app/page.tsx` (server component, same DOM tree —
   `main > section#booking` on the white page > `BookingForm` + the credit
   band as `footer`); `main.tsx` is dropped (the root layout replaces it).
5. `BookingForm.tsx` byte-identical to the twin except
   `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button`, `cn`).
6. `'use client'` prepended to exactly **1 file** (`BookingForm.tsx` — every
   `useState`/submit handler lives there). `page` and `layout` stay server
   components.
7. `src/lib/booking.ts` byte-identical to the twin (`validateBooking` +
   `formatSummary`).
8. `src/test/setup.ts` is the jest-dom vitest import.
9. Test split: the twin's `App.test.tsx` `document.title` assertion moves to
   `layout.test.tsx` (metadata + both font stylesheets + `lang`); the
   section/card/composition + no-navbar + footer-credit assertions move to
   `page.test.tsx`. The `BookingForm.test.tsx` file (14 tests) and
   `booking.test.ts` (5 tests) port 1:1 (no assertion deltas).
10. Static export (`output: 'export'`) — no server-only APIs, no dynamic
    routes; the form state, validation and summary reveal stay client-side
    exactly as in the twin.

## Verification checklist

- [x] `npx openspec validate --specs` passes for
      `openspec/specs/template-guestly`
- [ ] TDD: tests written before components, one `describe` per component,
      scenario `it` blocks mirroring the spec scenarios (left open — tests are
      ported alongside the implementation, not red-first)
- [x] `bash scripts/verify-app.sh guestly` passes (typecheck + lint + 100%
      coverage tests + static-export build)
- [x] Fidelity: full-viewport `#booking` section on the WHITE page,
      centered near-black card max-width 642px bg `#0f0f0f` sharp corners no
      shadow; full-width photo header (`guestly-1/1280/600` seed +
      `bg-scrim` overlay, padding 85px 25px 25px) holding h2 "Reserve your
      Room" (Medula One 58px, `#fff`, capitalized) + 18px white subtitle;
      fields in source order (Arrival date + Departure date · Rooms + Adults +
      Kids · Check availability); NO navbar, NO design footer; brand tokens
      from this spec (`#ff9000` brand, `#e68200` brand-dark, `#0f0f0f` panel,
      `#222` ink, dim/scrim rgba, Lato + Medula One) in `@theme`
- [x] Both fonts via Google Fonts `<link>` in the root layout
- [x] Inputs: transparent fill, height 45px, padding 0 20px, white bold 16px
      text, 2px `rgba(255,255,255,0.15)` border, radius 40px (PILL), focus
      white fill + `#222` text; empty date state `rgba(255,255,255,0.15)`
- [x] Selects: Rooms (1/2/3), Adults (1/2/3), Kids (0/1/2) side by side in a
      3-column row; `appearance: none`; floating `rgba(255,255,255,0.15)`
      32×32 rotated `➜` arrow at right 10px bottom 7px (dims to
      `rgba(0,0,0,0.3)` on focus), NO tab background
- [x] Labels: static, uppercase, 14px weight-400 orange `#ff9000`, 20px left
      indent, `htmlFor`/`id` associated
- [x] "Check availability" button: full width, solid `#ff9000` bg
      (`#e68200` hover), white bold 18px uppercase text, height 55px, radius
      40px (pill), border none; validates (dates required, departure ≥ arrival)
      and shows summary / validation messages
- [x] Mobile (≤768px): both rows collapse to a single column; photo header
      stays full-width on top; card centered with max-width 642px
- [x] Placeholder images via `picsum.photos/seed/guestly-<n>/<w>/<h>`, no
      copied assets
- [x] App imports Button/cn from `packages/ui`
- [x] `'use client'` on exactly 1 file (`BookingForm.tsx`); `page` and
      `layout` stay server components
- [x] After merge: `[~]` → `[x]` on the TEMPLATES.md row + README status
      counts + `PIPELINE.md`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, `TEMPLATES.md` and the commit
      text
