# Template: Voyagely (Booking Forms / Travel Booking Form)

## Purpose

Voyagely is a single-page travel-booking form template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Colorlib Reg Form V11" website template
(source: https://colorlib.com/wp/template/colorlib-regform-11/, slug
`colorlib-regform-11`), built under a DIFFERENT name (**Voyagely** — a
voyage/travel booking, re-branded) per the monorepo naming mandate (never
reuse the ColorLib source name), with the monorepo stack: Next.js App Router
with static export, React 19, Tailwind CSS 4 + TypeScript.

The original is a Hawaii-themed travel booking widget: a full-viewport hero
photograph (split-level: green island coastline above the waterline,
underwater temple statues in teal water below), a minimal header with the
wordmark top-left and a 2×2 grid menu icon top-right, and a centered dark
translucent container (`rgba(11,13,24,0.6)`, radius 10px) holding a
horizontal booking form — Destination (placeholder "EG. HAWAII"), From / To
date pickers ("Pick a date" + calendar icon), a Quantity stepper (0, min 0,
chevron up/down), and a yellow "Book now" submit button. Voyagely recreates
that structure 1:1 with matching layout, colors, typography, and content
types (no source assets copied).

Source: https://colorlib.com/wp/template/colorlib-regform-11/ (free travel
booking form template)
React twin (PRIMARY reference): `/root/free-react-templates/apps/voyagely`

> NOTE (inherited from the React prep): the official preview
> `https://preview.colorlib.com/theme/colorlib-regform-11/` returns HTTP 404
> (no Astro-era mirror in `preview.colorlib.com/assets/js/products.js`), but
> the working live demo is `https://colorlib.com/etc/regform/colorlib-regform-11/`
> — HTTP 200, page title "Sign Up Form by Colorlib", 3.2 KB HTML +
> `css/style.css` (13.5 KB) + `fonts/material-icon/css/material-design-iconic-font.min.css`
> (icon font: calendar, chevrons) + `vendor/jquery-ui/jquery-ui.min.css`
> (datepicker). The TEMPLATES.md screenshot (`colorlib-reg-form-11.jpg`,
> 1200×972) matches the live render 1:1.

## Design reference (replication findings)

- **Original:** ColorLib "Colorlib Reg Form V11" — "The best free booking
  with datepicker widget based on Bootstrap with a user-friendly code
  structure for quick integration" (source meta description). Category in
  TEMPLATES.md: **Booking Forms (22)** (line 327). The recreation brands
  itself **Voyagely** but keeps the same section structure and copy kinds.
