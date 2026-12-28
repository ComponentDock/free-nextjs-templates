# Template: Aperture (Photography Template)

## Purpose

Aperture is a single-page photography-gallery landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Sunzine" website template (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router with static
export, React 19, Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Sunzine" — photography portfolio/gallery template
  (source: https://colorlib.com/wp/template/sunzine/). TEMPLATES.md has
  **FOUR copies** of this item (lines 294, 1890, 2561 and 2655 — mark all
  four `[x]` when done).
- **Preview URL:** https://preview.colorlib.com/theme/sunzine/ (the live DOM
  and `css/style.css` were analyzed in the React twin's prep; the screenshot
  `sunzine-free-template.jpg` matches: clean minimalist design on a stark
  white background that lets the photography dominate — camera-icon logo +
  bold uppercase wordmark top-left, uppercase text links + search and
  hamburger switches top-right, centered uppercase hero headline, a row of
  dot-separated category filters, then a dense 4-column masonry grid of
  photographs with hover captions, dark footer).
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/aperture`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** skip link →
  Navbar (sticky white header: Camera icon + uppercase "Aperture" wordmark →
  `#home`, nav landmark labelled "Primary" with Home (`aria-current="page"`,
  brand-green underline) / Albums `#gallery` / About dropdown (Albums
  Details, Blog Details) / Blog `#blog` / Contact `#contact`, a search
  switch opening a full-screen overlay, and a hamburger opening the
  full-screen "Mobile" menu) → `main#main` (Hero `#home`: centered uppercase
  level-1 headline → Gallery `#gallery`: dot-separated filter bar over a
  CSS-columns masonry grid of 20 seeded tiles with hover captions) →
  Footer (dark `#222222`: Camera + "Aperture" wordmark → `#home`, centered
  copyright line, three inline-SVG social links, Component Dock credit).
