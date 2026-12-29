# Template: Nestly (Booking Forms / Hotel Booking Widget)

## Purpose

Nestly is a single-page hotel/travel booking-form template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Colorlib Booking Form V3 — Free Bootstrap Reservation Widget"
website template (source: https://colorlib.com/wp/template/colorlib-booking-3/,
slug `colorlib-booking-3`), built under a DIFFERENT name (**Nestly** — "nest",
a cozy place to stay/rest, fitting the hospitality/room-reservation use case,
plus the friendly "-ly" suffix, matching the Booking Forms family convention:
Reservly, Coastly, Roomzy, Roostly, Stayly, Ridely, Triply, Innly, Lodgely,
Hostly, Guestly, Skyly, Bookly; re-branded) per the monorepo naming mandate
(never reuse the ColorLib source name), with the monorepo stack: Next.js App
Router with static export, React 19, Tailwind CSS 4 + TypeScript.

Source: https://colorlib.com/wp/template/colorlib-booking-3/ (free hotel
reservation form widget template)
React twin (PRIMARY reference): `/root/free-react-templates/apps/nestly`

> NOTE (inherited from the React prep, re-verified for this repo): the
> official preview `https://preview.colorlib.com/theme/colorlib-booking-3/`
> returns HTTP 404 (as it does for the whole classic Booking Forms family —
> the `preview.colorlib.com/assets/js/products.js` product map only covers new
> Astro-era templates); the LIVE PREVIEW button on the ColorLib template page
> resolves to `https://colorlib.com/etc/bforms/colorlib-booking-3/` for the
> whole family. **The React twin fetched and analyzed that live demo (HTTP
> 200, ~7.0 KB HTML + `css/style.css` ~2.4 KB + `css/bootstrap.min.css`), the
> live render was verified in the browser (white horizontal booking BAR over
> a tropical beach photo, taupe `#9a8067` "Book Now" serif header LEFT +
> "CHECK AVAILABILITY" button RIGHT), and the TEMPLATES.md screenshot
> (`colorlib-booking-3.jpg`, 1200×972) matches the live render 1:1.** Per
> docs/replication.md the React twin is the governing implementation
> reference here; this spec records its measured findings.

## Design reference (replication findings)

- **Original:** ColorLib "Colorlib Booking Form V3" — free hotel reservation
  form widget template, Bootstrap-based (Booking Forms category, 22 templates
  in the family). Internal demo doc title: "Booking Form HTML Template".
  Category in TEMPLATES.md: **Booking Forms (22)**. The recreation brands
  itself **Nestly** but keeps the same section structure, field set and copy
  kinds.
