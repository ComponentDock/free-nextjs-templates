# Template: Zine (Blog Template)

## Purpose

Zine is a single-page creative blog template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Katt"
website template design (see TEMPLATES.md), built under a different name with
the monorepo stack: Next.js App Router (static export)

- React 19 + Tailwind CSS 4 + TypeScript.

Zine recreates the ColorLib "Katt" free creative blog template — a dark
charcoal one-page blog with a pale-yellow (`#f5de87`) accent: a fixed header
with a boxed "Z" logo, a dark-mode toggle and a hamburger that opens a
full-screen menu, a full-screen photo hero slider with an overlaid DESIGN
category tag and headline, a stack of alternating editorial post rows
(text-only white cards with a zigzag rule, and image-left / image-right split
rows), a full-width block "Load more articles" button, and a light footer with
the Component Dock credit, the Zine wordmark and four social icons.

## Design reference (replication findings)

- **Original:** ColorLib "Katt" — creative blog template (source:
  https://colorlib.com/wp/template/katt/). TEMPLATES.md has THREE copies of
  this item (Blog line 271, Creative line 1553, Portfolio line 2609 — mark
  EVERY copy `[x]` when done). Source page re-checked HTTP 200 this iteration
  (`curl -4`).
- **Preview URL:** `https://preview.colorlib.com/theme/katt/` (re-checked
  HTTP 200 this iteration, `curl -4`). Full rendered DOM analyzed in the
  React pipeline; cross-checked against the TEMPLATES.md screenshot
  (`katt-free-creative-blog-website-template.jpg`). The demo brands itself
  "Katt"; our recreation uses the NEW name **Zine** (a zine is a small,
  self-published creative magazine — the design is a dark editorial zine).
- **Section order (1:1):** Fixed header (transparent over the hero): left a
  44px pale-yellow square "Z" + uppercase letter-spaced "ZINE" wordmark
  (link to `#top`); right a dark-mode toggle (Sun/Moon lucide icon,
  `aria-pressed`) and a hamburger of three 5px bars that morph into an X when
  open. The menu is a fixed `bg-overlay/95` full-screen panel with three
  centered 4xl links (Home, About, Contact), Home marked `aria-current="page"`,
  closing on link click. → Hero (`h-[70vh] min-h-[480px]`, charcoal): 3
  cross-fading 1600×900 photos (inactive slides `aria-hidden`, `opacity-0`),
  bottom-left overlay block with an 11px letterspaced "DESIGN" tag and a
  bold white h2 headline, labelled round prev/next buttons (hover pale
  yellow), 3 bottom-left dot buttons with `aria-current` on the active dot —
  manual navigation only, no autoplay. → Blog list (`max-w-[1170px]`,
  `space-y-12`): 6 posts in the twin's order — post 1 text-only white card
  (pale-yellow zigzag SVG bottom-left, category tag, serif h3), post 2
  image-left split (770×500 photo 2/3 + tag + h3), post 3 image-right split,
  post 4 image-left split, post 5 text-only card, post 6 image-right split.
  → Load more: full-width square-cornered `bg-overlay` (`hover:bg-overlay-hover`)
  `ButtonLink` to `#top`, cream 20px label "Load more articles". → Footer
  (light, `mt-40`): left the "Component Dock" credit link to
  `https://www.componentdock.com/`, center the uppercase ZINE wordmark, right
  4 inline-SVG social icons (Twitter, Linkedin, Dribbble, Instagram); below, a
  centered copyright "Zine © <year>. All rights reserved | This template is
  made with ♥ by Component Dock".
- **Design tokens extracted from the React pipeline's measured stylesheet,
  carried over 1:1:** pale yellow **`#f5de87`** (brand + full primary scale
  so shared `Button`/`ButtonLink` render brand yellow), charcoal `#2f2f2b`
  (page bg), overlay `#3a3a37` (menu, load-more; hover `#464642`), cream
  `#faf8f3` (load-more text, logo text), footer gray `#50504c`, heart
  `#e76f7d`, body text `#aaa6a0`, link ink `#121212`. Type — **Montserrat**
  (main sans/display) + **PT Serif** (text-only post titles), via Google
  Fonts `<link>` (Montserrat 400/500/600/700 + PT Serif 400/700 + 400 italic).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/zine-<n>/<w>/<h>`); icons → lucide-react (Moon, Sun,
  ChevronLeft, ChevronRight, Heart); social brand icons as inline SVG
  (simple-icons paths, 24×24 viewBox) — icon libraries no longer ship brand
  marks; no assets copied. Copy taken from the React twin (it already
  paraphrased the demo).

Zine lives in `apps/zine` and uses shared components from `packages/ui`
(ButtonLink, cn).

## Next.js port deltas (vs the React twin `apps/zine`)

1. Vite `document.title` `useEffect` in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Zine — Blog Template").
2. `index.html` description meta ("…built with React, …") → `metadata`
   description with "React" → "Next.js"; `index.html` Google Fonts `<link>`
   (Montserrat 400–700 + PT Serif 400/700 + 400 italic) → `<head>` links in
   the root layout.
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'`,
   `@source` for the app root and `packages/ui`, `@custom-variant dark`, the
   `@theme` tokens ported 1:1 — brand/primary scale, charcoal, overlay,
   overlay-hover, cream, footer, heart + the Montserrat/PT Serif font vars —
   and the `@layer base` body rule).
