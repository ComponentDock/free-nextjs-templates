# Template: Montage (Video Magazine Template)

## Purpose

Montage is a single-page video & magazine landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Videomag" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router with
static export, React 19, Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Videomag" — HTML template for video & magazine
  (source: https://colorlib.com/wp/template/videomag/). TEMPLATES.md has
  **TWO copies** of this item (Blog line 296, Magazine line 2303 — mark
  both `[x]` when done).
- **Preview URL:** https://preview.colorlib.com/theme/videomag/ (the live
  DOM (~78 KB HTML) and `style.css` (~37 KB, imports `css/bootstrap.min.css`,
  `css/classy-nav.css`, `css/owl.carousel.min.css`, `css/animate.css`,
  `css/magnific-popup.css`, `css/font-awesome.min.css`, `css/nice-select.css`)
  were analyzed in the React twin's prep; the TEMPLATES.md screenshot
  `videomag-free-template.jpg` (1200×946) matches: bright pink (#ff1662)
  top header with a "Video Mag" play-icon logo left and an "ADD BANNER"
  placeholder right; below it a dark charcoal navbar strip (Home highlighted
  pink, Videos, Pages ▾, Features ▾, Music, Contact, search field far
  right); hero is a masonry-style grid — one large featured video card left
  (centered semi-transparent play button, "FEATURED" tag, title, author,
  date, comment/view icons) and three stacked cards right, all tagged
  FEATURED; below, a white section with tab navigation (LATEST / TOP
  VIEWED / SEE ALL VIDEOS) and carousel arrows; content background stark
  white, pink accent on header/active nav/tags/buttons; footer not visible
  in the shot).
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/montage`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** skip link →
  Header (pink `bg-brand` bar: play-mark-in-circle + uppercase "Montage"
  wordmark link left, dark `ADD BANNER` placeholder right) → Navbar
  (dark `bg-coal`: nav landmark labelled "Main" with Home
  `aria-current="page"` in brand pink / Videos / Pages ▾ / Features ▾
  (each dropdown: Home, Catagory, Video Post, Single Post, Contact) /
  Music / Contact, a non-navigating `role="search"` form (placeholder
  "Search", submit clears the query), and a hamburger opening the "Mobile"
  nav panel that closes on toggle or link) → `main#main` (HeroGrid
  `#EDF1F4`: one large featured card with play overlay, FEATURED tag,
  gradient title panel + `PostMeta onImage`, and three split cards right;
  VideoTabs: Latest / Top Viewed / See All Videos tablist with `aria-selected`,
  a rotating 3-card grid and labelled prev/next controls; TravelVideos:
  underlined "Travel Videos" heading, one featured card with play overlay
  - four horizontal thumb-left rows with `PostMeta`; SmallVideos: three
    category columns (Fashion / Technology / July Top), each a featured card
  - three horizontal rows; AdBanner: full-width dashed `ADD BANNER`
    placeholder) → Footer (`#1F1C1C`: "Useful Links" / "About Us" /
    "Video Categories" widget columns, six labelled inline-SVG social
    links, copyright bar, Component Dock credit line).
- **Design tokens (from the twin's `src/index.css`, measured from the
  preview CSS):** brand pink **#FF1662** (top header, active nav, FEATURED
  tags, hovers), hover **#E10735** (brand-dark), headings **#000000**
  (ink), navbar **#282828** (coal), nav links **#312E2E** (smoke),
  footer **#1F1C1C**, hero background **#EDF1F4** (mist), meta text
  **#6A6A6A** (body), muted **#A5A5A5** (mute), borders **#DCDCDC**
  (line); display font **Montserrat** (300–700 — the reference uses it
  for body text too) via a Google Fonts `<link>` in the root layout
  `<head>` (the original bundles its own font files — DO NOT copy them);
  smooth scrolling on `html`, brand-pink `::selection`.
- **Recreation decisions:** nav dropdowns keep their labels as simple
  toggle menus; the search field is a non-functional styled input; the
  tabbed owl-carousels are recreated as a static grid with prev/next
  arrows (no owl assets); the two ad banners become styled `ADD BANNER`
  placeholder boxes; placeholders via seeded picsum
  (`picsum.photos/seed/montage-<n>/<w>/<h>`); icons from lucide-react
  (Play, Search, ChevronDown, ChevronLeft/Right, Menu, X, User, Calendar,
  MessageCircle, Heart) plus inline SVG simple-icons paths for the six
  social brand glyphs (lucide dropped brands); no assets copied. The
  source's own credit line becomes the monorepo's standard Component Dock
  footer credit.

