# Template: Herald (News Template)

## Purpose

Herald is a single-page news-portal template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib "Ednews" entry in
TEMPLATES.md (Blog + Bootstrap categories), built under a different name
with the monorepo stack: Next.js App Router + static export, React 19,
Tailwind CSS 4 + TypeScript.

The reference is a classic online-news homepage: a top utility bar
(location/weather + date/time left, social icons right); a middle header
with the `HERALD` wordmark left and a photo-backed ad banner with a white
READ MORE button right; a solid navy bottom-menu nav (10 items, each with a
PAGE 1/PAGE 2 hover dropdown, white underline hover, mobile hamburger); a
breaking-news strip (red BREAKING NEWS tag + headline + search form) on the
navy section; a bento hero grid of four photo cards with dark gradient
overlays and meta rows; a content row with a main column — "TODAY FEATURED"
card followed by six side-thumbnail news cards — and a sidebar — "STAY
CONNECT" social-follower rows (Facebook 2135, Twitter 5176, Google 2244,
RSS 2111), an eight-item "RECENT NEWS" list and a review card with
"Judge Overseeing: 9.2/10"; a navy "FEATURED VIDEO" section with four video
cards (play overlay on hover); a second content row with POLITICS and SPORT
cards (lead image + excerpt + four left-bordered mini headlines) and a 2×2
grid of LIFESTYLE / BUSINESS / CULTURE / TECH cards, plus a sidebar of
MOST READ (6), ARTICLES BY AUTHOR (4), a photo banner card ("REAL ESTATE")
and a NEWSLETTER card (invalid → alert, valid → status); and a navy footer
with a faint dot-map overlay, QUICK LINKS / FEATURED VIDEO / OUR WORK /
RECENT POST columns, a bottom row (wordmark, blurb, radial social icons), a
dark bottom bar (copyright + footer links) and a Component Dock credit.

