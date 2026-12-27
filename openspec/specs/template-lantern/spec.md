# Template: Lantern (Blog Template)

## Purpose

Lantern is a single-page news/blog website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib "Quitelight" starter blog template (see TEMPLATES.md), built under
a different name with the monorepo stack: Next.js App Router with static
export + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Quitelight" — clean light news/blog template with
  a full-height hero slider, a hot-news carousel, a trending/videos article
  grid, and a sidebar with top stories + newest videos
  (source: https://colorlib.com/wp/template/quitelight/).
  TEMPLATES.md has **THREE copies** of this item (Blog line 285, line 485,
  line 2295 — mark ALL three `[x]` when done).
- **Preview URL:** https://preview.colorlib.com/theme/quitelight/
  (the live DOM is the primary reference and matches the screenshot: white
  header overlaid on a dark architectural hero, split hero with HOT NEWS
  carousel, white article cards on light grey, sidebar, yellow accent).
- **Screenshot:** `quitelight-free-template.jpg` (1200×946): white header
  overlaid on a dark hero image, split hero (featured article left, HOT
  NEWS right), white article-card grid below, sidebar with TOP STORIES,
  yellow `#F9B500` accent, bold sans-serif headlines.
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/lantern`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** skip link → overlay
  header (wordmark left, search + hamburger right, centered nav: Home,
  Sport ▾ [PAGE 1, PAGE 2], Travel, Beauty, Music, Art, Fashion, Contact,
  mobile menu) → main: hero (full-height photo + dark overlay, left:
  category tag + bold headline + "Continue Reading" outline button; right:
  "HOT NEWS" horizontally scrollable white mini-cards) → light-grey
  `#F8F8F8` section (left column: 3-up article cards → "Whats trending"
  featured split card + small cards → "Most Popular Videos" featured split
  card + video cards with round play buttons → LOAD MORE outline button;
  right column sidebar: TOP STORIES rows, ad banner, NEWEST VIDEO list,
  ad banner) → dark footer `#191919` (wordmark, blurb, newsletter form,
  copyright + Component Dock credit).
- **Design tokens extracted from the twin's `index.css`:**
  - Brand yellow **`#F9B500`** (button hover fills, selection).
  - Ink black **`#111`** (headings/links, body color) · dark footer
    **`#191919`**.
  - Light grey **`#F8F8F8`** (main section bg) · **`#f2f2f2`** alt.
  - Meta greys **`#aaa`** (category tags) / **`#ccc`** / **`#888`** (meta
    rows).
  - Category tag accents **`#E14A3D`** / **`#58ADEE`** / **`#36D98A`** /
    **`#365B99`**.
  - Font: **Poppins** (400/500/600/700), Google Fonts via `<link>`.

## Requirements

### Requirement: Page header

The system SHALL render an overlay page header with the brand, a search
control, a hamburger menu, and a navigation bar with one dropdown sub-menu.

#### Scenario: Header content

- **GIVEN** the Lantern page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the wordmark "Lantern" on the left,
  white text over the hero
- **AND** it SHALL show a search toggle revealing a labelled search input
  with placeholder "Search here"
- **AND** it SHALL show a nav bar with links Home, Sport, Travel, Beauty,
  Music, Art, Fashion, and Contact

#### Scenario: Dropdown menu

- **GIVEN** the nav bar is rendered
- **WHEN** the user activates "Sport"
- **THEN** a sub-menu SHALL open (`aria-expanded` true) with PAGE 1 and
  PAGE 2
- **AND** activating the trigger again SHALL close the sub-menu

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the hamburger menu
- **THEN** every nav link and the sub-menu links SHALL be reachable
- **AND** the user SHALL be able to close the menu via the toggle, a nav
  link, or a sub-menu link

### Requirement: Hero slider

The system SHALL render a full-height hero with a featured article on the
left and a HOT NEWS carousel on the right.

#### Scenario: Featured article

