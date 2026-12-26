# Template: Ledger (Blog Template)

## Purpose

Ledger is a single-page editorial blog/magazine template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
"Daren" entry in TEMPLATES.md (Blog + Bootstrap categories), built under a
different name with the monorepo stack: Next.js App Router + static export,
React 19, Tailwind CSS 4 + TypeScript.

The reference is a light magazine landing page: a white wordmark navbar with
a focus-expanding search field, a two-panel photographic hero whose white
overlay cards carry a red uppercase category eyebrow and a serif headline,
a three-story feature row, a three-card category grid with white category
chips sitting on the image edge, a five-row post list with a four-widget
sidebar ("LOADING MORE" beneath it), and a near-black three-column footer
with a newsletter form. The brand accent is vivid red (`#ef1313`);
headings are Source Serif Pro serif, body is Open Sans. Ledger recreates
that structure section-for-section with matching layout, colors,
typography and content (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Daren" — Blog / Bootstrap HTML Template
  (source: https://colorlib.com/wp/template/daren/). Listed in
  TEMPLATES.md under **Blog (60)** (row 257) and **Bootstrap (216)**
  (row 376) — one design listed twice (`ROW-MULTI`), one app standing
  for both rows.
- **Live preview REACHABLE:** `https://preview.colorlib.com/theme/daren/`
  (HTTP 200, re-checked this run). The design tokens and section order
  below were measured from the live preview stylesheet
  (`theme/daren/css/style.css`) and the TEMPLATES.md screenshot
  (`daren-free-template.jpg`) — the same verified reference the React
  twin was built from; the React twin
  (`/root/free-react-templates/apps/ledger`) is the PRIMARY source for
  this port.
- **Section order (1:1 from the preview DOM, as implemented by the React
  twin):**
  1. Header (white, static — no scroll listener): text wordmark
     "Ledger." left (serif bold), centered desktop nav — Home (active,
     red), Archive, Category, Contact, Pages (dropdown: Single blog /
     elements, revealed on hover or focus-within) —, right cluster:
     search input that expands from zero width on focus
     (placeholder "Search here", `2px solid #ffe4e4` border on
     `#fafafa`), three social icons (Facebook, Twitter, Instagram,
     desktop only), burger (mobile only) opening a stacked panel with
     the primary links plus the Pages entries.
  2. Hero band (`section` "Featured story"): two cover-cropped
     photograph panels side by side (36 % / 63.5 % on desktop, 400 px
     tall stacked on mobile), each with a white overlay card — panel 1
     card centered bottom (max-width 490 px, padding 45 px), panel 2
     card anchored bottom-right so its headline clips at the section
     edge. Card: red 11 px uppercase eyebrow "Creative & Design",
     serif headline, byline "By Michal / March 30 , 2019".
  3. Feature row: three photograph-beside-text blocks, each with red
     eyebrow, serif 18 px title, byline and the comment/like/share
     icon row above a `#ecf0f2` hairline; the middle block stacks its
     text above the image on `md+`.
  4. Divider: `5px` `#ffe4e4` bar, width-clamped (1110 px, max 90 %),
     rendered twice (between feature/category and category/list bands).
  5. Category grid: three cards — image with a white category chip on
     its bottom edge (`border-top-right-radius: 10px`, padding
     15 px 30 px, 11 px uppercase red text), byline, serif title, icon
     row.
  6. Post list + sidebar: five horizontal rows (square thumbnail left
     with a red-bottom chip, `1px solid #e9ecee` bordered text column
     with byline, serif title, icon row), then a centered red
     "LOADING MORE" button with a trailing arrow. Sidebar (right rail,
     340 px): **Search Objects** (input on `#f9f9ff` + 50 px square
     red button), **Popular Feeds** (three thumbnail rows),
     **Categories** (six links with counts), **Popular Tags** (five
     serif chips). Every widget title sits over the red 15 × 4 px /
     40 × 1 px underline pair.
  7. Footer (`#111516`): three columns — **About Me**, **Contact us**
     (home + headphone glyph rows), **Newsletter** (email field with a
     49 px square red arrow button) — then the copyright bar separated
     by `1px solid #41404f`, crediting Component Dock.
- **Design tokens (extracted from the reference stylesheet):**
  - Brand: **`#ef1313`** vivid red — eyebrows, chips, buttons, hover
    fills, widget-title underline pair, footer icons/links. Tint
    `#ffe4e4` (divider bars, search border).
  - Text: `#2a2a2a` ink (nav links, headlines, titles), `#2f373d`
    heading (global headings), `#8a8a8a` meta (bylines), `#888888`
    muted (icon rows, tag links), `#0a0a0a` author span.
  - Surfaces: `#ffffff` canvas/cards/chips, `#fafafa` dropdown/search
    fill, `#f9f9ff` sidebar search fill, `#e9ecee` list-card border,
    `#ecf0f2` icon-row hairline.
  - Footer: `#111516` canvas, `#41404f` copyright rule, `#8f8f8f`
    copy, `#3b3f40` newsletter input border, `#999999` input text.
- **Fonts:** Open Sans (body/meta/buttons/inputs) + Source Serif Pro
  (headings, nav links, titles) — loaded from Google Fonts via the
  root layout `<link>` (the twin's exact `css2` URL); original font
  files are NOT copied.
- **Placeholder imagery:** seeded `picsum.photos` only
  (`ledger-banner-1/2`, `ledger-feature-1…3`, `ledger-category-1…3`,
  `ledger-list-1…5`, `ledger-feed-1…3`); the wordmark is the text
  "Ledger.", not a copied logo image.

## Requirements

### Feature: Header and navigation

The template SHALL render the white wordmark navbar with the five
primary entries, the Pages dropdown, the focus-expanding search field
and the social icons.

#### Scenario: Navigation entries

- **GIVEN** the page is loaded at a desktop width
- **WHEN** the header is displayed
- **THEN** it SHALL show the wordmark "Ledger." and the links Home,
  Archive, Category, Contact, Pages
- **AND** Home SHALL be rendered in the brand red as the active entry
- **AND** every entry SHALL be an in-page anchor (no external
  navigation)

#### Scenario: Pages dropdown

- **GIVEN** the header is displayed
- **WHEN** the user hovers or focuses within the "Pages" entry
- **THEN** it SHALL reveal "Single blog" and "elements" in a white
  `#fafafa` panel
- **AND** the entries SHALL also be present in the mobile menu panel

#### Scenario: Search field

- **GIVEN** the header is displayed at a desktop width
- **WHEN** the user focuses the search input
- **THEN** it SHALL grow from zero width to `w-44` and take focus
- **AND** its border SHALL be `2px solid #ffe4e4` on a `#fafafa` fill
- **AND** the magnifier glyph SHALL sit beside the field

#### Scenario: Social icons

- **GIVEN** the header is displayed at a desktop width
- **WHEN** it renders
- **THEN** it SHALL show three social icons (Facebook, Twitter,
  Instagram) in `#2a2a2a`, each with an accessible name
- **AND** they SHALL be hidden below the `lg` breakpoint

#### Scenario: Mobile menu

- **GIVEN** the viewport is narrower than the desktop breakpoint
- **WHEN** the user activates the menu toggle
- **THEN** `aria-expanded` SHALL toggle `false` → `true` → `false`
- **AND** the stacked panel SHALL show the primary links plus the
  Pages entries
- **AND** activating any panel link SHALL close the panel

#### Scenario: Static header

- **GIVEN** the page is scrolled to any position
- **WHEN** the header renders
- **THEN** it SHALL stay in normal document flow (no sticky/scroll
  listener), matching the reference

### Feature: Hero band

The template SHALL render two side-by-side photographic panels, each
carrying a white overlay card with the red eyebrow, the serif headline
and the byline.

#### Scenario: Two panels

- **GIVEN** the hero band is displayed
- **WHEN** it renders
- **THEN** it SHALL show two cover-cropped photographs side by side
  with no gutter (36 % / 63.5 % columns on desktop, stacked at 400 px
  on mobile)
- **AND** the second panel's card SHALL be anchored to its bottom-right
  so the headline clips at the section edge on desktop

#### Scenario: Overlay card anatomy

- **GIVEN** a hero panel is displayed
- **WHEN** its card renders
- **THEN** it SHALL show a white `#fff` card with `45px` padding
- **AND** the eyebrow SHALL be "Creative & Design" in 11 px uppercase
  `#ef1313`
- **AND** the headline SHALL be the panel's serif title in `#2a2a2a`
- **AND** the byline SHALL read "By Michal / March 30, 2019" with the
  author name in `#0a0a0a`

### Feature: Feature row

The template SHALL render three photograph-and-text feature blocks with
eyebrow, title, byline and the comment/like/share row.

#### Scenario: Three feature blocks

- **GIVEN** the feature row is displayed
- **WHEN** it renders at a desktop width
- **THEN** it SHALL show three blocks, each a photograph beside a text
  column
- **AND** each eyebrow SHALL be 11 px uppercase `#ef1313` and each
  title serif `#2a2a2a` at 18 px

#### Scenario: Icon row

- **GIVEN** a feature block is displayed
- **WHEN** its meta area renders
- **THEN** it SHALL show "2 Comment", "0 Like" and "Share" in 13 px
  grey text
- **AND** a `1px solid #ecf0f2` rule SHALL separate them from the
  byline above

#### Scenario: Middle block stacks text first

- **GIVEN** the viewport is at the `md` breakpoint or wider
- **WHEN** the middle feature block renders
- **THEN** its text column SHALL precede its image in the DOM
- **AND** the outer blocks SHALL keep image-first order

### Feature: Band divider

The template SHALL separate the bands with the brand-tint rule.

#### Scenario: Divider rule

- **GIVEN** the page renders the two dividers
- **WHEN** each divider renders
- **THEN** it SHALL be a `5px` tall bar in `#ffe4e4`
- **AND** its width SHALL be 1110 px, clamped to a maximum of 90 %
- **AND** exactly two SHALL appear on the page

### Feature: Category grid

The template SHALL render three category cards whose white chip sits on
the bottom edge of the image.

#### Scenario: Card anatomy

- **GIVEN** the category grid is displayed
- **WHEN** the cards render
- **THEN** each card SHALL show its photograph with a white chip
  reading its category in 11 px uppercase `#ef1313`
- **AND** the chip SHALL carry `border-top-right-radius: 10px` and
  `padding: 15px 30px`
- **AND** the title below SHALL be serif with the comment/like/share
  row

### Feature: Post list and Load More

The template SHALL render a five-row post list with a "LOADING MORE"
control beneath it.

#### Scenario: List rows

- **GIVEN** the post-list band is displayed
- **WHEN** it renders
- **THEN** it SHALL show five rows, each with a square photograph, a
  category chip (bottom-left, `border-top-left-radius: 10px`), a serif
  title, a byline and the comment/like/share row
- **AND** the text column SHALL carry a `1px solid #e9ecee` border

#### Scenario: Load more control

- **GIVEN** five rows are visible
- **WHEN** the "LOADING MORE" control renders
- **THEN** it SHALL be a red `#ef1313` button with white capitalized
  text and a trailing arrow icon
- **AND** activating it SHALL not navigate away from the page

### Feature: Sidebar widgets

The template SHALL render four sidebar widgets in the documented order,
each titled with the brand underline pair.

#### Scenario: Widget order

- **GIVEN** the sidebar is displayed
- **WHEN** it renders
- **THEN** it SHALL show Search Objects, Popular Feeds, Categories and
  Popular Tags in that order
- **AND** each title SHALL carry the `15 × 4px` and `40 × 1px`
  `#ef1313` rules beneath it

#### Scenario: Search widget

- **GIVEN** the search widget is displayed
- **WHEN** the user types and submits
- **THEN** the input SHALL sit on a light fill with placeholder
  "Search Keyword"
- **AND** the submit control SHALL be a `50px`-wide square red button
  with no radius
- **AND** the submission SHALL be handled in-page (never a navigation)
  and the typed query SHALL be preserved

#### Scenario: Popular feeds, categories, tags

- **GIVEN** the sidebar is displayed
- **WHEN** those three widgets render
- **THEN** Popular Feeds SHALL list three thumbnail rows with title
  and byline
- **AND** Categories SHALL list six category links with counts
- **AND** Popular Tags SHALL show Nature, business, tech, News and html
  as chips on white

### Feature: Footer and newsletter

The template SHALL render the near-black three-column footer with the
newsletter form and the Component Dock attribution.

#### Scenario: Column content

- **GIVEN** the page is scrolled to the footer
- **WHEN** the footer renders on `#111516`
- **THEN** it SHALL show About Me, Contact us (address and phone
  blocks) and Newsletter
- **AND** the copyright bar SHALL be separated by `1px solid #41404f`
- **AND** the footer SHALL link to https://www.componentdock.com/
  labelled "Component Dock"

#### Scenario: Newsletter form

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits
- **THEN** the submission SHALL be handled in-page (never a
  navigation) and the typed address SHALL be preserved

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/ledger/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/ledger/` is inspected
- **THEN** none SHALL contain the source site's name, domain, source
  template name or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] The seven bands render in the DOM order above: header, hero,
      feature row, divider, category grid, divider, post list +
      sidebar, footer.
- [x] Header shows the wordmark "Ledger.", the five entries with Home
      active in red, the Pages dropdown (hover/focus-within), the
      focus-expanding search field and three social icons.
- [x] Header stays in normal flow (no sticky/scroll listener).
- [x] Hero renders two gutters-free panels with white 45px-padded
      cards; the second card clips at the bottom-right on desktop.
- [x] Eyebrows are 11 px uppercase `#ef1313`; card titles are
      Source Serif Pro in `#2a2a2a`.
- [x] Dividers are `5px` `#ffe4e4`, width-clamped to 1110 px / max
      90 %, exactly two on the page.
- [x] Category chips are white with `#ef1313` 11 px uppercase text,
      `padding: 15px 30px`, `border-top-right-radius: 10px`.
- [x] Post list shows five rows with the `#e9ecee` bordered text
      column; "LOADING MORE" is a red button with a trailing arrow.
- [x] Sidebar shows the four widgets in order with the red underline
      pair; the search button is a 50px square with no radius.
- [x] Footer is `#111516` with the `#41404f` copyright rule; the
      newsletter submit is handled in-page.
- [x] Tokens live in `@theme` (`#ef1313`, `#ffe4e4`, `#2a2a2a`,
      `#2f373d`, `#8a8a8a`, `#888888`, `#0a0a0a`, `#fafafa`,
      `#f9f9ff`, `#e9ecee`, `#ecf0f2`, `#111516`, `#41404f`,
      `#8f8f8f`, `#999999`; Open Sans + Source Serif Pro) and are
      consumed through Tailwind classes.
- [x] Fonts (Open Sans + Source Serif Pro) load via Google Fonts
      `<link>` in the root layout; no font or image assets copied from
      the original.
- [x] All images are seeded picsum placeholders
      (`picsum.photos/seed/ledger-<n>/<w>/<h>`); the wordmark is the
      text "Ledger.".
- [x] Static export configured: `next.config.mjs` has
      `output: 'export'`, `postcss.config.mjs` uses
      `@tailwindcss/postcss`, `globals.css` has explicit `@source`
      lines for the app root and `packages/ui/src`.
- [x] 100% Vitest coverage on `apps/ledger`
      (lines/functions/branches/statements).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in
      this spec, TEMPLATES.md and the commit text
- [x] `npx openspec validate --specs` passes and
      `scripts/verify-app.sh ledger` is green (typecheck + lint +
      100 % coverage + static-export build)

## Port deltas (Next.js vs. the React twin)

- `document.title` effect in `App.tsx` → the root layout's `metadata`
  export (`title: 'Ledger — Blog Template'`), which the static export
  writes into `out/index.html`; the twin's `index.html` meta
  description moves to `metadata.description` verbatim, with "React" →
  "Next.js".
- `index.html` Google Fonts `<link>` (Open Sans ital+wght 400/600/700
  - 400 italic, Source Serif Pro 400/600/700) → the same `<link>` in
    `src/app/layout.tsx`'s `<head>` (`next/font` not used — its loader
    does not run under vitest).
- `src/main.tsx` entry + `App` wrapper → `src/app/page.tsx`. `App`
  holds only the title effect, so `page.tsx` stays a server component;
  no shared state crosses component boundaries.
- Hash anchors `href="#"` stay plain anchors (no router involved), so
  no `next/link` conversion is needed; there is no react-router usage
  to convert.
- `'use client'` on exactly 3 files with state or form handlers
  (`Header` — menu/search state, `Sidebar` — search submit, `Footer` —
  newsletter submit); `layout.tsx`, `page.tsx` and the static sections
  (`Banner`, `FeaturedPosts`, `BorderDivider`, `CategoryGrid`,
  `PostList`, `PostIconRow`, `BrandIcon`) stay server components.
- Vite `src/index.css` → `src/app/globals.css` with the Tailwind v4
  `@source` lines (app root + `packages/ui/src`), `@theme` and the
  `@layer base` body rule ported unchanged; `injectUiSource()` plugin
  dropped (the `@source` lines replace it).
- `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
  `Header`, `Banner`, `FeaturedPosts`).
- `App.test.tsx` → `page.test.tsx` (composition + Component Dock
  credit) + `layout.test.tsx` (title via `metadata`, description,
  fonts `<link>`, children in body); the ten component tests and
  `data.test.ts` ported 1:1. `src/test/setup.ts` = the twin's
  (jest-dom + in-memory `localStorage` polyfill).
