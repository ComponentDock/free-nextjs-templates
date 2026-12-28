# Template: Newsline (Blog & Magazine Template)

## Purpose

Newsline is a single-page news & magazine landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Vizew" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router with
static export, React 19, Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Vizew" — HTML template for blog & magazine
  (source: https://colorlib.com/wp/template/vizew/). TEMPLATES.md has
  **TWO copies** of this item (Blog line 297, Magazine line 2305 — mark
  both `[x]` when done).
- **Preview DOM analyzed:** https://preview.colorlib.com/theme/vizew/
  (HTTP 200, ~94 KB HTML fetched; `style.css` ~63 KB parsed for tokens;
  the page imports `css/bootstrap.min.css`, `css/classy-nav.css`,
  `css/owl.carousel.min.css`, `css/animate.css`, `css/magnific-popup.css`,
  `css/font-awesome.min.css`, `css/nice-select.css`).
- **Screenshot analyzed:** `vizew-free-template.jpg` (1200×946) viewed in
  the browser. Dark news-portal design: a black top utility bar with
  "Breaking News:" + scrolling ticker on the left and social icons, search
  and a Login link on the right; below it a bright red (#db4437) main
  navbar with the "Vizew" logo (play-triangle integrated into the V,
  white) on the left and uppercase white menu links (Home active with a
  white underline, Archives, Pages ▾, Features ▾, Contact) on the right.
  The whole page background is dark charcoal (#222627). Hero is a split
  layout: left ~2/3 a large featured video card (photo cover, red SPORTS
  category tag, big white headline, meta icons for comments/views/likes,
  centered red circular play button, red duration badge "05.03" bottom
  right); right ~1/3 a dark panel listing 7 recent-video rows (small
  thumbnail left + title + meta right) which act as tabs swapping the
  featured video. Below the hero a centered "Trending Videos" section
  heading (red underline) over a 3-column grid of video cards (thumbnail +
  duration badge + title + meta). The screenshot crops before the footer.
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/newsline`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** top header
  (`div.top-header-area`: "Breaking News:" label + pure-CSS marquee ticker
  of rotating headlines; social icon links, search icon button, Login
  link) → red navbar (`nav` labelled "Main": play-mark logo + "Newsline"
  wordmark left, uppercase Home (active, white underline) / Archives /
  Pages ▾ / Features ▾ (each dropdown: Home, Archive List, Archive Grid,
  Single Post, Single Video Post, Contact, Typography, Login) / Contact,
  hamburger opening the "Mobile" nav panel that closes on toggle or link)
  → `main#main` (Hero: split grid — large featured video card left with
  cover image, category tag, headline, `PostMeta`, centered play overlay
  and duration badge, plus a dark playlist panel right whose 7 rows swap
  the featured video, active row marked `aria-current` with a brand-red
  left border; TrendingVideos: centered "Trending Videos" heading with a
  red-underlined divider over a 3-column card grid; Content: left column
  with "Featured Videos" / "Sport Videos" / "Business Videos" carousel
  blocks (heading + labelled prev/next controls rotating the card row)
  above the "Latest News" list, right column sidebar with "Latest Video",
  "Hot Channels" (avatar + name + toggleable Subscribe button), "Newsletter"
  (email input + Subscribe button clearing on submit) and "Most Viewed
  Playlist" widgets) → dark Footer (`#191C1D`: "Latest Twister" tweets /
  "Sport Videos" / "Our Address" (street, phone, email) columns, newsletter
  form, round social buttons in their brand colors, copyright bar, and the
  Component Dock credit line).
- **Design tokens (from the twin's `src/index.css`, measured from the
  preview CSS):** brand red **#DB4437** (navbar, buttons, news label,
  heading underline, active playlist border, footer newsletter submit),
  hover ink **#0F1112** (duration badges, button hover), page background
  **#222627** (night), playlist panel **#393C3D** (panel) with active row
  **#4D5051** (panel-active), footer **#191C1C→#191C1D** (footer), muted
  text **#A6A6A6** (mute/body), meta **#595959** (meta/line); social
  button colors facebook **#597DCA**, twitter **#1DA1F2**, google-plus
  **#DB4437**, instagram **#A67C52**, linkedin **#3B5998**; display font
  **Roboto** (400/500/700 — the reference's body font) via a Google Fonts
  `<link>` in the root layout `<head>` (the original bundles its own font
  files — DO NOT copy them); smooth scrolling on `html`, brand-red
  `::selection`; the breaking-news ticker is a pure-CSS marquee
  (`.newsline-ticker-track`, duplicated track translated −50%).
- **Recreation decisions:** the hero right-panel tab list becomes a
  clickable playlist that swaps the featured video on the left (state-driven
  tabs, no Bootstrap JS); nav dropdowns/megamenu render as simple dropdown
  menus keeping the same labels; owl-carousel slides become static card
  grids with prev/next arrows that rotate the row; the newsletter forms
  are non-functional styled inputs (submit is prevented, the sidebar one
  clears its input); placeholder images via seeded picsum
  (`picsum.photos/seed/newsline-<n>/<w>/<h>`); icons from lucide-react
  (Play, Search, LogIn, ChevronDown/Left/Right, Menu, X, MessageCircle,
  Eye, ThumbsUp, MapPin, Phone, Mail) plus inline SVG simple-icons paths
  for the five social brand glyphs; fonts via Google Fonts `<link>`; brand
  #DB4437 in `@theme`; no assets copied. The source's own credit line
  becomes the monorepo's standard Component Dock footer credit.

Newsline lives in `apps/newsline` and uses the shared `cn` helper from
`packages/ui`. Static export only: no server-only APIs, no dynamic routes.
State lives in `'use client'` components — **5 files**: `Navbar`
(dropdown/mobile menu state), `Hero` (active playlist row), `VideoCarousel`
(rotation offset), `Sidebar` (subscribe toggles + newsletter input),
`Footer` (newsletter submit handler). `page`, `layout`, `TopHeader`,
`TrendingVideos`, `Content`, `LatestNews`, `PostMeta` and `SocialIcon` stay
server components. The document title and description come from the
`metadata` export of `src/app/layout.tsx` (Next's replacement for the
twin's `document.title` `useEffect`).

## Requirements

### Requirement: Top header bar

The system SHALL render a dark top utility bar with a breaking-news
ticker on the left and social/search/login controls on the right.

#### Scenario: Breaking news ticker

- **GIVEN** the Newsline page is rendered
- **WHEN** the top header is displayed
- **THEN** a "Breaking News:" label SHALL appear on the left in the brand
  red
- **AND** a scrolling list of breaking-news headlines SHALL follow it

#### Scenario: Utility controls

- **GIVEN** the top header is displayed
- **WHEN** the right side of the bar is inspected
- **THEN** social icon links, a search icon and a Login link SHALL be
  present

### Requirement: Main navigation bar

The system SHALL render a red navbar below the top header with the logo
on the left and the menu items Home, Archives, Pages, Features, Contact.

#### Scenario: Navbar items

- **GIVEN** the page is rendered
- **WHEN** the navbar is displayed
- **THEN** the navbar SHALL have the brand red (#DB4437) background
- **AND** SHALL show a logo/wordmark on the left
- **AND** SHALL show links for Home, Archives, Pages, Features and Contact
  in uppercase white
- **AND** the Home link SHALL be marked active with a white underline

#### Scenario: Dropdown menus

- **GIVEN** the navbar is displayed
- **WHEN** the user opens the Pages or Features menu
- **THEN** a dropdown with sub-links (Home, Archive List, Archive Grid,
  Single Post, Single Video Post, Contact, Typography, Login) SHALL be
  shown

#### Scenario: Accessible controls

- **GIVEN** the navbar is displayed
- **WHEN** the user tabs through the page
- **THEN** all nav links SHALL be keyboard-focusable
- **AND** icon-only controls SHALL have aria-labels

### Requirement: Hero featured video with playlist

The system SHALL render a split hero: a large featured video card on the
left and a vertical playlist on the right whose items swap the featured
video.

#### Scenario: Hero composition

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** the hero SHALL show a large featured video card on the left
  (cover image, category tag, headline, meta and a centered play button)
- **AND** a dark playlist panel with at least 5 video rows SHALL be shown
  on the right

#### Scenario: Playlist row content

- **GIVEN** the playlist panel is displayed
- **WHEN** its rows are inspected
- **THEN** each row SHALL show a small thumbnail, a post title and meta
  counts (comments, views, likes)

#### Scenario: Swapping the featured video

- **GIVEN** the playlist panel is displayed
- **WHEN** the user activates a playlist row
- **THEN** the featured video card SHALL update to show that row's video
  (image, title, meta)
- **AND** the activated row SHALL be highlighted with the brand red left
  border

#### Scenario: Video metadata

- **GIVEN** the featured video card is displayed
- **WHEN** its content is inspected
- **THEN** it SHALL show a category tag, a headline, a play-button
  overlay and a duration badge (e.g. "05.03")

### Requirement: Trending videos section

The system SHALL render a "Trending Videos" section with a centered
heading and a three-column grid of video cards.

#### Scenario: Section heading

- **GIVEN** the page is rendered
- **WHEN** the trending section is displayed
- **THEN** a centered heading "Trending Videos" SHALL be present with a
  divider line accented in the brand red

#### Scenario: Trending grid

- **GIVEN** the trending section is displayed
- **WHEN** the grid is inspected
- **THEN** a three-column grid of video cards SHALL be shown
- **AND** each card SHALL include a thumbnail with a duration badge, a
  post title and post meta

### Requirement: Featured and category video blocks

The system SHALL render content blocks titled "Featured Videos", "Sport
Videos", "Business Videos" and "Latest News" in the main content column.

#### Scenario: Featured videos carousel

- **GIVEN** the main content column is displayed
- **WHEN** the first block is inspected
- **THEN** a "Featured Videos" heading SHALL be shown above a row of
  large featured video cards with prev/next controls

#### Scenario: Category blocks

- **GIVEN** the main content column is displayed
- **WHEN** the Sport and Business blocks are inspected
- **THEN** blocks titled "Sport Videos" and "Business Videos" SHALL each
  show a row of video cards with prev/next controls

#### Scenario: Latest news list

- **GIVEN** the main content column is displayed
- **WHEN** the Latest News block is inspected
- **THEN** a "Latest News" heading SHALL be shown above a list of post
  rows (thumbnail, title, meta)

### Requirement: Sidebar widgets

The system SHALL render a right sidebar with "Latest Video", "Hot
Channels", "Newsletter" and "Most Viewed Playlist" widgets.

#### Scenario: Latest video widget

- **GIVEN** the sidebar is displayed
- **WHEN** the first widget is inspected
- **THEN** a "Latest Video" widget SHALL show a video post card

#### Scenario: Hot channels widget

- **GIVEN** the sidebar is displayed
- **WHEN** the Hot Channels widget is inspected
- **THEN** it SHALL list at least 3 channels, each with an avatar, a
  channel name and a subscribe button

#### Scenario: Newsletter widget

- **GIVEN** the sidebar is displayed
- **WHEN** the Newsletter widget is inspected
- **THEN** a "Newsletter" heading SHALL be shown above an email input and
  a full-width red Subscribe button

#### Scenario: Most viewed playlist

- **GIVEN** the sidebar is displayed
- **WHEN** the bottom widget is inspected
- **THEN** a "Most Viewed Playlist" heading SHALL be shown above a list
  of video post rows

### Requirement: Footer

The system SHALL render a dark footer with widget columns (Latest
Twister, Sport Videos, Our Address), social buttons and a copyright bar.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL show columns titled "Latest Twister",
  "Sport Videos" and "Our Address"
- **AND** the Our Address column SHALL contain a street address, a phone
  number and an email
- **AND** a newsletter form SHALL be present in the footer with an input
  and a red submit button

#### Scenario: Social buttons

- **GIVEN** the footer is displayed
- **WHEN** the social area is inspected
- **THEN** round social buttons (Facebook, Twitter, Google Plus,
  Instagram, LinkedIn) SHALL be present with their brand colors

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom of the footer is inspected
- **THEN** a copyright line SHALL be present with the current year and an
  attribution notice

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Newsline app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the top header, navbar, hero, trending
  grid, featured/category blocks, sidebar, and footer in that order
- **AND** the document title SHALL be "Newsline — Blog & Magazine
  Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/newsline/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit text;
where the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/newsline/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npm run spec:validate` passes for `openspec/specs/template-newsline`
- [x] `scripts/verify-app.sh newsline` passes (typecheck + lint + 100%
      coverage tests + build)
- [x] Section order matches the reference 1:1: top header → navbar →
      hero (featured + playlist) → trending grid → featured/category
      blocks + sidebar → footer
- [x] Brand red `#DB4437` in `@theme`; Roboto loaded via Google Fonts
      `<link>` in the root layout
- [x] Playlist swaps the featured video on activation; active row shows
      brand red left border and `aria-current`
- [x] Placeholder images seeded `picsum.photos/seed/newsline-<n>/...`;
      no source assets copied
- [x] `'use client'` on exactly 5 files (`Navbar`, `Hero`,
      `VideoCarousel`, `Sidebar`, `Footer`); `page`/`layout`/`TopHeader`/
      `TrendingVideos`/`Content`/`LatestNews`/`PostMeta`/`SocialIcon` are
      server components
- [x] Commit text records: source template (Vizew), preview URL, design
      tokens, and what differs (new name, placeholder images, state-driven
      playlist, static carousels, styled non-functional forms)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] TEMPLATES.md: BOTH Vizew rows (lines 297, 2305) flipped `[~]` early
      and `[x]` at bookkeeping
