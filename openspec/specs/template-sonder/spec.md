# Template: Sonder (Lifestyle Blog Template)

## Purpose

Sonder is a single-page lifestyle blog website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib "Philosophy" starter blog template (see TEMPLATES.md), built under
a different name with the monorepo stack: Next.js App Router with static
export + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Philosophy" — "A Starter Blog Template" for
  creative professionals and writers
  (source: https://colorlib.com/wp/template/philosophy/).
  TEMPLATES.md has **FOUR copies** of this item (Blog line 284, Fashion line
  1806, Personal line 2502, Travel line 3076 — mark ALL four `[x]` when
  done).
- **Preview URL:** https://preview.colorlib.com/theme/philosophy/
  (the live DOM is the primary reference and matches the screenshot: dark
  header with featured posts, light masonry grid, white popular-posts
  strip, dark footer).
- **Screenshot:** `philosophy-free-lifestyle-blog-website-template.jpg`
  (1200×941) shows the dark charcoal header block with a featured-post
  layout (one large image post left, two stacked smaller posts right),
  below a light grey masonry blog grid of mixed cards (image posts + a
  text-only quote card), serif headlines, sans-serif body, small uppercase
  nav.
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/sonder`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** skip link → page
  header (social icons + search top row, centered serif wordmark, uppercase
  nav: Home, Styles, About, Contact + Categories ▾ / Blog ▾ dropdowns,
  mobile hamburger menu) → main: Featured posts (1 big + 2 small image
  cards with category pill, title, author, date) → Masonry blog grid
  (light grey `#f2f2f2`, mixed post formats: standard / quote) +
  pagination → Popular posts + Tags (white) → footer (Quick Links,
  Archives, Social, newsletter subscribe form, copyright + back-to-top).
- **Design tokens extracted from the twin's `index.css`:**
  - Brand blue **`#0054a5`** (links, focus, selection, newsletter Send).
  - Dark charcoal **`#111`** (pageheader bg + diagonal line texture,
    featured block) · **`#151515`** (footer).
  - Light grey **`#f2f2f2`** (masonry section) · white (popular/tags strip).
  - Cyan **`#01aef0`** (category pills) · chip grey **`#e2e2e2`** (tag
    chips).
  - Ink **`#000`** (headings) · meta greys **`#767676` / `#727272` /
    `#656565`** (dates, authors, blurbs).
  - Fonts: **Libre Baskerville** (serif — headlines, featured titles) +
    **Poppins** (sans — body, nav, buttons), Google Fonts via `<link>`.

## Requirements

### Requirement: Page header

The system SHALL render a dark page header with the brand, social icons, a
search control, and a navigation bar with dropdown sub-menus.

#### Scenario: Header content

- **GIVEN** the Sonder page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the wordmark "Sonder" on a dark charcoal
  background (`#111`) with the diagonal line texture
- **AND** it SHALL show social icon links (Facebook, Twitter, Instagram,
  Pinterest, LinkedIn) with accessible names
- **AND** it SHALL show a search toggle button and a primary nav (desktop)
  with links Home, Styles, About, Contact

#### Scenario: Search toggle

- **GIVEN** the header is rendered
- **WHEN** the user activates "Open search"
- **THEN** a labelled search input SHALL appear with placeholder "Search..."
- **AND** activating "Close search" SHALL hide it again

#### Scenario: Dropdown menus

- **GIVEN** the nav bar is rendered
- **WHEN** the user activates "Categories"
- **THEN** a sub-menu SHALL open (aria-expanded true) with Lifestyle,
  Health, Family, Management, Travel, and Work
- **AND** activating "Blog" SHALL open a sub-menu with Video Post, Audio
  Post, Gallery Post, and Standard Post
- **AND** activating the trigger again SHALL close the sub-menu

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** every nav link and sub-menu link SHALL be reachable
- **AND** the user SHALL be able to close the menu via the toggle, a nav
  link, or a sub-menu link

### Requirement: Featured posts

The system SHALL render a featured block of three posts (one large, two
small) with category pills, titles, authors, and dates.

#### Scenario: Featured block

- **GIVEN** the page is rendered
- **WHEN** the featured section is displayed below the header
- **THEN** it SHALL show one large post card on the left with a photo, a
  cyan category pill ("Music"), a serif title, an author name with avatar
  circle, and a date
- **AND** it SHALL show two smaller post cards stacked on the right, each
  with a photo, cyan category pill ("Management", "LifeStyle"), serif
  title, author, and date
- **AND** every card image SHALL use a seeded picsum placeholder
  (`sonder-featured-*`)

### Requirement: Masonry blog grid

The system SHALL render a light-grey masonry-style grid of blog post cards
in mixed formats, followed by pagination.

#### Scenario: Grid cards

- **GIVEN** the blog grid section is displayed
- **WHEN** the cards are rendered
- **THEN** they SHALL appear in a masonry layout on a `#f2f2f2` background
- **AND** standard cards SHALL show an image, date, serif title, excerpt,
  tag chips, and author
- **AND** exactly one card SHALL be a quote card with a large quotation
  and attribution instead of an image

#### Scenario: Pagination

- **GIVEN** the grid is displayed
- **WHEN** the pagination bar is rendered
- **THEN** it SHALL show Prev, page numbers 1–5 with page 2 highlighted
  (`aria-current="page"`), and Next

### Requirement: Popular posts and tags

The system SHALL render a white section with popular post mini-cards and a
tag cloud.

#### Scenario: Popular posts

- **GIVEN** the section is displayed
- **WHEN** the popular posts column is rendered
- **THEN** it SHALL carry the heading "Popular Posts"
- **AND** it SHALL show four mini-cards, each with a seeded thumbnail, a
  title, and a "By <author> on <date>" line

#### Scenario: Tag cloud

- **GIVEN** the section is displayed
- **WHEN** the tags column is rendered
- **THEN** it SHALL carry the heading "Tags"
- **AND** it SHALL show chip links (Salad, Recipe, Places, Tips, Friends,
  Travel, Exercise, Reading, Running, Self-Help, Vacation) that fill brand
  blue on hover

### Requirement: Footer

The system SHALL render a dark footer with link columns, a newsletter
subscribe form, and a bottom bar.

#### Scenario: Footer columns

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show columns "Quick Links", "Archives" (month names),
  and "Social" (brand icon links)
- **AND** it SHALL show an "Our Newsletter" block with a blurb, an email
  input, and a `#0054a5` "Send" submit button

#### Scenario: Newsletter form validation

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an invalid email or an empty field
- **THEN** a `role="alert"` error SHALL appear, the input SHALL be
  `aria-invalid`, and submission SHALL be blocked
- **AND** submitting a valid email SHALL show a `role="status"` success
  state and clear the input
- **AND** typing again SHALL clear the error

#### Scenario: Bottom bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom bar is rendered
- **THEN** it SHALL show the copyright "© Copyright Sonder 2038" and a
  "More templates at Component Dock" link to
  `https://www.componentdock.com/`
- **AND** the "Back to top" control SHALL scroll the window to the top
  smoothly

### Requirement: Page composition

The system SHALL compose all sections in a single page with a skip link, a
main landmark, and document metadata.

#### Scenario: Full page render

- **GIVEN** the Sonder app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL start with a "Skip to main content" link
- **AND** the header SHALL be in the banner landmark, the sections in the
  main landmark, and the footer in the contentinfo landmark
- **AND** the exported metadata title SHALL be "Sonder — Lifestyle Blog
  Template"

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/sonder/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/sonder/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Sonder — Lifestyle Blog Template",
   description from the twin's `index.html` with "React" → "Next.js");
   asserted by `layout.test.tsx` instead of `App.test.tsx`'s
   `document.title`.
2. The twin's `index.html` Google Fonts `<link>` (Libre Baskerville 400/700
   - italic 400, Poppins 300–700) moves into the root layout's `<head>`;
     `layout.test.tsx` asserts the hoisted stylesheet. `next/font` is
     avoided because its bundler-only loader does not run under vitest.
