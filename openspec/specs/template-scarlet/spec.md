# Template: Scarlet (404 Error Page — Photo with Red Overlay)

Recreation of ColorLib "Colorlib Error 404 16" (https://colorlib.com/wp/template/colorlib-error-404-16/).

## Purpose

Scarlet is a single-page 404 error page template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Colorlib
Error 404 V16" error page design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

The original design is a full-viewport error page: a photographic background
dimmed by a translucent red overlay, a giant "404" display, an apologetic
message, two pill-shaped buttons ("Go Home" / "Contact us"), and a row of
social icons. Scarlet follows the same structure and adds the repo's standard
dark-mode toggle and accessible patterns. The photographic background is
recreated with a seeded placeholder image (no assets copied).

Scarlet lives in `apps/scarlet` and uses shared components from `packages/ui`
(Button, ButtonLink, cn).

## Design reference (replication findings)

- **Source:** ColorLib "Colorlib Error 404 V16" — https://colorlib.com/wp/template/colorlib-error-404-16/
- **Source slug:** `colorlib-error-404-16`
- **Live reference page analyzed:** `https://colorlib.com/etc/404/colorlib-error-404-16/`
  — **HTTP 200**, 4,043 B, fetched 2026-12-11. The slug-only path
  `https://preview.colorlib.com/theme/colorlib-error-404-16/` answers 404, so
  the catalog alias above is the live reference.
- **Structure of the reference DOM (section order):** full-viewport
  `#notfound` (height 100vh); `.notfound-bg` full-bleed background photograph
  (`img/bg.jpg`, `background-size: cover`) overlaid with
  `rgba(255, 0, 36, 0.7)` via an `:after` pseudo-element; centered
  `.notfound` block (max-width 910px, text-align center) containing
  `.notfound-404` with a giant `<h1>404</h1>`, `<h2>` "we are sorry, but the
  page you requested was not found", a white pill `.home-btn` "Go Home", a
  transparent pill `.contact-btn` "Contact us", and a `.notfound-social` icon
  row (40×40px circles, hover: white circle with red icon). Responsive: the
  404 shrinks at ≤767px and ≤480px. No `<script>` or `<canvas>`.
- **Design tokens read from the live stylesheet**
  (`https://colorlib.com/etc/404/colorlib-error-404-16/css/style.css?v=16f17c84`,
  6,211 B, fetched 2026-12-11): brand red `#ff0024` (overlay
  `rgba(255, 0, 36, 0.7)`), text `#fff`, typeface `Montserrat` as
  self-hosted woff2 (`montserrat-700`, `montserrat-900`), pill radius `40px`,
  contact/social color `rgba(255, 255, 255, 0.9)`, background image
  `../img/bg.jpg` with `background-size: cover`.
- **Screenshot (visual reference):** https://colorlib.com/wp/wp-content/uploads/sites/2/colorlib-error-404-16.jpg
- **React reference (primary):** `/root/free-react-templates/apps/scarlet` —
  ported section-for-section (layout, copy, colors, responsive behaviour).
  The photographic background is a seeded picsum placeholder
  (`https://picsum.photos/seed/scarlet-404/1600/900`) under a `bg-brand/70`
  overlay (mirroring the reference's `rgba(255, 0, 36, 0.7)`); the two CTAs
  are pill-shaped links ("Go Home" → `/`, "Contact us" →
  `mailto:hello@example.com`); social icons use the repo's inline-SVG set
  (GitHub, X, LinkedIn). Vite specifics converted to App Router conventions
  (`document.title` via the `metadata` export; `index.html` entry replaced by
  `src/app/layout.tsx` + `src/app/page.tsx`; the dark-mode toggle makes the
  Navbar a `'use client'` component). Google Fonts (Montserrat 400/700/900)
  is linked from the root layout's `<head>` (React 19 hoists it there during
  render — verified present in `out/index.html`); `next/font` is avoided
  because its bundler-only loader does not run under vitest.
- **Provenance:** recorded in this spec, `TEMPLATES.md` and the commit text
  only — never in `apps/scarlet/` (see requirement below).

## Design tokens

| Token | Value | Evidence in the reference |
| --- | --- | --- |
| Brand | `#ff0024` | live sheet: overlay `rgba(255, 0, 36, 0.7)`, button/link text |
| Text | `#fff` | live sheet: headline, message, buttons on the overlay |
| Type | `Montserrat` (900 display, 700 headings/buttons) | live sheet `font-family` + self-hosted woff2 |
| Shape | pill buttons `border-radius: 40px`, 40×40px circular social icons | live sheet |
| Background | full-bleed photo `cover` + red overlay | live sheet `background-image: url('../img/bg.jpg')` |

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Scarlet", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Scarlet page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Scarlet" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with photographic background

The system SHALL render a full-width error section with a photographic
background dimmed by the brand-color overlay, a giant "404" heading, an
apologetic message heading, a "Go Home" button linking to the page root, a
"Contact us" button, and social icon links.

#### Scenario: Photographic background with overlay

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show the background photograph with an accessible label
- **AND** the background SHALL carry the brand-color overlay treatment

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "404" and a level-2 heading matching the apologetic message
- **AND** it SHALL show a "Go Home" link pointing to the page root
- **AND** it SHALL show a "Contact us" link

#### Scenario: Social links

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show social icon links (GitHub, X, LinkedIn) with accessible names

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Scarlet" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark and
a document title.

#### Scenario: Full page render

- **GIVEN** the Scarlet app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Scarlet — Error Page Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/scarlet/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/scarlet/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Scarlet" and a "Home" link pointing to the page root
- [x] Error section with photographic background — accessible label + brand-color overlay treatment
- [x] Footer — it SHALL show the site name "Scarlet" and a tagline
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
