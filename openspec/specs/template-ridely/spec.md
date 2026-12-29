# Template: Ridely (Booking Forms / Taxi Reservation Form)

## Purpose

Ridely is a single-page taxi-booking form template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Colorlib Booking Form V13" website template
(source: https://colorlib.com/wp/template/colorlib-booking-13/, slug
`colorlib-booking-13`), built under a DIFFERENT name (**Ridely** — "ride", as
in a taxi ride, plus the friendly "-ly" suffix, matching the Booking Forms
family convention: Reservly, Roomzy, Roostly, Stayly; re-branded) per the
monorepo naming mandate (never reuse the ColorLib source name), with the
monorepo stack: Next.js App Router with static export, React 19, Tailwind
CSS 4 + TypeScript.

Source: https://colorlib.com/wp/template/colorlib-booking-13/ (free book-a-taxi
website template)
React twin (PRIMARY reference): `/root/free-react-templates/apps/ridely`

> NOTE (inherited from the React prep, re-verified for this repo): the
> official preview `https://preview.colorlib.com/theme/colorlib-booking-13/`
> returns HTTP 404 (as it does for the whole classic Booking Forms family —
> the `preview.colorlib.com/assets/js/products.js` product map only covers
> new Astro-era templates); the LIVE PREVIEW button on the ColorLib template
> page resolves to `https://colorlib.com/etc/bforms/colorlib-booking-13/`
> for the whole family. **The React twin fetched and analyzed that live
> demo (HTTP 200, ~6.8 KB HTML + `css/style.css` ~3.8 KB), and the
> TEMPLATES.md screenshot (`colorlib-booking-13.jpg`, 1200×972) matches the
> live render 1:1.** Per docs/replication.md the React twin is the
> governing implementation reference here; this spec records its measured
> findings.

## Design reference (replication findings)

- **Original:** ColorLib "Colorlib Booking Form V13" — page title "Colorlib
  Booking Form V13 - Free Book A Taxi Template"; meta description "The best
  free book a taxi template with a dark design that uses Bootstrap Framework
  to guarantee great flexibility." Category in TEMPLATES.md:
  **Booking Forms (22)**. The recreation brands itself **Ridely** but keeps
  the same section structure, field set and copy kinds.
