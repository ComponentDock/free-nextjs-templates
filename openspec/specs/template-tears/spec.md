# Template: Tears (404 Error Page — Crying Emoji)

Recreation of ColorLib "Colorlib Error 404 12" (https://colorlib.com/wp/template/colorlib-error-404-12/).

## Purpose

Tears is a single-page 404 error page template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Colorlib
Error 404 V12" error page design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

The original design is a playful "crying emoji" error page: a big crying-emoji
face as the centerpiece with a flexible, straightforward layout, a large "404"
notification, a short "page not found" message, and a way back to the home
page. Tears follows the same structure and adds the repo's standard dark-mode
toggle and accessible patterns. The emoji face is recreated as an original
inline SVG illustration (no assets copied).

Tears lives in `apps/tears` and uses shared components from `packages/ui`
(Button, ButtonLink, cn).

## Design reference (replication findings)

- **Source:** ColorLib "Colorlib Error 404 12" — https://colorlib.com/wp/template/colorlib-error-404-12/
- **Source slug:** `colorlib-error-404-12`
- **Live preview UNREACHABLE:** `https://preview.colorlib.com/theme/colorlib-error-404-12/`
  returned HTTP 404 (variants `error-404-12`, `colorlib-error-404-v12`,
  `error404-12` also 404). Per `docs/replication.md`, the design was
  reconstructed from the TEMPLATES.md screenshot (`colorlib-error-404-12.jpg`)
  and the official description ("playful crying-emoji face ... flexible layout,
  large 404 notification, short page not found message, home button").
- **Design tokens read from the live reference stylesheet**
  (`colorlib.com/etc/404/colorlib-error-404-12/css/style.css`): accent
  `#f99827` (`.notfound a`), surface `#ffffff`, ink `#232323`
  (`.notfound h2`, `.notfound .notfound-404 h1`), typeface `'Montserrat',
  sans-serif`, radius `40px` on the home link.
- **React reference (primary):** `/root/free-react-templates/apps/tears` —
  ported section-for-section (layout, copy, colors, responsive behaviour);
  Vite specifics converted to App Router conventions (`document.title` via the
  `metadata` export, `index.html` entry replaced by `src/app/layout.tsx` +
  `src/app/page.tsx`; the dark-mode toggle makes the Navbar a `'use client'`
  component). Like the React reference, no external fonts are loaded (the
  original's Montserrat is not fetched by the recreation — system font stack
  via Tailwind, matching the reference behaviour).
- **Provenance:** recorded in this spec, `TEMPLATES.md` and the commit text
  only — never in `apps/tears/` (see requirement below).

## Design tokens

| Token | Value | Evidence in the reference |
| --- | --- | --- |
| Ink | `#232323` | live sheet: `.notfound h2`, `.notfound .notfound-404 h1` |
| Accent | `#f99827` | live sheet: `.notfound a` |
| Surface | `#ffffff` | live sheet: `.notfound a` |
| Radius | `40px` | live sheet: `.notfound a` |
| Primary (recreation) | `#4f46e5` (Indigo 600) / `#6366f1` (Indigo 500) | Tailwind `primary` palette in `src/app/globals.css`, matching the React reference |
| Emoji face / tears | `#fbbf24` / `#38bdf8` / `#78350f` | original inline SVG illustration (no assets copied) |

The recreation keeps the React reference's indigo `primary` utility palette for
the interactive chrome (404 heading, button, hovers) and the reference's
class-based dark mode (`@custom-variant dark`).

## Requirements

### Requirement: Navigation bar
The system SHALL render a top navigation bar with the site name "Tears", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content
- **GIVEN** the Tears page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Tears" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle
- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the `.dark` class SHALL be removed from the document root on unmount

### Requirement: Error section with crying emoji
The system SHALL render a centered error section with a crying-emoji face
illustration, a large "404" heading, a "Page not found" subheading, a short
explanatory message, and a "Back to home" button that links to the page root.

#### Scenario: Emoji illustration
- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show a crying-emoji face illustration with an accessible label

#### Scenario: Error content
- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "404" and a level-2 heading "Page not found"
- **AND** it SHALL show an explanatory message
- **AND** it SHALL show a "Back to home" button linking to the page root

### Requirement: Footer
The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content
- **GIVEN** the footer is displayed
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Tears" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition
The system SHALL compose all sections in a single page with a main landmark and
a document title delivered through the App Router `metadata` export (static
export — no client-side `document.title` mutation).

#### Scenario: Full page render
- **GIVEN** the Tears app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
- **AND** the metadata title SHALL be "Tears — Error Page Template"

### Requirement: Static export
The app SHALL build with `output: 'export'` and produce a static `out/`
directory with no server-only APIs and no dynamic routes.

#### Scenario: Static build
- **WHEN** `next build` runs for `apps/tears`
- **THEN** it SHALL succeed and emit `apps/tears/out/index.html`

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
`apps/tears/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance
- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/tears/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar shows the site name "Tears" and a "Home" link pointing to the page root, plus a dark-mode toggle
- [x] Error section with crying emoji — crying-emoji face illustration with an accessible label, "404" + "Page not found" headings, message, "Back to home" button
- [x] Footer — the site name "Tears" and a tagline
- [x] Page composition — Navbar in banner, error section in main, Footer in contentinfo; metadata title "Tears — Error Page Template"
- [x] Static export — `npm run build --workspace @free-nextjs-templates/tears` emits `out/index.html`
