# Template: Reservly (Booking Forms)

## Purpose

Reservly is a single-page travel-reservation form template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Colorlib Booking Form V1" website template design
(source: https://colorlib.com/wp/template/colorlib-booking-1/, slug
`colorlib-booking-1`), built under a DIFFERENT name (Reservly — a
reservation, re-branded) per the monorepo naming mandate (never reuse the
ColorLib source name), with the monorepo stack: Next.js App Router with
static export, React 19, Tailwind CSS 4 + TypeScript.

Source: https://colorlib.com/wp/template/colorlib-booking-1/ (free booking
form website template)
React twin (PRIMARY reference): `/root/free-react-templates/apps/reservly`

> NOTE (inherited from the React prep, re-verified for this repo): the
> official preview `https://preview.colorlib.com/theme/colorlib-booking-1/`
> returns HTTP 404 and no Wayback snapshot exists; per docs/replication.md
> the **screenshot is the sole reference** (`colorlib-booking-1.jpg` in
> TEMPLATES.md), supplemented by the React twin which already analyzed it.
> The reference does serve at `https://colorlib.com/etc/bforms/colorlib-booking-1/`
> (HTTP 200, title `Booking HTML Template`), whose stylesheet declares
> `Montserrat`/`Helvetica Neue`/`Helvetica` — recorded as evidence only;
> the React twin (and therefore this port) ships Roboto per the screenshot
> analysis, which stays the governing reference here.

## Design reference (replication findings)

- **Original:** ColorLib "Colorlib Booking Form V1" — "the best free
  reservation form template based on Bootstrap Framework for travel
  destinations with date pickers for check-in/out". Category in
  TEMPLATES.md: **Booking Forms (22)** (single row — line 307). The
  recreation brands itself **Reservly** but keeps the same section
  structure and copy kinds.
- **Screenshot analyzed** (1200×972, browser vision, in the React prep):
  a full-viewport hero. Background: high-resolution mountain-lake
  photograph (turquoise alpine lake, rocky peaks, pines, a rowboat) with a
  soft translucent blue wash overlay. Content split:
  - **Left — white floating card** (subtle drop shadow): the reservation
    form. Fields top-to-bottom: "Your Destination" text input (placeholder
    "Enter a destination or hotel name"); "Check in" / "Check out" date
    fields side-by-side; a row of three counter steppers — Rooms (1),
    Adults (1), Children (0) — each with minus/plus buttons; a wide,
    full-card-width rectangular blue button **"Check availability"**.
    Inputs sit on a light grey `#f4f4f4` background against the white card.
  - **Right — text block**: bold uppercase white headline
    **"MAKE YOUR RESERVATION"** + a short lorem-ipsum paragraph in lighter
    white sans-serif.
  - Form labels are small, uppercase, medium grey. Overall: clean
    Bootstrap 4 era design, no rounded pills, rectangular controls.
- **Section order (1:1):**
  1. Navbar (dark `#343a40`, logo wordmark + Home/About/Contact anchor
     links + phone link — inferred from the classic booking template
     family, not visible in the screenshot; kept minimal).
  2. Hero (full-viewport, photo background + blue overlay): left = booking
     form card, right = "Make Your Reservation" headline + blurb.
  3. Footer (minimal, dark): brand + copyright + Component Dock credit.
  - This is a one-page form-demo template: no extra content sections exist
    in the source beyond the hero form.
- **Design tokens extracted from the screenshot (Bootstrap-4-era
  conventions):**
  - Brand color: **Bootstrap primary blue `#007bff`** (Check availability
    button, focus borders); hover `#0069d9`.
  - Neutrals: card white `#ffffff`; input backgrounds `#f4f4f4`; headline
    white on photo; body text `#212529` (Bootstrap body color); labels
    medium grey `#6c757d`; dark surfaces `#343a40` (navbar/footer,
    Bootstrap `bg-dark`).
  - Hero overlay: translucent blue wash over the photo (implemented as
    `bg-blue-900/40`).
  - Fonts: **Roboto** (weights 400/500/700) via Google Fonts — the
    Bootstrap-era default. Headline is bold uppercase, labels small
    uppercase.
  - Shapes: **rectangular controls** — inputs and the button are
    sharp-cornered (Bootstrap 4 default ≈ 4px radius), NOT pills; button
    is full card width; inputs are light-grey fill without borders.
  - Section backgrounds: hero = full-bleed photo + blue overlay; card =
    white; navbar/footer = dark `#343a40`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/reservly-<n>/<w>/<h>`; hero = landscape,
  `reservly-1/1920/1080`); icons → lucide-react (CalendarDays, Menu, Phone,
  X, Minus, Plus); Roboto via Google Fonts
  (`family=Roboto:wght@400;500;700`) in the root layout `<head>`;
  repo-standard Navbar + Footer chrome; brand text "Booking"/"Colorlib
  Booking" → "Reservly" everywhere (logo, headline, copyright). Date
  pickers are native `<input type="date">` styled with Tailwind (no
  datepicker dependency). The "Check availability" button validates the
  form and reveals a summary line (destination, dates, guest counts) — the
  original demo is static, so this minimal interactive behavior is a
  documented recreation choice, kept in a pure exported function
  (`src/lib/reservation.ts`) for 100%-coverage tests.

Reservly lives in `apps/reservly` and uses shared components from
`packages/ui` (Button, cn).

## Design tokens

| Token              | Value     | Evidence in the reference                                                                                                                                                                                     |
| ------------------ | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (screenshot) | `#007bff` | "Check availability" button, focus borders — Bootstrap primary blue                                                                                                                                           |
| Brand hover        | `#0069d9` | Bootstrap's 7.5% darken of the primary                                                                                                                                                                        |
| Ink                | `#212529` | Bootstrap body color (form text)                                                                                                                                                                              |
| Mist               | `#6c757d` | uppercase field labels                                                                                                                                                                                        |
| Paper              | `#f4f4f4` | input backgrounds                                                                                                                                                                                             |
| Charcoal           | `#343a40` | navbar + footer (Bootstrap `bg-dark`)                                                                                                                                                                         |
| Surface (measured) | `#1e62d8` | paints `.booking-form .submit-btn` in the reference stylesheet (`colorlib.com/etc/bforms/colorlib-booking-1/css/style.css`, 10,735 B) — recorded as evidence, not a brand claim; the brand axis above governs |