- **Live demo DOM analyzed (React prep, verified 2026-08-09):** single
  section document:
  - **Header** (`div.header`, flex, `align-items: center`,
    `justify-content: space-between`, padding 50px 57px) — two images: the
    90×28 "HAWAII" wordmark and the 22×24 2×2 grid menu icon. Recreated as
    styled text ("VOYAGELY") and a lucide `LayoutGrid` icon (no copied
    assets).
  - **Booking container** (`div.container`, width 960px, background
    `rgba(11,13,24,0.6)`, `border-radius: 10px`, `margin: 265px auto`) —
    `<form>` with padding 35px 70px 51px 70px, containing `div.form-group`
    (flex, `align-items: center`, `justify-content: space-between`):
    - `div.form-destination` (width 230px): label "Destination" + text
      input placeholder "EG. HAWAII".
    - `div.form-date-from.form-icon` (width 155px): label "From" + date
      input placeholder "Pick a date" + calendar trigger (absolute right
      16px top 40px, color #999).
    - `div.form-date-to.form-icon` (width 155px): label "To" + date input
      - calendar trigger.
    - `div.form-quantity` (width 80px, relative): label "Quantity" +
      chevron-up (absolute right 12px top 23px, color #999, z-index 99) +
      number input value 0 min 0 (color #999, spin buttons removed) +
      chevron-down (right 12px bottom 0).
    - `div.form-submit` (width 140px): submit "Book now".
  - No footer, no extra content sections in the source.
- **JS behaviors (original):** jQuery UI datepicker on From/To
  (`dateFormat: "dd-mm-yy"`, `showOn: "both"`); quantity stepper `Tang()`
  (+1 when value ≥ 0) and `Giam()` (−1 when value ≥ 1) — min 0, no max;
  form has `method="POST"` with no action (client-side demo). Recreated in
  React: two native `<input type="date">` fields, a stepper with plus/minus
  buttons honoring the 0 minimum, and a submit that validates and shows a
  booking summary.
- **Visual design (live render + screenshot `colorlib-reg-form-11.jpg`,
  1200×972):** immersive travel hero — full-viewport background photo (above
  water: bright sky, clouds, grassy rocky headland; below water: submerged
  statues on the seabed in clear teal-blue water) with `background-size:
cover`, centered. Top-left wordmark in bold white uppercase sans
  (Poppins); top-right a 2×2 grid menu icon. Centered across the middle: a
  large dark semi-transparent container holding the booking interface — four
  white input fields in a row with small white labels above (Destination /
  From / To / Quantity) and a bright yellow "Book now" button at the right
  end. No navbar links, no footer — a one-section form-demo page.
- **Design tokens (from `css/style.css`, verified 2026-08-09):**
  - **Font:** Poppins (Google Fonts, weights 300–900; body 14px,
    line-height 1.8, weight 600; labels 12px weight 500; inputs 16px
    weight 600).
  - **Brand colors:** `#f8ba0f` (yellow/gold — "Book now" submit button
    bg; hover `#ce9906`); `rgba(11, 13, 24, 0.6)` (dark translucent
    booking container bg over the hero photo); `#fff` (body text/headings,
    labels, submit text, input bg); `#222` (input text); `#999` (input
    placeholder, quantity value, calendar/stepper icons).
  - **Radii:** 10px (booking container), 5px (inputs), 0 rectangular
    submit button.
  - **Spacing:** container margin 265px auto (vertically centered in hero);
    form padding 35px 70px 51px 70px; header padding 50px 57px; inputs
    padding 13px 20px; submit padding 15px 20px + margin-top 23px; labels
    margin-bottom 2px; field widths 230 / 155 / 155 / 80 / 140px; stepper
    icons right 12px (plus top 23px, minus bottom 0); datepicker trigger
    right 16px top 40px.
  - **Responsive:** ≤768px — container `width: calc(100% - 30px)`,
    `.form-group` `flex-direction: column`, all fields width 100% +
    margin-bottom 20px; ≤480px — form padding 35px 30px 51px 30px.
  - **Placeholder images (never copy source assets):** hero →
    `https://picsum.photos/seed/voyagely-hero/1461/973` (source photo is
    1461×973).
- **Recreation decisions:** Tailwind re-implementation of the Bootstrap-era
  layout (NO Bootstrap dependency); page is a bare single-section form page —
  repo-standard Navbar/Footer must NOT be added (only the credit band);
  hero background = seeded picsum placeholder (`voyagely-hero`) cover/center
  no-repeat; wordmark recreated as styled text ("VOYAGELY"); icons from
  lucide-react (`LayoutGrid`, `Calendar`, `ChevronUp`, `ChevronDown`); date
  inputs are native `<input type="date">` styled with Tailwind (no
  datepicker dependency); the quantity stepper is a readOnly number input
  with plus/minus buttons honoring min 0; labels are real `<label htmlFor>`
  elements (12px weight 500, white, 2px bottom margin); a brand focus ring
  is added on inputs for accessibility (the source has no focus rule —
  documented choice); body in Poppins 300–900 via Google Fonts `<link>` in
  the root layout; page title "Voyagely — Travel Booking Template"; brand
  "Booking" → "Voyagely" everywhere. The "Book now" button validates the
  form (destination + both dates required, To ≥ From) and reveals a summary
  line ("Voyage to … from … to … for N guests") — the original demo is
  static, so this minimal interactive behavior is a documented recreation
  choice, kept in a pure exported function for 100%-coverage tests. Source
  copy kept verbatim: "Destination", "From", "To", "Quantity", "Pick a
  date", "EG. HAWAII", "Book now".

Voyagely lives in `apps/voyagely` (package `@free-nextjs-templates/voyagely`)
and uses shared components from `packages/ui` (Button, cn) plus
`lucide-react` icons.

## Requirements

### Requirement: Full-screen hero with photo background

The system SHALL render a full-viewport hero whose background is a cover
photograph (tropical coast / underwater travel scene — recreate with a
seeded placeholder photo), with the header and booking container overlaid
on it.

#### Scenario: Hero layout

- **GIVEN** the Voyagely page is rendered
- **WHEN** the hero section is displayed
- **THEN** the page SHALL have a full-viewport background photo
  (`background-size: cover`, centered, no repeat)
- **AND** the booking container SHALL be horizontally centered over the
  photo with vertical margin 265px on desktop

### Requirement: Header with wordmark and menu icon

The system SHALL render a top header row with the travel wordmark on the
left and a 2×2 grid menu icon on the right, in white.

#### Scenario: Header content

- **GIVEN** the Voyagely page is rendered
- **WHEN** the header is displayed
- **THEN** the header SHALL be a flex row (`space-between`,
  `align-items: center`) with padding 50px 57px
- **AND** the left side SHALL show the wordmark "VOYAGELY" in bold white
  uppercase sans-serif (recreating the source image wordmark with text — no
  copied asset)
- **AND** the right side SHALL show a 2×2 grid menu icon (lucide
  `LayoutGrid`), white, with an `aria-label` (e.g. "Menu")

### Requirement: Booking container

The system SHALL render a dark translucent rounded container (960px desktop,
`rgba(11,13,24,0.6)`, radius 10px) holding the booking form.

#### Scenario: Container styling

- **GIVEN** the Voyagely page is rendered
- **WHEN** the booking container is displayed
- **THEN** the container SHALL have background `rgba(11,13,24,0.6)`,
  border-radius 10px, width 960px on desktop, and form padding
  35px 70px 51px 70px
- **AND** on viewports ≤768px the container SHALL be
  `width: calc(100% - 30px)` and the form fields SHALL stack vertically

### Requirement: Destination field

The system SHALL render a destination text input in the booking form.

#### Scenario: Destination input

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** a "Destination" input SHALL be present with the placeholder
  "EG. HAWAII"
- **AND** the input SHALL be required for submission
- **AND** inputs SHALL be white with radius 5px, padding 13px 20px, 16px
  weight-600 `#222` text, and `#999` placeholder

### Requirement: From / To date pickers

The system SHALL render From and To date fields in the booking form, each
with a calendar icon trigger.

#### Scenario: Date fields

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** two date inputs SHALL be present, labeled "From" and "To", each
  with the placeholder "Pick a date"
- **AND** each field SHALL show a calendar icon on its right side (lucide
  `Calendar`), positioned absolutely (right 16px, top 40px, color #999)
- **AND** the To date SHALL not be selectable before the From date
  (validation)

### Requirement: Quantity stepper

The system SHALL render a Quantity stepper with plus/minus chevron buttons
and a numeric value, minimum 0.

#### Scenario: Stepper controls

- **GIVEN** the booking form is displayed
- **WHEN** the form is rendered
- **THEN** a "Quantity" field SHALL be present with an initial value of 0
  (rendered in `#999`)
- **AND** a chevron-up button SHALL sit above the value and a chevron-down
  button below it (lucide `ChevronUp` / `ChevronDown`, color #999,
  `aria-label`s "Increase quantity" / "Decrease quantity")

#### Scenario: Stepper limits

- **GIVEN** the quantity stepper is displayed
- **WHEN** the user presses the chevron-down button while the value is 0
- **THEN** the value SHALL NOT go below 0
- **AND** pressing chevron-up SHALL increment the value by one

### Requirement: Book now submit button

The system SHALL render the yellow "Book now" submit button (`#f8ba0f`,
white text, `#ce9906` hover) that validates the form and shows a summary.

#### Scenario: Submit with valid input

- **GIVEN** a destination is entered and From/To dates are chosen
- **WHEN** the user clicks "Book now"
- **THEN** the form SHALL show a summary line with the destination, dates,
  and quantity (e.g. "Voyage to EG. HAWAII from [from] to [to] for N
  guests")

#### Scenario: Submit with missing fields

- **GIVEN** the booking form is displayed
- **WHEN** the user clicks "Book now" without a destination or dates
- **THEN** the form SHALL show validation messages for the missing required
  fields
- **AND** no summary SHALL be shown

### Requirement: Responsive behavior

The system SHALL stack the booking form fields vertically on mobile and
reduce the container/form padding.

#### Scenario: Mobile layout (≤768px)

- **GIVEN** the Voyagely page is rendered on a viewport ≤768px
- **WHEN** the page is displayed
- **THEN** the booking container SHALL be `calc(100% - 30px)` wide
- **AND** the form fields SHALL stack in a column, each 100% wide with
  margin-bottom 20px
- **AND** on viewports ≤480px the form padding SHALL be
  35px 30px 51px 30px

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
`apps/voyagely/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/voyagely/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (this repo vs. the React twin)

1. Vite `document.title` effect in `App.tsx` → `metadata` export of
   `src/app/layout.tsx` (title "Voyagely — Travel Booking Template",
   description adapted with "Next.js") — static export has no runtime
   `document.title` effect.
2. `index.html` Google Fonts `<link>`
   (`family=Poppins:wght@300;400;500;600;700;800;900`) → root layout
   `<head>` (React 19 hoists the tags into the head; `next/font` avoided
   because its bundler-only loader does not run under vitest).
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
   the class-based `@custom-variant dark` + the `@theme` tokens ported 1:1:
   brand `#f8ba0f`, brand-hover `#ce9906`, panel `rgba(11,13,24,0.6)`, ink
   `#222`, muted `#999`, Poppins `--font-sans`).
4. `App.tsx` body → `src/app/page.tsx` (server component, same DOM tree —
   `main > section#hero` with the inline seeded-photo background > the
   `header` wordmark + `LayoutGrid` icon > the `VoyageForm` container + the
   credit band as `footer`); `main.tsx` is dropped (the root layout
   replaces it). The `LayoutGrid` icon is safe in a server component (static
   SVG); all interactive state stays in the client component.
5. `VoyageForm.tsx` byte-identical to the twin except
   `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button`, `cn`)
   with the `'use client'` directive prepended to exactly **1 file**.
6. `page` and `layout` stay server components.
7. `src/lib/booking.ts` byte-identical to the twin (`validateBooking` +
   `formatSummary`).
8. `src/test/setup.ts` is the jest-dom vitest import; the app-level
   `vitest.config.ts` forces the automatic JSX runtime (the tsconfig keeps
   `jsx: "preserve"` for Next).
9. Test split: the twin's `App.test.tsx` `document.title` assertion moves to
   `layout.test.tsx` (metadata + Poppins stylesheet + `lang`); the
   hero-photo, header, no-navbar/single-section and footer-credit assertions
   move to `page.test.tsx`. The `VoyageForm.test.tsx` and `booking.test.ts`
   files port 1:1 (no assertion deltas).
10. Workspace plumbing: `apps/voyagely/package.json`
    (`@free-nextjs-templates/voyagely`) registered via `npm install`
    (adding the `lucide-react` app dependency; `package-lock.json`
    committed); `next-env.d.ts` committed per repo convention.

## Verification checklist

- [x] `npx openspec validate --specs` passes for
      `openspec/specs/template-voyagely`
- [ ] TDD: tests written before components, one `describe` per component,
      scenario `it` blocks mirroring the spec scenarios (left open — tests
      are ported alongside the implementation, not red-first)
- [x] `bash scripts/verify-app.sh voyagely` passes (typecheck + lint + 100%
      coverage tests + static-export build)
- [x] Fidelity (1:1 with source): full-viewport `section#hero` with the
      cover/center/no-repeat seeded photo (`voyagely-hero/1461/973`) →
      header (wordmark "VOYAGELY" bold white uppercase + lucide
      `LayoutGrid` menu icon, space-between, padding 50px 57px) → centered
      dark translucent container (960px, `rgba(11,13,24,0.6)`, radius 10px,
      `mt-[265px]`, form padding 35px 70px 51px 70px) with Destination
      (230px) · From (155px) · To (155px) · Quantity (80px) · "Book now"
      (140px) row; NO navbar, NO extra sections; Component Dock credit band
- [x] Brand colors in `@theme`, used via Tailwind classes: `#f8ba0f`
      (submit bg, hover `#ce9906`), `rgba(11,13,24,0.6)` (container),
      `#222` (input text), `#999` (placeholder/quantity/icons)
- [x] Poppins (300–900) via Google Fonts `<link>` in the root layout
      (`family=Poppins:wght@300;400;500;600;700;800;900`), title "Voyagely
      — Travel Booking Template"
- [x] Hero photo = seeded picsum (`voyagely-hero`); wordmark = styled text;
      icons from lucide-react (`LayoutGrid`, `Calendar`, `ChevronUp`,
      `ChevronDown`) — no copied assets
- [x] Inputs: white, radius 5px, padding 13px 20px, 16px weight-600 `#222`
      text, `#999` placeholder, brand focus ring (documented accessibility
      addition — the source has no focus rule)
- [x] Labels: real `<label htmlFor>` above each control, 12px weight 500,
      white, 2px bottom margin
- [x] Date inputs are native `<input type="date">`; To ≥ From validation;
      calendar icons absolute right 16px top 40px `#999`
- [x] Stepper: readOnly number input at 0 (muted, spin buttons stripped),
      chevron-up top / chevron-down bottom (`aria-label`s), min 0 clamp;
      submit shows the summary line / validation messages
- [x] Source copy kept verbatim: "Destination", "From", "To", "Quantity",
      "Pick a date", "EG. HAWAII", "Book now"
- [x] Mobile (≤768px): container `calc(100% - 30px)`, fields stack 1-col
      full width with 20px gaps; ≤480px form padding 30px sides
- [x] Grid rhythm: field widths 230 / 155 / 155 / 80 / 140px; container
      margin 265px auto; radii 10px container / 5px inputs / 0 submit
- [x] App imports Button/cn from `packages/ui` (knip gate)
- [x] TEMPLATES.md `[~]` → `[x]` + README status counts done by implementer
      at ship time (the "Colorlib Regform 11" row, Booking Forms line 327)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
