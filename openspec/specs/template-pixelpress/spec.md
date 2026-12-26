# Template: Pixelpress (Gaming Blog Template)

## Purpose

Pixelpress is a single-page gaming-news/blog template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the
ColorLib "Endgam" entry in TEMPLATES.md (Blog + Gaming categories), built
under a different name with the monorepo stack: Next.js App Router +
static export, React 19, Tailwind CSS 4 + TypeScript.

The reference is a dark, energetic gaming-magazine homepage: a header with
a top "Follow us:" social row, a navy bar holding the `Pixelpress` logo
(left), a "Login / Register" link (right) and the main menu (HOME, GAMES
with a Game Single dropdown, REVIEWS, NEWS, CONTACT, mobile hamburger);
a full-screen two-slide hero slider over purple-tinted game art ("Game
on!" in a giant 160px headline, subtext, white READ MORE button with the
signature magenta offset-block shadow, magenta bottom border, "01/02"
pagination with prev/next arrows); a deep-purple intro strip with three
story teasers (date / category meta, headline, excerpt, READ MORE); a
split featured section (left: full-height photo, right: white panel with
a 60px headline); a blog section on a purple gradient — "Latest News"
title with a filter row (Racing / Shooters / Strategy / Online), three
large article cards and a sidebar with a Trending widget (4 thumb+title
items) and a Categories widget (6 links); a video promo section over a
dark game-art background with a circular play button opening a YouTube
dialog and "Promo video of the game"; a newsletter section on a purple
gradient (email input + subscribe button, error/success states); and a
footer on a darker gradient with logo, menu, social icons and copyright
crediting Component Dock.