## Requirements

### Requirement: Navigation bar

The system SHALL render a dark top navigation bar with the site name
"Reservly", a small set of anchor links, and a phone link.

#### Scenario: Navbar content

- **GIVEN** the Reservly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Reservly"
- **AND** the navbar SHALL show anchor links (Home, About, Contact)
- **AND** the navbar SHALL show a phone number link

#### Scenario: Mobile menu

- **GIVEN** the Reservly page is rendered on a narrow viewport
- **WHEN** the user presses the menu button
- **THEN** a full-screen menu SHALL open with the same anchor links
- **AND** choosing a link (or the close button) SHALL close the menu

### Requirement: Hero section

The system SHALL render a full-viewport hero with a photographic
background, a translucent blue overlay, a booking form card on the left,
and a headline + blurb on the right.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Make Your Reservation"
- **AND** it SHALL show a short descriptive paragraph next to the heading
- **AND** the hero SHALL use a photo background with a blue-tinted overlay
  so white text remains readable

#### Scenario: Form card

- **GIVEN** the hero is displayed
- **WHEN** the user looks at the left column
- **THEN** a white card SHALL be shown containing the reservation form
- **AND** the card SHALL float above the photo with a drop shadow

### Requirement: Destination field

The system SHALL render a destination text input in the reservation form.

#### Scenario: Destination input

- **GIVEN** the reservation form is displayed
- **WHEN** the form is rendered
- **THEN** a "Your Destination" input SHALL be present with the placeholder
  "Enter a destination or hotel name"
- **AND** the input SHALL be required for submission

### Requirement: Date pickers

The system SHALL render Check in / Check out date fields in the reservation
form.

#### Scenario: Check-in/check-out dates

- **GIVEN** the reservation form is displayed
- **WHEN** the form is rendered
- **THEN** two date inputs SHALL be present, labeled "Check in" and
  "Check out"
- **AND** the check-out input SHALL carry `min` = the chosen check-in date
  once one is picked
- **AND** submission with a check-out date before the check-in date SHALL
  be rejected with a validation message

### Requirement: Guest counters

The system SHALL render Rooms, Adults, and Children counter steppers in the
reservation form.

#### Scenario: Stepper controls

- **GIVEN** the reservation form is displayed
- **WHEN** the form is rendered
- **THEN** three steppers SHALL be present: Rooms, Adults, and Children,
  each with a minus button, a value, and a plus button
- **AND** the initial values SHALL be Rooms 1, Adults 1, Children 0

#### Scenario: Stepper limits

- **GIVEN** a counter stepper is displayed
- **WHEN** the user presses the minus button at the minimum value
- **THEN** the value SHALL NOT go below the minimum (Rooms/Adults ≥ 1,
  Children ≥ 0) and the minus button SHALL be disabled
- **AND** when the user presses plus, the value SHALL increment by one

### Requirement: Check availability button

The system SHALL render a full-width "Check availability" submit button
that validates the form and shows a summary.

#### Scenario: Submit with valid input

