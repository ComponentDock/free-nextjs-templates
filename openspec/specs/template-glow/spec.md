# Template: Glow (404 Error Page — Neon Outline Display)

Recreation of ColorLib "Colorlib Error 404 8" (https://colorlib.com/wp/template/colorlib-error-404-8/).

## Purpose

Glow is a single-page 404 error page template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Colorlib
Error 404 V8" error page design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

The original design is a dark (near-black) error page where a giant "404" is
drawn as a light-gray neon outline (the glyph fill matches the background),
with the "0" outlined in amber and lit by an orange glow, a short paragraph
underneath, and a thin outlined "HOME PAGE" button that turns amber on hover.
Glow follows the same structure and adds the repo's standard dark-mode toggle
and accessible patterns.

Glow lives in `apps/glow` and uses shared components from `packages/ui`
(Button, cn).

## Design reference (replication findings)

- **Source:** ColorLib "Colorlib Error 404 V8" — free error page
  (source: https://colorlib.com/wp/template/colorlib-error-404-8/)
- **Source slug:** `colorlib-error-404-8`
- **Live reference:** React recreation ported section-for-section from
  `/root/free-react-templates/apps/glow` (primary reference), plus the
  preview screenshot in TEMPLATES.md.
- **Structure (1:1, section order):**
  1. Navbar — site name "Glow", "Home" link, dark-mode toggle button.
  2. Error section (min-height 70vh, centered, max-width 460px, centered text,
     background **#222** `--color-ink` / `dark:bg-black`):
     - Fixed-height block (158px / line-height 153px; 122px ≤480px)
       containing `<h1>` "404" — Josefin Sans weight 700, 220px (122px
       ≤480px), letter-spacing 10px, fill **#222** (`--color-ink`, matching
       the background so only the outline reads), with a light-gray neon
       outline text-shadow `2px 2px 0 #c9c9c9, -2px -2px 0 #c9c9c9`
       (`--color-mist`). The middle `<span>0</span>` carries the amber
       outline + orange glow text-shadow `2px 2px 0 #ffab00, -2px -2px 0
#ffab00, 0 0 8px #ff8700`.
     - `<p>` "The page you are looking for might have been removed had its
       name changed or is temporarily unavailable." — Josefin Sans 16px,
       color **#c9c9c9** (`--color-mist`), margin-bottom 15px.
     - `<a href="/">` "home page" — uppercase, 14px, weight 700, 2px solid
       **#c9c9c9** border, transparent background, padding 10px 25px; hover
       turns color + border amber **#ffab00** (`--color-brand`).
  3. Footer — site name, tagline, social icon row, Component Dock credit.
- **Design tokens extracted from the original stylesheet:**
  - Background: **#222** (near-black) → `--color-ink`; outline gray
    **#c9c9c9** → `--color-mist`; amber **#ffab00** (the "0" outline +
    hover) → `--color-brand`; orange glow **#ff8700** → `--color-flare`
    (documented for the text-shadow pair; the glow is inline in the
    shadow value).
  - Font: **"Josefin Sans"** (weights 400/700) via Google Fonts, linked in
    `src/app/layout.tsx` (React 19 / Next hoists `<link>` into `<head>`);
    exposed as `--font-sans`.
  - Page background: white chrome (navbar/footer) over the near-black error
    section; dark-mode support via the repo's class-based dark variant.
  - Responsive: ≤480px "404" 122px (container height 122px).
- **Recreation decisions:** repo-standard Navbar (site name, Home link,
  dark-mode toggle) + Footer chrome; centered error section on the original
  dark **#222** background (darker still in dark mode) with the neon-outline
  "404" (glyph fill equals the background so only the outline reads), the
  amber-glowing "0", the description paragraph, and an outlined "HOME PAGE"
  link to the page root that turns amber on hover. The original has no social
  icons in the error section; the repo-standard Footer keeps its social icon
  row. Document title is set via the App Router `metadata` export in
  `src/app/layout.tsx`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Glow", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Glow page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Glow" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with neon-outline display

The system SHALL render a centered error section on a dark background with a
neon-outline "404" display (amber "0"), a description paragraph, and a
"home page" link to the page root.

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading whose text is "404"
- **AND** the heading SHALL contain a span with the text "0" carrying the amber glow styling
- **AND** it SHALL show the description paragraph about the page being removed or unavailable
- **AND** it SHALL show a "home page" link pointing to the page root with an outlined style

#### Scenario: Home link hover treatment

- **GIVEN** the error section is displayed
- **WHEN** the "home page" link is styled
- **THEN** the link SHALL use the amber brand color on hover

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Glow" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark and
a document title.

#### Scenario: Full page render

- **GIVEN** the Glow app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Glow — Error Page Template"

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
`apps/glow/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/glow/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Glow" and a "Home" link pointing to the page root
- [x] Error section with neon-outline display — it SHALL contain a level-1 heading whose text is "404" with an amber-glowing "0" span, the description paragraph, and an outlined "home page" link
- [x] Footer — it SHALL show the site name "Glow" and a tagline
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
