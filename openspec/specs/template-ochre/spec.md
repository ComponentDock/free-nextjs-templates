# Template: Ochre (Blog Template)

## Purpose

Ochre is a single-page lifestyle/fashion blog template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Lifeleck" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router (static
export) + React 19 + Tailwind CSS 4 + TypeScript.

Ochre recreates the ColorLib "Lifeleck" free lifestyle blog template — a
minimalist white blog aesthetic with a rust-orange accent: a white sticky
header (serif wordmark, centered nav, search + dark toggle + social icons,
mobile menu), a three-column banner with overlapping white text cards, a
two-column blog grid of eight posts with the same overlapping card
pattern, a right sidebar (search, Categories, Popular Feeds, Subscribe), a
centered orange Load More button with plain-text pagination, a full-width
Instagram-style strip of six tiles with hover overlays, and a light-gray
four-widget footer with the Component Dock copyright.

## Design reference (replication findings)

- **Original:** ColorLib "Lifeleck" — lifestyle blog template (source:
  https://colorlib.com/wp/template/lifeleck/). TEMPLATES.md has TWO copies
  of this item (Blog line 273, Bootstrap line 443 — mark BOTH `[x]` when
  done; the React pipeline maps both rows to `apps/ochre`). Source page
  re-checked HTTP 200 this iteration (`curl -4`, 125,469 B).
- **Preview URL:** `https://preview.colorlib.com/theme/lifeleck/`
  (re-checked HTTP 200 this iteration, `curl -4`, 34,398 B). Cross-checked
  against the TEMPLATES.md screenshot (`lifeleck-free-template.jpg`). The
  demo brands itself "Lifeleck"; our recreation uses the NEW name **Ochre**
  (a natural earth pigment — the design's rust-orange `#fc4600` accent).
- **Section order (1:1):** Sticky white header — serif "Ochre" wordmark
  (link to `#top`), centered nav Home/Archive/Category/Contact (Home
  `aria-current="page"`, hover `bg-soft` + brand text), right cluster:
  search icon button (labelled "Search"), dark-mode toggle (`aria-label`
  "Toggle dark mode", Moon/Sun icon, `.dark` on `<html>` persisted to
  `localStorage['ochre-theme']`), four social icon links (Facebook, X,
  Instagram, Pinterest — inline-SVG BrandIcon) behind a left border, and a
  mobile hamburger (`aria-expanded`, "Open menu"/"Close menu" labels) that
  opens a mobile nav panel (labelled "Mobile") closing on link click. →
  Banner (region "Featured posts"): 3 seeded photos (700×520) each with an
  overlapping centered white card (`-mt-16`, `max-w-[320px]`) carrying an
  orange category line, an Lora h2 title (link to `#top`, hover brand) and
  a gray "Posted on …" date. → `main` content grid
  (`max-w-6xl grid gap-14 lg:grid-cols-3`): left `lg:col-span-2` blog grid
  (region "Blog posts", `sm:grid-cols-2`, 8 posts — 640×420 photo, card
  `-mt-10` `max-w-[300px]`, orange category, Lora h3, date), centered
  Load More (`ButtonLink`, `bg-brand` → hover `bg-ink`), pagination (nav
  "Pagination": Previous `aria-disabled="true"` `tabIndex={-1}`, pages 1–3
  with 1 `aria-current="page"` in brand, Next); right sidebar (region
  "Sidebar": search widget on `bg-soft` with input + brand submit button,
  Categories with the 3px×2rem brand underline bar and six links, Popular
  Feeds with three 90×90 thumbs + h4 + date, Subscribe widget on `bg-soft`
  with email input + arrow button). → Social strip (region "Instagram"):
  six 300×300 tiles, hover zoom + `bg-black/40` overlay with the Instagram
  glyph, each link labelled "Instagram tile N". → Footer (`bg-soft`,
  `py-16`): four widget columns (About Us, Contact Info, Important Link,
  Newsletter with email form) with 2px×2rem brand underline headings, then
  a bordered copyright bar "Copyright © <year> Ochre. All rights reserved
  | This template is made with ♥ by Component Dock" (filled brand Heart,
  Component Dock linked to `https://www.componentdock.com/`) plus the four
  social links.
- **Design tokens extracted from the React pipeline's measured stylesheet,
  carried over 1:1:** brand orange **`#fc4600`** (category lines, Load
  More / submit buttons, underline bars, hover accents; + full primary
  scale so shared `Button`/`ButtonLink` render brand orange), dark
  **`#2a2a2a`** (headings, pagination links, button hover), body gray
  **`#888888`**, muted `#999999`, line `#eeeeee`, soft/footer `#f7f7f7`.
  Type — **Lora** (body + headings, `--font-sans`/`--font-display`) +
  **Cardo** (secondary serif, `--font-serif`), via Google Fonts `<link>`
  (Cardo 400/700 + 400 italic, Lora 400/500/600/700).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/ochre-<n>/<w>/<h>` — 3 banner + 8 posts + 3 feeds +
  6 social tiles = 20 seeds); icons → lucide-react (Search, Moon, Sun,
  Menu, X, ArrowRight, Heart) + inline-SVG BrandIcon for the four social
  glyphs; no assets copied. Copy taken from the React twin (it already
  paraphrased the demo).

Ochre lives in `apps/ochre` and uses shared components from `packages/ui`
(ButtonLink, cn).

## Next.js port deltas (vs the React twin `apps/ochre`)

1. Vite `document.title` `useEffect` in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Ochre — Blog Template").
2. `index.html` description meta (…built with React…) → `metadata`
   description with "React" → "Next.js"; `index.html` Google Fonts
   `<link>` (Cardo 400/700 + 400 italic, Lora 400–700) → `<head>` links
   in the root layout.
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'`,
   `@source` for the app root and `packages/ui`, `@custom-variant dark`,
   the `@theme` tokens ported 1:1 — brand/primary scale, ink, body,
   muted, line, soft + the Lora/Cardo font vars — and the `@layer base`
   body rule).
