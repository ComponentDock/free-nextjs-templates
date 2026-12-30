# Template: Wingly (Booking Forms / Airline Flight Booking Widget)

## Purpose

Wingly is a single-page airline flight-booking form template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Colorlib Booking Form V5" website template
(source: https://colorlib.com/wp/template/colorlib-booking-5/, slug
`colorlib-booking-5`), built under a DIFFERENT name (**Wingly** — "wing", the
aircraft's wing, plus the friendly "-ly" suffix, matching the Booking Forms
family convention: Reservly, Roomzy, Roostly, Stayly, Ridely, Triply, Innly,
Lodgely, Hostly, Guestly, Skyly, Coastly, Bookly, Nestly, Drivly; re-branded)
per the monorepo naming mandate (never reuse the ColorLib source name), with
the monorepo stack: Next.js App Router with static export, React 19,
Tailwind CSS 4 + TypeScript.

Source: https://colorlib.com/wp/template/colorlib-booking-5/ (free airline
flight booking form widget template)
React twin (PRIMARY reference): `/root/free-react-templates/apps/wingly`

> NOTE (inherited from the React prep, re-verified for this repo): the
> official preview `https://preview.colorlib.com/theme/colorlib-booking-5/`
> returns HTTP 404 (as it does for the whole classic Booking Forms family —
> the `preview.colorlib.com/assets/js/products.js` product map only covers
> new Astro-era templates); the LIVE PREVIEW button on the ColorLib template
> page resolves to `https://colorlib.com/etc/bforms/colorlib-booking-5/` for
> the whole family. **The React twin fetched and analyzed that live demo
> (HTTP 200, ~5.6 KB HTML + `css/style.css` ~3.4 KB +
> `css/bootstrap.min.css`), the background photo (`img/background.jpg`,
> 1920×1080 — an airplane wing over a sea of clouds) was viewed, and the
> TEMPLATES.md screenshot (`colorlib-booking-5.jpg`, 1200×972) matches the
> live render 1:1.** NOTE: this is the DARK TRANSLUCENT FLIGHT card variant
> with a RED accent — do NOT confuse it with Skyly (Booking 19, light white
> flight card, `#4fa3e3` sky blue) or Drivly (Booking 4, dark car card,
> `#ffc001` gold). It is the dark-flight sibling of Skyly in structure (same
> flight field set) — but DARK (`rgba(0,0,0,0.7)` translucent card over the
> photo, NO white card) with red `#f23e3e` accents. Per docs/replication.md
> the React twin is the governing implementation reference here; this spec
> records its measured findings.

## Design reference (replication findings)

- **Original:** ColorLib "Colorlib Booking Form V5" — free AIRLINE
  flight-booking form widget template, Bootstrap-based (Booking Forms
  category, 22 templates in the family). Internal demo doc title: "Booking
  Form HTML Template". Category in TEMPLATES.md: **Booking Forms (22)**. The
  recreation brands itself **Wingly** but keeps the same section structure,
  field set and copy kinds.
- **Live demo DOM analyzed (React prep, verified 2026-08-09):**
  `https://colorlib.com/etc/bforms/colorlib-booking-5/` (HTTP 200, ~5.6 KB
  HTML). Single-section document: `#booking.section` (height 100vh) with
  `.section-center` (absolute, top 50%, translateY(-50%), left/right 0)
  vertically centering `.container > .row > .booking-form`:
  - `#booking` — **full-bleed PHOTO page background**:
    `background-image: url('../img/background.jpg'); background-size: cover;
background-position: center;` (the photo is an **airplane wing over a sea
    of clouds** — bright sun lens-flaring from the upper right, blue sky;
    1920×1080), with `font-family: 'PT Sans', sans-serif`. **NO separate
    overlay scrim** — the card itself is translucent dark
    (`rgba(0,0,0,0.7)`) and the photo stays fully visible around it.
  - `.booking-form` — the **DARK TRANSLUCENT CARD**: `background:
rgba(0, 0, 0, 0.7); padding: 40px; border-radius: 6px;` — NO max-width
    (spans the full Bootstrap container width, ~1170px at lg), NO
    box-shadow, NO border. The dark card floats directly over the photo.
  - `<form>` contents, in order:
    1. **Flight-type radio group** (`.form-checkbox`) — custom circular
       radios (input visually hidden, 20×20px white circle, checked →
       10×10px `#f23e3e` red dot): **Roundtrip** (first), **One way**,
       **Multi-City**. Labels: `padding-top: 4px; padding-left: 30px;
font-weight: 400; color: #fff`; `label+label { margin-left: 15px }`.
    2. Row (`col-md-6` + `col-md-6`): **Flying from** (text input,
       placeholder "City or airport") + **Flyning to** — SOURCE TYPO for
       "Flying to" (text input, placeholder "City or airport").
    3. Row (`col-md-3` + `col-md-3` + `col-md-2` + `col-md-2`):
       **Departing** (date input, `required`) · **Returning** (date input,
       `required`) · **Adults (18+)** (select, options 1/2/3,
       `.select-arrow` glyph) · **Children (0-17)** (select, options 0/1/2,
       `.select-arrow`).
    4. Row (`col-md-3` + `col-md-3`): **Travel class** (select, options
       "Economy class" / "Business class" / "First class", `.select-arrow`)
       · `.form-btn` holding **button.submit-btn "Show flights"**.
  - NO navbar, NO footer, NO headline, NO CTA column — a one-section form
    demo (page ends with only the gtag GA script). **NO custom media query
    in the source CSS** — the ≤768px responsive behavior comes entirely
    from Bootstrap's `col-md-*` grid (the 2-col and 4-col rows collapse to
    single columns).