- **GIVEN** the destination, dates, and guest counts are filled in
- **WHEN** the user clicks "Check availability"
- **THEN** the form SHALL show a summary line with the destination,
  check-in and check-out dates, and guest counts (e.g. "2 adults, 1 child,
  1 room · 2026-08-10 → 2026-08-14 · Lake Como")

#### Scenario: Submit with missing fields

- **GIVEN** the reservation form is displayed
- **WHEN** the user clicks "Check availability" without a destination or
  dates
- **THEN** the form SHALL show validation messages for the missing
  required fields
- **AND** no summary SHALL be shown

### Requirement: Footer

The system SHALL render a minimal dark footer with the brand and copyright.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Reservly"
- **AND** it SHALL show a copyright line ("© 2026 Reservly. All rights
  reserved.")

### Requirement: Page composition and document metadata

The system SHALL compose the page from the reference's section order in a
server-rendered App Router page, and SHALL declare the document title and
description through the Next.js `metadata` export (a static export has no
runtime `document.title` effect).

#### Scenario: Landmarks and section order

- **GIVEN** the page is rendered
- **WHEN** the document is inspected
- **THEN** it SHALL contain the banner, main and contentinfo landmarks in
  that order
- **AND** the section order SHALL be header → hero (form card + headline)
  → footer

#### Scenario: Document metadata

- **GIVEN** the app is built
- **WHEN** the exported HTML is inspected
- **THEN** the title SHALL be "Reservly — Book Your Stay"
- **AND** the description SHALL name Reservly and Next.js

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/reservly/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/reservly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (this repo vs. the React twin)

1. Vite `document.title` effect in `App.tsx` → `metadata` export of
   `src/app/layout.tsx` (title "Reservly — Book Your Stay"; description
   from the twin's `index.html` with "React" → "Next.js").
2. `index.html` Google Fonts `<link>` (Roboto 400;500;700) → root layout
   `<head>` (React 19 hoists the tags into the head — verified present in
   `out/index.html`; `next/font` avoided because its bundler-only loader
   does not run under vitest).
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'`
   - `@source` for the app root and `packages/ui` + the class-based
     `@custom-variant dark` + `@theme` tokens ported 1:1 + `@layer base`
     unchanged).
4. `App.tsx` body → `src/app/page.tsx` (server component, same DOM tree —
   Navbar → main(Hero) → Footer); `main.tsx` is dropped (the root layout
   replaces it).
5. Components byte-identical to the twin except
   `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `Navbar` and `Stepper`; `Button` in `ReservationForm`).
6. `'use client'` prepended to exactly **3 files** — `Navbar`,
   `ReservationForm`, `Stepper` (every file with `useState`/event
   handlers). `page`, `layout`, `Hero` and `Footer` stay server
   components.
7. `src/lib/reservation.ts` byte-identical to the twin (pure functions,
   framework-agnostic).
8. `src/test/setup.ts` is the jest-dom vitest import.
9. Test split: the twin's `App.test.tsx` `document.title` assertion moves
   to `layout.test.tsx` (metadata + Roboto stylesheet + `lang`); the
   landmark/composition assertions move to `page.test.tsx` (plus the
   footer-credit check). The 5 component test files and
   `lib/reservation.test.ts` port 1:1 (no assertion deltas).
10. `lucide-react` icons (CalendarDays, Menu, Phone, X, Minus, Plus) are
    kept — no source assets copied (picsum seed `reservly-1`, Google Fonts
    link, text wordmark + icon instead of `img/logo.png`).
11. Static export (`output: 'export'`) — no server-only APIs, no dynamic
    routes; the mobile menu, steppers and form validation stay client-side
    exactly as in the twin.

## Verification checklist

- [x] `npx openspec validate --specs` passes for
      `openspec/specs/template-reservly`
- [ ] TDD: tests written before components, one `describe` per component,
      scenario `it` blocks mirroring the spec scenarios (left open — tests
      were ported alongside the implementation, not red-first)
- [ ] `bash scripts/verify-app.sh reservly` passes (typecheck + lint +
      100% coverage tests + static-export build)
- [x] Fidelity: section order 1:1 with the reference above (header →
      hero (form card + headline) → footer); brand tokens from this spec
      (`#007bff` primary, `#0069d9` hover, `#212529` ink, `#6c757d` mist,
      `#f4f4f4` paper, `#343a40` charcoal, Roboto) in `@theme`; Roboto via
      Google Fonts `<link>` in the root layout
- [x] Rectangular (non-pill) inputs/buttons, light-grey `#f4f4f4`
      inputs, white card with drop shadow, dark navbar/footer `#343a40`
- [x] Hero photo = seeded picsum (`reservly-1/1920/1080`) + blue overlay
- [x] Date inputs are native `<input type="date">`; `min` bounds the
      check-out input; check-out ≥ check-in validation
- [x] Steppers honor min bounds (Rooms/Adults ≥ 1, Children ≥ 0), minus
      disabled at the minimum
- [x] "Check availability" shows summary / validation messages
- [x] Placeholder images via `picsum.photos/seed/reservly-<n>/<w>/<h>`,
      icons from lucide-react, no copied assets
- [x] App imports Button/cn from `packages/ui`
- [x] `'use client'` on exactly 3 files (`Navbar`, `ReservationForm`,
      `Stepper`); `page`, `layout`, `Hero`, `Footer` stay server
      components
- [x] After merge: `[~]` → `[x]` on TEMPLATES.md row 307 + README status
      counts + `PIPELINE.md`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit text
