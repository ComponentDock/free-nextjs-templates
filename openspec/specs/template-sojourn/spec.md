# Template: Sojourn (Travel Blog Template)

## Purpose

Sojourn is a single-page travel/lifestyle blog website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib "Sasha" blog template (see TEMPLATES.md), built under a different name
with the monorepo stack: Next.js App Router with static export + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Sasha" — a minimal travel/lifestyle blog layout: a
  two-tier header (light bar with the centered/left logo, tagline and hamburger
  trigger; dark `#171717` uppercase nav bar below), a full-width 50vh banner
  slider with a `rgba(0,0,0,0.25)` dark overlay and centered white content
  (bordered category tag, uppercase title, square Read More button), a
  two-column body (2-column post grid where the first and sixth cards span the
  full width + right sidebar with About/Newsletter/Instagram/Recent Posts/Ad
  widgets), a full-width Instagram strip, and a minimal white footer
  (source: https://colorlib.com/wp/template/sasha/).
  TEMPLATES.md has **ONE copy** of this item (Blog line 289 — mark it `[x]`
  when done).
- **Preview URL:** https://preview.colorlib.com/theme/sasha/ (the live DOM and
  stylesheet were analyzed in the React twin's prep; the screenshot
  `sasha-free-template.jpg` matches: rust-accented travel blog, dark nav bar,
  photo banner slider, two-column post grid).
- **Screenshot:** `sasha-free-template.jpg` — travel/lifestyle blog as
  described above.
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/sojourn`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** skip link → header (light
  top bar: "Sojourn" wordmark + "Travel & Lifestyle Blog" tagline + hamburger
  trigger; dark `#171717` nav bar with Home/Features/Categories/About/Contact —
  Home `aria-current="page"`; fixed left slide-in dialog panel with the same
  links, closable via trigger/X/overlay, body scroll locked while open) →
  main: banner slider (2 seeded photo slides crossfading, dark overlay,
  centered white bordered category tag + uppercase serif title + square white
  Read More button, labelled dot indicators, prev/next round chevron buttons,
  5000ms autoplay) → 8/4 grid: post grid (8 posts in 2 columns, posts 1 and 6
  `md:col-span-2`, each photo link → brand category → serif h2 title link →
  meta row date + MessageCircle comments + 3 social icons → excerpt → square
  brand "Read more" button) + sidebar (5 bordered widgets: About the author
  "Emily Hart" / "Travel writer & photographer" / bio; Newsletter email form
  with `role="status"` success and `role="alert"` error; Instagram 3-col ×6
  tiles; Recent Posts ×4 with 100×100 thumbs; dashed Advertisement
  placeholder) → Instagram strip (6 tiles, `grid-cols-3 md:grid-cols-6`, hover
  zoom + dark overlay) → footer (white, "Sojourn" serif logo left, copyright
  - Component Dock credit center, 4 social icons right).
- **Design tokens extracted from the twin's `index.css`:**
  - Primary brand **rust `#af7152`** (`--color-brand`, plus a full
    `--color-primary-50…900` scale so shared `Button`/`ButtonLink` `primary`
    variants resolve to `#af7152`): active/hover nav links, category labels,
    newsletter submit, hover buttons, `::selection`.
  - Surfaces: **`#171717`** ink (dark nav bar + body text), `#ffffff` cards,
    `#f7f7f7` mist (ad widget ground), `#e1e1e1` soft (widget borders),
    `#eaeaea` hairline (header/footer borders).
  - Meta text **`#999999`**; square corners (`rounded-none`) on all buttons;
    11px uppercase tracking `[0.2em]/[0.25em]` labels.
  - Fonts: **Poppins** (serif-stack headings/titles), **Lato**
    (nav/buttons/widget titles), **Raleway** (body/footer) — Google Fonts via
    `<link>`.

## Requirements

### Requirement: Two-tier header

The system SHALL render a two-tier header with a light logo bar (site name,
tagline, hamburger trigger) and a dark uppercase navigation bar, plus a
slide-in navigation dialog.

#### Scenario: Header-top content

- **GIVEN** the Sojourn page is rendered
- **WHEN** the header-top bar is displayed
- **THEN** it SHALL show the site name "Sojourn" as a serif link, the tagline
  "Travel & Lifestyle Blog", and a hamburger button labelled "Open navigation
  menu"
