# Template: Roostly (Booking Forms / Reservation Form)

## Purpose

Roostly is a single-page travel-reservation form template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Colorlib Booking Form V11" website template
(source: https://colorlib.com/wp/template/colorlib-booking-11/, slug
`colorlib-booking-11`), built under a DIFFERENT name (**Roostly** — a "roost",
a place to rest/stay, re-branded) per the monorepo naming mandate (never
reuse the ColorLib source name), with the monorepo stack: Next.js App Router
with static export, React 19, Tailwind CSS 4 + TypeScript.

Source: https://colorlib.com/wp/template/colorlib-booking-11/ (free travel
booking form website template)
React twin (PRIMARY reference): `/root/free-react-templates/apps/roostly`

> NOTE (inherited from the React prep, re-verified for this repo): the
> official preview `https://preview.colorlib.com/theme/colorlib-booking-11/`
> returns HTTP 404 and no `<slug>-colorlib.pages.dev` mirror exists for this
> classic template; per docs/replication.md the **screenshot is the
> reference** (`colorlib-booking-11.jpg`, 1200×972, in TEMPLATES.md),
> supplemented by the React twin which analyzed the live demo at
> `https://colorlib.com/etc/bforms/colorlib-booking-11/` (HTTP 200, ~4.0 KB
> HTML — the Booking Forms family's real demo host). The React twin is the
> governing implementation reference here; this spec records its measured
> findings.

## Design reference (replication findings)

- **Original:** ColorLib "Colorlib Booking Form V11" — "A straightforward and
  quick-to-use free travel booking form template with date pickers and
  drop-downs for quick selection" (ColorLib meta description). Category in
  TEMPLATES.md: **Booking Forms (22)** (single row — line 309). The
  recreation brands itself **Roostly** but keeps the same section structure,
  field set and copy kinds.
- **Live demo DOM analyzed (React prep, verified 2026-08-09):** body is a
  single-section document: `#booking.section` (height 100vh,
  `background-image: url('../img/background.jpg')`, cover/center, Poppins)
  with a `::before` white wash overlay `rgba(255, 255, 255, 0.15)`;
  `.section-center` vertically centers the content; the white `.booking-form`
  card (radius 2px) holds ONE form row:
  - **Destination** — text input, placeholder "Country, ZIP, city..."
    (col-md-3).
  - **Check In** (date input, `required`) | **Check out** (date input,
    `required`) | **Guests** (select: options 1/2/3, default 1, custom
    rotated `➜` arrow) — a nested row (col-md-5/5/2 inside col-md-6).
  - **"Check availability"** submit button (col-md-3, full width of its
    column).
  - Column groups are separated by thin vertical dividers (`.form-group::after`
    — `rgba(129, 131, 144, 0.15)`, 2px wide, 75px tall).
  - NO navbar, NO hero copy, NO footer, NO other sections — this is a
    one-section form demo.
- **Visual design (screenshot `colorlib-booking-11.jpg`, 1200×972, viewed in
  browser + live render):** full-viewport hero photograph of the Golden Gate
  Bridge at twilight with a soft white 15% wash. A white rectangular card is
  centered horizontally and vertically over the photo. Inside the card, one
  horizontal row of fields: Destination (text), Check In, Check out, Guests
  (showing "1" with a down arrow), then a hot-pink rectangular "Check
  availability" button (radius ~2px). Field labels are small hot-pink text
  above each input; placeholders are grey. Clean, flat, Bootstrap-era design.
- **Section order (1:1, verified from live DOM):**
  1. `#booking.section` — full-viewport (height 100vh) hero: photo
     background + `rgba(255,255,255,0.15)` overlay; content vertically
     centered.
  2. `.booking-form` (white, `border-radius: 2px`) containing the form:
     Destination → Check In | Check out | Guests → Check availability.
  3. No footer, no other content sections (single-section demo); the
     recreation adds only the Component Dock credit band (see the attribution
     requirement).
- **Design tokens extracted from the live CSS (`css/style.css`, verified
  2026-08-09):**
  - Brand color: **hot pink `#ff0063`** — the ONLY brand color. Used for the
    field labels (`.form-label`) AND the submit button background.
  - Font: **Poppins**, sans-serif (Google Fonts; source loads weight 400;
    recreation loads `Poppins:wght@400;500;600`).
  - Page/hero background: seeded placeholder photo, `background-size: cover`,
    `background-position: center`; overlay `rgba(255, 255, 255, 0.15)` (a
    light WHITE wash — not a colored tint).
  - Form card: background `#fff`, `border-radius: 2px`; `.form-group` padding
    `25px`; vertical divider `.form-group::after` — `rgba(129, 131, 144,
0.15)`, `width: 2px`, `height: 75px`, `top: 25px`, `right: 0`.
  - Inputs (`.form-control`): background transparent, `border-radius: 0`,
    `border: none`, `height: 50px`, `font-size: 20px`, `color: #222`,
    weight 400, `padding: 0`, no box-shadow (focus included).
  - Placeholders: **`#818390`** (also applies to `input[type="date"]:invalid`
    — an empty date input renders grey until a value is picked).
  - Select: `appearance: none`; custom `.select-arrow` — absolute,
    `right: 0`, `bottom: 30px`, 32×32, color `#818390`, content `'➜'`
    (U+279C) rotated 90°, `pointer-events: none`.
  - Labels (`.form-label`): `#ff0063`, `font-size: 14px`,
    `line-height/height: 25px`, weight 400, display block.
  - Button (`.submit-btn`): background `#ff0063`, `border: none`,
    `border-radius: 2px`, `width: 100%`, `height: 75px`, `font-size: 16px`,
    weight 400, color `#fff`, `text-transform: capitalize`, text
    **"Check availability"**.
- **Recreation decisions (inherited from the React twin):** Tailwind
  re-implementation of the Bootstrap-era grid (NO Bootstrap dependency); hero
  photo → seeded picsum placeholder
  (`picsum.photos/seed/roostly-1/1920/1080` — the source `background.jpg`
  must not be copied); white wash via Tailwind `bg-white/15` overlay; date
  inputs are native `<input type="date">` styled with Tailwind; select arrow
  = rotated `➜` glyph (U+279C); Poppins via Google Fonts `<link>` in the
  root layout; document title "Roostly — Travel Booking Template"; brand
  renamed to "Roostly" everywhere. NO navbar/design footer — this template
  is a bare single-section form page. The "Check availability" button
  validates the form and reveals a summary line (destination, dates, guests)
  — the original demo is static, so this minimal interactive behavior is a
  documented recreation choice, kept in a pure exported function
  (`formatSummary`) for 100%-coverage tests.

Roostly lives in `apps/roostly` and uses shared components from
`packages/ui` (Button, cn).

## Design tokens

| Token       | Value                                 | Evidence in the reference                                                                                                   |
| ----------- | ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Brand       | `#ff0063`                             | hot-pink field labels + "Check availability" button — the only brand color (measured from `css/style.css` in the live demo) |
| Brand hover | `#e00059`                             | the demo's darkened brand on button hover                                                                                   |
| Ink         | `#222`                                | input text (20px, weight 400)                                                                                               |
| Line        | `#818390`                             | placeholders, empty-date text, select arrow                                                                                 |
| Divider     | `rgba(129, 131, 144, 0.15)`           | thin 2px × 75px vertical column separators inside the card                                                                  |
| Page        | photo + `rgba(255,255,255,0.15)` wash | full-viewport seeded picsum hero (`roostly-1/1920/1080`) with a WHITE 15% overlay                                           |
| Font        | `Poppins`                             | 400/500/600 via Google Fonts `css2?family=Poppins:ital,wght@0,400;0,500;0,600&display=swap` (root layout `<head>` link)     |

## Requirements

### Requirement: Booking section

The system SHALL render a full-viewport booking section with a photographic
background, a translucent white overlay, and a vertically centered white form
card. The page SHALL NOT render any navbar or hero copy (single-section form
demo).

#### Scenario: Full-viewport hero with centered form card

- **GIVEN** the Roostly page is rendered
- **WHEN** the page loads
- **THEN** a section spanning the full viewport height SHALL be shown
- **AND** the section SHALL use a seeded placeholder photo background with a
  white-tinted overlay (`bg-white/15`) so the card stands out
- **AND** a white card (`border-radius: 2px`) SHALL be vertically and
  horizontally centered over the photo
- **AND** the page SHALL NOT contain a navigation bar or a heading

### Requirement: Destination field

The system SHALL render a destination text input in the booking form.

#### Scenario: Destination input

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** a "Destination" label SHALL be shown above a text input
- **AND** the input SHALL have the placeholder "Country, ZIP, city..."
- **AND** the input SHALL be required for submission

### Requirement: Check-in and check-out date pickers

The system SHALL render Check In / Check out date fields in the booking form.

#### Scenario: Date fields

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** two date inputs SHALL be present, labeled "Check In" and
  "Check out"
- **AND** both date inputs SHALL be required
- **AND** an empty date input SHALL display grey placeholder-like text until
  a value is picked

#### Scenario: Check-out after check-in

- **GIVEN** a check-in date has been selected
- **WHEN** the user picks a check-out date earlier than the check-in date
- **THEN** the form SHALL flag the check-out date as invalid
- **AND** submission SHALL be blocked until check-out is on or after
  check-in

### Requirement: Guests selector

The system SHALL render a Guests dropdown with 1–3 guests.

#### Scenario: Guests select

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** a "Guests" label SHALL be shown above a select control
- **AND** the select SHALL offer options 1, 2, and 3 with 1 selected by
  default
- **AND** the select SHALL display a custom arrow (rotated `➜` glyph) at its
  right edge

### Requirement: Check availability button

The system SHALL render a full-width "Check availability" submit button that
validates the form and shows a summary.

#### Scenario: Submit with valid input

- **GIVEN** the destination and both dates are filled in
- **WHEN** the user clicks "Check availability"
- **THEN** the form SHALL show a summary line with the destination,
  check-in and check-out dates, and guest count (e.g. "2 guests")
- **AND** the summary SHALL be shown in the hot-pink brand color on a light
  pink background

#### Scenario: Submit with missing fields

- **GIVEN** the booking form is displayed
- **WHEN** the user clicks "Check availability" without a destination or
  dates
- **THEN** the form SHALL show validation messages for the missing required
  fields
- **AND** no summary SHALL be shown

### Requirement: Page composition

The system SHALL render the form inside a main landmark, and the document
title SHALL be declared through the Next.js `metadata` export (a static
export has no runtime `document.title` effect).

#### Scenario: Full page render

- **GIVEN** the Roostly app is rendered
- **WHEN** the page loads
- **THEN** the booking form SHALL live in the main landmark, inside
  `#booking`
- **AND** the exported title SHALL be "Roostly — Travel Booking Template"

#### Scenario: Document metadata

- **GIVEN** the app is built
- **WHEN** the exported HTML is inspected
- **THEN** the title SHALL be "Roostly — Travel Booking Template"
- **AND** the description SHALL name Roostly and Next.js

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
`apps/roostly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the
commit/PR text; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/roostly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (this repo vs. the React twin)

1. Vite `document.title` effect in `App.tsx` → `metadata` export of
   `src/app/layout.tsx` (title "Roostly — Travel Booking Template";
   description from the twin's `index.html` with "React" → "Next.js").
2. `index.html` Google Fonts `<link>` (Poppins `wght@400;500;600`) → root
   layout `<head>` (React 19 hoists the tags into the head; `next/font`
   avoided because its bundler-only loader does not run under vitest).
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
   2 `@source` lines for the app root and `packages/ui` + the class-based
   `@custom-variant dark` + `@theme` tokens ported 1:1).
4. `App.tsx` body → `src/app/page.tsx` (server component, same DOM tree —
   `main > section#booking > BookingForm` + the credit band as `footer`);
   `main.tsx` is dropped (the root layout replaces it).
5. `BookingForm.tsx` byte-identical to the twin except
   `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button`,
   `cn`).
