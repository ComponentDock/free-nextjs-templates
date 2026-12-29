# Template: Roomzy (Booking Forms / Room Reservation Form)

## Purpose

Roomzy is a single-page hotel room-reservation form template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Colorlib Booking 10" website template
(source: https://colorlib.com/wp/template/colorlib-booking-10/, slug
`colorlib-booking-10`), built under a DIFFERENT name (**Roomzy** — a room
reservation, re-branded) per the monorepo naming mandate (never reuse the
ColorLib source name), with the monorepo stack: Next.js App Router with
static export, React 19, Tailwind CSS 4 + TypeScript.

Source: https://colorlib.com/wp/template/colorlib-booking-10/ (free booking
form website template)
React twin (PRIMARY reference): `/root/free-react-templates/apps/roomzy`

> NOTE (inherited from the React prep, re-verified for this repo): the
> official preview `https://preview.colorlib.com/theme/colorlib-booking-10/`
> returns HTTP 404 and no `<slug>-colorlib.pages.dev` mirror exists for this
> classic template; per docs/replication.md the **screenshot is the
> reference** (`colorlib-booking-10.jpg`, 1200×972, in TEMPLATES.md),
> supplemented by the React twin which already analyzed the live DOM at
> `https://colorlib.com/etc/bforms/colorlib-booking-10/` (HTTP 200, ~5.7 KB
> HTML — the Booking Forms family's real demo host, confirmed via the
> archived template page). The React twin is the governing implementation
> reference here; this spec records its measured findings.

## Design reference (replication findings)

- **Original:** ColorLib "Colorlib Booking 10" — a free hotel booking /
  reservation form template based on Bootstrap (ColorLib meta: booking form
  template with date pickers, guest counters and room-type selection).
  Category in TEMPLATES.md: **Booking Forms (22)** (single row — line 308).
  The recreation brands itself **Roomzy** but keeps the same section
  structure, field set and copy kinds.
- **Live demo DOM analyzed (React prep, verified 2026-08-09):** body
  computed background is solid white, the form has NO box-shadow, button
  radius 0.
- **Visual design (screenshot `colorlib-booking-10.jpg`, 1200×972):** a
  stark, plain white full-viewport page with a single centered booking form
  (max-width 586px, vertically centered). NO navbar, NO hero copy, NO
  design footer — this is a one-section form demo. The form is a dense grid
  of tall (80px) rectangular fields separated by thin light-gray divider
  lines (fields share borders: `border-bottom: 0` between stacked rows,
  `border-left: 0` between sibling columns; on mobile max-width 767px the
  left border returns as columns stack). All labels are small **red-orange
  italic** captions floating at the top-left inside each field;
  values/placeholders are dark navy `#0e2753` / light gray `#dddee9`. A
  full-width, sharp-cornered red-orange **"Book Now"** button closes the
  form. Screenshot and live render match 1:1.
- **Section order (1:1, verified from live DOM):**
  1. `#booking.section` — full-viewport (height 100vh) white section,
     content vertically centered (`.section-center` = top 50% +
     translateY(-50%)).
  2. `.booking-form` (max-width 586px, centered, width 100%) containing the
     form:
     - Row 1 (two columns): **Check In** (date input, required) | **Check
       Out** (date input, required).
     - Row 2 (two columns): **Adults (18+)** (select: 1/2/3) | **Children
       (0-17)** (select: 0/1/2), each with a custom `➜` arrow glyph
       (U+279C, rotated 90°) at the bottom-right.
     - **Room Type** (select, required, placeholder "Select room type":
       options "Private Room (1 to 2 People)" / "Family Room (1 to 4
       People)").
     - **Email** (email input, placeholder "Enter your email").
     - **Phone** (tel input, placeholder "Enter your phone number").
     - **Book Now** — full-width submit button.
  3. No design footer, no other content sections (single-section demo); the
     recreation adds only the Component Dock credit band (see the
     attribution requirement).
- **Design tokens extracted from the live CSS (`css/style.css` + rendered
  computed styles):**
  - Brand color: **red-orange `#f14634`** — the ONLY brand color. Used for
    the floating field labels (`.form-label`) and the submit button
    background. Hover/active `#d93a2a`.
  - Text: **dark navy `#0e2753`** — control values (font-size 20px, weight
    700). Placeholders `#dddee9`.
  - Borders/dividers: **`#dddee9`** 1px as above.
  - Page background: **solid white `#ffffff`** (computed; no image, no
    gradient — do NOT add a photo background).
  - Form: max-width **586px**, centered, no shadow, no card fill (white on
    white — the "card" look comes only from the field grid).
  - Controls: height **80px**, `padding: 25px 20px 0` (label sits inside
    the top), border-radius **0px** (sharp corners), background white;
    focus background `#f9f9f9`, no focus shadow/ring.
  - Labels: absolute top-left (left 20px, top 10px), **italic**, 14px,
    weight 400, color `#f14634`.
  - Select arrow: 32×32 at bottom-right inside the select, content `➜`
    (U+279C) rotated 90°, color `#dddee9`, pointer-events none.
  - Submit button: full width, height **80px**, background **`#f14634`**,
    white text, weight 700, size 18px, `text-transform: capitalize`,
    border none, radius 0.
  - Font: **Lato** (400/700 + italic 400) via Google Fonts.
  - Stack: Bootstrap 4-era markup in the source; the recreation must NOT
    use Bootstrap — re-implemented with Tailwind (as the React twin does).
