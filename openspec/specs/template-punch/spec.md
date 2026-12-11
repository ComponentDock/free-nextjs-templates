# Template: Punch (404 Error Page — Bold Oops Display)

Recreation of ColorLib "Colorlib Error 404 4" (https://colorlib.com/wp/template/colorlib-error-404-4/).

## Purpose

Punch is a single-page 404 error page template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Colorlib
Error 404 V4" error page design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

The original design is a bold, minimal error page: a giant light-weight
"Oops!" headline in near-black, a white pill label "404 - The Page can't be
found" overlapping its bottom edge, and a solid orange "GO TO HOMEPAGE"
button. Punch follows the same structure and adds the repo's standard
dark-mode toggle and accessible patterns.

Punch lives in `apps/punch` and uses shared components from `packages/ui`
(Button, cn).

## Design reference (replication findings)

- **Source:** ColorLib "Colorlib Error 404 V4" — free error page
  (source: https://colorlib.com/wp/template/colorlib-error-404-4/)
- **Source slug:** `colorlib-error-404-4`
- **Live reference:** React recreation ported section-for-section from
  `/root/free-react-templates/apps/punch` (primary reference), plus the
  preview screenshot in TEMPLATES.md.
- **Structure (1:1, section order):**
  1. Navbar — site name "Punch", "Home" link, dark-mode toggle button.
  2. Error section (min-height 70vh, centered, max-width 520px):
     - Fixed-height block (200px; 148px ≤480px) containing:
       - `<h1>` "Oops!" — Montserrat weight 200 (extralight), 236px
         (148px ≤767px, 86px ≤480px), uppercase, near-black **#211b19**,
         absolutely centered in the block.
       - `<h2>` pill label "404 - The Page can't be found" — 28px
         (16px ≤480px), weight 400, uppercase, near-black text on a **white**
         pill (inline-block, padding 10px 5px), anchored to the bottom of the
         block so it overlaps the giant "Oops!" (dark: pill background
         `#030712`, text white).
     - `<a href="/">Go to homepage</a>` — 18px (14px ≤480px), weight 700,
       uppercase, white text on solid **#ff6300** (orange), padding 13px 23px;
       hover inverts to orange text on **#211b19** (dark hover fill
       `#211b19` kept as `--color-ink`).
  3. Footer — site name, tagline, social icon row, Component Dock credit.
- **Design tokens extracted from the original stylesheet:**
  - Brand color: **#ff6300** (orange — CTA button) → `--color-brand`.
  - Contrast: **#211b19** (near-black — display text, hover fill) →
    `--color-ink`.
  - Font: **"Montserrat"** (weights 200/400/700) via Google Fonts, linked in
    `src/app/layout.tsx` (React 19 / Next hoists `<link>` into `<head>`).
  - Page background: white (light); near-black display text.
  - Responsive: ≤767px "Oops!" 148px; ≤480px block 148px, "Oops!" 86px,
    pill label 16px, button 14px.
- **Recreation decisions:** repo-standard Navbar (site name, Home link,
  dark-mode toggle) + Footer chrome; centered error section with the giant
  "Oops!" display, white pill "404 - The Page can't be found" label, and a
  "Go to homepage" link styled as the original orange CTA. The original has
  no social icons in the error section, so the error section is link-free
  apart from the homepage CTA; the repo-standard Footer keeps its social icon
  row. Document title comes from App Router `metadata` in `layout.tsx` (the
  React app set it with `useEffect`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Punch", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Punch page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Punch" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with bold Oops display

The system SHALL render a centered error section with a large "Oops!" heading,
a "404 - The Page can't be found" label, and a "Go to homepage" link to the
page root.

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "Oops!"
- **AND** it SHALL show the label "404 - The Page can't be found"
- **AND** it SHALL show a "Go to homepage" link pointing to the page root

#### Scenario: CTA styling

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** the "Go to homepage" link SHALL use the brand CTA treatment (brand background `#ff6300`, uppercase text)

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Punch" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark and
a document title.

#### Scenario: Full page render

- **GIVEN** the Punch app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Punch — Error Page Template" (via App Router `metadata`)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (docs/conventions.md rule). The credit is chrome, not source content:
it SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/punch/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/punch/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Punch" and a "Home" link pointing to the page root
- [x] Error section with bold Oops display — it SHALL contain a level-1 heading "Oops!"
- [x] Footer — it SHALL show the site name "Punch" and a tagline
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
