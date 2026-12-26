# Template: Nomad (Travel Blog Template)

## Purpose

Nomad is a single-page travel blog template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib "Explore" entry in
TEMPLATES.md (Blog + Bootstrap + Personal categories), built under a
different name with the monorepo stack: Next.js App Router + static
export, React 19, Tailwind CSS 4 + TypeScript.

The reference is a light, airy travel-magazine homepage: a transparent
header over the hero that turns solid white past 80px of scroll
(`Nomad` wordmark, desktop nav — Home / Post / Archives / Pages each
with a three-item dropdown, Contact as a plain link, mobile hamburger
with an expandable menu); a 750px hero over a full-bleed travel photo
with a 30% black overlay (author block "Written by Dave Lewis",
giant Abril Fatface watermark word, 40px headline, excerpt, coral
"Continue Reading" pill, circular prev/next arrows and dots); a
centered intro statement ("I'm **Traveler & Blogger** from Paris,
Italy…"); a `#blog` section with a 12-column grid — five article
cards (400px photo, watermark word, headline, excerpt, author block,
heart/eye/comment counters, coral CTA) in `lg:col-span-8` and a
sidebar in `lg:col-span-4` (search box, Destination list with counts,
Popular Articles, Tag Cloud, coral newsletter with alert/status
states, Archives, Paragraph); and a `#141313` footer with four
columns (Nomad blurb + 3 social icons, Destination, Archives, "Have a
Questions?" contact block), the copyright line and the Component Dock
credit.

Brand colors: coral `#ff895d` (primary accent — CTAs, newsletter
wrap, active/hover nav), sky `#78d5ef` (focus-ring blue), body text
`#666666`, muted meta `#b3b3b3`, footer `#141313`; watermark serif
words in white/20 (hero) and `#ebebeb` (blog cards), search box
`#fafafa`. Body font Poppins (weight 300) with Abril Fatface for the
watermark words. Nomad recreates that structure section-for-section
with matching layout, colors, typography and content (no ColorLib
assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Explore" — travel blog template
  (source: https://colorlib.com/wp/template/explore/). Listed in
  TEMPLATES.md under **Blog (60)** (row 262), **Bootstrap (216)**
  (row 394) and **Personal (53)** (row 2477) — one design listed
  three times (`ROW-MULTI`), one app standing for all three rows.
- **Live preview REACHABLE:** `https://preview.colorlib.com/theme/explore/`
  (HTTP 200, checked this run, `curl-4`; source page also HTTP 200).
  The design tokens and section order below come from the verified
  reference the React twin was built from; the React twin
  (`/root/free-react-templates/apps/nomad`) is the PRIMARY source for
  this port.
- **Section order (1:1 as implemented by the React twin):**
  1. `header` banner — `Navbar`: absolutely positioned over the hero,
     `data-variant="transparent"` until `window.scrollY > 80` then
     `fixed bg-white shadow-md` (`data-variant="solid"`); `Nomad`
     wordmark (white over the hero, black when solid); desktop `nav`
     "Main" with Home / Post / Archives / Pages dropdown buttons
     (`aria-expanded`, chevron rotates, white dropdown panel with
     three links each) and the Contact link (Home carries
     `aria-current="page"`); mobile hamburger (`aria-expanded`,
     Menu/X icons) opening `#mobile-menu` where each dropdown
     re-expands and any link click closes the menu.
  2. `Hero` (`section` `id="home"` `aria-label="Featured stories"`,
     750px): `nomad-hero-*` full-bleed background with `bg-black
opacity-30` overlay, author block (80px `nomad-avatar-*` round
     photo, "Written by" + name/date), `font-display` 100px
     watermark word, h1 headline, excerpt, coral pill "Continue
     Reading" → `#blog`, circular prev/next arrow buttons (`aria-label`
     "Previous slide"/"Next slide", hidden below `md`, wrap-around)
     and the dot row (`aria-current` on the active dot).
  3. `Intro` — centered light h1 statement with a bold
     "Traveler & Blogger" run.
  4. `BlogSection` (`section` `id="blog"`): 12-col grid — five
     `articles` in `lg:col-span-8` (400px `nomad-blog-*` photo with
     hover scale, `font-display` `#ebebeb` watermark, h3 headline,
     excerpt, author block, `MetaCounters` heart/eye/comment with
     aria-labelled counts, coral "Continue Reading" CTA) and
     `aside` `id="sidebar"` `lg:col-span-4` holding `Sidebar`.
  5. `Sidebar` — seven widgets in order: Search (`role="search"`
     form, submit prevented, placeholder "Type a keyword and hit
     enter"), Destination (6 links with `(count)`), Popular Articles
     (3 × `nomad-pop-*` thumb + meta), Tag Cloud (8 bordered
     uppercase tags), Newsletter (coral `subs-wrap`: labelled email
     input, noValidate submit — invalid → `role="alert"` "Please
     enter a valid email address.", valid → `role="status"` "You're
     subscribed! Check your inbox to confirm."), Archives (6 months
     with counts), Paragraph.
  6. `Footer` (`footer` `#141313`): 4 columns — Nomad blurb + 3
     `BrandIcon` social links (Twitter / Facebook / Instagram,
     `aria-label`led), Destination (6), Archives (6), "Have a
     Questions?" (MapPin address, tel link, mailto link) → copyright
     "© 2026 Nomad — Travel blog template" and the credit "More
     templates at Component Dock" → `https://www.componentdock.com/`.
- **Design tokens (extracted from the reference stylesheet, ported by
  the React twin):**
  - `--color-coral: #ff895d` · `--color-sky: #78d5ef`
  - `--color-body: #666666` · `--color-muted: #b3b3b3`
  - `--color-footer: #141313`
  - `@layer base` body rule (white bg, `#666666`, 16px, line-height
    1.8, weight 300)
- **Fonts:** Poppins 300–700 + Abril Fatface — the twin's exact
  Google Fonts `css2` URL, loaded from the root layout `<link>`;
  original font files are NOT copied.
- **Placeholder imagery:** seeded `picsum.photos` only (`nomad-*`
  seeds: hero 2, avatar 2, blog 5, popular 3, author 1); the brand
  icons are inline SVGs in `BrandIcon`, not copied images.

## Requirements

### Feature: Navbar

The template SHALL render the responsive header with its dropdowns,
scroll state and mobile menu.

#### Scenario: Scroll state and wordmark

- **GIVEN** the page is loaded
- **WHEN** the header renders
- **THEN** it SHALL carry `data-variant="transparent"` with a white
  `Nomad` wordmark while `window.scrollY <= 80`
- **AND** past 80px of scroll it SHALL switch to
  `data-variant="solid"` with `fixed bg-white shadow-md` and a black
  wordmark, and the scroll listener SHALL be removed on unmount

#### Scenario: Desktop nav and dropdowns

- **GIVEN** the header renders
- **WHEN** the desktop nav displays
- **THEN** it SHALL list Home, Post, Archives, Pages (dropdown
  buttons with `aria-expanded` and a chevron) plus the Contact link,
  with Home marked `aria-current="page"`
- **AND** clicking a dropdown SHALL toggle it open/closed and render
  its three child links (Home: Home with slider / Home with full
  slider / Home with parallax; Post: Post with right sidebar / Post
  with left sidebar / Post no sidebar; Archives: Destination / Tag /
  Authors Post; Pages: Right Sidebar / Left Sidebar / Authors Page)

#### Scenario: Mobile menu

- **GIVEN** the header renders at any width
- **WHEN** the user presses the hamburger (`aria-expanded`, `aria-
controls="mobile-menu"`, Menu/X icon swap)
- **THEN** `#mobile-menu` SHALL open with the same items, each
  dropdown re-expanding via `aria-expanded`
- **AND** selecting any link SHALL close the mobile menu

### Feature: Hero slider

The template SHALL render the 750px hero with working slide controls.

#### Scenario: Slide content

- **GIVEN** the page is rendered
- **WHEN** the hero section displays
- **THEN** it SHALL show the current `nomad-hero-*` background with
  the `bg-black opacity-30` overlay, the author block, the
  `font-display` watermark word, the h1 headline, the excerpt and the
  coral "Continue Reading" pill linking to `#blog`

#### Scenario: Carousel controls

- **GIVEN** the hero renders
- **WHEN** the user presses "Next slide" or "Previous slide"
- **THEN** the active slide SHALL advance with wrap-around across the
  two `slides`
- **AND** the dot row SHALL mark the active slide with
  `aria-current="true"` and clicking a dot SHALL jump to that slide

### Feature: Intro

The template SHALL render the centered intro statement.

#### Scenario: Intro statement

- **GIVEN** the page is rendered
- **WHEN** the intro section displays
- **THEN** it SHALL render a level-1 heading containing "Traveler &
  Blogger" as a bold run plus "Paris, Italy"

### Feature: Blog section

The template SHALL render the five article cards with their meta row.

#### Scenario: Article cards

- **GIVEN** the page is rendered
- **WHEN** the `#blog` section displays
- **THEN** it SHALL render exactly five `article` elements in
  `lg:col-span-8`, each with its `nomad-blog-*` photo, `font-display`
  watermark, unique h3 headline, excerpt, author block and coral
  "Continue Reading" CTA
- **AND** each card SHALL show the heart/eye/comment counters with
  aria-labels "3 likes", "100 views" and "5 comments"

#### Scenario: Sidebar placement

- **GIVEN** the blog section renders
- **WHEN** the layout displays
- **THEN** the `aside#sidebar` SHALL occupy `lg:col-span-4` beside
  the cards

### Feature: Sidebar widgets

The template SHALL render the seven sidebar widgets in order.

#### Scenario: Static widgets

- **GIVEN** the sidebar renders
- **WHEN** its widgets display
- **THEN** they SHALL be, in order: a `role="search"` form whose
  submit is prevented, Destination (6 links with counts), Popular
  Articles (3 thumb + meta links), Tag Cloud (8 tags), Newsletter,
  Archives (6 months with counts) and Paragraph

#### Scenario: Newsletter states

- **GIVEN** the newsletter widget renders
- **WHEN** the user submits an invalid email
- **THEN** a `role="alert"` SHALL show "Please enter a valid email
  address."
- **AND** when the user submits a valid email, a `role="status"` SHALL
  show "You're subscribed! Check your inbox to confirm." with no
  alert present

### Feature: Footer

The template SHALL render the dark footer with the Component Dock
credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer renders
- **THEN** it SHALL show the four columns — Nomad blurb with three
  labelled social icons, Destination, Archives, "Have a Questions?"
  with address / tel / mailto rows — plus the copyright "© 2026 Nomad
  — Travel blog template"
- **AND** the credit line SHALL link "Component Dock" to
  `https://www.componentdock.com/`

### Feature: Page composition

The template SHALL compose all sections in one page with the standard
landmarks and the document title via `metadata`.

#### Scenario: Full page render

- **GIVEN** the app is rendered
- **WHEN** the page loads
- **THEN** `Navbar` SHALL sit in the banner landmark, Hero → Intro →
  BlogSection in main, and the footer in contentinfo
- **AND** `metadata.title` SHALL be "Nomad — Travel Blog Template"
- **AND** `metadata.description` SHALL describe the template and name
  Next.js

#### Scenario: Static export validity

- **GIVEN** `next.config.mjs` and the app source
- **WHEN** the build runs
- **THEN** `output: 'export'` SHALL produce `out/index.html`
- **AND** the export SHALL contain the title, the Poppins + Abril
  Fatface stylesheet, `componentdock.com` and every `nomad-*` picsum
  seed present in the initial HTML (hero slide 2 renders only after a
  slide change and SHALL appear in the exported JS chunks)
- **AND** no server-only API or dynamic route SHALL be used

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/nomad/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/nomad/` is inspected
- **THEN** none SHALL contain the source site's name, domain, source
  template name or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] The page composes Navbar → main (Hero, Intro, BlogSection) →
      footer in that DOM order, in banner/main/contentinfo landmarks.
- [x] Navbar renders the `Nomad` wordmark, the desktop nav with four
      dropdowns + Contact, Home `aria-current="page"`, the transparent
      → solid scroll state and the mobile hamburger/menu toggles.
- [x] Hero renders the slide background, author block, watermark,
      headline, excerpt, `#blog` CTA, prev/next wrap-around controls
      and the dots with `aria-current`.
- [x] Intro renders the level-1 statement with the bold "Traveler &
      Blogger" run.
- [x] BlogSection renders exactly five cards with photo, watermark,
      unique headline, excerpt, author, counters and CTA, with the
      sidebar in `lg:col-span-4`.
- [x] Sidebar renders the seven widgets in order with the prevented
      search submit and the newsletter alert/status states.
- [x] Footer renders the four columns, the copyright line and the
      Component Dock credit.
- [x] Design tokens live in `@theme` (coral `#ff895d`, sky
      `#78d5ef`, body `#666666`, muted `#b3b3b3`, footer `#141313`)
      plus the `@layer base` body rule; Poppins + Abril Fatface load
      via Google Fonts `<link>` in the root layout.
- [x] All images are seeded picsum placeholders (`nomad-*`); brand
      icons are inline SVGs; no assets copied from the original.
- [x] Static export configured: `next.config.mjs` has
      `output: 'export'`, `postcss.config.mjs` uses
      `@tailwindcss/postcss`, `globals.css` has explicit `@source`
      lines for the app root and `packages/ui/src`.
- [x] 100% Vitest coverage on `apps/nomad`
      (lines/functions/branches/statements).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in
      this spec, TEMPLATES.md and the commit text
- [x] `npx openspec validate --specs` passes and
      `scripts/verify-app.sh nomad` is green (typecheck + lint +
      100 % coverage + static-export build)

## Port deltas (Next.js vs. the React twin)

- `document.title = 'Nomad — Travel Blog Template'` effect in
  `App.tsx` → the root layout's `metadata` export, which the static
  export writes into `out/index.html`; the twin's `index.html` meta
  description moves to `metadata.description` verbatim, with "React" →
  "Next.js".
- `index.html` Google Fonts `<link>` (Poppins 300–700 + Abril
  Fatface) → the same `<link>` in `src/app/layout.tsx`'s `<head>`
  (`next/font` not used — its loader does not run under vitest).
- `src/main.tsx` entry + `App` wrapper → `src/app/page.tsx`. `App`
  holds only the title effect, so `page.tsx` stays a server component;
  no shared state crosses component boundaries.
- Hash anchors (`#home`, `#blog`, `#sidebar`, `#footer`) stay plain
  anchors (no router involved), so no `next/link` conversion is
  needed; there is no react-router usage to convert.
- `'use client'` on exactly 3 files with state/effects (`Navbar` —
  scroll/menu/dropdown state + scroll listener, `Hero` — slide index,
  `Sidebar` — newsletter form state); `layout.tsx`, `page.tsx`,
  `Intro`, `BlogSection`, `Footer`, `BrandIcon` stay server components
  (the footer's copyright year is a literal, matching the twin).
- Vite `src/index.css` → `src/app/globals.css` with the Tailwind v4
  `@source` lines (app root + `packages/ui/src`), the `@theme` tokens
  and the `@layer base` body rule ported unchanged; the
  `injectUiSource()` plugin is dropped (the `@source` lines replace
  it).
- `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
  `Navbar`, `Hero`).
- `App.test.tsx` → `page.test.tsx` (composition + key sections +
  Component Dock credit) + `layout.test.tsx` (title asserted against
  `metadata`, description, fonts `<link>`, children in body); the
  seven component tests ported 1:1. `src/test/setup.ts` = the twin's
  (jest-dom only).
