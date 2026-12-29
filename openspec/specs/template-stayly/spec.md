# Template: Stayly (Booking Forms / Reservation Form)

## Purpose

Stayly is a single-page travel-reservation form template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Colorlib Booking Form V12" website template
(source: https://colorlib.com/wp/template/colorlib-booking-12/, slug
`colorlib-booking-12`), built under a DIFFERENT name (**Stayly** — a "stay",
as in a hotel stay / place to stay, plus the friendly "-ly" suffix,
re-branded) per the monorepo naming mandate (never reuse the ColorLib source
name), with the monorepo stack: Next.js App Router with static export,
React 19, Tailwind CSS 4 + TypeScript.

Source: https://colorlib.com/wp/template/colorlib-booking-12/ (free travel
reservation form website template)
React twin (PRIMARY reference): `/root/free-react-templates/apps/stayly`

> NOTE (inherited from the React prep, re-verified for this repo): the
> official preview `https://preview.colorlib.com/theme/colorlib-booking-12/`
> returns HTTP 404 and no `<slug>-colorlib.pages.dev` mirror exists for this
> classic template; per docs/replication.md the **screenshot is the
> reference** (`colorlib-booking-12.jpg`, 1200×972, in TEMPLATES.md),
> supplemented by the React twin which analyzed the live demo at
> `https://colorlib.com/etc/bforms/colorlib-booking-12/` (HTTP 200, ~5.4 KB
> HTML + `css/style.css` ~3.1 KB — the Booking Forms family's real demo
> host). The React twin is the governing implementation reference here; this
> spec records its measured findings.

## Design reference (replication findings)

- **Original:** ColorLib "Colorlib Booking Form V12" — "A responsive free
  modern reservation form template with a split-screen design that offers
  you to spice things up with an image" (ColorLib meta description; page
  title "Booking Form HTML Template"). Category in TEMPLATES.md:
  **Booking Forms (22)** (single row — line 310). The recreation brands
  itself **Stayly** but keeps the same section structure, field set and copy
  kinds.
- **Live demo DOM analyzed (React prep, verified 2026-08-09):** body is a
  single-section document: `#booking.section` (height 100vh,
  `background-color: #f7f9fa`, font-family Cabin) with `.section-center`
  vertically centering a `.container > .row > .booking-form` card:
  - `.booking-form` — `max-width: 642px`, `width: 100%`, `margin: auto`,
    white background, `box-shadow: 0px 5px 10px -5px rgba(0, 0, 0, 0.3)`.
  - `.booking-bg` — absolute left panel, `width: 250px`, top/bottom: 0,
    `background-image: url('../img/background.jpg')`, `background-size:
cover`, `background-position: center` (the split-screen image side).
  - `form` — `margin-left: 250px`, `padding: 30px`, `border: 1px solid
#f9fafc`, `border-left: 0`.
  - `.form-header` — `margin-bottom: 30px`; `<h2>Make your reservation</h2>`
    — `font-weight: 700`, `color: #122244`, `font-size: 35px`,
    `text-transform: capitalize`.
  - Field grid (Bootstrap row/col-md-6, NO Bootstrap dependency in the
    recreation):
    - Row 1: **Check In** (date input, `required`) | **Check Out** (date
      input, `required`).
    - Row 2: **Adults** (select: options 1/2/3, no default attr → first
      option 1) | **Children** (select: options 0/1/2, first option 0) —
      each with a custom `.select-arrow` span (content `'\279C'` ➜ rotated
      90°, `pointer-events: none`).
    - **Email** (email input, placeholder "Enter your email").
    - **Phone** (tel input, placeholder "Enter your phone number").
    - `.form-btn` (`margin-top: 10px`) → `.submit-btn` full-width
      **"Book Now"** button.
  - NO navbar, NO hero copy, NO footer, NO other sections — a one-section
    form demo. Mobile rule (max-width 480px): `.booking-bg` hidden,
    `form { margin-left: 0 }`.
- **Visual design (screenshot `colorlib-booking-12.jpg`, 1200×972, viewed in
  browser + live render):** light-gray page (`#f7f9fa`) with a single
  centered white card split in two: the left ~250px panel is a sunny resort
  photograph — bright blue sky, white wooden lounge chairs angled toward a
  swimming pool with bright blue water, palm trees and a beach umbrella —
  and the right side is the white reservation form: dark-navy bold title
  "Make your reservation", four square light-gray inputs in a 2×2 grid
  (Check In / Check Out / Adults / Children), then full-width Email and
  Phone inputs, and a full-width medium-blue rectangular "Book Now" button
  with white text. Flat, clean, Bootstrap-era aesthetic — square corners
  (radius 0), subtle inset shadows on inputs, no pills, no gradients.
