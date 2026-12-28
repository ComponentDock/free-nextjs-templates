# Template: Rekindle (Blog Magazine Template)

## Purpose

Rekindle is a single-page blog/magazine website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib "Revive" starter blog/magazine template (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router with
static export + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Revive" — a Bootstrap 4 blog/magazine layout: white
  navbar with a centered logo, full-width photo slider hero with an overlaid
  serif headline and a vertical rotated "share now" social strip, a 2-column
  blog post card grid with a right sidebar (search, Instagram feed, categories,
  popular posts, newsletter, share), and a black 4-column footer
  (source: https://colorlib.com/wp/template/revive/).
  TEMPLATES.md has **TWO copies** of this item (Blog line 287 and Magazine
  line 2296 — mark both `[x]` when done).
- **Preview URL:** https://preview.colorlib.com/theme/revive/ (the live DOM is
  the primary reference and matches the screenshot: white navbar with the
  centered wordmark flanked by italic serif links, full-bleed lifestyle photo
  with the white serif headline "Make the world a better place with camera",
  the rotated "SHARE NOW" strip on the far left, light lavender-grey post
  cards and sidebar widgets, solid black footer).
- **Screenshot:** `revive-free-template-1.jpg` — editorial/magazine blog as
  described above.
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/rekindle`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** skip link → sticky white
  navbar (left links Home/Category/Archive, centered wordmark "Rekindle",
  right links Elements/Blog Detail/Contact, hamburger mobile menu) → main:
  home banner (4-slide full-width photo carousel with the white serif h1
  overlaid left, a rotated share strip with Facebook/Twitter/Pinterest +
  "sharre now", and slide indicators) → 8-card two-column blog grid (light
  `#f9f9ff` cards: photo, serif title link, date + comment meta, excerpt,
  "Read More" + arrow, folder category tag; hover → white + soft shadow) →
  pagination (Previous, 01–04, 09, Next, square corners) → right sidebar (six
  `#f9f9ff` widget boxes: Search Posts form, Instagram ×6 3-col grid,
  "Catgories" ×5 with counts, Popular Posts ×4, Newsletter email + dark
  Subscribe button, "Share this post" icons) → black footer (About Us blurb,
  Newsletter tagline + email form with white arrow button, "Instragram Feed"
  ×8, "Follow Us" ×4 socials, copyright bar with the Component Dock credit).
- **Design tokens extracted from the twin's `index.css`:**
  - Primary ink **`#13113a`** (deep navy — nav hover/active, widget titles,
    Read More, pagination, Subscribe button, `::selection`).
  - Body text **`#706f87`** (muted slate — body, category tags, cat-list rows).
  - Light section ground **`#f9f9ff`** (mist — post cards + sidebar widget
    boxes); card hover shadow `0 20px 30px rgba(0,35,71,0.1)`.
  - Footer ground **`#000000`**.
  - Fonts: **Playfair Display** (400/600/700, headings/nav serif) + **Open
    Sans** (400/500/600, body) — Google Fonts via `<link>`.

## Requirements

### Requirement: Page header

The system SHALL render a white sticky navbar with a centered wordmark and
flanking navigation links, plus a mobile menu toggler.

#### Scenario: Navbar content

- **GIVEN** the Rekindle page is rendered
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the wordmark "Rekindle" centered in serif bold
- **AND** it SHALL show the links Home, Category and Archive on the left of
  the wordmark
- **AND** it SHALL show the links Elements, Blog Detail and Contact on the
  right of the wordmark
- **AND** the links SHALL be italic serif, black, turning `#13113a` on hover
  and when active
- **AND** the Home link SHALL carry `aria-current="page"`

#### Scenario: Mobile menu

- **GIVEN** the viewport is narrower than the `md` breakpoint
- **WHEN** the visitor activates the menu control
- **THEN** the control SHALL toggle between "Open menu" and "Close menu"
  labels with `aria-expanded` following the state
- **AND** all six links SHALL be revealed in the mobile panel
- **AND** activating the control again or a link inside the panel SHALL close
  it

### Requirement: Home banner

The system SHALL render a full-width image slider with an overlaid headline,
a vertical share strip and slide indicators.

#### Scenario: Banner content

- **GIVEN** the hero banner is displayed
- **WHEN** the page loads
- **THEN** the banner SHALL show a full-width carousel of four seeded photo
  slides
- **AND** each slide SHALL show the white serif headline "Make the world a
  better place with camera" overlaid on the left, as the page's only `h1`
- **AND** the banner SHALL show a vertically rotated share strip at the far
  left with Facebook, Twitter and Pinterest links and the label "sharre now"

#### Scenario: Banner behaviour

- **GIVEN** the banner is displayed
- **WHEN** its controls are inspected
- **THEN** it SHALL render one indicator button per slide, labelled "Go to
  slide N", with the active slide marked `aria-current="true"`
