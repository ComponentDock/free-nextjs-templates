# Template: Flamingo (Blog Template)

## Purpose

Flamingo is a single-page blog template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib "Fantom" entry in
TEMPLATES.md (Blog category row 264 + Fashion category row 1788 — two
rows, one design, one app), built under a different name with the
monorepo stack: Next.js App Router + static export, React 19, Tailwind
CSS 4 + TypeScript.

The reference is a modern, minimal blog/magazine site (demo brand in the
preview: "Fantom Blog"): a two-row header (a centered cursive-script
wordmark logo on white, then a bright magenta navigation bar with
uppercase white links, a "Pages" dropdown and a search icon); a hero
featured-posts row (photo cards with a deep-purple overlay, category
pill, headline, excerpt and date/comments meta, shown 4-up on desktop,
horizontally scrollable below that); a main blog listing (large photo
with a white card overlapping its bottom edge, category pill, headline,
excerpt, date/comments meta; 2 full-width + 2 half-width + 2 full-width
posts) with numbered pagination; a right sidebar (pill search box,
centered author widget with circular avatar and social icons,
popular-posts thumbnail list, ad banner, post-categories list with
counts, tag cloud); and a dark footer with an About column, a newsletter
subscribe form (email input + magenta arrow button), an Instagram-feed
thumbnail grid, social icons and a copyright bar. The whole design is a
light, white editorial layout: magenta `#ff2f92` brand accent, black
`#222222` Roboto headings, grey `#777777` Open Sans body text, and a
dark `#222222` footer.

Brand colors: primary magenta/pink `#ff2f92` (nav bar background,
category pill borders, hover states, active pagination page, newsletter
arrow button, tag-cloud hover, widget-title left border); darker pink
`#cc2675` (nav item hover/active background); headings `#222222`; body
text `#777777`; meta `#999999` / `#cccccc`; borders `#eeeeee` (dotted
category rows); page background white; footer background `#222222`.
Fonts: Roboto 500 (headings, nav, pills), Open Sans (body) and Great
Vibes (the script wordmark) — all three via one Google Fonts `<link>`.

## Design reference (replication findings)