4. `App.tsx` JSX → `src/app/page.tsx` (server component) composing
   `Navbar` → `main` (`HeroSlider` + `pt-28` wrapper with `BlogList` and the
   `mt-16` `LoadMore`) → `Footer`, byte-identical tree (the twin has no skip
   link and no h1 — hero h2 + post h3s are the only headings, matching the
   reference).
5. react-router / hash routing: none in the twin — `#top` anchors stay plain
   `<a>` elements (static-export safe).
6. `'use client'` on exactly 2 files: `Navbar` (dark + menu state, the
   `<html>.dark` effect), `HeroSlider` (slide index). `page`, `layout`,
   `BlogList`, `LoadMore`, `Footer`, `SocialLinks` stay server components
   (footer year computed at build time).
7. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `Navbar`/`HeroSlider`/`BlogList`/`SocialLinks`, `ButtonLink` in
   `LoadMore`).
8. Vitest: `environment: 'jsdom'`, `oxc.jsx.runtime: 'automatic'` (the app
   tsconfig sets `jsx: "preserve"` for Next.js), setup file = the twin's
   (jest-dom + in-memory Storage polyfill).
9. Coverage excludes are framework-generated only (`**/*.d.ts`, `**/*.css`,
   config and test files) — documented in the root `vitest.config.ts`;
   every source file is covered by tests.
10. Build: `npm run build --workspace @free-nextjs-templates/zine` runs
    `next build` with `output: 'export'` → `apps/zine/out/index.html`;
    `images: { unoptimized: true }` (no image optimizer on static export).
11. The React twin's `App.test.tsx` `document.title` assertion →
    `src/app/layout.test.tsx` asserting `metadata.title` + the font
    stylesheet; `App.test.tsx`'s composition assertions → `page.test.tsx`.

## Requirements

### Requirement: Fixed header and menu

The system SHALL render a fixed header with the Zine brand link, a dark-mode
toggle, and a hamburger that opens a full-screen navigation menu.

#### Scenario: Brand and controls

- **GIVEN** the Zine page is rendered
- **WHEN** the header is displayed
- **THEN** the header SHALL show a brand link labelled "Zine" composed of a
  pale-yellow square with the letter "Z" and the uppercase letter-spaced
  "Zine" wordmark
- **AND** it SHALL show a dark-mode toggle button labelled "Toggle dark
  mode" with `aria-pressed="true"` initially (the design is dark by default)
  and a hamburger button labelled "Open menu" with `aria-expanded="false"`

#### Scenario: Full-screen menu

- **GIVEN** the Zine page is rendered
- **WHEN** the hamburger is activated
- **THEN** a full-screen `bg-overlay/95` navigation region labelled "Main
  menu" SHALL open showing the links Home, About and Contact as large
  centered headings-level links
