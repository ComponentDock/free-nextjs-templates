# Template: Saffron (Lifestyle Blog Template)

## Purpose

Saffron is a single-page lifestyle/fashion blog template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Juli" website template design (see TEMPLATES.md), built under
a different name with the monorepo stack: Next.js App Router (static export)

- React 19 + Tailwind CSS 4 + TypeScript.

Saffron recreates the ColorLib "Juli" free Bootstrap lifestyle blog template —
a clean, white, feminine blog layout with an orange (`#ffad4d`) brand accent:
a three-row header (welcome top bar with search + social icons, centered
script-font logo with "PERSONAL BLOG" tagline, centered uppercase nav with a
HOME dropdown), a full-width hero slider with a dark translucent content card
(category chip + headline + date), a 2-column blog area (left: 7 post cards
in mixed layouts with share/likes/comments meta and READ MORE buttons;
right: sidebar with about-author card, search, dark newsletter subscribe box,
image categories, latest posts, advertisement, Instagram grid, tags), a
7-image "Follow me © instagram" strip, and a dark footer with copyright and
social icons.

## Design reference (replication findings)

- **Original:** ColorLib "Juli" — lifestyle / fashion blog template (source:
  https://colorlib.com/wp/template/juli/). TEMPLATES.md has TWO copies of
  this item (Blog line 270 and Personal line 2485 — mark EVERY copy `[x]`
  when done). Source page re-checked HTTP 200 this iteration (`curl -4`).
- **Preview URL:** the bare `https://preview.colorlib.com/theme/juli/` returns
  HTTP 200 on this host (`curl -4` re-checked this iteration); the full demo
  is `https://preview.colorlib.com/theme/juli/01-homepage.html` (title "TITLE"
  — demo placeholder). Full rendered DOM analyzed in the React pipeline:
  stylesheets `common-css/bootstrap.css`, `common-css/ionicons.css`,
  `common-css/layerslider.css`, `01-homepage/css/styles.css` (~11.5 KB) +
  `01-homepage/css/responsive.css`. Fonts: Roboto (300/400/500) + Maven Pro
  for paragraphs — both loaded via Google Fonts `<link>` in the root layout.
  Cross-checked against the TEMPLATES.md screenshot
  (`juli-free-lifestyle-blog-website-template.jpg`, 1200×908). The demo
  brands itself "Juli"; our recreation uses the NEW name **Saffron** (the
  brand orange is the color of saffron).
- **Section order (1:1):** Header (white, box-shadow `0 2px 10px
rgba(0,0,0,.3)`): (1) welcome top bar (45px, italic) — left "Hello nice
  people, welcome to my blog" + `mailto` contact link separated by `#ddd`
  rules; right a search input with submit button + 5 outline social icons;
  (2) centered logo row between `#ddd` rules — text wordmark "Saffron" in a
  script font + "PERSONAL BLOG" tagline; (3) nav row — hamburger (mobile) +
  centered uppercase links HOME▾ / FEATURED / ABOUT / CATEGORIES / CONTACT;
  the HOME dropdown (white, `#ddd` item borders, hover `#f2f3f4`) lists
  FEATURED / ABOUT / CATEGORIES with a nested CATEGORIES submenu (TRAVEL /
  FASHION / LIFESTYLE). → Hero (`h-[calc(100vh-265px)] min-h-[550px]`): 2
  slides, each a 1600×800 background photo + `rgba(0,0,0,0.25)` dim + a
  `rgba(0,0,0,0.6)` radius-3px content card (lower-left / md:left-30%) with
  an orange TRAVEL chip, a bold letter-spaced white headline and a date;
  labelled chevron prev/next + bottom-center indicator bars, 6000ms
  autoplay. → Blog area (`max-w-6xl`, 2/3 + 1/3 columns): left column 7
  post cards — posts 1–2 full width (1000×600 image), posts 3–6 in a
  2-column grid (500×400), post 7 split card (image left half / details
  right half); every card: category chip + Share/likes/comments meta row,
  italic `#999` date, bold `#444` title (hover orange), Maven Pro excerpt,
  white READ MORE button with orange border + soft shadow; then a solid
  orange LOAD OLDER POSTS button; right column sidebar (8 widgets, 50px
  gaps): about-author card (portrait pulled up `translateY(-30px)`, 5
  socials, name, bio, script signature, orange READ MORE with sliding
  underline), underline search field, dark `#29333C` newsletter box (white
  heading + orange outline SUBSCRIBE → `role="status"` confirmation), 4
  category images with orange name bars (TRAVEL/FASHION/LIFESTYLE/DESIGN),
  4 latest posts with 80px thumbnails + chip + title + date, Advertisement
  image with white-outline DISCOVER overlay, 3×2 Instagram grid, 7 tag
  pills (design, fashion, travel, music, video, photography, adventure).
  → Instagram strip (top border `#ccc`): centered "Follow me © instagram"
  heading + 7 equally sized images (4 cols below `sm`, 7 above). → Footer
  (dark `#29333C`): copyright "Saffron © <year>. All rights reserved. |
  Made with ♥ by Component Dock" (link `https://www.componentdock.com/`)
  left + 5 social icon links right.
- **Design tokens extracted from the live preview CSS
  (`01-homepage/css/styles.css`), carried over from the React pipeline:**
  - Brand **orange `#FFAD4D`** — buttons/chips/category bars/read-more/
    link hover/selection.
  - Dark slate **`#29333C`** — newsletter box + footer backgrounds.
  - Text — headings `#444` (ink), paragraphs `#555` (body), post dates
    `#999` (date), latest dates + icons `#888` (muted), rules `#DDD`.
  - Grays/borders — `#ddd` separators, `#bbb` search underline, `#ccc`
    strip top border, `#eee` nav hover bg, `#f2f3f4` dropdown hover bg.
  - Buttons — 1px radius, padding 15px 30px, letter-spacing 2px; primary
    orange solid; READ MORE white bg + orange border + shadow
    `1px 10px 15px rgba(0,0,0,.15)`; SUBSCRIBE outline orange.
  - Radii — 1px buttons/chips, 3px slider card + author portrait; nothing
    else rounded.
  - Spacing — header top bar 45px, nav links 60px tall/25px padding,
    slider margin-top 265px (header height), single-post margin-bottom
    60px, sidebar widget gap 50px, section padding 70px 0 40px.
  - Type — **Roboto** (UI/headings), **Maven Pro** (paragraphs),
    **Dancing Script** (wordmark + signature), via Google Fonts `<link>`
    (Dancing Script 600 + Maven Pro 400/500 + Roboto 300/400/500).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/saffron-<n>/<w>/<h>`); icons → lucide-react (Search,
  Share2, Heart, MessageSquare, ChevronLeft/Right, Menu, X, ChevronDown);
  social brand icons as inline SVG (icon libraries no longer ship brand
  marks); logo = text wordmark + tagline (no image asset); no assets
  copied. Demo typos fixed ("througn" → "throw", tag "fasinon" →
  "fashion"); slide-2 headline paraphrased (the demo duplicates slide 1
  copy). Copy paraphrased but same content kinds.

Saffron lives in `apps/saffron` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Next.js port deltas (vs the React twin `apps/saffron`)

1. Vite `document.title` `useEffect` in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Saffron — Lifestyle Blog Template").
2. `index.html` description meta ("…built with React, …") → `metadata`
   description with "React" → "Next.js"; `index.html` Google Fonts `<link>`
   (Dancing Script 600 + Maven Pro 400/500 + Roboto 300/400/500) → `<head>`
   links in the root layout.
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'`,
   `@source` for the app root and `packages/ui`, `@custom-variant dark`,
   the `@theme` tokens ported 1:1 — brand/midnight/ink/body/date/muted/
   rule + `--font-sans` Roboto, `--font-body` Maven Pro, `--font-script`
   Dancing Script — and the `@layer base` rules incl. `::selection`).