- **AND** the trigger SHALL carry `aria-expanded` and `aria-controls` pointing
  at the slide-in panel

#### Scenario: Header-bottom navigation

- **GIVEN** the page is rendered
- **WHEN** the dark nav bar is displayed (hidden below the `lg` breakpoint)
- **THEN** it SHALL show a navigation landmark labelled "Main navigation"
  with the links Home, Features, Categories, About and Contact
- **AND** the Home link SHALL carry `aria-current="page"` and the active rust
  color; the remaining links SHALL be white and turn rust on hover

#### Scenario: Slide-in navigation panel

- **GIVEN** the header is rendered
- **WHEN** the visitor activates the hamburger trigger
- **THEN** a dialog labelled "Slide-in navigation" SHALL open as a fixed white
  left panel listing all five nav items (active rust), with a close button
  labelled "Close navigation menu" and a full-screen overlay
- **AND** the trigger SHALL toggle `aria-expanded`
- **AND** activating the close button or the overlay SHALL close the panel
- **AND** while the panel is open the body scroll SHALL be locked, and the
  lock SHALL be released on close and on unmount

### Requirement: Banner slider

The system SHALL render a full-width banner slider with a dark overlay,
centered slide content, dot indicators, arrow controls, and autoplay.

#### Scenario: Banner slide content

- **GIVEN** the page is rendered
- **WHEN** the banner region labelled "Featured slides" is displayed
- **THEN** it SHALL be `h-[50vh] min-h-[360px]` with two seeded photo slides
  crossfading (`opacity-100` active, `opacity-0` + `aria-hidden` inactive)
