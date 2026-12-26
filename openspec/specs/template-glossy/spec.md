# Template: Glossy (Megazine Template)

## Purpose

Glossy is a single-page magazine template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib "Eden" entry in
TEMPLATES.md (Blog + Bootstrap + Photography categories), built under a
different name with the monorepo stack: Next.js App Router + static
export, React 19, Tailwind CSS 4 + TypeScript.

The reference is a clean white magazine: a tall header-top bar (social
icons left, centered `Glossy.` wordmark, search/About/Subscribe right),
a white navbar with coral active/hover links, a Blog hover dropdown and
a round dark-mode toggle; an asymmetric featured grid (one large card,
one centered card, two stacked small cards); an "Editor Picks" area
with a featured card, two horizontal rows and a full-width ad banner;
a light-pink `#fbf1f2` "Travel News" section with a video post carrying
a circular white play button and comment/like/view counts plus two
horizontal side cards; two "Fashion News" blocks (a 3-column card grid
and a 2-column latest-news grid); and a four-widget footer (About Us,
Contact Info, Important Link, Newsletter with invalid/success states)
above a copyright bar crediting Component Dock with four social icons.
Typography is Josefin Sans (headings) + Open Sans (body), the accent is
coral `#ff7a7f`. Glossy recreates that structure section-for-section
with matching layout, colors, typography and content (no ColorLib assets
copied).

## Design reference (replication findings)

