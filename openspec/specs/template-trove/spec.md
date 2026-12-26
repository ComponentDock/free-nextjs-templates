# Template: Trove (Blog Template)

## Purpose

Trove is a single-page blog/magazine landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Bounty" website template design (see TEMPLATES.md), built under
a different name with the monorepo stack: Next.js (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Bounty" — blog/magazine template
  (source: https://colorlib.com/wp/template/bounty/).
- **Preview analyzed (HTTP 200):** https://preview.colorlib.com/theme/bounty/
  (live preview DOM fetched and parsed; stylesheet `css/main.css` extracted
  for tokens). NOTE: the preview's internal `<title>` reads "Ruft Blog" and
  the root stylesheet is shared with the Ruft template — this is ColorLib
  leftover naming; the rendered content matches the Bounty screenshot 1:1
  (same post titles "2nd Gen Smoke Alarm get up from sleep", author
  "Marvel Maison", date "13th Oct, 2018", excerpt "There is a moment in the
  life of any aspiring astronomer..."), so the preview IS the Bounty design.
  TEMPLATES.md screenshot `bounty-free-template.jpg` used as visual
  cross-check: white header with purple script logo "Bounty" and centered
  search bar, uppercase nav row, 4-up stories strip, 3 large image columns
  with bottom-left white overlay text (title + avatar + author + date +
  excerpt), 2-column post grid, dark charcoal sidebar widgets, black footer.
- **Section order (1:1):** Header-top (logo left + search trigger icon
  right) → Nav menu (HOME, CATEGORY, ARCHIVE, PAGES ▾, BLOG ▾, CONTACT) →
  Search overlay (hidden until the search trigger is clicked: full-width
  purple-gradient bar with white placeholder "Search or enter website
  name." and close icon) → Top stories strip (thumbnail + h6 title +
  uppercase date, thin vertical dividers) → Featured post area (3 large
  cards: image + bottom-left white overlay panel with h2 title, author
  avatar + name + uppercase date, excerpt) → Post grid (2-col, 8 cards:
  image + white panel overlapping the image bottom with h4 title, excerpt,
  meta row: date + comments count) → Pagination (Previous · 01 02 03 04 09
  · Next) → Sidebar (4 dark widgets: About "Peter Anderson" with avatar +
  bio + social icons, Popular posts list of 8, "Post Categories" list with
  counts, "Post Tags" pill list) → Footer (black, 4 columns: About Us +
  Newsletter form | Instagram Feed 8-image grid | Follow Us social links;
  footer-bottom row: copyright + Component Dock credit).
- **Design tokens extracted from `css/main.css` + preview DOM:**
  - Fonts: body **"Roboto", sans-serif** (14px, weight 400, color
    **#828bb2**); headings **"Rubik", sans-serif** (weight 500).
  - Primary brand gradient: `linear-gradient(90deg, #7c32ff 0%, #c738d8
100%)` (purple → magenta) — search overlay background, newsletter
    subscribe button, pagination active/hover page link, tag hover,
    social-link hover.
  - Secondary: **#415094** (dark indigo) — post card h4 titles, nav link
    hover color, shadow tint `rgba(65, 80, 148, …)`.
  - Body/meta text: **#828bb2** (slate) — card excerpts, meta rows,
    category widget links; uppercase meta labels 12px.
  - Sidebar widgets: background **#1e1c27** (dark charcoal), widget
    headings white with 1px `rgba(130, 139, 178, 0.4)` bottom border;
    tags: `rgba(130, 139, 178, 0.3)` background, links #828bb2 weight 300.
  - Footer: background **#000**; footer titles 16px #fff weight 600.
  - Featured overlay: h2 white; meta block separated by 1px
    `rgba(255, 255, 255, 0.25)`; round avatar; uppercase date.
  - Post cards: white details panel overlapping the image bottom, shadow
    `0 10px 30px rgba(65, 80, 148, 0.1)`; h4 #415094; meta #828bb2
    uppercase spans with icon + text.
  - Top stories items: separated by 1px `rgba(65, 80, 148, 0.15)`
    border-right.
  - Hover interactions: images `scale(1.1)` (transition .3s); titles get
    the purple→magenta gradient text on hover; tag pills hover to gradient
    background.
  - Subscribe button: gradient background, #fff, weight 300, absolutely
    positioned right/top inside the input.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/trove-<n>/<w>/<h>`: stories thumbs 120×90, featured
  800×500, post cards 800×500, avatars, instafeed 90×90); icons →
  lucide-react (Search, X, Calendar, MessageCircle, ChevronDown,
  ChevronLeft/Right) + inline-SVG `BrandIcon` for socials; Roboto + Rubik
  via Google Fonts `<link>` in `layout.tsx`; brand colors in `@theme`; logo
  rendered as styled text "Trove"; the featured area renders as a static
  3-card grid (structure faithful, no JS carousel dependency); search
  overlay toggles open/close on the header search icon; no assets copied.
- **Copy notes:** the original repeats the same post titles ("2nd Gen
  Smoke Alarm get up from sleep", "An Stormy Evening"), author "Marvel
  Maison", and the same astronomer excerpt on every card. Keep the same
  kind of content; titles/excerpts may be paraphrased or varied per card.
  The tag typo "Techlology" SHALL be corrected to "Technology"
  (documented deviation). "PAGES" and "BLOG" nav items have dropdowns
  (Pages → Elements / Blog / Blog Details) — rendered as button-toggled
  dropdowns closing on link choice.

Trove lives in `apps/trove` and may use shared components from
`packages/ui` (`cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top header with the site name "Trove", a search
trigger icon, and a navigation menu with dropdowns.

#### Scenario: Header content

- **GIVEN** the Trove page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the site name "Trove" on the left and a
  search trigger icon on the right
- **AND** the navigation SHALL show uppercase links Home, Category,
  Archive, Pages, Blog, and Contact

#### Scenario: Search overlay

- **GIVEN** the header is rendered
- **WHEN** the user clicks the search trigger icon
- **THEN** a full-width search bar SHALL appear with the placeholder
  "Search or enter website name." on a purple-gradient background
- **AND** clicking the close icon SHALL hide it again

#### Scenario: Pages and Blog dropdowns

- **GIVEN** the navigation is rendered
- **WHEN** the user clicks the Pages button
- **THEN** a dropdown SHALL open listing Elements, Blog, and Blog Details
- **AND** clicking a dropdown link SHALL close the dropdown
- **AND** the Blog button SHALL toggle its own dropdown (Blog Details)
  independently of the Pages dropdown

### Requirement: Top stories strip

The system SHALL render a full-width strip of story cards above the
featured area, each with a thumbnail, title, and date.

#### Scenario: Stories display

- **GIVEN** the page is rendered
- **WHEN** the stories strip is displayed
- **THEN** it SHALL show six story cards, each with a small thumbnail
  image, a story title, and an uppercase date
- **AND** cards SHALL be separated by thin vertical dividers (the last
  card has no divider)

### Requirement: Featured post area

The system SHALL render a featured area of large image cards with
bottom-left overlay text.

#### Scenario: Featured slide content

- **GIVEN** the featured area is rendered
- **WHEN** a featured card is displayed
- **THEN** it SHALL show a full-width image with a white title overlaid at
  the bottom
- **AND** the overlay SHALL include an author row (circular avatar, author
  name, uppercase date) and an excerpt paragraph
- **AND** hovering the card SHALL zoom the image slightly

### Requirement: Post grid and pagination

The system SHALL render a two-column grid of post cards plus a pagination
row.

#### Scenario: Post card

- **GIVEN** the post grid is rendered
- **WHEN** a post card is displayed
- **THEN** it SHALL show a post image with a white details panel
  overlapping its bottom edge
- **AND** the panel SHALL show a dark-indigo title, an excerpt, and a meta
  row with an uppercase date and a comments count (e.g. "05")

#### Scenario: Pagination

- **GIVEN** the post grid is rendered
- **WHEN** the pagination row is displayed
- **THEN** it SHALL show Previous / Next links and page links 01, 02, 03,
  04, 09
- **AND** the active page link SHALL have a purple-gradient background
  and `aria-current="page"`

### Requirement: Sidebar widgets

The system SHALL render a right-side sidebar with four dark widgets:
about, popular posts, categories, and tags.

#### Scenario: Sidebar content

- **GIVEN** the sidebar is rendered
- **WHEN** the page loads
- **THEN** the About widget SHALL show an avatar, the name "Peter
  Anderson", a short bio, and social icon links
- **AND** the Popular Posts widget SHALL list eight posts with thumbnails,
  titles, and uppercase dates
- **AND** the Post Categories widget SHALL list categories with counts
  (e.g. International (56), Tours and Travels (45))
- **AND** the Post Tags widget SHALL list tag pills (e.g. Lifestyle, Art,
  Adventure, Food, Technology, Fashion)

### Requirement: Footer

The system SHALL render a black footer with an About Us column, a
Newsletter subscribe form, an Instagram feed, and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** the About Us column SHALL show a description paragraph
- **AND** the Newsletter column SHALL show an email input with a
  subscribe button
- **AND** an Instagram Feed column SHALL show an 8-image grid
- **AND** a Follow Us column SHALL show social icon links

#### Scenario: Newsletter validation

- **GIVEN** the footer is rendered
- **WHEN** the user submits the newsletter form with an invalid email
- **THEN** the form SHALL show the per-field error "Please enter a valid
  email address."
- **AND** a valid email SHALL show the success message "Thanks for
  subscribing!"
- **AND** editing the field after an error SHALL clear the error

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and page metadata.

#### Scenario: Full page render

- **GIVEN** the Trove app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Header in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the page SHALL export metadata with the title "Trove"

### Requirement: Static export validity

The app SHALL build with `output: 'export'` into `out/` with no
server-only APIs, no dynamic routes, and plain `<img>` elements
(`images.unoptimized`).

#### Scenario: Static export

- **GIVEN** `npm run build` runs for `apps/trove`
- **WHEN** the build completes
- **THEN** `apps/trove/out/index.html` SHALL exist
- **AND** the exported HTML SHALL contain `<title>Trove</title>` and a
  link to `https://www.componentdock.com/`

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
under `apps/trove/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/trove/` is inspected (excluding
  `node_modules`, `.next`, `out`)
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title = 'Trove'` effect is
   dropped → `metadata.title = 'Trove'` (+ `metadata.description` copied
   verbatim from the twin's `index.html` with "React" → "Next.js").
2. Roboto + Rubik via Google Fonts `<link>` tags in the App Router
   `layout.tsx` `<head>` (the twin's exact URL; `next/font` not used — its
   loader does not run under vitest).
3. All navigation is same-page `#` anchors, so no `next/navigation` /
   `next/link` is needed (plain `<a>`).
4. `'use client'` on exactly 2 files (`Header` — search/dropdown state,
   `Footer` — zod subscribe form state); `page`, `layout`, and the other
   components stay server components (the twin's `App` held no shared
   state besides the title effect).
5. `src/index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines, `@theme` tokens, `@utility brand-gradient` and the `@layer base`
   rules ported unchanged (incl. `@custom-variant dark` — the twin has no
   dark-mode toggle, but the variant is kept so `dark:` classes compile
   identically).
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `Pagination`).
7. No `localStorage`; `src/test/setup.ts` = jest-dom only (the twin's is
   identical).
8. `App.test.tsx` → `src/app/page.test.tsx` (composition + attribution;
   the title assertion moves to `src/app/layout.test.tsx` against the
   `metadata` export) + the seven component tests ported 1:1.
9. Vite configs (`vite.config.ts`, `injectUiSource`) do not exist here —
   the Next app uses `next.config.mjs` (`output: 'export'`,
   `images.unoptimized`) + `postcss.config.mjs` (`@tailwindcss/postcss`).
10. Static export requires no server-only APIs; images are plain `<img>`
    tags pointing at seeded picsum URLs.

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-trove`.
- [x] `scripts/verify-app.sh trove` (typecheck + lint + 100% coverage
      tests + static-export build) passes before push.
- [x] Section order matches the reference 1:1: header-top (logo + search
      trigger) → nav with Pages/Blog dropdowns → search overlay → stories
      strip (6 cards) → featured area (3 cards) → post grid (8 cards) →
      pagination → sidebar (about/popular/categories/tags) → footer
      (about/newsletter/instafeed/socials).
- [x] Brand tokens (gradient `#7c32ff → #c738d8`, `#415094`, `#828bb2`,
      `#1e1c27` widget bg, `#000` footer) are in `@theme` and used via
      Tailwind classes.
- [x] Fonts Roboto + Rubik loaded via Google Fonts `<link>`; no font or
      image assets copied from the original.
- [x] All images are seeded picsum placeholders
      (`picsum.photos/seed/trove-<n>/<w>/<h>`).
- [x] Static export builds: `apps/trove/out/index.html` exists with
      `<title>Trove</title>`.
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit message.
- [x] Navigation bar — the header shows the site name "Trove" on the left
      and a search trigger icon on the right; uppercase nav links Home,
      Category, Archive, Pages, Blog, Contact; search overlay and both
      dropdowns toggle.
- [x] Top stories strip — six story cards, each with thumbnail, title and
      uppercase date, divided by thin vertical rules.
- [x] Featured post area — three cards with image, overlaid white title,
      author row (avatar/name/date) and excerpt.
- [x] Post grid and pagination — eight cards with overlapping white panel
      (indigo title, excerpt, date + comments meta); Previous / 01 02 03
      04 09 / Next with the gradient active page.
- [x] Sidebar widgets — About (avatar, Peter Anderson, bio, socials),
      Popular Posts (8), Post Categories with counts, Post Tags pills.
- [x] Footer — About Us paragraph, newsletter form (error
      "Please enter a valid email address." / success "Thanks for
      subscribing!"), 8-image Instagram grid, Follow Us socials,
      copyright + Component Dock credit.
- [x] Page composition — banner / main / contentinfo landmarks and
      `metadata.title` "Trove".
