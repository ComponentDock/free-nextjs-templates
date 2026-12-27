# Template: Newswire (News / Editorial Template)

## Purpose

Newswire is a single-page editorial news landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Meranda" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router with static
export + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Meranda" — news/editorial template
  (source: https://colorlib.com/wp/template/meranda/).
- **Demo DOM analyzed:** https://preview.colorlib.com/theme/meranda/
  (HTTP 200, 35.2 KB response). Screenshot:
  `meranda-free-template.jpg` (preview image in TEMPLATES.md).
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/newswire`
  — already implemented this design faithfully; ported section-for-section.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/newswire-<n>/<w>/<h>`); icons → lucide-react
  (menu, search, chevrons, arrow, send, star) + inline SVG brand glyphs
  (facebook/twitter/instagram); Cabin + B612 Mono via Google Fonts `<link>`
  in the root layout; no assets copied.

- **Structure (1:1, section order from the twin):**
  1. `header` (sticky, `top-0 z-40 bg-white`) — two bands:
     - **TopBar** — brand "Newswire" → `#top` (hover accent), mobile
       hamburger toggle (`aria-expanded`, Open/Close menu labels, Menu ↔ X),
       desktop social list (3 inline-SVG icons) + pill search form
       (`role="search"`, sr-only "Search" label, placeholder "Search...",
       round submit button) and a mobile `nav aria-label="Mobile"` panel
       (uppercase mono links, Home in accent, closes on link click).
     - **Navbar** — `nav aria-label="Main"` desktop-only
       (`hidden lg:block`, `font-mono`, bottom border): 8 uppercase links,
       Home `aria-current="page"` with accent underline, others muted with
       hover accent underline.
  2. **HeroCarousel** `section aria-label="Featured stories"` —
     `lg:grid-cols-2` soft panel: 900×600 photo left; right column with
     accent caption "Editor's Pick", h2 headline, excerpt, PostMeta.
     Controls: 3 dash dots (`aria-label="Go to slide N"`, active `bg-accent`)
     - round Previous/Next slide buttons; index wraps modulo 3.
  3. **EditorsPick** `section aria-label="Editor's Pick"` — SectionTitle
     heading + `lg:grid-cols-2`: large 600×400 card (h3, excerpt, PostMeta)
     and a list of 3 smaller rows (h3 + PostMeta).
  4. **TrendingList** `section aria-label="Trending stories"` — SectionTitle
     "Trending" + numbered 01–04 post entries (gray `#cccccc` numeral,
     h3, PostMeta) + accent "See All Trends" link with arrow icon.
  5. **FeaturedPost** `section aria-label="Featured post"` — full-width
     `bg-soft` `lg:grid-cols-2` half panel: 900×600 photo + h2 headline
     and PostMeta.
  6. **CategoryColumns** `section aria-label="Category news"` —
     `lg:grid-cols-2` Politics and Business columns; each SectionTitle +
     3 rows of 120×90 thumb + h3 + PostMeta.
  7. **RecentNews** `section aria-label="Recent news"` — SectionTitle
     "Recent News" + 4 post rows; the first row carries an accent
     "Editor's Pick" caption above its h3.
  8. **PopularPosts** `section aria-label="Popular posts"` — SectionTitle
     "Popular Posts" + numbered 01–04 entries + accent "See All Popular"
     link with arrow icon.
  9. **Pagination** `nav aria-label="Pagination"` — numbered links 1–4,
     page 1 `aria-current="page"` (ink), others `#b3b3b3` with hover ink.
  10. **Subscribe** `section aria-label="Newsletter Subscribe"` (`bg-soft`,
      centered, `max-w-3xl`) — h2 "Newsletter Subscribe", pill email input
      (sr-only "Email address" label, placeholder "Enter your email",
      `aria-invalid` / `aria-describedby` on error) + round dark send button;
      invalid → `role="alert"` "Please enter a valid email address.", valid →
      `role="status"` "Thanks for subscribing — watch your inbox." and the
      input clears.
  11. **Footer** — centered copyright bar: "Copyright © <year> All rights
      reserved | This template is made with ♥ by Component Dock" (credit →
      `https://www.componentdock.com/`, hover accent). Year at build time.