- **Recreation decisions (inherited from the React twin):** no copied
  assets; Lato via Google Fonts
  (`family=Lato:ital,wght@0,400;0,700;1,400`) in the root layout `<head>`;
  the `➜` select arrow kept as a rotated glyph (no icon dependency needed);
  brand text renamed "Colorlib Booking 10" → "Roomzy" everywhere (document
  title, success heading context); form validation is native browser
  validation (`checkValidity`/`reportValidity`) exactly as in the twin —
  the valid submit swaps the form for a `role="status"` confirmation with a
  "Book another stay" reset button.

Roomzy lives in `apps/roomzy` and uses shared components from
`packages/ui` (Button, cn).

## Design tokens

| Token       | Value     | Evidence in the reference                                                                                                     |
| ----------- | --------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Brand       | `#f14634` | red-orange field labels + Book Now button — the only brand color (measured from `css/style.css` in the live demo)             |
| Brand hover | `#d93a2a` | the demo's darkened red-orange on button hover                                                                                |
| Ink         | `#0e2753` | dark navy control values (20px bold)                                                                                          |
| Line        | `#dddee9` | field dividers + placeholders                                                                                                 |
| Frost       | `#f9f9f9` | control focus background (the source has NO focus ring)                                                                       |
| Page        | `#ffffff` | solid white full-viewport background (computed; no photo)                                                                     |
| Font        | `Lato`    | 400/700 + italic 400 via Google Fonts `css2?family=Lato:ital,wght@0,400;0,700;1,400&display=swap` (root layout `<head>` link) |

## Requirements

### Requirement: Full-viewport layout

The system SHALL render a single full-viewport white section with the
booking form vertically centered.

#### Scenario: Page layout

- **GIVEN** the Roomzy page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL have a solid white background
- **AND** the booking form SHALL be horizontally centered with a maximum
  width of 586px
- **AND** the form SHALL be vertically centered in the viewport

### Requirement: Date fields

The system SHALL render Check In and Check Out date inputs side by side.

#### Scenario: Check-in/check-out fields

- **GIVEN** the Roomzy page is rendered
- **WHEN** the form is displayed
- **THEN** it SHALL show a "Check In" label with a required date input
- **AND** it SHALL show a "Check Out" label with a required date input
  next to it
- **AND** the sibling field SHALL drop its left border on `sm+` screens
  (shared divider) and keep all borders when the columns stack on mobile

### Requirement: Guest selects

The system SHALL render Adults and Children counter selects side by side
with custom arrow indicators.

#### Scenario: Guest fields

- **GIVEN** the Roomzy page is rendered
- **WHEN** the form is displayed
- **THEN** it SHALL show an "Adults (18+)" select with options 1, 2 and 3
- **AND** it SHALL show a "Children (0-17)" select with options 0, 1 and 2
- **AND** each select SHALL show the rotated `➜` arrow glyph at the
  bottom-right

### Requirement: Room type select

The system SHALL render a required Room Type select with a placeholder and
two room options.

#### Scenario: Room type options

- **GIVEN** the Roomzy page is rendered
- **WHEN** the form is displayed
- **THEN** it SHALL show a "Room Type" select whose placeholder reads
  "Select room type"
- **AND** it SHALL offer "Private Room (1 to 2 People)" and "Family Room
  (1 to 4 People)" options
- **AND** the select SHALL be required (form cannot submit without a
  choice)

### Requirement: Contact fields

The system SHALL render Email and Phone text fields.

#### Scenario: Contact inputs

- **GIVEN** the Roomzy page is rendered
- **WHEN** the form is displayed
- **THEN** it SHALL show an Email input with placeholder "Enter your email"
- **AND** it SHALL show a Phone input with placeholder "Enter your phone
  number"

### Requirement: Book Now submit

The system SHALL render a full-width "Book Now" submit button in the brand
color.

#### Scenario: Submit button

- **GIVEN** the Roomzy page is rendered
- **WHEN** the form is displayed
- **THEN** a full-width button reading "Book Now" SHALL be visible
- **AND** the button SHALL use the brand color `#f14634` with white text

### Requirement: Form validation

The system SHALL validate required fields before submitting.

#### Scenario: Required fields block submit