- **Live demo DOM analyzed (React prep, verified 2026-08-09):**
  `https://colorlib.com/etc/bforms/colorlib-booking-3/` (HTTP 200, ~7.0 KB
  HTML). Single-section document: `#booking.section` (height 100vh) with
  `.section-center` (absolute, top 50%, translateY(-50%), left/right 0)
  vertically centering `.container > .row > .booking-form`:
  - `#booking` — **full-bleed PHOTO page background**:
    `background-image: url('../img/background.jpg'); background-size: cover;
background-position: center;` (the photo is a **tropical beach**: three
    beige patio umbrellas + dark lounge chairs with beige cushions on white
    sand, calm turquoise water, a rocky breakwater, hazy blue mountains and a
    bright blue sky with fluffy clouds), with
    `font-family: 'Source Sans Pro', sans-serif`. NO overlay scrim — the
    photo shows at full saturation (unlike Bookly's 80% white wash).
  - `.booking-form` — the **HORIZONTAL WHITE BAR**: `background: #fff`,
    `box-shadow: 0px 2px 5px -2px rgba(0, 0, 0, 0.3)`,
    `border: 1px solid rgba(60, 64, 101, 0.1)`. (No max-width, no radius —
    spans the full `.container` row width.)
  - Inside the form, a `row.no-margin` (columns have 0 padding) with THREE
    zones:
    - `col-md-3` → `.form-header` — `padding: 15px 10px; height: 110px;
line-height: 110px; text-align: center;` holding **h2 "Book Now"** —
      `font-family: 'Alegreya', serif; display: inline-block; font-size:
52px; color: #9a8067` (the taupe brand color).
    - `col-md-7` → an inner `row.no-margin` of FOUR fields (each
      `.form-group` = `position: relative; height: 110px; padding: 15px
10px; margin-bottom: 0`):
      1. `col-md-4` — **Check In** (date input)
      2. `col-md-4` — **Check out** (date input)
      3. `col-md-2` — **Guests** (select: options 1 / 2 / 3) + `.select-arrow`
      4. `col-md-2` — **Kids** (select: options 0 / 1 / 2) + `.select-arrow`
    - `col-md-2` → `.form-btn` — `padding: 15px 10px; height: 110px;`
      holding **button.submit-btn "Check availability"** —
      `background: #9a8067; color: #fff; border: none; font-weight: 400;
text-transform: uppercase; font-size: 14px; display: block; height:
80px; width: 100%` (tall taupe block button).
  - **STATIC labels (NOT floating — the defining difference vs Bookly):**
    `.form-label` is a plain `display: block` 30px line ABOVE the input:
    `color: #818390; font-weight: 400; height: 30px; line-height: 30px;
font-size: 14px`. No jQuery, no `.input-not-empty` mechanic, no floating
    on focus — labels sit fixed at the top of each 110px group.
  - Fields (`.form-control`): `font-family: 'Alegreya', serif;
background-color: transparent; border-radius: 0px; border: none; height:
50px; box-shadow: none; padding: 0; font-size: 28px; color: #3c404a;
font-weight: 700` — BIG serif values with NO borders at all (not even a
    bottom rule).
  - Selects: `select.form-control { -webkit-appearance: none; appearance:
none; }`. `.select-arrow` — `position: absolute; right: 0px; bottom:
20px; width: 32px; height: 32px; line-height: 32px; text-align: center;
pointer-events: none; color: #818390; font-size: 12px` with `::after`
    content `'\279C'` (➜ U+279C) `transform: rotate(90deg)`.
  - NO navbar, NO footer, NO other sections — a one-section form demo (page
    ends with only the gtag GA script). Responsive behavior comes entirely
    from Bootstrap's `col-md-*` grid (the bar's zones stack below 992px).
- **Section order (1:1, verified from live DOM):**
  1. `#booking.section` — full-viewport (100vh) section with a full-bleed
     cover/center PHOTO background (tropical beach with umbrellas); content
     vertically centered via `.section-center`.
  2. `.booking-form` — white horizontal bar: LEFT `col-md-3` `.form-header`
     "Book Now" (Alegreya 52px `#9a8067`, centered) → MIDDLE `col-md-7` four
     fields: Check In (date) + Check out (date) + Guests (select 1/2/3) +
     Kids (select 0/1/2) → RIGHT `col-md-2` `.form-btn` "Check availability"
     (tall taupe `#9a8067` block).
  3. No footer, no other content sections (single-section demo); the
     repo-mandated Component Dock credit band closes the page.
- **Visual design (TEMPLATES.md screenshot `colorlib-booking-3.jpg`, 1200×972
  - live render):** bright resort aesthetic. A full-screen tropical beach
    photograph (three beige umbrellas with dark lounge chairs on white sand,
    turquoise water, rocky breakwater, hazy blue mountains, blue sky with
    clouds) fills the viewport at FULL saturation (no overlay). Across the
    middle sits a long WHITE horizontal booking bar with a subtle shadow. On
    the bar's LEFT, a large elegant serif **"Book Now"** headline in muted
    taupe/gold **`#9a8067`**. In the middle, four fields with small grey
    labels ("Check In", "Check out", "Guests", "Kids") above BIG serif values
    (28px, dark slate `#3c404a`). On the RIGHT, a tall rectangular **"CHECK
    AVAILABILITY"** button in the same muted taupe `#9a8067` with white
    uppercase sans-serif text. The ONLY accent colors are the taupe `#9a8067`
    (header + button) and the dark slate `#3c404a` values; everything else is
    white, grey `#818390` labels and the beach photo.