4. `App.tsx` JSX → `src/app/page.tsx` (SERVER component — no state is
   shared across sections: `Navbar` owns its own menu + dark state)
   composing `Navbar` → `main` (Banner → content grid with BlogGrid +
   LoadMore + Pagination + Sidebar → SocialConnect) → `Footer`,
   byte-identical tree.
5. react-router / hash routing: none in the twin — `#top` anchors stay
   plain `<a>` elements (static-export safe).
6. `'use client'` on exactly 1 file: `Navbar` (menu + dark state, the
   `localStorage` lazy initializer guarded with
   `typeof window !== 'undefined' &&` for static-export prerendering — the
   `aegis`/`coverly` precedent, since the twin reads `window.localStorage`
   unguarded; the `<html>.dark` effect keeps unmount cleanup).
   `page`, `layout`, `Banner`, `BlogGrid`, `LoadMore`, `Pagination`,
   `Sidebar`, `SocialConnect`, `Footer`, `BrandIcon` stay server
   components (Footer's copyright year computes at build time).
7. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`ButtonLink`
   in `LoadMore`, `cn` in `Pagination`).
8. Vitest: `environment: 'jsdom'`, `oxc.jsx.runtime: 'automatic'` (the
   app tsconfig sets `jsx: "preserve"` for Next.js), setup file = the
   twin's (jest-dom + in-memory Storage polyfill).
9. Coverage excludes are framework-generated only (`**/*.d.ts`, `**/*.css`,
   config and test files) — documented in the root `vitest.config.ts`;
   every source file is covered by tests.
10. Build: `npm run build --workspace @free-nextjs-templates/ochre` runs
    `next build` with `output: 'export'` → `apps/ochre/out/index.html`;
    `images: { unoptimized: true }` (no image optimizer on static export).
11. The React twin's `App.test.tsx` `document.title` assertion →
    `src/app/layout.test.tsx` asserting `metadata.title` + the font
    stylesheet; `App.test.tsx`'s composition / dark-toggle / mobile-menu
    assertions → `src/app/page.test.tsx`.

## Requirements

### Requirement: Header with logo, navigation, search and social icons

The system SHALL render a white sticky header with the site name, a
centered link list, a search icon button, a dark-mode toggle and social
icon links.

#### Scenario: Header content

- **GIVEN** the Ochre page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the site name "Ochre" linked to `#top`
- **AND** it SHALL show links Home, Archive, Category, and Contact (Home
  marked `aria-current="page"`)
