# Template: Slice (404 Error Page — Tight-Cut 404 Digits)

Recreation of ColorLib "Colorlib Error 404 3" (https://colorlib.com/wp/template/colorlib-error-404-3/).

## Purpose

Slice is a single-page 404 error page template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Colorlib
Error 404 V3" error page design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

The original design is a monochrome, centered error page: a small tracked-out
"Oops! Page not found" overline above a giant tightly-tracked "404" whose
digits are cut apart by white text-shadows, and an uppercase apologetic
message below. Slice follows the same structure and adds the repo's standard
dark-mode toggle, Navbar/Footer chrome, and accessible patterns.

Slice lives in `apps/slice` and uses shared components from `packages/ui`
(Button, cn).

## Design reference (replication findings)

- **Source:** ColorLib "Colorlib Error 404 V3" — free error page
  (source: https://colorlib.com/wp/template/colorlib-error-404-3/)
- **Source slug:** `colorlib-error-404-3`
- **Live reference:** React recreation ported section-for-section from
  `/root/free-react-templates/apps/slice` (primary reference), plus the
  preview screenshot in TEMPLATES.md.
- **Structure (1:1, section order):**
  1. Navbar — site name "Slice", "Home" link, dark-mode toggle button.
  2. Error section (min-height 70vh, centered):
     - Fixed-height block (240px; 200px ≤767px; 162px ≤480px) containing:
       - `<h3>` overline "Oops! Page not found" — small, bold, uppercase,
         letter-spacing 3px, `#262626`.
       - `<h1>` "404" — Montserrat 900, 252px (200px ≤767px, 162px ≤480px),
         uppercase, tracking -40px, color `#262626`, with a cut effect:
         `text-shadow: -8px 0 0 #fff` (dark: `#030712`). Rendered as three
         digit spans (4 / 0 / 4).
     - `<h2>` message "we are sorry, but the page you requested was not
       found" — uppercase, normal weight, black (dark: gray-200), max-width
       medium, smaller at ≤480px.
  3. Footer — site name "Slice", tagline "Cut short? Find your way back
     home.", social links (GitHub, X, LinkedIn), Component Dock credit.
- **Design tokens:**
  - Colors: digits `#262626`, cut shadow white `#fff` (dark `#030712`),
    message black (dark `gray-200`). Monochrome design — the repo default
    indigo primary scale provides UI accents (nav/footer hover, social icons).
  - Fonts: **Montserrat 900** (`--font-display`, the 404 digits) and
    **Cabin 400/700** (`--font-sans`) via Google Fonts, linked in
    `src/app/layout.tsx` (`family=Cabin:wght@400;700&family=Montserrat:wght@900`).
- **Recreation decisions:** the repo-standard Navbar and Footer chrome wrap
  the error section; the document title moves from `document.title` (React)
  to the App Router `metadata` export; class-based dark mode (`dark` class on
  `<html>`) toggled by the Navbar button; no assets copied.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Slice", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Slice page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Slice" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the `.dark` class SHALL be removed from the document root when the navbar unmounts

### Requirement: Error section with cut 404 display

The system SHALL render a centered error section with a fixed-height display
block containing an uppercase "Oops! Page not found" overline and a giant
tightly-tracked "404" heading whose digits are visually cut apart by a
white (dark: near-black) text-shadow, followed by an uppercase apologetic
message as a level-2 heading.

#### Scenario: Overline

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show an "Oops! Page not found" overline as a level-3 heading with uppercase and 3px tracking

#### Scenario: Cut 404 digits

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show a level-1 heading whose text matches "404"
- **AND** it SHALL render the digits as three separate spans ("4", "0", "4")
- **AND** it SHALL apply the tight negative tracking and the cut text-shadow treatment

#### Scenario: Apologetic message

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show a level-2 heading matching "we are sorry, but the page you requested was not found" in uppercase

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Slice" and the tagline "Cut short? Find your way back home."
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Slice app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Slice — Error Page Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/slice/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/slice/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Slice" and a "Home" link pointing to the page root
- [x] Error section with cut 404 display — the overline, three-digit heading and apologetic message as specified
- [x] Footer — it SHALL show the site name "Slice" and the tagline
- [x] Page composition — banner/main/contentinfo landmarks; metadata title "Slice — Error Page Template"
- [x] Static export — `next build` produces `apps/slice/out/index.html` linking the Cabin + Montserrat Google Fonts stylesheet