6. `'use client'` prepended to exactly **1 file** (`BookingForm.tsx` —
   every `useState`/submit handler lives there). `page` and `layout` stay
   server components.
7. `src/test/setup.ts` is the jest-dom vitest import.
8. Test split: the twin's `App.test.tsx` `document.title` assertion moves to
   `layout.test.tsx` (metadata + Poppins stylesheet + `lang`); the
   landmark/composition + footer-credit assertions move to
   `page.test.tsx`. The `BookingForm.test.tsx` file (10 form tests +
   `formatSummary` describe with 2 tests) ports 1:1 (no assertion deltas).
9. Static export (`output: 'export'`) — no server-only APIs, no dynamic
   routes; the form state, native validation and summary reveal stay
   client-side exactly as in the twin.

## Verification checklist

- [x] `npx openspec validate --specs` passes for
      `openspec/specs/template-roostly`
- [ ] TDD: tests written before components, one `describe` per component,
      scenario `it` blocks mirroring the spec scenarios (left open — tests
      were ported alongside the implementation, not red-first)
- [x] `bash scripts/verify-app.sh roostly` passes (typecheck + lint +
      100% coverage tests + static-export build)
- [x] Fidelity: single `#booking` full-viewport photo section with
      `bg-white/15` wash, white card max-width 1140px centered both axes,
      field row 1:1 (Destination → Check In | Check out | Guests → Check
      availability); brand tokens from this spec (`#ff0063` brand, `#222`
      ink, `#818390` line, divider `rgba(129,131,144,0.15)`, Poppins) in
      `@theme`; Poppins via Google Fonts `<link>` in the root layout