4. `App.tsx` JSX → `src/app/page.tsx` (server component) composing the
   skip link → `Navbar` → `main#main` (sr-only h1 + `Hero` + 2/3–1/3
   content column with `BlogPosts` and `aside` `Sidebar`) →
   `InstagramStrip` → `Footer`.
5. react-router / hash routing: none in the twin — `#top`/`#blog`/`#about`/
   `#categories`/`#footer` anchors stay plain `<a>` elements (static-export
   safe).
6. `'use client'` on exactly 3 files: `Navbar` (menu + dropdown state),
   `Hero` (slide index + 6000ms autoplay interval), `Sidebar` (subscribe
   state). `page`, `layout`, `BlogPosts`, `InstagramStrip`, `Footer`,
   `SocialLinks` stay server components.
7. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `Navbar`/`Hero`/`SocialLinks`, `ButtonLink` in `BlogPosts`).
8. Vitest: `environment: 'jsdom'`, `oxc.jsx.runtime: 'automatic'` (the app
   tsconfig sets `jsx: "preserve"` for Next.js), setup file = the twin's
   (jest-dom + in-memory Storage polyfill).
9. Coverage excludes are framework-generated only (`**/*.d.ts`, `**/*.css`,
   config and test files) — documented in the root `vitest.config.ts`;
   every source file is covered by tests.