- **AND** activating an indicator SHALL switch the visible slide
- **AND** the banner SHALL auto-advance every 4000 ms, wrapping around, and
  SHALL clear its timer on unmount

### Requirement: Blog post grid

The system SHALL render a two-column grid of eight blog post cards with a
photo, a serif title link, a meta row, an excerpt, a read-more link and a
category tag.

#### Scenario: Post card content

- **GIVEN** the blog post area is displayed
- **WHEN** the grid renders
- **THEN** the main column SHALL show eight post cards in a two-column grid
- **AND** each card SHALL show an image (seeded `rekindle-*` placeholder),
  a serif `h3` title link, a meta row with a date and a comment count, an
  excerpt paragraph, a "Read More" link with an arrow, and a category tag
  with a folder icon
- **AND** hovering a card SHALL turn its background white and add the soft
  shadow `0 20px 30px rgba(0,35,71,0.1)`

### Requirement: Pagination

The system SHALL render pagination controls below the post grid.

#### Scenario: Pagination display

- **GIVEN** the blog section is scrolled to the bottom
- **WHEN** the pagination renders
- **THEN** it SHALL expose the landmarks labelled "Pagination" with Previous,
  the page numbers 01, 02, 03, 04 and 09, and Next
- **AND** every control SHALL be a link with square corners (`rounded-none`)
  on a transparent background

### Requirement: Sidebar

The system SHALL render a right sidebar with a search widget, an Instagram
grid, a categories list, popular posts, a newsletter form and share icons.

#### Scenario: Sidebar content

- **GIVEN** the sidebar is displayed
- **WHEN** the page loads
- **THEN** it SHALL be the complementary landmark labelled "Sidebar" with
  exactly six widget boxes on the `#f9f9ff` ground with generous padding
- **AND** the search widget SHALL show a text input with placeholder "Search
  Posts" and a submit button labelled "Search" inside a `role="search"` form
  that does not navigate on submit
- **AND** the Instagram widget SHALL show six square thumbnails in a
  3-column grid
- **AND** the "Catgories" widget SHALL list Fashion 59, Travel 09,
  Lifestyle 24, Shopping 44 and Food 15 as rows with the count right-aligned
- **AND** the "Popular Posts" widget SHALL show four posts, each with a small
  thumb, a title link and an "author | date" line
- **AND** the "Newsletter" widget SHALL show an email input and a dark
  Subscribe button whose submit does not navigate
- **AND** the "Share this post" widget SHALL show four social icon links

### Requirement: Footer

The system SHALL render a black footer with an about column, a newsletter
form, an Instagram feed, social links and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page scrolls to it
- **THEN** the footer SHALL sit on a black ground with white serif column
  headings "About Us", "Newsletter", "Instragram Feed" and "Follow Us"
- **AND** the "About Us" column SHALL show a blurb paragraph
- **AND** the "Newsletter" column SHALL show the tagline "Stay update with
  our latest" and an email form with a white arrow submit button whose
  submit does not navigate
- **AND** the "Instragram Feed" column SHALL show eight square thumbnails in
  a 3-column grid
- **AND** the "Follow Us" column SHALL show the tagline "Let us be social"
  and four social icon links
- **AND** the bottom bar SHALL show the copyright line with the Component
  Dock credit link

### Requirement: Page composition

The system SHALL compose all sections in a single page with a skip link, the
banner/main/contentinfo landmarks, the reference section order and the
exported metadata.

#### Scenario: Full page render

- **GIVEN** the Rekindle app is rendered
- **WHEN** the page loads
- **THEN** the first tab stop SHALL be a "Skip to main content" link to
  `#main`
- **AND** the navbar SHALL be in the banner landmark, every section SHALL be
  in the main landmark, and the footer SHALL be in the contentinfo landmark
- **AND** the sections SHALL appear in the order Home banner, Blog posts,
  Pagination, Sidebar, with the footer last
- **AND** the exported metadata title SHALL be "Rekindle — Blog Magazine
  Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer. The credit replaces the source's own credit line and SHALL NOT
change the footer's layout otherwise.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer bottom bar is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/rekindle/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/rekindle/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Rekindle — Blog Magazine Template",
   description from the twin's `index.html` with "React" → "Next.js");
   asserted by `layout.test.tsx` instead of `App.test.tsx`'s
   `document.title`.
2. The twin's Google Fonts `<link>` (Playfair Display 400/600/700 + Open
   Sans 400/500/600) moves into the root layout's `<head>`;
   `layout.test.tsx` asserts the hoisted stylesheet. `next/font` is avoided
   because its bundler-only loader does not run under vitest.