- **PostMeta:** "Author in Category · Jun 14 • 3 min read" with author and
  category as accent-hover links and a decorative star icon.

- **Design tokens (from the twin's `src/index.css`):** accent lime
  `#8bc34a`, ink `#000000`, body `#808080`, soft `#f8f9fa`, line `#dee2e6`,
  primary scale keyed to the accent; fonts **Cabin** (`--font-sans`) and
  **B612 Mono** (`--font-mono`) via the twin's exact Google Fonts `<link>`;
  body 15px/400; pill inputs & buttons radius 30px.

Newswire lives in `apps/newswire` and uses shared components from
`packages/ui` (Button, cn).

## Requirements

### Requirement: Top bar

The system SHALL render a top bar with the site name, social icons, a search
form, a mobile menu toggle, and a mobile navigation panel.

#### Scenario: Top bar content

- **GIVEN** the Newswire page is rendered
- **WHEN** the page loads
- **THEN** a link with the text "Newswire" SHALL point to `#top`
- **AND** the social links Facebook, Twitter and Instagram SHALL be present
- **AND** a search form (`role="search"`) SHALL contain a search input with
  placeholder "Search..." and a submit button labelled "Search"

#### Scenario: Search submit does not navigate

- **GIVEN** the top bar search form is rendered
- **WHEN** the user types into the search input and submits the form
- **THEN** the input value SHALL be preserved and the page SHALL NOT
  navigate away

#### Scenario: Mobile menu

- **GIVEN** the top bar is rendered
- **WHEN** the user presses the hamburger toggle
- **THEN** a `nav` labelled "Mobile" SHALL open listing all nav links with
  Home styled in the accent color
- **AND** `aria-expanded` SHALL be "true" while open
- **AND** clicking a link SHALL close the panel and restore the toggle label

### Requirement: Main navigation

The system SHALL render a desktop navigation bar with all section links and
the Home link marked as the current page.

#### Scenario: Navbar content

- **GIVEN** the Newswire page is rendered
- **WHEN** the page loads
- **THEN** a `nav` labelled "Main" SHALL render links Home, Categories,
  Politics, Business, Health, Design, Sport and Contact
- **AND** every link SHALL be uppercase
- **AND** Home SHALL carry `aria-current="page"` with the accent underline;
  the other links SHALL not

### Requirement: Hero carousel

The system SHALL render a featured-stories carousel with a large slide
(photo, caption, headline, excerpt, meta) and dot / prev / next controls.

#### Scenario: First slide content

- **GIVEN** the hero carousel is rendered
- **WHEN** the page loads
- **THEN** the caption "Editor's Pick" SHALL be visible
- **AND** the first slide's headline (level 2), excerpt and author link
  SHALL render
- **AND** the slide image SHALL use the `newswire-hero-1` picsum seed

#### Scenario: Arrow navigation wraps

- **GIVEN** the carousel shows slide 1
- **WHEN** the user presses "Next slide" three times
- **THEN** slides 2, 3 and then 1 SHALL be shown in order
- **AND** pressing "Previous slide" SHALL go back to slide 3

#### Scenario: Dot navigation

- **GIVEN** the carousel is rendered
- **WHEN** the user clicks "Go to slide 2"
- **THEN** the second slide's headline SHALL show
- **AND** the clicked dot SHALL have the accent background class and the
  first dot SHALL not

### Requirement: Editor's Pick section

The system SHALL render an Editor's Pick section with a large post card and
a list of smaller post rows.

#### Scenario: EditorsPick content

- **GIVEN** the Editor's Pick section is displayed
- **WHEN** the page loads
- **THEN** an h2 heading "Editor's Pick" SHALL show
- **AND** the main post's headline, excerpt and exactly one image SHALL render
- **AND** each of the three smaller rows SHALL show its headline and author
  link

### Requirement: Trending list

The system SHALL render a Trending section of numbered post entries with a
"See All Trends" accent link.

#### Scenario: Trending content

- **GIVEN** the Trending section is displayed
- **WHEN** the page loads
- **THEN** an h2 heading "Trending" SHALL show
- **AND** the numbers 01–04 SHALL appear, one per post
- **AND** every trending post headline SHALL render
- **AND** a "See All Trends" link SHALL carry the accent text class

### Requirement: Featured post panel

The system SHALL render a standalone half-photo featured post panel.

#### Scenario: FeaturedPost content

- **GIVEN** the featured post panel is displayed
- **WHEN** the page loads
- **THEN** an h2 with the featured post's headline SHALL show
- **AND** its author link SHALL render
- **AND** the image SHALL have an empty alt and a src containing the
  `newswire-featured` seed

### Requirement: Category columns

The system SHALL render Politics and Business category columns, each with a
heading and three post rows.

#### Scenario: CategoryColumns content

- **GIVEN** the category section is displayed
- **WHEN** the page loads
- **THEN** h2 headings "Politics" and "Business" SHALL show
- **AND** each column SHALL render all three of its post headlines with
  author links
- **AND** the section SHALL contain one thumbnail image per post (6 total)

### Requirement: Recent news

The system SHALL render a Recent News section whose first row carries an
"Editor's Pick" caption.

#### Scenario: RecentNews content

- **GIVEN** the Recent News section is displayed
- **WHEN** the page loads
- **THEN** an h2 heading "Recent News" SHALL show
- **AND** exactly one "Editor's Pick" caption SHALL appear (on the first row)
- **AND** every recent post SHALL render its headline and author link

### Requirement: Popular posts list

The system SHALL render a Popular Posts section of numbered entries with a
"See All Popular" accent link.

#### Scenario: PopularPosts content

- **GIVEN** the Popular Posts section is displayed
- **WHEN** the page loads
- **THEN** an h2 heading "Popular Posts" SHALL show
- **AND** the numbers 01–04 SHALL appear, one per post
- **AND** every popular post headline SHALL render
- **AND** a "See All Popular" link SHALL carry the accent text class

### Requirement: Pagination

The system SHALL render a numbered pagination navigation with page 1 marked
current.

#### Scenario: Pagination content

- **GIVEN** the page is rendered
- **WHEN** the pagination is displayed
- **THEN** a `nav` labelled "Pagination" SHALL contain links 1, 2, 3, 4
- **AND** link 1 SHALL carry `aria-current="page"` and link 2 SHALL not

### Requirement: Newsletter subscribe

The system SHALL render a subscribe band with a labelled email input and a
round send button.

#### Scenario: Valid subscription

- **GIVEN** the subscribe form is rendered
- **WHEN** the user types a valid email and presses Send
- **THEN** a `role="status"` message "Thanks for subscribing — watch your
  inbox." SHALL appear
- **AND** the input SHALL clear

#### Scenario: Invalid email

- **GIVEN** the subscribe form is rendered
- **WHEN** the user submits an empty or malformed email
- **THEN** a `role="alert"` error mentioning "valid email" SHALL appear
- **AND** no success message SHALL appear
- **AND** the input SHALL carry `aria-invalid="true"`

### Requirement: Footer

The system SHALL render a footer crediting Component Dock with the current
year.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show "Copyright © <year> All rights reserved" with the
  build-time year
- **AND** an anchor to `https://www.componentdock.com/` SHALL be named
  "Component Dock"

### Requirement: Page composition

The system SHALL compose all sections into one page with banner, main and
contentinfo landmarks and a `metadata` title.

#### Scenario: Full page render

- **GIVEN** the Newswire app is rendered
- **WHEN** the page loads
- **THEN** the sticky header SHALL sit in the banner landmark with the
  "Newswire" link and the "Main" navigation
- **AND** the main landmark SHALL contain the headings Editor's Pick,
  Trending, Politics, Business, Recent News, Popular Posts and Newsletter
  Subscribe plus the Pagination navigation
- **AND** the footer SHALL sit in the contentinfo landmark with the
  copyright line
- **AND** `metadata.title` SHALL be "Newswire — News Template"

#### Scenario: Static export

- **GIVEN** the app builds with `output: 'export'`
- **WHEN** `npm run build` completes
- **THEN** `out/index.html` SHALL exist and contain the title "Newswire —
  News Template", the Cabin/B612 Mono stylesheet, the componentdock.com
  credit and the app's seeded picsum image URLs

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/newswire/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/newswire/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Newswire — News Template", description from
   the twin's `index.html` with "React" → "Next.js"); asserted by
   `layout.test.tsx` instead of `App.test.tsx`'s `document.title`.
2. `index.html` Google Fonts `<link>` (B612 Mono 400/700 + Cabin
   400/500/600/700) → root layout `<head>`; `layout.test.tsx` asserts the
   stylesheet link.
3. Vite `src/index.css` → `src/app/globals.css` with `@import 'tailwindcss'`
   - `@source` for the app root and `packages/ui/src`, the twin's
     `@custom-variant dark`, `@theme` tokens 1:1 (accent `#8bc34a`, ink
     `#000000`, body `#808080`, soft `#f8f9fa`, line `#dee2e6`, the primary
     scale, Cabin `--font-sans`, B612 Mono `--font-mono`) and the `@layer
base` body rule.
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → `header` (TopBar + Navbar) → `main`
   (HeroCarousel, EditorsPick, TrendingList, FeaturedPost, CategoryColumns,
   RecentNews, PopularPosts, Pagination, Subscribe) → `Footer`. All
   `href="#top"` anchors stay plain `<a>` (no router).
5. `'use client'` on exactly 3 files — `TopBar` (menu + query state),
   `HeroCarousel` (slide index), `Subscribe` (form state); `page`,
   `layout`, `Navbar`, `EditorsPick`, `TrendingList`, `FeaturedPost`,
   `CategoryColumns`, `RecentNews`, `PopularPosts`, `Pagination`, `Footer`,
   `PostMeta`, `SectionTitle`, `BrandIcon` stay server components (footer
   year at build time).
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button`, `cn`).
7. Tests: `App.test.tsx` splits into `layout.test.tsx` (metadata + font
   stylesheet + lang) and `page.test.tsx` (composition/landmark assertions
   plus a white-shell check); component tests port 1:1.
8. Build gate: `npm run build` runs `next build` with static export
   (`output: 'export'`), verified by `scripts/verify-app.sh newswire`.
9. Package name `@free-react-templates/newswire` →
   `@free-nextjs-templates/newswire`; no react-router anywhere.
10. Static export constraints: no server-only APIs, no dynamic routes;
    images are plain `<img>` with `images.unoptimized: true`.

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx tsc --noEmit`)
- [x] Lint clean (`npx eslint .` → 0 errors)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for the app
- [x] Build succeeds (`npm run build -w @free-nextjs-templates/newswire`,
      static export produces `out/index.html`)
- [x] Section order matches the React twin 1:1 (TopBar → Navbar →
      HeroCarousel → EditorsPick → TrendingList → FeaturedPost →
      CategoryColumns → RecentNews → PopularPosts → Pagination → Subscribe
      → Footer)
- [x] Design tokens from the twin used in `@theme` (accent lime #8bc34a,
      ink #000, body #808080, soft #f8f9fa, Cabin + B612 Mono, 15px body)
- [x] Hero carousel dots + prev/next wrap modulo 3; numbered lists 01–04;
      pagination page 1 current
- [x] Placeholder images are seeded picsum (no copied assets); icons from
      lucide-react / inline SVG for brands
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] BOTH TEMPLATES.md Meranda lines (276, 2289) marked `[x]` after
      bookkeeping
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