- **Section order (1:1, verified from live DOM):**
  1. `#booking.section` — full-viewport (100vh) section with a full-bleed
     cover/center PHOTO background (airplane wing above a sea of clouds, sun
     flare); content vertically centered via `.section-center`.
  2. `.booking-form` — dark translucent `rgba(0,0,0,0.7)` card (FULL
     container width, padding 40px, radius 6px): radio group (Roundtrip ·
     One way · Multi-City) → Flying from + Flying to (side-by-side) →
     Departing + Returning + Adults + Children → Travel class + "Show
     flights" button.
  3. No footer, no other content sections (single-section demo); the
     repo-mandated Component Dock credit band closes the page.
- **Visual design (TEMPLATES.md screenshot `colorlib-booking-5.jpg`,
  1200×972 + live render):** immersive aviation aesthetic. A full-screen
  photograph of an airplane wing flying above a sea of clouds (bright sun,
  lens flare, blue sky) fills the viewport. Floating in the center: a wide
  semi-transparent DARK grey rounded rectangle holding the flight-search
  form. Top-left: three custom radio buttons with white text — "Round trip"
  (selected, filled white circle), "One way", "Multi-City". Below: two wide
  WHITE pill-shaped inputs (Flying From / Flying To, placeholder "City or
  airport") with small uppercase WHITE labels above them; then a row of
  Departing / Returning date inputs and Adults / Children selects (white
  pills); then Travel class select and, at bottom right, a solid red-orange
  **"SHOW FLIGHTS"** pill button with white uppercase text. The ONLY accent
  color is red `#f23e3e` (radio dots + button); everything else is the dark
  translucent card, white pill fields, white labels and the cloudscape photo.
- **Design tokens extracted from the live CSS (`css/style.css`, React prep
  verified 2026-08-09):**
  - Brand color: **red `#f23e3e`** — the radio checked dots AND the "Show
    flights" submit button background. The ONLY accent color.
  - Card: **`rgba(0, 0, 0, 0.7)`** (translucent near-black) —
    `padding: 40px`, `border-radius: 6px`; NO max-width, NO shadow, NO
    border (spans the full container).
  - Inputs: **`background-color: #fff`** (white pills), `height: 50px`,
    `color: #191a1e`, `border: none`, `font-size: 16px`, `font-weight:
400`, `box-shadow: none`, **`border-radius: 40px`** (PILL shape),
    `padding: 0px 25px`. Placeholder / empty-date color: **`rgba(82, 82, 84,
0.4)`**.
  - Labels: **`color: #fff`**, `display: block`, `margin-left: 20px`,
    `margin-bottom: 5px`, `font-weight: 400`, `text-transform: uppercase`,
    `line-height: 24px; height: 24px`, `font-size: 12px` — **STATIC** labels
    above each field (NOT floating; the defining difference vs Skyly).
  - Radio: input visually hidden; label `padding-top: 4px; padding-left:
30px`, weight 400, `#fff`; `label+label { margin-left: 15px }`;
    `input+span` — 20×20px circle, `background: #fff`, `border-radius: 50%`;
    `span:after` — circle `background-color: #f23e3e`, unchecked → `opacity:
0`, checked → `opacity: 1`, 10×10px.
  - Selects: `appearance: none`. `.select-arrow` — absolute `right: 10px;
bottom: 6px`, 32×32, `pointer-events: none`, **`rgba(0, 0, 0, 0.3)`,
    14px**; `::after` content `'\279C'` (➜) rotated 90°.
  - Submit: `color: #fff; background-color: #f23e3e; font-weight: 400;
height: 50px; font-size: 14px; border: none; width: 100%; border-radius:
40px; text-transform: uppercase;` hover/focus → `opacity: 0.9`.
    `.form-btn { margin-top: 27px }`.
  - Font: **'PT Sans', sans-serif** — only weight 400 (no 700 in the demo).
    Google Fonts link: `family=PT+Sans` (400).
  - Section: **100vh**, photo `cover`/`center`. `.form-group`: `position:
relative; margin-bottom: 20px`.
  - Radius family: 6px (card), 40px (PILL inputs, PILL button), 50% (radio
    circles). NO shadows anywhere.
  - Responsive: Bootstrap `col-md-6/col-md-3/col-md-2` grid — below 768px
    the 2-col and 4-col rows collapse to a single column; the card stays
    full-width centered.
- **KEY DIFFERENCES vs Skyly (Booking 19) — the OTHER flight card, do NOT
  merge:** Skyly = LIGHT theme: WHITE 642px card (radius 4px, shadow), LEFT
  CTA column with h1 + paragraph, FLOATING `#98c9ee` labels, inputs 65px
  with 2px borders and 4px SHARP radius, Lato font, sky-blue `#4fa3e3`.
  Wingly = DARK theme: translucent `rgba(0,0,0,0.7)` FULL-width card (radius
  6px, NO shadow), NO CTA column, NO headline, STATIC white 12px uppercase
  labels, white PILL inputs (radius 40px, 50px, borderless), row layout
  6/6 → 3/3/2/2 → 3/3, 50px pill button with 14px text, PT Sans 400, red
  `#f23e3e`. Same flight field set — completely different palette, label
  behavior, card treatment and grid.
- **KEY DIFFERENCES vs Drivly (Booking 4) — the other DARK card, do NOT
  merge:** Drivly = car booking, solid `#101113` card (max-width 642px,
  radius 3px), gold `#ffc001`, centered h1 "Book a car" (58px), light-grey
  `#f5f5f5` fields (radius 3px), Montserrat. Wingly = flight booking,
  translucent `rgba(0,0,0,0.7)` FULL-width card (radius 6px), red `#f23e3e`,
  NO headline, WHITE pill fields (radius 40px), PT Sans, flight field set.
  Same dark-card family — palette, field set, radii and fonts all differ.
- **Family palette check (React prep 2026-08-09):** red `#f23e3e` is unique
  in the family (Roomzy uses a DIFFERENT coral-red `#f14634`; keep them
  exact and distinguishable). Keep `#f23e3e` exact.
- **Recreation decisions:** Tailwind re-implementation of the Bootstrap-era
  grid (NO Bootstrap dependency); page is a bare single-section form page —
  repo-standard Navbar/Footer chrome must NOT be added (only the Component
  Dock credit band); the page background uses a seeded picsum placeholder
  (`picsum.photos/seed/wingly-9/1920/1080` — the React prep's original
  `wingly-1` pin was dropped because that seed resolves to a beach scene;
  `wingly-9` (Golden Gate bridge above a sea of fog) matches the source
  photo's sky/clouds subject; the source `background.jpg` must not be
  copied) with `cover`/`center` and NO separate scrim (the card's own
  `rgba(0,0,0,0.7)` translucent background provides the contrast); date
  inputs are native `<input type="date">` styled with Tailwind (no
  datepicker dependency); Adults/Children/Travel class are native
  `<select>`s with `appearance: none` + a rotated `➜` glyph (U+279C,
  `rgba(0,0,0,0.3)`, 14px, 32×32, at `right 10px bottom 6px`); the radio
  group is three custom circular radios (visually-hidden native inputs +
  white 20px circles, red 10px `#f23e3e` checked dot); labels are STATIC
  real `<label htmlFor>` elements (white, 12px, uppercase, above the field,
  `margin-left 20px` — they must NOT float, unlike Skyly); body in PT Sans
  400 via Google Fonts `<link>` in the root layout; page title "Wingly —
  Flight Booking Template" via the `metadata` export (static export has no
  runtime `document.title`); brand "Booking"/"Colorlib Booking" → "Wingly"
  everywhere. The "Show flights" button validates the form
  (flying-from/flying-to/departing/returning required; adults/children/
  travel-class defaulted) and reveals a summary line (route, dates,
  passengers, class) — the original demo is static, so this minimal
  interactive behavior is a documented recreation choice, kept in a pure
  exported function for 100%-coverage tests.

