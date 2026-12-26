# Template: Volt (Blog Template)

## Purpose

Volt is a single-page blog template in the free-nextjs-templates monorepo. It
is an original Next.js recreation of the ColorLib free "Ionize" website
template design (see TEMPLATES.md), built under a different name with the
monorepo stack: Next.js App Router (static export) + React 19 + Tailwind CSS 4

- TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Ionize" — travel/lifestyle blog template with a
  fixed sidebar layout (source: https://colorlib.com/wp/template/ionize/).
  TEMPLATES.md has TWO copies of this item (Blog line 269 and Fashion line
  1796 — duplicate lines exist for some items; mark BOTH when done).
- **Preview URL:** https://preview.colorlib.com/theme/ionize/ — HTTP 200, full
  rendered DOM fetched with curl (title: "ionize - Free Bootstrap 4 Template
  by Colorlib"). Stylesheets: `css/style.css` (main, 59KB) + bootstrap.min,
  open-iconic-bootstrap, animate, owl.carousel, owl.theme.default,
  magnific-popup, aos, ionicons, bootstrap-datepicker, jquery.timepicker,
  flaticon, icomoon. Google Fonts **Poppins** (body/UI) + **Abril Fatface**
  (display — used for the logo only).
  Cross-checked against the TEMPLATES.md screenshot
  (`ionize-free-template.jpg`, 1200×946) — designs match. The demo brands
  itself "ionize"; our recreation uses the NEW name **Volt**.
- **Layout (1:1):** the index page is a fixed-left-sidebar layout — NOT a
  top-nav layout:
  1. Sidebar (fixed, 25% width on desktop, full height, photo background with
     a **#0028ff overlay at opacity .6**):
     - Logo (h1): "ionize" → "Volt", **Abril Fatface**, 74px (62px below
       1200px), `line-height: .8`, white, left aligned, inline-block.
     - Nav (`ul`): 5 links — Home (active), Travel, Lifestyle, About,
       Contact. Links Poppins 18px weight 500, white, stacked with 10px
       gaps; hover/active animated underline (white 2px bar scaling from the
       left); active link weight 600 with the underline shown.
     - Sidebar footer (pinned to the bottom, 17px, white at 70%):
       - Heading "Subscribe for newsletter" (white).
       - Newsletter form: transparent input, 1px `rgba(255,255,255,0.2)`
         border, white 80% text/placeholder, 14px, 52px tall, paper-plane
         submit icon inside on the right.
       - Credit: "Copyright © <year> All rights reserved | This template is
         made with <heart> by Colorlib" (heart glyph) → credit **Volt** in
         the recreation (Component Dock credit line lives in the page
         footer).
  2. Mobile offcanvas: at most 991px the sidebar becomes a 320px drawer
     translated off-canvas; a hamburger toggle (fixed top-left, white icon on
     a translucent brand-blue square) opens it; the drawer slides in with the
     logo, nav, newsletter form and credit.
  3. Main (75% width ≥992px, `#f8f9fa` background) → single blog section →
     a masonry-style arrangement of 12 `blog-entry` cards (all demo entries
     share ONE placeholder title — paraphrased in the recreation):
     - **Featured card** (left column of the first row): a carousel of 3
       full-bleed images above a content block; the card has a **solid
       `#0028ff` background** with `rgba(255,255,255,0.8)` text, prev/next
       controls with accessible labels, advancing automatically every 5s and
       on control activation, wrapping at both ends.
     - **Wide horizontal cards** (rows of 2 beside the featured card): image
       column 50% + text column 50%; the second card of each pair is
       reversed (image on the right, text right-aligned).
     - **Vertical cards** (rows of 3): 340px image on top + white content
       block below; one entry variant reverses (image below text).
  4. Card anatomy (white background, `transition: all .3s ease`):
     - Image: width 100%, height 340px (vertical) or 50% column (wide) with
       a **#0028ff overlay** (`opacity 0` → **.7** on hover) and a 1.05
       scale-up.
     - Content: h3 title (Poppins 20px weight 400, black) → meta row (3
       spans, 13px, `#bfbfbf`) — calendar icon + date, folder icon +
       category link (black), comment icon + "N Comment" → excerpt (body
       gray) → "Read More" link with a forward-arrow glyph (brand blue;
       white on the hovered card).
     - Hover/active: **background flips to `#0028ff`** with white text —
       the whole card flips blue.
  5. Sub-pages exist in the demo (travel, lifestyle, about, contact, single)
     but the recreation covers the INDEX page only (repo convention —
     one-page app).
- **Design tokens extracted from the live preview CSS (`css/style.css`):**
  - Brand **blue `#0028ff`** — sidebar overlay (opacity .6), primary button
    bg/border, blog card hover + featured card bg, image hover overlay
    (opacity .7), Read More link, meta link hover.
  - Ink **`#000000`** — blog card h3 titles, meta category links; body ink
    `#212529`; secondary `#6c757d`; meta gray **`#bfbfbf`** (13px).
  - Surfaces: page/cards **`#fff`**; blog section **`#f8f9fa`**; sidebar
    photo + `#0028ff` overlay; sidebar text whites `rgba(255,255,255,0.7)`
    (footer) / `0.8` (input, featured card).
  - Fonts: **"Poppins", Arial, sans-serif** (nav 18px 500; card h3 20px
    400; body 400 1rem lh 1.5); **"Abril Fatface", cursive** (logo only —
    74px, lh .8, weight normal).
  - Buttons: primary = `#0028ff` bg + border, white text, square corners;
    "Read More" = text link + arrow glyph (no box).
  - Radii: none on cards/buttons (square corners); underline bar on nav
    links.
  - Spacing: sidebar padding 3em top / 2em sides / 40px bottom; card text
    padding 1.5rem; `.img` height 340px; grid gap ~24px; meta spans
    margin-right 10px; nav items 10px apart; logo `mb-4`.
  - Inputs: newsletter input transparent, 1px `rgba(255,255,255,0.2)`
    border, 14px, white 80% text, height 52px, paper-plane icon.
- **Visual design (from screenshot):** split-screen blog — fixed deep royal
  blue (#0028ff) left sidebar over a photo, big white serif "ionize" logo,
  vertical white nav (Home/Travel/Lifestyle/About/Contact), "Subscribe for
  newsletter" input with send icon, copyright credit at the bottom; right
  side is a light (#f8f9fa) masonry blog grid mixing a large photo card with
  a solid-blue content block (title/meta/excerpt/Read More) and rows of photo
  cards with white content blocks. Read More links render blue; cards flip to
  solid blue with white text on hover. All demo posts share the title "A
  Loving Heart is the Truest Wisdom" — paraphrased into travel/lifestyle post
  titles in the recreation.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/volt-<n>/<w>/<h>`); icons → lucide-react (Calendar,
  Folder, MessageCircle, Send, ArrowRight, Menu, X, ChevronLeft/Right,
  Heart); Poppins + Abril Fatface via Google Fonts `<link>` in the root
  layout; no assets copied. Copy paraphrased but same content kinds. The
  carousel card and the hover flip-to-blue interaction are recreated with
  React state (no owl-carousel).

Volt lives in `apps/volt` and uses shared components from `packages/ui`
(Button, ButtonLink, cn).

## Next.js port deltas (vs the React twin `apps/volt`)

1. Vite `document.title` `useEffect` in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Volt — Travel & Lifestyle Blog").
2. `index.html` Google Fonts `<link>` (Poppins 400/500/600/700 + Abril
   Fatface 400) → `<head>` links in the root layout.
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'`,
   `@source` for the app root and `packages/ui`, `@custom-variant dark`,
   the `@theme` tokens ported 1:1, `@layer base` body rules).
4. `App.tsx` JSX → `src/app/page.tsx` (server component) composing
   `Sidebar` → `MobileNav` → `main > BlogGrid` → page footer; `id="top"`
   anchor stays on the page wrapper.
5. react-router / hash routing: none in the twin — `#top` anchor links stay
   plain `<a>` elements (static-export safe).
6. `'use client'` on exactly 3 files: `SidebarContent` (subscribe state),
   `MobileNav` (drawer state), `FeaturedCard` (carousel index + autoplay).
   `page`, `layout`, `Sidebar`, `BlogGrid`, `BlogCard` stay server
   components.
7. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn`,
   `Button`, `ButtonLink`).
8. Vitest: `environment: 'jsdom'`, `oxc.jsx.runtime: 'automatic'`
   (the app tsconfig sets `jsx: "preserve"` for Next.js), setup file =
   the twin's (jest-dom + in-memory Storage polyfill).
9. Coverage excludes are framework-generated only (`**/*.d.ts`,
   `**/*.css`, config and test files) — documented in the root
   `vitest.config.ts`; every source file is covered by tests.
10. Build: `npm run build --workspace @free-nextjs-templates/volt` runs
    `next build` with `output: 'export'` → `apps/volt/out/index.html`;
    `images: { unoptimized: true }` (no image optimizer on static export).

## Design tokens

<!-- brand-claim:2026-12-26 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                 |
| --------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#0028ff` | live sheet paints it ×16 — `background` on the sidebar `:after`; style.css (58,917 B, sha256 a708d397351b) · <https://preview.colorlib.com/theme/ionize/> |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
live-sheet evidence.

## Requirements

### Requirement: Sidebar

The system SHALL render a fixed left sidebar (25% width on desktop) with a
brand logo, vertical navigation, a newsletter subscribe form, and a credit
footer, over a photo with a translucent royal-blue overlay.

#### Scenario: Sidebar branding and navigation

- **GIVEN** the Volt page is rendered on a desktop viewport
- **WHEN** the sidebar is displayed
- **THEN** the sidebar SHALL be fixed to the left edge, 25% wide and full
  height, with a background photo covered by a `#0028ff` overlay at 60%
  opacity
- **AND** it SHALL show a "Volt" logo in the Abril Fatface font at ~74px in
  white
- **AND** it SHALL show navigation links Home (active), Travel, Lifestyle,
  About, Contact — white, Poppins 18px weight 500, stacked vertically with
  10px gaps
- **AND** the active link SHALL be weight 600 with a visible white
  underline, and links SHALL reveal the underline on hover/focus

#### Scenario: Newsletter subscribe form

- **GIVEN** the sidebar is displayed
- **WHEN** the user focuses the "Subscribe for newsletter" email input
- **THEN** the input SHALL be a transparent field with a subtle white border
  (rgba(255,255,255,0.2)), white 80% placeholder text, and a paper-plane
  submit icon inside the field on the right

#### Scenario: Newsletter submit

- **GIVEN** the user has typed a valid-looking email address into the
  newsletter input
- **WHEN** the user submits the form
- **THEN** the form SHALL prevent the default page reload
- **AND** SHALL show an inline confirmation message ("Subscribed! Check your
  inbox.") replacing the form

#### Scenario: Sidebar credit footer

- **GIVEN** the sidebar is displayed
- **WHEN** the user scrolls to the bottom of the sidebar
- **THEN** the sidebar SHALL show a copyright credit line "Copyright ©
  <current year> All rights reserved | This template is made with <heart>
  by Volt" at the bottom, white at 70% opacity

### Requirement: Mobile navigation

The system SHALL collapse the sidebar into an off-canvas drawer with a
hamburger toggle on small screens.

#### Scenario: Off-canvas sidebar on mobile

- **GIVEN** the viewport is at most 991px wide
- **WHEN** the page is rendered
- **THEN** the fixed desktop sidebar SHALL be hidden and the off-canvas
  region SHALL be translated out of view (320px wide), with a hamburger
  toggle button visible (fixed top-left, aria-label "Open menu")
- **AND** the main content SHALL span the full width

#### Scenario: Opening and closing the drawer

- **GIVEN** the sidebar is off-canvas on a mobile viewport
- **WHEN** the user activates the hamburger toggle
- **THEN** the drawer SHALL slide in with the logo, nav, newsletter form,
  and credit
- **AND** the toggle SHALL switch to a close affordance (aria-label "Close
  menu", aria-expanded true)
- **AND** activating it again SHALL slide the drawer back out and restore
  the hamburger affordance

### Requirement: Blog grid layout

The system SHALL render the main content area (75% width on desktop, light
`#f8f9fa` background) as a masonry-style grid of blog post cards matching
the demo arrangement: one featured carousel card, alternating wide horizontal
cards, and rows of vertical cards.

#### Scenario: Featured card with image carousel

- **GIVEN** the blog grid is displayed
- **WHEN** the first (featured) card renders
- **THEN** it SHALL occupy the left column of the first row and show a
  carousel of 3 rotating images above a content block
- **AND** the featured card SHALL have a solid `#0028ff` background with
  white/80% text (title, meta, excerpt, Read More)
- **AND** the carousel SHALL expose prev/next controls with accessible
  labels ("Previous slide"/"Next slide"), SHALL wrap at both ends, and
  SHALL advance automatically every 5 seconds

#### Scenario: Wide horizontal cards

- **GIVEN** the blog grid is displayed
- **WHEN** a wide card row renders
- **THEN** the row SHALL pair an image column (50%) with a text column
  (50%), with the second card of each pair reversed (image on the right,
  text right-aligned)

#### Scenario: Vertical cards in rows of three

- **GIVEN** the blog grid is displayed
- **WHEN** a three-up row renders
- **THEN** it SHALL show three vertical cards, each with a 340px image on
  top and a white content block below, and one card in the nine-card run
  SHALL be reversed (image below text)

### Requirement: Blog card content

The system SHALL render each blog card with a title, meta row (date,
category, comment count), excerpt, and Read More link, with placeholder
travel/lifestyle copy.

#### Scenario: Card anatomy

- **GIVEN** a blog card is rendered
- **WHEN** the card content is inspected
- **THEN** the card SHALL contain an h3 title (Poppins 20px, black) linking
  to the post
- **AND** a 13px gray meta row with a calendar icon + date, a folder icon +
  category link (black), and a comment icon + comment count
- **AND** a short excerpt paragraph
- **AND** a "Read More" text link with a forward arrow icon

#### Scenario: Card hover interaction

- **GIVEN** a blog card is rendered
- **WHEN** the user hovers the card
- **THEN** the card background SHALL transition to `#0028ff`, the text SHALL
  become white (80% for body copy), and the card image SHALL gain a blue
  overlay at 70% opacity
- **AND** the Read More link SHALL render white on the hovered card

### Requirement: Page composition and metadata

The system SHALL export a statically-renderable page with the sidebar,
mobile navigation, blog grid, and a Component Dock footer, and SHALL declare
its title through Next.js metadata.

#### Scenario: Landmarks and composition

- **GIVEN** the Volt page is rendered
- **WHEN** the DOM is inspected
- **THEN** it SHALL contain the fixed sidebar (complementary landmark), the
  mobile navigation region, a `main` landmark with the blog grid, and a
  `contentinfo` footer
- **AND** the page wrapper SHALL carry the `id="top"` anchor target used by
  in-page links

#### Scenario: Metadata and static export

- **GIVEN** the app is built with `output: 'export'`
- **WHEN** `npm run build --workspace @free-nextjs-templates/volt` completes
- **THEN** `apps/volt/out/index.html` SHALL contain the title "Volt —
  Travel & Lifestyle Blog" and the Google Fonts stylesheet for Poppins and
  Abril Fatface
- **AND** the export SHALL contain no server-only APIs or dynamic routes

### Requirement: Verification checklist

The template SHALL pass the per-app verification gate before shipping.

#### Scenario: Gate passes

- **GIVEN** the `apps/volt` workspace is implemented
- **WHEN** `scripts/verify-app.sh volt` runs
- **THEN** typecheck, eslint, vitest with 100% line/function/branch/
  statement coverage, and the production static-export build SHALL all pass
- **AND** the app SHALL import Button/ButtonLink/cn from
  `@free-nextjs-templates/ui` (knip-style guard: no duplicate local copies)
- **AND** at bookkeeping, TEMPLATES.md SHALL mark BOTH Ionize rows (Blog
  line 269 and Fashion line 1796) `[x]` and `README.md` status counts SHALL
  be regenerated (225 / 2928, 537 checked lines)

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/volt/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/volt/` is inspected (excluding
  `node_modules`, `.next`, `out`)
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the page footer SHALL link to `https://www.componentdock.com/`
  branded "Component Dock"

## Verification checklist

- [ ] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] Sidebar — fixed left, 25% wide on desktop, photo + `#0028ff` 60% overlay, Abril Fatface logo, 5-link nav with active underline, newsletter form with paper-plane submit and success message, credit line
- [ ] Mobile navigation — off-canvas 320px drawer, hamburger toggle with aria-expanded/aria-label swap, slides in and out
- [ ] Blog grid layout — featured carousel card (3 images, autoplay 5s, labelled prev/next, wrap-around, blue bg), wide pairs (second reversed), three-up vertical rows (one reversed)
- [ ] Blog card content — h3 title, 13px meta row (date/category/comments), excerpt, Read More with arrow; hover flips card to `#0028ff` with white text and 70% image overlay
- [ ] Page composition — sidebar + mobile nav + main grid + contentinfo footer, `id="top"` anchor, Component Dock link in the footer
- [ ] Metadata and static export — title "Volt — Travel & Lifestyle Blog" in `out/index.html`, Poppins + Abril Fatface stylesheet present, no server-only APIs
- [ ] Verification gate — `scripts/verify-app.sh volt` green: tsc 0 errors, eslint 0 errors, vitest 100% coverage, `next build` static export
- [ ] `@free-nextjs-templates/ui` used for Button/ButtonLink/cn; `'use client'` on exactly `SidebarContent`, `MobileNav`, `FeaturedCard`
- [ ] Bookkeeping — both Ionize rows `[x]`, README status regenerated (225 / 2928, 537 checked lines), PIPELINE.md at iteration 219