- **GIVEN** the Roomzy page is rendered
- **WHEN** the user submits the form with empty date fields or no room type
- **THEN** the form SHALL NOT submit and SHALL indicate the missing fields
- **AND** a valid email SHALL be required in the email field

#### Scenario: Valid booking confirmation

- **GIVEN** all required fields hold valid values
- **WHEN** the user clicks "Book Now"
- **THEN** the form SHALL be replaced by a `role="status"` confirmation
  headed "Booking request received!"
- **AND** a "Book another stay" button SHALL reset every field and restore
  the form

### Requirement: Responsive behavior

The system SHALL adapt the two-column field rows on small screens.

#### Scenario: Mobile layout

- **GIVEN** the Roomzy page is rendered on a viewport narrower than 768px
- **WHEN** the form is displayed
- **THEN** the Check In/Check Out and Adults/Children pairs SHALL stack
  vertically
- **AND** each stacked field SHALL keep its divider border on all sides

### Requirement: Page composition

The system SHALL render the form inside a main landmark, and the document
title SHALL be declared through the Next.js `metadata` export (a static
export has no runtime `document.title` effect).

#### Scenario: Full page render

- **GIVEN** the Roomzy app is rendered
- **WHEN** the page loads
- **THEN** the form SHALL live in the main landmark, inside `#booking`
- **AND** the exported title SHALL be "Roomzy — Hotel Booking Template"

#### Scenario: Document metadata

- **GIVEN** the app is built
- **WHEN** the exported HTML is inspected
- **THEN** the title SHALL be "Roomzy — Hotel Booking Template"
- **AND** the description SHALL name Roomzy and Next.js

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
under `apps/roomzy/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/roomzy/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (this repo vs. the React twin)

1. Vite `document.title` effect in `App.tsx` → `metadata` export of
   `src/app/layout.tsx` (title "Roomzy — Hotel Booking Template";
   description from the twin's `index.html` with "React" → "Next.js").
2. `index.html` Google Fonts `<link>` (Lato `ital,wght@0,400;0,700;1,400`)
   → root layout `<head>` (React 19 hoists the tags into the head —
   verified present in `out/index.html`; `next/font` avoided because its
   bundler-only loader does not run under vitest).
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'`
   - 2 `@source` lines for the app root and `packages/ui` + the
     class-based `@custom-variant dark` + `@theme` tokens ported 1:1).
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
8. Test split: the twin's `App.test.tsx` `document.title` assertion moves
   to `layout.test.tsx` (metadata + Lato stylesheet + `lang`); the
   landmark/composition + footer-credit assertions move to
   `page.test.tsx`. The `BookingForm.test.tsx` file ports 1:1 (no
   assertion deltas).
9. `lucide-react` `CheckCircle2` kept for the success state — no source
   assets copied (Google Fonts link, text wordmark, glyph select arrow).
10. Static export (`output: 'export'`) — no server-only APIs, no dynamic
    routes; the form state, native validation and confirmation swap stay
    client-side exactly as in the twin.

## Verification checklist

- [x] `npx openspec validate --specs` passes for
      `openspec/specs/template-roomzy`
- [ ] TDD: tests written before components, one `describe` per component,
      scenario `it` blocks mirroring the spec scenarios (left open — tests
      were ported alongside the implementation, not red-first)
- [x] `bash scripts/verify-app.sh roomzy` passes (typecheck + lint +
      100% coverage tests + static-export build)
- [x] Fidelity: single `#booking` full-viewport white section, form
      max-width 586px vertically centered, field rows 1:1 (Check In/Check
      Out → Adults/Children → Room Type → Email → Phone → Book Now); brand
      tokens from this spec (`#f14634` brand, `#0e2753` ink, `#dddee9`
      line, `#f9f9f9` frost, Lato) in `@theme`; Lato via Google Fonts
      `<link>` in the root layout
- [x] Sharp corners (radius 0) on all controls and the button; 80px tall
      fields; full-width button; no focus ring (source has none)
- [x] Shared-divider behavior: no bottom border between stacked rows, no
      left border between sibling columns (`sm:border-l-0`); borders
      return on mobile stack
- [x] Solid white page background — NO photo/gradient background added
- [x] Select arrow: rotated `➜` glyph bottom-right, color `#dddee9`,
      pointer-events none
- [x] Native validation blocks submit while required fields are empty /
      the email is invalid; valid submit swaps in the `role="status"`
      confirmation with a working "Book another stay" reset
- [x] No copied assets; no Bootstrap dependency (re-implemented in
      Tailwind); icons from lucide-react
- [x] Brand renamed "Colorlib Booking 10" → "Roomzy"; exported title
      "Roomzy — Hotel Booking Template"
- [x] App imports Button/cn from `packages/ui`
- [x] `'use client'` on exactly 1 file (`BookingForm.tsx`); `page` and
      `layout` stay server components
- [x] After merge: `[~]` → `[x]` on TEMPLATES.md row 308 + README status
      counts + `PIPELINE.md`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit text