- **Design tokens extracted from the live CSS (`css/style.css`, React prep
  verified 2026-08-09):**
  - Brand color: **taupe `#9a8067`** — the "Book Now" header text AND the
    "Check availability" button background. The ONLY accent color.
  - Text color: **`#3c404a`** (dark slate) — form control values.
  - Label + arrow color: **`#818390`** (grey) — static labels and select
    arrows.
  - Card: **`#fff`** background, `box-shadow: 0px 2px 5px -2px rgba(0, 0, 0,
0.3)`, `border: 1px solid rgba(60, 64, 101, 0.1)` — a HORIZONTAL BAR
    spanning the row (no max-width, no border-radius).
  - Fonts: **"Alegreya"** (serif, weight 700) for the header h2 AND every
    form control value; **"Source Sans Pro"** (sans-serif, weight 400) for
    the page/body. Google Fonts links in the demo head: Alegreya 700 +
    Source Sans Pro 400.
  - Section: **100vh**, photo `cover`/`center`, NO overlay.
  - `.form-header`: `padding: 15px 10px; height: 110px; line-height: 110px;
text-align: center`. h2 — **Alegreya, 52px, `#9a8067`**, inline-block.
  - `.form-group`: `position: relative; height: 110px; padding: 15px 10px;
margin-bottom: 0`.
  - `.form-label` (STATIC): `display: block; color: #818390; font-weight:
400; height: 30px; line-height: 30px; font-size: 14px` — fixed at the
    top of the group, never floats.
  - Fields (`.form-control`): **transparent bg, `border-radius: 0px`
    (SHARP), `border: none`, height 50px, `box-shadow: none`, `padding: 0`,
    28px, `#3c404a`, weight 700, Alegreya** — no borders at all.
  - Selects: `appearance: none`. `.select-arrow` — absolute `right: 0;
bottom: 20px`, 32×32, `line-height: 32px`, `text-align: center`,
    `pointer-events: none`, **`#818390`, 12px**; `::after` content
    `'\279C'` (➜) rotated 90°.
  - Button (`.submit-btn`): **`background: #9a8067` (SOLID taupe),
    `color: #fff`, `font-weight: 400`, `text-transform: uppercase`,
    `font-size: 14px`, `display: block`, `height: 80px`, `width: 100%`,
    `border: none`**. (No hover rule in the source CSS — the recreation's
    `hover:opacity-90` is a documented recreation choice.)
  - Responsive: Bootstrap `col-md-3 / col-md-7 / col-md-2` keep the
    header/fields/button on one row ≥992px; below 992px the zones stack
    vertically (header on top, then the four fields, then the button full
    width). The inner `col-md-4 / col-md-4 / col-md-2 / col-md-2` field row
    wraps below 992px (two dates stay wider, Guests/Kids narrower).