Brand colors: deep navy `#0C0E68` (primary), nav navy `#0A2D8B`, dark navy
`#050658`, accent red `#E3493D`, link blue `#2458C5`, meta grey `#888888`;
social brand colors FB `#4270E8`, Twitter `#39CBF0`, Google `#F63F39`, RSS
`#EDAA15`. Body font Roboto 14px; headings Encode Sans Expanded. Cards are
white, radius 3px, soft shadow `1px 1px 4px rgba(0,0,0,.10)`; section titles
use a bottom rule (1px line + 80×5px brand underline). Herald recreates that
structure section-for-section with matching layout, colors, typography and
content (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Ednews" — News Website Template
  (source: https://colorlib.com/wp/template/ednews/). Listed in
  TEMPLATES.md under **Blog (60)** (row 260) and **Bootstrap (216)**
  (row 385) — one design listed twice (`ROW-MULTI`), one app standing
  for both rows.
- **Live preview REACHABLE:** `https://preview.colorlib.com/theme/ednews/`
  (HTTP 200, checked this run, `curl -4`). The design tokens and section
  order below come from the verified reference the React twin was built
  from; the React twin (`/root/free-react-templates/apps/herald`) is the
  PRIMARY source for this port.
- **Section order (1:1 as implemented by the React twin):**
  1. `header` banner — `TopBar`: bordered-bottom utility bar, 1200px
     row — location/weather line + date + time left (divided `li`s),
     five labelled social icons right (Facebook, Twitter, Pinterest,
     Google, RSS).
  2. `MiddleHeader`: `HERALD` wordmark link left (4-col), photo-backed
     ad banner right (8-col, 120px min height, black/50 overlay,
     title + subtitle + white READ MORE button).
  3. `NavBar` (`nav` label "Main", `bg-nav`): hamburger toggle
     (`aria-expanded`, Open/Close menu label) + 10 links (HOME …
     FEATURES) each with ChevronDown and a PAGE 1/PAGE 2 dropdown on
     hover/focus-within (white underline `after:` on the item) + the
     mobile slide-down panel (closes on link click).
  4. `BreakingNews` (`section` label "Breaking news", `bg-primary`):
     red `bg-accent` BREAKING NEWS tag, grey headline link, search form
     (`role="search"`, preventDefault submit, labelled input + button).
  5. `HeroGrid` (`section` label "Top stories", `bg-primary`): bento
     grid — two `tall` cards in a `md:col-span-3` column, two short
     cards in `md:col-span-2`, each a background-image link with
     black gradient overlay, uppercase h3 and a `MetaRow`.
  6. Content row 1 (1200px, 8/4): `TodayFeatured` — "TODAY FEATURED"
     card (image, h3, `MetaRow`, excerpt) + six `sideNews` horizontal
     cards (250×250 image left, h4 + meta right); `SidebarOne` —
     "STAY CONNECT" follower rows (4 brand-colored rows with counts),
     "RECENT NEWS" list of eight 100×100 thumbnails, review card with
     the "Judge Overseeing: 9.2/10" link (`text-linkblue`).
  7. `VideoSection` (`section` label "FEATURED VIDEO", `bg-primary`):
     `SectionTitle light` + 4 video cards (image, hover black/40 +
     circular Play overlay, h5 + `MetaRow`).
  8. Content row 2 (8/4): `CategorySection category={politics}` +
     `CategorySection category={sport}` — lead image + h4 + meta +
     excerpt + hairline + four `border-l-2` mini headlines; then
     `CategoryGrid` — 2×2 LIFESTYLE/BUSINESS/CULTURE/TECH cards
     (image, h4, meta, divider, three paragraphs); `SidebarTwo` —
     "MOST READ" (6 items), "ARTICLES BY AUTHOR" (4 avatars + name +
     "Reporter"), photo banner card ("REAL ESTATE" + blurb + READ
     MORE), "NEWSLETTER" card (portrait image, email form; invalid →
     `role="alert"` "Please enter a valid email address."; valid →
     `role="status"` "Thank you for subscribing!" replacing the form).
  9. `Footer` (`contentinfo`): dot-pattern overlay, 4 columns (QUICK
     LINKS ×6, FEATURED VIDEO ×2 thumbs with play circles, OUR WORK
     ×6, RECENT POST ×2), bottom row (`HERALD` wordmark + blurb +
     4 radial social icons), dark `bg-primary-dark` bar (copyright
     "© {year} All rights reserved | This template is made with ♥" +
     9 footer links), and the credit "More templates at Component
     Dock" → `https://www.componentdock.com/`.
- **Design tokens (extracted from the reference stylesheet, ported by
  the React twin):**
  - `--color-primary: #0c0e68` (section bgs, buttons, underlines,
    dropdown hover) · `--color-nav: #0a2d8b` (nav + dropdown bg) ·
    `--color-primary-dark: #050658` (footer bottom bar)
  - `--color-accent: #e3493d` (BREAKING NEWS tag, heart) ·
    `--color-linkblue: #2458c5` (review rating link) ·
    `--color-ash: #888888` (meta text)
  - `--color-fb: #4270e8` · `--color-twtr: #39cbf0` ·
    `--color-gogl: #f63f39` · `--color-rss: #edaa15` (follower rows)
- **Fonts:** Roboto (400/500/700, body) + Encode Sans Expanded
  (400/600/700, headings) — the twin's exact Google Fonts `css2` URL,
  loaded from the root layout `<link>`; original font files are NOT
  copied.
- **Placeholder imagery:** seeded `picsum.photos` only (`herald-*`
  seeds: banner 1, hero 4, featured 1, side 6, recent 8, review 1,
  video 4, politics 5, sport 5, grid 4, most 6, authors 4, side
  banner 1, newsletter 1, footer reuses video/recent); the brand icons
  are inline SVGs in `BrandIcon`, not copied images.

## Requirements

### Feature: Top bar

The template SHALL render the utility top bar with the location/date
lines and the social icons.

#### Scenario: Top bar content

- **GIVEN** the page is loaded
- **WHEN** the top bar renders
- **THEN** it SHALL show the location line, date line and time line as
  divided list items
- **AND** it SHALL show five social links (Facebook, Twitter,
  Pinterest, Google, RSS) with accessible names and inline-SVG
  `BrandIcon`s

### Feature: Middle header

The template SHALL render the wordmark and the photo-backed ad banner.

#### Scenario: Middle header content

- **GIVEN** the page is rendered
- **WHEN** the middle header displays
- **THEN** it SHALL show the `HERALD` wordmark link in the left column
- **AND** the right column SHALL be the banner: background image
  (`herald-banner` seed) with a black/50 overlay, title + subtitle,
  and the white READ MORE button

### Feature: Navbar

The template SHALL render the navy navigation with ten dropdown items
and a working mobile menu.

#### Scenario: Nav links and dropdowns

- **GIVEN** the page is rendered
- **WHEN** the navbar displays
- **THEN** it SHALL list HOME, BUSINESS, SPORT, POLITICS, TRAVEL,
  LIFESTYLE, CULTURE, TECH, VIDEO, FEATURES with a ChevronDown each
- **AND** every item SHALL expose a PAGE 1 and PAGE 2 dropdown link
  visible on hover/focus-within

#### Scenario: Mobile menu toggle

- **GIVEN** the navbar is rendered
- **WHEN** the user presses the hamburger button
- **THEN** `aria-expanded` SHALL become `true`, the label SHALL switch
  to "Close menu" and the mobile panel SHALL list all ten items with
  their dropdown pages
- **AND** pressing it again (or clicking a link) SHALL close the panel
  and reset the label to "Open menu"

### Feature: Breaking news strip

The template SHALL render the breaking-news section with its search
form.

#### Scenario: Breaking news content and search

- **GIVEN** the page is rendered
- **WHEN** the "Breaking news" region displays
- **THEN** it SHALL sit on `bg-primary` with the red `bg-accent`
  BREAKING NEWS tag and the headline link
- **AND** its `role="search"` form SHALL have a labelled search input
  and submit button; submitting SHALL be prevented (no navigation)

### Feature: Hero grid

The template SHALL render the bento hero grid of four photo cards.

#### Scenario: Hero cards

- **GIVEN** the page is rendered
- **WHEN** the "Top stories" region displays
- **THEN** the two `tall` hero cards SHALL sit in the `md:col-span-3`
  column and the two short cards in the `md:col-span-2` column
- **AND** each card SHALL be a link with a `herald-hero-*` background
  image, gradient overlay, uppercase h3 title and a `MetaRow`
  (date, author, comments, views)

### Feature: Today Featured + sidebar one

The template SHALL render the first content row: the main news column
and the connect/recent/review sidebar.

#### Scenario: Today Featured card and side news

- **GIVEN** the page is rendered
- **WHEN** the first content row displays
- **THEN** the main column SHALL show the "TODAY FEATURED" card
  (image, h3 headline, `MetaRow`, excerpt) followed by six
  `sideNews` horizontal cards (250×250 image + h4 + `MetaRow`)
- **AND** it SHALL use the `SectionTitle` treatment (1px line +
  80×5px `bg-primary` underline)

#### Scenario: Sidebar one widgets

- **GIVEN** the first content row renders
- **WHEN** the sidebar displays
- **THEN** it SHALL show the "STAY CONNECT" card with four
  brand-colored follower rows (Facebook 2135, Twitter 5176, Google
  2244, RSS 2111), each with a count and "followers"
- **AND** the "RECENT NEWS" card SHALL list eight items (100×100
  thumbnail + h5 + meta)
- **AND** the review card SHALL show its image, h4, meta and the
  "Judge Overseeing: 9.2/10" link in `text-linkblue`

### Feature: Featured video

The template SHALL render the navy video section.

#### Scenario: Video cards

- **GIVEN** the page is rendered
- **WHEN** the "FEATURED VIDEO" region displays
- **THEN** it SHALL sit on `bg-primary` with a light `SectionTitle`
  and four video cards
- **AND** each card SHALL have a circular Play overlay revealed on
  hover plus an h5 title and a white `MetaRow`

### Feature: Category sections + grid + sidebar two

The template SHALL render the second content row with POLITICS, SPORT,
the 2×2 category grid and the second sidebar.

#### Scenario: Category sections

- **GIVEN** the page is rendered
- **WHEN** the second content row displays
- **THEN** the POLITICS and SPORT cards SHALL each show a lead image,
  h4 headline, `MetaRow`, excerpt, a hairline divider and four
  `border-l-2` mini headlines with meta
- **AND** the LIFESTYLE / BUSINESS / CULTURE / TECH cards SHALL form
  a 2×2 grid (image, h4, meta, divider, three paragraphs)

#### Scenario: Sidebar two widgets

- **GIVEN** the second content row renders
- **WHEN** its sidebar displays
- **THEN** it SHALL show "MOST READ" (six 100×100 items) and
  "ARTICLES BY AUTHOR" (four 90×90 avatars with name + "Reporter")
- **AND** the photo banner card SHALL show the REAL ESTATE title,
  blurb and READ MORE button over a dark overlay
- **AND** the NEWSLETTER card SHALL show the portrait image, blurb,
  email form and SUBSCRIBE NOW button

#### Scenario: Newsletter states

- **GIVEN** the newsletter card is rendered
- **WHEN** the user submits an invalid email
- **THEN** a `role="alert"` SHALL show "Please enter a valid email
  address." and no confirmation SHALL appear
- **AND** when the user submits a valid email, a `role="status"` SHALL
  show "Thank you for subscribing!" in place of the form

### Feature: Footer

The template SHALL render the navy footer with its four columns,
bottom row, dark bar and Component Dock credit.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer renders
- **THEN** it SHALL show the QUICK LINKS (6), FEATURED VIDEO (2 video
  thumbs with play circles), OUR WORK (6) and RECENT POST (2 thumbs)
  columns
- **AND** the bottom row SHALL show the `HERALD` wordmark, the blurb
  and four radial social icons

#### Scenario: Bottom bar and credit

- **GIVEN** the footer renders
- **WHEN** the dark `bg-primary-dark` bar displays
- **THEN** it SHALL read "Copyright © {year} All rights reserved |
  This template is made with ♥" (red heart icon)
- **AND** it SHALL show the nine footer links
- **AND** the credit line SHALL link "Component Dock" to
  `https://www.componentdock.com/`

### Feature: Page composition

The template SHALL compose all sections in one page with the standard
landmarks and the document title via `metadata`.

#### Scenario: Full page render

- **GIVEN** the app is rendered
- **WHEN** the page loads
- **THEN** TopBar + MiddleHeader + NavBar SHALL sit in the banner
  landmark, BreakingNews → HeroGrid → content row 1 → VideoSection →
  content row 2 in main, and the footer in contentinfo
- **AND** `metadata.title` SHALL be "Herald — News Template"
- **AND** `metadata.description` SHALL describe the template and name
  Next.js

#### Scenario: Static export validity

- **GIVEN** `next.config.mjs` and the app source
- **WHEN** the build runs
- **THEN** `output: 'export'` SHALL produce `out/index.html`
- **AND** the export SHALL contain the title, the Roboto + Encode Sans
  Expanded stylesheet, `componentdock.com` and every `herald-*` picsum
  seed present in the source
- **AND** no server-only API or dynamic route SHALL be used

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/herald/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/herald/` is inspected
- **THEN** none SHALL contain the source site's name, domain, source
  template name or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] The page composes header (TopBar + MiddleHeader + NavBar) → main
      (BreakingNews, HeroGrid, content row 1, VideoSection, content
      row 2) → footer in that DOM order, in banner/main/contentinfo
      landmarks.
- [x] TopBar shows the three divided utility lines and the five
      labelled socials.
- [x] MiddleHeader shows the `HERALD` wordmark and the READ MORE ad
      banner with the `herald-banner` image.
- [x] NavBar lists the ten items with per-item PAGE 1/PAGE 2 dropdowns
      and the hamburger toggling `aria-expanded` + Open/Close label +
      mobile panel that closes on link click.
- [x] BreakingNews renders the accent tag, headline and prevented
      search form.
- [x] HeroGrid renders two tall + two short cards with gradient
      overlays and `MetaRow`s.
- [x] TodayFeatured renders the feature card + six side cards;
      SidebarOne renders STAY CONNECT (4 rows with counts), RECENT
      NEWS (8) and the review card with the 9.2/10 link.
- [x] VideoSection renders four cards with the hover play overlay.
- [x] POLITICS + SPORT cards (lead + excerpt + 4 minis) and the 2×2
      LIFESTYLE/BUSINESS/CULTURE/TECH grid render.
- [x] SidebarTwo renders MOST READ (6), ARTICLES BY AUTHOR (4), the
      REAL ESTATE banner and the NEWSLETTER alert/status states.
- [x] Footer renders the four columns, the wordmark/blurb/social
      bottom row, the dark copyright bar and the Component Dock
      credit.
- [x] Design tokens live in `@theme` (primary `#0c0e68`, nav
      `#0a2d8b`, primary-dark `#050658`, accent `#e3493d`, linkblue
      `#2458c5`, ash `#888888`, fb/twtr/gogl/rss) with the
      `@layer base` body rule; Roboto + Encode Sans Expanded load via
      Google Fonts `<link>` in the root layout.
- [x] All images are seeded picsum placeholders (`herald-*`); brand
      icons are inline SVGs; no assets copied from the original.
- [x] Static export configured: `next.config.mjs` has
      `output: 'export'`, `postcss.config.mjs` uses
      `@tailwindcss/postcss`, `globals.css` has explicit `@source`
      lines for the app root and `packages/ui/src`.
- [x] 100% Vitest coverage on `apps/herald`
      (lines/functions/branches/statements).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in
      this spec, TEMPLATES.md and the commit text
- [x] `npx openspec validate --specs` passes and
      `scripts/verify-app.sh herald` is green (typecheck + lint +
      100 % coverage + static-export build)

## Port deltas (Next.js vs. the React twin)

- `document.title = 'Herald — News Template'` effect in `App.tsx`
  → the root layout's `metadata` export, which the static export
  writes into `out/index.html`; the twin's `index.html` meta
  description moves to `metadata.description` verbatim, with "React"
  → "Next.js".
- `index.html` Google Fonts `<link>` (Roboto 400/500/700 + Encode Sans
  Expanded 400/600/700) → the same `<link>` in `src/app/layout.tsx`'s
  `<head>` (`next/font` not used — its loader does not run under
  vitest).
- `src/main.tsx` entry + `App` wrapper → `src/app/page.tsx`. `App`
  holds only the title effect, so `page.tsx` stays a server component;
  no shared state crosses component boundaries.
- Hash anchors `href="#"` stay plain anchors (no router involved), so
  no `next/link` conversion is needed; there is no react-router usage
  to convert.
- `'use client'` on exactly 3 files with state/handlers (`NavBar` —
  mobile menu state, `BreakingNews` — search submit handler,
  `SidebarTwo` — newsletter form state); `layout.tsx`, `page.tsx` and
  the static components (`TopBar`, `MiddleHeader`, `HeroGrid`,
  `TodayFeatured`, `SidebarOne`, `VideoSection`, `CategorySection`,
  `CategoryGrid`, `Footer`, `MetaRow`, `SectionTitle`, `BrandIcon`)
  stay server components (the footer's `new Date().getFullYear()`
  runs at build time under static export).
- Vite `src/index.css` → `src/app/globals.css` with the Tailwind v4
  `@source` lines (app root + `packages/ui/src`), `@theme` tokens and
  the `@layer base` body rule ported unchanged; the `injectUiSource()`
  plugin is dropped (the `@source` lines replace it).
- `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
  `HeroGrid`, `MetaRow`, `SectionTitle`).
- `App.test.tsx` → `page.test.tsx` (composition + landmarks + key
  headings + Component Dock credit) + `layout.test.tsx` (title
  asserted against `metadata`, description, fonts `<link>`, children
  in body); the fifteen component tests ported 1:1. `src/test/
setup.ts` = the twin's (jest-dom + in-memory `localStorage`
  polyfill).
