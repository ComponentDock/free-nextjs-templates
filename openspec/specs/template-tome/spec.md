# Template: Tome (Blog Template)

## Purpose

Tome is a single-page fashion blog template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Libro"
website template design (see TEMPLATES.md), built under a different name with
the monorepo stack: Next.js App Router (static export)

- React 19 + Tailwind CSS 4 + TypeScript.

Tome recreates the ColorLib "Libro" free fashion blog template — a
split-screen editorial layout: a transparent fixed header with a white
letter-spaced wordmark and a white circular hamburger, a half-screen
gradient slide-out navigation (cyan → brand pink) with large Playfair
links and the Component Dock copyright, a sticky left hero carousel (two
900×1200 slides with a bordered category tag, an h1 headline and dot
indicators, auto-advancing every 5000ms), and a right-hand two-column
blog grid of eight articles (seeded photo, uppercase date · author meta,
Playfair h3 title, excerpt) followed by circular pagination with the
first page active.

## Design reference (replication findings)

- **Original:** ColorLib "Libro" — blog template (source:
  https://colorlib.com/wp/template/libro/). TEMPLATES.md has ONE copy of
  this item (Blog line 272 — mark it `[x]` when done). Source page
  re-checked HTTP 200 this iteration (`curl -4`).
- **Preview URL:** `https://preview.colorlib.com/theme/libro/` (re-checked
  HTTP 200 this iteration, `curl -4`). Cross-checked against the
  TEMPLATES.md screenshot (`libro-free-template.jpg`). The demo brands
  itself "Libro"; our recreation uses the NEW name **Tome** (a tome is a
  large book — the design is an editorial fashion journal).
- **Section order (1:1):** Fixed transparent header (over the hero): left
  the uppercase letter-spaced white "Tome" wordmark (link to `#top`,
  drop-shadow), right a white circular hamburger of three 2px bars that
  morph into an X when open (`aria-expanded`, "Open menu"/"Close menu"
  labels). → Slide-out nav: fixed left half-panel
  (`w-1/2`, `bg-gradient-to-br from-cyan to-brand`), white circular X
  close button top-right, six large Playfair Display links (Home,
  Fashion, Model, Travel, About us, Contact) each with an origin-left
  underline that scales in on hover/focus, Home marked
  `aria-current="page"`, closing on link click and on Escape; pinned to
  the bottom the copyright "Copyright © <year>. All rights reserved |
  This template is made with ♥ by Component Dock" (white Heart icon,
  Component Dock linked to `https://www.componentdock.com/`). → `main`
  (`lg:flex`): hero slider left (`h-[70vh] lg:sticky lg:top-0 lg:h-screen
lg:w-[44%]`, black background): the active 900×1200 seeded photo with a
  `bg-black/40` scrim, bottom-left bordered uppercase category tag + white
  h1 headline, two dot buttons bottom-right ("Go to slide N", active dot
  `bg-brand` + `aria-current`), auto-advancing every 5000ms and wrapping
  around; right column (`w-full lg:w-[56%]`): blog grid (`sm:grid-cols-2`,
  8 articles — 600×400 seeded photo with hover zoom inside an `#top`
  link, uppercase brand-pink `date · author` meta line, Playfair 28px h3
  that turns brand pink on hover, light excerpt) and circular pagination
  (labelled prev/next chevron buttons + 5 page buttons, page 1 active with
  `bg-brand` white text and `aria-current="page"`).
- **Design tokens extracted from the React pipeline's measured stylesheet,
  carried over 1:1:** brand pink **`#ee76ad`** (links, meta, pagination
  active, heading hover; + full primary scale so shared
  `Button`/`ButtonLink` render brand pink), cyan `#29bae4` (gradient
  partner), body gray `#737373`, line `#cccccc` (pagination borders),
  loader orange `#f96d00`, headings `#000`. Type — **Work Sans** (body, 300) + **Playfair Display** (headings/nav links), via Google Fonts
  `<link>` (Playfair Display 400/500/600 + Work Sans 300/400/500).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/tome-<n>/<w>/<h>`); icons → lucide-react (Heart, X,
  ChevronLeft, ChevronRight); no assets copied. Copy taken from the React
  twin (it already paraphrased the demo).

Tome lives in `apps/tome` and uses shared components from `packages/ui`
(cn).

## Next.js port deltas (vs the React twin `apps/tome`)

1. Vite `document.title` `useEffect` in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Tome — Blog Template").
2. `index.html` description meta (…built with React…) → `metadata`
   description with "React" → "Next.js"; `index.html` Google Fonts
   `<link>` (Playfair Display 400/500/600 + Work Sans 300/400/500) →
   `<head>` links in the root layout.
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'`,
   `@source` for the app root and `packages/ui`, `@custom-variant dark`,
   the `@theme` tokens ported 1:1 — brand/primary scale, cyan, body, line,
   loader + the Work Sans/Playfair Display font vars — and the `@layer
base` body rule).
4. `App.tsx` JSX → `src/app/page.tsx` (client component, the
   `embark`/`lustre`/`savory` precedent: `menuOpen` state is shared by
   `Header` + `SlideOutNav`) composing `Header` → `SlideOutNav` → `main`
   (`HeroSlider` + right column with `BlogGrid` and `Pagination`),
   byte-identical tree (no skip link, no footer landmark — the copyright
   lives inside the slide-out nav, matching the reference).
