# Template: Bulletin (News / Magazine Template)

## Purpose

Bulletin is a single-page news magazine website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "NewsFlex" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router with
static export + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "NewsFlex" — news / magazine template
  (source: https://colorlib.com/wp/template/newsflex/).
  TEMPLATES.md has TWO copies of this item (Blog line 280 and Magazine line
  2292 — mark EVERY copy `[x]` when done).
- **Live preview analyzed (React twin's findings):**
  https://preview.colorlib.com/theme/newsbox/ (HTTP 200, title "Newsbox -
  Modern Magazine & Newspaper HTML Template"). NOTE: the live preview slug is
  **`newsbox`**, not `newsflex` — `https://preview.colorlib.com/theme/newsflex/`
  returns 404. Stylesheet `style.css` (47 KB): Raleway Google Fonts via
  `@import`, plus bootstrap/classy-nav/owl.carousel/animate/magnific-popup/
  font-awesome imports. The TEMPLATES.md screenshot
  (`newsbox-free-template.jpg`) matches the rendered DOM.
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/bulletin`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1):** Header (logo "News"+accent word, nav:
  International / Local News / Pages / Sport / Lifestyle, header add area
  "YOUR ADD HERE" banner) → Breaking news ticker (pink "Trending" box +
  scrolling headlines) → Hero carousel (2 slides × 3 posts: one large
  col-md-6 post + two stacked col-md-6 posts, all with dark overlay and
  bottom-left date + white title) → "ALL THE NEWS" tabbed section
  (LATEST / POPULAR / INTERNATIONAL / LOCAL tabs; each pane = 2 large
  style-2 cards + 6 small style-4 thumb-left rows; right sidebar:
  newsletter widget "Subscribe to our newsletter" + ad widget) → Video
  section (bg-image fixed, centered circular play button, date + title
  "Traffic Problems in Time Square", then a video slideshow strip of 6
  style-3 cards) → Top News grid (6 style-2 cards, 3 columns) → Big add
  area (ad placeholder) → Footer (centered logo over hairline, nav:
  Contact Us / Closed Captioning / Site Map, social icons, copyright bar).
- **Design tokens extracted from `style.css`:**
  - Primary accent **hot pink/red `#ef1b48`** (33 refs — "Trending" box,
    buttons `.newsbox-btn`, active tab, hover states on titles/authors/nav/
    footer links, video play buttons, video slideshow top border).
  - Section/light background **`#f0f4f8`** (breaking-news area, newsletter
    widget, category featured posts); white `#ffffff` page bg.
  - Text: ink `#232323` (card titles), `#404040` (nav/footer links, ticker
    text), `#636363` (dates, authors), `#8a8a8a` (inactive tabs), `#a9a9a9`
    (copyright), white on overlays.
  - Button variants: primary = bg `#ef1b48`, white text, min-width 170px,
    height 54px, border-radius **0**, padding 0 30px, font-size 18px,
    font-weight 600, text-transform capitalize; secondary bg `#2f2f2f`;
    tertiary bg `#0b87d6`.
  - Font: **"Raleway", sans-serif** (weights 300–900, Google Fonts).
  - Hero post titles: white, 30px (style-1); card titles 22px/600
    (style-2/3), 16px (style-4); post dates 12px.
  - Video play button: 63×63 circle, bg `#ef1b48`, white icon, hover bg
    `#000`.
  - Newsletter input: full width, 54px, bg `#d4dfe3`, italic 12px,
    centered, no border.
  - Tabs: 12px uppercase, `#8a8a8a`, active `#ef1b48`, no border.
  - Footer logo sits on a 2px `#d6dfe2` hairline; footer nav links `#404040`
    hover `#ef1b48`; social icons `#404040`.
  - Section padding rhythm: 100px top/bottom for major sections; big add
    area `mb-100`.
  - Image overlays: `rgba(0,0,0,.35)`; hero thumbnails dark overlay with
    z-index layering.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/bulletin-<n>/<w>/<h>`); icons → lucide-react (Play,
  Search, Menu, ChevronDown; brand icons as inline SVG — lucide removed
  brand glyphs); no assets copied. The hero carousel auto-advances (5s) with
  prev/next controls; breaking-news ticker scrolls its headlines. The
  LATEST/POPULAR/INTERNATIONAL/LOCAL tabs filter the same news data
  client-side. The header ad area and big add area render placeholder boxes
  ("YOUR ADD HERE" / "YOUR AD HERE").

Bulletin lives in `apps/bulletin` and uses shared components from
`packages/ui` (`Button`, `cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a navbar with the site name "Bulletin", anchor
links to the page's sections, and a header add area.

#### Scenario: Navbar content

- **GIVEN** the Bulletin page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Bulletin" (with the
  accent-colored part matching the original's two-tone logo)
- **AND** it SHALL show links to International, Local News, Pages, Sport,
  and Lifestyle
- **AND** it SHALL show a header add area placeholder ("YOUR ADD HERE")

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** the menu SHALL list every nav link
- **AND** the user SHALL be able to close the menu

### Requirement: Breaking news ticker

The system SHALL render a breaking-news bar below the navbar with a
"Trending" label and a scrolling list of headlines.

#### Scenario: Breaking news content

- **GIVEN** the page is rendered
- **WHEN** the breaking-news bar is displayed
- **THEN** it SHALL show a pink "Trending" label box
- **AND** it SHALL show scrolling headline links (e.g. "Welcome to the
  Component Dock Family." and a longer news teaser)

### Requirement: Hero carousel

The system SHALL render a hero carousel of featured posts that
auto-advances and supports manual navigation.

#### Scenario: Hero slide content

- **GIVEN** the page is rendered
- **WHEN** the hero carousel displays a slide
- **THEN** the slide SHALL show one large post (date + white title over a
  dark-overlay image, e.g. "Traffic Problems in Time Square") beside two
  stacked posts (e.g. "The best way to spend your holliday" and "Sport
  results for the weekend games")

#### Scenario: Carousel navigation

- **GIVEN** any hero slide is displayed
- **WHEN** the user presses the next or previous control
- **THEN** the carousel SHALL show the corresponding slide
- **AND** it SHALL auto-advance every five seconds, cycling back to the
  first slide after the last

### Requirement: All the news tabs

The system SHALL render a tabbed news section titled "All the news" with
LATEST, POPULAR, INTERNATIONAL, and LOCAL tabs, each pane containing two
large cards and six small thumb-left rows.

#### Scenario: Tab bar content

- **GIVEN** the page is rendered
- **WHEN** the news section is displayed
- **THEN** it SHALL show the heading "All the news"
- **AND** it SHALL show the tabs LATEST (active by default), POPULAR,
  INTERNATIONAL, and LOCAL

#### Scenario: Latest pane content

- **GIVEN** the LATEST tab is active
- **WHEN** the pane is displayed
- **THEN** it SHALL show two large post cards (thumbnail on top, date,
  title, author)
- **AND** it SHALL show six small posts (120px thumbnail left, date +
  title right)

#### Scenario: Tab switching

- **GIVEN** the news section is displayed
- **WHEN** the user presses the POPULAR, INTERNATIONAL, or LOCAL tab
- **THEN** the pane SHALL switch to the corresponding category
- **AND** the active tab SHALL be styled with the accent color

#### Scenario: Sidebar widgets

- **GIVEN** the news section is displayed
- **WHEN** the sidebar is rendered
- **THEN** it SHALL show a newsletter widget titled "Subscribe to our
  newsletter" with an email input and a Subscribe button
- **AND** it SHALL show an ad placeholder widget

### Requirement: Newsletter form validation

The system SHALL validate the newsletter email client-side with zod and
report errors accessibly.

#### Scenario: Invalid email

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits a non-email value
- **THEN** the error message SHALL be shown with `role="alert"`
- **AND** the input SHALL be marked `aria-invalid`
- **AND** no success message SHALL show

#### Scenario: Valid email

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits a valid email address
- **THEN** the success message SHALL be shown with `role="status"`
- **AND** the input SHALL be cleared

### Requirement: Video section

The system SHALL render a full-width video section with a centered play
button, date, title, and a strip of video post cards below.

#### Scenario: Featured video content

- **GIVEN** the page is rendered
- **WHEN** the video section is displayed
- **THEN** it SHALL show a circular play button over a background image
- **AND** it SHALL show the date "June 20, 2018" and the title "Traffic
  Problems in Time Square"

#### Scenario: Video slideshow

- **GIVEN** the video section is displayed
- **WHEN** the slideshow strip is rendered
- **THEN** it SHALL show six video post cards, each with a thumbnail, a
  play icon overlay, a date, and a white title
- **AND** the strip SHALL have a 2px accent-colored top border

### Requirement: Top news grid

The system SHALL render a "top news" grid of six post cards in three
columns.

#### Scenario: Top news content

- **GIVEN** the page is rendered
- **WHEN** the top news section is displayed
- **THEN** it SHALL show six post cards (thumbnail on top, date, title,
  author), laid out 3 per row on desktop

### Requirement: Big add area

The system SHALL render a full-width advertisement placeholder below the
top news grid.

#### Scenario: Add placeholder

- **GIVEN** the page is rendered
- **WHEN** the big add area is displayed
- **THEN** it SHALL show a placeholder ad box (e.g. "YOUR AD HERE")
  with 100px bottom margin

### Requirement: Footer

The system SHALL render a footer with a centered logo, footer nav links,
social icons, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site logo centered over a hairline divider
- **AND** it SHALL show the links Contact Us, Closed Captioning, and
  Site Map
- **AND** it SHALL show social media icons (Pinterest, Facebook, Twitter,
  Dribbble, Behance, LinkedIn)
- **AND** it SHALL show the copyright line crediting Component Dock
  (`https://www.componentdock.com/`)

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/bulletin/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's/preview's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and the
commit text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/bulletin/` (excluding `node_modules`,
  `.next`, `out`) is inspected
- **THEN** none SHALL contain the source site's name, domain, preview slug
  or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Bulletin — News Magazine Template",
   description from the twin's `index.html` with "React" → "Next.js");
   asserted by `layout.test.tsx` instead of `App.test.tsx`'s
   `document.title`.
2. `index.html` Google Fonts `<link>` (Raleway 300–900) → root layout
   `<head>`; `layout.test.tsx` asserts the stylesheet link.
3. Vite `src/index.css` → `src/app/globals.css` with `@import 'tailwindcss'`
   - `@source` for the app root and `packages/ui/src`, the twin's
     `@custom-variant dark`, `@theme` tokens 1:1 (accent `#ef1b48`, mist
     `#f0f4f8`, ink `#232323`, inklight `#404040`, meta `#636363`,
     ash `#8a8a8a`, pale `#a9a9a9`, hairline `#d6dfe2`, field `#d4dfe3`, the
     full primary scale, Raleway `--font-sans`), the `@layer base` body rule
     (14px, lh 1.7) and the `ticker-scroll` keyframes + `.animate-ticker`
     marquee class.
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → `Navbar` → `main` (Ticker + Hero +
   the `lg:grid-cols-3` row [NewsTabs | Sidebar] + VideoSection + TopNews +
   BigAdd) → `Footer`. All `href="#top"`/`#section` anchors stay plain
   `<a>` (no router).
5. `'use client'` on exactly 4 files — `Navbar` (dropdown/mobile-menu
   state), `Hero` (carousel state + interval), `NewsTabs` (tab state) and
   `NewsletterForm` (form state); `page`, `layout`, `Ticker`, `Sidebar`,
   `VideoSection`, `TopNews`, `BigAdd`, `PostCard`, `ThumbRow`, `Footer`,
   `BrandIcon` stay server components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button` in
   `NewsletterForm`, `cn` in `Navbar`/`Hero`/`NewsTabs`).
7. Tests: `App.test.tsx` splits into `layout.test.tsx` (metadata + Raleway
   stylesheet + lang) and `page.test.tsx` (composition/landmark/heading
   assertions plus a shell-class check); the 10 component test files port
   1:1.
8. Build gate: `npm run build` runs `next build` with static export
   (`output: 'export'`), verified by `scripts/verify-app.sh bulletin`.
9. Package name `@free-react-templates/bulletin` →
   `@free-nextjs-templates/bulletin`; `zod` added as a direct dependency;
   no react-router anywhere.
10. Static export constraints: no server-only APIs, no dynamic routes;
    images are plain `<img>` with `images.unoptimized: true`.
11. Provenance scrub beyond the twin: source-CSS class references in
    comments (`.newsbox-btn`, `.newsbox-main-menu`) and the preview slug
    are reworded neutrally so no source name appears anywhere under
    `apps/bulletin/`.

## Verification checklist

- [ ] `npx openspec validate --specs` passes for this spec
- [ ] App typechecks (`npx tsc --noEmit`)
- [ ] Lint clean (`npx eslint .` → 0 errors)
- [ ] Tests at 100% coverage (lines/functions/branches/statements) for the app
- [ ] Build succeeds (`npm run build -w @free-nextjs-templates/bulletin`,
      static export produces `out/index.html`)
- [ ] Section order matches the React twin 1:1 (Navbar → Ticker → Hero →
      NewsTabs | Sidebar → VideoSection → TopNews → BigAdd → Footer)
- [ ] Design tokens from the twin used in `@theme` (accent #ef1b48, mist
      #f0f4f8, ink #232323, greys #404040/#636363/#8a8a8a/#a9a9a9,
      hairline #d6dfe2, field #d4dfe3, primary scale, Raleway)
- [ ] Hero carousel: 2 slides × 3 posts, auto-advance 5s, prev/next
      controls wrapping around, gradient overlays + white captions
- [ ] Tabs: LATEST default, 4 tabs, 2 large + 6 small posts per pane,
      accent active-tab underline
- [ ] Ticker: accent "Trending" box + duplicated headline list under
      `.animate-ticker` marquee
- [ ] Newsletter: 54px `bg-field` centered italic input + 54px accent
      button, zod → `role="alert"`/`aria-invalid` vs `role="status"` +
      cleared input
- [ ] Video: 63×63 accent play button over `bg-black/60` overlay, date +
      h2 title, 6-card strip under `border-t-2 border-accent`
- [ ] Footer: centered two-tone wordmark over 2px hairline, 3 nav links,
      6 social icons, copyright with Component Dock link
- [ ] `'use client'` on exactly 4 files (Navbar, Hero, NewsTabs,
      NewsletterForm); `page`/`layout` are server components
- [ ] No ColorLib/preview-slug strings anywhere under `apps/bulletin/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [ ] TEMPLATES.md: BOTH Newsflex rows (Blog line 280, Magazine line 2292)
      marked `[x]`