3. Vite `src/index.css` → `src/app/globals.css` with `@import
'tailwindcss'` + `@source` for the app root and `packages/ui/src`, the
   twin's `@custom-variant dark`, `@theme` tokens 1:1 (brand `#0054a5`,
   charcoal `#111111`, coal `#151515`, mist `#f2f2f2`, pill `#01aef0`,
   chip `#e2e2e2`, ink `#000000`, meta greys `#767676`/`#727272`/`#656565`,
   `--font-serif` Libre Baskerville, `--font-sans` Poppins) and the
   `@layer base` rules (smooth scroll, white/`#000` body, `::selection`
   brand blue).
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → skip link → `Navbar` → `main`
   (FeaturedPosts → BlogGrid → PopularTags) → `Footer`. All `href="#..."`
   anchors stay plain `<a>` (no router; static export has no client-side
   navigation).
5. `'use client'` on exactly 2 files — `Navbar` (dropdown/search/mobile
   state) and `Footer` (newsletter form state + back-to-top handler);
   `page`, `layout`, `FeaturedPosts`, `BlogGrid`, `PopularTags`,
   `BrandIcon` stay server components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button` in
   the newsletter submit); `zod` is declared in the app's own
   `package.json` like the other Next apps.
7. Vite entry (`main.tsx`, `index.html`, `vite.config.ts`) is dropped: the
   App Router route segment provides the entry; static export via
   `next.config.mjs` `output: 'export'` + `images.unoptimized: true`.
8. `App.test.tsx` splits into `layout.test.tsx` (metadata + font
   stylesheet + `lang`) and `page.test.tsx` (skip link, landmark
   composition, section order, shell classes); the six component test
   files port 1:1.
9. Provenance comments that named the source design were reworded to
   neutral "reference design" wording; the shared `Button`/`cn` import
   path is the only code delta in the components.
10. `package-lock.json` is committed (npm workspaces), unlike the React
    repo's bun lockfile rule.

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx tsc --noEmit`)
- [x] Lint clean (`npx eslint .` → 0 errors)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for the
      app