5. react-router / hash routing: none in the twin — `#top` anchors stay
   plain `<a>` elements (static-export safe).
6. `'use client'` on exactly 3 files: `page` (menu state), `SlideOutNav`
   (Escape listener effect), `HeroSlider` (slide index + 5000ms interval).
   `layout`, `Header`, `BlogGrid`, `Pagination` stay server components
   (Header receives its props from the client page; the slide-out nav
   computes its copyright year at build time).
7. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `Header`, `HeroSlider`, `Pagination`).
8. Vitest: `environment: 'jsdom'`, `oxc.jsx.runtime: 'automatic'` (the app
   tsconfig sets `jsx: "preserve"` for Next.js), setup file = the twin's
   (jest-dom + in-memory Storage polyfill).
9. Coverage excludes are framework-generated only (`**/*.d.ts`, `**/*.css`,
   config and test files) — documented in the root `vitest.config.ts`;
   every source file is covered by tests.
10. Build: `npm run build --workspace @free-nextjs-templates/tome` runs
    `next build` with `output: 'export'` → `apps/tome/out/index.html`;
    `images: { unoptimized: true }` (no image optimizer on static export).
11. The React twin's `App.test.tsx` `document.title` assertion →
    `src/app/layout.test.tsx` asserting `metadata.title` + the font
    stylesheet; `App.test.tsx`'s composition and slide-out-menu assertions
    → `page.test.tsx`.

## Requirements

### Requirement: Fixed header

The system SHALL render a fixed transparent header with the Tome brand
link and a hamburger that toggles the slide-out navigation.

#### Scenario: Brand and trigger

- **GIVEN** the Tome page is rendered
- **WHEN** the header is displayed
- **THEN** it SHALL show a brand link labelled "Tome" rendering the
  uppercase letter-spaced white wordmark, linked to `#top`
- **AND** it SHALL show a hamburger button labelled "Open menu" with
  `aria-expanded="false"` when the navigation is closed, whose three 2px
  bars morph into an X (middle bar fading out) while open

#### Scenario: Toggle reflects open state

- **GIVEN** the slide-out navigation is open
- **WHEN** the header trigger is displayed
- **THEN** its label SHALL be "Close menu" and `aria-expanded` SHALL be
  `true`

### Requirement: Slide-out navigation

The system SHALL render a half-screen gradient slide-out navigation with
the primary links, Escape handling and the Component Dock copyright.

#### Scenario: Open and close

- **GIVEN** the Tome page is rendered
- **WHEN** the hamburger is activated
- **THEN** a navigation region labelled "Main menu" SHALL open as a fixed
  left half-panel with the cyan → brand-pink diagonal gradient, listing
  the links Home, Fashion, Model, Travel, About us and Contact as large
  Playfair Display links
- **AND** Home SHALL carry `aria-current="page"`, each link SHALL close
  the navigation on click, and the labelled X button SHALL close it too

#### Scenario: Escape and focus styling

- **GIVEN** the slide-out navigation is open
- **WHEN** the Escape key is pressed
- **THEN** the navigation SHALL close
- **AND** other keys SHALL NOT close it; each link SHALL show an
  origin-left underline that scales in on hover and keyboard focus

#### Scenario: Copyright

- **GIVEN** the slide-out navigation is open
- **WHEN** its footer line is displayed
- **THEN** it SHALL read "Copyright © <current year>. All rights reserved
  | This template is made with ♥ by Component Dock" with a white filled
  Heart icon
- **AND** "Component Dock" SHALL link to `https://www.componentdock.com/`

### Requirement: Hero slider

The system SHALL render the split-screen hero slider with two photo
slides, a category tag, an h1 headline and dot indicators.

#### Scenario: Slide content

- **GIVEN** the Tome page is rendered
- **WHEN** the hero slider (region labelled "Featured slides") is
  displayed
- **THEN** it SHALL show the active 900×1200 seeded photo behind a
  `bg-black/40` scrim