Wingly lives in `apps/wingly` (package `@free-nextjs-templates/wingly`) and
uses shared components from `packages/ui` (Button, cn).

## Requirements

### Requirement: Full-viewport booking section with photo background

The system SHALL render a full-viewport (min-height 100vh) booking section
with a full-bleed cover/center-positioned photograph as the page background,
vertically centering a single dark translucent booking card. The page SHALL
NOT render any navbar, hero chrome, or headline/CTA column (single-section
form demo).

#### Scenario: Full-viewport section with photo background

- **GIVEN** the Wingly page is rendered
- **WHEN** the page loads
- **THEN** a section spanning the full viewport height SHALL be shown
- **AND** the section SHALL use a full-bleed photograph
  (`picsum.photos/seed/wingly-9/1920/1080`) as its background,
  cover-positioned and centered
- **AND** the content SHALL be vertically centered in the viewport
- **AND** the page SHALL NOT contain a navigation bar or a headline/CTA
  column

### Requirement: Dark translucent booking card

The system SHALL render a dark translucent booking card (background
`rgba(0, 0, 0, 0.7)`) spanning the full content width (no max-width), with
40px padding and 6px corner radius, containing the flight-search form. The
card SHALL have no box-shadow and no border.

#### Scenario: Card with form

- **GIVEN** the Wingly page is rendered
- **WHEN** the page loads
- **THEN** a card with translucent near-black background `rgba(0, 0, 0,
0.7)` SHALL be shown, spanning the full content width, with 40px padding
  and 6px border radius
