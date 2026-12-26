# Template: Trailhead (Blog Template)

## Purpose

Trailhead is a single-page blog/magazine template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib free "Hikers" website
template design (see TEMPLATES.md), built under a different name with the
monorepo stack: Next.js App Router + static export, React 19, Tailwind
CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Hikers" — blog / magazine template
  (source: https://colorlib.com/wp/template/hikers/). TEMPLATES.md has ONE
  copy of this item (Blog line 268).
- **Preview URL:** https://preview.colorlib.com/theme/hikers/ — HTTP 200
  (re-checked with `curl -4` this run), full rendered DOM analyzed with curl
  AND verified in a browser (title: "Hikers Blog &mdash; Colorlib Website
  Template"). Stylesheets: `css/style.css` (main), plus bootstrap.min.css,
  owl.carousel.min.css, magnific-popup.css, jquery-ui.css,
  bootstrap-datepicker.css, aos.css, flaticon.css, icomoon. Fonts: Google
  Fonts **Muli 300/400/700/900** (the source also links Playfair Display
  but never uses it — the recreation loads Muli only, matching the React
  twin). Cross-checked against the TEMPLATES.md screenshot
  (`hikers-free-template.jpg`) — designs match. The demo brands itself
  "Hikers"; our recreation uses the NEW name **Trailhead**.
- **Primary reference:** the React twin `/root/free-react-templates/apps/trailhead`
  — this Next.js app is a section-for-section port of its `App.tsx` DOM tree
  (no react-router in this app, single hash-linked page; the Vite
  `document.title` effect becomes `metadata`, `index.html` becomes the root
  layout's `<head>`).
- **Section order (1:1):** Header (row 1: bold black "Trailhead" wordmark
  left, 3 circular black social icons + hamburger toggle right; row 2:
  centered nav under a top border — Homepage (active blue), Lifestyle,
  Inspiration dropdown (Architect, Minimal, Interior, Furniture with a 2px
  brand-blue top border), Technology, Latest; slide-in mobile menu over a
  dimmed backdrop with close button, nav links, 4 sub-links and socials) →
  Hero slider (2 slides, 420/560px photo with `bg-black/60` overlay, chip +
  white serif title (3xl→5xl) + 30px round author avatar byline, 50px round
  prev/next wrap-around arrows) → Featured strip (`pt-5`, bordered box: 3
  columns of 110px rounded thumb + colored chip + bold serif title, thumb
  fades to 50% on hover) → Retro layout (`md:grid-cols-12`: left col-span-5
  one tall 400px card; right col-span-7 one 300px medium card + two 220px
  cards side by side — each with bottom-up gradient, chip, white serif
  title, `white/50` date) → Popular Posts (heading + left large card with
  rounded photo, chip, 24px title, avatar byline, excerpt; right 3 compact
  rows with 150×120 thumb on the right, chip, 18px title, date, excerpt,
  thumb fades on hover) → Category columns ×4 (Sports / Travel / Lifestyle /
  Nature: heading + grey "View All" pill, one large card, 3 small rows with
  100×70 thumb) → Footer (`bg-footer #333333`: About Us + Quick Menu two
  link columns + Subscribe form (input + blue submit → `role="status"`
  confirmation) + Connect With Us 5 social circles + footer photo + copyright
  bar; "More templates at Component Dock" → `https://www.componentdock.com/`).
- **Design tokens extracted from the live preview CSS (`css/style.css`):**
  - Brand **blue `#2f89fc`** (13 uses) — active nav link, nav hover,
    dropdown top border (2px), subscribe button; darker hover **`#046df4`**.
  - Ink **`#000`** — nav links (weight 700), headings, post titles, logo,
    social-icon circle backgrounds; dropdown link text `#343a40`.
  - Body text default gray (`#808080`, weight 300, lh 1.7); entry body
    **`#666666`**; post-meta dates/byline **`#b3b3b3`**.
  - Light surfaces: white page + navbar; **`#edf0f5`** (dropdown hover bg,
    borders); **`#d9d9d9`** view-all-btn bg (hover **`#bfbfbf`**).
  - Category chips: Nature **`#28a745`**, Travel **`#dc3545`**, Lifestyle
    **`#ffc107`**, Sports **`#007bff`** — all `text-white`, uppercase,
    letter-spacing .2em, weight 700, 10px, padding 2px 10px.
  - Footer: bg **`#333333`**; headings white; links **`#999999`** (hover
    white); paragraph text **`#737373`**; top border rgba(255,255,255,0.1).
  - Fonts: **"Muli", sans-serif** everywhere (body 300; nav/headings 700;
    logo 900).
  - Radii: 4px on chips, cards, view-all, rounded images; 50% circles only
    for social icons (30px), author avatars (30px) and slider arrows
    (50px).
- **Visual design (from screenshot):** clean white magazine/blog layout —
  bold black "Hikers" wordmark top-left, three small black circular social
  icons top-right, centered nav row under a border-top; full-width hero
  slider with dark overlay, small green NATURE chip, large white headline,
  tiny circular author avatar byline, circular prev/next arrows; below the
  hero a bordered strip of three small thumbnail post cards with colored
  chips; then a "retro" photo-card section (one tall card + one medium +
  two small, titles bottom-left over gradient); "Popular Posts" heading with
  one large featured card and three compact rows; four category columns
  (Sports, Travel, Lifestyle, Nature) each with a grey View All pill; dark
  grey (#333) footer with white headings, two quick-menu link columns, a
  subscribe input + blue button, and five social icons. The demo copy uses
  fintech placeholder titles and author "Carrol Atkinson" — paraphrased into
  hiking/outdoor-themed post titles in the recreation (React twin already
  did this).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/trailhead-<n>/<w>/<h>`); icons → lucide-react (social
  brand icons as inline SVG per repo rule); Muli via Google Fonts `<link>`;
  no assets copied. Copy already paraphrased in the React twin — keep it
  verbatim (same content kinds: post titles, category chips, bylines,
  dates, excerpts, footer blocks).

Trailhead lives in `apps/trailhead` and uses shared components from
`packages/ui` (`cn`).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                           |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#2f89fc` | live sheet paints it ×13 — `background` on `.tags li a:hover`; style.css · <https://preview.colorlib.com/theme/hikers/> |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
live-sheet evidence.

## Requirements

### Requirement: Header and navigation

The system SHALL render a white header with a bold logo, social icon circles,
a centered navigation bar with a dropdown, and a mobile menu toggle.

#### Scenario: Logo and social icons

- **GIVEN** the Trailhead page is rendered
- **WHEN** the header is displayed
- **THEN** the header SHALL show a bold black "Trailhead" logo (weight 900,
  40px) on the left
- **AND** the header SHALL show 3 circular black social icon buttons
  (Facebook, Twitter, Instagram) on the right, turning grey on hover

#### Scenario: Navigation bar

- **GIVEN** the Trailhead page is rendered on a wide viewport
- **WHEN** the header is displayed
- **THEN** a centered navigation bar SHALL appear below the logo row,
  separated by a top border, labelled "Primary"
- **AND** the nav SHALL show links Homepage (active, brand blue), Lifestyle,
  Inspiration, Technology, and Latest in bold black text
- **AND** the Inspiration link SHALL be a button (aria-expanded) that opens
  a dropdown with sub-links Architect, Minimal, Interior, Furniture bordered
  with a 2px brand-blue top edge
- **AND** links SHALL turn brand blue `#2f89fc` on hover and for the active
  item

#### Scenario: Mobile menu toggle

- **GIVEN** the Trailhead page is rendered on a narrow viewport
- **WHEN** the hamburger toggle (aria-label "Toggle menu") is activated
- **THEN** a slide-in dialog labelled "Mobile menu" SHALL open over a
  dimmed backdrop with the nav links, the 4 sub-links and the social icons
- **AND** the close control, a nav link, or a backdrop click SHALL close it

### Requirement: Hero slider

The system SHALL render a full-width hero carousel with overlaid post content
and circular prev/next controls.

#### Scenario: Hero slide content

- **GIVEN** the Trailhead page is rendered
- **WHEN** the hero section (region "Featured stories") is displayed
- **THEN** each slide SHALL show a large background photo (420px mobile,
  560px `sm:`) with a dark overlay (rgba(0,0,0,0.6))
- **AND** each slide SHALL show a category chip, a large white serif post
  title (3xl mobile / 5xl `sm:`), and a byline with a circular 30px author
  avatar, "By <Author>", and a date
- **AND** the slider SHALL cycle through 2 slides with accessible 50px
  circular prev/next buttons (aria-labels "Previous slide"/"Next slide")
  wrapping around in both directions

### Requirement: Featured strip

The system SHALL render a bordered strip of three small featured post links.

#### Scenario: Featured entries

- **GIVEN** the Trailhead page is rendered
- **WHEN** the featured strip (region "Featured posts") below the hero is
  displayed
- **THEN** the strip SHALL show 3 columns, each a small post link with a
  110px rounded thumbnail, a colored category chip (Travel red, Lifestyle
  amber, Nature green), and a short bold serif title
- **AND** the thumbnail SHALL fade to half opacity on hover

### Requirement: Retro layout

The system SHALL render a photo-card section with one tall card, one medium
card, and two small cards, each with overlaid text.

#### Scenario: Retro photo cards

- **GIVEN** the Trailhead page is rendered
- **WHEN** the retro layout section (region "Photo highlights") is displayed
- **THEN** the left column SHALL show one tall photo card (400px) with a
  bottom-up gradient overlay, a category chip, and bottom-left white serif
  title (26px) with a date
- **AND** the right column SHALL show one medium photo card (300px) and two
  smaller cards (220px) side by side, each with a chip, a white title (18px
  / 16px), and a date
- **AND** the date text SHALL be semi-transparent white (white/50)

### Requirement: Popular Posts

The system SHALL render a "Popular Posts" section with one large featured
post and three compact post rows.

#### Scenario: Featured post and rows

- **GIVEN** the Trailhead page is rendered
- **WHEN** the Popular Posts section is displayed
- **THEN** the section SHALL show the heading "Popular Posts" in bold serif
- **AND** the left column SHALL show a large post card (rounded photo, chip,
  24px bold serif title, author byline with 30px avatar, date, and excerpt)
- **AND** the right column SHALL show 3 compact rows, each with a 150×120
  rounded thumbnail on the right, and on the left a chip, an 18px bold
  serif title, a date, and a short excerpt
- **AND** the row thumbnails SHALL fade to half opacity on hover

### Requirement: Category columns

The system SHALL render four category columns (Sports, Travel, Lifestyle,
Nature), each with a heading, a View All button, one large post, and three
small posts.

#### Scenario: Category column content

- **GIVEN** the Trailhead page is rendered
- **WHEN** the category columns section (region "Categories") is displayed
- **THEN** the section SHALL show 4 equal columns headed Sports, Travel,
  Lifestyle, and Nature in bold serif
- **AND** each column SHALL show a grey "View All" pill button (bg
  `#d9d9d9`, 12px bold, radius 4px, hover `#bfbfbf`) aligned right of the
  heading — 4 in total
- **AND** each column SHALL show one large post card (rounded image, chip,
  24px title, byline, excerpt) followed by 3 small post rows (100×70
  thumbnail, chip, 16px bold title, date)
- **AND** the category chips SHALL be colored per column: Sports blue
  `#007bff`, Travel red `#dc3545`, Lifestyle amber `#ffc107`, Nature green
  `#28a745`

### Requirement: Footer

The system SHALL render a dark footer with About Us text, Quick Menu links, a
Subscribe form, social links, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the Trailhead page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL have a dark background (`#333333`) with white
  headings
- **AND** the About Us block SHALL show the Trailhead description paragraph
- **AND** the Quick Menu block SHALL show two link columns (About Us,
  Advertise, Careers, Subscribes and Travel, Lifestyle, Sports, Nature)
- **AND** the Subscribe block SHALL show an email input (placeholder "Email
  address", required) and a blue "Subscribe" submit button
- **AND** submitting the Subscribe form SHALL NOT navigate away (prevented
  default) and SHALL show a `role="status"` confirmation ("Thanks for
  subscribing!")
- **AND** the Connect With Us block SHALL show 5 social icon links (Facebook,
  Twitter, Instagram, RSS, Email)

#### Scenario: Copyright bar

- **GIVEN** the Trailhead page is rendered
- **WHEN** the footer bottom is displayed
- **THEN** the copyright bar SHALL show the current year, "All rights
  reserved", and the credit line "This template is made with ♥ by Component
  Dock"
- **AND** the footer SHALL link `https://www.componentdock.com/` branded
  "Component Dock" ("More templates at Component Dock")

### Requirement: Page composition and metadata

The system SHALL compose the sections in one static-exportable page and
declare page metadata from the root layout.

#### Scenario: Composition and metadata

- **GIVEN** the Trailhead page is rendered
- **WHEN** the page loads
- **THEN** the landmarks SHALL appear in order: header (banner), hero
  (region "Featured stories"), featured strip, retro layout, popular posts,
  category columns, footer (contentinfo), inside `main`
- **AND** the root layout SHALL export `metadata` with title "Trailhead —
  Hiking Blog" and a description naming Trailhead and Next.js
- **AND** the root layout SHALL load Muli (300, 400, 700, 900) from Google
  Fonts with `display=swap`
- **AND** `npm run build` SHALL produce a static export (`out/index.html`)
  containing the title, the Component Dock credit and the rendered
  `trailhead-*` seeds

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/trailhead/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/trailhead/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `export const metadata` in
   `src/app/layout.tsx` (title "Trailhead — Hiking Blog", description from
   the twin's `index.html` with "React" → "Next.js").
2. Vite `index.html` Google Fonts `<link>` (Muli 300/400/700/900) → the
   root layout's `<head>`; the source's unused Playfair Display link is not
   loaded (the twin doesn't either).
3. `<a href>` internal anchors stay plain anchors (single page, hash links —
   no router involved); no `next/link` needed since there are no routes.
4. Components with state (`Header`, `HeroSlider`, `Footer`) carry
   `'use client'`; `Chip`, `BrandIcon`, `FeaturedStrip`, `RetroLayout`,
   `PopularPosts`, `CategoryColumns`, `page` and `layout` stay server
   components.
5. Tailwind tokens move from the Vite `src/index.css` to
   `src/app/globals.css` (`@import 'tailwindcss'` + `@source` lines for the
   app root and `packages/ui`, `@theme` block values unchanged).
6. `footerCredit` becomes "This template is made with ♥ by Component Dock"
   (the twin credits its own monorepo); the twin's "More templates at
   Component Dock" link stays.
7. `new Date().getFullYear()` in `Footer` runs at build time under static
   export — acceptable for a static demo.
8. Testing setup: vitest + Testing Library with `oxc.jsx.runtime:
   automatic` (the app tsconfig keeps `"jsx": "preserve"` for Next).
9. `scripts/verify-app.sh trailhead` runs tsc, eslint, 100%-coverage vitest
   and the static-export build as the single gate.
10. Package name `@free-nextjs-templates/trailhead`; `cn` imported from
    `@free-nextjs-templates/ui`.

## Verification checklist

- [x] `npx openspec validate --specs` passes
- [x] `apps/trailhead` created from the savor app pattern, package renamed
      to `@free-nextjs-templates/trailhead`
- [x] TDD: tests written first (red), then implementation (green)
- [x] 100% coverage lines/functions/branches/statements
      (`bash scripts/verify-app.sh trailhead`)
- [x] Brand blue `#2f89fc` + ink `#000` + entry `#666666` + meta `#b3b3b3`
      in `@theme`; Muli (300/400/700/900) via one Google Fonts link in the
      root layout
- [x] Section order matches the original 1:1 (see Design reference)
- [x] Category chips colored per category (Sports `#007bff`, Travel
      `#dc3545`, Lifestyle `#ffc107`, Nature `#28a745`), uppercase,
      letter-spaced, radius 4px
- [x] Retro layout cards with gradient overlays and bottom-left titles;
      hentry radius 4px
- [x] Radii: 4px on chips/cards; 50% circles only for social icons, author
      avatars, and slider arrows
- [x] Hero slider implemented with slide switching and accessible
      wrap-around controls (aria-labels); dark overlay + chip + white title
      + avatar byline
- [x] Footer `#333333` with white headings, two quick-menu columns,
      subscribe form (prevented default + `role="status"` confirmation), 5
      social icons, copyright bar
- [x] Placeholder images via `picsum.photos/seed/trailhead-<n>/<w>/<h>`;
      no assets copied; social brand icons as inline SVG
- [x] Footer links `https://www.componentdock.com/` branded "Component Dock"
- [x] Static export: `npm run build` produces `out/index.html` with the
      title, the credit and rendered `trailhead-*` seeds
- [x] Commit description: source template, preview URL, design tokens, what
      differs
- [x] After merge: TEMPLATES.md Hikers (line 268) `[~]` → `[x]`
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