- [x] Build succeeds (`npm run build -w @free-nextjs-templates/sonder`,
      static export produces `out/index.html` with the metadata title, the
      Google Fonts stylesheet, the componentdock.com credit and the
      `sonder-*` picsum seeds)
- [x] Section order matches the React twin 1:1 (skip link → Navbar →
      FeaturedPosts → BlogGrid → PopularTags → Footer)
- [x] Design tokens from the twin used in `@theme` (brand #0054a5, charcoal
      #111111, coal #151515, mist #f2f2f2, pill #01aef0, chip #e2e2e2, ink
      #000000, meta greys, Libre Baskerville + Poppins)
- [x] Header: dark `#111` diagonal-textured bar, serif wordmark, social
      icons, search toggle, desktop nav with both dropdowns, mobile menu
      with every link
- [x] Featured block 1 big + 2 small cards with cyan pills, serif titles,
      author + date; masonry grid on `#f2f2f2` with 6 standard + 1 quote
      card and pagination (page 2 current); popular posts 4 mini-cards +
      11 tag chips on white
- [x] Footer `#151515`: Quick Links / Archives / Social columns,
      newsletter form with `role="alert"` error / `role="status"` success,
      `#0054a5` Send button, bottom bar with copyright + Component Dock
      link + back-to-top
- [x] `'use client'` on exactly 2 files; `page`/`layout` are server
      components
- [x] No ColorLib/source-slug strings anywhere under `apps/sonder/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [x] TEMPLATES.md: all four Philosophy rows (Blog 284, Fashion 1806,
      Personal 2502, Travel 3076) marked `[x]`