- **AND** the card SHALL contain the radio group, the route fields, the
  date/passenger fields, the travel-class select, and the submit button
- **AND** the card SHALL have no box-shadow and no border

### Requirement: Flight-type radio group

The system SHALL render a flight-type radio group with custom circular
radios (Roundtrip, One way, Multi-City): white 20px circles with a red
`#f23e3e` 10px dot when checked.

#### Scenario: Radio options and styling

- **GIVEN** the dark booking card is displayed
- **WHEN** the form is rendered
- **THEN** three radio options SHALL be shown in order: Roundtrip, One
  way, Multi-City
- **AND** each option SHALL render a custom white circle (20×20px,
  border-radius 50%) in place of the native radio
- **AND** the checked option SHALL show a red `#f23e3e` dot (10×10px)
  inside its circle
- **AND** the labels SHALL be white, weight 400, with 30px left padding
  and 15px spacing between options

### Requirement: Route field set

The system SHALL render the route fields side by side on ≥768px: "Flying
from" and "Flying to" text inputs with placeholder "City or airport", each
with a STATIC white uppercase label.

#### Scenario: Route fields and order

- **GIVEN** the dark booking card is displayed
- **WHEN** the form is rendered
- **THEN** the form SHALL show, in order: Flying from (text input,
  placeholder "City or airport") and Flying to (text input, placeholder
  "City or airport") side by side on ≥768px
- **AND** the source label typo "Flyning to" SHALL be corrected to "Flying
  to"

#### Scenario: Static labels

- **GIVEN** any field in the card is displayed
- **WHEN** the field is empty, focused, or has a value
- **THEN** its label SHALL remain fixed above the field, in white, 12px,
  uppercase, weight 400, with 20px left margin
- **AND** the label SHALL be a real `<label>` associated with the control
  via `htmlFor`/`id`
- **AND** the label SHALL NOT float, shrink, or change color on focus or
  when the field has a value

#### Scenario: Field styling

- **GIVEN** the dark booking card is displayed
- **WHEN** the fields are rendered
- **THEN** every field SHALL have a white background, no border, 50px
  height, and 40px (pill) border radius
- **AND** every field SHALL show its value in dark `#191a1e` at weight 400
- **AND** placeholders and empty date inputs SHALL render at
  `rgba(82, 82, 84, 0.4)` opacity

### Requirement: Date and passenger fields

The system SHALL render Departing and Returning as required native date
inputs, and Adults (18+) and Children (0-17) as selects, in one row on
≥768px.

#### Scenario: Date and passenger row

- **GIVEN** the dark booking card is displayed
- **WHEN** the form is rendered
- **THEN** the form SHALL show, in one row on ≥768px: Departing (date
  input, required), Returning (date input, required), Adults (18+) (select
  with options 1, 2, 3), Children (0-17) (select with options 0, 1, 2)