- **Original:** ColorLib "Eden" — Free Magazine Website Template
  (source: https://colorlib.com/wp/template/eden/). Listed in
  TEMPLATES.md under **Blog (60)** (row 259), **Bootstrap** (row 384)
  and **Photography** (row 2278) — one design listed three times
  (`ROW-MULTI`), one app standing for all three rows.
- **Live preview REACHABLE:** `https://preview.colorlib.com/theme/eden/`
  (HTTP 200, checked this run, `curl -4`). The design tokens and section
  order below come from the verified reference the React twin was built
  from; the React twin (`/root/free-react-templates/apps/glossy`) is the
  PRIMARY source for this port.
- **Section order (1:1 as implemented by the React twin):**
  1. `header` banner — `HeaderTop`: bordered-bottom bar, 1200px grid
     (social links Facebook/Twitter/Instagram/Skype/Vimeo left with
     accessible labels, centered `Glossy.` display wordmark, right
     cluster: Search icon link + About + Subscribe), 100px line-height
     on `md`.
  2. `Navbar` (`nav` label "Main"): 6 links (Home active coral,
     Categories, Archive, Blog with ChevronDown dropdown → Blog, Blog
     Details on hover/focus-within, Latest news, Contact us) + round
     36px dark-mode toggle (`aria-label` "Toggle dark mode",
     `aria-pressed`, Moon/Sun icon) that flips the `dark` class on
     `<html>`.
  3. `main` → `FeaturedGrid` (`section` label "Featured posts"): 12-col
     grid — `featuredLarge` card (`lg:col-span-5`, 760×520 image),
     `featuredCenter` (`lg:col-span-4`, `text-center`, 600×520), and
     the two `featuredStacked` cards stacked (`lg:col-span-3`,
     420×250).
  4. `EditorPicks` (`section` label "Editor Picks"): `SectionHeading`
     (h3 + 70×2px coral underline + subtitle) → 12-col grid with the
     featured card (`lg:col-span-6`) and two `variant="horizontal"`
     rows (420×300) → full-width ad banner link "Advertisement"
     (`glossy-ad` 1200×150 image).
  5. `TravelNews` (`section` label "Travel News", `bg-blush`
     `#fbf1f2`): heading → 12-col grid: left `lg:col-span-7` video
     article (`glossy-travel-video` 800×450 image, 70px white round
     play button labelled "Play video", coral uppercase category,
     h4 title, MessageCircle/Heart/Eye counts "05 comment" / "0 like"
     / "1k view"), right `lg:col-span-5` two horizontal side cards
     (420×260).
  6. `FashionNews` (`section` label "Fashion News"): heading → 3-col
     grid of `fashionPosts` (variant `card`, 500×340); second block —
     same heading again → 2-col grid of the four `latestPosts`
     (horizontal, 420×260).
  7. `Footer` (`contentinfo`, border-t): 4-col widget grid — About Us
     (blurb + `Glossy.` display link), Contact Info (Address/Phone/
     Email rows), Important Link (5 links), Newsletter (intro + email
     input + round coral Subscribe button; invalid → `role="alert"`
     "Please enter a valid email address."; valid → `role="status"`
     "Thank you for subscribing!" replacing the form) → bottom bar
     "© {year} All rights reserved | This template is made with ♥ by
     Component Dock" → `https://www.componentdock.com/` + 4 socials
     (Facebook, Twitter, Dribbble, Linkedin).
- **Design tokens (extracted from the reference stylesheet, ported by
  the React twin):**
  - `--color-brand: #ff7a7f` (coral — categories, nav active/hover,
    card-title hover, buttons, footer links, underline)
  - `--color-heading: #33353b` (headings) · `--color-body: #797979`
    (body text)
  - `--color-blush: #fbf1f2` (Travel News background)
  - `--color-borderline: #e8edf1` (header/footer borders) ·
    `--color-inputborder: #f0e9ff` (newsletter input) ·
    `--color-metagray: #999999` (meta text)
- **Fonts:** Josefin Sans (400/600/700) + Open Sans (400/600/700 +
  400 italic) — the twin's exact Google Fonts `css2` URL, loaded from
  the root layout `<link>`; original font files are NOT copied.
- **Placeholder imagery:** seeded `picsum.photos` only
  (`glossy-*` seeds: featured 4, editors 3, ad 1, travel 3, fashion 7);
  the brand icons are inline SVGs in `BrandIcon`, not copied images.

## Requirements

### Feature: Header top bar

The template SHALL render the tall header-top bar with the social
icons, the centered wordmark and the utility links.

#### Scenario: Header-top content

- **GIVEN** the page is loaded
- **WHEN** the header-top bar renders
- **THEN** it SHALL show five social links (Facebook, Twitter,
  Instagram, Skype, Vimeo) with accessible names and inline-SVG
  `BrandIcon`s
- **AND** it SHALL show the centered `Glossy.` wordmark link
- **AND** it SHALL show the Search icon link plus the About and
  Subscribe links on the right

### Feature: Navbar

The template SHALL render the main navigation with a Blog dropdown and
a working dark-mode toggle.

#### Scenario: Nav links and dropdown

- **GIVEN** the page is rendered
- **WHEN** the navbar displays
- **THEN** it SHALL list Home, Categories, Archive, Blog, Latest news,
  Contact us with Home styled `text-brand`
- **AND** the Blog item SHALL carry a ChevronDown and a dropdown with
  the Blog and Blog Details links, visible on hover or focus-within

#### Scenario: Dark-mode toggle

- **GIVEN** the navbar is rendered
- **WHEN** the user presses the "Toggle dark mode" button
- **THEN** `aria-pressed` SHALL become `true` and the `dark` class
  SHALL be added to `<html>`, with a Sun icon replacing the Moon
- **AND** pressing it again SHALL remove the class and reset
  `aria-pressed` to `false`

### Feature: Featured grid

The template SHALL render the asymmetric featured grid.

#### Scenario: Featured cards

- **GIVEN** the page is rendered
- **WHEN** the "Featured posts" region displays
- **THEN** it SHALL render the large card (`featuredLarge`, h4 title)
  in a `lg:col-span-5` column, the centered card (`featuredCenter`)
  in a `lg:col-span-4` column with `text-center` details, and the two
  `featuredStacked` cards in a `lg:col-span-3` column

### Feature: Editor Picks

The template SHALL render the Editor Picks area with its heading,
featured card, two horizontal rows and the ad banner.

#### Scenario: Editor Picks content

- **GIVEN** the page is rendered
- **WHEN** the "Editor Picks" region displays
- **THEN** it SHALL show the h3 heading with the 70×2px coral
  underline and the shared subtitle
- **AND** it SHALL render `editorsPickFeatured` (h4) plus both
  `editorsPickRows` as horizontal cards

#### Scenario: Ad banner

- **GIVEN** the Editor Picks area renders
- **WHEN** its bottom banner displays
- **THEN** it SHALL be a link labelled "Advertisement" wrapping an
  image whose src contains `glossy-ad` (1200×150, lazy)

### Feature: Travel News

The template SHALL render the light-pink Travel News section with the
video post and the side cards.

#### Scenario: Video post

- **GIVEN** the page is rendered
- **WHEN** the "Travel News" region displays
- **THEN** its background SHALL be the `bg-blush` token (`#fbf1f2`)
- **AND** the video article SHALL show a circular white play link
  labelled "Play video", the h4 title, and the comment/like/view
  counts ("05 comment", "0 like", "1k view")

#### Scenario: Side posts

- **GIVEN** the Travel News section renders
- **WHEN** its right column displays
- **THEN** both `travelSidePosts` SHALL render as horizontal cards
  with their h4 titles

### Feature: Fashion News

The template SHALL render both Fashion News blocks.

#### Scenario: Fashion grids

- **GIVEN** the page is rendered
- **WHEN** the "Fashion News" region displays
- **THEN** it SHALL contain two h3 headings with that name (the
  card-grid block and the latest-news block)
- **AND** the first block SHALL render the three `fashionPosts` in a
  3-column grid and the second SHALL render the four `latestPosts`
  in a 2-column grid

### Feature: Footer

The template SHALL render the four-widget footer with the newsletter
states and the Component Dock copyright bar.

#### Scenario: Widgets

- **GIVEN** the page is rendered
- **WHEN** the footer renders
- **THEN** it SHALL show the About Us widget (blurb + `Glossy.` link),
  the Contact Info rows (Address, Phone, Email), and the Important
  Link list (WHMCS-bridge, Search Domain, My Account, Shopping Cart,
  Our Shop)

#### Scenario: Newsletter states

- **GIVEN** the Newsletter widget is rendered
- **WHEN** the user submits an invalid email
- **THEN** a `role="alert"` SHALL show "Please enter a valid email
  address." and no confirmation SHALL appear
- **AND** when the user submits a valid email, a `role="status"` SHALL
  show "Thank you for subscribing!" in place of the form

#### Scenario: Copyright bar

- **GIVEN** the footer renders
- **WHEN** the bottom bar displays
- **THEN** it SHALL read "© {year} All rights reserved | This template
  is made with ♥ by Component Dock" with the Component Dock anchor
  linking to `https://www.componentdock.com/`
- **AND** it SHALL show the four social links (Facebook, Twitter,
  Dribbble, Linkedin) with accessible names

### Feature: Page composition

The template SHALL compose all sections in one page with the standard
landmarks and the document title via `metadata`.

#### Scenario: Full page render

- **GIVEN** the app is rendered
- **WHEN** the page loads
- **THEN** header-top + navbar SHALL sit in the banner landmark, all
  four sections in main, and the footer in contentinfo
- **AND** `metadata.title` SHALL be "Glossy — Megazine Template"
- **AND** `metadata.description` SHALL describe the template and name
  Next.js

#### Scenario: Static export validity

- **GIVEN** `next.config.mjs` and the app source
- **WHEN** the build runs
- **THEN** `output: 'export'` SHALL produce `out/index.html`
- **AND** the export SHALL contain the title, the Josefin Sans +
  Open Sans stylesheet, `componentdock.com` and every `glossy-*` picsum
  seed present in the source
- **AND** no server-only API or dynamic route SHALL be used

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/glossy/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/glossy/` is inspected
- **THEN** none SHALL contain the source site's name, domain, source
  template name or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] The page composes header (HeaderTop + Navbar) → main (Featured
      grid, Editor Picks, Travel News, Fashion News) → footer in that
      DOM order, in banner/main/contentinfo landmarks.
- [x] HeaderTop shows the five labelled socials, the `Glossy.` wordmark
      and the Search / About / Subscribe cluster.
- [x] Navbar lists the six links with Home coral, the Blog dropdown
      (Blog, Blog Details) on hover/focus-within, and the dark toggle
      flipping `dark` on `<html>` with `aria-pressed` tracking.
- [x] FeaturedGrid renders the large + centered + two stacked cards in
      the 5/4/3 column split.
- [x] EditorPicks renders heading + subtitle, the featured card, both
      horizontal rows, and the "Advertisement" banner with the
      `glossy-ad` image.
- [x] TravelNews sits on `bg-blush` with the "Play video" circular
      button, the comment/like/view counts and both side cards.
- [x] FashionNews renders both h3 headings, the 3-card grid and the
      4-card latest grid.
- [x] Footer renders the three static widgets, the newsletter
      alert/status states and the copyright bar crediting Component
      Dock with four socials.
- [x] Design tokens live in `@theme` (brand `#ff7a7f`, heading
      `#33353b`, body `#797979`, blush `#fbf1f2`, borderline
      `#e8edf1`, inputborder `#f0e9ff`, metagray `#999999`) with the
      `@layer base` body rule; Josefin Sans + Open Sans load via Google
      Fonts `<link>` in the root layout.