Montage lives in `apps/montage` and uses the shared `cn` helper from
`packages/ui`. Static export only: no server-only APIs, no dynamic routes.
The tab/carousel and navbar menu states live in `'use client'` components
(`Navbar`, `VideoTabs` — the twin's `useState` hooks); the document title
and description come from the `metadata` export of `src/app/layout.tsx`
(Next's replacement for the twin's `document.title` `useEffect`).

## Requirements

### Requirement: Top header bar

The system SHALL render a pink top header bar with the site logo on the
left and an ad-banner placeholder on the right.

#### Scenario: Header content

- **GIVEN** the Montage page is rendered
- **WHEN** the page loads
- **THEN** the top header SHALL show the site logo (play icon + wordmark
  "Montage") on the left
- **AND** an ad-banner placeholder box SHALL be visible on the right

#### Scenario: Brand treatment

- **GIVEN** the header bar is displayed
- **WHEN** the user views it
- **THEN** the header background SHALL use the brand pink (#FF1662)

### Requirement: Main navigation bar

The system SHALL render a dark navbar below the header with the menu
items Home, Videos, Pages, Features, Music, Contact and a search input.

#### Scenario: Navbar items

- **GIVEN** the page is rendered
- **WHEN** the navbar is displayed
- **THEN** the navbar SHALL show links for Home, Videos, Pages, Features,
  Music and Contact
- **AND** the active link (Home) SHALL be highlighted in the brand pink

#### Scenario: Search input

- **GIVEN** the navbar is displayed
- **WHEN** the user inspects the right side of the navbar
- **THEN** a search input with placeholder "Search" SHALL be present

#### Scenario: Accessible controls

- **GIVEN** the navbar is displayed
- **WHEN** the user tabs through the page
- **THEN** all nav links and the search input SHALL be keyboard-focusable
- **AND** icon-only controls SHALL have aria-labels

### Requirement: Hero featured grid

The system SHALL render a masonry-style hero grid of featured video
cards on a light background, with one large primary card and several
smaller cards.

#### Scenario: Hero composition

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** the hero SHALL show a light (#EDF1F4) background with a grid
  of featured video cards
- **AND** the first card SHALL be visually larger than the others
- **AND** the primary card SHALL include a play button overlay

#### Scenario: Card content

- **GIVEN** a hero card is displayed
- **WHEN** its content is inspected
- **THEN** each card SHALL show a cover image, a "FEATURED" tag, a video
  title, and post meta (author, date, comments, likes)

#### Scenario: Post meta

- **GIVEN** a hero card is displayed
- **WHEN** the meta row is inspected
- **THEN** the meta SHALL include an author name, a date, a comment
  count and a like count with icons

### Requirement: Tabbed video carousels

The system SHALL render a tabbed section with three tabs (Latest, Top
Viewed, See All Videos), each showing a row of video cards with
prev/next controls.

#### Scenario: Tabs

- **GIVEN** the tabbed section is displayed
- **WHEN** the page loads
- **THEN** tabs labeled "Latest", "Top Viewed" and "See All Videos"
  SHALL be present
- **AND** the Latest tab SHALL be active by default

#### Scenario: Switching tabs

- **GIVEN** the tabbed section is displayed
- **WHEN** the user activates another tab
- **THEN** the corresponding set of video cards SHALL be displayed
- **AND** the active tab SHALL be visually indicated in the brand pink

#### Scenario: Carousel controls

- **GIVEN** a tab pane is displayed
- **WHEN** the user inspects the pane
- **THEN** prev/next arrow controls SHALL be present for scrolling the
  card row
- **AND** each video card SHALL show a thumbnail image, a title and
  post meta

### Requirement: Travel videos section

The system SHALL render a "Travel Videos" section below the tabs with a
featured card and a list of video posts.

#### Scenario: Section heading and content

- **GIVEN** the page is rendered
- **WHEN** the travel videos section is displayed
- **THEN** the section SHALL have a "Travel Videos" heading
- **AND** SHALL show a featured video card plus additional video post
  rows (thumb, title, meta)

### Requirement: Small videos section

The system SHALL render a "small videos" content area with a mix of
vertical cards and horizontal thumbnail-left rows.

#### Scenario: Mixed card layout

- **GIVEN** the small videos section is displayed
- **WHEN** its cards are inspected
- **THEN** the section SHALL contain vertical video cards and horizontal
  rows with the thumbnail on the left and content on the right
- **AND** every item SHALL show a title and post meta

### Requirement: Ad banner

The system SHALL render a full-width ad-banner placeholder between the
content sections and the footer.

#### Scenario: Banner placeholder

- **GIVEN** the page is rendered
- **WHEN** the ad-banner region is displayed
- **THEN** a full-width banner placeholder box SHALL be visible with
  ad-like styling

### Requirement: Footer

The system SHALL render a dark footer with widget columns (Useful
Links, About Us, Video Categories), social links and a copyright bar.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL show columns titled "Useful Links",
  "About Us" and "Video Categories"
- **AND** the Useful Links column SHALL contain links such as About us,
  Categories, Testimonials, Contact Us, Jobs, Terms and Conditions
- **AND** the Video Categories column SHALL list categories such as
  Travel and Games

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom of the footer is inspected
- **THEN** a copyright line SHALL be present with the current year and
  an attribution notice

### Requirement: Root layout and metadata

The system SHALL export page metadata (title + description) from
`src/app/layout.tsx` and load the Montserrat stylesheet in the root
layout's `<head>`.

#### Scenario: Metadata title

- **GIVEN** the app is built
- **WHEN** the exported HTML is inspected
- **THEN** the document title SHALL be "Montage — Video Magazine
  Template"
- **AND** the description SHALL name Montage and say it is built with
  Next.js

#### Scenario: Font stylesheet

- **GIVEN** the root layout renders
- **WHEN** the `<head>` is inspected
- **THEN** the Montserrat Google Fonts stylesheet (300–700, display
  swap) SHALL be loaded

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Montage app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header, navbar, hero grid, tabbed
  carousels, travel videos, small videos, ad banner and footer in that
  order
- **AND** the document title SHALL be "Montage — Video Magazine
  Template"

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
`apps/montage/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/montage/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx tsc --noEmit`)
- [x] Lint clean (`npx eslint .` → 0 errors)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for
      the app (`npx vitest run apps/montage --coverage...`)
- [x] Build succeeds (`npm run build -w @free-nextjs-templates/montage`,
      static export produces `out/index.html` with the metadata title
      "Montage — Video Magazine Template", the Montserrat stylesheet, the
      componentdock.com credit and the `montage-*` picsum seeds)
- [x] Section order matches the React twin 1:1 (skip link → Header →
      Navbar → HeroGrid → VideoTabs → TravelVideos → SmallVideos →
      AdBanner → Footer)
- [x] Design tokens from the twin used in `@theme` (brand #ff1662,
      brand-dark #e10735, ink #000000, coal #282828, smoke #312e2e,
      footer #1f1c1c, mist #edf1f4, body #6a6a6a, mute #a5a5a5,
      line #dcdcdc, Montserrat display font)
- [x] Navbar: six links with Home `aria-current` in brand pink, Pages /
      Features dropdowns, non-navigating search form, hamburger opening
      the "Mobile" panel that closes on toggle or link
- [x] VideoTabs: three tabs with Latest active, tab switching, rotating
      card row with labelled prev/next controls
- [x] Footer: three widget columns, six labelled inline-SVG social
      links, copyright bar with the current year, Component Dock credit
      link
- [x] `'use client'` on exactly 2 files (`Navbar`, `VideoTabs`);
      `layout`/`page`/`Header`/`HeroGrid`/`TravelVideos`/`SmallVideos`/
      `AdBanner`/`Footer`/`PostMeta`/`SocialIcon` are server components
- [x] No ColorLib/source-slug strings anywhere under `apps/montage/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [x] TEMPLATES.md: BOTH Videomag rows (lines 296, 2303) flipped `[~]`
      early and `[x]` at bookkeeping