- **AND** each select SHALL hide its native appearance and SHALL have an
  arrow glyph at its right edge

### Requirement: Travel class and submit

The system SHALL render a Travel class select (Economy class / Business
class / First class) with an arrow glyph, alongside a full-width red
"Show flights" submit button (pill shape) that validates the form and shows
a summary.

#### Scenario: Travel class select

- **GIVEN** the dark booking card is displayed
- **WHEN** the form is rendered
- **THEN** a select labelled "Travel class" SHALL be shown with options
  Economy class, Business class, and First class
- **AND** the select SHALL hide its native appearance and SHALL have an
  arrow glyph at its right edge

#### Scenario: Button styling

- **GIVEN** the dark booking card is displayed
- **WHEN** the form is rendered
- **THEN** a button reading "Show flights" SHALL be shown, full width
- **AND** the button SHALL have a red `#f23e3e` background with white
  uppercase 14px weight-400 text, 50px height, and 40px (pill) radius
- **AND** the button SHALL dim to 90% opacity on hover/focus

#### Scenario: Submit with valid input

- **GIVEN** the user has filled Flying from, Flying to, Departing, and
  Returning
- **WHEN** the user clicks "Show flights"
- **THEN** the form SHALL show a summary line with the route, dates,
  passengers and class (e.g. "JFK → LHR · Aug 10 – Aug 17, 2026 · 2
  adults, 1 child · Economy class")
- **AND** the summary SHALL be styled with the red `#f23e3e` brand color
  or on a red-tinted background

#### Scenario: Submit with missing required fields

- **GIVEN** the dark booking card is displayed
- **WHEN** the user clicks "Show flights" with Flying from, Flying to,
  Departing, or Returning empty
- **THEN** the form SHALL show validation messages for the invalid fields
- **AND** no summary SHALL be shown

### Requirement: Select arrow glyphs

The system SHALL render Adults, Children, and Travel class as selects with
native appearance removed and a floating arrow glyph at the right edge.

#### Scenario: Selects with arrow

- **GIVEN** the dark booking card is displayed
- **WHEN** the form is rendered
- **THEN** all three selects SHALL hide their native appearance
  (`appearance: none`)
- **AND** an arrow glyph (rotated `➜` U+279C, `rgba(0,0,0,0.3)`, 14px,
  32×32) SHALL float at the right edge (`right 10px bottom 6px`) of each
  select, without capturing pointer events

### Requirement: Mobile stacking

The system SHALL collapse the side-by-side field rows to stacked fields on
small screens, matching the source's Bootstrap `col-md-*` behavior.

#### Scenario: Stacked below 768px

- **GIVEN** the Wingly page is rendered on a viewport narrower than 768px
- **WHEN** the page is displayed
- **THEN** Flying from and Flying to SHALL stack vertically (source
  `col-md-6` behavior)
- **AND** the Departing / Returning / Adults / Children row SHALL wrap so
  every field takes full width (source `col-md-3`/`col-md-2` behavior)
- **AND** Travel class and the "Show flights" button SHALL stack, with the
  button remaining full width

### Requirement: Component Dock attribution

The design ships no footer (single-section demo), so the system SHALL render
the Component Dock credit — the marketplace that publishes this template —
as a minimal link to `https://www.componentdock.com/` in the page's last
band (AGENTS.md rule 5). The credit SHALL NOT add a design footer the source
does not have.

#### Scenario: Last-band attribution

- **GIVEN** the template is rendered
- **WHEN** the last band of the page is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock
- **AND** no design footer SHALL be introduced

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/wingly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/wingly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (this repo vs. the React twin)

1. Vite `document.title` effect in `App.tsx` → `metadata` export of
   `src/app/layout.tsx` (title "Wingly — Flight Booking Template";
   description from the twin's `index.html` with "React" → "Next.js") —
   static export has no runtime title effect.
2. `index.html` Google Fonts `<link>` (PT Sans 400) → root layout `<head>`
   (React 19 hoists the tags into the head; `next/font` avoided because its
   bundler-only loader does not run under vitest).
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
   the class-based `@custom-variant dark` + the `@theme` tokens ported 1:1:
   brand `#f23e3e`, ink `#191a1e`, faded `rgba(82,82,84,0.4)`, arrow
   `rgba(0,0,0,0.3)`, card `rgba(0,0,0,0.7)`, PT Sans `--font-sans`).
4. `App.tsx` body → `src/app/page.tsx` (server component, same DOM tree —
   `main > section#booking` with the inline seeded-photo background (NO
   scrim) > the `max-w-[1140px]` wrapper > the `BookingForm` card + the
   credit band as `footer`); `main.tsx` is dropped (the root layout
   replaces it).
5. `BookingForm.tsx` byte-identical to the twin except
   `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button`, `cn`)
   with the `'use client'` directive prepended to exactly **1 file**.
