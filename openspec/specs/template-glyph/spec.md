# Template: Glyph (Blog Template)

## Purpose

Glyph is a single-page blog website template in the free-nextjs-templates
monorepo. It is a Next.js App Router recreation of the ColorLib free "Opium"
website template design (see TEMPLATES.md), built under a different name with
the monorepo stack: Next.js App Router with static export + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Opium" — blog template
  (source: https://colorlib.com/wp/template/opium/).
  TEMPLATES.md has THREE copies of this item (Blog line 281, Fashion line
  1805 and Personal line 2497 — mark EVERY copy `[x]` when done).
- **Live preview analyzed (React twin's findings):**
  https://preview.colorlib.com/theme/opium/ (HTTP 200, 30 KB rendered HTML,
  title "Opium Blog"). Stylesheet: `css/style.css` (56 KB, extracted) +
  bootstrap/linericon/font-awesome/owl-carousel/lightbox/nice-select/animate/
  jquery-ui imports. Google Fonts
  `@import url("https://fonts.googleapis.com/css?family=Inconsolata:400,700")`
  at the top of style.css.
- **Screenshot:** `opium-free-template.jpg` (1200×946): clean minimal blog on
  white; thin top bar with social icons right; centered uppercase nav;
  logo "Opium" bold serif; hero = large lifestyle photo with a white content
  card overlaid on the right (black pill "Gadgets" tag, date, comment count,
  bold title, excerpt, outlined "Read More" button); blog grid below with
  image cards + white overlapping text panels; light-grey widget boxes with
  thin borders; neutral palette — the only strong color is the purple-blue
  `#6f6fff` accent (nav hover, widget title bars, button hover).
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/glyph`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the live DOM):** Header (logo + social icons;
  nav: Home / Category / Archive / Pages [Single Blog, Elements] / Contact)
  → Hero banner (full-width photo bg, right-side text slider: 3 slides, each
  a white card with `cat_btn` "Gadgets" pill, date "March 14, 2018" + comment
  count "05", h4 title, excerpt, "Read More") → Blog grid (`blog_area
p_120`: 9 posts in 3 columns × 3 rows; each card = image on top + white
  text panel overlapping the image by -100px with a soft shadow, containing
  category pill, date + comments, 24px black title, excerpt, "Read More") →
  Pagination (01 02 03 04 09, active page black) → Right sidebar (search
  widget, author widget "Charlie Barber / Senior blog writer", "Popular
  Posts" (4 thumb rows), "Newsletter" widget (email input + black Subscribe
  button), "Post Categories" list with counts: Technology 37, Lifestyle 24,
  Fashion 59, Art 29, Food 15, Architecture 09, Adventure 44) → Footer
  (dark `#222222`; 4 columns: About Us, Newsletter "Stay updated with our
  latest trends", Instagram Feed 3×2 grid, Follow Us "Let us be social";
  copyright bar: "Copyright © All rights reserved | This template is made
  with ♥ by Component Dock", heart + link in accent).
- **Design tokens extracted from `style.css` (via the twin):**
  - Font: **"Inconsolata", monospace** (Google Fonts, weights 400 + 700) —
    used for body (16px/26px), headings, nav, buttons, EVERYTHING.
  - Primary accent **purple-blue `#6f6fff`** (~36 refs): nav link
    hover/active, `widget_title` bar (30×4px), `blog_btn:hover` bg + border,
    post h4 hover, date hover, popular-post title hover, category list
    hover, pagination hover, footer link hover, footer subscribe bg,
    footer-text link + heart, social icon hover.
  - Page bg **white `#ffffff`**; light fill **`#f9f9ff`** (banner bg-color,
    `cat_btn` bg, `blog_btn` bg, sidebar widget card bg).
  - Borders **`#e9e9e9`** (1px): nav bottom border, `blog_btn` border,
    widget card border, search input border; category list separator =
    2px dotted `#eeeeee`.
  - Text: body `#777777`; headings `#000`; nav 13px uppercase `#000`;
    meta 12px `#777777`; footer text `#777777`; footer input `#191919`.
  - Buttons: `blog_btn` = 1px `#e9e9e9` border, bg `#f9f9ff`, padding 0
    28px, **border-radius 5px**, line-height 38px, hover → bg `#6f6fff`,
    white text; sidebar newsletter button bg **`#000`**, white 14px;
    footer subscribe = bg `#6f6fff`, white, radius 0.
  - Card overlap: blog text panel = bg white, **margin-top -100px**, shadow
    `0px 10px 20px 0px rgba(153,153,153,0.1)`, padding 40px; post h4 =
    24px/30px Inconsolata `#000`, hover `#6f6fff`.
  - Hero slider: card = white, padding 115px 65px 65px (twin: `p-8`/`md:p-12`);
    banner bg image over `#f9f9ff`, `background-size: contain`.
  - Sidebar widget card: 1px `#e9e9e9` border, 30px padding, `#f9f9ff` bg;
    widget title 21px bold `#000`, padding-left 50px, 30×4px `#6f6fff` bar
    before; newsletter input 40px/14px, radius 5px.
  - Pagination: page links radius **0**; active page bg `#000`, white text.
  - Footer: bg `#222222`; footer title 21px bold white; newsletter input
    40px, bg + border `#191919`, 14px; copyright bar over a `#191919`
    top border; instafeed 3×2 grid of square thumbs.
  - Section padding rhythm: `p_120` = 120px top/bottom (blog area, footer);
    header is absolutely positioned (transparent over hero), content offset
    via hero `pt-36 lg:pt-40`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/glyph-<n>/<w>/<h>`); icons → lucide-react (Search,
  Calendar, MessageSquare, Menu, ChevronLeft, ChevronRight, ChevronDown,
  ArrowRight, Heart) + inline SVG BrandIcon for socials (lucide removed
  brand icons); no assets copied. The hero slider auto-advances (4s) with
  prev/next controls; newsletter forms validate email and show a success
  state; nav has a "Pages" submenu (dropdown on desktop, expandable on
  mobile).

Glyph lives in `apps/glyph` and uses shared components from `packages/ui`
(Button, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a transparent header with the site name, social
icons, and anchor links to the page's sections.

#### Scenario: Header content

- **GIVEN** the Glyph page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the site name "Glyph" (replacing the
  original's "Opium" logo)
- **AND** it SHALL show social media icons on the right
- **AND** it SHALL show the nav links Home, Category, Archive, Contact
  plus a "Pages" submenu toggle with Single Blog and Elements

#### Scenario: Nav hover state

- **GIVEN** the header is rendered
- **WHEN** the user hovers a nav link or the link is the active section
- **THEN** the link SHALL turn the accent color `#6f6fff`
- **AND** the Home link SHALL carry `aria-current="page"`

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** the menu SHALL be a labelled dialog listing every nav link
- **AND** the "Pages" item SHALL expand its submenu items
- **AND** the user SHALL be able to close the menu (close button, overlay,
  or picking any link)

### Requirement: Hero banner slider

The system SHALL render a hero banner with a background image and an
auto-advancing text slider of featured posts on the right side.

#### Scenario: Hero slide content

- **GIVEN** the page is rendered
- **WHEN** the hero slider displays a slide
- **THEN** the slide SHALL show a category pill ("Gadgets")
- **AND** it SHALL show the date "March 14, 2018" and a comment count ("05")
- **AND** it SHALL show a bold post title and a short excerpt
- **AND** it SHALL show a "Read More" button

#### Scenario: Slider navigation

- **GIVEN** any hero slide is displayed
- **WHEN** the user presses the next or previous control
- **THEN** the slider SHALL show the corresponding slide, wrapping around
  at both ends
- **AND** it SHALL auto-advance every 4000ms, cycling back to the first
  slide after the last

### Requirement: Blog post grid

The system SHALL render a grid of nine blog posts, three per row on
desktop, each with an image and an overlapping white text panel.

#### Scenario: Post card content

- **GIVEN** the page is rendered
- **WHEN** the blog grid is displayed
- **THEN** it SHALL show nine post cards in three columns
- **AND** each card SHALL show a category pill, the date "March 14, 2018"
  and a comment count
- **AND** each card SHALL show a 24px black title that turns accent on
  hover
- **AND** each card SHALL show an excerpt and a "Read More" button

#### Scenario: Card layout

- **GIVEN** a post card is displayed
- **WHEN** the card is rendered
- **THEN** the text panel SHALL overlap the top of the image (pulled up
  100px over the image with a soft shadow)

### Requirement: Pagination

The system SHALL render pagination below the blog grid.

#### Scenario: Pagination content

- **GIVEN** the blog grid is displayed
- **WHEN** the pagination is rendered
- **THEN** it SHALL show page numbers 01 through 04 and 09
- **AND** the active page SHALL have a black background with white text
  and `aria-current="page"`

### Requirement: Sidebar widgets

The system SHALL render a right sidebar with search, author, popular posts,
newsletter, and post categories widgets.

#### Scenario: Search widget

- **GIVEN** the sidebar is displayed
- **WHEN** the search widget is rendered
- **THEN** it SHALL show a search input with placeholder text and a
  labelled submit button whose submit does not navigate

#### Scenario: Author widget

- **GIVEN** the sidebar is displayed
- **WHEN** the author widget is rendered
- **THEN** it SHALL show an avatar, the name "Charlie Barber", the role
  "Senior blog writer", a short bio, and social icons

#### Scenario: Popular posts widget

- **GIVEN** the sidebar is displayed
- **WHEN** the popular posts widget is rendered
- **THEN** it SHALL show the title "Popular Posts"
- **AND** it SHALL show four posts, each with a thumbnail, a 14px title,
  and a relative time (e.g. "02 Hours ago")

#### Scenario: Newsletter widget

- **GIVEN** the sidebar is displayed
- **WHEN** the newsletter widget is rendered
- **THEN** it SHALL show the title "Newsletter" with an email input and a
  black Subscribe button
- **AND** submitting a valid email SHALL show a success state
- **AND** submitting an invalid email SHALL show a validation error

#### Scenario: Post categories widget

- **GIVEN** the sidebar is displayed
- **WHEN** the categories widget is rendered
- **THEN** it SHALL show the title "Post Categories"
- **AND** it SHALL list Technology 37, Lifestyle 24, Fashion 59, Art 29,
  Food 15, Architecture 09, and Adventure 44
- **AND** hovering a category SHALL turn it the accent color

### Requirement: Footer

The system SHALL render a dark footer with four columns and a copyright
bar.

#### Scenario: Footer columns

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show an About Us column with a short description
- **AND** it SHALL show a Newsletter column titled "Stay updated with our
  latest trends" with an email input and accent Subscribe button
- **AND** it SHALL show an Instagram Feed column with a 3×2 grid of square
  thumbnails
- **AND** it SHALL show a Follow Us column ("Let us be social") with
  social icons

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the copyright bar is rendered
- **THEN** it SHALL show a copyright line with a heart icon and a
  Component Dock credit link in the accent color

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/glyph/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/glyph/` (excluding `node_modules`,
  `.next`, `out`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Glyph — Blog Template", description from
   the twin's `index.html` with "React" → "Next.js"); asserted by
   `layout.test.tsx` instead of `App.test.tsx`'s `document.title`.
2. `index.html` Google Fonts `<link>` (Inconsolata 400/700) → root layout
   `<head>`; `layout.test.tsx` asserts the stylesheet link.
3. Vite `src/index.css` → `src/app/globals.css` with `@import 'tailwindcss'`
   - `@source` for the app root and `packages/ui/src`, the twin's
     `@custom-variant dark`, `@theme` tokens 1:1 (accent `#6f6fff`, ink
     `#000000`, body/meta `#777777`, soft `#f9f9ff`, line `#e9e9e9`,
     footer `#222222`, foot-input `#191919`, the full primary scale,
     Inconsolata `--font-sans`) and the `@layer base` body rule
     (white bg, `#777777`, lh 1.7).
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → `Navbar` → `main` (Hero + the
   `lg:grid-cols-12` row [BlogGrid + Pagination | Sidebar]) → `Footer`.
   All `href="#top"` anchors stay plain `<a>` (no router).
