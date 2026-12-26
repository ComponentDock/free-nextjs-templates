# Template: Roam (Travel Blog Template)

## Purpose

Roam is a single-page travel-blog template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib "Fantasy" entry in
TEMPLATES.md (Blog category row 263 + Travel category row 3068 — two rows,
one design, one app), built under a different name with the monorepo stack:
Next.js App Router + static export, React 19, Tailwind CSS 4 + TypeScript.

The reference is a light, editorial magazine-style travel blog (demo brand
in the preview: "Fantasy" / "TRAVEL BLOG"): a sticky header with a serif
wordmark logo (with a small uppercase sans tagline underneath), centered
nav links (Home · Category · Archive · Pages · Elements · Post Details ·
Contact) and a search icon (hamburger on mobile); a full-width 752px hero
with a background photo carousel (3 slides, each = date + comment count +
a large serif headline over a photo with an illustrated cutout, "Read
More" link, carousel dots); a "travel category" section titled "Best
Travel Experience Within the Universe." with a horizontal card carousel
(photo + dark overlay + category title + blog meta + Read More); a
"Latest Blog Posts." grid of 4 blog cards (photo, overlay, title,
date/comments meta, Read More); a "Let Us Find Your Places Within a Sec."
staggered masonry grid of 6 place cards with hover overlay titles; a
"Popular Posts to Remember" 3-column grid of 7 thumbnail post rows (thumb

- title + meta); and a light-blue footer with a newsletter subscribe form
  ("Stay updated with our latest trends", email input + yellow arrow
  button), social icons and a copyright bar. The whole design is a light,
  white editorial layout: black Playfair Display serif headings, grey Roboto
  body text, and a yellow `#f8b600` accent for buttons/links/hover states.

Brand colors: primary yellow `#f8b600` (buttons, "Read More" hovers, the
newsletter subscribe button, link hovers); headings black `#000`/dark ink
`#081113` in Playfair Display 700 serif; body text `#777777` in Roboto
400/500; page background white; section accent surfaces `#f9f9ff` and
footer background `#f1f9ff` (light blue); secondary accents cyan
`#4cd3e3`, blue `#38a4ff`, `#52c5fd` (decorative meta icons/links);
muted greys `#cccccc` / `#dddddd` (borders, meta text). Roam recreates
that structure section-for-section with matching layout, colors,
typography and content (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Fantasy" — travel blog template
  (source: https://colorlib.com/wp/template/fantasy/). Listed in
  TEMPLATES.md under **Blog** (row 263) and **Travel (44)** (row 3068) —
  one design listed twice (`ROW-MULTI`), one app standing for both rows.
- **Live preview:** `https://preview.colorlib.com/theme/fantasy/` —
  reachable (checked this run with `curl -4`); the source page and the
  TEMPLATES.md screenshot (`fantasy-free-template.jpg`) agree with it.
  The React twin (`/root/free-react-templates/apps/roam`) is the PRIMARY
  source for this port; the preview DOM is authoritative for section
  order and the screenshot for the hero slide headline style.
- **Section order (1:1 as implemented by the React twin):**
  1. `header` banner — `Navbar`: sticky white bar (`border-b border-line`),
     serif `Roam` wordmark with the uppercase `TRAVEL BLOG` tagline
     (links to `#home`), desktop `nav` "Primary" with the seven links
     (Home, Category, Archive, Pages, Elements, Post Details, Contact),
     a search icon button (`aria-label` "Search") and a mobile hamburger
     (`aria-label` "Toggle menu", `aria-expanded`, `aria-controls=
"mobile-menu"`, Menu/X icon swap) opening `#mobile-menu` where
     selecting any link closes the menu.
  2. `Hero` (`section` `aria-label="Featured posts"`, 618px → 752px
     `sm:`): full-bleed `roam-hero-*` background, a left-to-right white
     wash gradient, the meta row (Calendar icon + date, MessageCircle
     icon + comment count), the `font-display` h1 headline link, the
     "Read More" link, a bottom-right `roam-hero-*-cutout` illustration
     (`hidden lg:block`, `mix-blend-multiply`), circular prev/next arrow
     buttons (`aria-label` "Previous slide"/"Next slide", hidden below
     `md`, wrap-around) and the dot row (`aria-current` on the active
     dot), auto-advancing every 5000ms with the interval cleared on
     unmount.
  3. `CategoryCarousel` (`section` `aria-label="Travel categories"`):
     left-aligned `max-w-[510px]` serif h2 "Best Travel Experience Within
     the Universe." + a horizontal overflow row of six `roam-cat-*`
     cards (288px wide, hover image scale, `bg-black/40` overlay that
     lightens on hover, title, date/comments meta, "Read More").
  4. `LatestPosts` (`section` `aria-label="Latest blog posts"`): serif h2
     "Latest Blog Posts." + a 1/2/4-column grid of four `roam-latest-*`
     cards (same overlay card pattern) + a right-aligned "Load More
     Posts" link.
  5. `PlacesGrid` (`section` `aria-label="Different places"`): serif h2
     "Let Us Find Your Places Within a Sec." + a 1/2/4-column grid of six
     `roam-place-*` cards, staggered with `md:mt-*` offsets (480px /
     240px / 0 / 0 / 0 / 240px); each card shows the title twice — a
     hover overlay title over the photo (opacity-0 → 100 with a
     `bg-black/40` overlay) and a visible h3 link below with excerpt and
     "Read More".
  6. `PopularPosts` (`section` `aria-label="Popular posts"`): serif h2
     "Popular Posts to Remember" + a 1/2/3-column grid of seven
     `roam-popular-*` thumbnail rows (`bg-footer p-5`, hover →
     `bg-section`, 80px thumb, h3 link, date/comments meta with azure /
     sky icons).
  7. `Footer` (`footer` `bg-footer`): `Newsletter`, then the centered
     row of four labelled inline-SVG `BrandIcon` social links
     (Facebook, Twitter, Dribbble, Behance), then the white copyright
     bar (`© 2026 Roam. All rights reserved.` + "Crafted for wanderers,
     near and far.") and the credit "More templates at Component Dock" →
     `https://www.componentdock.com/`.
  8. `BackToTop` — fixed round button (`aria-label` "Back to top") that
     appears past `window.scrollY > 400` and scrolls to the top smoothly,
     disappearing again above the threshold.
- **Design tokens (extracted from the reference stylesheet, ported by
  the React twin):**
  - `--color-primary: #f8b600` · `--color-ink: #081113`
  - `--color-body: #777777` · `--color-section: #f9f9ff`
  - `--color-footer: #f1f9ff` · `--color-aqua: #4cd3e3`
  - `--color-azure: #38a4ff` · `--color-sky: #52c5fd`
  - `--color-muted: #cccccc` · `--color-line: #dddddd`
  - `@layer base` body rule (white bg, `#777777`, Roboto, weight 400)
- **Fonts:** Playfair Display 700 (headings) + Roboto 400/500 (body) —
  the twin's exact Google Fonts `css2` URL, loaded from the root layout
  `<link>`; original font files are NOT copied.
- **Placeholder imagery:** seeded `picsum.photos` only (`roam-*` seeds:
  hero 3 (+3 cutouts), category 6, latest 4, place 6, popular 7); the
  brand icons are inline SVGs in `BrandIcon`, not copied images.

## Requirements

### Feature: Navbar

The template SHALL render the sticky header with the brand, the seven
nav links, the search button and the mobile menu.

#### Scenario: Brand and desktop nav

- **GIVEN** the page is loaded
- **WHEN** the header renders
- **THEN** the brand link SHALL point at `#home` and show the serif
  `Roam` wordmark with the `TRAVEL BLOG` tagline
- **AND** the `nav` labelled "Primary" SHALL list Home, Category,
  Archive, Pages, Elements, Post Details and Contact, with a search
  button (`aria-label` "Search") beside it

#### Scenario: Mobile menu

- **GIVEN** the header renders at any width
- **WHEN** the user presses the hamburger (`aria-label` "Toggle menu",
  `aria-expanded`, `aria-controls="mobile-menu"`, Menu/X icon swap)
- **THEN** `#mobile-menu` SHALL open listing the same seven links and
  the toggle SHALL reflect `aria-expanded="true"` / `"false"` as it
  opens and closes
- **AND** selecting any link in the mobile menu SHALL close the menu

### Feature: Hero slider

The template SHALL render the 752px hero with a working slide carousel.

#### Scenario: Slide content

- **GIVEN** the page is rendered
- **WHEN** the hero section displays
- **THEN** it SHALL show the current `roam-hero-*` background, the white
  wash gradient, the date + comment meta row, the `font-display` h1
  headline link, the "Read More" link, the bottom-right cutout image and
  the three dots
- **AND** the first slide SHALL carry `aria-current="true"` on its dot

#### Scenario: Carousel controls

- **GIVEN** the hero renders
- **WHEN** the user presses "Next slide" or "Previous slide"
- **THEN** the active slide SHALL advance with wrap-around across the
  three slides
- **AND** clicking a dot SHALL jump to that slide and mark it
  `aria-current="true"`

#### Scenario: Auto-advance

- **GIVEN** the hero renders
- **WHEN** 5000ms pass without interaction
- **THEN** the slide SHALL advance automatically
- **AND** unmounting the hero SHALL clear the interval (no timers left)

### Feature: Category carousel

The template SHALL render the travel-category section with six cards.

#### Scenario: Section content

- **GIVEN** the page is rendered
- **WHEN** the travel-category section displays
- **THEN** it SHALL render the h2 "Best Travel Experience Within the
  Universe." and six `roam-cat-*` cards, each with title, date,
  comments and a "Read More" link
- **AND** the cards SHALL sit in a horizontally scrollable row

### Feature: Latest posts

The template SHALL render the latest-posts grid with four cards and the
load-more link.

#### Scenario: Section content

- **GIVEN** the page is rendered
- **WHEN** the latest-posts section displays
- **THEN** it SHALL render the h2 "Latest Blog Posts." and four
  `roam-latest-*` cards, each with title, date, comments and "Read More"
- **AND** a "Load More Posts" link SHALL sit right-aligned below the
  grid

### Feature: Places grid

The template SHALL render the staggered places grid with six cards.

#### Scenario: Section content

- **GIVEN** the page is rendered
- **WHEN** the places section displays
- **THEN** it SHALL render the h2 "Let Us Find Your Places Within a
  Sec." and six `roam-place-*` cards with excerpt and "Read More"
- **AND** each card SHALL show a hover overlay title over the photo in
  addition to the visible h3 link

### Feature: Popular posts

The template SHALL render the popular-posts grid with seven rows.

#### Scenario: Section content

- **GIVEN** the page is rendered
- **WHEN** the popular-posts section displays
- **THEN** it SHALL render the h2 "Popular Posts to Remember" and seven
  `roam-popular-*` thumbnail rows, each with title, date and comments
- **AND** each row SHALL tile `bg-footer` and lighten to `bg-section`
  on hover

### Feature: Newsletter

The footer newsletter SHALL validate the email address on submit.

#### Scenario: Form fields

- **GIVEN** the newsletter renders
- **WHEN** the form displays
- **THEN** it SHALL render the h2 "Stay updated with our latest trends",
  a labelled email input (placeholder "Enter Email") and a submit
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
- **THEN** a `role="status"` SHALL show "Thanks for subscribing!",
  the input SHALL reset to empty with no `aria-invalid` and no alert
  SHALL be present

### Feature: Footer

The template SHALL render the light-blue footer with the social row,
copyright bar and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer renders
- **THEN** it SHALL show the newsletter, four labelled social links
  (Facebook, Twitter, Dribbble, Behance), the copyright "© 2026 Roam.
  All rights reserved." and the credit "Crafted for wanderers, near and
  far."
- **AND** the credit line SHALL link "Component Dock" to
  `https://www.componentdock.com/`

### Feature: Back to top

The template SHALL show a back-to-top button only past the scroll
threshold.

#### Scenario: Visibility and action

- **GIVEN** the page is rendered
- **WHEN** `window.scrollY` crosses above 400
- **THEN** the button `aria-label` "Back to top" SHALL appear
- **AND** pressing it SHALL call `window.scrollTo({ top: 0, behavior:
'smooth' })`
- **AND** scrolling back below the threshold SHALL hide it again

### Feature: Page composition

The template SHALL compose all sections in one page with the standard
landmarks and the document title via `metadata`.

#### Scenario: Full page render

- **GIVEN** the app is rendered
- **WHEN** the page loads
- **THEN** the header SHALL sit in the banner landmark, the six content
  sections in main and the footer in contentinfo
- **AND** the h1/h2 heading order SHALL be the hero headline, then Best
  Travel Experience, Latest Blog Posts, Let Us Find Your Places, Popular
  Posts to Remember, then the newsletter heading
- **AND** `metadata.title` SHALL be "Roam — Travel Blog Template" and
  `metadata.description` SHALL describe the template and name Next.js

#### Scenario: Static export validity

- **GIVEN** `next.config.mjs` and the app source
- **WHEN** the build runs
- **THEN** `output: 'export'` SHALL produce `out/index.html`
- **AND** the export SHALL contain the title, the Playfair Display +
  Roboto stylesheet, `componentdock.com` and the initial `roam-*` picsum
  seeds present in the initial HTML (later hero slides render only after
  a slide change and SHALL appear in the exported JS chunks)
- **AND** no server-only API or dynamic route SHALL be used

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/roam/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/roam/` is inspected
- **THEN** none SHALL contain the source site's name, domain, source
  template name or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] The page composes Navbar → main (Hero, CategoryCarousel,
      LatestPosts, PlacesGrid, PopularPosts) → footer → BackToTop in
      that DOM order, in banner/main/contentinfo landmarks.
- [x] Navbar renders the `Roam` wordmark + `TRAVEL BLOG` tagline, the
      seven Primary nav links, the Search button and the mobile
      hamburger/menu with `aria-expanded` + close-on-link.
- [x] Hero renders the slide background, white wash, meta row,
      headline, Read More, cutout image, prev/next wrap-around controls,
      dots with `aria-current` and the 5000ms auto-advance that clears
      on unmount.
- [x] CategoryCarousel renders the h2 and six cards in a horizontal
      scroller with meta and Read More.
- [x] LatestPosts renders the h2, four cards and the Load More Posts
      link.
- [x] PlacesGrid renders the h2, six staggered cards with hover overlay
      titles, excerpts and Read More.
- [x] PopularPosts renders the h2 and seven thumbnail rows.
- [x] Newsletter renders the heading, labelled input and Subscribe
      button, with alert (invalid) and status (valid) states.
- [x] Footer renders the newsletter, four labelled social icons, the
      copyright bar and the Component Dock credit.
- [x] BackToTop appears past 400px, scrolls smoothly to the top and
      hides again above the threshold.
- [x] Design tokens live in `@theme` (primary `#f8b600`, ink `#081113`,
      body `#777777`, section `#f9f9ff`, footer `#f1f9ff`, aqua
      `#4cd3e3`, azure `#38a4ff`, sky `#52c5fd`, muted `#cccccc`, line
      `#dddddd`) plus the `@layer base` body rule; Playfair Display +
      Roboto load via Google Fonts `<link>` in the root layout.
- [x] All images are seeded picsum placeholders (`roam-*`); brand icons
      are inline SVGs; no assets copied from the original.
- [x] Static export configured: `next.config.mjs` has
      `output: 'export'`, `postcss.config.mjs` uses
      `@tailwindcss/postcss`, `globals.css` has explicit `@source`
      lines for the app root and `packages/ui/src`.
- [x] 100% Vitest coverage on `apps/roam`
      (lines/functions/branches/statements).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in
      this spec, TEMPLATES.md and the commit text
- [x] `npx openspec validate --specs` passes and
      `scripts/verify-app.sh roam` is green (typecheck + lint +
      100 % coverage + static-export build)

## Port deltas (Next.js vs. the React twin)

- `document.title = 'Roam — Travel Blog Template'` effect in `App.tsx`
  → the root layout's `metadata` export, which the static export writes
  into `out/index.html`; the twin's `index.html` meta description moves
  to `metadata.description` verbatim, with "React" → "Next.js".
- `index.html` Google Fonts `<link>` (Playfair Display 700 + Roboto
  400/500) → the same `<link>` in `src/app/layout.tsx`'s `<head>`
  (`next/font` not used — its loader does not run under vitest).
- `src/main.tsx` entry + `App` wrapper → `src/app/page.tsx`. `App`
  holds only the title effect, so `page.tsx` stays a server component;
  no shared state crosses component boundaries.
- Hash anchors (`#home`) stay plain anchors (no router involved), so no
  `next/link` conversion is needed; there is no react-router usage to
  convert.
- `'use client'` on exactly 4 files with state/effects (`Navbar` —
  menu state, `Hero` — slide index + interval, `Newsletter` — form
  state, `BackToTop` — scroll state/listener); `layout.tsx`,
  `page.tsx`, `CategoryCarousel`, `LatestPosts`, `PlacesGrid`,
  `PopularPosts`, `Footer`, `BrandIcon` stay server components (Footer
  imports the client `Newsletter`, which is allowed).
- Vite `src/index.css` → `src/app/globals.css` with the Tailwind v4
  `@source` lines (app root + `packages/ui/src`), the `@theme` tokens
  and the `@layer base` body rule ported unchanged; the
  `injectUiSource()` plugin is dropped (the `@source` lines replace it).
- `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
  `Navbar`, `Hero`, `PlacesGrid`).
- `App.test.tsx` → `page.test.tsx` (landmark composition + heading
  order + Component Dock credit) + `layout.test.tsx` (title asserted
  against `metadata`, description, fonts `<link>`, children in body);
  the nine component tests ported 1:1. `src/test/setup.ts` = the twin's
  (jest-dom only).
