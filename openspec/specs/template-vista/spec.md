# Template: Vista (404 Error Page — Image Background)

Recreation of ColorLib "Colorlib Error 404 11" (https://colorlib.com/wp/template/colorlib-error-404-11/).

## Purpose

Vista is a single-page 404 error page template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Colorlib
Error 404 V11" error page design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

The original design is an image-background error page: a full-cover scenic
photo behind a translucent glass box holding a huge "404" heading, an
"Oops! Page Not Found" subheading, a search bar, four social icon squares, and
a "Back To Homepage" link. Vista follows the same structure and adds the
repo's standard dark-mode toggle and accessible patterns.

Vista lives in `apps/vista` and uses shared components from `packages/ui`
(Button).

## Design reference (replication findings)

- **Source:** ColorLib "Colorlib Error 404 V11" — https://colorlib.com/wp/template/colorlib-error-404-11/
- **Source slug:** `colorlib-error-404-11`
- **Preview URL analyzed:** https://colorlib.com/etc/404/colorlib-error-404-11/ — the `preview.colorlib.com/theme/<slug>/` endpoint returns 404 for this slug, so the canonical `colorlib.com/etc/404/` demo was used instead.
- **Structure observed (1:1):** full-viewport section → full-cover scenic
  photo + `rgba(0,0,0,0.25)` overlay → centered glass box
  (`rgba(255,255,255,0.7)`) containing: huge "404" heading → "Oops! Page
  Not Found" subheading → search form (dark input + pink Search button) →
  four 40px dark social squares with white brand icons (hover → pink) →
  "Back To Homepage" text link.
- **Design tokens read from the live stylesheet:** ink `#222225` (heading,
  h2, input, social squares, home link); accent `#ff00b4` (Search button,
  social hover); fonts "Passion One" (display) and "Muli" (body); square
  corners everywhere, search button 120×40px, glass box max-width 600px.
- **Screenshot (visual reference):** https://colorlib.com/wp/wp-content/uploads/sites/2/colorlib-error-404-11.jpg
- **React reference (primary):** `/root/free-react-templates/apps/vista` — ported section-for-section (layout, copy, colors, responsive behaviour); Vite specifics converted to App Router conventions (`document.title` via the `metadata` export, `index.html` font `<link>`s moved into the root layout's `<head>`, `import.meta`/index.html entry replaced by `src/app/layout.tsx` + `src/app/page.tsx`; the search form's `onSubmit` makes the ErrorSection a `'use client'` component).
- **Provenance:** recorded in this spec, `TEMPLATES.md` and the commit text only — never in `apps/vista/` (see requirement below).

## Design tokens

| Token | Value | Evidence in the reference |
| --- | --- | --- |
| Brand (stated in this prep) | `#ff00b4` | live sheet paints it ×2 — `background` on `.notfound-search button`; style.css · <https://colorlib.com/etc/404/colorlib-error-404-11/> |
| Ink (recreation) | `#222225` (`--color-brand`) | `src/app/globals.css` `@theme`, matching the React reference |
| Accent (recreation) | `#ff00b4` (`--color-accent`) | `src/app/globals.css` `@theme`, matching the React reference |
| Display font | `'Passion One'` (`--font-display`) | Google Fonts loaded from the root layout `<head>` |
| Body font | `'Muli'` (`--font-sans`) | Google Fonts loaded from the root layout `<head>` |
| Primary (recreation) | `#4f46e5` (Indigo 600) / `#6366f1` (Indigo 500) | Tailwind `primary` palette in `src/app/globals.css` |

## Requirements

### Requirement: Navigation bar
The system SHALL render a top navigation bar with the site name "Vista", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content
- **GIVEN** the Vista page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Vista" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle
- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Error section with image background
The system SHALL render a full-viewport error section with a scenic background
image (decorative, with a dark overlay) and a translucent glass content box
containing a large "404" heading, an "Oops! Page Not Found" subheading, a
search bar, social media icon links, and a "Back to homepage" link pointing to
the page root.

#### Scenario: Background image
- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show a full-cover scenic background image marked decorative (`alt=""`)
- **AND** the content box SHALL be visually translucent (glass) over the background

#### Scenario: Error content
- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL contain a level-1 heading "404" and a level-2 heading "Oops! Page Not Found"
- **AND** it SHALL show a "Back to homepage" link pointing to the page root

#### Scenario: Search bar
- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show a search bar with a labeled text input and a "Search" submit button
- **AND** submitting the form SHALL NOT navigate away from the page (no results for an unknown page)

#### Scenario: Social links
- **GIVEN** the page is rendered
- **WHEN** the error section is displayed
- **THEN** it SHALL show four social icon links (Facebook, X, Pinterest, YouTube) with accessible names

### Requirement: Footer
The system SHALL render a minimal footer with the site name, a short tagline,
and social links.

#### Scenario: Footer content
- **GIVEN** the footer is displayed
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Vista" and a tagline
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition
The system SHALL compose all sections in a single page with a main landmark and
a document title delivered through the App Router `metadata` export (static
export — no client-side `document.title` mutation), plus the Google Fonts
stylesheets for "Passion One" and "Muli" linked from the root layout head.

#### Scenario: Full page render
- **GIVEN** the Vista app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the error section in the main landmark, and the Footer in the contentinfo landmark
- **AND** the metadata title SHALL be "Vista — Error Page Template"
- **AND** the root layout SHALL link the Google Fonts stylesheets for Passion One and Muli

### Requirement: Static export
The app SHALL build with `output: 'export'` and produce a static `out/`
directory with no server-only APIs and no dynamic routes.

#### Scenario: Static build
- **WHEN** `next build` runs for `apps/vista`
- **THEN** it SHALL succeed and emit `apps/vista/out/index.html`
- **AND** the exported HTML SHALL link the Google Fonts stylesheets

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
`apps/vista/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance
- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/vista/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar shows the site name "Vista" and a "Home" link pointing to the page root
- [x] Error section with image background — full-cover decorative background image, "404" + "Oops! Page Not Found" headings, search bar, four social icon links, "Back to homepage" link
- [x] Footer — the site name "Vista" and a tagline
- [x] Page composition — Navbar in banner, error section in main, Footer in contentinfo; metadata title "Vista — Error Page Template"; Google Fonts linked from the root layout
- [x] Static export — `npm run build --workspace @free-nextjs-templates/vista` emits `out/index.html` linking Google Fonts