- **AND** a `rgba(0,0,0,0.25)` overlay SHALL sit above the images
- **AND** the centered white content SHALL show a bordered uppercase category
  tag ("Lifestyle", "Travel"), an uppercase serif `h2` title ("Natural
  summer", "Cruise to Alaska"), and a square white "Read More" link that turns
  rust on hover

#### Scenario: Banner controls and autoplay

- **GIVEN** the banner slider is displayed
- **WHEN** the user inspects the controls
- **THEN** labelled dot indicators ("Go to slide N") SHALL mark the active
  slide with `aria-current="true"`
- **AND** prev/next round chevron buttons labelled "Previous slide" / "Next
  slide" SHALL wrap around at both ends
- **AND** the slider SHALL auto-advance every 5000ms, cleaning up its timer
  on unmount

### Requirement: Post grid

The system SHALL render a two-column blog post grid where the first and sixth
cards span the full width, each post with a photo, category, title, meta,
excerpt, and read-more button.

#### Scenario: Grid post content

- **GIVEN** the page is rendered
- **WHEN** the grid region labelled "Blog posts" is displayed
- **THEN** it SHALL show eight posts in twin order (Cruise to Alaska, Russian
  River, Workout for the Road, California 'Tunnel Tree', Hawaiian Prints, What
  to Explore in Key West, ROAD TRIP TRAVEL GEAR, Cruising into Spring)
- **AND** each post SHALL show a seeded 900×560 photo link, a brand uppercase
  category, a serif `h2` title link, a meta list (date, MessageCircle comment
  count, three social icon links), a lorem excerpt, and a square "Read more"
  button

#### Scenario: Full-width cards

- **GIVEN** the grid is displayed
- **WHEN** the cards are laid out at the `md` breakpoint and above
- **THEN** the first and sixth articles SHALL carry `md:col-span-2`
- **AND** the other six articles SHALL not

### Requirement: Sidebar widgets

The system SHALL render a sidebar (complementary landmark "Sidebar") with an
author widget, a newsletter widget, an Instagram grid, a recent posts list,
and an advertisement placeholder.

#### Scenario: About the author widget

- **GIVEN** the sidebar is rendered
- **WHEN** the About widget is displayed
- **THEN** it SHALL show a 96×96 round seeded avatar, the heading "Emily
  Hart", the role "Travel writer & photographer", and the bio copy

#### Scenario: Newsletter subscribe

- **GIVEN** the sidebar newsletter widget is displayed
- **WHEN** the user submits the email form
- **THEN** a valid address SHALL show `role="status"` "Thanks for
  subscribing!"
- **AND** an invalid address SHALL show `role="alert"` "Please enter a valid
  email address." and mark the input `aria-invalid`
- **AND** submitting SHALL not navigate

#### Scenario: Instagram grid, recent posts, and ad

- **GIVEN** the sidebar is rendered
- **WHEN** the remaining widgets are displayed
- **THEN** the Instagram widget SHALL show exactly six seeded tiles in a
  3-column grid with hover zoom/overlay
- **AND** Recent Posts SHALL list four entries, each with a 100×100 seeded
  thumb, a title link, and the date
- **AND** the Advertisement widget SHALL show a dashed placeholder with the
  alt text "Advertisement placeholder"

### Requirement: Instagram strip

The system SHALL render a full-width Instagram strip between the grid and the
footer.

#### Scenario: Strip tiles

- **GIVEN** the page is rendered
- **WHEN** the strip region labelled "Instagram strip" is displayed
- **THEN** it SHALL show exactly six linked seeded tiles
- **AND** the tiles SHALL lay out 3-per-row below `md` and 6-per-row at `md`
  and above
- **AND** each tile SHALL have an "Instagram strip image N" alt and a hover
  zoom + dark overlay

### Requirement: Footer

The system SHALL render a minimal white footer with the site logo, the
copyright line with the Component Dock credit, and the social icons.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer (contentinfo) is displayed
- **THEN** it SHALL show the serif "Sojourn" logo link, the copyright line
  "© <year> Sojourn. All rights reserved." followed by the Component Dock
  credit link, and four social icon links (Instagram, Facebook, Twitter,
  Pinterest)
- **AND** the layout SHALL stack vertically on small screens and sit in one
  row with space-between from `md` up

### Requirement: Page composition

The system SHALL compose all sections in a single page with a skip link, the
banner/main/contentinfo landmarks, the reference section order, and the
exported metadata.

#### Scenario: Full page render

- **GIVEN** the Sojourn app is rendered
- **WHEN** the page loads
- **THEN** the first tab stop SHALL be a "Skip to main content" link to
  `#main`
- **AND** the header SHALL be in the banner landmark, the banner slider / post
  grid / Instagram strip SHALL be in the main landmark, and the footer SHALL
  be in the contentinfo landmark
- **AND** the main regions SHALL appear in the order "Featured slides", "Blog
  posts", "Sidebar", "Instagram strip", with the footer last
- **AND** the exported metadata title SHALL be "Sojourn — Travel Blog
  Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer. The credit replaces the source's own credit line and SHALL NOT
change the footer's layout otherwise.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/sojourn/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the
commit/PR text; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/sojourn/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Sojourn — Travel Blog Template", description
   from the twin's `index.html` with "React" → "Next.js"); asserted by
   `layout.test.tsx` instead of `App.test.tsx`'s `document.title`.
2. The twin's Google Fonts `<link>` (Poppins 300–700 + Lato 400/700 +
   Raleway 400/500/600) moves into the root layout's `<head>`;
   `layout.test.tsx` asserts the hoisted stylesheet. `next/font` is avoided
   because its bundler-only loader does not run under vitest.
3. Vite `src/index.css` → `src/app/globals.css` with `@import
'tailwindcss'` + `@source` for the app root and `packages/ui/src`, the
   twin's `@theme` tokens 1:1 (primary scale + brand `#af7152`, ink `#171717`,
   mist `#f7f7f7`, soft `#e1e1e1`, hairline `#eaeaea`, meta `#999999`,
   `--font-serif` Poppins, `--font-sans` Lato, `--font-body` Raleway) and the
   `@layer base` rules (smooth scroll, white/`#171717` body, rust
   `::selection`).
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering the
   same DOM tree: `div` shell → skip link → `Header` → `main` (BannerSlider →
   the 8/4 grid: PostGrid in the left column, Sidebar in the right →
   InstagramStrip) → `Footer`. All `href="#"` anchors stay plain `<a>` (no
   router; static export has no client-side navigation).
5. `'use client'` on exactly 3 files — `Header` (menu state + scroll-lock
   effect), `BannerSlider` (slide index + 5000ms interval) and `Sidebar`
   (newsletter form state); `page`, `layout`, `PostGrid`, `InstagramStrip`,
   `Footer` and `SocialIcons` stay server components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `Header`, `BannerSlider`, `PostGrid`, `SocialIcons`; `ButtonLink` in
   `BannerSlider`/`PostGrid`; `Button` in `Sidebar`).