- **AND** Home SHALL carry `aria-current="page"`, the toggle SHALL swap to
  "Close menu" with `aria-expanded="true"`, and following any link SHALL
  close the menu

#### Scenario: Dark-mode toggle

- **GIVEN** the Zine page is rendered
- **WHEN** the dark-mode toggle is activated
- **THEN** the `dark` class SHALL be removed from the document root and
  `aria-pressed` SHALL become `false`
- **AND** activating it again SHALL restore the `dark` class and
  `aria-pressed="true"`; the effect SHALL clean the class up on unmount

### Requirement: Hero slider

The system SHALL render a full-screen hero slider with three cross-fading
photo slides and an overlaid category tag and headline.

#### Scenario: Slide content

- **GIVEN** the Zine page is rendered
- **WHEN** the hero slider is displayed
- **THEN** it SHALL show three 1600×900 seeded photos, only the active one
  visible (inactive slides `aria-hidden` and transparent)
- **AND** the overlay block SHALL show the uppercase letterspaced tag
  "Design" and the h2 headline "We are design & digital studio based in New
  York. This is our showcase of crafted awesomeness."

#### Scenario: Manual navigation

- **GIVEN** the hero slider is displayed
- **WHEN** the "Next slide" control is activated
- **THEN** the slider SHALL advance to the following slide, wrapping from
  the last slide back to the first
- **AND** the "Previous slide" control SHALL wrap backwards from the first
  slide to the last
- **AND** three dot buttons ("Go to slide N") SHALL jump directly to a slide
  and mark the active dot with `aria-current="true"`
- **AND** the slider SHALL NOT auto-advance (the reference design is
  manual-only)

### Requirement: Blog post rows

The system SHALL render six editorial post rows in the twin's order, mixing
text-only white cards and image split rows.

#### Scenario: Row layouts

- **GIVEN** the Zine page is rendered
- **WHEN** the blog list (region labelled "Blog posts") is displayed
- **THEN** it SHALL show 6 rows: posts 1 and 5 as text-only white cards with
  a pale-yellow zigzag SVG in the bottom-left corner, an uppercase category
  tag and a PT Serif h3 title
- **AND** posts 2 and 4 SHALL be image-left splits (photo occupying 2/3 on
  the left) and posts 3 and 6 image-right splits, each with a 770×500 seeded
  photo whose alt text equals the post title, plus the category tag and an
  h3 title
- **AND** exactly 4 photos SHALL be rendered (one per image row)

#### Scenario: Post titles and categories

- **GIVEN** the blog list is displayed
- **WHEN** the rows are inspected
- **THEN** the titles and categories SHALL be the twin's six entries —
  "Gathered by gravity bits of moving fluff…" (Handmade, text), "What was
  most significant about the office chairs" (Interior), "The sky is the limit
  only for those who aren't afraid to fly" (Packaging), "To go places and do
  things that have never been done before…" (Handmade), "It suddenly struck
  me that that tiny pea…" (Handmade, text), "I believe every human has a
  finite number of heartbeats" (Lifestyle)

### Requirement: Load-more button

The system SHALL render a full-width block load-more link below the list.

#### Scenario: Block button

- **GIVEN** the Zine page is rendered
- **WHEN** the load-more control is displayed
- **THEN** it SHALL be a link to `#top` labelled "Load more articles" with
  the overlay background (`bg-overlay`), cream text and a square full-width
  block presentation inside the `max-w-[1170px]` container

### Requirement: Footer

The system SHALL render a light footer with the Component Dock credit, the
Zine wordmark, social icons and the copyright line.

#### Scenario: Footer content

- **GIVEN** the Zine page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a "Component Dock" link to
  `https://www.componentdock.com/` on the left, the uppercase Zine wordmark
  centered, and 4 social icon links (Twitter, Linkedin, Dribbble, Instagram)
  as inline 24×24 SVGs on the right
- **AND** the copyright line SHALL read "Zine © <current year>. All rights
  reserved | This template is made with ♥ by Component Dock" with a
  pale-pink filled heart icon