- **Section order (1:1, verified from live DOM):**
  1. `#booking.section` — full-viewport (height 100vh) light-gray section,
     Cabin font; content vertically centered via `.section-center`.
  2. `.booking-form` (white, max-width 642px, soft drop shadow) with the
     left image panel (`.booking-bg`, 250px) + right form:
     - Header "Make your reservation" (#122244, 35px, 700).
     - Check In (date, required) | Check Out (date, required).
     - Adults (select 1/2/3) | Children (select 0/1/2), custom arrows.
     - Email (placeholder "Enter your email").
     - Phone (placeholder "Enter your phone number").
     - **Book Now** (full-width blue submit).
  3. No footer, no other content sections (single-section demo); the
     recreation adds only the Component Dock credit band (see the
     attribution requirement).
- **Design tokens extracted from the live CSS (`css/style.css`, verified
  2026-08-09):**
  - Brand color: **blue `#6499ff`** — used ONLY for the submit button
    background (`.submit-btn`).
  - Heading color: **dark navy `#122244`** — also the input text color.
  - Font: **Cabin**, sans-serif (`#booking { font-family: 'Cabin',
sans-serif; }` — Google Fonts, weights 400 + 700;
    `family=Cabin:wght@400;700`).
  - Page background: `#f7f9fa` (light gray) — also the input background.
  - Form card: background `#fff`, `max-width: 642px`, `margin: auto`,
    `box-shadow: 0px 5px 10px -5px rgba(0, 0, 0, 0.3)`; form inner border
    `1px solid #f9fafc` (left border removed).
  - Side image panel: 250px wide, `background-size: cover`,
    `background-position: center`; hidden below 480px.
  - Inputs (`.form-control`): `background-color: #f7f9fa`, `height: 40px`,
    `padding: 0 10px`, `border-radius: 0`, `border: 0`, `font-size: 16px`,
    `font-weight: 700`, `color: #122244`, inset shadow
    `0 1px 4px rgba(181, 193, 204, 0.3)` (same on focus — no focus ring
    change in source).
  - Placeholders: **`#dde3e8`** (also `input[type="date"]:invalid` color —
    an empty date input renders light grey until a value is picked).
  - Labels (`.form-label`): **`#b5c1cc`**, `font-size: 14px`, weight 700,
    `text-transform: uppercase`, `line-height/height: 24px`.
  - Select: `appearance: none`; custom `.select-arrow` — absolute,
    `right: 0`, `bottom: 4px`, 32×32, color `#dddee9`, content `'\279C'`
    (➜) rotated 90°, `font-size: 14px`, `pointer-events: none`.
  - Button (`.submit-btn`): `color: #fff`, `background-color: #6499ff`,
    `font-weight: 700`, `padding: 13px 35px`, `font-size: 16px`,
    `border: none`, `width: 100%` — text **"Book Now"**.
- **Recreation decisions (inherited from the React twin):** Tailwind
  re-implementation of the Bootstrap-era grid (NO Bootstrap dependency);
  page is a bare single-section form page — no navbar/design footer; side
  image → seeded picsum placeholder
  (`picsum.photos/seed/stayly-1/250/640` — the source `background.jpg`
  must not be copied); date inputs are native `<input type="date">` styled
  with Tailwind (no datepicker dependency); select arrows = rotated `➜`
  glyph (U+279C); Cabin via Google Fonts `<link>` in the root layout;
  document title "Stayly — Booking Form Template"; brand "Booking" →
  "Stayly" everywhere. The "Book Now" button validates the form (dates +
  email + phone required; check-out on/after check-in) and reveals a
  summary line (dates, adults/children, email) — the original demo is
  static, so this minimal interactive behavior is a documented recreation
  choice, kept in pure exported functions (`validateBooking`,
  `formatSummary`) for 100%-coverage tests.

Stayly lives in `apps/stayly` and uses shared components from
`packages/ui` (Button, cn).

## Design tokens

| Token | Value                     | Evidence in the reference                                                                             |
| ----- | ------------------------- | ----------------------------------------------------------------------------------------------------- |
| Brand | `#6499ff`                 | medium-blue "Book Now" button — the only brand color (measured from `css/style.css` in the live demo) |
| Navy  | `#122244`                 | heading + input text (35px 700 heading; 16px 700 inputs)                                              |
| Mist  | `#f7f9fa`                 | page background + input background                                                                    |
| Fog   | `#dde3e8`                 | placeholders + empty-date text                                                                        |
| Slate | `#b5c1cc`                 | field labels (uppercase 14px 700)                                                                     |
| Arrow | `#dddee9`                 | custom select arrows                                                                                  |
| Faint | `#f9fafc`                 | form inner border (left border removed)                                                               |
| Page  | `#f7f9fa` flat light gray | full-viewport section, no photo background (the photo lives INSIDE the card's left panel)             |
| Font  | `Cabin`                   | 400/700 via Google Fonts `css2?family=Cabin:wght@400;700&display=swap` (root layout `<head>` link)    |

## Requirements

### Requirement: Full-viewport booking section

The system SHALL render a full-viewport (100vh) light-gray booking section
with a vertically centered white split-screen form card (image panel on the
left, form on the right). The page SHALL NOT render any navbar or hero copy
(single-section form demo).

#### Scenario: Full-viewport section with centered split card

- **GIVEN** the Stayly page is rendered
- **WHEN** the page loads
- **THEN** a section spanning the full viewport height SHALL be shown
- **AND** the section SHALL use the light-gray `#f7f9fa` background
- **AND** a white card (max-width 642px, soft drop shadow) SHALL be
  vertically and horizontally centered
- **AND** the card SHALL be split: a ~250px image panel on the left and the
  form on the right

#### Scenario: Image panel hidden on small screens

- **GIVEN** the Stayly page is rendered
- **WHEN** the viewport is narrower than 481px
- **THEN** the left image panel SHALL be hidden
- **AND** the form SHALL expand to the full card width

### Requirement: Reservation form header

The system SHALL render the form header "Make your reservation" in the
dark-navy brand heading style.

#### Scenario: Header rendering

- **GIVEN** the booking card is displayed
- **WHEN** the form is rendered
- **THEN** an `h2` heading reading "Make your reservation" SHALL be shown
- **AND** the heading SHALL use the dark-navy `#122244` color at ~35px with
  weight 700

### Requirement: Check-in and check-out date fields

The system SHALL render Check In / Check Out date fields in the booking
form.

#### Scenario: Date fields

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** two date inputs SHALL be present side by side, labeled "Check
  In" and "Check Out"
- **AND** both date inputs SHALL be required
- **AND** an empty date input SHALL display light-grey placeholder-like
  text until a value is picked

#### Scenario: Check-out after check-in

- **GIVEN** a check-in date has been selected
- **WHEN** the user picks a check-out date earlier than the check-in date
- **THEN** the form SHALL flag the check-out date as invalid
- **AND** submission SHALL be blocked until check-out is on or after
  check-in

### Requirement: Adults and children selectors

The system SHALL render Adults and Children dropdowns with the source
option sets.

#### Scenario: Adults select

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** an "Adults" label SHALL be shown above a select control
- **AND** the select SHALL offer options 1, 2, and 3 with 1 selected by
  default
- **AND** the select SHALL display a custom arrow (rotated `➜` glyph) at
  its right edge

#### Scenario: Children select

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** a "Children" label SHALL be shown above a select control
- **AND** the select SHALL offer options 0, 1, and 2 with 0 selected by
  default
- **AND** the select SHALL display a custom arrow at its right edge

### Requirement: Email and phone fields

The system SHALL render full-width Email and Phone inputs in the booking
form.

#### Scenario: Email input

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** an "Email" label SHALL be shown above an email input
- **AND** the input SHALL have the placeholder "Enter your email"
- **AND** the input SHALL be required for submission and accept a valid
  email format

#### Scenario: Phone input

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** a "Phone" label SHALL be shown above a tel input
- **AND** the input SHALL have the placeholder "Enter your phone number"
- **AND** the input SHALL be required for submission

### Requirement: Book Now button

The system SHALL render a full-width blue "Book Now" submit button that
validates the form and shows a summary.

#### Scenario: Submit with valid input

- **GIVEN** both dates, the email and the phone are filled in correctly
- **WHEN** the user clicks "Book Now"
- **THEN** the form SHALL show a summary line with the check-in/check-out
  dates, adult/child counts, and email (e.g. "2 adults · 1 child ·
  2026-08-10 → 2026-08-14 · a@b.com")
- **AND** the summary SHALL be styled on a light blue background
  (`bg-primary-50` from the `#eaf2ff` → `#6499ff` primary scale)

#### Scenario: Submit with missing fields

- **GIVEN** the booking form is displayed
- **WHEN** the user clicks "Book Now" with missing dates, email, or phone
- **THEN** the form SHALL show validation messages for the missing
  required fields
- **AND** no summary SHALL be shown

### Requirement: Page composition

The system SHALL render the form inside a main landmark, and the document
title SHALL be declared through the Next.js `metadata` export (a static
export has no runtime `document.title` effect).

#### Scenario: Full page render

- **GIVEN** the Stayly app is rendered
- **WHEN** the page loads
- **THEN** the booking form SHALL live in the main landmark, inside
  `#booking`
- **AND** the exported title SHALL be "Stayly — Booking Form Template"

#### Scenario: Document metadata

- **GIVEN** the app is built
- **WHEN** the exported HTML is inspected
- **THEN** the title SHALL be "Stayly — Booking Form Template"
- **AND** the description SHALL name Stayly and Next.js

### Requirement: Component Dock attribution

The design ships no footer (single-section demo), so the system SHALL
render the Component Dock credit — the marketplace that publishes this
template — as a minimal link to `https://www.componentdock.com/` in the
page's last band (AGENTS.md rule 5). The credit SHALL NOT add a design
footer the source does not have.

#### Scenario: Last-band attribution

- **GIVEN** the template is rendered
- **WHEN** the last band of the page is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock
- **AND** no design footer SHALL be introduced

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/stayly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/stayly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (this repo vs. the React twin)

1. Vite `document.title` effect in `App.tsx` → `metadata` export of
   `src/app/layout.tsx` (title "Stayly — Booking Form Template";
   description from the twin's `index.html` with "React" → "Next.js").
2. `index.html` Google Fonts `<link>` (Cabin `wght@400;700`) → root layout
   `<head>` (React 19 hoists the tags into the head; `next/font` avoided
   because its bundler-only loader does not run under vitest).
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
7. `src/lib/booking.ts` byte-identical to the twin (pure
   `validateBooking` + `formatSummary`).
8. `src/test/setup.ts` is the jest-dom vitest import.
9. Test split: the twin's `App.test.tsx` `document.title` assertion moves
   to `layout.test.tsx` (metadata + Cabin stylesheet + `lang`); the
   landmark/composition + footer-credit assertions move to
   `page.test.tsx`. The `BookingForm.test.tsx` file (11 tests) and
   `booking.test.ts` (8 tests) port 1:1 (no assertion deltas).
10. Static export (`output: 'export'`) — no server-only APIs, no dynamic
    routes; the form state, validation and summary reveal stay
    client-side exactly as in the twin.

## Verification checklist

- [x] `npx openspec validate --specs` passes for
      `openspec/specs/template-stayly`
- [ ] TDD: tests written before components, one `describe` per component,
      scenario `it` blocks mirroring the spec scenarios (left open — tests
      were ported alongside the implementation, not red-first)
- [x] `bash scripts/verify-app.sh stayly` passes (typecheck + lint + 100%
      coverage tests + static-export build)
- [x] Fidelity: single `#booking` full-viewport `#f7f9fa` section, white
      card max-width 642px with shadow `0 5px 10px -5px rgba(0,0,0,0.3)`
      centered both axes, split 250px image panel (left) / form (right);
      fields in source order (Check In | Check Out → Adults | Children →
      Email → Phone → Book Now); brand tokens from this spec (`#6499ff`
      brand, `#122244` navy, `#f7f9fa` mist, `#dde3e8` fog, `#b5c1cc`
      slate, `#dddee9` arrow, `#f9fafc` faint, Cabin) in `@theme`; Cabin
      via Google Fonts `<link>` in the root layout
- [x] Image panel = seeded picsum (`stayly-1/250/640`) `cover`/`center`,
      hidden below 481px (form full-width then); form `ml-[250px]` above
      that breakpoint, `ml-0` below
- [x] Inputs: `#f7f9fa` background, 40px tall, radius 0, no border, inset
      shadow `0 1px 4px rgba(181,193,204,0.3)` (kept on focus), 16px
      weight 700 `#122244` text; empty date inputs `text-fog`
- [x] Header "Make your reservation": `#122244`, 35px, weight 700,
      capitalized
- [x] Adults select 1/2/3 (default 1), Children select 0/1/2 (default 0),
      rotated `➜` arrows `#dddee9`
- [x] Labels `#b5c1cc` 14px uppercase weight 700 above each input,
      associated via `htmlFor`/`id`
- [x] Validation: dates/email/phone required, check-out ≥ check-in, email
      format; valid submit reveals the `role="status"` summary via the pure
      `validateBooking` + `formatSummary` helpers
- [x] No copied assets; icons/glyphs are inline text glyphs
- [x] Brand renamed to "Stayly"; exported title "Stayly — Booking Form
      Template"
- [x] App imports Button/cn from `packages/ui`
- [x] `'use client'` on exactly 1 file (`BookingForm.tsx`); `page` and
      `layout` stay server components
- [x] After merge: `[~]` → `[x]` on TEMPLATES.md row 310 + README status
      counts + `PIPELINE.md`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