7. Vite entry (`main.tsx`, `index.html`, `vite.config.ts`, the
   `injectUiSource` plugin) is dropped: the App Router route segment provides
   the entry and `globals.css` carries explicit `@source` directives; static
   export via `next.config.mjs` `output: 'export'` +
   `images.unoptimized: true` (all images are plain `<img>` with seeded
   picsum URLs).
8. `App.test.tsx` splits into `layout.test.tsx` (metadata + font stylesheets
   - `lang`) and `page.test.tsx` (skip link, landmark composition, region
     order, shell classes); the six component test files port 1:1 with no
     assertion deltas (no negative-zero transform literals in this app).
9. Provenance scrub: no file under `apps/sojourn/` may name the source design
   or its domain (the twin's neutral "reference content/stylesheet" wording in
   `data.ts`/`globals.css` is kept).
10. `package-lock.json` is committed (npm workspaces), unlike the React
    repo's bun lockfile rule.

## Recreation decisions (inherited from the twin)

- Brand name "Sasha" → "Sojourn"; nav links (Features, Categories, About,
  Contact and the footer/social links) are decorative anchors to `#`.
- Photos → seeded picsum placeholders (`picsum.photos/seed/sojourn-<n>/…`):
  banner slides 1600×900 (2), grid post thumbs 900×560 (8), author avatar
  120×120, sidebar Instagram tiles 106×106 (6), recent thumbs 100×100 (4),
  ad 300×120, strip tiles 320×320 (6); no assets copied.
- Icons → lucide-react (`Menu`, `X`, `ChevronLeft`, `ChevronRight`,
  `MessageCircle`); the four brand social icons are hand-inlined SVG paths
  (never copied assets).
- The banner slider is a tiny `useState` crossfade carousel with labelled
  controls (the source uses a jQuery slider); autoplay 5000ms with cleanup.
- Square-corner buttons (`rounded-none`), 11px uppercase tracked labels, and
  the copy quirks of the twin are kept as-is (lorem excerpts, "California
  'Tunnel Tree'", "ROAD TRIP TRAVEL GEAR").
- Skip link "Skip to main content" (existing convention).

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx tsc --noEmit`)
- [x] Lint clean (`npx eslint .` → 0 errors)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for the
      app
- [x] Build succeeds (`npm run build -w @free-nextjs-templates/sojourn`,
      static export produces `out/index.html` with the metadata title, the
      Poppins/Lato/Raleway stylesheet, the componentdock.com credit and the
      rendered `sojourn-*` picsum seeds)
- [x] Section order matches the React twin 1:1 (skip link → Header → Banner
      slider → Post grid + Sidebar → Instagram strip → Footer)
- [x] Design tokens from the twin used in `@theme` (brand #af7152 + primary
      scale, ink #171717, mist #f7f7f7, soft #e1e1e1, hairline #eaeaea, meta
      #999999, Poppins serif, Lato sans, Raleway body)
- [x] Header: light top bar (Sojourn + tagline + hamburger with
      `aria-expanded`/`aria-controls`), dark `#171717` nav with five links +
      Home `aria-current`, slide-in dialog closable via X/overlay with body
      scroll lock released on close/unmount
- [x] Banner: 2-slide seeded crossfade under the 25% black overlay, centered
      bordered tag + uppercase serif title + square Read More, labelled dots
      with `aria-current`, wrapping prev/next, 5000ms autoplay with cleanup
- [x] Post grid: 8 posts in twin order, first and sixth `md:col-span-2`,
      photo/category/serif h2/meta (date + comments + 3 socials)/excerpt/
      square Read more
- [x] Sidebar: 5 widgets — About the author (Emily Hart), Newsletter with
      `role="status"`/`role="alert"` + `aria-invalid`, Instagram ×6, Recent
      Posts ×4, Advertisement placeholder
- [x] Instagram strip: exactly 6 linked tiles, 3-col → 6-col at `md`, hover
      zoom + overlay
- [x] Footer: Sojourn logo, "© <year> Sojourn. All rights reserved." +
      Component Dock credit link, 4 social icons
- [x] `'use client'` on exactly 3 files (`Header`, `BannerSlider`,
      `Sidebar`); `page`/`layout`/`PostGrid`/`InstagramStrip`/`Footer`/
      `SocialIcons` are server components
- [x] No ColorLib/source-slug strings anywhere under `apps/sojourn/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [x] TEMPLATES.md: the single Sasha row (Blog line 289) marked `[x]`
