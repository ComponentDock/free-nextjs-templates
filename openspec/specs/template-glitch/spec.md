# Template: Glitch (404 Error Page — Neon 3D Display)

Recreation of ColorLib "Colorlib Error 404 6" (https://colorlib.com/wp/template/colorlib-error-404-6/).

## Purpose

Glitch is a single-page 404 error page template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Colorlib
Error 404 V6" error page design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

The original design is a dark, neon error page: a near-black background with a
giant "404" in Montserrat 900 carrying a purple/pink 3D offset text-shadow, a
white "Page not found" label with a purple drop shadow, and an outlined pink
"Homepage" link. Glitch follows the same structure and adds the repo's
standard dark-mode toggle and accessible patterns.

Glitch lives in `apps/glitch` and uses shared components from `packages/ui`
(Button, cn).

## Design reference (replication findings)

- **Source:** ColorLib "Colorlib Error 404 V6" — free error page
  (source: https://colorlib.com/wp/template/colorlib-error-404-6/)
- **Source slug:** `colorlib-error-404-6`
- **Live reference:** React recreation ported section-for-section from
  `/root/free-react-templates/apps/glitch` (primary reference), plus the
  preview screenshot in TEMPLATES.md.
- **Structure (1:1, section order):**
  1. Navbar — site name "Glitch", "Home" link, dark-mode toggle button.
  2. Error section (min-height 70vh, centered, max-width 767px, centered
     text, background **#030005** `--color-abyss`):
     - Fixed-height block (180px) containing:
       - `<h1>` "404" — Montserrat weight 900, 224px (182px ≤480px),
         uppercase, letter-spacing -20px, fill **#030005** (matches the
         background so only the 3D shadow reads), absolutely centered, with
         the neon 3D text-shadow `text-shadow-neon`:
         `-1px -1px 0 #8400ff, 1px 1px 0 #ff005a`.
       - `<h2>` "Page not found" — 42px (24px ≤767px), weight 700, white,
         uppercase, letter-spacing 13px, purple drop shadow
         `text-shadow-label`: `0 2px 0 #8400ff`.
     - `<a href="/">Go to homepage</a>` — 14px, weight 700, uppercase, pink
       **#ff005a** (`--color-glow`) text with a 2px solid transparent-
       background border; hover turns purple **#8400ff** (`--color-flare`).
  3. Footer — site name, tagline, social icon row, Component Dock credit.
- **Design tokens extracted from the original stylesheet:**
  - Brand colors: **#ff005a** (pink) → `--color-glow` and **#8400ff**
    (purple) → `--color-flare` — the neon 3D shadows and link colors.
  - Background / glyph fill: **#030005** (near-black) → `--color-abyss`.
  - Font: **"Montserrat"** (weights 700/900) via Google Fonts, linked in
    `src/app/layout.tsx` (React 19 / Next hoists `<link>` into `<head>`).
  - Page background: dark by default (the original is a dark design); the
    error section keeps the near-black treatment in both modes; the repo
    dark-mode toggle still applies to the chrome.
  - Responsive: ≤767px label 24px; ≤480px "404" 182px.
- **Recreation decisions:** repo-standard Navbar (site name, Home link,
  dark-mode toggle) + Footer chrome; the error section keeps the original
  dark treatment in both modes (near-black background, neon 3D "404", white
  label, outlined pink "Homepage" link styled as "Go to homepage"). The
  original has no social icons in the error section; the repo-standard Footer
  keeps its social icon row. Document title is set via the App Router
  `metadata` export in `src/app/layout.tsx`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Glitch", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Glitch page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Glitch" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with neon 3D 404

The system SHALL render a centered error section on a dark background with a
large "404" display, a "Page not found" label, and a "Go to homepage" link to
the page root.

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "404"
- **AND** it SHALL show the label "Page not found"
- **AND** it SHALL show a "Go to homepage" link pointing to the page root

#### Scenario: Neon display

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** the "404" heading SHALL use the neon 3D text-shadow treatment (brand purple/pink shadows)
- **AND** the error section SHALL use the dark background treatment

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Glitch" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark and
a document title.

#### Scenario: Full page render

- **GIVEN** the Glitch app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Glitch — Error Page Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer. The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/glitch/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/glitch/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Glitch" and a "Home" link pointing to the page root
- [x] Error section with neon 3D 404 — it SHALL contain a level-1 heading "404" and the neon text-shadow treatment
- [x] Footer — it SHALL show the site name "Glitch" and a tagline
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
