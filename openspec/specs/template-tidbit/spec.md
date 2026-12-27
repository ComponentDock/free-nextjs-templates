# Template: Tidbit (Blog Template)

## Purpose

Tidbit is a single-page blog template in the free-nextjs-templates monorepo.
It is a Next.js App Router recreation of the ColorLib free "Miniblog" website
template design (see TEMPLATES.md), built under a different name with the
monorepo stack: Next.js App Router with static export + React 19 + Tailwind
CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Miniblog" — blog template
  (source: https://colorlib.com/wp/template/miniblog/).
- **Demo DOM analyzed:** https://preview.colorlib.com/theme/miniblog/
  (HTTP 200, title "Mini Blog"). Google Fonts loads **Muli** (300/400/700);
  Playfair Display is loaded by the demo but unreferenced (dropped).
- **Screenshot:** `miniblog-free-template.jpg` (preview image in
  TEMPLATES.md) — clean editorial blog; white header with "Mini Blog" logo
  left and bold nav links right; asymmetric 3-column hero of large photos
  with dark bottom gradient overlays; "Recent Posts" 3×3 grid of cards with
  rounded images, uppercase colored category pills, bold black headlines,
  grey byline meta and a blue "Read More" link; circular pagination (active
  page = solid blue circle); a second "retro" asymmetric photo grid on a
  light-grey band; a centered "Subscribe to our newsletter" form (square
  blue Subscribe button); dark charcoal footer (#333333) with About Us text,
  two link columns, social icons and a copyright line.
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/tidbit`
  — already implemented this design faithfully; ported section-for-section.
- **Visual design:** modern editorial blog aesthetic — white page
  background, ink `#000` headlines, blue `#2f89fc` interactive accent
  (links, active nav, active pagination), light-grey `#f8f9fa` section
  bands, square buttons (radius 0), rounded post images (4px), tiny
  uppercase category pills in Bootstrap colors, 40px circular pagination,
  dark `#333333` footer. The demo brands itself "Mini Blog"; recreation
  uses the NEW name **Tidbit**.

- **Structure (1:1, section order from the twin):**
  1. `header` (`relative z-[1999] bg-white`) — brand "Tidbit" → `#top`
     (hover accent), desktop `nav aria-label="Main"` with 6 bold links
     (Home marked `aria-current="page"` in accent) + search toggle button
     (`aria-expanded`, Open/Close search labels); the open search renders a
     full-width band with `role="search"` form (sr-only label, placeholder
     "Search...", square accent submit that does not navigate); mobile
     hamburger (`aria-expanded`, Open/Close menu labels, Menu ↔ X) opens a
     `role="dialog"` off-canvas panel with dark backdrop and a
     `nav aria-label="Mobile"` listing the same links (closes on link
     click, close button, or backdrop click).
  2. **Hero** `section aria-label="Featured posts"` `bg-soft` — asymmetric
     `md:grid-cols-3` grid: left column stacks 2 cards, middle column one
     tall card (`min-h-[464px]`), right column stacks 2 cards. Every card:
     600×400 (tall: 600×900) picsum image, dark bottom gradient overlay,
     white h2 headline + white/50 date; the middle card adds colored
     category pills (Travel danger, Food primary) above the headline.
  3. **RecentPosts** `section aria-labelledby="recent-heading"` — h2
     "Recent Posts" + 3×3 grid of 9 cards (`sm:grid-cols-2 lg:grid-cols-3`):
     rounded 600×400 image, category pill, black h2 headline, avatar +
     "By Carrol Atkinson — July 19, 2019" meta (13px `#b3b3b3`), lorem
     excerpt, blue bold "Read More" link — then **Pagination**
     (`nav aria-label="Pagination"`): 40px circles 1–4, `…`, 15; page 1
     `aria-current="page"` solid accent circle, others light-grey bordered
     circles.
  4. **RetroSection** `section aria-label="Retro layout"` `bg-soft` —
     `md:grid-cols-12`: right (`md:order-2 md:col-span-5`) one tall Travel
     card; left (`md:order-1 md:col-span-7`) a Nature card (smaller text)
     + a 2-column row of Sports and Lifestyle cards; all share headline
     "The 20 Biggest Fintech Companies In America 2019" and date
     "February 12, 2019".
  5. **Subscribe** `section aria-labelledby="subscribe-heading"` — centered
     h2 "Subscribe to our newsletter", description, `noValidate` form:
     sr-only labelled email input + square accent "Subscribe" button →
     invalid input shows `role="alert"` error and keeps `aria-invalid`;
     valid input shows `role="status"` success and clears the field; a
     later valid submit recovers from the error state.
  6. **Footer** `footer` (`bg-footer` #333333) — About Us column (h3 +
     lorem), two link columns (About Us / Advertise / Careers / Subscribes
     and Travel / Lifestyle / Sports / Nature, `#999999` → white hover),
     "Connect With Us" + 5 social circle links (inline-SVG brand icons),
     copyright line "Copyright © <year> All rights reserved | This
     template is made with ♥ by Tidbit" (build-time year) and the
     Component Dock credit line linking `https://www.componentdock.com/`.

- **Design tokens extracted from the twin's `src/index.css` `@theme`:**
  - Accent blue **`#2f89fc`** (links, active nav, active pagination circle,
    primary pill, Subscribe button); accent hover **`#046df4`** (primary
    scale 700).
  - Ink **`#000000`** · body **`#808080`** (weight 300, lh 1.7) ·
    post-meta **`#b3b3b3`** · light bands **`#f8f9fa`** · footer
    **`#333333`**.
  - Full primary scale 50–900 so shared `Button`/`ButtonLink`
    (`bg-primary-600`) render the accent blue.
  - Category pills: `px-2.5 py-0.5`, radius 4px, `.2em` tracking, `.6rem`,
    700, white text, Bootstrap colors (primary `#2f89fc`, danger
    `#dc3545`, success `#28a745`, warning `#ffc107`, secondary `#6c757d`).
  - Square buttons (radius 0), rounded images (4px), 40px circular
    pagination with solid accent active circle.
  - Hero/retro cards: image + `bg-gradient-to-t from-black/80 via-black/30
    to-transparent` overlay + white headline (18px) + white/50 date.
  - Font: **Muli** 300/400/700 via Google Fonts `<link>`; `--font-sans`.

- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/tidbit-<n>/<w>/<h>`); icons → lucide-react (search,
  menu, x/close, heart; brand socials as inline SVG); Muli via Google
  Fonts `<link>` in the root layout; no assets copied; hero/retro cards
  render as `img` with `object-cover` + gradient overlay. No carousel on
  this template; all `href="#top"` anchors stay plain `<a>` (no router).

Tidbit lives in `apps/tidbit` and uses shared components from `packages/ui`
(Button, cn).

## Requirements

### Requirement: Header navigation

The system SHALL render a white header with the site name, a navigation
menu with section links, a search toggle, and a mobile off-canvas menu.

#### Scenario: Header content

- **GIVEN** the Tidbit page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the site name "Tidbit" on the left
- **AND** nav links Home, Politics, Tech, Entertainment, Travel, and Sports
  SHALL be visible on the right
- **AND** the Home link SHALL be marked as the active section with
  `aria-current="page"` in the accent color

#### Scenario: Search toggle

- **GIVEN** the header is rendered
- **WHEN** the user presses the search toggle
- **THEN** a search form SHALL appear with a labelled text input and a
  submit button
- **AND** submitting the form SHALL NOT navigate away from the page

#### Scenario: Mobile menu

- **GIVEN** the header is rendered on a narrow viewport
- **WHEN** the user presses the hamburger toggle
- **THEN** an off-canvas dialog menu SHALL open with the same section links
- **AND** pressing the close button, the dark backdrop, or a section link
  SHALL close it
- **AND** the toggle's `aria-expanded` SHALL reflect the open state

### Requirement: Hero featured grid

The system SHALL render an asymmetric 3-column hero grid of featured-post
cards, each with an image, a dark bottom gradient, a white headline, and a
date; the middle card SHALL include category tags.

#### Scenario: Hero cards

- **GIVEN** the hero section is displayed
- **WHEN** the page loads
- **THEN** three columns SHALL be shown: two cards stacked in the left
  column, one tall card in the middle column, and two cards stacked in the
  right column
- **AND** every card SHALL show a white headline and a date over the image
  with a dark bottom gradient
- **AND** the middle card SHALL show category tags (Travel, Food) as
  colored pills above the headline

### Requirement: Recent Posts grid

The system SHALL render a "Recent Posts" heading followed by a 3×3 grid of
post cards, each with a rounded image, a category pill, a headline, post
metadata, an excerpt, and a "Read More" link.

#### Scenario: Recent Posts content

- **GIVEN** the Recent Posts section is displayed
- **WHEN** the page loads
- **THEN** a heading "Recent Posts" SHALL be shown
- **AND** nine post cards SHALL appear in a 3-column grid
- **AND** each card SHALL show a rounded image, a category pill, a black
  headline, metadata ("By <author> — <date>"), an excerpt, and a
  "Read More" link

### Requirement: Pagination

The system SHALL render circular pagination with the current page
highlighted in the accent color.

#### Scenario: Pagination content

- **GIVEN** the page is rendered
- **WHEN** the pagination control is displayed
- **THEN** circular page links (1, 2, 3, 4, …, 15) SHALL be shown
- **AND** the current page SHALL be a solid accent-colored circle with
  white text and `aria-current="page"`

### Requirement: Retro layout section

The system SHALL render a light-background asymmetric "retro" section with
featured-post cards (image, category tag, headline, date).

#### Scenario: Retro cards

- **GIVEN** the retro layout section is displayed
- **WHEN** the page loads
- **THEN** a tall card with a Travel category tag SHALL appear on the right
- **AND** a Nature card SHALL appear on the left with a smaller text style
- **AND** two more cards (Sports, Lifestyle) SHALL appear in a two-column
  row below
- **AND** each card SHALL show the shared headline and date

### Requirement: Newsletter subscribe

The system SHALL render a centered subscribe section with a heading, a
description, an email input, and a square subscribe button.

#### Scenario: Subscribe form

- **GIVEN** the subscribe section is displayed
- **WHEN** the user enters a valid email and presses the Subscribe button
- **THEN** a success message SHALL be shown (`role="status"`) and the
  input SHALL be cleared

#### Scenario: Invalid email

- **GIVEN** the subscribe form is displayed
- **WHEN** the user submits without a valid email
- **THEN** a validation error SHALL be shown (`role="alert"`), the input
  SHALL be marked `aria-invalid`, and no success message SHALL appear

#### Scenario: Error recovery

- **GIVEN** the subscribe form has shown a validation error
- **WHEN** the user replaces the value with a valid email and submits
- **THEN** the error SHALL disappear and the success message SHALL appear

### Requirement: Footer

The system SHALL render a dark footer with an About Us column, two link
columns, social icons, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show an "About Us" heading with descriptive text
- **AND** a two-column link list (About Us / Advertise / Careers /
  Subscribes and Travel / Lifestyle / Sports / Nature)
- **AND** a "Connect With Us" heading with 5 social icons
- **AND** a copyright line "Copyright © <year> All rights reserved | This
  template is made with ♥ by Tidbit"

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main
and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Tidbit app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header in the banner landmark, the
  hero, Recent Posts (with pagination), retro layout, and subscribe
  sections in the main landmark, and the footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Tidbit — Blog Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/tidbit/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/tidbit/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Tidbit — Blog Template", description from
   the twin's `index.html` with "React" → "Next.js"); asserted by
   `layout.test.tsx` instead of `App.test.tsx`'s `document.title`.
2. `index.html` Google Fonts `<link>` (Muli 300/400/700) → root layout
   `<head>`; `layout.test.tsx` asserts the stylesheet link.
3. Vite `src/index.css` → `src/app/globals.css` with `@import 'tailwindcss'`
   - `@source` for the app root and `packages/ui/src`, the twin's
     `@custom-variant dark`, `@theme` tokens 1:1 (accent `#2f89fc`, ink
     `#000000`, body `#808080`, meta `#b3b3b3`, soft `#f8f9fa`, footer
     `#333333`, the primary scale, Muli `--font-sans`) and the `@layer
     base` body rule (weight 300, lh 1.7).
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → `header` (Navbar) → `main` (Hero,
   RecentPosts, RetroSection, Subscribe) → `Footer`. All `href="#top"`
   anchors stay plain `<a>` (no router).
5. `'use client'` on exactly 2 files — `Navbar` (menu + search state) and
   `Subscribe` (form state); `page`, `layout`, `Hero`, `RecentPosts`,
   `RetroSection`, `Pagination`, `Footer`, `CategoryPill`, `BrandIcon`
   stay server components (footer year at build time).
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button` in
   `Subscribe`, `cn` in `Navbar`/`Hero`/`RetroSection`/`CategoryPill`).
7. Tests: `App.test.tsx` splits into `layout.test.tsx` (metadata + Muli
   stylesheet) and `page.test.tsx` (composition/region-order assertions
   plus a white-shell check); the 7 component test files port 1:1.
8. Build gate: `npm run build` runs `next build` with static export
   (`output: 'export'`), verified by `scripts/verify-app.sh tidbit`.
9. Package name `@free-react-templates/tidbit` →
   `@free-nextjs-templates/tidbit`; no react-router anywhere.
10. Static export constraints: no server-only APIs, no dynamic routes;
    images are plain `<img>` with `images.unoptimized: true`.

## Verification checklist

- [ ] `npx openspec validate --specs` passes for this spec
- [ ] App typechecks (`npx tsc --noEmit`)
- [ ] Lint clean (`npx eslint .` → 0 errors)
- [ ] Tests at 100% coverage (lines/functions/branches/statements) for the app
- [ ] Build succeeds (`npm run build -w @free-nextjs-templates/tidbit`,
      static export produces `out/index.html`)
- [ ] Section order matches the React twin 1:1 (Navbar → Hero →
      RecentPosts → Pagination → RetroSection → Subscribe → Footer)
- [ ] Design tokens from the twin used in `@theme` (accent blue #2f89fc,
      hover #046df4, ink #000, body #808080, meta #b3b3b3, soft #f8f9fa,
      footer #333333, Muli font)
- [ ] Square buttons (radius 0), rounded post images (4px), category pills,
      40px circular pagination with active accent circle
- [ ] Hero/retro cards: image + dark bottom gradient + white headline +
      date; off-canvas mobile menu with dark backdrop
- [ ] Placeholder images are seeded picsum (no copied assets); icons from
      lucide-react / inline SVG for brands
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] ALL THREE TEMPLATES.md Miniblog lines (277, 458, 1173) marked `[x]`
      after bookkeeping
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