- [x] White card radius 2px; field groups padded 25px; thin 2px × 75px
      vertical dividers between columns (hidden on mobile stack)
- [x] Inputs: transparent background, radius 0, no border, 50px tall, 20px
      `#222` text, no shadow on focus; placeholder `#818390`; empty date
      inputs grey until a value is picked
- [x] Hero photo = seeded picsum (`roostly-1/1920/1080`) + `bg-white/15`
      overlay, `cover`/`center`
- [x] Guests select 1/2/3 (default 1) with rotated `➜` arrow, `#818390`
- [x] Labels 14px `#ff0063` above each input, associated via
      `htmlFor`/`id`
- [x] Native validation blocks submit while required fields are empty or
      check-out < check-in; valid submit reveals the `role="status"` summary
      via the pure `formatSummary` formatter
- [x] No copied assets; icons/glyphs from the shared ui package and inline
      text glyphs
- [x] Brand renamed to "Roostly"; exported title "Roostly — Travel Booking
      Template"
- [x] App imports Button/cn from `packages/ui`
- [x] `'use client'` on exactly 1 file (`BookingForm.tsx`); `page` and
      `layout` stay server components
- [x] After merge: `[~]` → `[x]` on TEMPLATES.md row 309 + README status
      counts + `PIPELINE.md`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