- **Design tokens (from the twin's `src/index.css`, measured from the
  preview CSS):** brand mint **#0ECE91** (nav + filter underline bars,
  icon/link hover), headings/text **#111111** (ink), muted **#B7B7B7**,
  secondary **#707070** (dim), footer background **#222222** (coal), heart
  **#B91B1B**; display font **Aldrich** (uppercase headings/menu/filters)
  - body font **Raleway**, both via a Google Fonts `<link>` in the root
    layout `<head>` (the original bundles its own font files — DO NOT copy
    them); smooth scrolling on `html`, `::selection` in brand green.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/aperture-<n>/<w>/<h>`, 20 tiles); icons →
  lucide-react (Camera, ChevronDown, Menu, Search, X) plus inline SVG
  social paths (Twitter / Facebook / Instagram — brand glyphs are not
  reliably in lucide-react); no assets copied. The source's own credit
  line becomes the monorepo's standard Component Dock footer credit.

Aperture lives in `apps/aperture` and uses the shared `cn` helper from
`packages/ui`. Static export only: no server-only APIs, no dynamic routes.
The document title and description come from the `metadata` export of
`src/app/layout.tsx` (Next's replacement for the twin's `document.title`
`useEffect`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Aperture", anchor links to the page's sections, a search icon, and a
mobile menu toggle.

#### Scenario: Navbar content

- **GIVEN** the Aperture page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Aperture"
- **AND** the navbar SHALL show links to Home, Albums, About, Blog, and Contact

#### Scenario: Search and menu icons

- **GIVEN** the page is rendered
- **WHEN** the header switches are displayed
- **THEN** the header SHALL show a search icon and a hamburger menu toggle
- **AND** the icons SHALL be keyboard-focusable with aria-labels

#### Scenario: About dropdown

- **GIVEN** the navbar is rendered
- **WHEN** the user activates the About control
- **THEN** the dropdown SHALL reveal the links Albums Details and Blog Details
- **AND** activating the control again SHALL collapse the dropdown

#### Scenario: Search overlay

- **GIVEN** the navbar is rendered
- **WHEN** the user activates the search icon
- **THEN** a search overlay SHALL open with a text input and a submit control
- **AND** activating the close control SHALL close the overlay

### Requirement: Hero section

The system SHALL render a full-width hero with the site's welcome
headline.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading with the text
  "Hello! Welcome to Aperture photo gallery With Creative & Unique Style"
- **AND** the headline SHALL be centered and uppercase

### Requirement: Gallery filter bar

The system SHALL render a category filter bar above the gallery with an
"All" option and five photography categories.

#### Scenario: Filter bar content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** the filter bar SHALL show the options All, Photography, Travel,
  Nature, Fashion, and Life Style

#### Scenario: Filtering the gallery

- **GIVEN** the gallery contains tiles from multiple categories
- **WHEN** the user activates a category filter
- **THEN** only tiles matching that category SHALL remain visible

### Requirement: Gallery grid

The system SHALL render a masonry-style gallery grid of at least twelve
photo tiles, each with an image and a hover-revealed caption.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show at least twelve photo tiles with placeholder images

#### Scenario: Hover caption

- **GIVEN** a gallery tile is displayed
- **WHEN** the user hovers over the tile
- **THEN** the tile SHALL reveal a caption with a category label and a title

### Requirement: Footer

The system SHALL render a dark footer with the site name, a copyright
line, and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name, a copyright line, and social links
- **AND** the social links SHALL be keyboard-focusable with aria-labels

### Requirement: Root layout and metadata

The system SHALL export a root layout that loads the Aldrich + Raleway
Google Fonts stylesheet and a `metadata` export carrying the page title
and description.

#### Scenario: Metadata export

- **GIVEN** the app is built
- **WHEN** `src/app/layout.tsx` is inspected
- **THEN** it SHALL export `metadata` with the title
  "Aperture — Photography Template"
- **AND** the description SHALL mention Aperture and Next.js

#### Scenario: Font stylesheet

- **GIVEN** the root layout is rendered
- **WHEN** the document head is inspected
- **THEN** it SHALL contain a Google Fonts stylesheet link loading
  Aldrich and Raleway with `display=swap`

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark.

#### Scenario: Full page render

- **GIVEN** the Aperture page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark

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
`apps/aperture/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/aperture/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx tsc --noEmit`)
- [x] Lint clean (`npx eslint .` → 0 errors)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for
      the app (`npx vitest run apps/aperture --coverage...`)
- [x] Build succeeds (`npm run build -w @free-nextjs-templates/aperture`,
      static export produces `out/index.html` with the metadata title
      "Aperture — Photography Template", the Aldrich/Raleway stylesheet,
      the componentdock.com credit and the `aperture-*` picsum seeds)
- [x] Section order matches the React twin 1:1 (skip link → Navbar →
      Hero → Gallery → Footer)
- [x] Design tokens from the twin used in `@theme` (brand #0ece91, ink
      #111111, muted #b7b7b7, dim #707070, coal #222222, heart #b91b1b,
      Aldrich display + Raleway sans)
- [x] Navbar: Camera + "Aperture" wordmark, five links with Home
      `aria-current` in brand green, About dropdown with its two children,
      search overlay (open/type/submit-clear/close), hamburger opening the
      full-screen "Mobile" menu and closing again via X or a link
- [x] Gallery: dot-separated filter bar (All + five categories) over a
      20-tile CSS-columns masonry grid with hover captions; filtering
      shows only the active category and All restores everything
- [x] Footer: wordmark → `#home`, copyright line, three labelled
      inline-SVG social links, Component Dock credit link
- [x] `'use client'` on exactly 2 files (`Navbar`, `Gallery`);
      `layout`/`page`/`Hero`/`Footer` are server components
- [x] No ColorLib/source-slug strings anywhere under `apps/aperture/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [x] TEMPLATES.md: ALL FOUR Sunzine rows (lines 294, 1890, 2561, 2655)
      flipped `[~]` early and `[x]` at bookkeeping