Brand colors: magenta `#b01ba5` (primary accent — category links, hero
bottom border, social hovers, offset button shadow, active slider dot),
brighter magenta `#c313b7`, glow `rgba(226,30,228,0.24)`, dark navy
`#081624` (nav bar, button text), deep purple `#0c062e` (intro section),
purple gradients `#501755→#2d1854` (blog, 45°), `#3e0f3d→#1c0f3b`
(newsletter), `#330d38→#190d36` (footer); muted body text `#68647d` on
dark, ink `#251e2f` on white. Body font Roboto (400/500/700 + italics);
buttons are squared (radius 0), uppercase italic bold 14px, white with
the magenta offset block behind them. Pixelpress recreates that
structure section-for-section with matching layout, colors, typography
and content (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Endgam" — gaming blog/magazine template
  (source: https://colorlib.com/wp/template/endgam/). Listed in
  TEMPLATES.md under **Blog (60)** (row 261) and **Gaming (9)**
  (row 1901) — one design listed twice (`ROW-MULTI`), one app standing
  for both rows.
- **Live preview REACHABLE:** `https://preview.colorlib.com/theme/endgam/`
  (HTTP 200, checked this run, `curl -4`). The design tokens and section
  order below come from the verified reference the React twin was built
  from; the React twin (`/root/free-react-templates/apps/pixelpress`) is
  the PRIMARY source for this port.
- **Section order (1:1 as implemented by the React twin):**
  1. `header` banner — `Header`: white top row ("Follow us:" + 5
     labelled inline-SVG socials right — Pinterest, Facebook, Twitter,
     Dribbble, Behance) → navy `bg-navy` bar with glow shadow
     (`Pixelpress` wordmark left, "Login / Register" right) → desktop
     `nav` "Main" (5 items, Home carries the magenta underline, Games
     has a hover dropdown "Game Single") + mobile controls (hamburger
     `aria-expanded` Open/Close label, Games row expands a
     `aria-expanded` sub-list).
  2. `HeroSlider` (`section` `aria-roledescription="carousel"` label
     "Hero slides"): 921px slide with `pixelpress-hero-*` background,
     `bg-deep-purple/60` overlay, magenta bottom border, `hero-anim`
     giant headline (`heroTitle` "Game on!", 64→120→160px), subtext,
     `SiteButton as="link"` "Read More" → `#latest-news`, prev/next
     circular arrow buttons (`aria-label` "Previous slide"/"Next
     slide") and the 01/02 pagination (active dot `bg-magenta`).
  3. `IntroTeasers` (`intro-section bg-deep-purple`, 115px padding):
     3-col grid of teasers — `TopMeta` ("11.11.18 / in <category>"
     with magenta link), h3, excerpt, `ReadMore`.
  4. `FeaturedSplit` (`featured-section bg-white`): left full-height
     photo (`pixelpress-featured`, hidden on mobile with a 300px
     mobile band instead), right white panel `lg:w-[calc(50%+156px)]`
     with `TopMeta dark`, h3 40→60px, excerpt, `ReadMore dark`.
  5. `BlogSection` (`section` `id="latest-news"` on the 45° purple
     gradient): title row — h2 "Latest News" + filter buttons (Racing /
     Shooters / Strategy / Online; active gets the magenta underline,
     `aria-pressed`-style visual via class) → 12-col grid: 3 `blogCards`
     (700×420 photo + `TopMeta` + h3 + excerpt + `ReadMore`) in
     `lg:col-span-9`, sidebar `lg:col-span-3` with Trending widget (4 ×
     100×100 thumb + meta + h5) and Categories widget (6 bordered
     links, hover translate-x).
  6. `VideoPromo` (`intro-video-section`, 757px, `pixelpress-video`
     background + `bg-deep-purple/70` overlay): 100px circular Play
     button (`aria-label` "Play promo video") opening a
     `role="dialog"` `aria-modal` YouTube iframe (close button
     `aria-label` "Close video", Escape closes, backdrop click
     closes), h2 "Promo video of the game" + paragraph.
  7. `Newsletter` (`newsletter-section` 90° gradient): h2 title,
     email input (`sr-only` + `aria-label` "Email address",
     `aria-invalid` on error, placeholder "ENTER YOUR E-MAIL") +
     `SiteButton type="submit"` "subscribe"; invalid → `role="alert"`
     "Please enter a valid email address."; valid → the whole section
     replaced by a `role="status"` "Thanks for subscribing!".
  8. `Footer` (`footer-section` 90° gradient): centered `Pixelpress`
     wordmark, 5-item footer menu, 5 radial social icons, copyright
     "Copyright © {year} Pixelpress — Game news template", and the
     credit "More templates at Component Dock" →
     `https://www.componentdock.com/`.
- **Design tokens (extracted from the reference stylesheet, ported by
  the React twin):**
  - `--color-magenta: #b01ba5` · `--color-magenta-bright: #c313b7`
  - `--color-navy: #081624` · `--color-deep-purple: #0c062e`
  - `--color-muted: #68647d` · `--color-ink: #251e2f`
  - component class `.site-btn` (white squared button, 9px/10px
    magenta offset block + glow shadow, uppercase italic bold) and the
    `hero-rise` keyframes used by `.hero-anim`
- **Fonts:** Roboto 400/500/700 + 400/700 italic — the twin's exact
  Google Fonts `css2` URL, loaded from the root layout `<link>`;
  original font files are NOT copied.
- **Placeholder imagery:** seeded `picsum.photos` only (`pixelpress-*`
  seeds: hero 2, featured 1, blog 3, trending 4, video 1); the brand
  icons are inline SVGs in `BrandIcon`, not copied images.

## Requirements

### Feature: Header

The template SHALL render the header with the social row, the navy bar
and the responsive menu.

#### Scenario: Top row and navy bar

- **GIVEN** the page is loaded
- **WHEN** the header renders
- **THEN** the white top row SHALL show "Follow us:" plus five social
  links (Pinterest, Facebook, Twitter, Dribbble, Behance) with
  accessible names and inline-SVG `BrandIcon`s
- **AND** the navy bar SHALL show the `Pixelpress` wordmark, the
  "Login / Register" link and the glow shadow

#### Scenario: Desktop nav and mobile menu

- **GIVEN** the header renders
- **WHEN** the desktop nav displays
- **THEN** it SHALL list Home, Games, Reviews, News, Contact with Home
  carrying the magenta underline and Games exposing the "Game Single"
  dropdown on hover
- **AND** the mobile hamburger SHALL toggle `aria-expanded` with the
  Open/Close menu label, and the Games row SHALL expand its sub-list
  with `aria-expanded`

### Feature: Hero slider

The template SHALL render the two-slide hero with working controls.

#### Scenario: Slide content

- **GIVEN** the page is rendered
- **WHEN** the hero section displays
- **THEN** it SHALL show the current `pixelpress-hero-*` background
  with the deep-purple overlay, the magenta bottom border, the
  `hero-anim` headline `heroTitle`, the subtext and the `SiteButton`
  "Read More" linking to `#latest-news`

#### Scenario: Carousel controls

- **GIVEN** the hero renders
- **WHEN** the user presses "Next slide"
- **THEN** the active pagination index SHALL advance (01 → 02) and the
  slide background SHALL switch to the other `heroSlides` seed
- **AND** "Previous slide" SHALL wrap around, and the active dot SHALL
  carry `bg-magenta`

### Feature: Intro teasers

The template SHALL render the deep-purple three-teaser strip.

#### Scenario: Teaser cards

- **GIVEN** the page is rendered
- **WHEN** the intro section displays
- **THEN** it SHALL sit on `bg-deep-purple` with 115px vertical
  padding and render the three `introTeasers` in a 3-column grid
- **AND** each teaser SHALL show the `TopMeta` (date + magenta category
  link), h3 headline, excerpt and a `ReadMore` link

### Feature: Featured split

The template SHALL render the split photo/panel feature.

#### Scenario: Split layout

- **GIVEN** the page is rendered
- **WHEN** the featured section displays
- **THEN** the photo SHALL be full-height on the left (`lg` and up)
  with a 300px full-width band on smaller screens
- **AND** the white panel SHALL show `TopMeta dark`, the 40→60px
  headline, the excerpt and `ReadMore dark`

### Feature: Blog section

The template SHALL render the Latest News area with its filter row and
sidebar.

#### Scenario: Filter row and article cards

- **GIVEN** the page is rendered
- **WHEN** the `#latest-news` section displays
- **THEN** it SHALL sit on the 45° `#501755→#2d1854` gradient with the
  "Latest News" h2 and the four filter buttons (Racing, Shooters,
  Strategy, Online)
- **AND** clicking a filter SHALL make it the active one (magenta
  underline) and the section SHALL render the three `blogCards` with
  photo, `TopMeta`, h3, excerpt and `ReadMore`

#### Scenario: Sidebar widgets

- **GIVEN** the blog section renders
- **WHEN** its sidebar displays
- **THEN** the Trending widget SHALL list four `trendingItems` (100×100
  thumb + date/category meta with magenta link + h5)
- **AND** the Categories widget SHALL list the six `categoryLinks` as
  bordered hover-translating links

### Feature: Video promo

The template SHALL render the video band with its modal dialog.

#### Scenario: Play dialog

- **GIVEN** the page is rendered
- **WHEN** the user presses the circular play button (`aria-label`
  "Play promo video")
- **THEN** a `role="dialog"` `aria-modal="true"` SHALL open containing
  the YouTube iframe titled with `videoTitle`
- **AND** the close button (`aria-label` "Close video"), the Escape
  key and the backdrop click SHALL close it

#### Scenario: Band content

- **GIVEN** the video section renders
- **WHEN** it displays
- **THEN** it SHALL be 757px tall on the `pixelpress-video` background
  with the deep-purple overlay, the h2 `videoTitle` and the paragraph

### Feature: Newsletter

The template SHALL render the newsletter band with its validation
states.

#### Scenario: Newsletter states

- **GIVEN** the newsletter renders
- **WHEN** the user submits an invalid email
- **THEN** a `role="alert"` SHALL show "Please enter a valid email
  address." with the input `aria-invalid`
- **AND** when the user submits a valid email, the section SHALL be
  replaced by a `role="status"` "Thanks for subscribing!"

### Feature: Footer

The template SHALL render the gradient footer with the Component Dock
credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer renders
- **THEN** it SHALL show the `Pixelpress` wordmark, the five-item menu,
  the five radial social icons and the copyright "Copyright © {year}
  Pixelpress — Game news template"
- **AND** the credit line SHALL link "Component Dock" to
  `https://www.componentdock.com/`

### Feature: Page composition

The template SHALL compose all sections in one page with the standard
landmarks and the document title via `metadata`.

#### Scenario: Full page render

- **GIVEN** the app is rendered
- **WHEN** the page loads
- **THEN** `Header` SHALL sit in the banner landmark, HeroSlider →
  IntroTeasers → BlogSection → VideoPromo → FeaturedSplit → Newsletter
  in main, and the footer in contentinfo
- **AND** `metadata.title` SHALL be "Pixelpress — Gaming Blog Template"
- **AND** `metadata.description` SHALL describe the template and name
  Next.js

#### Scenario: Static export validity

- **GIVEN** `next.config.mjs` and the app source
- **WHEN** the build runs
- **THEN** `output: 'export'` SHALL produce `out/index.html`
- **AND** the export SHALL contain the title, the Roboto stylesheet,
  `componentdock.com` and every `pixelpress-*` picsum seed present in
  the source
- **AND** no server-only API or dynamic route SHALL be used

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/pixelpress/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit text; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/pixelpress/` is inspected
- **THEN** none SHALL contain the source site's name, domain, source
  template name or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] The page composes Header → main (HeroSlider, IntroTeasers,
      BlogSection, VideoPromo, FeaturedSplit, Newsletter) → footer in
      that DOM order, in banner/main/contentinfo landmarks.
- [x] Header shows the "Follow us:" row with five labelled socials,
      the navy bar with wordmark + Login/Register, the desktop nav with
      Home underline + Games dropdown, and the mobile hamburger +
      Games sub-list toggles.
- [x] HeroSlider renders the current slide background, giant headline,
      subtext, `#latest-news` CTA, prev/next arrows and the 01/02
      pagination with the active `bg-magenta` dot.
- [x] IntroTeasers renders three teasers (TopMeta + h3 + excerpt +
      ReadMore) on `bg-deep-purple`.
- [x] FeaturedSplit renders the full-height left photo (300px band on
      mobile) and the white panel with dark meta/headline CTA.
- [x] BlogSection renders the gradient, the title + four filters with
      active underline, three article cards and the Trending (4) +
      Categories (6) sidebar widgets.
- [x] VideoPromo renders the 757px band, the play button and the
      dialog (close button, Escape, backdrop) around the YouTube
      iframe.
- [x] Newsletter renders input + submit, alert on invalid, status
      replacing the section on valid.
- [x] Footer renders wordmark, menu, socials, copyright and the
      Component Dock credit.
- [x] Design tokens live in `@theme` (magenta `#b01ba5`, magenta-bright
      `#c313b7`, navy `#081624`, deep-purple `#0c062e`, muted
      `#68647d`, ink `#251e2f`) plus the `.site-btn` component class
      and `hero-rise` keyframes; Roboto loads via Google Fonts `<link>`
      in the root layout.
- [x] All images are seeded picsum placeholders (`pixelpress-*`); brand
      icons are inline SVGs; no assets copied from the original.
- [x] Static export configured: `next.config.mjs` has
      `output: 'export'`, `postcss.config.mjs` uses
      `@tailwindcss/postcss`, `globals.css` has explicit `@source`
      lines for the app root and `packages/ui/src`.
- [x] 100% Vitest coverage on `apps/pixelpress`
      (lines/functions/branches/statements).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in
      this spec, TEMPLATES.md and the commit text
- [x] `npx openspec validate --specs` passes and
      `scripts/verify-app.sh pixelpress` is green (typecheck + lint +
      100 % coverage + static-export build)

## Port deltas (Next.js vs. the React twin)

- `document.title = 'Pixelpress — Gaming Blog Template'` effect in
  `App.tsx` → the root layout's `metadata` export, which the static
  export writes into `out/index.html`; the twin's `index.html` meta
  description moves to `metadata.description` verbatim, with "React" →
  "Next.js".
- `index.html` Google Fonts `<link>` (Roboto 400/500/700 + 400/700
  italic) → the same `<link>` in `src/app/layout.tsx`'s `<head>`
  (`next/font` not used — its loader does not run under vitest).
- `src/main.tsx` entry + `App` wrapper → `src/app/page.tsx`. `App`
  holds only the title effect, so `page.tsx` stays a server component;
  no shared state crosses component boundaries.
- Hash anchors `href="#"` and `#latest-news` stay plain anchors (no
  router involved), so no `next/link` conversion is needed; there is
  no react-router usage to convert.
- `'use client'` on exactly 5 files with state/effects (`Header` —
  mobile menu state, `HeroSlider` — slide index, `BlogSection` —
  active filter, `VideoPromo` — dialog + Escape listener,
  `Newsletter` — form state); `layout.tsx`, `page.tsx`,
  `IntroTeasers`, `FeaturedSplit`, `Footer`, `SiteButton`, `ReadMore`,
  `TopMeta`, `BrandIcon` stay server components (the footer's
  `new Date().getFullYear()` runs at build time under static export;
  `SiteButton` receives handlers only from client parents, so it needs
  no directive of its own).
- Vite `src/index.css` → `src/app/globals.css` with the Tailwind v4
  `@source` lines (app root + `packages/ui/src`), `@theme` tokens, the
  `@layer base` body rule, the `@layer components` `.site-btn` rule and
  the `hero-rise` keyframes ported unchanged; the `injectUiSource()`
  plugin is dropped (the `@source` lines replace it).
- `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
  `Header`, `HeroSlider`, `BlogSection`, `SiteButton`, `ReadMore`,
  `TopMeta`).
- `App.test.tsx` → `page.test.tsx` (composition + landmarks + key
  sections + Component Dock credit) + `layout.test.tsx` (title
  asserted against `metadata`, description, fonts `<link>`, children
  in body); the twelve component tests ported 1:1. `src/test/
setup.ts` = the twin's (jest-dom + in-memory `localStorage` polyfill).