- **Live demo DOM analyzed (React prep, verified 2026-08-09):**
  `https://colorlib.com/etc/bforms/colorlib-booking-13/` (HTTP 200, ~6.8 KB
  HTML). Single-section document: `#booking.section` (height 100vh,
  font-family Raleway; NO background color on the section — the page behind
  the card is white per the screenshot) with `.section-center` (absolute,
  top 50%, translateY(-50%)) vertically centering a
  `.container > .row > .booking-form` card:
  - `.booking-form` — `max-width: 768px`, `width: 100%`, `margin: auto`,
    **background `#1a1b1d`** (near-black dark card; NO box-shadow).
  - `.booking-bg` — absolute left panel, `width: 310px`, `top/bottom: 0`,
    `background-image: url('../img/background.jpg')`, `background-size:
cover`, `background-position: center` (the split-screen image side).
  - `form` — `margin-left: 310px`, `padding: 30px`.
  - `.form-header` — `margin-bottom: 25px`; `<h2>Book Your Taxi</h2>` —
    `color: #fff`, `font-size: 42px`, `font-weight: 400`,
    `text-transform: uppercase`, `text-align: center`.
  - Fields (each `.form-group` — `position: relative`, `margin-bottom: 20px`
    — with a **floating label** `.form-label` and a Bootstrap
    `form-control`; NO Bootstrap dependency in the recreation):
    - **Name** (text input, placeholder "Enter your Name").
    - **Phone** (tel input, placeholder "Enter your Phone number").
    - **Pickup Location** (tel input, placeholder "Enter an origin
      location").
    - **Destination Location** (tel input, placeholder "Enter a destination
      location").
    - **Passenger Numbers** (select, `required`, first option hidden empty
      `label="&nbsp;" selected hidden`, then options 1/2/3) + custom
      `.select-arrow` span (content `'\279C'` ➜ rotated 90°,
      `pointer-events: none`).
    - Row (Bootstrap row/col-md-6): **Pickup Date** (date input, `required`)
      | **Pickup Time** (time input, `required`).
    - `.form-btn` (`margin-top: 25px`) → `.submit-btn` full-width
      **"Book Now"** button.
  - Floating-label JS: on input, the demo toggles `.input-not-empty` on the
    `.form-group`; labels are `opacity: 0` until focused or filled, then
    slide up (`top: 26px → 0`) in yellow. For select, date and time fields
    the label is ALWAYS visible (grey `rgba(255,255,255,0.3)`), turning
    yellow `#ffc600` on focus. Text inputs show their text only when focused
    or filled (`color: transparent` on empty unfocused inputs — the classic
    floating-label trick; the placeholder still shows).
  - NO navbar, NO hero copy, NO footer, NO other sections — a one-section
    form demo (page ends with only a GA script). Mobile rule
    (max-width 480px): `.booking-bg` hidden, `form { margin-left: 0 }`.
- **Visual design (TEMPLATES.md screenshot `colorlib-booking-13.jpg`,
  1200×972 + live render):** clean WHITE page with ONE centered near-black
  card (max-width 768px) split in two: the left ~310px panel is a dark
  aerial photograph of a city street at dusk — two yellow taxis driving on a
  multi-lane road, a large white arrow painted on the asphalt (night-driving
  theme) — and the right side is the dark charcoal form: large white
  uppercase "BOOK YOUR TAXI" heading, then underline-style input rows (thin
  grey `#cecccd` bottom border on transparent background), small grey
  floating labels that turn taxi-yellow `#ffc600` when focused/filled, and a
  full-width "Book Now" button with yellow text on dark background and a 2px
  yellow border. High-contrast "dark mode" form card against a light page;
  the yellow accent echoes the taxi yellow in the photograph. Flat, square
  (radius 0 everywhere), no gradients, no shadows.
- **Section order (1:1, verified from live DOM):**
  1. `#booking.section` — full-viewport (height 100vh) section on a white
     page, Raleway font; content vertically centered.
  2. `.booking-form` (near-black `#1a1b1d`, max-width 768px) with the left
     image panel (`.booking-bg`, 310px) + right form:
     - Header "Book Your Taxi" (#fff, 42px, weight 400, uppercase, centered).
     - Name (text, placeholder "Enter your Name").
     - Phone (tel, placeholder "Enter your Phone number").
     - Pickup Location (tel, placeholder "Enter an origin location").
     - Destination Location (tel, placeholder "Enter a destination
       location").
     - Passenger Numbers (select 1/2/3, required, hidden empty option).
     - Pickup Date (date, required) | Pickup Time (time, required).
     - **Book Now** (full-width yellow-outlined submit).
  3. No footer, no other content sections (single-section demo) — the
     Component Dock credit band is chrome added by the recreation (AGENTS
     rule 5), not a design footer.
- **Design tokens extracted from the live CSS (`css/style.css`, verified
  2026-08-09):**
  - Brand/accent color: **yellow `#ffc600`** — floating labels on
    focus/fill, submit-button text + 2px border. The only pop color; echoes
    the taxi yellow in the side image.
  - Card/button background: **near-black `#1a1b1d`**.
  - Input text + heading: **`#fff`**.
  - Font: **Raleway**, sans-serif (Google Fonts, weights 400 + 700 —
    `family=Raleway:wght@400;700`).
  - Page background: white (the `.section`/`#booking` rules set no
    background; screenshot confirms white page).
  - Card: bg `#1a1b1d`, `max-width: 768px`, `margin: auto`, NO shadow.
  - Side image panel: 310px wide, `background-size: cover`,
    `background-position: center`; hidden below 480px.
  - Inputs (`.form-control`): `background-color: transparent`, `height:
65px`, `padding: 0`, `padding-top: 15px`, `border-radius: 0`, `border:
0`, `box-shadow: none`, `color: #fff`, `font-size: 16px`,
    `font-weight: 700`, `text-transform: capitalize`, **`border-bottom: 2px
solid #cecccd`**; `transition: 0.2s`.
  - Placeholders: **`rgba(255,255,255,0.3)`** (also empty date/time color
    via `input[type="date"]:invalid` / `:time`).
  - Floating-label trick: `.form-group:not(.input-not-empty)
.form-control:not(:focus)` → `color: transparent` (typed text invisible
    until focused or non-empty).
  - Labels (`.form-label`): **`#ffc600`**, 14px, weight 700,
    line-height/height 24px, absolute `left: 0`, `top: 26px` → `top: 0` on
    focus/fill, `opacity: 0` → 1, `text-transform: capitalize`,
    `pointer-events: none`, `transition: 0.2s all`. Date/time/select labels
    always visible in `rgba(255,255,255,0.3)`, yellow on focus.
  - Select: `appearance: none`; options `color: #1a1b1d`; custom
    `.select-arrow` — absolute, `right: 0`, `bottom: 4px`, 32×32, content
    `'\279C'` (➜) rotated 90°, `color: #cecccd`, `font-size: 14px`,
    `pointer-events: none`.
  - Button (`.submit-btn`): `color: #ffc600`, `background-color: #1a1b1d`,
    `font-weight: 700`, `height: 55px`, `padding: 10px 35px`, `font-size:
18px`, `border-radius: 0`, `width: 100%`,
    **`border: 2px solid #ffc600`** — text **"Book Now"**.
- **Recreation decisions:** Tailwind re-implementation of the Bootstrap-era
  grid (NO Bootstrap dependency); page is a bare single-section form page —
  repo-standard Navbar/Footer chrome must NOT be added (only the Component
  Dock credit band); side image → seeded picsum placeholder
  (`picsum.photos/seed/ridely-1/310/520` — the source `background.jpg` must
  not be copied); date/time inputs are native `<input type="date">` /
  `<input type="time">` styled with Tailwind (no datepicker dependency);
  select arrows = rotated `➜` glyph (U+279C); floating labels implemented
  with React state (focused + hasValue — the source uses a jQuery class
  toggle; keep the label behavior 1:1: hidden until focus/fill for text
  inputs, always visible grey for date/time/select, yellow on focus/fill);
  Raleway via Google Fonts `<link>` in the root layout; document title
  "Ridely — Taxi Booking Form Template" via the `metadata` export; brand
  "Booking"/"Colorlib Booking" → "Ridely" everywhere. The "Book Now" button
  validates the form (name, phone, pickup and destination locations,
  passenger count, date and time all required; phone format) and reveals a
  summary line (passengers, date + time, pickup → destination, name) — the
  original demo is static, so this minimal interactive behavior is a
  documented recreation choice, kept in a pure exported function for
  100%-coverage tests.

Ridely lives in `apps/ridely` and uses shared components from `packages/ui`
(Button, cn).

## Requirements

### Requirement: Full-viewport taxi booking section

The system SHALL render a full-viewport (100vh) booking section on a white
page with a vertically centered near-black split-screen form card (image
panel on the left, form on the right). The page SHALL NOT render any navbar,
hero copy, or design footer chrome (single-section form demo).

#### Scenario: Full-viewport section with centered split card

- **GIVEN** the Ridely page is rendered
- **WHEN** the page loads
- **THEN** a section spanning the full viewport height SHALL be shown
- **AND** the section SHALL sit on a white page background
- **AND** a near-black card (`#1a1b1d`, max-width 768px) SHALL be vertically
  and horizontally centered
- **AND** the card SHALL be split: a ~310px image panel on the left and the
  form on the right
- **AND** the page SHALL NOT contain a navigation bar

#### Scenario: Image panel hidden on small screens

- **GIVEN** the Ridely page is rendered
- **WHEN** the viewport is narrower than 480px
- **THEN** the left image panel SHALL be hidden
- **AND** the form SHALL expand to the full card width

### Requirement: Booking form header

The system SHALL render the form header "Book Your Taxi" in the white,
uppercase, centered brand heading style.

#### Scenario: Header rendering

- **GIVEN** the booking card is displayed
- **WHEN** the form is rendered
- **THEN** an `h2` heading reading "Book Your Taxi" SHALL be shown
- **AND** the heading SHALL be white at ~42px, weight 400, uppercase and
  centered

### Requirement: Floating labels

The system SHALL implement floating labels: a label above each field that is
hidden until the field is focused or filled, then shown in yellow `#ffc600`
and floated to the top. Date, time and select labels SHALL always be visible
(grey `rgba(255,255,255,0.3)`) and turn yellow on focus.

#### Scenario: Text field floating label

- **GIVEN** a text field (Name, Phone, Pickup Location, Destination
  Location) is displayed with its label
- **WHEN** the field is neither focused nor filled
- **THEN** the label SHALL be hidden (opacity 0)
- **AND** the field SHALL show its placeholder in
  `rgba(255,255,255,0.3)`
- **WHEN** the user focuses or types into the field
- **THEN** the label SHALL appear in yellow `#ffc600` above the field
- **AND** the typed text SHALL be visible in white

#### Scenario: Date, time and select labels always visible

- **GIVEN** the Passenger Numbers select, Pickup Date and Pickup Time fields
  are displayed
- **WHEN** the form is rendered
- **THEN** their labels SHALL be visible in grey `rgba(255,255,255,0.3)`
- **WHEN** such a field receives focus
- **THEN** its label SHALL turn yellow `#ffc600`

### Requirement: Name, phone and location fields

The system SHALL render the Name, Phone, Pickup Location and Destination
Location text inputs with the source placeholders, in source order.

#### Scenario: Field order and placeholders

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** the fields SHALL appear in this order: Name, Phone, Pickup
  Location, Destination Location
- **AND** Name SHALL have the placeholder "Enter your Name"
- **AND** Phone SHALL have the placeholder "Enter your Phone number"
- **AND** Pickup Location SHALL have the placeholder "Enter an origin
  location"
- **AND** Destination Location SHALL have the placeholder "Enter a
  destination location"
- **AND** all four fields SHALL use the underline style (transparent
  background, 2px `#cecccd` bottom border, radius 0)

#### Scenario: Fields required

- **GIVEN** the booking form is displayed
- **WHEN** the user submits without filling Name, Phone, Pickup Location or
  Destination Location
- **THEN** the form SHALL flag each empty field as invalid
- **AND** submission SHALL be blocked until all fields are filled (phone
  must match a phone format)

### Requirement: Passenger Numbers select

The system SHALL render a Passenger Numbers dropdown with the source option
set and a custom arrow.

#### Scenario: Passenger select

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** a "Passenger Numbers" label SHALL be shown above a select control
- **AND** the select SHALL offer options 1, 2, and 3 with no value selected
  until the user picks one (hidden empty placeholder option, like the
  source)
- **AND** the select SHALL be required
- **AND** the select SHALL display a custom arrow (rotated `➜` glyph) in
  `#cecccd` at its right edge

### Requirement: Pickup date and time fields

The system SHALL render Pickup Date and Pickup Time fields side by side in
the booking form.

#### Scenario: Date and time fields

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** a "Pickup Date" date input and a "Pickup Time" time input SHALL
  be present side by side
- **AND** both inputs SHALL be required
- **AND** an empty date/time input SHALL display grey
  (`rgba(255,255,255,0.3)`) placeholder-like text until a value is picked
- **AND** the labels SHALL be visible grey and turn yellow on focus

### Requirement: Book Now button

The system SHALL render a full-width "Book Now" submit button (yellow
`#ffc600` text + 2px yellow border on `#1a1b1d`) that validates the form and
shows a summary.

#### Scenario: Submit with valid input

- **GIVEN** name, phone, pickup and destination locations, passenger count,
  pickup date and pickup time are all filled in correctly
- **WHEN** the user clicks "Book Now"
- **THEN** the form SHALL show a summary line with the passenger details
  (e.g. "2 passengers · 2026-08-10 09:30 · Origin → Destination · Name")
- **AND** the summary SHALL be styled with the yellow `#ffc600` brand color
  or on a yellow-tinted background

#### Scenario: Submit with missing fields

- **GIVEN** the booking form is displayed
- **WHEN** the user clicks "Book Now" with missing required fields
- **THEN** the form SHALL show validation messages for the missing required
  fields
- **AND** no summary SHALL be shown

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
`apps/ridely/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/ridely/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (this repo vs. the React twin)

1. Vite `document.title` effect in `App.tsx` → `metadata` export of
   `src/app/layout.tsx` (title "Ridely — Taxi Booking Form Template";
   description from the twin's `index.html` with "React" → "Next.js").
2. `index.html` Google Fonts `<link>` (Raleway `wght@400;700`) → root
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
   every `useState`/focus/submit handler lives there). `page` and `layout`
   stay server components.
7. `src/lib/booking.ts` byte-identical to the twin (pure `isValidPhone` +
   `validateBooking` + `formatSummary`).
8. `src/test/setup.ts` is the jest-dom vitest import.
9. Test split: the twin's `App.test.tsx` `document.title` assertion moves
   to `layout.test.tsx` (metadata + Raleway stylesheet + `lang`); the
   landmark/composition + footer-credit assertions move to
   `page.test.tsx`. The `BookingForm.test.tsx` file (14 tests) and
   `booking.test.ts` (6 tests) port 1:1 (no assertion deltas).
10. Static export (`output: 'export'`) — no server-only APIs, no dynamic
    routes; the form state, floating labels, validation and summary reveal
    stay client-side exactly as in the twin.

## Verification checklist

- [ ] `npx openspec validate --specs` passes for
      `openspec/specs/template-ridely`
- [ ] TDD: tests written before components, one `describe` per component,
      scenario `it` blocks mirroring the spec scenarios (left open — tests
      are ported alongside the implementation, not red-first)
- [ ] `bash scripts/verify-app.sh ridely` passes (typecheck + lint + 100%
      coverage tests + static-export build)
- [ ] Fidelity: single `#booking` full-viewport section on a WHITE page
      (section sets no background), near-black card max-width 768px bg
      `#1a1b1d` no shadow centered both axes, split 310px image panel
      (left) / form (right); fields in source order (Name → Phone → Pickup
      Location → Destination Location → Passenger Numbers → Pickup Date |
      Pickup Time → Book Now); brand tokens from this spec (`#ffc600`
      brand, `#1a1b1d` coal, `#cecccd` ash, `rgba(255,255,255,0.3)` smoke,
      Raleway) in `@theme`; Raleway 400/700 via Google Fonts `<link>` in
      the root layout
- [ ] Image panel = seeded picsum (`ridely-1/310/520`) `cover`/`center`,
      hidden below 481px (form full-width then); form `ml-[310px]` above
      that breakpoint, `ml-0` below
- [ ] Inputs: transparent bg, 65px tall, padding-top 15px, radius 0,
      border-bottom 2px solid `#cecccd`, 16px weight 700 white,
      capitalized; placeholder `rgba(255,255,255,0.3)`; typed text
      transparent until focused/filled
- [ ] Floating labels: `#ffc600`, 14px weight 700, hidden until focus/fill
      for text inputs; always-visible grey `rgba(255,255,255,0.3)` (yellow
      on focus) for date/time/select; associated via `htmlFor`/`id`
- [ ] Passenger select options 1/2/3 + hidden empty placeholder option,
      required, custom arrow (rotated `➜`) `#cecccd`
- [ ] Pickup Date (date) + Pickup Time (time) side by side, required, grey
      empty state
- [ ] "Book Now" button: full width, `#1a1b1d` bg, `#ffc600` weight-700
      18px text, 2px `#ffc600` border, height 55px, radius 0; shows
      summary / validation messages
- [ ] Placeholder images via `picsum.photos/seed/ridely-<n>/<w>/<h>`, no
      copied assets
- [ ] App imports Button/cn from `packages/ui`
- [ ] `'use client'` on exactly 1 file (`BookingForm.tsx`); `page` and
      `layout` stay server components
- [ ] After merge: `[~]` → `[x]` on the TEMPLATES.md row + README status
      counts + `PIPELINE.md`
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