- **Original:** ColorLib "Fantom" — blog template
  (source: https://colorlib.com/wp/template/fantom/). Listed in
  TEMPLATES.md under **Blog** (row 264) and **Fashion (43)** (row 1788)
  — one design listed twice (`ROW-MULTI`), one app standing for both
  rows. Screenshot: `fantom-free-template.jpg`.
- **Live preview:** `https://preview.colorlib.com/theme/fantom/` — the
  TEMPLATES.md screenshot and preview agree (white editorial blog,
  magenta `#ff2f92` accent, script wordmark logo, 4-column hero, blog
  listing + sidebar). The React twin
  (`/root/free-react-templates/apps/flamingo`) is the PRIMARY source for
  this port; the preview DOM is authoritative for section order and the
  screenshot for the header layout (logo row above the pink nav bar) and
  the 4-column hero.
- **Section order (1:1 as implemented by the React twin):**
  1. `header` banner — `Navbar`: white top row with the centered
     cursive-script `Flamingo` wordmark (Great Vibes 44px, recreated as
     styled text — never a copied asset), then the magenta `#ff2f92`
     `nav` "Primary" (60px bar): desktop links Home (active, `aria-
     current="page"`, `bg-hover-pink`) · Category · Archive · Pages
     (button with `aria-haspopup="true"` + hover dropdown listing Blog
     Details and Elements) · Contact in uppercase white 12px Roboto, a
     search icon button (`aria-label` "Search") and a mobile hamburger
     (`aria-label` "Toggle menu", `aria-expanded`, `aria-controls=
     "mobile-menu"`, Menu/X icon swap); `#mobile-menu` lists the same
     links and closes when any is chosen.
  2. `Hero` (`section` `aria-label="Featured posts"`): a
     snap-scrolling row of 4 `flamingo-hero-*` cards (4-up on `md:`/`lg`,
     85%-width scroll-snap cards below), each = photo + deep-purple
     overlay `rgba(42, 20, 112, 0.5)` (lightens to 0.35 on hover) +
     category pill (1px `#ff2f92`, 15px radius, white) + white 24px
     Roboto headline (hover `#ff2f92`) + white excerpt + date/comments
     meta row (Calendar + "March 14, 2018", MessageCircle + "05") on a
     `border-t border-white/20` divider.
  3. `BlogSection` (`section` `aria-label="Blog posts"`): `lg:grid`
     12-column — left `lg:col-span-8` with six `PostCard`s in the twin's
     order (2 full-width, then a `md:grid-cols-2` row of 2 `small`
     posts, then 2 full-width); each card = photo with a white card
     overlapping its bottom edge (`-mt-[100px]`, shadow
     `0 10px 20px 0 rgba(153,153,153,0.1)`, `p-10`, `sm:mx-10`), a
     `#777777` category pill, a 24px `#222222` headline (hover
     `#ff2f92`), excerpt and a `#777777` 12px date/comments meta row;
     then `nav` "Pagination" (prev/next chevron links + pages
     01 02 03 04 09, active page `bg-primary text-white` with
     `aria-current="page"`); right `lg:col-span-4` = `Sidebar`.
  4. `Sidebar` (`aside`, `space-y-[50px]`): pill search (`type="search"`
     with sr-only label "Search Posts", 45px radius, magnifier button),
     centered author widget (round `flamingo-author` avatar, h4 "Charlie
     Barber", "Senior blog writer", four labelled socials facebook ·
     twitter · github · behance, bio paragraph), "Popular Posts" widget
     (title + 4 `flamingo-popular-*` thumb rows), ad banner
     (`flamingo-ad`, alt "Advertisement banner"), "Post Categories"
     (7 dotted-border rows with zero-padded counts, hover
     `#ff2f92`), "Tag Clouds" (12 pill links, hover fills magenta).
  5. `Footer` (`footer` `bg-footer`, `pt-[150px] pb-[100px]`): four
     columns — About Us (h3 + `aboutText`), `Newsletter` (`lg:col-span-
     4`), Instagram Feed (8 `flamingo-instagram-*` 64px thumbs) and
     "Let us be social" (four labelled inline-SVG `BrandIcon` socials
     facebook · twitter · dribbble · behance) — then the centered
     copyright bar ("© 2026 Flamingo. All rights reserved." +
     "Crafted with warmth and a little noise.") and the credit "More
     templates at Component Dock" → `https://www.componentdock.com/`.
- **Design tokens (extracted from the reference stylesheet, ported by
  the React twin):**
  - `--color-primary: #ff2f92` · `--color-hover-pink: #cc2675`
  - `--color-heading: #222222` · `--color-body: #777777`
  - `--color-meta: #999999` · `--color-muted: #cccccc`
  - `--color-line: #eeeeee` · `--color-footer: #222222`
  - `@layer base` body rule (white bg, `#777777`, Open Sans, weight 400)
- **Fonts:** Roboto 500 (`--font-heading`), Open Sans 400/500
  (`--font-sans`) and Great Vibes (`--font-script`, wordmark) — the
  twin's exact Google Fonts `css2` URL, loaded from the root layout
  `<head>`; original font files are NOT copied.
- **Placeholder imagery:** seeded `picsum.photos` only (`flamingo-*
  seeds: hero 4, posts 6, popular 4, instagram 8, ad 1, author 1); the
  brand icons are inline SVGs in `BrandIcon`, not copied images.

## Requirements

### Feature: Navbar

The template SHALL render the two-row header with the script wordmark,
the magenta nav bar, the Pages dropdown and the mobile menu.

#### Scenario: Brand and desktop nav

- **GIVEN** the page is loaded
- **WHEN** the header renders
- **THEN** the white top row SHALL center a script-style `Flamingo`
  wordmark link (Great Vibes, styled text — never a copied asset)
- **AND** the `nav` labelled "Primary" SHALL list Home, Category,
  Archive, Pages and Contact in uppercase white text, with Home marked
  `aria-current="page"` on the darker pink `#cc2675` background
- **AND** a search button (`aria-label` "Search") SHALL sit on the right
  of the magenta bar

#### Scenario: Pages dropdown and mobile menu

- **GIVEN** the header renders
- **WHEN** the "Pages" button is hovered
- **THEN** a white dropdown SHALL open listing Blog Details and Elements
- **AND** on viewports below `lg` the hamburger (`aria-label` "Toggle
  menu") SHALL toggle `#mobile-menu` with `aria-expanded` reflecting the
  state and a Menu/X icon swap
- **AND** choosing any mobile link SHALL close the menu

### Feature: Hero featured posts

The template SHALL render the featured-posts row with four overlay
cards.

#### Scenario: Featured cards

- **GIVEN** the hero section renders
- **WHEN** it displays
- **THEN** it SHALL show 4 `flamingo-hero-*` cards, each with the
  deep-purple overlay `rgba(42, 20, 112, 0.5)` (hover 0.35), a category
  pill, a white 24px Roboto headline, a white excerpt and the
  date/comments meta row
- **AND** below `md` the cards SHALL be horizontally scroll-snap cards
  (`snap-x snap-mandatory`, 85% width, `snap-center`) and on `md`/`lg`
  they SHALL lay out 4-up in a grid

### Feature: Blog listing

The template SHALL render the six-post blog listing with overlapping
white cards.

#### Scenario: Post cards

- **GIVEN** the blog section renders
- **WHEN** it loads
- **THEN** it SHALL lay out the six posts in the left `lg:col-span-8`
  column: 2 full-width, a 2-column row of 2 `small` posts, then 2
  full-width
- **AND** each post SHALL show the photo with a white card overlapping
  its bottom edge by ~100px (shadow `0 10px 20px 0
  rgba(153,153,153,0.1)`, padding 40px, side margins below `sm`)
- **AND** each card SHALL contain the category pill, the 24px headline
  (hover `#ff2f92`), the excerpt and the 12px date/comments meta row

#### Scenario: Pagination

- **GIVEN** the blog listing renders
- **WHEN** the posts end
- **THEN** the `nav` labelled "Pagination" SHALL show prev/next chevron
  links and pages 01 02 03 04 09 with page 01 active
  (`bg-primary text-white`, `aria-current="page"`)

### Feature: Sidebar

The template SHALL render the right sidebar with its six widgets.

#### Scenario: Sidebar widgets

- **GIVEN** the sidebar renders
- **WHEN** it loads
- **THEN** the search widget SHALL show a pill input (45px radius,
  `#eeeeee` border, placeholder "Search Posts") with a magnifier button
- **AND** the author widget SHALL be centered: circular avatar, name
  "Charlie Barber", role "Senior blog writer", four labelled social
  links (facebook · twitter · github · behance) and the bio paragraph
- **AND** the "Popular Posts" widget SHALL list 4 `flamingo-popular-*`
  thumbnail rows (thumb + title + relative time such as "02 Hours ago")
- **AND** the ad banner (`alt` "Advertisement banner") SHALL follow it

#### Scenario: Categories and tag cloud

- **GIVEN** the sidebar widgets render
- **WHEN** the category and tag widgets are shown
- **THEN** "Post Categories" SHALL list 7 categories with zero-padded
  counts (Technology 37 · Lifestyle 24 · Fashion 59 · Art 29 · Food 15 ·
  Architecture 09 · Adventure 44), each row with a dotted `#eeeeee`
  bottom border turning `#ff2f92` on hover
- **AND** "Tag Clouds" SHALL show 12 pill links (1px `#eeeeee` border,
  white background) that fill magenta with white text on hover

### Feature: Newsletter

The footer newsletter SHALL validate the email address on submit.

#### Scenario: Form fields

- **GIVEN** the newsletter renders
- **WHEN** the form displays
- **THEN** it SHALL render the h3 "Stay updated with our latest trends",
  a labelled email input (placeholder "Email Address") and a submit
  button (`aria-label` "Subscribe") with `noValidate` on the form

#### Scenario: Invalid submit

- **GIVEN** the newsletter renders
- **WHEN** the user submits an empty or malformed address
- **THEN** a `role="alert"` SHALL show "Please enter a valid email
  address.", the input SHALL carry `aria-invalid="true"` and no
  `role="status"` SHALL be present

#### Scenario: Valid submit

- **GIVEN** the newsletter renders
- **WHEN** the user submits a valid address
- **THEN** a `role="status"` SHALL show "Thanks for subscribing!", the
  input SHALL reset to empty with no `aria-invalid` and no alert SHALL
  be present

### Feature: Footer

The template SHALL render the dark footer with four widget columns, the
copyright bar and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer renders
- **THEN** it SHALL show the dark `#222222` background with four columns
  (About Us + paragraph, Newsletter, Instagram Feed with 8 thumbnails,
  "Let us be social" with four labelled social links) and the centered
  copyright "© 2026 Flamingo. All rights reserved." + "Crafted with
  warmth and a little noise."
- **AND** the credit line SHALL link "Component Dock" to
  `https://www.componentdock.com/`

### Feature: Page composition

The template SHALL compose all sections in one page with the standard
landmarks, a coherent heading order and the document title via
`metadata`.

#### Scenario: Full page render

- **GIVEN** the app is rendered
- **WHEN** the page loads
- **THEN** the header SHALL sit in the banner landmark, the hero and
  blog sections in main and the footer in contentinfo
- **AND** the h4/h3 heading order SHALL start with the first featured
  headline and include Popular Posts, Post Categories, Tag Clouds,
  About Us, Instagram Feed, "Let us be social" and the newsletter
  heading in that order
- **AND** `metadata.title` SHALL be "Flamingo — Blog Template" and
  `metadata.description` SHALL describe the template and name Next.js

#### Scenario: Static export validity

- **GIVEN** `next.config.mjs` and the app source
- **WHEN** the build runs
- **THEN** `output: 'export'` SHALL produce `out/index.html`
- **AND** the export SHALL contain the title, the Great Vibes + Open
  Sans + Roboto stylesheet, `componentdock.com` and the initial
  `flamingo-*` picsum seeds in the initial HTML
- **AND** no server-only API or dynamic route SHALL be used

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/flamingo/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/flamingo/` is inspected
- **THEN** none SHALL contain the source site's name, domain, source
  template name or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] The page composes Navbar → main (Hero, BlogSection) → Footer in
      that DOM order, in banner/main/contentinfo landmarks.
- [ ] Navbar renders the script `Flamingo` wordmark, the five Primary
      nav links with Home active, the Pages dropdown (Blog Details +
      Elements), the Search button and the mobile menu with
      `aria-expanded` + close-on-link.
- [ ] Hero renders the 4 `flamingo-hero-*` cards with the purple
      overlay, pill, headline, excerpt and meta row, scroll-snap below
      `md` and 4-up on `md`/`lg`.
- [ ] BlogSection renders the six posts in the twin's order (2 full, 2
      small side-by-side, 2 full) with overlapping white cards, plus
      pagination with page 01 active.
- [ ] Sidebar renders the search pill, author widget with four socials,
      4 popular-post rows, ad banner, 7 categories with padded counts
      and the 12-link tag cloud.
- [ ] Newsletter renders the heading, labelled input and Subscribe
      button, with alert (invalid) and status (valid) states.
- [ ] Footer renders the four columns, 8 Instagram thumbs, four
      labelled social icons, the copyright bar and the Component Dock
      credit.
- [ ] Design tokens live in `@theme` (primary `#ff2f92`, hover-pink
      `#cc2675`, heading `#222222`, body `#777777`, meta `#999999`,
      muted `#cccccc`, line `#eeeeee`, footer `#222222`) plus the
      `@layer base` body rule; Great Vibes + Open Sans + Roboto load via
      Google Fonts `<link>` in the root layout.
- [ ] All images are seeded picsum placeholders (`flamingo-*`); brand
      icons are inline SVGs; no assets copied from the original.
- [ ] Static export configured: `next.config.mjs` has
      `output: 'export'`, `postcss.config.mjs` uses
      `@tailwindcss/postcss`, `globals.css` has explicit `@source`
      lines for the app root and `packages/ui/src`.
- [ ] 100% Vitest coverage on `apps/flamingo`
      (lines/functions/branches/statements).
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in
      this spec, TEMPLATES.md and the commit text
- [ ] `npx openspec validate --specs` passes and
      `scripts/verify-app.sh flamingo` is green (typecheck + lint +
      100 % coverage + static-export build)

## Port deltas (Next.js vs. the React twin)

- `document.title = 'Flamingo — Blog Template'` effect in `App.tsx` →
  the root layout's `metadata` export, which the static export writes
  into `out/index.html`; the twin's `index.html` meta description moves
  to `metadata.description` verbatim, with "React" → "Next.js".
- `index.html` Google Fonts `<link>` (Great Vibes + Open Sans 400/500 +
  Roboto 500) → the same `<link>` in `src/app/layout.tsx`'s `<head>`
  (`next/font` not used — its loader does not run under vitest).
- `src/main.tsx` entry + `App` wrapper → `src/app/page.tsx`. `App`
  holds only the title effect, so `page.tsx` stays a server component;
  no shared state crosses component boundaries.
- Hash anchors (`#`) stay plain anchors (no router involved), so no
  `next/link` conversion is needed; there is no react-router usage to
  convert.
- `'use client'` on exactly 2 files with state (`Navbar` — menu state,
  `Newsletter` — form state); `layout.tsx`, `page.tsx`, `Hero`,
  `BlogSection`, `Sidebar`, `Footer`, `BrandIcon` stay server components
  (Footer imports the client `Newsletter`, which is allowed).
- Vite `src/index.css` → `src/app/globals.css` with the Tailwind v4
  `@source` lines (app root + `packages/ui/src`), the `@theme` tokens
  and the `@layer base` body rule ported unchanged.
- `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
  `Navbar` and `BlogSection`).
- `App.test.tsx` → `page.test.tsx` (landmark composition + heading
  order + Component Dock credit; the document-title assertion moves to
  `layout.test.tsx` against `metadata`) + `layout.test.tsx` (title,
  description, fonts `<link>`, children in body, `lang`); the six
  component tests ported 1:1 (Newsletter is exercised through `Footer`,
  as in the twin). `src/test/setup.ts` = the twin's (jest-dom only).
