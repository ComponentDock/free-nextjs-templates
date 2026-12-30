# Template: Innkeep (Booking Forms / Room Booking Form)

## Purpose

Innkeep is a single-page hotel room-booking form template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Colorlib Regform 25" website template
(source: https://colorlib.com/wp/template/colorlib-regform-25/, slug
`colorlib-regform-25`), built under a DIFFERENT name (Innkeep — an
inn/hotel reservation keeper, re-branded) per the monorepo naming mandate
(never reuse the ColorLib source name), with the monorepo stack: Next.js
App Router with static export, React 19, Tailwind CSS 4 + TypeScript.

The original is a minimalist room-reservation widget: a full-viewport
photograph (a hiker in a straw hat overlooking a red-rock canyon) as the page
background, and a white 511px form card vertically centered on the left
(11.07% from the left edge, wrapped in a 7px subtle-texture frame with a soft
drop shadow) holding the heading "FIND A ROOM", a two-column grid of fields —
Name ("Your Name") / Phone ("Phone"), Check-in / Check-out (date pickers with
calendar icons, format `dd M yyyy`), Adults / Children (1–6 dropdowns with
chevron-down icons) — a custom checkbox with a placeholder consent line, and a
blue uppercase "BOOK ROOM" button whose label does a slide-swap on hover.
Innkeep recreates that structure 1:1 with matching layout, colors, typography,
and content types (no source assets copied).

Source: https://colorlib.com/wp/template/colorlib-regform-25/ (free
room-booking form template)
React twin (PRIMARY reference): `/root/free-react-templates/apps/innkeep`

> NOTE (inherited from the React prep): the official preview
> `https://preview.colorlib.com/theme/colorlib-regform-25/` returns HTTP 404
> ("Not Found" — classic-era template, not in the Astro-era
> `preview.colorlib.com/assets/js/products.js` product map), but the working
> live demo is `https://colorlib.com/etc/regform/colorlib-regform-25/` — HTTP
> 200, page title "RegistrationForm_v9 by Colorlib", 3.6 KB HTML +
> `css/style.css` (5.5 KB) + `fonts/linearicons/style.css` (calendar icon) +
> `fonts/material-design-iconic-font/css/material-design-iconic-font.min.css`
> (chevron-down icon) + `vendor/date-picker/css/datepicker.min.css` (Air
> Datepicker). Confirmed via the source template page's demo link
> (`href="https://colorlib.com/etc/regform/colorlib-regform-25/"`).

## Design reference (replication findings)

- **Original:** ColorLib "Colorlib Regform 25" — "An easy-to-use free
  Bootstrap book a room form with a minimalist and versatile design that
  easily adapts to your branding" (ColorLib meta description). Category in
  TEMPLATES.md: **Booking Forms (22)** (Next TEMPLATES.md line 328). The
  recreation brands itself **Innkeep** but keeps the same section structure and
  copy kinds.
- **Live preview DOM analyzed (verified 2026-08-09, by the React prep):** see
  the inherited note above; the screenshot `colorlib-reg-form-25.jpg`
  (1200×972, browser-verified 2026-08-09) matches the live render 1:1.
- **Visual design (live render + screenshot) — match 1:1:** adventure-travel
  backdrop — a person (light-blue tee, wide-brim beige straw hat) seen from
  behind, looking out over a dramatic red-rock canyon with a river below
  (`background-size: cover`, anchored right-center on desktop, centered
  ≤1199px). Overlaid on the left: a clean white form card with a soft shadow
  (`0 0 10px rgba(0,0,0,0.2)`) and a faint textured 7px frame. Heading "FIND
  A ROOM" in bright medium blue (`#3e91f7`), uppercase, wide letter-spacing.
  All inputs are flat white with thin `#e6e6e6` borders; labels are dark
  `#4c4c4c` with an asterisk for required fields; the solid blue `#3e91f7`
  "BOOK ROOM" button matches the heading. No navbar, no footer — a one-section
  form-demo page.