- **KEY DIFFERENCES vs Bookly (Booking 20) — the floating-label white-card
  variant, do NOT copy:** Bookly is the GREEN hotel variant (white 642px
  stacked card, `#2b9328` accent, Montserrat, CTA LEFT + form RIGHT, 55px
  underline fields with FLOATING labels that turn green on focus/fill, name/
  email/phone/rooms/guests/check-in/check-out field set, "Make your
  reservation" h1, "Book Now" button). Nestly is the TAUPE HORIZONTAL-BAR
  variant (`#9a8067`, Alegreya + Source Sans Pro, single white bar: "Book
  Now" header + Check In/Check out/Guests/Kids + "Check availability",
  STATIC grey labels, 50px borderless 28px serif fields). Nestly's labels
  NEVER float; Bookly's whole mechanic is floating.
- **KEY DIFFERENCES vs Hostly (Booking 17) — also taupe, do NOT confuse:**
  Hostly = `#856849` (darker taupe) + Alice serif + Playfair Display, a
  STACKED 912px white card with a sepia-tinted photo panel overlapping the
  LEFT edge, PILL inputs/button, "Make your reservation" header, "Check
  availability" button. Nestly = `#9a8067` (lighter gold-taupe) + Alegreya +
  Source Sans Pro, a HORIZONTAL white bar spanning the row (NO inner photo
  panel), SHARP 0-radius borderless fields, STATIC grey labels, "Book Now"
  header. Same family, completely different layout.
- **KEY DIFFERENCES vs Coastly (Booking 2) — the DARK horizontal-bar
  variant, do NOT merge:** Coastly = solid `#1a1e24` dark charcoal slab,
  `#72b01d` lime accent, CTA RIGHT + form LEFT in a horizontal bar, static
  white `capitalize` labels, 100px sharp fields. Nestly = LIGHT variant
  (white bar over a beach photo, `#9a8067` taupe accent, header LEFT +
  fields MIDDLE + button RIGHT, static grey labels, 110px groups with 50px
  fields). Same horizontal-bar layout family — palettes, fonts, field sets
  and label colors are all different.
- **KEY DIFFERENCES vs Roomzy (Booking 10) — the RED horizontal-bar variant,
  do NOT copy:** Roomzy = `#f14634` red accent, horizontal bar with left
  title + fields + button. Nestly = `#9a8067` taupe.
- **Recreation decisions:** Tailwind re-implementation of the Bootstrap-era
  grid (NO Bootstrap dependency); page is a bare single-section form page —
  repo-standard Navbar/Footer chrome must NOT be added (only the mandated
  Component Dock credit band); the page background uses a seeded picsum
  placeholder (`picsum.photos/seed/nestly-paradise/1920/1080`, an
  ocean/coast scene — the closest beach-appropriate match in the picsum
  pool; the source `background.jpg` must not be copied) with
  `cover`/`center`, NO overlay; date inputs are native `<input type="date">`
  styled with Tailwind (no datepicker dependency); the form is a WHITE
  HORIZONTAL BAR with a 3-zone layout (header 3/12 · fields 7/12 · button
  2/12, inner field row Check In 4 + Check out 4 + Guests 2 + Kids 2),
  shadow `0 2px 5px -2px rgba(0,0,0,0.3)`, border
  `1px solid rgba(60,64,101,0.1)`; labels are STATIC `<label htmlFor>`
  elements (grey `#818390`, 14px, weight 400, above the field — they must
  NOT float, unlike Bookly); select arrows = rotated `➜` glyph (U+279C),
  `#818390`, 12px, 32×32, at `right 0 bottom 20px`; body in Source Sans
  Pro 400 + Alegreya 700 via Google Fonts `<link>` in the root layout
  (`next/font` avoided because its bundler-only loader does not run under
  vitest); `metadata` title "Nestly — Hotel Reservation Template"; brand
  "Booking"/"Colorlib Booking" → "Nestly" everywhere. The "Check
  availability" button validates the form (check-in required, check-out
  required, check-out ≥ check-in) and reveals a summary line (dates, guests,
  kids) — the original demo is static, so this minimal interactive behavior
  is a documented recreation choice, kept in a pure exported function for
  100%-coverage tests.

Nestly lives in `apps/nestly` (package `@free-nextjs-templates/nestly`) and
uses shared components from `packages/ui` (Button, cn).

## Requirements

### Requirement: Full-viewport booking section with photo background

The system SHALL render a full-viewport (100vh) booking section with a
full-bleed cover/center-positioned photograph as the page background (no
overlay), vertically centering a single horizontal white booking bar. The
page SHALL NOT render any navbar, hero chrome, or design footer
(single-section form demo).