3. Vite `src/index.css` → `src/app/globals.css` with `@import
'tailwindcss'` + `@source` for the app root and `packages/ui/src`, the
   twin's `@theme` tokens 1:1 (ink `#13113a`, muted `#706f87`, mist
   `#f9f9ff`, `--font-serif` Playfair Display, `--font-sans` Open Sans) and
   the `@layer base` rules (smooth scroll, white/`#706f87` body, ink
   `::selection`).
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → skip link → `Navbar` → `main` (Banner →
   the 8/4 grid: BlogGrid + Pagination in the left column, Sidebar in the
   right) → `Footer`. All `href="#"` anchors stay plain `<a>` (no router;
   static export has no client-side navigation).
5. `'use client'` on exactly 4 files — `Navbar` (menu state), `Banner`
   (slide index + 4000 ms interval), `Sidebar` (form `onSubmit` handlers)
   and `Footer` (form `onSubmit` handler); `page`, `layout`, `BlogGrid`,
   `Pagination` and `SocialIcons` stay server components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `Navbar`, `Banner`, `SocialIcons`); no `zod` — neither form validates.
7. Vite entry (`main.tsx`, `index.html`, `vite.config.ts`, the
   `injectUiSource` plugin) is dropped: the App Router route segment provides
   the entry and `globals.css` carries explicit `@source` directives; static
   export via `next.config.mjs` `output: 'export'` +
   `images.unoptimized: true` (all images are plain `<img>` with seeded
   picsum URLs).
8. `App.test.tsx` splits into `layout.test.tsx` (metadata + font stylesheet
   - `lang`) and `page.test.tsx` (skip link, landmark composition, section
     order, shell classes); the six component test files port 1:1.
9. Provenance scrub: no file under `apps/rekindle/` may name the source
   design or its domain (the twin's neutral "reference design" wording in
   `globals.css` is kept).
10. `package-lock.json` is committed (npm workspaces), unlike the React
    repo's bun lockfile rule.

## Recreation decisions (inherited from the twin)

- Brand name "Rekindle" replaces the source name; the multi-page links
  (Category, Archive, Elements, Blog Detail, Contact) are decorative
  anchors to `#`.
- Photos → seeded picsum placeholders (`picsum.photos/seed/rekindle-<n>/…`):
  banner slides 1600×900 (4), card thumbs 800×600 (8), Instagram squares
  200×200 (6 sidebar + 8 footer), popular-post thumbs 120×120 (4); no
  assets copied.
- Icons → lucide-react where available; the five brand social icons are
  hand-inlined SVG paths (never copied assets).
- Original content quirks are kept as copy: "Catgories", "sharre now",
  "Instragram Feed", "Stay update with our latest"; the newsletter button
  reads "Subscribe" (the twin's chosen wording for the source typo).
- The slider auto-advances with a tiny `setInterval` effect and labelled
  indicators (the source uses owl-carousel).
- Skip link "Skip to main content" (existing convention).

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx tsc --noEmit`)
- [x] Lint clean (`npx eslint .` → 0 errors)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for the
      app
- [x] Build succeeds (`npm run build -w @free-nextjs-templates/rekindle`,
      static export produces `out/index.html` with the metadata title, the
      Playfair Display + Open Sans stylesheet, the componentdock.com credit
      and the rendered `rekindle-*` picsum seeds)
- [x] Section order matches the React twin 1:1 (skip link → Navbar → Banner
      → Blog grid → Pagination → Sidebar → Footer)
- [x] Design tokens from the twin used in `@theme` (ink #13113a, muted
      #706f87, mist #f9f9ff, Playfair Display serif, Open Sans sans)
- [x] Navbar: white sticky bar, centered "Rekindle" wordmark, left links
      Home/Category/Archive, right links Elements/Blog Detail/Contact,
      italic serif links turning #13113a on hover/active, Home
      `aria-current`, mobile menu opening/closing on toggle and link
- [x] Banner: 4-slide seeded photo carousel, white serif h1 overlaid left,
      rotated "sharre now" share strip (FB/Twitter/Pinterest), indicators
      with `aria-current`, 4000 ms autoplay + unmount cleanup
- [x] Blog grid: 8 cards in 2 columns; photo, serif title, date + comment
      meta, excerpt, Read More + arrow, folder category tag; hover → white
      bg + soft shadow
- [x] Pagination: Previous / 01 02 03 04 09 / Next, square corners
- [x] Sidebar: six `#f9f9ff` boxes — Search Posts form (no navigation),
      Instagram 6-square grid, Catgories 5 rows with counts, Popular Posts
      4 rows, Newsletter email + dark Subscribe button (no navigation),
      Share this post ×4
- [x] Footer black: About Us blurb, Newsletter form + white arrow button
      (no navigation), Instragram Feed 8 squares, Follow Us 4 icons,
      copyright bar + Component Dock credit link
- [x] `'use client'` on exactly 4 files (`Navbar`, `Banner`, `Sidebar`,
      `Footer`); `page`/`layout` are server components
- [x] No ColorLib/source-slug strings anywhere under `apps/rekindle/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [x] TEMPLATES.md: BOTH Revive rows (Blog line 287, Magazine line 2296)
      marked `[x]`