- **AND** it SHALL show a search icon button with an accessible label
- **AND** it SHALL show social icon links (Facebook, X, Instagram,
  Pinterest) and a hamburger labelled "Open menu" with `aria-expanded`

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle (label "Toggle dark
  mode")
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the preference SHALL persist to `localStorage['ochre-theme']`
  ("dark"/"light") and the toggle SHALL reflect the current mode

### Requirement: Banner posts

The system SHALL render three banner image posts, each with an overlapping
white card containing a category, a title, and a date.

#### Scenario: Banner content

- **GIVEN** the page is rendered
- **WHEN** the banner section (region "Featured posts") is displayed
- **THEN** it SHALL show three banner posts
- **AND** each post SHALL show a category line ("Fashion / Life style"),
  a title and a "Posted on" date line
- **AND** each post's photo SHALL carry the title as alt text and its
  seeded URL SHALL contain the post's seed

### Requirement: Blog grid

The system SHALL render a two-column grid of eight blog posts, each with
an image and an overlapping white card with a category, a title, and a
date.

#### Scenario: Post entries

- **GIVEN** the page is rendered
- **WHEN** the blog grid (region "Blog posts") is displayed
- **THEN** it SHALL show eight posts in a two-column grid
  (`sm:grid-cols-2`)
- **AND** each post SHALL show a category, an h3 title and a date with a
  seeded photo whose alt text equals the title

### Requirement: Sidebar

The system SHALL render a sidebar with a search form, a Categories list,
a Popular Feeds list, and a Subscribe form.

#### Scenario: Sidebar widgets

- **GIVEN** the page is rendered
- **WHEN** the sidebar (region "Sidebar") is displayed
- **THEN** it SHALL show a search input with a submit button
- **AND** it SHALL show a "Categories" heading with six category links
- **AND** it SHALL show a "Popular Feeds" heading with three feed items
  (thumb, h4 title, date)
- **AND** it SHALL show a "Subscribe" heading with an email input and a
  subscribe button

### Requirement: Load more button and pagination

The system SHALL render a centered "Load More" button and plain-text
pagination below the grid.

#### Scenario: More content controls

- **GIVEN** the blog grid is displayed
- **WHEN** the area below the grid is inspected
- **THEN** a "Load More" link button SHALL be visible pointing at `#top`
- **AND** pagination links (Previous, 1, 2, 3, Next) SHALL be visible
  with Previous `aria-disabled="true"` and page 1 `aria-current="page"`

### Requirement: Social connect strip

The system SHALL render a full-width strip of six image tiles with
Instagram-style hover overlays.

#### Scenario: Social tiles

- **GIVEN** the page is rendered
- **WHEN** the social connect section (region "Instagram") is displayed
- **THEN** it SHALL show six square image tiles
- **AND** each tile SHALL expose an accessible Instagram label ("Instagram
  tile N")

### Requirement: Footer

The system SHALL render a light-gray footer with four widget columns and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer (`contentinfo`) is displayed
- **THEN** it SHALL show widget headings About Us, Contact Info,
  Important Link, and Newsletter
- **AND** it SHALL show a copyright line naming Ochre with a filled
  brand Heart and the Component Dock link

### Requirement: Page composition and metadata

The system SHALL export a statically-renderable page composing header,
banner, content grid (posts + sidebar), social strip and footer, and
SHALL declare its title through Next.js metadata.

#### Scenario: Landmarks and composition

- **GIVEN** the Ochre page is rendered
- **WHEN** the DOM is inspected
- **THEN** it SHALL contain a `banner` header, a `main` landmark holding
  the banner region, blog region, pagination nav, Instagram region and
  sidebar, and a `contentinfo` footer
- **AND** the page root SHALL carry `min-h-screen bg-white font-sans
text-body dark:bg-gray-900` with the Lora stack

#### Scenario: Metadata and static export

- **GIVEN** the app is built with `output: 'export'`
- **WHEN** `npm run build --workspace @free-nextjs-templates/ochre`
  completes
- **THEN** `apps/ochre/out/index.html` SHALL contain the title "Ochre —
  Blog Template" and the Google Fonts stylesheet for Lora and Cardo
- **AND** the export SHALL contain the componentdock.com credit and all
  20 `ochre-*` seeded image URLs (some seeds of client-rendered chrome
  may live in the exported JS chunks)
- **AND** the export SHALL contain no server-only APIs or dynamic routes

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer. The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: Verification checklist

The template SHALL pass the per-app verification gate before shipping.

#### Scenario: Gate passes

- **GIVEN** the `apps/ochre` workspace is implemented
- **WHEN** `scripts/verify-app.sh ochre` runs
- **THEN** typecheck, eslint, vitest with 100% line/function/branch/
  statement coverage, and the production static-export build SHALL all
  pass
- **AND** the app SHALL import ButtonLink/cn from
  `@free-nextjs-templates/ui` (knip-style guard: no duplicate local
  copies)
- **AND** at bookkeeping, BOTH TEMPLATES.md Lifeleck rows (Blog line 273,
  Bootstrap line 443) SHALL be `[x]` and `README.md` status counts SHALL
  be regenerated (229 / 2928, 545 checked lines)

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/ochre/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/ochre/` is inspected (excluding
  `node_modules`, `.next`, `out`)
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`
  branded "Component Dock"

## Verification checklist

- [x] `apps/ochre` exists with package name `@free-nextjs-templates/ochre`
- [x] Fonts Lora (400–700) + Cardo (400/700 + 400 italic) via Google
      Fonts `<link>` in the root layout
- [x] Brand orange `#fc4600`, dark `#2a2a2a`, body `#888888`, line
      `#eeeeee`, soft `#f7f7f7` defined in `@theme`
- [x] Section order matches the reference 1:1 (header → banner (3) →
      blog grid (8, 2-col) + sidebar (search/categories/feeds/subscribe)
      → load more + pagination → social strip (6 tiles) → footer (4
      widgets))
- [x] Overlapping white card pattern on banner and post cards
- [x] Dark mode toggle persists to `localStorage['ochre-theme']` with
      `typeof window` guard for static-export prerendering
- [x] Per-app gate passes: `scripts/verify-app.sh ochre` (typecheck +
      lint + 100% coverage tests + build)
- [x] `npx openspec validate --specs` passes for this spec
- [x] TEMPLATES.md: mark BOTH Lifeleck copies (lines 273 and 443) `[x]`
      and README status regenerated (229 / 2928, 545 checked lines)
- [x] Commit text states: source template (ColorLib Lifeleck), preview
      URL, design tokens, what differs (rename, picsum placeholders)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit text
- [x] `'use client'` on exactly one file (`Navbar`); page and layout stay
      server components