5. `'use client'` on exactly 4 files — `Navbar` (menu/submenu state),
   `Hero` (slide index + 4000ms interval), `Sidebar` (search form
   `onSubmit`) and `NewsletterForm` (form state); `page`, `layout`,
   `BlogGrid`, `Pagination`, `Footer`, `BrandIcon`, `CategoryPill` stay
   server components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button` in
   `NewsletterForm`, `cn` in `Navbar`/`BrandIcon`/`CategoryPill`/
   `Pagination`).
7. Tests: `App.test.tsx` splits into `layout.test.tsx` (metadata +
   Inconsolata stylesheet + lang) and `page.test.tsx` (composition/
   landmark/order assertions plus a shell-class check); the 9 component
   test files port 1:1.
8. Build gate: `npm run build` runs `next build` with static export
   (`output: 'export'`), verified by `scripts/verify-app.sh glyph`.
9. Package name `@free-react-templates/glyph` →
   `@free-nextjs-templates/glyph`; no react-router anywhere; no
   `injectUiSource` plugin (the `@source` lines replace it).
10. Static export constraints: no server-only APIs, no dynamic routes;
    images are plain `<img>` with `images.unoptimized: true`.

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx tsc --noEmit`)
- [x] Lint clean (`npx eslint .` → 0 errors)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for the app
- [x] Build succeeds (`npm run build -w @free-nextjs-templates/glyph`,
      static export produces `out/index.html`)
