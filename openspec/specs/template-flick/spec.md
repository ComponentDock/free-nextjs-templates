# Template: Flick (404 Error Page — Twinkling Spark)

Recreation of ColorLib "Colorlib Error 404 15" (https://colorlib.com/wp/template/colorlib-error-404-15/).

## Purpose

Flick is a single-page 404 error page template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Colorlib
Error 404 V15" error page design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

The original design is a playful, motion-first error page: a twinkling spark
motif, great adaptation to different screen sizes, a home link, and social
icons. Flick follows the same structure and adds the repo's standard
dark-mode toggle and accessible patterns. The spark motif is recreated as an
original inline SVG illustration with an original CSS twinkle keyframe (no
assets copied, no scripts).

Flick lives in `apps/flick` and uses shared components from `packages/ui`
(Button, ButtonLink, cn).

## Design reference (replication findings)

- **Source:** ColorLib "Colorlib Error 404 V15" — https://colorlib.com/wp/template/colorlib-error-404-15/
- **Source slug:** `colorlib-error-404-15`
- **Live reference page analyzed:** `https://colorlib.com/etc/404/colorlib-error-404-15/`
  — **HTTP 200**, 4,120 B, fetched 2026-12-11 (page `<title>`: "404 HTML
  Template by Colorlib"). The slug-only path
  `https://preview.colorlib.com/theme/colorlib-error-404-15/` answers 404, so
  the catalog alias above is the live reference.
- **Structure of the reference DOM:** full-viewport `#notfound` with a
  `.notfound-bg` background layer; centered `.notfound` block containing
  `.notfound-404` (`<h1>404</h1>`, `<h2>Page Not Found</h2>`), an explanatory
  `<p>` ("The page you are looking for might have been removed had its name
  changed or is temporarily unavailable."), a "Homepage" link, and a
  `.notfound-social` icon row. No `<canvas>` or `<script>` — the motion lives
  in CSS.
- **Design tokens read from the live stylesheet**
  (`https://colorlib.com/etc/404/colorlib-error-404-15/css/style.css?v=58ec9ac7`,
  7,362 B, fetched 2026-12-11): brand `#00ffc0` (mint, ×10 literals), ink
  `#000` (×8), surface `#eee`, typefaces `Oswald` (headings) + `Lato` (body)
  as self-hosted woff2 (`oswald-700`, `lato-400`).
- **Screenshot (visual reference):** https://colorlib.com/wp/wp-content/uploads/sites/2/colorlib-error-404-15.jpg
- **React reference (primary):** `/root/free-react-templates/apps/flick` —
  ported section-for-section (layout, copy, colors, responsive behaviour).
  The React recreation is the faithful shipped design of this template across
  both pipelines, so its implementation choices are followed here: a bright
  violet palette (brand `#8b5cf6`) instead of the reference sheet's mint, a
  twinkling four-pointed spark SVG with an original `flicker` keyframe
  instead of the reference's background motion, the repo-standard "404" /
  "Page not found" headings, message and "Back to home" button, and
  Fredoka + Nunito Sans via Google Fonts instead of Oswald + Lato. The
  live-sheet tokens above are recorded for provenance; the divergence is
  deliberate and mirrored 1:1 from the React app so both repos ship the same
  design. Vite specifics converted to App Router conventions
  (`document.title` via the `metadata` export; `index.html` entry replaced by
  `src/app/layout.tsx` + `src/app/page.tsx`; the dark-mode toggle makes the
  Navbar a `'use client'` component). Google Fonts stylesheets
  (Fredoka + Nunito Sans) are linked from the root layout's `<head>` (React
  19 hoists them there during render — verified present in `out/index.html`);
  `next/font` is avoided because its bundler-only loader does not run under
  vitest.
- **Provenance:** recorded in this spec, `TEMPLATES.md` and the commit text
  only — never in `apps/flick/` (see requirement below).

## Design tokens

| Token | Value | Evidence in the reference |
| --- | --- | --- |
| Brand (live sheet) | `#00ffc0` | live sheet: 10 occurrences |
| Ink / surface (live sheet) | `#000` (×8), `#eee` | live sheet literals |
| Type (live sheet) | `Oswald` (headings) + `Lato` (body) | `font-family` literals + self-hosted woff2 |
| Brand (shipped, follows React reference) | `#8b5cf6` | React reference `src/index.css` `--color-brand` |
| Type (shipped, follows React reference) | `Fredoka` (display) + `Nunito Sans` (body) | React reference `index.html` Google Fonts link |

## Requirements

### Requirement: Navigation bar
The system SHALL render a top navigation bar with the site name "Flick", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content
- **GIVEN** the Flick page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Flick" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle
- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with twinkling spark illustration
The system SHALL render a centered error section with an animated spark
illustration, a large "404" heading, a "Page not found" subheading, a short
explanatory message, a "Back to home" button that links to the page root, and
social icon links.

#### Scenario: Spark illustration
- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show a spark illustration with an accessible label
- **AND** the illustration SHALL carry the twinkle animation class

#### Scenario: Error content
- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "404" and a level-2 heading "Page not found"
- **AND** it SHALL show an explanatory message
- **AND** it SHALL show a "Back to home" button linking to the page root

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
- **THEN** it SHALL show the site name "Flick" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition
The system SHALL compose all sections in a single page with a main landmark and
a document title.

#### Scenario: Full page render
- **GIVEN** the Flick app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Flick — Error Page Template"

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
`apps/flick/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/flick/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Flick" and a "Home" link pointing to the page root
- [x] Error section with twinkling spark illustration — accessible label + twinkle animation class
- [x] Footer — it SHALL show the site name "Flick" and a tagline
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