- **Section order (1:1, verified from live DOM):**
  1. **Wrapper** (`div.wrapper`, min-height 100vh, background
     `url(images/bg-registration-form-9.jpg) no-repeat right center`,
     background-size cover — the canyon photo IS the page background, not a
     section div).
  2. **Inner frame** (`div.inner` — position absolute, top 50%,
     left 11.07%, translateY(-50%), width 511px, padding 7px, background
     `url(images/bg-inner.png) repeat` (66×66 subtle light texture tile),
     box-shadow `0 0 10px 0 rgba(0,0,0,0.2)`). The 7px padding + texture
     tile creates a thin decorative frame around the white form.
  3. **Form** (`<form action="">`, width 100%, padding 57px 46px 55px,
     background #fff):
     - `h3` "FIND A ROOM" (uppercase, 35px, Poppins-Medium, `#3e91f7`,
       letter-spacing 3px, margin-bottom 22px).
     - `div.form-row` (flex, margin-bottom 25px) — two `div.form-wrapper`
       (width 50%, first-child margin-right 25px):
       - Name: `<label>` "Name *" + `input.form-control[type=text]`
         placeholder "Your Name".
       - Phone: `<label>` "Phone *" + input placeholder "Phone".
     - `div.form-row` — Check-in / Check-out:
       - `<label>` "Check-in *" + `span.lnr.lnr-calendar-full` (Linearicons
         calendar, absolute left 16px top 43px, 15px, `#666`) +
         `input.form-control.datepicker-here` (`data-language='en'`,
         `data-date-format="dd M yyyy"`, id dp1, padding-left 39px).
       - Check-out: same, id dp2.
     - `div.form-row.last` (margin-bottom 22px) — Adults / Children:
       - `<label>` "Adults *" + `select.form-control` (options 1–6) +
         `i.zmdi.zmdi-chevron-down` (absolute right 16px top 42px, 15px,
         `#666`).
       - `<label>` "Chidren *" (sic — source typo; use "Children" in the
         recreation) + select 1–6 + chevron-down.
     - `div.checkbox` (padding-left 22px) — custom checkbox (native input
       opacity 0 + `.checkmark` 12×13px, radius 2px, bg `#ebebeb`, border
       `#ccc`, check glyph `#333` shown via `:checked ~ .checkmark:after`)
       with the placeholder consent line "No one rejects, dislikes, or
       avoids pleasure itself." (source copy — paraphrased in the
       recreation to an equivalent consent-style line).
     - `<button data-text="Book Room">` — 173×42px, margin-top 30px, bg
       `#3e91f7`, white uppercase text (Muli-SemiBold 15px,
       letter-spacing 3px), hover `#0072fd` with the label slide-swap
       animation (pure CSS `button:after` `content: attr(data-text)` in the
       source).
  4. No footer, no navbar, no extra content sections in the source.
- **JS behaviors (original, `js/main.js` + vendor):** Air Datepicker
  initialised on `#dp1` / `#dp2` with `dateFormat: "dd M yyyy"`, English
  locale; selects for Adults/Children; custom checkbox; the button's hover
  swap is pure CSS. Recreated: two native `<input type="date">` fields (repo
  convention) with a calendar icon, two `<select>` dropdowns, a custom
  checkbox, and a submit that validates and shows a booking summary; the
  button hover label-swap as a CSS-only transition (two stacked labels).
- **Design tokens (from `css/style.css`, verified 2026-08-09):**
  - **Fonts:** Poppins (body 13px Regular; heading Medium) and Muli (inputs
    Regular 13px; labels/button SemiBold) via Google Fonts `<link>`:
    `family=Poppins:wght@400;500&family=Muli:wght@400;600`.
  - **Brand colors:** `#3e91f7` (brand blue — "FIND A ROOM" heading +
    "BOOK ROOM" button bg; hover `#0072fd`); `#fff` (form card bg, button
    text); `#4c4c4c` (field labels); `#666` (input text, calendar/chevron
    icons); `#e6e6e6` (input border); `#ebebeb` + `#ccc` (checkbox checkmark
    bg / border; check glyph `#333`); `rgba(0,0,0,0.2)` (card drop shadow).
  - **Radii:** 0 (rectangular inputs, button); 2px (checkbox checkmark).
  - **Spacing:** card width 511px; left 11.07%; form padding 57px 46px 55px;
    heading margin-bottom 22px; form-row margin-bottom 25px (last 22px);
    label margin-bottom 8px; inputs height 42px, padding 0 14px (date inputs
    padding-left 39px); button 173×42px, margin-top 30px; checkbox padding-left
    22px; icons 15px (calendar left 16px top 43px; chevron right 16px
    top 42px).
  - **Responsive:** ≤1199px — background-position center center; ≤991px —
    card width 60%; ≤767px — card width 100%, static position (no vertical
    centering, no shadow, padding 0), wrapper background none, form padding
    30px 20px, `.form-row` block (fields stack 100% wide, margin-bottom 25px,
    first-child margin-right 0).
  - **Placeholder images (never copy source assets):** page background →
    `https://picsum.photos/seed/innkeep-badlands/1920/1288` (the React prep
    screened the seed 2026-08-11: `innkeep-badlands` renders a person seen
    from behind overlooking a vast mountain/lake landscape, the closest
    available match to the source hiker-overlooking-the-canyon composition).
    The 66×66 `bg-inner.png` frame texture → approximated with a plain
    light-gray 7px frame (`bg-neutral-100` padding) — never copied.
