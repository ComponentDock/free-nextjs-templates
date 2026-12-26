# Template: Savory (Food Blog Template)

## Purpose

Savory is a single-page food-blog landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Bueno" website template design (see TEMPLATES.md), built under
a different name with the monorepo stack: Next.js (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Bueno" — food/blog template
  (source: https://colorlib.com/wp/template/bueno/).
- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/savory` (section-for-section port source).
- **Screenshot cross-check:** TEMPLATES.md preview
  `bueno-free-template.jpg` — dark photo-overlay top bar with social icons and
  a search field, white centered header (serif wordmark + uppercase tagline),
  centered uppercase nav row, full-width hero carousel with a white framed
  overlay card (uppercase tag, serif title, uppercase date / author),
  3-up category cards with a white label panel over the photo bottom,
  alternating image/text big-post rows, 2+1 column layout (post grid beside a
  sidebar with an ad box and a Recent Posts widget), 10-tile Instagram strip,
  minimal white footer with a centered copyright line.
- **Section order (1:1):** TopBar (social icons left + search form right over
  a dark photo overlay) → Navbar (hamburger left, centered serif wordmark
  "Savory" + uppercase "Food Blog" tagline, "Login / Register" link right →
  centered nav row: Home, About Us, Pages, Recipes ▾, Blog, Contact) →
  `main`: Hero carousel (4 slides, white double-frame overlay card, Prev /
  Next buttons) → CategoryCards (3 cards) → BigPosts (2 alternating rows) →
  PostGrid (9 cards, `lg:col-span-2`) beside Sidebar (Advertisement box +
  Recent Posts ×5) → InstagramFeed (10 tiles) → TrendingPanel (right-hand
  slide-in panel opened by the navbar hamburger: "Trending Posts" + 6 rows) →
  Footer (white, centered copyright with a brand heart + footer nav + "More
  templates at Component Dock" credit).
- **Design tokens (from the twin's `src/index.css`, measured from the
  original stylesheet):** brand sage **#b0c364** (preloader bg, buttons, tags,
  hovers, selection), darker variant **#a3b65a**, nav-link ink **#404040**,
  post meta **#7a7a7a**, trending panel bg **#dadfe5**, footer text
  **#666666**. Fonts: **Montserrat** (body, the only family in the original
  style.css) + **Playfair Display** (logo wordmark and post titles).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/savory-<n>/<w>/<h>` plus the `savory-topbar` overlay
  seed); icons → lucide-react (Menu, ChevronDown, Search, X, ArrowLeft,
  ArrowRight) + an inline-SVG `SocialIcons` component for the four social
  brands; Montserrat + Playfair Display via Google Fonts `<link>` in
  `layout.tsx`; brand colors in `@theme`; the logo rendered as styled text
  "Savory"; the preloader overlay, hero autoplay, Recipes dropdown and the
  slide-in trending panel are real interactive behaviour ported 1:1; no
  assets copied.
- **Copy notes:** post titles/dates/authors are carried over verbatim from
  the twin ("Chicken Salad", "July 11, 2018", "Julia Stiles", …). The footer
  credit line reads "More templates at Component Dock" →
  `https://www.componentdock.com/` (AGENTS.md rule 5).

Savory lives in `apps/savory` and uses shared components from `packages/ui`
(`ButtonLink` in BigPosts, `cn` in TrendingPanel).

## Requirements

### Requirement: TopBar (social header)

The system SHALL render a dark photo-overlay bar above the header with
social links on the left and a search form on the right.

#### Scenario: TopBar content

- **GIVEN** the Savory page is rendered
- **WHEN** the top bar is displayed
- **THEN** it SHALL render as a region labelled "Social header" with a
  dark photo background overlay
- **AND** it SHALL show social icon links for Pinterest, Facebook, Twitter
  and Instagram on the left

#### Scenario: Search form

- **GIVEN** the top bar is rendered
- **WHEN** the user types into the search field
- **THEN** the field SHALL be a searchbox labelled "Search" with a
  "Submit search" button
- **AND** submitting the form SHALL NOT navigate away (the typed value
  stays in the field)
- **AND** a "Clear search" button SHALL appear while the field is
  non-empty and empty it when clicked

### Requirement: Navigation bar

The system SHALL render a white header with a hamburger that opens the
trending panel, the site wordmark, a Login / Register link and a centered
nav row with a Recipes dropdown.

#### Scenario: Header content

- **GIVEN** the Savory page is rendered
- **WHEN** the header loads
- **THEN** it SHALL render in the banner landmark with the serif wordmark
  "Savory" linking to `#home` and the uppercase tagline "Food Blog"
- **AND** a "Login / Register" link SHALL be shown (hidden below `sm`)
- **AND** a hamburger button labelled "Open trending panel" SHALL call the
  panel opener when clicked

#### Scenario: Nav links and Recipes dropdown

- **GIVEN** the navigation row is rendered (hidden below `md`)
- **WHEN** the page loads
- **THEN** it SHALL list links Home, About Us, Pages, Recipes, Blog and
  Contact (anchors derived from the label, e.g. `#about-us`)
- **AND** the Recipes item SHALL be a button with `aria-expanded` and
  `aria-controls="recipes-mega-menu"` toggling a dropdown that lists
  Recipe, Bread, Breakfast, Meat, Fastfood, Salad and Soup
- **AND** clicking a dropdown link SHALL close the dropdown
- **AND** clicking outside the menu (mousedown elsewhere) SHALL close it

### Requirement: Hero carousel

The system SHALL render a full-width hero carousel with a framed overlay
card and prev/next controls.

#### Scenario: Slide content

- **GIVEN** the hero is rendered
- **WHEN** the first slide is displayed
- **THEN** it SHALL show a full-width image with a white double-bordered
  centered card containing an uppercase brand-coloured tag, a serif title,
  and an uppercase date / "By <author>" meta row
- **AND** the first slide SHALL be "Chicken Salad" / "Healthy Food" /
  "July 11, 2018" / "By Julia Stiles"

#### Scenario: Slide navigation

- **GIVEN** the hero is rendered
- **WHEN** the user clicks "Next slide" or "Previous slide"
- **THEN** the carousel SHALL advance one slide and wrap around at both
  ends (4 slides)
- **AND** the carousel SHALL auto-advance every 5000 ms and stop when the
  component unmounts

### Requirement: Category cards

The system SHALL render three category cards with an image and a white
label panel.

#### Scenario: Category display

- **GIVEN** the category section is rendered
- **WHEN** the cards are displayed
- **THEN** it SHALL show three cards — "Healthy Food", "Organic Cuisine"
  and "Vegetarian Food" — each with an image, the tag "The Best" and a
  serif title in a white panel over the photo bottom
- **AND** hovering the card SHALL turn the panel brand-coloured with white
  text

### Requirement: Big post rows

The system SHALL render two large image/text post rows, alternating sides.

#### Scenario: Big post content

- **GIVEN** the big posts section is rendered
- **WHEN** the rows are displayed
- **THEN** each row SHALL show an image, an uppercase brand tag, a serif
  title, an uppercase date / author meta row, an excerpt and a "Read More"
  button
- **AND** the second row SHALL mirror the first (`md:flex-row-reverse`) so
  the image sits on the opposite side

### Requirement: Post grid and sidebar

The system SHALL render a two-column content area: a post grid spanning
two thirds and a sidebar.

#### Scenario: Post grid

- **GIVEN** the post grid is rendered
- **WHEN** the grid is displayed
- **THEN** it SHALL render nine `article` cards, each with a hover-zoom
  image, an uppercase tag, a serif title (hover → brand) and an uppercase
  date / author meta row

#### Scenario: Sidebar

- **GIVEN** the sidebar is rendered
- **WHEN** the page loads
- **THEN** it SHALL render as a complementary landmark labelled "Sidebar"
  with an Advertisement box (label + placeholder image)
- **AND** a "Recent Posts" widget listing five rows of thumbnail + title +
  uppercase date

### Requirement: Instagram feed

The system SHALL render a full-width strip of ten square Instagram tiles.

#### Scenario: Instagram tiles

- **GIVEN** the Instagram section is rendered
- **WHEN** the strip is displayed
- **THEN** it SHALL render ten image tiles, each wrapped in a link with an
  accessible name matching its alt text ("Instagram post of …")

### Requirement: Trending panel

The system SHALL render a right-hand slide-in panel of trending posts,
opened by the navbar hamburger and closed by its close button or Escape.

#### Scenario: Panel open/close

- **GIVEN** the page is rendered
- **WHEN** the user clicks "Open trending panel"
- **THEN** the panel (complementary, "Trending posts panel") SHALL slide
  in and no longer be `aria-hidden`
- **AND** clicking "Close trending panel" SHALL slide it back out
  (`aria-hidden="true"`)
- **AND** pressing Escape while open SHALL call the close handler; other
  keys SHALL NOT

#### Scenario: Panel content

- **GIVEN** the panel is open
- **WHEN** its content is displayed
- **THEN** it SHALL show the heading "Trending Posts" and six trending
  post rows (thumbnail + tag + serif title + uppercase date / author)

### Requirement: Preloader

The system SHALL show a full-screen brand-coloured preloader overlay that
removes itself after 1.5 seconds.

#### Scenario: Preloader lifecycle

- **GIVEN** the page first renders
- **WHEN** the overlay is shown
- **THEN** it SHALL render `role="status"` with "Cooking in progress..",
  a brand background and the pot animation dots
- **AND** after 1500 ms it SHALL be removed from the DOM
- **AND** unmounting before the timeout SHALL clear the timer (no late
  state update)

### Requirement: Page composition

The system SHALL compose all sections in a single page with landmarks and
page metadata.

#### Scenario: Full page render

- **GIVEN** the Savory app is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be in the banner landmark, all content in the
  main landmark, and the footer in the contentinfo landmark
- **AND** the page SHALL export metadata with the title "Savory — Food
  Blog Template"

#### Scenario: Footer content

- **GIVEN** the footer is rendered
- **WHEN** it is displayed
- **THEN** it SHALL show the centered copyright line with the current year
  and a brand-coloured heart
- **AND** footer nav links Home, Recipes, About Us, Blog and Contact

### Requirement: Static export validity

The app SHALL build with `output: 'export'` into `out/` with no
server-only APIs, no dynamic routes, and plain `<img>` elements
(`images.unoptimized`).

#### Scenario: Static export

- **GIVEN** `npm run build` runs for `apps/savory`
- **WHEN** the build completes
- **THEN** `apps/savory/out/index.html` SHALL exist
- **AND** the exported HTML SHALL contain `<title>Savory — Food Blog
Template</title>` and a link to `https://www.componentdock.com/`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/savory/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/savory/` is inspected (excluding
  `node_modules`, `.next`, `out`)
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title = 'Savory — Food Blog
Template'` effect is dropped → `metadata.title` (+ `metadata.description`
   copied verbatim from the twin's `index.html` with "React" → "Next.js").
2. Montserrat + Playfair Display via Google Fonts `<link>` tags in the App
   Router `layout.tsx` `<head>` (the twin's exact URL; `next/font` not used
   — its loader does not run under vitest).
3. All navigation is same-page `#` anchors, so no `next/navigation` /
   `next/link` is needed (plain `<a>`).
4. `'use client'` on exactly 6 files: `page` (the twin's `App` held the
   `panelOpen` state shared by Navbar + TrendingPanel — the `apps/embark`
   precedent), `Navbar`, `TopBar`, `Hero`, `Preloader`, `TrendingPanel`;
   the remaining components, `layout` stay server components.
5. `src/index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines, the `@theme` tokens and the `@layer base` rules ported unchanged
   (no `@custom-variant dark` — the twin has no dark mode).
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`ButtonLink`
   in BigPosts, `cn` in TrendingPanel).
7. No `localStorage`; `src/test/setup.ts` = jest-dom only (the twin's is
   identical).
8. `App.test.tsx` → `src/app/page.test.tsx` (composition + attribution;
   the title assertion moves to `src/app/layout.test.tsx` against the
   `metadata` export) + the twelve component tests ported 1:1.
9. Vite configs (`vite.config.ts`, `injectUiSource`) do not exist here —
   the Next app uses `next.config.mjs` (`output: 'export'`,
   `images.unoptimized`) + `postcss.config.mjs` (`@tailwindcss/postcss`).
10. Static export requires no server-only APIs; images are plain `<img>`
    tags pointing at seeded picsum URLs.

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-savory`.
- [x] `scripts/verify-app.sh savory` (typecheck + lint + 100% coverage
      tests + static-export build) passes before push.
- [x] Section order matches the reference 1:1: top bar → navbar → hero
      carousel → category cards → big posts → post grid + sidebar →
      Instagram feed → trending panel → footer.
- [x] Brand tokens (`#b0c364` sage, `#a3b65a` deep sage, ink `#404040`,
      meta `#7a7a7a`, panel `#dadfe5`, footer text `#666666`) are in
      `@theme` and used via Tailwind classes.
- [x] Fonts Montserrat + Playfair Display loaded via Google Fonts
      `<link>`; no font or image assets copied from the original.
- [x] All images are seeded picsum placeholders
      (`picsum.photos/seed/savory-<n>/<w>/<h>`).
- [x] Static export builds: `apps/savory/out/index.html` exists with
      `<title>Savory — Food Blog Template</title>`.
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit message.
- [x] TopBar — region "Social header" with four social links and a
      working search form (submit keeps the value, clear empties it).
- [x] Navigation bar — banner with "Savory" wordmark + "Food Blog"
      tagline, Login / Register link, six nav links, Recipes dropdown with
      seven categories closing on selection and on outside click.
- [x] Hero carousel — first slide content, prev/next wrap-around, 5000 ms
      autoplay that stops on unmount.
- [x] Category cards — three cards with image, tag and serif title.
- [x] Big post rows — two rows with tag/title/meta/excerpt/Read More and
      the mirrored second row.
- [x] Post grid and sidebar — nine `article` cards; sidebar with
      Advertisement box and Recent Posts (5 rows).
- [x] Instagram feed — ten linked square tiles.
- [x] Trending panel — slide-in with aria-hidden toggling, close button
      and Escape handling, six trending rows.
- [x] Preloader — sage overlay with "Cooking in progress.." removed after
      1500 ms, timer cleared on unmount.
- [x] Page composition — banner / main / contentinfo landmarks and
      `metadata.title` "Savory — Food Blog Template".
