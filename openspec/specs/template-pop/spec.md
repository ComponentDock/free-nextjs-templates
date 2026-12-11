# Template: Pop (404 Error Page — Hot Pink Display)

Recreation of ColorLib "Colorlib Error 404 7" (https://colorlib.com/wp/template/colorlib-error-404-7/).

## Purpose

Pop is a single-page 404 error page template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Colorlib
Error 404 V7" error page design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

The original design is a clean error page with a giant hot-pink "404" display
in a rounded chunky display font, an uppercase "Oops" heading, a search form
with a pink "Search" button, and a teal "Return To Homepage" link with a left
arrow. Pop follows the same structure and adds the repo's standard dark-mode
toggle and accessible patterns.

Pop lives in `apps/pop` and uses shared components from `packages/ui`
(Button, cn).

## Design reference (replication findings)

- **Source:** ColorLib "Colorlib Error 404 V7" — free error page
  (source: https://colorlib.com/wp/template/colorlib-error-404-7/)
- **Source slug:** `colorlib-error-404-7`
- **Live reference:** React recreation ported section-for-section from
  `/root/free-react-templates/apps/pop` (primary reference), plus the
  preview screenshot in TEMPLATES.md.
- **Structure (1:1, section order):**
  1. Navbar — site name "Pop", "Home" link, dark-mode toggle button.
  2. Error section (min-height 70vh, centered, max-width 710px, centered
     text, white background / `dark:bg-gray-950`):
     - Fixed-height block (200px / line-height 200px; 122px ≤767px)
       containing `<h1>` "404" — "Fredoka One" display, 168px (122px
       ≤767px), uppercase, hot pink **#ff508e** (`--color-brand`).
     - `<h2>` "Oops, The Page you are looking for can't be found!" — 22px,
       Raleway weight 400, uppercase, near-black **#222** (`--color-ink`).
     - Search form (role `search`, submits GET to Google Search, max-width
       420px, margin 30px auto 22px, padding-right 123px): full-width text
       input (height 40px, background **#f8fafb** `--color-frost`, 1px
       border rgba(34,34,34,0.2), radius 3px, Raleway 18px, name `q`,
       placeholder "Search...") with a right-anchored submit button
       "Search" (width 120px, height 40px, background **#ff508e**, white
       bold 18px text, radius 3px). Accessible `sr-only` label.
     - `<a href="/">` "Return To Homepage" — teal **#39b1cb**
       (`--color-accent`), radius 15px, Raleway weight 700, with a
       left-pointing lucide-react `ArrowLeft` icon (icons come from
       lucide-react per the replication rules; the original's CSS border
       arrow is replaced by the equivalent icon).
  3. Footer — site name, tagline, social icon row, Component Dock credit.
- **Design tokens extracted from the original stylesheet:**
  - Brand color: **#ff508e** (hot pink — 404 display + Search button) →
    `--color-brand`; accent **#39b1cb** (teal — Return To Homepage link +
    arrow) → `--color-accent`; text **#222** → `--color-ink`; input
    background **#f8fafb** → `--color-frost`.
  - Fonts: **"Fredoka One"** (display, weight 400 only) and **"Raleway"**
    (weights 400/700) via Google Fonts, linked in `src/app/layout.tsx`
    (React 19 / Next hoists `<link>` into `<head>`).
  - Page background: white (light); dark-mode support via the repo's
    class-based dark variant.
  - Responsive: ≤767px "404" 122px (block height 122px).
- **Recreation decisions:** repo-standard Navbar (site name, Home link,
  dark-mode toggle) + Footer chrome; centered error section with the giant
  pink "404", uppercase heading, accessible search form (label + submit to
  Google Search), and a "Return To Homepage" link styled with the original
  teal arrow. The original has no social icons in the error section; the
  repo-standard Footer keeps its social icon row. Document title is set via
  the App Router `metadata` export in `src/app/layout.tsx`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Pop", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Pop page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Pop" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with search form

The system SHALL render a centered error section with a large pink "404"
display, an "Oops" heading, a search form, and a "Return To Homepage" link to
the page root.

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "404" styled with the brand color
- **AND** it SHALL show the heading "Oops, The Page you are looking for can't be found!"
- **AND** it SHALL show a search form with a text input and a "Search" button
- **AND** it SHALL show a "Return To Homepage" link pointing to the page root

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
- **THEN** it SHALL show the site name "Pop" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark and
a document title.

#### Scenario: Full page render

- **GIVEN** the Pop app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Pop — Error Page Template"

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
`apps/pop/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/pop/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Pop" and a "Home" link pointing to the page root
- [x] Error section with search form — it SHALL contain a level-1 heading "404" styled with the brand color, a search form, and a "Return To Homepage" link
- [x] Footer — it SHALL show the site name "Pop" and a tagline
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