10. Build: `npm run build --workspace @free-nextjs-templates/saffron` runs
    `next build` with `output: 'export'` → `apps/saffron/out/index.html`;
    `images: { unoptimized: true }` (no image optimizer on static export).
11. The React twin's `App.test.tsx` `document.title` assertion →
    `src/app/layout.test.tsx` asserting `metadata.title` + the font
    stylesheet; `App.test.tsx`'s composition assertions → `page.test.tsx`.

## Design tokens

<!-- brand-claim:2026-12-27 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                                     |
| --------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#ffad4d` | live sheet paints it as the primary accent — `01-homepage/css/styles.css` (buttons, chips, category bars, read-more, link hover) · <https://preview.colorlib.com/theme/juli/> |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
live-sheet evidence.

## Requirements

### Requirement: Top bar and header

The system SHALL render a white three-row header: a welcome top bar, a
centered logo, and a centered navigation bar with a dropdown.

#### Scenario: Welcome bar

- **GIVEN** the Saffron page is rendered on a wide viewport
- **WHEN** the top bar is displayed
- **THEN** the top bar SHALL show the italic greeting "Hello nice people,
  welcome to my blog" and a contact email link on the left, separated by
  `#ddd` rules
- **AND** the top bar SHALL show a search input with a search button and 5
  social icon links (Facebook, Twitter, Instagram, Vimeo, Pinterest) on the
  right

#### Scenario: Logo and navigation

- **GIVEN** the Saffron page is rendered
- **WHEN** the header middle area is displayed
- **THEN** a centered Saffron wordmark (script font) with a "PERSONAL
  BLOG" tagline SHALL be displayed between `#ddd` rules
- **AND** the nav SHALL show centered uppercase links: HOME (with
  dropdown), FEATURED, ABOUT, CATEGORIES, CONTACT
- **AND** the HOME dropdown SHALL list FEATURED, ABOUT, and CATEGORIES with
  a nested CATEGORIES submenu (TRAVEL / FASHION / LIFESTYLE), opening via a
  toggle with `aria-expanded` and closing when a link is followed
- **AND** nav links SHALL highlight on hover (`#eee` background, orange
  text)

#### Scenario: Mobile menu toggle

- **GIVEN** the Saffron page is rendered on a narrow viewport
- **WHEN** the hamburger menu button (aria-label "Open menu",
  `aria-expanded=false`) is activated
- **THEN** a mobile navigation region SHALL open showing the nav links plus
  the category submenu links, each closing the menu when followed
- **AND** the toggle SHALL swap to "Close menu" with `aria-expanded=true`,
  and closing SHALL restore the hamburger affordance

### Requirement: Hero slider

The system SHALL render a full-width hero slider with two slides, each
showing a background photo and a dark content card with category chip,
headline, and date.

#### Scenario: Slide content and controls

- **GIVEN** the Saffron page is rendered
- **WHEN** the hero slider is displayed
- **THEN** the slider SHALL show a full-bleed 1600×800 background photo per
  slide with a `rgba(0,0,0,0.6)` radius-3px content card positioned
  lower-left (centered-right from `md`)
- **AND** each card SHALL show an orange category chip (Travel), a bold
  white headline with letter-spacing, and a date line
- **AND** slide 1 SHALL show the headline "Travel, Love, Live" and slide 2
  a distinct travel-themed headline (the demo repeats the same copy on
  both slides — paraphrase slide 2)
