# Template: Lede (News / Magazine Template)

## Purpose

Lede is a single-page news-magazine landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Magazine" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router (static
export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Magazine" — news/magazine blog template
  (source: https://colorlib.com/wp/template/magazine/).
- **Primary reference:** the React twin
  `/root/free-react-templates/apps/lede/` (React 19 + Vite + Tailwind 4),
  which already implemented this design faithfully — ported section-for-
  section here.
- **Demo DOM analyzed:** https://preview.colorlib.com/theme/magazine/
  (HTTP 200, 37.3 KB rendered DOM, title "Magazine"). Stylesheets:
  `css/main.css` (main, 50 KB) + Bootstrap 4, font-awesome, linearicons
  (lnr icons), owl.carousel, jquery-ui, nice-select, magnific-popup.
  Fonts via Cloudflare `@font-face` in the HTML: Google Fonts **Poppins**
  (weights 100–700, latin + devanagari).
- **Screenshot:** `magazine-free-template.jpg` (1200×946, viewed in browser)
  — dark navy top utility bar (social icons left, phone/email right), white
  logo strip (red/pink flower logo + "Magazine" wordmark left, 728×90 ad
  placeholder right), dark navy nav bar (HOME / ARCHIVE / CATEGORY / POST
  TYPES dropdown / ABOUT / CONTACT + search icon right), hero masonry grid
  (large feature post ~2/3 width left with warm coffee-cup photo + white
  overlay text, two smaller stacked posts ~1/3 width right), white
  "Breaking News" ticker strip, then a two-column lower area: post list with
  images + pink category tags + titles + meta + excerpts, and a sidebar
  (Editor's Pick, ad, Newsletter, Most Popular, Social Networks). The demo
  brands itself "Magazine"; recreation uses the NEW name **Lede**.
- **Visual design (from DOM + CSS tokens + screenshot):** modern news
  magazine aesthetic — very dark navy `#04091e` header/nav/footer bars,
  vivid pink-red `#f6214b` accent (category tag pills, breaking-news label,
  subscribe button, hover states), white content on a faint `#ecf0f1` page
  background, **Poppins** sans-serif throughout (body 14px/300, headings
  600, `#222222`), section titles as dark navy pills with white 600-weight
  uppercase text, hero images with `rgba(0,0,0,0.4)` overlay and white
  bottom-left headline/meta, square corners everywhere (no border radius).

- **Structure (1:1, section order):**
  1. Header `header`:
     - `.header-top` — dark `#04091e` strip (`padding: 15px 0`): left
       4 social icons (facebook, twitter, dribbble, behance — 12px white,
       hover `#f6214b`); right phone `+440 012 3654 896` (phone icon)
       - email `support@lede.example` (envelope icon).
     - `.logo-wrap` — white bg (`padding: 20px 0`): left brand link
       (circle "L" badge + "Lede" wordmark → `#top`); right 728×90 ad
       banner placeholder (seeded image).
     - `.main-menu` — dark `#04091e` bar (`padding: 15px 20px`): links
       **Home** (accent) / Archive / Category / **Post Types** (dropdown:
       Standard Post, Image Post, Gallery Post, Video Post, Audio Post;
       white dropdown bg, `box-shadow: 0 0 30px rgba(127,137,161,0.25)`) /
       About / Contact — white 12px uppercase 400, `padding: 0 8px`; right
       search form (input + magnifier, square corners) and a hamburger
       toggler that opens the "Mobile menu" panel on small screens.
  2. Top posts `section.top-post-area` (`pt-10`):
     - left `col-lg-8` — large feature image (900×600 seeded photo);
       overlay `rgba(0,0,0,0.4)` + details absolute `bottom: 30px;
       left: 40px`: tag pill **"Food Habit"** (`#f6214b`, white,
       `padding: 4px 30px`), `<h3>` "A Discount Toner Cartridge Is Better
       Than Ever." (white), meta line (user **Mark wiens** / calendar
       **03 April, 2018** / comments **06 Comments**; white 12px 300).
     - right `col-lg-4` — 2 × smaller stacked posts (500×400 seeded
       photo, same pattern with `<h4>` title).
     - full-width white `.news-tracker-wrap` — `<h6><span>Breaking
       News:</span> <a>Astronomy Binoculars A Great Alternative</a></h6>`;
       span `#f6214b`, weight 500.
  3. Latest posts area — `container` > `lg:grid-cols-12`:
     - Main `lg:col-span-8`:
       a. "Latest News" — dark navy pill `SectionTitle`; **4 rows**
          image-left (`col-span-5`, 400×300 photo + tag pill: Lifestyle /
          Science / Travel / Fashion) / text-right (`col-span-7`, `<h4>`
          title max-w 300px hover `#f6214b`, meta #777 12px 300, excerpt
          lorem paragraph).
       b. `.ad-widget` — full-width 728×90 ad banner placeholder.
       c. "Popular Posts" — dark pill title; full-width feature image
          (800×420) with overlay + tags "Food Habit" + white `<h3>` +
          white meta; then 2 × `.single-popular-post` side by side
          (400×260 photo + tag Travel + `<h4>` + meta + excerpt).
       d. "Relavent Stories" (sic, kept verbatim from the reference) —
          dark pill title; **3 rows** identical to the Latest News rows
          (tags: Lifestyle / Science / Travel).
     - Sidebar `lg:col-span-4` — widgets, each with a dark navy pill
       heading (`padding: 12px 20px`):
       a. "Editor's Pick" — feature image (400×260) + tag pill + `<h4>` +
          meta + excerpt; then 3 mini rows (80×60 thumb + `<h6>` title +
          "date / N Comments").
       b. ad placeholder (300×250).
       c. "Newsletter" — intro paragraph ("Here, I focus on a range of
          items and features that we use in life without giving them a
          second thought."), email input (placeholder "Email Address") +
          **Subcribe** button (sic — `#f6214b`, white 12px 500, square),
          trailing line "You can unsubscribe us at any time"; submitting
          swaps in a success message.
       d. "Most Popular" — **4** thumb rows (80×60 + `<h6>` + meta).
       e. "Social Networks" — **4** full-width colored rows (icon +
          "983 Likes/Followers/Subscriber/Subscribe" left, link right
          with left border): fb `#4c63a2` (Like our page), tw `#69c9ff`
          (Follow Us), yt `#c41713` (Subscribe), rss `#f17300`
          (Subscribe).
  4. Footer (`bg #04091e`) — row of **4** link widgets (**Top Products**,
     **Quick Links**, **Features**, **Resources**; white h4, links `#777`
     300 hover white) + **Instragram Feed** column (sic — 8 square
     thumbs) + copyright bar "Copyright © <year> All rights reserved |
     This template is made with ♥ by Lede" + 4 social icons
     (facebook/twitter/dribbble/behance), plus the Component Dock credit
     line.

- **Design tokens extracted from `css/main.css`:**
  - Dark navy ink **`#04091e`** — header-top bar, main-menu nav bar,
    section-title pills (`cat-title`/`title` bg), footer bg.
  - Accent **pink-red `#f6214b`** — category tag pills, "Breaking News:"
    label, subscribe button, all h4/h6 title hover states, header social
    icon hover, `::selection`.
  - Headings color **`#222222`** (Poppins 600, `line-height: 1.2em`);
    body/text **`#777777`** (Poppins 14px 300, `line-height: 1.625em`).
  - Page bg **`#ecf0f1`**; content containers white (`#fff`).
  - Hero overlay `rgba(0, 0, 0, 0.4)` over feature images.
  - Social brand rows: fb `#4c63a2`, tw `#69c9ff`, yt `#c41713`,
    rss `#f17300`.
  - Font: **Poppins** (Google Fonts, 300/400/500/600, latin only).
  - Buttons: `#f6214b` bg, white, 12px 500, `padding: 8px 20px`,
    **border-radius 0** (square). Tag pills: `#f6214b` bg, white, 300,
    `padding: 4px 30px`, inline-block.
  - Section-title pills: dark `#04091e` bg, white 14px 600,
    `padding: 10px 25px` (sidebar `12px 20px`).
  - Inputs: square corners (radius 0).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/lede-<n>/<w>/<h>`); icons → lucide-react (search,
  user, calendar, message-circle, phone, mail, heart) with brand/social
  icons as inline SVG (lucide-react removed brand glyphs); Poppins via
  Google Fonts `<link>` in the root layout; no assets copied. Hero/feature
  images become `<img>` with `object-cover` + a `bg-black/40` overlay and
  headline/meta absolute bottom-left.

Lede lives in `apps/lede` and uses shared components from `packages/ui`
(`cn`).

## Next.js port deltas (vs the React twin `apps/lede`)

1. Vite `document.title` `useEffect` in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Lede — News Magazine Template"); the twin's
   `App.test.tsx` title assertion → `src/app/layout.test.tsx` asserting
   `metadata.title`, and its composition assertions → `src/app/page.test.tsx`.
2. `index.html` Google Fonts `<link>` (Poppins 300/400/500/600) → `<head>`
   links in the root layout; `index.html` description meta → `metadata`
   description with "React" → "Next.js".
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'`,
   `@source` for the app root and `packages/ui`, `@custom-variant dark`, the
   `@theme` tokens ported 1:1 — navy, primary scale `#f6214b`, heading,
   body, page, fb/tw/yt/rss + the Poppins font var — and the `@layer base`
   body rule).
4. `App.tsx` JSX → `src/app/page.tsx` (SERVER component — no state crosses
   sections) with the identical tree: `header` (TopBar → LogoStrip →
   Navbar) → `main` (TopPosts → ticker container → `lg:grid-cols-12`
   content grid: `lg:col-span-8` LatestNews + AdWidget + PopularPosts +
   RelevantStories, `lg:col-span-4` Sidebar) → `Footer`.
5. `#top` / hash anchors stay plain `<a>` elements (static-export safe; the
   twin has no router).
6. `'use client'` on exactly 2 files: `Navbar` (menu + Post Types dropdown
   state) and `Newsletter` (form state). `page`, `layout`, `TopBar`,
   `LogoStrip`, `NewsTicker`, `TopPosts`, `PostRow`, `LatestNews`,
   `AdWidget`, `PopularPosts`, `RelevantStories`, `Sidebar`, `EditorsPick`,
   `MostPopular`, `SocialNetworks`, `Footer` stay server components
   (Footer's copyright year computes at build time).
7. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn`).
8. Vitest: `environment: 'jsdom'`, `oxc.jsx.runtime: 'automatic'` (the app
   tsconfig sets `jsx: "preserve"` for Next.js), setup file = the twin's
   (jest-dom + in-memory Storage polyfill).
9. Coverage excludes are framework-generated only (`**/*.d.ts`, `**/*.css`,
   config and test files) — documented in the root `vitest.config.ts`;
   every source file is covered by tests.
10. Build: `npm run build --workspace @free-nextjs-templates/lede` runs
    `next build` with `output: 'export'` → `apps/lede/out/index.html`;
    `images: { unoptimized: true }` (no image optimizer on static export).

## Requirements

### Requirement: Header with top bar, logo strip, and navigation

The system SHALL render a header composed of a dark top utility bar, a white
logo strip, and a dark navigation bar with links and a search control.

#### Scenario: Top utility bar

- **GIVEN** the Lede page is rendered
- **WHEN** the page loads
- **THEN** the top bar SHALL show four social icons on the left
- **AND** a phone number and an email address SHALL be visible on the right

#### Scenario: Logo strip

- **GIVEN** the header is rendered
- **WHEN** the logo strip is displayed
- **THEN** the site name "Lede" SHALL appear on the left
- **AND** an ad banner placeholder SHALL be visible on the right

#### Scenario: Navigation links

- **GIVEN** the header is rendered
- **WHEN** the navigation bar is displayed
- **THEN** it SHALL show links Home, Archive, Category, Post Types, About, and Contact
- **AND** a search control SHALL be present at the right end of the bar

#### Scenario: Post Types dropdown

- **GIVEN** the navigation bar is rendered
- **WHEN** the user opens the Post Types menu
- **THEN** it SHALL show entries Standard Post, Image Post, Gallery Post, Video Post, and Audio Post

### Requirement: Top posts hero

The system SHALL render a hero area with one large feature post on the left
and two smaller stacked posts on the right, each with a category tag, title,
and meta line.

#### Scenario: Hero layout

- **GIVEN** the page is rendered
- **WHEN** the top-post section is displayed
- **THEN** one large feature post SHALL span the left two-thirds on desktop
- **AND** two smaller posts SHALL be stacked vertically on the right third
- **AND** each post SHALL show a category tag, a headline, and a meta line with author, date, and comment count

### Requirement: Breaking news ticker

The system SHALL render a white ticker strip with a "Breaking News" label
and a headline link.

#### Scenario: Ticker content

- **GIVEN** the top-post section is displayed
- **WHEN** the ticker is rendered
- **THEN** it SHALL show the label "Breaking News" in the accent color followed by a headline link

### Requirement: Latest news list

The system SHALL render a "Latest News" section with at least four
image-left/text-right post rows, each with a tag, title, meta, and excerpt.

#### Scenario: Latest news rows

- **GIVEN** the main post column is displayed
- **WHEN** the Latest News section loads
- **THEN** a section title "Latest News" SHALL be shown
- **AND** at least four post rows SHALL appear, each with an image on the left and a tag, title, meta line, and excerpt on the right

### Requirement: Ad widget

The system SHALL render a full-width ad banner between the Latest News list
and the Popular Posts section.

#### Scenario: In-column ad

- **GIVEN** the main post column is displayed
- **WHEN** the ad widget area is rendered
- **THEN** a full-width ad banner placeholder SHALL be visible between the Latest News and Popular Posts sections

### Requirement: Popular posts

The system SHALL render a "Popular Posts" section with one full-width
feature post followed by a two-column grid of two posts.

#### Scenario: Popular posts content

- **GIVEN** the main post column is displayed
- **WHEN** the Popular Posts section loads
- **THEN** a section title "Popular Posts" SHALL be shown
- **AND** one large feature post SHALL span the full width
- **AND** two additional posts SHALL appear side by side below it, each with an image, tag, title, meta, and excerpt

### Requirement: Relevant stories

The system SHALL render a "Relevant Stories" section with at least three
image-left/text-right post rows.

#### Scenario: Relevant stories rows

- **GIVEN** the main post column is displayed
- **WHEN** the Relevant Stories section loads
- **THEN** a section title "Relavent Stories" SHALL be shown
- **AND** at least three post rows SHALL appear, each with an image on the left and a tag, title, meta, and excerpt on the right

### Requirement: Sidebar widgets

The system SHALL render a sidebar with Editor's Pick, ad, Newsletter, Most
Popular, and Social Networks widgets.

#### Scenario: Sidebar content

- **GIVEN** the blog section is displayed
- **WHEN** the sidebar is rendered
- **THEN** it SHALL show an "Editor's Pick" widget with a feature post and at least two mini post rows
- **AND** an ad placeholder widget
- **AND** a Newsletter widget with an email input and a Subscribe button
- **AND** a "Most Popular" widget with at least three thumb rows
- **AND** a "Social Networks" widget with at least four colored rows listing counts and follow links

#### Scenario: Newsletter submit

- **GIVEN** the Newsletter widget is displayed
- **WHEN** the user enters an email and submits
- **THEN** the widget SHALL indicate the subscription was received (success message)

### Requirement: Footer

The system SHALL render a dark footer with widget columns, a copyright
line, and social icons.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Top Products, Quick Links, Features, Resources, and Instragram Feed columns
- **AND** the Instragram Feed column SHALL show at least six square image tiles
- **AND** a copyright line for the Lede site and social icons SHALL be visible

### Requirement: Page composition and metadata

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Lede app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header in the banner landmark, the top-post hero, ticker, latest-post area, and sidebar in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Lede — News Magazine Template" (exported as `metadata.title` in `src/app/layout.tsx`)

#### Scenario: Static export

- **GIVEN** the app is built
- **WHEN** `npm run build --workspace @free-nextjs-templates/lede` completes
- **THEN** a static export SHALL be produced at `apps/lede/out/index.html`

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

### Requirement: Verification gate

The per-app gate SHALL pass before the work is pushed: typecheck clean, lint
0 errors, all tests passing at 100% coverage, and the static-export build
succeeding.

#### Scenario: Gate passes

- **GIVEN** the implementation is complete
- **WHEN** `bash scripts/verify-app.sh lede` runs
- **THEN** `npx tsc --noEmit` SHALL report 0 errors
- **AND** `npx eslint .` SHALL report 0 errors
- **AND** `npx vitest run` SHALL pass every test at 100% lines/functions/branches/statements for `apps/lede/src/**`
- **AND** `npm run build --workspace @free-nextjs-templates/lede` SHALL produce `apps/lede/out/index.html`

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/lede/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/lede/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npx openspec validate --specs` passes for this spec
- [ ] App typechecks (`npx tsc --noEmit`)
- [ ] Lint clean (`npx eslint .` → 0 errors)
- [ ] Tests at 100% coverage (lines/functions/branches/statements) for `apps/lede/src/**`
- [ ] Build succeeds (`npm run build --workspace @free-nextjs-templates/lede` → `out/index.html`)
- [ ] Section order matches the reference 1:1 (header top bar → logo strip → nav bar → top-post hero → breaking-news ticker → latest news → ad → popular posts → relevant stories → sidebar widgets → footer)
- [ ] Design tokens from the reference used in `@theme` (navy #04091e, accent #f6214b, heading #222222, text #777777, page bg #ecf0f1, social fb #4c63a2 / tw #69c9ff / yt #c41713 / rss #f17300, Poppins)
- [ ] Square corners throughout (radius 0); subscribe button #f6214b bg / white / 8px 20px; category tag pills #f6214b / white / 4px 30px; section-title pills dark navy / white uppercase
- [ ] Hero overlays rgba(0,0,0,0.4) with headline + meta absolute bottom-left
- [ ] Placeholder images are seeded picsum (no copied assets); icons from lucide-react / inline SVG for brands
- [ ] `'use client'` on exactly 2 files (`Navbar`, `Newsletter`); page and layout stay server components
- [ ] README Templates status + BOTH TEMPLATES.md Magazine lines (274 and 2282) marked `[x]`
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