#### Scenario: Full-viewport section with photo background

- **GIVEN** the Nestly page is rendered
- **WHEN** the page loads
- **THEN** a section spanning the full viewport height SHALL be shown
- **AND** the section SHALL use a full-bleed photograph
  (`picsum.photos/seed/nestly-paradise/1920/1080`) as its background,
  cover-positioned and centered
- **AND** the photo SHALL NOT be covered by any overlay or scrim
- **AND** the content SHALL be vertically centered in the viewport
- **AND** the page SHALL NOT contain a navigation bar or a design footer

### Requirement: Horizontal white booking bar layout

The system SHALL render a white horizontal booking bar (subtle shadow, 1px
translucent border) whose width spans the container row, laid out in three
zones left-to-right on desktop: a "Book Now" header column (~3/12), a fields
column (~7/12), and a button column (~2/12).

#### Scenario: Bar with three zones

- **GIVEN** the Nestly page is rendered on a desktop viewport
- **WHEN** the page loads
- **THEN** a white bar SHALL be shown, full container width, with shadow
  `0 2px 5px -2px rgba(0,0,0,0.3)` and a 1px `rgba(60,64,101,0.1)` border
- **AND** the bar SHALL lay out three zones in a row: header (~3/12) on the
  left, fields (~7/12) in the middle, button (~2/12) on the right
- **AND** the bar SHALL have no border radius (sharp corners)

### Requirement: Book Now header column

The system SHALL render a left header column (~3/12) with a centered
"Book Now" heading in the taupe brand color and the serif display font.

#### Scenario: Book Now header

- **GIVEN** the white booking bar is displayed
- **WHEN** the page loads
- **THEN** a heading reading "Book Now" SHALL be shown centered in the left
  header column
- **AND** the heading SHALL be in the serif display font (Alegreya), 52px,
  in taupe `#9a8067`
- **AND** the header column SHALL be 110px tall with 15px 10px padding

### Requirement: Four-field middle column with static labels

The system SHALL render the middle column (~7/12) with four fields in order:
Check In (date), Check out (date), Guests (select 1/2/3), Kids (select
0/1/2), each with a STATIC grey label above a big serif value. Labels SHALL
be real `<label>` elements and SHALL NOT float on focus or value.

#### Scenario: Field set and order

- **GIVEN** the white booking bar is displayed
- **WHEN** the page loads
- **THEN** the middle column SHALL show four fields in source order:
  Check In, Check out, Guests, Kids
- **AND** Check In and Check out SHALL be date inputs
- **AND** Guests SHALL be a select with options 1, 2 and 3
- **AND** Kids SHALL be a select with options 0, 1 and 2

#### Scenario: Static labels

- **GIVEN** any field in the bar is displayed
- **WHEN** the field is empty, focused, or has a value
- **THEN** its label SHALL remain fixed at the top of the field group
  (grey `#818390`, 14px, weight 400, 30px line)
- **AND** the label SHALL be a real `<label>` associated with the control
  via `htmlFor`/`id`
- **AND** the label SHALL NOT float, shrink, or change color on focus or
  when the field has a value

#### Scenario: Field styling

- **GIVEN** the booking bar is displayed
- **WHEN** the fields are rendered
- **THEN** every field SHALL have a transparent background, sharp 0-radius
  corners, and no border at all
- **AND** every field SHALL show its value in 28px serif (Alegreya)
  weight-700 text in dark slate `#3c404a`
- **AND** every field group SHALL be 110px tall with 15px 10px padding and
  a 50px-tall input area

### Requirement: Select arrow glyphs

The system SHALL render "Guests" and "Kids" as selects with native
appearance removed and a floating arrow glyph at the right edge.

#### Scenario: Selects with arrow