- [x] Section order matches the React twin 1:1 (Navbar → Hero →
      BlogGrid + Pagination | Sidebar → Footer)
- [x] Design tokens from the twin used in `@theme` (accent #6f6fff, ink
      #000000, body/meta #777777, soft #f9f9ff, line #e9e9e9, footer
      #222222, foot-input #191919, primary scale, Inconsolata)
- [x] Hero: 3 slides, auto-advance 4000ms, prev/next wrapping, white card
      over the photo bg with pill/meta/title/excerpt/Read More
- [x] Blog grid: 9 cards in 3 columns, `-mt-25` overlapping white panel
      with soft shadow, pill/date/comments/title/excerpt/Read More
- [x] Pagination: 01–04 + 09, active page black with `aria-current`
- [x] Sidebar: search (preventDefault submit), author, 4 popular posts,
      newsletter (valid → `role="status"` + cleared input, invalid →
      `role="alert"` + `aria-invalid`, recovery), 7 categories with counts
- [x] Footer: dark `#222222`, About / Newsletter / Instagram Feed (3×2) /
      Follow Us columns, copyright + heart + Component Dock accent link
- [x] `'use client'` on exactly 4 files (Navbar, Hero, Sidebar,
      NewsletterForm); `page`/`layout` are server components
- [x] No ColorLib/source-slug strings anywhere under `apps/glyph/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [x] TEMPLATES.md: ALL THREE Opium rows (Blog line 281, Fashion line
      1805, Personal line 2497) marked `[x]`