### Requirement: Page composition and metadata

The system SHALL export a statically-renderable page composing the header,
hero, blog list, load-more and footer, and SHALL declare its title through
Next.js metadata.

#### Scenario: Landmarks and composition

- **GIVEN** the Zine page is rendered
- **WHEN** the DOM is inspected
- **THEN** it SHALL contain a `banner` header, a `main` landmark holding the
  hero region, the blog-list region, the load-more link and the `pt-28`
  wrapper, and a `contentinfo` footer
- **AND** the page root SHALL carry `min-h-screen bg-charcoal` with the
  Montserrat sans stack and the `#aaa6a0` body text color

#### Scenario: Metadata and static export

- **GIVEN** the app is built with `output: 'export'`
- **WHEN** `npm run build --workspace @free-nextjs-templates/zine` completes
- **THEN** `apps/zine/out/index.html` SHALL contain the title "Zine — Blog
  Template" and the Google Fonts stylesheet for Montserrat and PT Serif
- **AND** the export SHALL contain no server-only APIs or dynamic routes

### Requirement: Verification checklist

The template SHALL pass the per-app verification gate before shipping.

#### Scenario: Gate passes

- **GIVEN** the `apps/zine` workspace is implemented
- **WHEN** `scripts/verify-app.sh zine` runs
- **THEN** typecheck, eslint, vitest with 100% line/function/branch/
  statement coverage, and the production static-export build SHALL all pass
- **AND** the app SHALL import ButtonLink/cn from
  `@free-nextjs-templates/ui` (knip-style guard: no duplicate local copies)
- **AND** at bookkeeping, TEMPLATES.md SHALL mark ALL THREE Katt rows (Blog
  line 271, Creative line 1553, Portfolio line 2609) `[x]` and `README.md`
  status counts SHALL be regenerated (227 / 2928, 542 checked lines)

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/zine/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/zine/` is inspected (excluding
  `node_modules`, `.next`, `out`)
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the page footer SHALL link to `https://www.componentdock.com/`
  branded "Component Dock"

## Verification checklist

- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Header — boxed "Z" + ZINE wordmark brand link, dark-mode toggle (`aria-pressed`, starts dark, toggles `<html>.dark`, cleanup on unmount), hamburger (`aria-expanded`, Open/Close labels) opening a full-screen `bg-overlay/95` Main menu with Home/About/Contact, Home `aria-current="page"`, closes on link
- [x] Hero — 3 cross-fading 1600×900 seeded slides (inactive `aria-hidden`), "Design" tag + headline overlay, labelled wrap-around prev/next, 3 dots with `aria-current` on the active dot, no autoplay
- [x] Blog list — 6 rows in twin order: 2 text-only white cards with zigzag SVG + serif h3, 4 image splits (2 left / 2 right) with 770×500 photos whose alt equals the title; exactly 4 photos
- [x] Load more — full-width square `bg-overlay` ButtonLink to `#top`, cream "Load more articles"
- [x] Footer — Component Dock link, centered ZINE wordmark, 4 inline-SVG socials (Twitter, Linkedin, Dribbble, Instagram), "Zine © <year>. All rights reserved | This template is made with ♥ by Component Dock" with filled heart
- [x] Page composition — banner + main (hero region, blog region, pt-28 wrapper, load-more) + contentinfo; root `min-h-screen bg-charcoal` with `#aaa6a0` body text
- [x] Metadata and static export — title "Zine — Blog Template" in `out/index.html`, Montserrat + PT Serif stylesheet present, no server-only APIs
- [x] Verification gate — `scripts/verify-app.sh zine` green: tsc 0 errors, eslint 0 errors, vitest 100% coverage, `next build` static export
- [x] `@free-nextjs-templates/ui` used for ButtonLink/cn; `'use client'` on exactly `Navbar`, `HeroSlider`
- [x] Bookkeeping — all three Katt rows `[x]`, README status regenerated (227 / 2928, 542 checked lines), PIPELINE.md at iteration 221
