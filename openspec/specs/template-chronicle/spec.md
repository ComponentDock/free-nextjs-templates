# Template: Chronicle (Blog Template)

## Purpose

Chronicle is a single-page blog/magazine template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib "Content" entry in
TEMPLATES.md (Blog category), built under a different name with the monorepo
stack: Next.js App Router + static export, React 19, Tailwind CSS 4 +
TypeScript.

The reference is a minimalist editorial blog: a top utility bar (Sign In
left, centered text logo, search toggle right) with a centered category
menu below, a full-viewport-height hero slider whose slides carry a white
overlaid post card (share icons, category, serif title, excerpt, meta),
a "Today's Highlight" section with vertical and horizontal post entries
plus a sticky "Subscribe to Newsletter" sidebar card, two half-width
category sections (Lifestyle, Travel), a four-card "Food and Drink"
section, and a centered footer with social icons and legal links. The
brand accent is a tan/beige gold (`#c1a57b`); headings are Playfair
Display serif, body is Jost sans. Chronicle recreates that structure
section-for-section with matching layout, colors, typography, and content
types (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Content" — Blog / Magazine HTML Template
  (source: https://colorlib.com/wp/template/content/). Listed in
  TEMPLATES.md under **Blog (60)**.
- **Live preview REACHABLE:** `https://preview.colorlib.com/theme/content/`
  (HTTP 200, re-checked this run). The design tokens and section order
  below were extracted once from the live preview DOM + stylesheet
  (`content/css/style.css`, 28 KB, Sass-compiled) and the TEMPLATES.md
  screenshot (`content-free-template.jpg`) — the same verified reference
  the React twin was built from; the React twin
  (`/root/free-react-templates/apps/chronicle`) is the PRIMARY source for
  this port.
- **Section order (1:1 from the preview DOM, as implemented by the React
  twin):**
  1. Top bar (`nav.site-nav`): row justify-content-between — "Sign In"
     link LEFT (desktop only, with lock icon), centered text logo
     (font-size 2rem, black, "Chronicle." wordmark), "Search" toggle +
     expanding search form RIGHT (input placeholder "Enter keyword and
     hit enter..."), burger menu button (mobile only). Below (desktop):
     centered nav menu — Food and Drinks (active), Categories ▾
     (dropdown: Menu One / Menu Two ▾ (Sub Menu One/Two/Three) / Menu
     Three), Travel, Elements, Inner Page, Contact us.
  2. Mobile off-canvas menu (`aside`, hidden on desktop) with close
     button, menu links (incl. dropdown + sub-menu links) and search.
  3. Featured post hero: 3 slides, background cover, height 100vh,
     min-height 560px. Each slide: white card (absolute bottom 20px,
     centered, max-width 500px, padding 40px, soft shadow) containing a
     share icon row (Facebook, Twitter, Pinterest — 30×30, radius 4px,
     bg `#f8f9fa`), category "Food and Drink", serif h2 title, excerpt,
     meta ("May 10, 2020 • 5 mins read"). Carousel arrows vertically
     centered + dots at bottom; 5000 ms auto-advance.
  4. Today's Highlight: section-title "TODAY'S HIGHLIGHT" (uppercase
     Jost 18px, letter-spacing .1rem, w700, gold highlight bar behind
     the bottom 40% of the text) → left column (col-md-9): TWO vertical
     post entries (image on top + category link, serif title link, grey
     meta) then THREE horizontal post rows (media flex 0 0 160px +
     30px gap; last one `mb-0`); right column (col-md-3): sticky white
     newsletter card (rounded image, "Subscribe to Newsletter", copy,
     email input 45px + full-width Subscribe button).
  5. More posts 1: two half-width columns — centered "LIFESTYLE" title
     - THREE horizontal post rows; centered "TRAVEL" title + THREE
       horizontal post rows.
  6. More posts 2: centered "FOOD AND DRINK" title + FOUR vertical post
     cards in a 4-column grid.
  7. Footer (`site-footer`, padding-top 70px / bottom 30px, centered):
     social icons (Facebook, Twitter, Linkedin, YouTube), copyright line
     ("Copyright © <year> All rights reserved | This template is made
     with <heart> by Component Dock"), links "Terms & Conditions /
     Privacy Policy".
- **Design tokens (extracted from style.css):**
  - Brand color: **`#c1a57b`** tan/beige gold — links, `a:hover`,
    `.btn-primary` bg + border, section-title highlight bar, active nav
    link, footer hover. Lighter variant `#c9b18c`.
  - Text: `#000000` headings, logo, nav links, post titles; meta grey
    `#989898` at 70% opacity = `rgba(152,152,152,0.7)` (dates, read
    time, footer copyright) — used via `text-meta/70`.
  - Backgrounds: page body `#f0f0f0` (warm light grey); cards white;
    `#f8f9fa` (share icon tiles, input borders); `#e9ecef` (input focus
    border).
  - Fonts: **Jost** (body, nav, section titles, buttons) + **Playfair
    Display** (h1–h4, logo, post titles) — Google Fonts `<link>`.
  - `.section-title`: Jost 18px, UPPERCASE, letter-spacing .1rem,
    weight 700, black; `::before` highlight bar — absolute, height 40%,
    bottom 0, left 0, right -10px, z-index -1, background `#c1a57b`.
  - Hero `.post-slide`: cover, height 100vh, min-height 560px.
    `.text-wrap`: white, absolute bottom 20px, centered, max-width
    500px, padding 40px, shadow `0 15px 30px rgba(0,0,0,.05)`. Share
    links 30×30 radius 4px bg `#f8f9fa`.
  - `.floating-block`: white, same soft shadow, padding 20px, sticky
    top 20px; h2 16px w700.
  - Post entries: margin-bottom 40px; horizontal variant media 160px +
    30px gap; title 20px serif black link; meta grey.
- **Recreation decisions:** hero/post photos → seeded picsum
  placeholders (`picsum.photos/seed/chronicle-<n>/<w>/<h>`: hero slides
  1600×900, vertical posts 800×500, horizontal thumbs 160×160,
  newsletter rounded image 400×300); icons → lucide-react (Search,
  Menu, X, Lock, ChevronLeft/Right, ChevronDown, Heart) with
  Facebook/Twitter/Pinterest/Linkedin/YouTube as inline SVG brand
  icons; Jost + Playfair Display via Google Fonts `<link>`; logo → text
  wordmark "Chronicle."; hero slider → React state carousel
  (auto-advance + arrows + dots); no assets copied.

Chronicle lives in `apps/chronicle` and uses shared components from
`packages/ui` (`cn`).

## Requirements

### Requirement: Top bar

The system SHALL render a top utility bar with a Sign In link, a centered
text logo, a search toggle and a mobile menu toggle.

#### Scenario: Top bar content

- **GIVEN** the Chronicle page is rendered
- **WHEN** the top bar is displayed
- **THEN** it SHALL show a "Sign In" link on the left (desktop only, with
  a lock icon)
- **AND** it SHALL show the centered wordmark "Chronicle." as the logo
- **AND** it SHALL show a search toggle button on the right
- **AND** it SHALL show a burger menu toggle (mobile only)

#### Scenario: Search expansion

- **GIVEN** the top bar is rendered
- **WHEN** the user clicks the search toggle
- **THEN** an inline search form SHALL appear below the bar (role
  "search") with the placeholder "Enter keyword and hit enter..."
- **AND** submitting it SHALL not navigate away (the typed query is
  preserved)

### Requirement: Navigation menu

The system SHALL render a centered category menu below the top bar with
the links Food and Drinks, Categories, Travel, Elements, Inner Page and
Contact us, plus a mobile off-canvas menu.

#### Scenario: Menu content

- **GIVEN** the desktop viewport is active
- **WHEN** the navigation menu is displayed
- **THEN** it SHALL show the links Food and Drinks (active/brand
  colored), Categories, Travel, Elements, Inner Page and Contact us

#### Scenario: Dropdown menus

- **GIVEN** the navigation menu is displayed
- **WHEN** a menu item with children (Categories) is hovered or focused
- **THEN** its dropdown with the links Menu One, Menu Two and Menu Three
  SHALL become visible
- **AND** "Menu Two" SHALL expose the nested sub-menu links Sub Menu
  One, Sub Menu Two and Sub Menu Three

#### Scenario: Mobile menu

- **GIVEN** the mobile viewport is active
- **WHEN** the user clicks the burger toggle
- **THEN** an off-canvas `aside` (aria-label "Menu") SHALL open with the
  menu links, the sub-menu links and a mobile search form
- **AND** clicking the close button SHALL hide it again

### Requirement: Hero slider

The system SHALL render a full-height hero slider with slides that each
carry a white post card (share icons, category, title, excerpt, meta) and
slider navigation.

#### Scenario: Hero slide content

- **GIVEN** the page is rendered
- **WHEN** a hero slide is displayed
- **THEN** it SHALL show a full-height background image
- **AND** it SHALL show a centered white card with three share icon
  links (each with an aria-label), an uppercase category label, a serif
  headline link, an excerpt and meta ("<date> • <n> mins read")

#### Scenario: Slider navigation

- **GIVEN** the hero slider is rendered
- **WHEN** the user clicks a prev/next arrow or a dot
- **THEN** the slider SHALL move to the previous/next slide, cycling
  around the ends
- **AND** the active dot SHALL carry `aria-current="true"`

#### Scenario: Auto-advance

- **GIVEN** the hero slider is rendered
- **WHEN** 5000 ms elapse with no interaction
- **THEN** the slider SHALL advance to the next slide (wrapping to the
  first)
- **AND** the interval SHALL be cleared when the slider unmounts

### Requirement: Today's Highlight section

The system SHALL render a "Today's Highlight" section with two vertical
post entries and three horizontal post entries, plus a sticky newsletter
card in the right column.

#### Scenario: Section title

- **GIVEN** the section-latest area is displayed
- **WHEN** the section title is shown
- **THEN** it SHALL read "Today's Highlight" in uppercase with the gold
  highlight bar behind the bottom of the text

#### Scenario: Vertical post entries

- **GIVEN** the section-latest area is displayed
- **WHEN** the first row is shown
- **THEN** it SHALL show two vertical post cards (image on top, then
  category link, serif title link and grey meta)

#### Scenario: Horizontal post entries

- **GIVEN** the section-latest area is displayed
- **WHEN** the second row is shown
- **THEN** it SHALL show three horizontal post rows (fixed-width image
  left ~160px, text right: category link, title, meta), the last one
  without bottom margin

#### Scenario: Newsletter card

- **GIVEN** the section-latest area is displayed
- **WHEN** the right column is shown
- **THEN** it SHALL show a white sticky card (aria-label "Newsletter")
  with a rounded image, the heading "Subscribe to Newsletter", a short
  paragraph, an email input and a full-width "Subscribe" button
- **AND** submitting the form SHALL not navigate away (the typed email
  is preserved)

### Requirement: Category sections

The system SHALL render two half-width category sections (Lifestyle and
Travel) and a four-card Food and Drink section.

#### Scenario: Lifestyle and Travel

- **GIVEN** the more-posts area is displayed
- **WHEN** the two half-width columns are shown
- **THEN** the left column SHALL have the centered title "Lifestyle"
  with three horizontal post rows
- **AND** the right column SHALL have the centered title "Travel" with
  three horizontal post rows

#### Scenario: Food and Drink cards

- **GIVEN** the final more-posts area is displayed
- **WHEN** the section is shown
- **THEN** it SHALL show the centered title "Food and Drink"
- **AND** it SHALL show four vertical post cards in a row (image on
  top, category link, title, meta)

### Requirement: Footer

The system SHALL render a centered footer with social icon links, a
copyright line and legal links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show four social icon links (each with an
  aria-label)
- **AND** it SHALL show the copyright line "Copyright © <year> All
  rights reserved | This template is made with <heart> by Component
  Dock"
- **AND** it SHALL show the links "Terms & Conditions" and "Privacy
  Policy"

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title delivered through the root layout's
`metadata` export.

#### Scenario: Full page render

- **GIVEN** the Chronicle page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the top bar and nav in the banner
  landmark, all sections in the main landmark, and the footer in the
  contentinfo landmark
- **AND** `metadata.title` SHALL be "Chronicle — Blog Template", which
  the static export writes into `out/index.html`

### Requirement: Static export

The app SHALL build to a static export: `next.config.mjs` sets
`output: 'export'`, images are unoptimized plain `<img>` elements, and
no server-only APIs or dynamic routes are used.

#### Scenario: Static export validity

- **GIVEN** `npm run build` runs for `apps/chronicle`
- **WHEN** the build completes
- **THEN** `apps/chronicle/out/index.html` SHALL exist
- **AND** it SHALL contain the title "Chronicle — Blog Template", the
  Component Dock credit and the Jost + Playfair Display stylesheet
  reference

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/chronicle/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/chronicle/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npm run spec:validate` passes for `template-chronicle`.
- [x] App renders all sections 1:1 in the order above (top bar → nav →
      hero slider → Today's Highlight + newsletter card → Lifestyle/
      Travel → Food and Drink cards → footer).
- [x] Design tokens match the reference: brand tan `#c1a57b`, text
      `#000000`, meta `rgba(152,152,152,0.7)` via `text-meta/70`, page
      bg `#f0f0f0`, card white, tile/line `#f8f9fa` / `#e9ecef`; Jost
      (body/section titles) + Playfair Display (headings); buttons bg
      `#c1a57b` white text; inputs height 45px with 2px `#f8f9fa`
      border.
- [x] Section titles: uppercase Jost 18px letter-spacing .1rem w700 with
      the `#c1a57b` highlight bar behind the bottom 40% (behind the
      text, `z-[-1]`).
- [x] Hero: full-height (100vh / min 560px) image slides with centered
      white card (max-width 500px, padding 40px, soft shadow), share
      tiles 30×30 radius 4px bg `#f8f9fa`, "May 10, 2020 • 5 mins read"
      meta; carousel arrows + dots + 5000 ms auto-advance.
- [x] Horizontal post entries use a fixed 160px image column with a 30px
      gap; vertical entries use image-top layout; post title 20px serif
      black link; meta grey.
- [x] Sticky newsletter card: white, soft shadow, padding 20px, rounded
      image, email input + full-width Subscribe button, submit
      prevented.
- [x] Footer: centered socials (4 icons), copyright line with heart +
      Component Dock credit, Terms & Conditions / Privacy Policy links.
- [x] Fonts (Jost + Playfair Display) loaded via Google Fonts `<link>`
      in the root layout; no font or image assets copied from the
      original.
- [x] All images are seeded picsum placeholders
      (`picsum.photos/seed/chronicle-<n>/<w>/<h>`); logo recreated as
      text wordmark "Chronicle.".
- [x] Static export configured: `next.config.mjs` has `output: 'export'`,
      `postcss.config.mjs` uses `@tailwindcss/postcss`, `globals.css`
      has explicit `@source` lines for the app root and
      `packages/ui/src`.
- [x] 100% Vitest coverage on `apps/chronicle`
      (lines/functions/branches/statements).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit text

## Port deltas (Next.js vs. the React twin)

- `document.title` effect in `App.tsx` → the root layout's `metadata`
  export (`title: 'Chronicle — Blog Template'`), which the static export
  writes into `out/index.html`; the `index.html` meta description moves
  to `metadata.description` verbatim, with "React" → "Next.js".
- `index.html` Google Fonts `<link>` (Jost 400–700 + Playfair Display
  400/500/700) → the same `<link>` in `src/app/layout.tsx`'s `<head>`
  (`next/font` not used — its loader does not run under vitest).
- `src/main.tsx` entry + `App` wrapper → `src/app/page.tsx`. `App` holds
  the shared `menuOpen` state (TopBar toggle ↔ NavMenu panel — the
  `apps/embark`/`lustre` precedent), so `page.tsx` carries `'use client'`.
- Hash anchors `href="#"` stay plain anchors (no router involved), so no
  `next/link` conversion is needed; there is no react-router usage to
  convert.
- `'use client'` on exactly 5 files with state or form handlers
  (`page`, `TopBar`, `HeroSlider`, `NavMenu`, `NewsletterCard`);
  `layout.tsx` and the static sections
  (`HighlightSection`, `CategorySections`, `PostEntry`, `SectionTitle`,
  `Footer`, `BrandIcon`) stay server components.
- Vite `src/index.css` → `src/app/globals.css` with the Tailwind v4
  `@source` lines (app root + `packages/ui/src`), `@theme` and the
  `@layer base` body rule ported unchanged; `injectUiSource()` plugin
  dropped (the `@source` lines replace it).
- `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
  `NavMenu`, `HeroSlider`, `PostEntry`, `SectionTitle`).
- `App.test.tsx` → `page.test.tsx` (composition, search, mobile menu,
  wordmark, Component Dock credit) + `layout.test.tsx` (title via
  `metadata`, description, fonts `<link>`, children in body); the ten
  component tests ported 1:1. `src/test/setup.ts` = jest-dom + the
  twin's in-memory `localStorage` polyfill.