- **GIVEN** the booking bar is displayed
- **WHEN** the form is rendered
- **THEN** both selects SHALL hide their native appearance
  (`appearance: none`)
- **AND** an arrow glyph (rotated `➜` U+279C, `#818390`, 12px, 32×32)
  SHALL float at the right edge (`right 0 bottom 20px`) of each select,
  without capturing pointer events

### Requirement: Check availability button column

The system SHALL render a right button column (~2/12) with a tall full-width
"Check availability" button (solid taupe `#9a8067` background, white
uppercase text) that validates the form and shows a summary.

#### Scenario: Button styling

- **GIVEN** the booking bar is displayed
- **WHEN** the form is rendered
- **THEN** a button reading "Check availability" SHALL be shown in the
  right column
- **AND** the button SHALL have a solid taupe `#9a8067` background with
  white uppercase 14px weight-400 text
- **AND** the button SHALL be 80px tall and span the full width of its
  column

#### Scenario: Submit with valid input

- **GIVEN** the user has picked a check-in date and a check-out date with
  check-out on or after check-in
- **WHEN** the user clicks "Check availability"
- **THEN** the form SHALL show a summary line with the selected dates and
  counts (e.g. "Aug 10 → Aug 13, 2026 · 2 Guests · 1 Kid")
- **AND** the summary SHALL be styled with the taupe `#9a8067` brand color
  or on a taupe-tinted background

#### Scenario: Submit with missing or invalid dates

- **GIVEN** the booking bar is displayed
- **WHEN** the user clicks "Check availability" with a missing check-in,
  missing check-out, or check-out before check-in
- **THEN** the form SHALL show validation messages for the invalid fields
- **AND** no summary SHALL be shown

### Requirement: Mobile stacking

The system SHALL collapse the horizontal bar to stacked zones on small
screens, matching the source's Bootstrap `col-md-*` behavior.

#### Scenario: Stacked below 992px

- **GIVEN** the Nestly page is rendered on a viewport narrower than 992px
- **WHEN** the page is displayed
- **THEN** the header column SHALL stack above the fields column, which
  SHALL stack above the button column (source `col-md-*` behavior, the
  recreation uses Tailwind `lg:` = 1024px as the stacking breakpoint)
- **AND** the inner field row SHALL wrap (Check In and Check out stay
  wider; Guests and Kids narrower)
- **AND** the button SHALL remain full width within its column

### Requirement: Component Dock attribution

The design ships no footer (single-section demo), so the system SHALL render
the Component Dock credit — the marketplace that publishes this template —
as a minimal link to `https://www.componentdock.com/` in the page's last band
(docs rule: footer MUST link componentdock.com branded "Component Dock"). The
credit SHALL NOT add a design footer the source does not have.

#### Scenario: Last-band attribution

- **GIVEN** the template is rendered
- **WHEN** the last band of the page is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock
- **AND** no design footer SHALL be introduced

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/nestly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/nestly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (this repo vs. the React twin)

1. Vite `document.title` effect in `App.tsx` → `metadata` export of
   `src/app/layout.tsx` (title "Nestly — Hotel Reservation Template";
   description from the twin's `index.html` with "React" → "Next.js").
2. `index.html` Google Fonts `<link>` (Alegreya 700 + Source Sans Pro 400)
   → root layout `<head>` (React 19 hoists the tags into the head;
   `next/font` avoided because its bundler-only loader does not run under
   vitest).
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
   2 `@source` lines for the app root and `packages/ui` + the class-based
   `@custom-variant dark` + the `@theme` tokens ported 1:1: brand `#9a8067`,
   ink `#3c404a`, label `#818390`, bar `rgba(60,64,101,0.1)`, Source Sans
   Pro `--font-sans`, Alegreya `--font-display`).
4. `App.tsx` body → `src/app/page.tsx` (server component, same DOM tree —
   `main > section#booking` with the inline seeded-photo background (NO
   overlay) > the centered `BookingForm` + the credit band as `footer`);
   `main.tsx` is dropped (the root layout replaces it).