- [x] All images are seeded picsum placeholders (`glossy-*`); brand
      icons are inline SVGs; no assets copied from the original.
- [x] Static export configured: `next.config.mjs` has
      `output: 'export'`, `postcss.config.mjs` uses
      `@tailwindcss/postcss`, `globals.css` has explicit `@source`
      lines for the app root and `packages/ui/src`.
- [x] 100% Vitest coverage on `apps/glossy`
      (lines/functions/branches/statements).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in
      this spec, TEMPLATES.md and the commit text
- [x] `npx openspec validate --specs` passes and
      `scripts/verify-app.sh glossy` is green (typecheck + lint +
      100 % coverage + static-export build)

## Port deltas (Next.js vs. the React twin)

- `document.title = 'Glossy — Megazine Template'` effect in `App.tsx`
  → the root layout's `metadata` export, which the static export writes
  into `out/index.html`; the twin's `index.html` meta description moves
  to `metadata.description` verbatim, with "React" → "Next.js".
- `index.html` Google Fonts `<link>` (Josefin Sans 400/600/700 +
  Open Sans 400/600/700 + 400 italic) → the same `<link>` in
  `src/app/layout.tsx`'s `<head>` (`next/font` not used — its loader
  does not run under vitest).
- `src/main.tsx` entry + `App` wrapper → `src/app/page.tsx`. `App`
  holds only the title effect, so `page.tsx` stays a server component;
  no shared state crosses component boundaries.
- Hash anchors `href="#"` stay plain anchors (no router involved), so
  no `next/link` conversion is needed; there is no react-router usage
  to convert.
- `'use client'` on exactly 2 files with state (`Navbar` — dark-mode
  toggle, `Footer` — newsletter form state); `layout.tsx`, `page.tsx`
  and the static components (`HeaderTop`, `FeaturedGrid`,
  `EditorPicks`, `TravelNews`, `FashionNews`, `PostCard`,
  `SectionHeading`, `BrandIcon`) stay server components (the footer's
  `new Date().getFullYear()` runs at build time under static export).
- Vite `src/index.css` → `src/app/globals.css` with the Tailwind v4
  `@source` lines (app root + `packages/ui/src`), `@theme` tokens and
  the `@layer base` body rule ported unchanged; the `injectUiSource()`
  plugin is dropped (the `@source` lines replace it).
- `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
  `Navbar`, `PostCard`).
- `App.test.tsx` → `page.test.tsx` (composition + landmarks + dark
  toggle on the document root) + `layout.test.tsx` (title asserted
  against `metadata`, description, fonts `<link>`, children in body);
  the ten component tests ported 1:1. `src/test/setup.ts` = the twin's
  (jest-dom + in-memory `localStorage` polyfill).