- **AND** the slider SHALL provide accessible previous/next controls
  ("Previous slide"/"Next slide") that wrap at both ends, slide indicators
  with `aria-current` on the active bar, and SHALL advance automatically
  every 6000ms with the interval cleared on unmount

### Requirement: Blog posts list

The system SHALL render a main blog column with seven post cards in the
original's mixed layouts (full-width, paired grid, split card) plus a load-
more button.

#### Scenario: Post card content

- **GIVEN** the Saffron page is rendered
- **WHEN** the blog posts column is displayed
- **THEN** the column SHALL show posts 1–2 as full-width cards (1000×600
  image, Travel category chip, Share / likes / comments meta, italic date,
  bold title, excerpt, white READ MORE button with orange border and soft
  shadow)
- **AND** posts 3–6 SHALL be shown in a 2-column grid with 500×400 images
- **AND** post 7 SHALL be a split card with the image on the left half and
  the details on the right half
- **AND** every card title SHALL turn orange `#ffad4d` on hover
- **AND** a solid orange LOAD OLDER POSTS button SHALL appear below the
  list, linking to `#blog`

#### Scenario: Post titles

- **GIVEN** the blog posts column is rendered
- **WHEN** the post cards are displayed
- **THEN** the post titles SHALL be: "This is post about travel, adventure
  and fun", "This is post for the ones that love to travel", "How to paint
  the wall and street", "One more night in the local clubs", "A new festival
  in your town", "How to make your home modern", and "How to throw the best
  engagement party"

### Requirement: Sidebar widgets

The system SHALL render a sidebar with eight stacked widgets: about author,
search, newsletter, categories, latest posts, advertisement, Instagram, and
tags.

#### Scenario: About author widget

- **GIVEN** the Saffron page is rendered
- **WHEN** the about author widget is displayed
- **THEN** the widget SHALL show a portrait card that overlaps upward
  (negative top margin) with 5 social icons, the author name, a bio, a
  script signature, and an orange READ MORE link whose underline slides out
  on hover

#### Scenario: Newsletter widget

- **GIVEN** the Saffron page is rendered
- **WHEN** the newsletter widget is displayed
- **THEN** the widget SHALL show a dark `#29333C` box with the white
  heading "Subscribe to our newsletter", a required email input
  (placeholder "Your email here"), and an orange outline SUBSCRIBE button
  that fills orange on hover

#### Scenario: Newsletter submission

- **GIVEN** the Saffron page is rendered
- **WHEN** the newsletter form is submitted
- **THEN** the form SHALL prevent the default page reload
- **AND** the form SHALL show an inline `role="status"` confirmation
  ("Thanks for subscribing — check your inbox to confirm.")

#### Scenario: Remaining widgets

- **GIVEN** the Saffron page is rendered
- **WHEN** the sidebar is displayed
- **THEN** the sidebar SHALL show a search field with an underline border
  whose submit is prevented
- **AND** the sidebar SHALL show 4 category images with orange name bars:
  Travel, Fashion, Lifestyle, Design
- **AND** the sidebar SHALL show 4 latest posts, each with an 80px
  thumbnail, a category chip, a title, and a date
- **AND** the sidebar SHALL show an Advertisement image with a white-outline
  DISCOVER overlay
- **AND** the sidebar SHALL show a 3×2 Instagram image grid and a Tags list
  (design, fashion, travel, music, video, photography, adventure)

### Requirement: Instagram strip and footer

The system SHALL render a 7-image "Follow me © instagram" strip above a dark
footer with copyright and social icons.

#### Scenario: Instagram strip

- **GIVEN** the Saffron page is rendered
- **WHEN** the footer instagram strip is displayed
- **THEN** the strip SHALL show a centered heading "Follow me © instagram"
  above a horizontal row of 7 equally sized images (4 columns below `sm`,
  7 from `sm` up)

#### Scenario: Footer

- **GIVEN** the Saffron page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL have a dark `#29333C` background with light text
- **AND** the footer SHALL show the copyright line "Saffron © <current
  year>. All rights reserved. | Made with ♥ by Component Dock" where the
  credit links to `https://www.componentdock.com/`
- **AND** the footer SHALL show 5 social icon links