6. `page` and `layout` stay server components.
7. `src/lib/booking.ts` byte-identical to the twin (`validateBooking` +
   `formatSummary`).
8. `src/test/setup.ts` is the jest-dom vitest import; the app-level
   `vitest.config.ts` forces the automatic JSX runtime (the tsconfig keeps
   `jsx: "preserve"` for Next).
9. Test split: the twin's `App.test.tsx` `document.title` assertion moves to
   `layout.test.tsx` (metadata + PT Sans stylesheet + `lang`); the
   section/photo, card-centering, no-navbar/no-heading/single-section and
   footer-credit assertions move to `page.test.tsx`. The
   `BookingForm.test.tsx` file (15 tests) and `booking.test.ts` (6 tests)
   port 1:1 (no assertion deltas).
10. Workspace plumbing: `apps/wingly/package.json`
    (`@free-nextjs-templates/wingly`) registered via `npm install`
    (`package-lock.json` committed); `next-env.d.ts` committed per repo
    convention.

## Verification checklist

- [x] `npx openspec validate --specs` passes for
      `openspec/specs/template-wingly`
- [ ] TDD: tests written before components, one `describe` per component,
      scenario `it` blocks mirroring the spec scenarios (left open — tests
      are ported alongside the implementation, not red-first)
- [x] `bash scripts/verify-app.sh wingly` passes (typecheck + lint + 100%
      coverage tests + static-export build)
- [x] Fidelity: full-viewport `#booking` section with the full-bleed
      cover/center PHOTO background (`wingly-9/1920/1080` seed, NO separate
      scrim — the card's own `rgba(0,0,0,0.7)` provides contrast), content
      vertically centered; DARK TRANSLUCENT `rgba(0,0,0,0.7)` card (FULL
      content width via the `max-w-[1140px]` wrapper, padding 40px, radius
      6px, no shadow/border) → radio group (Roundtrip · One way ·
      Multi-City) → Flying from + Flying to row → Departing + Returning +
      Adults + Children row → Travel class + "Show flights" row; NO navbar,
      NO headline/CTA; brand tokens from this spec (`#f23e3e` brand,
      `#191a1e` ink, `rgba(82,82,84,0.4)` faded, `rgba(0,0,0,0.3)` arrow,
      `rgba(0,0,0,0.7)` card, PT Sans) in `@theme`
- [x] PT Sans 400 via Google Fonts `<link>` in the root layout
- [x] Page background = seeded picsum (`wingly-9/1920/1080`) cover/center
      full-bleed WITHOUT a separate overlay scrim (source `background.jpg`
      not copied)
- [x] Radios: visually-hidden native inputs + custom white 20px circles,
      red `#f23e3e` 10px checked dot; labels Roundtrip / One way /
      Multi-City, white, 30px left padding, 15px spacing
- [x] Card `rgba(0,0,0,0.7)`; inputs white 50px PILL (radius 40px)
      borderless with dark `#191a1e` text; placeholders
      `rgba(82,82,84,0.4)`; labels `#fff` 12px uppercase STATIC (never
      float)
- [x] Selects: Adults 1–3, Children 0–2, Travel class
      Economy/Business/First — `appearance: none` + arrow glyph (rotated
      `➜`, `rgba(0,0,0,0.3)`, 14px, 32×32) at `right 10px bottom 6px`
- [x] "Show flights" button: solid `#f23e3e` bg, white uppercase 14px
      text, height 50px, full width, radius 40px, hover opacity 0.9;
      validates required fields and shows a summary line / validation
      messages
- [x] Source typo "Flyning to" corrected to "Flying to"
- [x] Mobile (<768px): route row stacks; date/passenger row wraps full
      width; travel class + button stack; button stays full width
- [x] Placeholder images via `picsum.photos/seed/wingly-<n>/<w>/<h>`, no
      copied assets
- [x] App imports Button/cn from `packages/ui`
- [x] TEMPLATES.md `[~]` → `[x]` + README status counts done by implementer
      at ship time
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