5. `BookingForm.tsx` byte-identical to the twin except
   `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button`, `cn`)
   with the `'use client'` directive prepended to exactly **1 file**.
6. `page` and `layout` stay server components.
7. `src/lib/booking.ts` byte-identical to the twin (`validateBooking` +
   `formatSummary`).
8. `src/test/setup.ts` is the jest-dom vitest import.
9. Test split: the twin's `App.test.tsx` `document.title` assertion moves to
   `layout.test.tsx` (metadata + both-font stylesheet + `lang`); the
   section/photo-no-overlay, white-bar, no-navbar/single-section and
   footer-credit assertions move to `page.test.tsx`. The
   `BookingForm.test.tsx` file (12 tests) and `booking.test.ts` (7 tests)
   port 1:1 (no assertion deltas).
10. Static export (`output: 'export'`) — no server-only APIs, no dynamic
    routes; the form state, validation and summary reveal stay client-side
    exactly as in the twin.

## Verification checklist

- [x] `npx openspec validate --specs` passes for
      `openspec/specs/template-nestly`
- [ ] TDD: tests written before components, one `describe` per component,
      scenario `it` blocks mirroring the spec scenarios (left open — tests
      are ported alongside the implementation, not red-first)
- [ ] `bash scripts/verify-app.sh nestly` passes (typecheck + lint + 100%
      coverage tests + static-export build)
- [ ] Fidelity: full-viewport `#booking` section with the full-bleed
      cover/center PHOTO background (`nestly-paradise/1920/1080` seed, NO
      overlay), content vertically centered; WHITE HORIZONTAL BAR with the
      3-zone row (LEFT header "Book Now" 3/12 Alegreya 52px `#9a8067` →
      MIDDLE four fields 7/12 → RIGHT "Check availability" button 2/12);
      NO navbar, NO design footer; brand tokens from this spec (`#9a8067`
      brand, `#3c404a` ink, `#818390` label, `rgba(60,64,101,0.1)` bar,
      Source Sans Pro + Alegreya) in `@theme`
- [x] Source Sans Pro 400 + Alegreya 700 via Google Fonts `<link>` in the
      root layout
- [x] Page background = seeded picsum (`nestly-paradise/1920/1080`)
      cover/center full-bleed, NO overlay (source `background.jpg` not
      copied)
- [ ] Bar: white, horizontal, full container width, sharp corners; zones
      header 3/12 · fields 7/12 · button 2/12; header + field groups 110px
      tall with 15px 10px padding
- [ ] Labels: STATIC real `<label htmlFor>` grey `#818390` 14px weight 400
      30px line above the field — MUST NOT float on focus/value (differs
      from Bookly)
- [ ] Fields: transparent bg, sharp 0-radius, NO borders, 50px input area,
      28px Alegreya weight-700 `#3c404a` values
- [ ] Selects: Guests 1/2/3 + Kids 0/1/2, `appearance: none`, arrow glyph
      (rotated `➜` U+279C, `#818390` 12px 32×32) at right 0 bottom 20px
- [ ] "Check availability" button: solid `#9a8067` bg, white uppercase 14px
      weight-400 text, height 80px, full column width; validates (dates,
      check-out ≥ check-in) and shows summary / validation messages
- [ ] Mobile (<lg): header → fields → button stack vertically; inner field
      row wraps; button full width
- [x] Placeholder images via `picsum.photos/seed/nestly-<n>/<w>/<h>`, no
      copied assets
- [x] App imports Button/cn from `packages/ui`
- [ ] `'use client'` on exactly 1 file (`BookingForm.tsx`); `page` and
      `layout` stay server components
- [ ] After merge: `[~]` → `[x]` on the TEMPLATES.md row + README status
      counts + `PIPELINE.md`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, `TEMPLATES.md` and the
      commit text
