# Template: Crumb (Food Blog Template)

## Purpose

Crumb is a single-page food-blog template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib free "Foode" website
template design (see TEMPLATES.md), built under a different name with the
monorepo stack: Next.js App Router + static export, React 19, Tailwind
CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Foode" — food blog / magazine template
  (source: https://colorlib.com/wp/template/foode/).
- **Preview URL:** https://preview.colorlib.com/theme/foode/ — HTTP 200, full
  rendered DOM analyzed (title: "Foode - Food Blog HTML5 Template");
  stylesheet `style.css` extracted (Google Fonts import:
  Merriweather 300/300i/400/400i + Poppins 300–600; `@import css/bootstrap.min.css`
  - `css/classy-nav.css`). Cross-checked against the TEMPLATES.md screenshot
    (`foode-free-template.jpg`, viewed) — designs match. The demo brands itself
    "foode"; our recreation uses the NEW name **Crumb**.
- **Primary reference:** the React twin `/root/free-react-templates/apps/crumb`
  — this Next.js app is a section-for-section port of its `App.tsx` DOM tree
  (react-router/Vite specifics: none in this app — it is a single route; the
  Vite `document.title` effect becomes `metadata`, `index.html` becomes the
  root layout's `<head>`).
- **Section order (1:1):** Header (top bar: search form + social icons;
  centered wordmark logo; main nav HOME/PAGES/CATEGORIES/TRAVEL/ABOUT/
  CONTACT with a mobile menu) → Hero slider (full-width 480px slides, bg
  photo + bottom dark gradient, uppercase date/category + big serif title
  bottom-left) → Featured posts carousel (5 items: bg photo + bottom-left
  overlay content, numbered 01–05 indicator list on warm off-white panel)
  → Blog content area: main column (5 posts: thumbnail + content, wavy
  divider between, pagination Newer/Older) + sidebar (About Me circle photo
  - signature + bio; Subscribe & Follow 7 icons; Latest Posts 5 items;
    Newsletter email form; Popular Tags chips) → Instagram strip ("Follow Us
    On Instagram", 6 square tiles, @crumbblog handle) → Footer (7 labeled
    social links row + centered copyright bar).
- **Design tokens extracted from the live preview CSS:**
  - Brand **terracotta/salmon `#e59f80`** — post dates/categories,
    link hovers, "Continue Reading" hover, search icon, newsletter submit
    button bg, hero title hover.
  - Ink **`#191919`** — dark text, pagination button background (white 14px text).
  - Body text **`#595959`** (16px, post excerpts); muted meta **`#a6a6a6`**
    (bylines, views/comments, Continue Reading), `#bbbbbb` secondary.
  - Light surfaces: **`#f2f4f5`** (newsletter input bg), **`#ebebeb`** (tag
    chips, borders), warm off-white **`#f8f2ef`** (featured-carousel indicator
    panel); page background white `#ffffff`.
  - Fonts: headings **"Merriweather", serif** (300/400 + italics), body/meta
    **"Poppins", sans-serif** (300–600, uppercase letter-spaced labels e.g.
    13px / letter-spacing 2px), wordmark/signature **"Dancing Script"**.
  - Buttons: pagination — 14px white text on `#191919`, min-width 80px,
    height 30px, square corners; newsletter submit — 50×50 square `#e59f80`
    with white paper-plane icon, hover `#191919`.
  - Radii: only the About photo is a **circle (200×200, border-radius 50%)**;
    everything else is square (`border-radius: 0`).
  - Shadows: top bar `0 3px 10px 2px rgba(0,0,0,0.15)`; featured carousel
    `0 0 10px 3px rgba(0,0,0,0.15)`.
  - Hero gradient overlay: `linear-gradient(to top, rgba(0,0,0,0.7) 0%,
rgba(0,0,0,0.01) 90%, transparent)` on the bottom half.
- **Visual design (from screenshot + live view):** clean white food-blog
  aesthetic; big food photography with dark-gradient overlay + white serif
  titles in the hero/featured sliders; terracotta `#e59f80` accents for dates,
  categories and interactive hovers; **wavy divider lines** between blog posts
  and around widgets (organic food theme); script wordmark logo and a
  script signature under the About photo; serif (Merriweather) titles vs
  uppercase Poppins meta labels.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/crumb-<n>/<w>/<h>`); icons → lucide-react (social brand
  icons as inline SVG per repo rule); Merriweather + Poppins + Dancing Script
  via one Google Fonts `<link>` in the root layout; no assets copied. Copy
  paraphrased but same content kinds (post titles, bylines, widget headings,
  tag words, footer text).

Crumb lives in `apps/crumb` and uses shared components from `packages/ui`
(`cn`).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                                                      |
| --------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#e59f80` | live sheet paints it ×38 — `background-color` on `.preloader .circle-preloader .foode-preloader span`; style.css (50,706 B, sha256 d4ed99ba9865) · <https://preview.colorlib.com/theme/foode/> |

Recorded so the palette is machine-readable: the prep already states this colour in its design notes, and this row carries the same value with the live-sheet evidence.

## Requirements

### Requirement: Top bar and navigation

The system SHALL render a top header with a search form, social icons, a
centered wordmark logo, and a main navigation bar.

#### Scenario: Top bar content

- **GIVEN** the Crumb page is rendered
- **WHEN** the page loads
- **THEN** the top bar SHALL show a search input with placeholder text
  ("Search and hit enter...") and a search icon button
- **AND** the top bar SHALL show a row of social icons (Facebook, Twitter,
  Google Plus, LinkedIn, Instagram, Vimeo, YouTube)
- **AND** the top bar SHALL sit on a white background with a soft drop shadow

#### Scenario: Logo and navigation

- **GIVEN** the Crumb page is rendered
- **WHEN** the header is displayed
- **THEN** a centered "Crumb" wordmark logo SHALL appear above the nav
- **AND** the nav SHALL show links Home, Pages, Categories, Travel, About, and
  Contact in uppercase letter-spaced text
- **AND** the nav SHALL collapse into a mobile menu button on narrow viewports
  whose menu closes when a link is chosen

### Requirement: Hero slider

The system SHALL render a full-width hero carousel of blog-post slides.

#### Scenario: Hero slide content

- **GIVEN** the Crumb page is rendered
- **WHEN** the hero section is displayed
- **THEN** each slide SHALL show a full-width photo (480px tall, 400px on
  mobile) with a dark gradient fading up from the bottom
- **AND** each slide SHALL show an uppercase date/category label and a large
  white serif post title anchored bottom-left
- **AND** the hero SHALL cycle through its slides with prev/next controls
  that wrap around

### Requirement: Featured posts carousel

The system SHALL render a "featured posts" carousel with numbered indicators.

#### Scenario: Featured carousel

- **GIVEN** the Crumb page is rendered
- **WHEN** the featured posts section is displayed
- **THEN** the section SHALL show a large carousel image with the post
  date/category and title overlaid bottom-left
- **AND** the section SHALL show a numbered indicator list (01–05) with the
  corresponding post titles on a warm off-white panel
- **AND** selecting an indicator SHALL switch the featured post and mark it
  `aria-pressed`

### Requirement: Blog post list

The system SHALL render the main blog feed with five posts and pagination.

#### Scenario: Post card layout

- **GIVEN** the Crumb page is rendered
- **WHEN** the blog list is displayed
- **THEN** each post SHALL show a thumbnail beside a content block:
  uppercase terracotta date/category, serif title, "by Author"
  italic byline with view and comment counts, a short excerpt, and a
  "Continue Reading" link
- **AND** consecutive posts SHALL be separated by a wavy divider line

#### Scenario: Pagination

- **GIVEN** the Crumb page is rendered
- **WHEN** the blog list bottom is reached
- **THEN** pagination SHALL show "Newer" and "Older" buttons

### Requirement: Sidebar widgets

The system SHALL render a sidebar with About, Subscribe & Follow, Latest
Posts, Newsletter, and Popular Tags widgets.

#### Scenario: About widget

- **GIVEN** the Crumb page is rendered
- **WHEN** the sidebar is displayed
- **THEN** the About widget SHALL show a 200px circular photo, a script-style
  author signature, and a short bio paragraph

#### Scenario: Subscribe & Follow widget

- **GIVEN** the Crumb page is rendered
- **WHEN** the sidebar is displayed
- **THEN** the Subscribe & Follow widget SHALL show a row of social icons

#### Scenario: Latest Posts widget

- **GIVEN** the Crumb page is rendered
- **WHEN** the sidebar is displayed
- **THEN** the Latest Posts widget SHALL list 5 recent posts, each with a
  small thumbnail, a serif title, and a byline date

#### Scenario: Newsletter widget

- **GIVEN** the Crumb page is rendered
- **WHEN** the sidebar is displayed
- **THEN** the Newsletter widget SHALL show an email input (light-gray
  `#f2f4f5` background) and a terracotta square submit button with a
  paper-plane icon
- **AND** submitting the form SHALL NOT navigate away (prevented default) and
  SHALL show a confirmation message

#### Scenario: Popular Tags widget

- **GIVEN** the Crumb page is rendered
- **WHEN** the sidebar is displayed
- **THEN** the Popular Tags widget SHALL show uppercase tag chips (e.g.
  Creative, Unique, Template, Photography, Travel, Lifestyle, Food, Idea) on
  light-gray `#ebebeb` chips

### Requirement: Instagram strip

The system SHALL render an Instagram section with six square photo tiles.

#### Scenario: Instagram section

- **GIVEN** the Crumb page is rendered
- **WHEN** the Instagram section is displayed
- **THEN** the section SHALL show the heading "Follow Us On Instagram" with an
  @crumbblog handle
- **AND** the section SHALL show a row of 6 square photo tiles

### Requirement: Footer

The system SHALL render a footer with labeled social links and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the Crumb page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL show labeled social links (Facebook, Twitter,
  Google Plus, LinkedIn, Instagram, Vimeo, YouTube) in a row
- **AND** the footer SHALL show a centered copyright line (current year, "All
  rights reserved", "made with ♥" credit)
- **AND** the footer SHALL link `https://www.componentdock.com/` branded
  "Component Dock"

### Requirement: Page composition and metadata

The system SHALL compose the sections in one static-exportable page and
declare page metadata from the root layout.

#### Scenario: Composition and metadata

- **GIVEN** the Crumb page is rendered
- **WHEN** the page loads
- **THEN** the landmarks SHALL appear in order: header (banner), hero,
  featured, blog grid with sidebar, Instagram strip, footer (contentinfo)
- **AND** the root layout SHALL export `metadata` with title "Crumb — Food
  Blog" and a description naming Crumb and Next.js
- **AND** the root layout SHALL load Merriweather + Poppins + Dancing Script
  from Google Fonts with `display=swap`
- **AND** `npm run build` SHALL produce a static export (`out/index.html`)
  containing the rendered section seeds

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/crumb/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/crumb/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `export const metadata` in
   `src/app/layout.tsx` (title "Crumb — Food Blog", description from the
   twin's `index.html` with "React" → "Next.js").
2. Vite `index.html` Google Fonts `<link>` → the root layout's `<head>`.
3. `<a href>` internal anchors stay plain anchors (single page, hash links —
   no router involved); no `next/link` needed since there are no routes.
4. Components with state (`Header`, `HeroSlider`, `FeaturedCarousel`,
   `Sidebar`) carry `'use client'`; `BlogList`, `Footer`, `InstagramStrip`,
   `WavyDivider`, `BrandIcon` and `data.ts` stay server components.
5. Tailwind tokens move from the Vite `src/index.css` to
   `src/app/globals.css` (`@import 'tailwindcss'` + `@source` lines for
   `packages/ui`, `@theme` block unchanged values).
6. `new Date().getFullYear()` in `Footer` runs at build time under static
   export — acceptable for a static demo (same value the twin renders at
   runtime in the test year).
7. Testing setup: vitest + Testing Library with `oxc.jsx.runtime:
automatic` (the app tsconfig keeps `"jsx": "preserve"` for Next).
8. `scripts/verify-app.sh crumb` runs tsc, eslint, 100%-coverage vitest and
   the static-export build as the single gate.
9. Package name `@free-nextjs-templates/crumb`; `cn` imported from
   `@free-nextjs-templates/ui`.

## Verification checklist

- [ ] `npx openspec validate --specs` passes
- [ ] `apps/crumb` created from a blog/landing app pattern, package renamed to
      `@free-nextjs-templates/crumb`
- [ ] TDD: tests written first (red), then implementation (green)
- [ ] 100% coverage lines/functions/branches/statements
      (`bash scripts/verify-app.sh crumb`)
- [ ] Brand terracotta `#e59f80` + ink `#191919` + muted `#a6a6a6` in
      `@theme`; Merriweather (headings) + Poppins (body) + Dancing Script
      (wordmark/signature) via one Google Fonts link in the root layout
- [ ] Section order matches the original 1:1 (see Design reference)
- [ ] Wavy divider between blog posts; circular About photo; square buttons
      and chips (radius 0) — only the About photo is rounded
- [ ] Hero + featured carousels implemented with slide switching and
      accessible controls (aria-labels / aria-pressed)
- [ ] Placeholder images via `picsum.photos/seed/crumb-<n>/<w>/<h>`; no assets
      copied; social brand icons as inline SVG
- [ ] Footer links `https://www.componentdock.com/` branded "Component Dock"
- [ ] Static export: `npm run build` produces `out/index.html` with the title
      and rendered `crumb-*` seeds
- [ ] PR/commit description: source template, preview URL, design tokens,
      what differs
- [ ] After merge: TEMPLATES.md `[~]` → `[x]`
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
