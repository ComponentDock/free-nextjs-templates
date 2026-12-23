# Template: Haute (Fashion App Landing)

## Purpose

Haute is a single-page fashion template in the free-nextjs-templates monorepo.
It is the Next.js recreation of the ColorLib free "Instylr" design (see
TEMPLATES.md — the two Instylr rows, first unchecked items at claim time),
built under the monorepo stack: Next.js App Router + React 19 + Tailwind
CSS 4 + TypeScript, statically exported (`output: 'export'`).

The original is a hot-pink-accented fashion page: a dark charcoal header with
logo + nav (Home, the Brand, Portfolio, Shop, Blog, Contact), a full-screen
photo hero ("Style is forever" + outlined Read More), an intro split with a
fashion quote ("I firmly believe that with the right footwear one can rule
the world."), a portfolio grid of "See More" photo tiles, a "Recent Posts"
blog row (Paris Fashion Week, About Our Fashion App, Simple Blog Post), and
a white footer with brand / Recent Posts / Useful Links / Contact columns.
Haute recreates that structure section-for-section with matching layout,
colors, typography, and content types (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Instylr" — free fashion website template
  (source: https://colorlib.com/wp/template/instylr/). New name: **haute**
  (French fashion word for "high fashion"; single word, no collision with
  `ls apps/` or existing spec folders). React twin: `apps/haute` in
  free-react-templates — the PRIMARY reference for this port.
- **Live preview DOM analyzed (by the React pipeline):**
  `https://preview.colorlib.com/theme/instylr/` + stylesheet `css/style.css`
  - TEMPLATES.md screenshot (`instylr-free-template.jpg`). The rendered DOM
    is the reference below.
- **Section order (1:1):**
  1. Header: dark charcoal navbar `#262626`, logo "H" + "aute" (white
     uppercase, hot-pink `H`) + tagline "Fashion Forward" (9px,
     letter-spacing 0.29em) + nav links (Home, the Brand, Portfolio, Shop,
     Blog, Contact — white uppercase, pink hover) + social icons right
     (Pinterest, Facebook, Twitter) + Dark/Light mode toggle + hamburger
     (mobile overlay menu closing on link).
  2. Hero (`#home`): full-screen photo slider (3 slides, 6s autoplay) with
     h1 "Style is forever" and an outlined site-btn "Read More", numbered
     indicator buttons bottom-left, prev/next round arrows bottom-right.
  3. Intro (`#brand`): split — image (col-lg-5) left, text (col-lg-7)
     right: pink uppercase label "The Brand", big quote h2 ("I firmly
     believe that with the right footwear one can rule the world."),
     paragraph, outlined dark "Read More" button.
  4. Portfolio (`#portfolio`): grid of six `portfolio-item` links (image +
     hover: white 80% overlay + 15px black border + centered "See More" h4
     fading in), tiles 1 and 4 spanning two columns on large screens.
  5. Blog (`#blog`): "Recent Posts" + three blog cards — photo with 77px
     white date badge (3px black border, "20 Jan"), overlapping white head
     block with pink uppercase tags ("Fashion, Event, Lifestyle"), navy
     title link (Paris Fashion Week / About Our Fashion App / Simple Blog
     Post, pink hover), excerpt.
  6. Footer (white): brand column (logo + "Fashion Forward" + blurb + 5
     social icons pinterest/facebook/twitter/dribbble/behance), "Recent
     Posts" widget (3 items, pink dates "20 January 2019"), "Useful Links"
     (6 links), "Contact" (address/phone/mail) + copyright bar + Component
     Dock credit.
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#ff006c** (hot pink — logo span, nav hover, tags, dates,
    social hovers, link hovers).
  - Header background: **#262626** (dark charcoal).
  - Headings/text: **#081624** (dark navy) on white sections; body gray
    **#71767b**; footer white.
  - Font: Helvetica Neue family — recreated with Poppins (display) + Roboto
    (body/nav) via Google Fonts.
  - Buttons: `site-btn` outlined (3px solid border, transparent bg,
    uppercase, letter-spaced) — white border on hero, black border + black
    text (`sb-dark`) in the intro.
- **Recreation decisions:** repo-standard responsive Navbar (site name
  "Haute", full original nav links, social icons, mobile menu, dark-mode
  toggle) + Footer chrome; hero = 3-slide seeded picsum photo slider with
  numbered dots + prev/next + autoplay; intro split with quote; portfolio
  grid with seeded photo tiles + hover "See More"; blog cards with seeded
  photos + date badge; footer with link columns + social icons; all images
  picsum-seeded (`picsum.photos/seed/haute-N/w/h`); Google Fonts via
  `<link>` in the root layout.

### Next.js port deltas (vs the React twin)

- `document.title = 'Haute — Fashion'` effect → `metadata` export in
  `src/app/layout.tsx` (static export has no runtime title effect); the
  twin's `<meta name="description">` copy → `metadata.description` (copy
  kept verbatim, framework line adapted).
- Poppins + Roboto via `<link>` tags in the layout `<head>` (the twin's
  exact Google Fonts URL) with `display=swap`.
- All navigation is same-page anchors so no `next/navigation`/`next/link`
  (plain `<a>`).
- `'use client'` on exactly 2 components (Navbar — dark toggle + mobile-
  menu state; Hero — slide index + autoplay interval), 4 server (Intro,
  Portfolio, Blog, Footer); `page.tsx` is a server component composing
  Navbar → `main` (Hero, Intro, Portfolio, Blog) → Footer.
- The twin's dark toggle mutates `document.documentElement.classList` from
  a `useEffect` → identical client behaviour, no `localStorage`, no
  pre-hydration script.
- `index.css` → `src/app/globals.css` with the Tailwind v4 `@source` lines.
- ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui` (Hero + Portfolio use `cn`).
- `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted via
  `metadata`), component tests ported 1:1; `src/test/setup.ts` = jest-dom
  only (the twin never touches `localStorage`).
- Static export: no server-only APIs, no dynamic routes; the footer's
  `new Date().getFullYear()` runs at build time in the export.

Haute lives in `apps/haute` and uses shared components from `packages/ui`
(cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Haute", the
original nav links, social icons, a dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Haute page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Haute" with the hot-pink
  initial "H" and the tagline "Fashion Forward"
- **AND** it SHALL show the nav links Home, the Brand, Portfolio, Shop,
  Blog, and Contact (white uppercase, hot-pink hover)
- **AND** it SHALL show social icon links (Pinterest, Facebook, Twitter)
  and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode ("Dark mode" /
  "Light mode")

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user presses the mobile menu button
- **THEN** a fullscreen charcoal (`#262626`) mobile menu SHALL open with
  the site name, close control, nav links, and social icons
- **AND** pressing a nav link, a social icon, or the close control SHALL
  close the menu

### Requirement: Welcome hero

The system SHALL render a full-width photo hero section with a headline, a
"Read More" button, and slider controls.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show the headline "Style is forever"
- **AND** it SHALL show an outlined "Read More" link to `#brand`
- **AND** it SHALL be a full-height photographic background with a black/25
  overlay

#### Scenario: Hero slider

- **GIVEN** the hero is rendered with three slides
- **WHEN** the user advances the slider (numbered indicator or prev/next
  arrows)
- **THEN** the visible slide SHALL change and wrap around at both ends
- **AND** the active indicator SHALL be marked `aria-current`
- **AND** the slider SHALL autoplay to the next slide every 6 seconds

### Requirement: Intro quote

The system SHALL render an intro section with a fashion quote and a
photograph.

#### Scenario: Intro content

- **GIVEN** the page is rendered
- **WHEN** the intro section (`#brand`) is displayed
- **THEN** it SHALL show the pink uppercase label "The Brand"
- **AND** it SHALL show the quote "I firmly believe that with the right
  footwear one can rule the world." as a level-2 heading
- **AND** it SHALL show the Haute curates-looks paragraph and an outlined
  "Read More" link to `#portfolio`
- **AND** it SHALL show a seeded photo on the left at large breakpoints

### Requirement: Portfolio grid

The system SHALL render a portfolio section with six photo tiles.

#### Scenario: Portfolio tiles

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL render six photo tiles linking to `#portfolio`
- **AND** each tile SHALL show a "See More" heading on hover (white 80%
  overlay + thick black border)
- **AND** tiles 1 and 4 SHALL span two columns at large breakpoints

### Requirement: Recent posts

The system SHALL render a "Recent Posts" section with three post cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Recent Posts"
- **AND** it SHALL render three post cards (Paris Fashion Week, About Our
  Fashion App, Simple Blog Post), each with a seeded photo, a "20 Jan"
  date badge, the pink tags "Fashion, Event, Lifestyle", and an excerpt

### Requirement: Footer

The system SHALL render a white footer with the site name, social links,
recent posts, useful links, and contact information.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Haute" with the "Fashion Forward"
  tagline, a blurb, and five social icons (Pinterest, Facebook, Twitter,
  Dribbble, Behance)
- **AND** it SHALL show a "Recent Posts" column with the three post titles
  and the pink dates "20 January 2019"
- **AND** it SHALL show a "Useful Links" column (Testimonials, About Us,
  Jobs, Reviews, Marketing, Subscribe)
- **AND** it SHALL show a "Contact" column with address, phone, and email
  rows
- **AND** the bottom bar SHALL carry the copyright line and the repo-standard
  footer credit

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Haute app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar (banner landmark), hero,
  intro, portfolio, blog inside the main landmark, and the footer
  (contentinfo) in the original's order
- **AND** the document title SHALL be "Haute — Fashion" (via the
  `metadata` export of the root layout)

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
`apps/haute/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/haute/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `bash scripts/verify-app.sh haute` passes: typecheck → lint → vitest
      (100% coverage) → build (static export produces `apps/haute/out/`).
- [x] Section order matches the original 1:1 (navbar → hero → intro →
      portfolio → blog → footer).
- [x] Design tokens applied: brand hot pink #ff006c (logo span, nav/social
      hovers, tags, dates), header charcoal #262626, heading ink #081624,
      body mist #71767b, Poppins (display) + Roboto (body/nav), outlined
      site-btn style.
- [x] Navbar: charcoal bar with "Haute" logo + "Fashion Forward" tagline,
      6 nav links, 3 social icons, dark-mode toggle, mobile overlay menu
      closing on link.
- [x] Hero: full-height photo slider — 3 seeded slides, "Style is forever"
      headline, outlined Read More, numbered indicators (aria-current) +
      prev/next arrows, 6s autoplay.
- [x] Intro: photo left / quote right with "The Brand" label, the footwear
      quote, Haute paragraph, outlined Read More.
- [x] Portfolio: six seeded tiles with hover "See More" overlay; tiles 1
      and 4 span two columns on lg.
- [x] Blog: "Recent Posts" with three cards (seeded photo, "20 Jan" badge,
      pink tags, title, excerpt).
- [x] Footer: brand column + 5 social icons, Recent Posts (pink dates),
      Useful Links, Contact rows, copyright + Component Dock credit.
- [x] All images are picsum-seeded placeholders (no ColorLib assets).
- [x] Document title "Haute — Fashion" comes from the `metadata` export.
- [x] PR description records source template (Instylr), preview URL, tokens,
      and renames.
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
