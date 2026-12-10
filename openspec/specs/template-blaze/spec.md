# Template: Blaze (404 Error Page — Bold Exclamation Design)

Recreation of ColorLib "Colorlib Error 404 13" (https://colorlib.com/wp/template/colorlib-error-404-13/).

## Purpose

Blaze is a single-page 404 error page template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Colorlib
Error 404 V13" error page design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

The original design is a bold error page that integrates smoothly into any
website: a red rounded exclamation block paired with a large "Error 404"
notification, explanatory text, and a link back to the front page. Blaze
follows the same structure and adds the repo's standard dark-mode toggle and
accessible patterns. The exclamation illustration is recreated as an original
stylized block (no assets copied).

Blaze lives in `apps/blaze` and uses shared components from `packages/ui`
(Button).

## Design reference (replication findings)

- **Source:** ColorLib "Colorlib Error 404 13" — https://colorlib.com/wp/template/colorlib-error-404-13/
- **Source slug:** `colorlib-error-404-13`
- **Live reference DOM analyzed:** `https://colorlib.com/etc/404/colorlib-error-404-13/`
  (HTTP 200) plus its stylesheet `css/style.css`. The official preview portal
  (`https://preview.colorlib.com/theme/colorlib-error-404-13/` and variants)
  returns 404; the rendered page above is the design reference.
- **Structure (section order):** full-viewport `#notfound` container with a
  centered `.notfound` block (max-width 520px); a 170×170px red rounded square
  (radius 7px) with a double inset-ring effect containing a giant white "!";
  the "Error 404" headline in a display typeface beside the block; an
  explanatory paragraph with a red "Back to homepage" link. On mobile the block
  stacks above the headline and the headline shrinks.
- **Design tokens read from the live reference stylesheet**
  (`colorlib.com/etc/404/colorlib-error-404-13/css/style.css`): brand
  `#e01818` (block background + link color), ink `#222` (headline and
  paragraph), radius `7px`, inset ring `0 0 0 10px #e01818 inset,
  0 0 0 20px #fff inset`, typefaces `"Chango"` (display) + `"Montserrat"`
  (body) loaded from Google Fonts.
- **React reference (primary):** `/root/free-react-templates/apps/blaze` —
  ported section-for-section (layout, copy, colors, responsive behaviour);
  Vite specifics converted to App Router conventions (`document.title` via the
  `metadata` export; `index.html` entry replaced by `src/app/layout.tsx` +
  `src/app/page.tsx`; the dark-mode toggle makes the Navbar a `'use client'`
  component). Like the React reference, Google Fonts stylesheets (Chango +
  Montserrat) are linked from the root layout's `<head>` (React 19 hoists them
  there during render — verified present in `out/index.html`); `next/font` is
  avoided because its bundler-only loader does not run under vitest.
- **Provenance:** recorded in this spec, `TEMPLATES.md` and the commit text
  only — never in `apps/blaze/` (see requirement below).

## Design tokens

| Token | Value | Evidence in the reference |
| --- | --- | --- |
| Brand | `#e01818` | live sheet: block background, link color |
| Ink | `#222` | live sheet: headline + paragraph |
| Radius | `7px` | live sheet: exclamation block |
| Ring | `inset 0 0 0 10px #e01818, inset 0 0 0 20px #fff` | live sheet: block double-ring |
| Display font | `'Chango', cursive` | live sheet `font-family`, loaded in `index.html` of the React reference |
| Body font | `'Montserrat', sans-serif` | live sheet `font-family`, loaded in `index.html` of the React reference |

The recreation keeps the React reference's Tailwind theme (`--color-brand:
#e01818`, `--font-display`, `--font-sans`) and its class-based dark mode
(`@custom-variant dark`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Blaze", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Blaze page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Blaze" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the `.dark` class SHALL be removed from the document root on unmount

### Requirement: Error section with bold exclamation block

The system SHALL render a centered error section with a red exclamation
illustration block, a bold "Error 404" headline, an explanatory message, and a
"Back to homepage" link pointing to the page root.

#### Scenario: Exclamation illustration

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show the exclamation illustration with an accessible label

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading matching "Error 404"
- **AND** it SHALL show an explanatory message about the page being removed,
  renamed or temporarily unavailable
- **AND** it SHALL show a "Back to homepage" link pointing to the page root

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Blaze" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark and
a document title delivered through the App Router `metadata` export (static
export — no client-side `document.title` mutation).

#### Scenario: Full page render

- **GIVEN** the Blaze app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
- **AND** the metadata title SHALL be "Blaze — Error Page Template"

### Requirement: Display and body fonts

The root layout SHALL link the Google Fonts stylesheets for "Chango" and
"Montserrat" (as the React reference does from `index.html`), so the static
export renders with the reference's typography.

#### Scenario: Font stylesheets

- **GIVEN** the Blaze layout is rendered
- **WHEN** the document head is inspected
- **THEN** it SHALL contain a stylesheet link to `fonts.googleapis.com` requesting Chango and Montserrat

### Requirement: Static export

The app SHALL build with `output: 'export'` and produce a static `out/`
directory with no server-only APIs and no dynamic routes.

#### Scenario: Static build

- **WHEN** `next build` runs for `apps/blaze`
- **THEN** it SHALL succeed and emit `apps/blaze/out/index.html`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/blaze/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/blaze/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the site name "Blaze", a "Home" link to the page root, plus a dark-mode toggle
- [x] Error section — exclamation illustration with an accessible label, "Error 404" level-1 heading, explanatory message, "Back to homepage" link to the page root
- [x] Footer — the site name "Blaze" and a tagline
- [x] Page composition — Navbar in banner, error section in main, Footer in contentinfo; metadata title "Blaze — Error Page Template"
- [x] Fonts — Google Fonts stylesheets for Chango and Montserrat linked from the root layout
- [x] Static export — `npm run build --workspace @free-nextjs-templates/blaze` emits `out/index.html`