- **AND** the overlay SHALL show the bordered uppercase category tag and
  the h1 headline of the active slide ("Fashion" / "Popular Lifestyle
  with Fashion & Modeling" first, then "Model" / "Canadian Girl make your
  world go round")

#### Scenario: Auto-advance and dot navigation

- **GIVEN** the hero slider is displayed
- **WHEN** 5000ms elapse
- **THEN** the slider SHALL advance to the next slide, wrapping from the
  last slide back to the first
- **AND** two dot buttons ("Go to slide N") SHALL jump directly to a slide
  and mark the active dot with `aria-current="true"` and the brand-pink
  fill

### Requirement: Blog grid

The system SHALL render eight blog articles in a two-column grid with
photo, meta line, title and excerpt.

#### Scenario: Article anatomy

- **GIVEN** the Tome page is rendered
- **WHEN** the blog grid (region labelled "Blog entries") is displayed
- **THEN** it SHALL show 8 articles in the twin's order, each with a
  600×400 seeded photo whose alt text equals the heading, an uppercase
  brand-pink meta line "date · author", an h3 Playfair title and the
  excerpt
- **AND** the grid SHALL be two columns from `sm` up (`sm:grid-cols-2`)
  with the photo zooming on article hover

### Requirement: Pagination

The system SHALL render circular pagination below the grid.

#### Scenario: Page controls

- **GIVEN** the Tome page is rendered
- **WHEN** the pagination (nav labelled "Pagination") is displayed
- **THEN** it SHALL show labelled previous/next chevron buttons and 5
  circular page buttons
- **AND** page 1 SHALL be marked `aria-current="page"` with the brand-pink
  fill and white text, exactly one page current at a time

### Requirement: Page composition and metadata

The system SHALL export a statically-renderable page composing the
header, slide-out navigation, hero, blog grid and pagination, and SHALL
declare its title through Next.js metadata.

#### Scenario: Landmarks and composition

- **GIVEN** the Tome page is rendered
- **WHEN** the DOM is inspected
- **THEN** it SHALL contain a `banner` header, a `main` landmark holding
  the hero region, the blog-grid region and the pagination nav
- **AND** the page root SHALL carry `min-h-screen bg-white font-sans
text-body` with the Work Sans stack

#### Scenario: Metadata and static export

- **GIVEN** the app is built with `output: 'export'`
- **WHEN** `npm run build --workspace @free-nextjs-templates/tome`
  completes
- **THEN** `apps/tome/out/index.html` SHALL contain the title "Tome —
  Blog Template" and the Google Fonts stylesheet for Playfair Display
  and Work Sans
- **AND** the export SHALL contain the componentdock.com credit in the
  exported client bundle (the slide-out nav renders only while open, so
  its copyright line is client-rendered — parity with the React twin)
- **AND** the export SHALL contain no server-only APIs or dynamic routes

### Requirement: Verification checklist

The template SHALL pass the per-app verification gate before shipping.

#### Scenario: Gate passes

- **GIVEN** the `apps/tome` workspace is implemented
- **WHEN** `scripts/verify-app.sh tome` runs
- **THEN** typecheck, eslint, vitest with 100% line/function/branch/
  statement coverage, and the production static-export build SHALL all
  pass
- **AND** the app SHALL import cn from `@free-nextjs-templates/ui`
  (knip-style guard: no duplicate local copies)
- **AND** at bookkeeping, TEMPLATES.md SHALL mark the Libro row (Blog
  line 272) `[x]` and `README.md` status counts SHALL be regenerated
  (228 / 2928, 543 checked lines)

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/tome/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/tome/` is inspected (excluding
  `node_modules`, `.next`, `out`)
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the slide-out nav copyright SHALL link to
  `https://www.componentdock.com/` branded "Component Dock"

## Verification checklist

- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Header — letter-spaced white "Tome" brand link to `#top`, hamburger (`aria-expanded`, "Open menu"/"Close menu" labels) whose three bars morph into an X
- [x] Slide-out nav — half-screen cyan → brand gradient panel labelled "Main menu", 6 Playfair links with Home `aria-current="page"`, close on link click and on the labelled X, Escape closes (other keys do not), origin-left hover/focus underline, "Copyright © <year> … ♥ by Component Dock" with the componentdock.com link
- [x] Hero — region "Featured slides", active 900×1200 photo + `bg-black/40` scrim, bordered category tag + h1 headline (Fashion/Model slides), 5000ms auto-advance wrapping around, 2 dots with `aria-current` and brand fill
- [x] Blog grid — region "Blog entries", 8 articles in twin order (600×400 photo alt==heading, uppercase `date · author` meta, Playfair h3, excerpt), `sm:grid-cols-2`, hover zoom
- [x] Pagination — nav "Pagination", labelled prev/next chevrons + 5 page buttons, page 1 `aria-current="page"` with brand fill, exactly one current
- [x] Page composition — `banner` + `main` (hero region, blog region, pagination) + root `min-h-screen bg-white font-sans text-body`
- [x] Metadata and static export — title "Tome — Blog Template" and the Playfair Display + Work Sans stylesheet in `out/index.html`, componentdock.com credit in the exported client bundle (slide-out nav renders only while open), no server-only APIs
- [x] Verification gate — `scripts/verify-app.sh tome` green: tsc 0 errors, eslint 0 errors, vitest 100% coverage, `next build` static export
- [x] `@free-nextjs-templates/ui` used for cn; `'use client'` on exactly `page`, `SlideOutNav`, `HeroSlider`
- [x] Bookkeeping — Libro row (Blog line 272) `[x]`, README status regenerated (228 / 2928, 543 checked lines), PIPELINE.md at iteration 222