- **Recreation decisions:** Tailwind re-implementation of the Bootstrap-era
  layout (NO Bootstrap dependency); page is a bare single-section form page —
  repo-standard Navbar must NOT be added (only the credit band); background =
  seeded picsum placeholder (`innkeep-badlands`) cover/no-repeat right-center;
  icons from lucide-react (`Calendar`, `ChevronDown`, `Check`); date inputs
  are native `<input type="date">` styled with Tailwind (no datepicker
  dependency) with the source `dd M yyyy` summary format kept in the pure
  helper; labels are real `<label htmlFor>` elements (17px SemiBold `#4c4c4c`,
  8px bottom margin); a brand focus ring is added on inputs for accessibility
  (the source has no focus rule — documented choice); fonts Poppins 400/500 +
  Muli 400/600 via Google Fonts `<link>` in the root layout; page title
  "Innkeep — Room Booking Template"; the "BOOK ROOM" submit validates the
  form (name, phone, both dates required, Check-out ≥ Check-in) and reveals a
  summary line ("Room booked for [name]: [in] to [out], [N] adults, [M]
  children") — the original demo is static, so this minimal interactive
  behavior is a documented recreation choice, kept in pure exported functions
  for 100%-coverage tests. Source copy kept verbatim: "FIND A ROOM", "Your
  Name", "Phone", "Check-in", "Check-out", "Adults", "BOOK ROOM"; the source
  "Chidren" typo fixed to "Children"; the Lorem consent line paraphrased to
  "I agree to the booking terms and conditions."

Innkeep lives in `apps/innkeep` (package `@free-nextjs-templates/innkeep`)
and uses shared components from `packages/ui` (Button, cn) plus
`lucide-react` icons.

## Requirements

### Requirement: Full-viewport photo background

The system SHALL render a full-viewport page whose background is a cover
photograph (adventure/canyon scene — recreate with a seeded placeholder photo),
with the form card overlaid on the left.

#### Scenario: Background layout

- **GIVEN** the Innkeep page is rendered
- **WHEN** the page is displayed
- **THEN** the page SHALL have a full-viewport background photo
  (`background-size: cover`, no repeat, anchored right-center on desktop and
  centered ≤1199px)
- **AND** on viewports ≤767px the background photo SHALL be hidden (source
  sets `background: none` on the wrapper)

### Requirement: Form card frame

The system SHALL render the white form card vertically centered on the left
side of the viewport, wrapped in a thin decorative frame with a soft drop
shadow.

#### Scenario: Card placement and styling

- **GIVEN** the Innkeep page is rendered on a desktop viewport
- **WHEN** the form card is displayed
- **THEN** the card SHALL be 511px wide, positioned at 11.07% from the left
  edge, vertically centered (top 50% + translateY(-50%))
- **AND** the card SHALL have a soft drop shadow `0 0 10px rgba(0,0,0,0.2)`
  and a 7px decorative frame around the white form (approximate the source
  texture tile with a subtle light-gray frame)
- **AND** on viewports ≤991px the card SHALL be 60% wide
- **AND** on viewports ≤767px the card SHALL be 100% wide, static (no
  vertical centering), with no shadow and no frame

### Requirement: FIND A ROOM heading

The system SHALL render the form heading "FIND A ROOM" in the brand blue,
uppercase, with wide letter-spacing.

#### Scenario: Heading style

- **GIVEN** the Innkeep form is displayed
- **WHEN** the heading is rendered
- **THEN** the heading SHALL read "FIND A ROOM" in `#3e91f7`, uppercase,
  35px, weight 500, letter-spacing 3px, margin-bottom 22px

### Requirement: Name and Phone fields

The system SHALL render Name and Phone text inputs in the first row of the
form, each with a required label and placeholder.

#### Scenario: Contact fields

- **GIVEN** the Innkeep form is displayed
- **WHEN** the first form row is rendered
- **THEN** a "Name *" input SHALL be present with the placeholder
  "Your Name" (required for submission)
- **AND** a "Phone *" input SHALL be present with the placeholder "Phone"
  (required for submission)
- **AND** both inputs SHALL be flat white with a 1px `#e6e6e6` border,
  height 42px, padding 0 14px, 13px `#666` text
- **AND** labels SHALL be `#4c4c4c`, 17px, margin-bottom 8px

### Requirement: Check-in / Check-out date pickers

The system SHALL render Check-in and Check-out date fields, each with a
calendar icon on the left.

#### Scenario: Date fields

- **GIVEN** the Innkeep form is displayed
- **WHEN** the second form row is rendered
- **THEN** a "Check-in *" date input SHALL be present with a calendar icon
  on its left (lucide `Calendar`, 15px, `#666`, positioned left 16px top
  43px)
- **AND** a "Check-out *" date input SHALL be present with the same calendar
  icon treatment
- **AND** both SHALL use native `<input type="date">` (repo convention)
  with the format dd MMM yyyy in the summary
- **AND** the Check-out date SHALL not be selectable before the Check-in
  date (validation)

### Requirement: Adults / Children dropdowns

The system SHALL render Adults and Children dropdowns (options 1–6) with a
chevron-down icon on the right.

#### Scenario: Guest dropdowns

- **GIVEN** the Innkeep form is displayed
- **WHEN** the last form row is rendered
- **THEN** an "Adults" select SHALL be present with options 1 through 6 and
  default value 1
- **AND** a "Children" select SHALL be present with options 1 through 6 and
  default value 1 (fix the source "Chidren" typo)
- **AND** each select SHALL show a chevron-down icon (lucide
  `ChevronDown`, 15px, `#666`) on its right (right 16px, top 42px) and
  hide the native appearance

### Requirement: Consent checkbox

The system SHALL render a custom consent checkbox with a placeholder
consent-style line of text.

#### Scenario: Checkbox rendering and toggle

- **GIVEN** the Innkeep form is displayed
- **WHEN** the checkbox is rendered
- **THEN** a custom checkbox SHALL be present next to a consent-style line
  (paraphrase of the source "No one rejects, dislikes, or avoids pleasure
  itself." — same kind of placeholder consent copy)
- **AND** the checkbox SHALL be toggleable and show a check mark when
  checked (12×13px, radius 2px, bg `#ebebeb`, border `#ccc`, check `#333`)

### Requirement: BOOK ROOM submit button

The system SHALL render the blue uppercase "BOOK ROOM" submit button with the
source hover behavior, validating the form and showing a booking summary.

#### Scenario: Button styling and hover

- **GIVEN** the Innkeep form is displayed
- **WHEN** the button is rendered
- **THEN** a "BOOK ROOM" button SHALL be present (173×42px, margin-top
  30px, bg `#3e91f7`, white uppercase 15px text, letter-spacing 3px)
- **AND** on hover the button SHALL darken to `#0072fd` and the label SHALL
  do the source slide-swap (visible label slides down/fades while the same
  text slides in from the left)

#### Scenario: Submit with valid input

- **GIVEN** a name, phone, check-in, and check-out are entered
- **WHEN** the user clicks "BOOK ROOM"
- **THEN** the form SHALL show a summary line with the guest name, dates,
  adults, and children (e.g. "Room booked for [name]: [check-in] to
  [check-out], [N] adults, [M] children")

#### Scenario: Submit with missing fields

- **GIVEN** the Innkeep form is displayed
- **WHEN** the user clicks "BOOK ROOM" with required fields missing
- **THEN** the form SHALL show validation messages for the missing required
  fields
- **AND** no summary SHALL be shown

### Requirement: Responsive behavior

The system SHALL stack the form fields vertically on mobile and remove the
background photo, card shadow, and frame.

#### Scenario: Mobile layout (≤767px)

- **GIVEN** the Innkeep page is rendered on a viewport ≤767px
- **WHEN** the page is displayed
- **THEN** the card SHALL be full-width, static, with no shadow and no frame
- **AND** the background photo SHALL be hidden
- **AND** the form SHALL use padding 30px 20px
- **AND** the form rows SHALL stack vertically with each field 100% wide and
  margin-bottom 25px

### Requirement: Component Dock attribution

The design ships no footer (single-section demo), so the system SHALL render
the Component Dock credit — the marketplace that publishes this template — as
a minimal link to `https://www.componentdock.com/` in the page's last band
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
`apps/innkeep/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit/PR
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/innkeep/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (this repo vs. the React twin)

1. Vite `document.title` effect in `App.tsx` → `metadata` export of
   `src/app/layout.tsx` (title "Innkeep — Room Booking Template",
   description adapted with "Next.js") — static export has no runtime
   `document.title` effect.
2. `index.html` Google Fonts `<link>`
   (`family=Poppins:wght@400;500&family=Muli:wght@400;600`) → root layout
   `<head>` (React 19 hoists the tags into the head; `next/font` avoided
   because its bundler-only loader does not run under vitest).
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
   the class-based `@custom-variant dark` + the `@theme` tokens ported 1:1:
   brand `#3e91f7`, brand-hover `#0072fd`, label `#4c4c4c`, ink `#666`,
   border `#e6e6e6`, check `#ebebeb`, check-edge `#ccc`, check-glyph `#333`,
   Poppins `--font-sans`, Muli `--font-muli`).
4. `App.tsx` body → `src/app/page.tsx` (server component, same DOM tree —
   `main > section#hero` with the inline seeded-photo background > the
   511px card frame div > `BookingForm` > the credit band as `footer`);
   `main.tsx` is dropped (the root layout replaces it). All interactive
   state stays in the client component; the page component has no client-only
   APIs, so it stays a server component.
5. `BookingForm.tsx` byte-identical to the twin except
   `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button`, `cn`)
   with the `'use client'` directive prepended to exactly **1 file**.
6. `page` and `layout` stay server components.
7. `src/lib/booking.ts` byte-identical to the twin (`validateBooking` +
   `toDayLabel` + `formatSummary`).
8. `src/test/setup.ts` is the jest-dom vitest import; the app-level
   `vitest.config.ts` forces the automatic JSX runtime (the tsconfig keeps
   `jsx: "preserve"` for Next).
9. Test split: the twin's `App.test.tsx` `document.title` assertion moves to
   `layout.test.tsx` (metadata + Poppins/Muli stylesheet + `lang`); the
   background-photo, card-frame, in-card form, no-navbar/single-section and
   footer-credit assertions move to `page.test.tsx`. The
   `BookingForm.test.tsx` and `booking.test.ts` files port 1:1 (no
   assertion deltas).
10. Workspace plumbing: `apps/innkeep/package.json`
    (`@free-nextjs-templates/innkeep`) registered via `npm install`
    (adding the `lucide-react` app dependency; `package-lock.json`
    committed); `next-env.d.ts` committed per repo convention.

## Verification checklist

- [x] `npx openspec validate --specs` passes for
      `openspec/specs/template-innkeep`
- [ ] TDD: tests written before components, one `describe` per component,
      scenario `it` blocks mirroring the spec scenarios (left open — tests
      are ported alongside the implementation, not red-first)
- [ ] `bash scripts/verify-app.sh innkeep` passes (typecheck + lint + 100%
      coverage tests + static-export build)
- [x] Fidelity (1:1 with source): full-viewport `section#hero` with the
      cover/no-repeat right-center seeded photo (`innkeep-badlands/1920/1288`,
      hidden ≤767px) → white 511px card frame at left 11.07% vertically
      centered (7px light-gray frame, `0 0 10px rgba(0,0,0,0.2)` shadow,
      60% ≤991px, static full-width ≤767px) → form (padding 57px 46px 55px)
      with "FIND A ROOM" → Name/Phone row → Check-in/Check-out row →
      Adults/Children row → consent checkbox → BOOK ROOM button; NO navbar,
      NO extra sections; Component Dock credit band
- [x] Brand colors in `@theme`, used via Tailwind classes: `#3e91f7`
      (heading + button, hover `#0072fd`), `#fff` card, `#4c4c4c` labels,
      `#666` inputs/icons, `#e6e6e6` input borders, `#ebebeb`/`#ccc`
      checkbox
- [x] Fonts: Poppins (400/500) + Muli (400/600) via Google Fonts `<link>`
      in the root layout, title "Innkeep — Room Booking Template"
- [x] Background photo = seeded picsum (`innkeep-badlands`); icons from
      lucide-react (`Calendar`, `ChevronDown`, `Check`) — no copied assets
- [x] Date inputs are native `<input type="date">`; Check-out ≥ Check-in
      validation
- [x] Adults/Children selects 1–6 with chevron icons; "Children" typo fixed
- [x] Custom consent checkbox with checkmark; BOOK ROOM hover slide-swap
- [x] Submit shows summary / validation messages (pure `validateBooking` +
      `formatSummary` helpers)
- [x] Mobile (≤767px): card full-width static, photo hidden, fields stack
      1-col, form padding 30px 20px
- [x] App imports Button/cn from `packages/ui` (knip gate)
- [ ] TEMPLATES.md `[~]` → `[x]` + README status counts done by implementer
      at ship time (the "Colorlib Regform 25" row, Booking Forms line 328)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