### Requirement: Page composition and metadata

The system SHALL export a statically-renderable page with the header, hero,
blog column, sidebar, instagram strip and footer, and SHALL declare its
title through Next.js metadata.

#### Scenario: Landmarks and composition

- **GIVEN** the Saffron page is rendered
- **WHEN** the DOM is inspected
- **THEN** it SHALL contain a skip link to `#main`, a banner header with
  `id="top"`, a `main` landmark with `id="main"` carrying a sr-only h1
  naming Saffron, a labelled `Sidebar` complementary region, the hero
  region, and a `contentinfo` footer
- **AND** the header SHALL carry the `id="top"` anchor target and the
  sections their `#blog` / `#about` / `#categories` / `#footer` targets

#### Scenario: Metadata and static export

- **GIVEN** the app is built with `output: 'export'`
- **WHEN** `npm run build --workspace @free-nextjs-templates/saffron`
  completes
- **THEN** `apps/saffron/out/index.html` SHALL contain the title "Saffron —
  Lifestyle Blog Template" and the Google Fonts stylesheet for Roboto,
  Maven Pro and Dancing Script
- **AND** the export SHALL contain no server-only APIs or dynamic routes

### Requirement: Verification checklist

The template SHALL pass the per-app verification gate before shipping.

#### Scenario: Gate passes

- **GIVEN** the `apps/saffron` workspace is implemented
- **WHEN** `scripts/verify-app.sh saffron` runs
- **THEN** typecheck, eslint, vitest with 100% line/function/branch/
  statement coverage, and the production static-export build SHALL all pass
- **AND** the app SHALL import ButtonLink/cn from
  `@free-nextjs-templates/ui` (knip-style guard: no duplicate local copies)
- **AND** at bookkeeping, TEMPLATES.md SHALL mark BOTH Juli rows (Blog line
  270 and Personal line 2485) `[x]` and `README.md` status counts SHALL be
  regenerated (226 / 2928, 539 checked lines)

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/saffron/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/saffron/` is inspected (excluding
  `node_modules`, `.next`, `out`)
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the page footer SHALL link to `https://www.componentdock.com/`
  branded "Component Dock"

## Verification checklist

- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Header — welcome bar (greeting + mailto left, search + 5 socials right), centered Saffron wordmark + "PERSONAL BLOG" tagline, centered uppercase nav with Home dropdown (aria-expanded, nested Travel/Fashion/Lifestyle submenu), mobile hamburger menu that closes on link
- [x] Hero — 2 full-bleed 1600×800 slides with `rgba(0,0,0,0.6)` radius-3px card (Travel chip, letter-spaced headline, date), labelled wrap-around prev/next, `aria-current` indicator bars, 6000ms autoplay cleared on unmount
- [x] Blog list — posts 1–2 full width, 3–6 in a 2-col grid, post 7 split card; chip + share/likes/comments meta + italic date + title (orange hover) + excerpt + READ MORE; LOAD OLDER POSTS below
- [x] Sidebar — about-author card with overlapping portrait, script signature and sliding-underline READ MORE; underline search (submit prevented); dark newsletter box with `role="status"` confirmation; 4 category images with orange name bars; 4 latest posts; Advertisement + DISCOVER; 3×2 Instagram grid; 7 tag pills
- [x] Instagram strip + footer — "Follow me © instagram" heading over 7 images (4/7 columns); dark footer with year copyright + heart + Component Dock link and 5 socials
- [x] Page composition — skip link, `id="top"` banner, `main#main` with sr-only h1, Sidebar complementary region, contentinfo footer; all in-page anchors present
- [x] Metadata and static export — title "Saffron — Lifestyle Blog Template" in `out/index.html`, Roboto + Maven Pro + Dancing Script stylesheet present, no server-only APIs
- [x] Verification gate — `scripts/verify-app.sh saffron` green: tsc 0 errors, eslint 0 errors, vitest 100% coverage, `next build` static export
- [x] `@free-nextjs-templates/ui` used for ButtonLink/cn; `'use client'` on exactly `Navbar`, `Hero`, `Sidebar`
- [x] Bookkeeping — both Juli rows `[x]`, README status regenerated (226 / 2928, 539 checked lines), PIPELINE.md at iteration 220