- **GIVEN** the hero is displayed
- **WHEN** the page loads
- **THEN** the hero SHALL show a full-bleed background photo with a dark
  overlay
- **AND** the left side SHALL show a category tag (e.g. "ART"), a large
  bold headline, and a "Continue Reading" outline button

#### Scenario: HOT NEWS carousel

- **GIVEN** the hero is displayed
- **WHEN** the right side renders
- **THEN** it SHALL carry the heading "HOT NEWS"
- **AND** it SHALL show at least four white mini-cards, each with an
  image, a category tag, a title, and a heart/comment meta row
- **AND** the cards SHALL be horizontally scrollable (2 per view desktop,
  1 per view mobile)

### Requirement: Article grid

The system SHALL render a light-grey section with a grid of article cards,
trending and video feature blocks, and a LOAD MORE control.

#### Scenario: Article cards

- **GIVEN** the main content section is displayed
- **WHEN** the grid is rendered
- **THEN** it SHALL appear on a `#F8F8F8` background
- **AND** cards SHALL show an image, category tag, title, and a
  heart/comment meta row with counts

#### Scenario: Trending and videos

- **GIVEN** the article grid is displayed
- **WHEN** scrolling through the left column
- **THEN** a "Whats trending" heading SHALL precede a featured split card
  (image left, category + title + meta right) plus small cards
- **AND** a "Most Popular Videos" heading SHALL precede a featured split
  card and video cards with round play buttons

#### Scenario: LOAD MORE

- **GIVEN** the left column is displayed
- **WHEN** the bottom of the column is reached
- **THEN** a centered "LOAD MORE" outline button SHALL be shown
  (decorative anchor)

### Requirement: Sidebar

The system SHALL render a sidebar with a top-stories list, a newest-videos
list, and two ad placeholders.

#### Scenario: Sidebar content

- **GIVEN** the page is rendered
- **WHEN** the sidebar column is displayed
- **THEN** it SHALL carry the heading "TOP STORIES" with four rows, each a
  small thumbnail + title
- **AND** it SHALL carry a "NEWEST VIDEO" list with play-icon links
- **AND** it SHALL show two ad placeholder blocks

### Requirement: Footer

The system SHALL render a dark footer with a newsletter subscribe form and
a bottom bar.

#### Scenario: Newsletter form

- **GIVEN** the footer is displayed
- **WHEN** the newsletter form is shown
- **THEN** it SHALL show a brand wordmark, a blurb, an email input, and a
  full-width "SUBSCRIBE" outline button on a `#191919` background
- **AND** submitting an invalid or empty email SHALL show a
  `role="alert"` validation error, mark the input `aria-invalid`, and
  block submission
- **AND** typing again SHALL clear the error
- **AND** submitting a valid email SHALL show a `role="status"` success
  state and clear the input

#### Scenario: Bottom bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom bar is rendered
- **THEN** it SHALL show the copyright line "Copyright © 2026 All rights
  reserved" and a "More templates at Component Dock" link to
  `https://www.componentdock.com/`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a skip link, a
main landmark, and document metadata.

#### Scenario: Full page render

- **GIVEN** the Lantern app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL start with a "Skip to main content" link
- **AND** the header SHALL be in the banner landmark, the sections in the
  main landmark, and the footer in the contentinfo landmark
- **AND** the exported metadata title SHALL be "Lantern — Blog Template"

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/lantern/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/lantern/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Lantern — Blog Template", description from
   the twin's intent with "React" → "Next.js"); asserted by
   `layout.test.tsx` instead of `App.test.tsx`'s `document.title`.
2. The twin's Google Fonts `<link>` (Poppins 400–700) moves into the root
   layout's `<head>`; `layout.test.tsx` asserts the hoisted stylesheet.
   `next/font` is avoided because its bundler-only loader does not run
   under vitest.
