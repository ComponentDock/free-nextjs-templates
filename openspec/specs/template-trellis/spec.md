# Template: Trellis (Architecture Portfolio Template)

## Purpose

Trellis is a single-page architecture portfolio template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the free
"Monarch" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router (static
export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** "Monarch" — architecture portfolio template
  (source: https://colorlib.com/wp/template/monarch/ — provenance
  recorded here and in TEMPLATES.md only).
- **Primary porting reference:** the finished React twin
  `/root/free-react-templates/apps/trellis` — section-for-section
  source of copy, structure, colours and behaviour. The React twin's
  own live-preview analysis stands: the index page is a brand header, a
  dark navbar, a 12-image portfolio grid, and a footer — there are no
  Hero/About/Services/Blog bands on this page.
- **Section order (1:1):** Brand header (compass icon in a circular
  brand-outlined badge + "Trellis" wordmark → `#home` + "Architecture
  Agency" tagline) → dark navbar (sticky, six links Home / About /
  Services / Portfolio / Blog / Contact, lime-outlined dark-mode
  toggle, full-screen mobile menu) → Portfolio (`#portfolio`: 12
  seeded project cards in a 1/2/4-column grid, 220px tall, hover
  darkens the photo and reveals a 50px circular search-icon link →
  `#portfolio`) → Footer (`id="contact"`: "Trellis" h2 + lorem blurb +
  "Connect with us" socials X / Facebook / Instagram as inline-SVG
  chips → `#home`; three link columns Navigation / Press / Legal →
  `#home` and `#contact`; charcoal copyright bar © 2026 Trellis +
  Component Dock credit).
- **Design tokens (from the reference stylesheet `css/style.css`):**
  - **Sage green `#8db1ab`** accents (logo badge, hover links, social
    hover) + **`#7b9c96`** hover shade (`brand-dark`).
  - Headings `#212529`; body text `#6c757d`; light chip background
    `#f8f9fa`; dark navy navbar + copyright bar `#141b25`.
  - Font: the Bootstrap system sans stack (`-apple-system, …`) set via
    `--font-sans` / `--font-display` in `globals.css` — **no Google
    Fonts `<link>`** (the original loads no webfont).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/trellis-<n>/<w>/<h>`); icons → lucide-react
  (Compass, Menu, X, Search); brand socials → inline SVG
  (`BrandIcon`); About / Services / Blog nav links point at `#home`
  (the original links to separate pages not part of this single-page
  recreation); no assets copied. Class-based dark mode
  (`@custom-variant dark`, `.dark` toggled on `<html>` by the navbar,
  removed again on unmount). The document title from the React twin's
  `document.title` effect becomes the App Router `metadata` export.

Trellis lives in `apps/trellis` and uses shared components from
`packages/ui` (`cn`).

## Requirements

### Requirement: Brand header

The system SHALL render a centered brand header above the navbar with
the site name "Trellis", an "Architecture Agency" tagline, and a
compass icon.

#### Scenario: Brand header content

- **GIVEN** the Trellis page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the site name "Trellis" linking to `#home`
- **AND** it SHALL show the tagline "Architecture Agency"
- **AND** it SHALL show a compass glyph icon

### Requirement: Navigation bar

The system SHALL render a dark navigation bar with anchor links to the
page's sections and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Trellis page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show links to Home, About, Services,
  Portfolio, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode (label "Dark mode"
  / "Light mode")
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** the menu SHALL list every nav link
- **AND** the user SHALL be able to close the menu
- **WHEN** the user chooses a link in the mobile menu
- **THEN** the menu SHALL close

### Requirement: Portfolio section

The system SHALL render a portfolio section with a grid of twelve
project image cards.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL show twelve project cards (`trellis-1` … `trellis-12`
  seeded photos), each with a project image and a search icon button
  labelled `View Project <n>` linking to `#portfolio`

### Requirement: Footer

The system SHALL render a footer with a brand blurb, a "Connect with
us" social block, link columns, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand name "Trellis" and the blurb
  starting "Far far away"
- **AND** it SHALL show a "Connect with us" heading with social links
  (X, Facebook, Instagram) as inline-SVG icons linking to `#home`
- **AND** it SHALL show a "Navigation" link column plus two additional
  link columns (Press, Legal)
- **AND** it SHALL show the copyright line "© 2026 Trellis. All rights
  reserved."

### Requirement: Document metadata

The system SHALL export App Router `metadata` with the title "Trellis —
Architecture Template" and a description naming the template and
stating it is built with Next.js.

#### Scenario: Page title

- **GIVEN** the Trellis app is built
- **WHEN** the static export is produced
- **THEN** the document title SHALL be "Trellis — Architecture Template"

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner,
main and contentinfo landmarks, in the reference's section order.

#### Scenario: Full page render

- **GIVEN** the Trellis app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the brand header + navbar in the
  banner landmark, the portfolio section in the main landmark, and the
  Footer in the contentinfo landmark
- **AND** main SHALL contain exactly one section, `#portfolio`
- **AND** the footer SHALL carry `id="contact"`

#### Scenario: Anchor sweep

- **GIVEN** the rendered page
- **WHEN** every in-page `#`-anchor is collected
- **THEN** each SHALL resolve to an element that exists in the
  document (`#home` on the header, `#portfolio` on the section,
  `#contact` on the footer)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/trellis/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/trellis/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec written before implementation (spec-first)
- [x] Tests written before implementation (TDD)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Brand header — the header shows the site name "Trellis" and the tagline "Architecture Agency"
- [x] Navigation bar — the navbar shows links to Home, About, Services, Portfolio, Blog and Contact plus the dark-mode toggle (with unmount cleanup) and the mobile menu
- [x] Portfolio section — twelve project cards, each with a seeded image and a labelled search-icon link
- [x] Footer — brand name and blurb, "Connect with us" socials, three link columns, copyright line
- [x] Document metadata — title "Trellis — Architecture Template", description names Next.js
- [x] Page composition — banner / main / contentinfo landmarks, `#portfolio` as the only section in main, footer `id="contact"`, every `#`-anchor resolves
- [x] Accessibility — landmarks unique, all images have alt text, all icon buttons are labelled, one h1 absent by design (the reference has no h1 — documented deviation, headings are h2/h3)
- [x] `bash scripts/verify-app.sh trellis` green (tsc, eslint, vitest 100% coverage, static export build)
- [x] Full-repo gates green (vitest --coverage, spec:validate, build, prettier)
