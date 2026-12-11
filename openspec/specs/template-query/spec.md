# Template: Query (404 Error Page — Search Bar Design)

Recreation of ColorLib "Colorlib Error 404 5" (https://colorlib.com/wp/template/colorlib-error-404-5/).

## Purpose

Query is a single-page 404 error page template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Colorlib
Error 404 V5" error page design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

The original design is a clean error page with a giant light-gray "404"
display, an uppercase "Oops, The Page you are looking for can't be found!"
heading, a search form with a blue "Search" button, and a blue "Go Back" link
with a left arrow. Query follows the same structure and adds the repo's
standard dark-mode toggle and accessible patterns.

Query lives in `apps/query` and uses shared components from `packages/ui`
(Button, cn).

## Design reference (replication findings)

- **Source:** ColorLib "Colorlib Error 404 V5" — free error page
  (source: https://colorlib.com/wp/template/colorlib-error-404-5/)
- **Source slug:** `colorlib-error-404-5`
- **Live reference:** React recreation ported section-for-section from
  `/root/free-react-templates/apps/query` (primary reference), plus the
  preview screenshot in TEMPLATES.md.
- **Structure (1:1, section order):**
  1. Navbar — site name "Query", "Home" link, dark-mode toggle button.
  2. Error section (min-height 70vh, centered, max-width 520px):
     - Fixed-height block (150px × 200px; shifted 40px right ≤480px)
       containing:
       - `<h1>` "404" — Poppins weight 700, 238px (170px ≤767px,
         120px ≤480px), uppercase, letter-spacing 7px, light gray
         **#e3e3e3** (`--color-mist`), absolutely centered in the block
         (dark: gray-700).
     - `<h2>` "Oops, The Page you are looking for can't be found!" — 28px
       (24px ≤767px, 18px ≤480px), weight 400, uppercase, near-black
       **#222** (`--color-ink`).
     - Search form (`role="search"`, submits GET to
       `https://www.google.com/search`): full-width text input (height 40px,
       border 2px `ink/20`, placeholder "Search...", `name="q"`, focus border
       **#57a3f8**) with a right-anchored "Search" button (width 120px,
       height 40px, background **#57a3f8**, white bold text).
     - `<a href="/">Go Back</a>` with a left-pointing arrow (lucide
       `ArrowLeft`) — **#57a3f8**, weight 700, border-radius 15px.
  3. Footer — site name, tagline, social icon row, Component Dock credit.
- **Design tokens extracted from the original stylesheet:**
  - Brand color: **#57a3f8** (blue — search button, Go Back link, input
    focus border) → `--color-brand`.
  - Display: **#e3e3e3** (light gray 404) → `--color-mist`; text **#222** →
    `--color-ink`.
  - Font: **"Poppins"** (weights 400/700) via Google Fonts, linked in
    `src/app/layout.tsx` (React 19 / Next hoists `<link>` into `<head>`).
  - Page background: white (light); dark-mode support in the repo theme.
  - Responsive: ≤767px "404" 170px, heading 24px; ≤480px "404" 120px,
    heading 18px, display block shifted right.
- **Recreation decisions:** repo-standard Navbar (site name, Home link,
  dark-mode toggle) + Footer chrome; centered error section with the giant
  gray "404", uppercase heading, accessible search form (label + submit to
  Google Search), and a "Go Back" link styled with the original blue arrow.
  The original has no social icons in the error section; the repo-standard
  Footer keeps its social icon row. Document title is set via the App
  Router `metadata` export in `src/app/layout.tsx`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Query", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Query page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Query" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with search form

The system SHALL render a centered error section with a large "404" display,
an "Oops" heading, a search form, and a "Go Back" link to the page root.

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "404"
- **AND** it SHALL show the heading "Oops, The Page you are looking for can't be found!"
- **AND** it SHALL show a search form with a text input and a "Search" button
- **AND** it SHALL show a "Go Back" link pointing to the page root

#### Scenario: Search form behaviour

- **GIVEN** the search form is displayed
- **WHEN** the user types a query and submits the form
- **THEN** the form SHALL submit to a search engine with the typed query

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Query" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark and
a document title.

#### Scenario: Full page render

- **GIVEN** the Query app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Query — Error Page Template"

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
`apps/query/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/query/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Query" and a "Home" link pointing to the page root
- [x] Error section with search form — it SHALL contain a level-1 heading "404"
- [x] Footer — it SHALL show the site name "Query" and a tagline
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