3. Vite `src/index.css` → `src/app/globals.css` with `@import
'tailwindcss'` + `@source` for the app root and `packages/ui/src`, the
   twin's `@custom-variant dark`, `@theme` tokens 1:1 (brand `#f9b500`,
   ink `#111111`, coal `#191919`, mist `#f8f8f8`, mist-2 `#f2f2f2`, ash
   `#aaaaaa`, grey `#cccccc`, lt-black `#888888`, tag red/blue/green/
   indigo, `--font-sans` Poppins) and the `@layer base` rules (smooth
   scroll, white/`#111` body, `::selection` brand yellow).
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → skip link → `Header` → `main` (Hero →
   "Latest articles" section containing `ArticleGrid` + `Sidebar`) →
   `Footer`. All `href="#..."` anchors stay plain `<a>` (no router;
   static export has no client-side navigation).
5. `'use client'` on exactly 2 files — `Header` (search/mobile/dropdown
   state) and `Footer` (newsletter form state); `page`, `layout`, `Hero`,
   `ArticleGrid`, `Sidebar` stay server components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui`
   (`ButtonLink` on "Continue Reading"/"LOAD MORE", `Button` on
   "SUBSCRIBE"); `zod` is declared in the app's own `package.json` like
   the other Next apps.
7. Vite entry (`main.tsx`, `index.html`, `vite.config.ts`) is dropped: the
   App Router route segment provides the entry; static export via
   `next.config.mjs` `output: 'export'` + `images.unoptimized: true` (all
   images are plain `<img>` with seeded picsum URLs).
8. `App.test.tsx` splits into `layout.test.tsx` (metadata + font
   stylesheet + `lang`) and `page.test.tsx` (skip link, landmark
   composition, section order, shell classes); the five component test
   files port 1:1.
9. Provenance comments that named the source design were reworded to
   neutral "reference design" wording; the shared `Button`/`ButtonLink`
   import path is the only code delta in the components.
10. `package-lock.json` is committed (npm workspaces), unlike the React
    repo's bun lockfile rule.

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx tsc --noEmit`)
- [x] Lint clean (`npx eslint .` → 0 errors)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for the
      app
- [x] Build succeeds (`npm run build -w @free-nextjs-templates/lantern`,
      static export produces `out/index.html` with the metadata title, the
      Poppins stylesheet, the componentdock.com credit and all 26 rendered
      `lantern-*` picsum seeds — the 4 `lantern-newest-*` seeds are row
      keys only, never images in the twin either, and appear in the export
      as literals)
- [x] Section order matches the React twin 1:1 (skip link → Header → Hero
      → Latest articles (ArticleGrid + Sidebar) → Footer)
- [x] Design tokens from the twin used in `@theme` (brand #f9b500, ink
      #111111, coal #191919, mist #f8f8f8, ash #aaaaaa, tag accents,
      Poppins)
- [x] Header: white overlay text, wordmark "Lantern", search toggle, nav
      Home/Sport▾/Travel/Beauty/Music/Art/Fashion/Contact; Sport dropdown
      opens/closes; mobile menu opens/closes on toggle, nav link and
      sub-menu link
- [x] Hero: full-height photo + dark overlay, category tag + bold
      headline + Continue Reading outline button; HOT NEWS with 6 white
      mini-cards, horizontally scrollable
- [x] Article grid on `#F8F8F8`: 6 white cards (image, category, title,
      meta), "Whats trending" + "Most Popular Videos" feature blocks with
      split cards, round play buttons, LOAD MORE outline button
- [x] Sidebar: TOP STORIES rows (thumb + title), NEWEST VIDEO list with
      play icons, 2 ad placeholders
- [x] Footer `#191919`: wordmark + blurb, newsletter form with
      `role="alert"` error / `role="status"` success, SUBSCRIBE button,
      bottom bar with copyright + Component Dock credit link
- [x] `'use client'` on exactly 2 files; `page`/`layout` are server
      components
- [x] No ColorLib/source-slug strings anywhere under `apps/lantern/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [x] TEMPLATES.md: all three Quitelight rows (Blog 285, 485, 2295)
      marked `[x]`
