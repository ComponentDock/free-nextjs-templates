# Template: Drift (404 Error Page)

Recreation of ColorLib "Colorlib Error 404 V1" (https://colorlib.com/wp/template/colorlib-error-404-1/).

## Purpose

Drift is a single-page 404 error page template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Colorlib
Error 404 V1" error page design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

The original design is a simple, light, centered error page: a large "404"
display, a short "page not found" message, a way back to the home page, and a
minimal footer. Drift follows the same structure and adds the repo's standard
dark-mode toggle and accessible patterns.

Drift lives in `apps/drift` and uses shared components from `packages/ui`
(Button, ButtonLink, cn).

## Design reference (replication findings)

- **Source:** ColorLib "Colorlib Error 404 V1" — https://colorlib.com/wp/template/colorlib-error-404-1/
- **Source slug:** `colorlib-error-404-1`
- **Preview URL analyzed:** https://colorlib.com/etc/404/colorlib-error-404-1/ — HTTP 200 (page `<title>`: "404 HTML Template by Colorlib"). The slug-only path `https://preview.colorlib.com/theme/colorlib-error-404-1/` answers 404; the live demo is the catalog alias above.
- **Design tokens read from the live stylesheet** (`https://colorlib.com/etc/404/colorlib-error-404-1/css/style.css`): brand `#5c91fe`; type Titillium Web, Montserrat.
- **Screenshot (visual reference):** https://colorlib.com/wp/wp-content/uploads/sites/2/colorlib-error-404-1.jpg
- **React reference (primary):** `/root/free-react-templates/apps/drift` — ported section-for-section (layout, copy, colors, responsive behaviour); react-router/Vite specifics converted to App Router conventions (document.title via `metadata` export, `import.meta`/index.html entry replaced by `src/app/layout.tsx` + `src/app/page.tsx`).
- **Provenance:** recorded in this spec, `TEMPLATES.md` and the commit text only — never in `apps/drift/` (see requirement below).

## Design tokens

| Token | Value | Evidence in the reference |
| --- | --- | --- |
| Brand (stated in this prep) | `#5c91fe` | live sheet paints it ×1 — `background` on `.notfound a`; style.css (5,842 B) · <https://colorlib.com/etc/404/colorlib-error-404-1/> |
| Primary (recreation) | `#4f46e5` (Indigo 600) / `#6366f1` (Indigo 500) | Tailwind `primary` palette in `src/app/globals.css`, matching the React reference's `@theme` |

## Requirements

### Requirement: Navigation bar
The system SHALL render a top navigation bar with the site name "Drift", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content
- **GIVEN** the Drift page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Drift" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle
- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section
The system SHALL render a centered error section with a large "404" heading, a
"Page not found" subheading, a short explanatory message, and a "Back to home"
button that links to the page root.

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
- **WHEN** the page loads
- **THEN** it SHALL show the site name "Drift" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition
The system SHALL compose all sections in a single page with a main landmark and
a document title delivered through the App Router `metadata` export (static
export — no client-side `document.title` mutation).

#### Scenario: Full page render
- **GIVEN** the Drift app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
- **AND** the metadata title SHALL be "Drift — Error Page Template"

### Requirement: Static export
The app SHALL build with `output: 'export'` and produce a static `out/`
directory with no server-only APIs and no dynamic routes.

#### Scenario: Static build
- **WHEN** `next build` runs for `apps/drift`
- **THEN** it SHALL succeed and emit `apps/drift/out/index.html`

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
`apps/drift/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit/PR
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance
- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/drift/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar shows the site name "Drift" and a "Home" link pointing to the page root
- [x] Error section — level-1 heading "404" and level-2 heading "Page not found"
- [x] Footer — the site name "Drift" and a tagline
- [x] Page composition — Navbar in banner, error section in main, Footer in contentinfo; metadata title "Drift — Error Page Template"
- [x] Static export — `npm run build --workspace @free-nextjs-templates/drift` emits `out/index.html`
