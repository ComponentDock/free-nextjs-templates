# Template: Lagoon (404 Error Page — Teal Sad-Face)

Recreation of ColorLib "Colorlib Error 404 17" (https://colorlib.com/wp/template/colorlib-error-404-17/).

## Purpose

Lagoon is a single-page 404 error page template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Colorlib
Error 404 V17" error page design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

The original design is a clean, light error page with a distinctive left-side
teal `:(` emoticon display, an uppercase "404 - Page not found" heading, a
short explanatory paragraph, and a white pill "home page" button that turns
teal on hover. Lagoon follows the same structure and adds the repo's standard
dark-mode toggle and accessible patterns.

Lagoon lives in `apps/lagoon` and uses shared components from `packages/ui`
(Button, ButtonLink, cn).

## Design reference (replication findings)

- **Source:** ColorLib "Colorlib Error 404 V17" — free error page
  (source: https://colorlib.com/wp/template/colorlib-error-404-17/)
- **Source slug:** `colorlib-error-404-17`
- **Live reference DOM analyzed:** `https://colorlib.com/etc/404/colorlib-error-404-17/`
  (HTTP 200) + its stylesheet `css/style.css`. The official preview portal
  (`https://preview.colorlib.com/theme/colorlib-error-404-17/` and variants)
  returns 404, but the ColorLib template page's "Preview" target hosts the
  rendered page — that DOM is the reference below.
- **Structure (1:1, section order):**
  1. Full-viewport `#notfound` container (height 100vh).
  2. Centered `.notfound` block (max-width 710px, padding-left 190px):
     - `.notfound-404` (150×150px, absolutely positioned left) with a giant
       `<h1>:(</h1>` — Passion One 900, 150px, teal `#00b5c3`,
       letter-spacing 15.5px.
     - `<h2>` "404 - Page not found" — Raleway 700, 28px, uppercase,
       letter-spacing 2.5px, near-black `#292929`.
     - `<p>` "The page you are looking for might have been removed had its
       name changed or is temporarily unavailable." — Raleway 400, 14px,
       `#333`.
     - `<a>` "home page" — white pill (border-radius 40px), Raleway 700,
       14px uppercase, `#292929` text, box-shadow
       `0 4px 15px -5px rgba(0,0,0,0.3)`; hover: white text on teal
       `#00b5c3` background.
  - Mobile (≤480px): block centers, emoticon stacks above the text.
- **Design tokens extracted from the stylesheet (`css/style.css`):**
  - Brand color: **#00b5c3** (teal) — emoticon + hover background.
  - Text colors: **#292929** (heading/button), **#333** (paragraph), **#fff**
    (button background, hover text).
  - Fonts: **"Passion One"** (display) + **"Raleway"** (body) via Google Fonts.
  - Shape: pill button (border-radius 40px) with soft drop shadow.
  - Section backgrounds: plain light (white) page, no image.
- **Recreation decisions:** the repo-standard Navbar (site name, Home link,
  dark-mode toggle) and Footer chrome wrap the error section; the `:(`
  emoticon is recreated as an inline text display in Passion One (teal) with
  the repo's dark-mode support; the "home page" pill links to the page root
  with teal hover; no assets copied.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Lagoon", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Lagoon page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Lagoon" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with teal emoticon

The system SHALL render a centered error section with a teal `:(` emoticon
display, an uppercase "404 - Page not found" heading, an explanatory
paragraph, and a "home page" pill button linking to the page root with a teal
hover state.

#### Scenario: Emoticon display

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show the `:(` emoticon in the brand color

#### Scenario: Error content

- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading matching "404 - Page not found"
- **AND** it SHALL show an explanatory message about the page being unavailable
- **AND** it SHALL show a "Home page" link pointing to the page root

### Requirement: Footer

The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Lagoon" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Lagoon app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Lagoon — Error Page Template"

### Requirement: Static export

The app SHALL build with `output: 'export'` so that `next build` produces a
fully static `out/` directory — no server-only APIs, no dynamic routes.

#### Scenario: Static export build

- **GIVEN** the app is built with `next build`
- **WHEN** the build completes
- **THEN** `apps/lagoon/out/index.html` SHALL exist
- **AND** the exported HTML SHALL link the Passion One + Raleway Google Fonts stylesheets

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
`apps/lagoon/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/lagoon/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Lagoon" and a "Home" link pointing to the page root
- [x] Error section with teal emoticon — it SHALL show the `:(` emoticon in the brand color
- [x] Footer — it SHALL show the site name "Lagoon" and a tagline
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
- [x] Static export — `next build` produces `apps/lagoon/out/index.html` linking the Passion One + Raleway Google Fonts stylesheets
