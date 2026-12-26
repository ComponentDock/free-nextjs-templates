# Template: Savor (Food Magazine Blog Template)

## Purpose

Savor is a single-page food-magazine template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib free "Foodeiblog" website
template design (see TEMPLATES.md), built under a different name with the
monorepo stack: Next.js App Router + static export, React 19, Tailwind
CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Foodeiblog" — food blog / magazine template
  (source: https://colorlib.com/wp/template/foodeiblog/). TEMPLATES.md has TWO
  copies of this item (Blog line 267, Food Drinks line 1866) — mark BOTH when
  done.
- **Preview URL:** https://preview.colorlib.com/theme/foodeiblog/ — HTTP 200,
  full rendered DOM analyzed (title: "Foodeiblog | Template"); stylesheets
  `css/style.css` (main) plus bootstrap/owl/slicknav helpers. Fonts are
  self-hosted in the demo via `/cf-fonts/` (Nunito Sans 300–800 + Unna
  400/700); our recreation loads them from Google Fonts instead.
  Cross-checked against the TEMPLATES.md screenshot
  (`foodeiblog-free-template.jpg`) — designs match. The demo brands itself
  "foodeiblog"; our recreation uses the NEW name **Savor**.
- **Primary reference:** the React twin `/root/free-react-templates/apps/savor`
  — this Next.js app is a section-for-section port of its `App.tsx` DOM tree
  (no react-router in this app, single page; the Vite `document.title` effect
  becomes `metadata`, `index.html` becomes the root layout's `<head>`).
- **Section order (1:1):** Header (top row: hamburger button, main nav HOME /
  RECIPES / DINNER / DESSERTS / PAGES with a Pages dropdown, search form,
  Subscribe button; logo row: centered serif-italic "Savor" wordmark + 6 social
  icons; slide-in mobile menu with nav + "About the author" blurb + socials +
  Subscribe) → Hero slider (4 slides, 480/633px, opacity crossfade, bottom
  dark gradient, 110×110 dark date block "08"/"Aug" + uppercase orange
  category + big serif white title + byline, round prev/next wrap-around
  arrows) → Category tiles (4 square tiles, hover overlay with name + post
  count) → content grid `lg:grid-cols-3`: Blog grid (6 posts in three
  variants — standard pic card with category + share icon, plain bordered
  card, small thumb card — each with uppercase orange date, serif title,
  excerpt, byline; centered Load More button) + Sidebar (About Me with 160px
  circular photo + "Hi every one! I'm Lena Mollein." blurb; Follow row of 6
  social icons; Featured Posts with one large + 4 small items; Categories
  list with counts; Subscribe email form → status on submit) → Footer
  (Instagram strip: 60px avatar + "@savorblog" + "128k Followers" + 6 square
  tiles; centered serif-italic wordmark + 6 social icons; copyright bar
  "© {year} Savor. All rights reserved."; "More templates at Component Dock"
  → `https://www.componentdock.com/`).
- **Design tokens extracted from the live preview CSS (`css/style.css`):**
  - Brand **orange `#f4952f`** — category labels/dates, link hovers, active
    nav underline, `.site-btn` background, subscribe button, hero label.
  - Ink **`#111111`** — headings and nav links (uppercase, weight 700);
    body text **`#444444`**; muted meta **`#888888`** (bylines, counts).
  - Light surfaces: page white `#ffffff`; **`#f5f5f5`** (footer bg);
    **`#ebebeb`** (Load More button bg); borders **`#e1e1e1`**.
  - Fonts: body/nav/meta **"Nunito Sans", sans-serif** (300–800, uppercase
    letter-spaced nav); headings/post titles **"Unna", serif** (400/700) —
    the wordmark is Unna bold italic.
  - Buttons: `.site-btn` — 13px white text, weight 800, uppercase, letter
    spacing 1px, padding 12px 24px, background `#f4952f`, hover `#111111`,
    SQUARE corners; Load More — 14px `#111111`, weight 700, uppercase,
    padding 12px 125px, background `#ebebeb`, hover orange/white.
  - Radii: square everywhere except circles — hero arrows (50×50 round,
    `rgba(0,0,0,0.3)` bg), author/avatar photos (`rounded-full`).
  - Hero: 633px desktop / 480px mobile; date block 110×110 (span 42px +
    month 24px); category label 12px uppercase orange, letter-spacing 2px;
    arrows at left/right 24px, top 50%.
- **Visual design (from screenshot):** clean white food-magazine aesthetic —
  serif-italic "Savor" wordmark; orange accents (Subscribe button, dates,
  category labels, hovers); hero slider with dark-overlay date badge and big
  serif white titles over food photography; row of four square category
  tiles; mixed-variant blog grid; About Me sidebar widget with circular
  author photo; footer Instagram strip. Serif (Unna) titles vs uppercase
  Nunito Sans meta labels.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/savor-<n>/<w>/<h>`); icons → lucide-react (social
  brand icons as inline SVG per repo rule); Nunito Sans + Unna via Google
  Fonts `<link>`; no assets copied. Copy paraphrased but same content kinds
  (post titles, categories, bylines, widget headings, subscribe form).

Savor lives in `apps/savor` and uses shared components from `packages/ui`
(`cn`).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                           |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#f4952f` | live sheet paints it ×34 — `border` on `.primary-btn`; style.css · <https://preview.colorlib.com/theme/foodeiblog/> |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
live-sheet evidence.

## Requirements

### Requirement: Header and navigation

The system SHALL render a top header with a hamburger button, a main
navigation bar, a search form, a subscribe button, a centered wordmark logo,
and a row of social icons.

#### Scenario: Top row content

- **GIVEN** the Savor page is rendered
- **WHEN** the header is displayed
- **THEN** the top row SHALL show a hamburger menu button (below `lg`) on the
  left
- **AND** the top row SHALL show main nav links Home, Recipes, Dinner,
  Desserts, and Pages in uppercase letter-spaced text on desktop
- **AND** the Pages link SHALL open a dropdown (aria-expanded toggle) with
  sub-links Categories Grid, Categories List, Single Post, About, Contact
- **AND** the top row SHALL show a search form (role `search`, placeholder
  "Search", icon submit whose submit is prevented) and an orange Subscribe
  button linking to `#subscribe`

#### Scenario: Logo row

- **GIVEN** the Savor page is rendered
- **WHEN** the header is displayed
- **THEN** a serif-italic "Savor" wordmark SHALL appear in the logo row
- **AND** a row of 6 labelled social icons (Facebook, Twitter, Pinterest,
  Instagram, Google Plus, YouTube) SHALL appear beside the logo (hidden below
  `lg`)

### Requirement: Mobile menu

The system SHALL render a slide-in mobile menu with navigation, an author
blurb, social links, and a subscribe prompt.

#### Scenario: Open and close

- **GIVEN** the Savor page is rendered
- **WHEN** the hamburger button is activated
- **THEN** a navigation landmark labelled "Mobile menu" SHALL slide in over a
  dimmed backdrop with all nav links, the "About the author" blurb, 6 social
  icons and a Subscribe link
- **AND** activating the close control SHALL remove it
- **AND** choosing a nav link or the Subscribe link from the menu SHALL close
  it

### Requirement: Hero slider

The system SHALL render a full-width hero carousel of blog-post slides with
a date badge and wrap-around controls.

#### Scenario: Slide content

- **GIVEN** the Savor page is rendered
- **WHEN** the hero section (region "Featured stories") is displayed
- **THEN** each slide SHALL show a full-width photo (633px desktop, 480px
  mobile) with a bottom-up dark gradient
- **AND** the active slide SHALL show a 110×110 dark date block (day +
  month), an uppercase orange category label, a large white serif title and
  a byline
- **AND** prev/next buttons with aria-labels SHALL cycle slides with
  wrap-around in both directions

### Requirement: Category tiles

The system SHALL render four square category tiles with hover overlays.

#### Scenario: Tiles

- **GIVEN** the Savor page is rendered
- **WHEN** the Categories section is displayed
- **THEN** it SHALL show 4 square photo tiles (Dinner, Desserts, Vegan,
  Breakfast) each linking to `#<category>`
- **AND** hovering a tile SHALL reveal the category name (serif) and the post
  count

### Requirement: Blog grid

The system SHALL render the blog feed with six posts in three visual variants
and a Load More control.

#### Scenario: Post variants

- **GIVEN** the Savor page is rendered
- **WHEN** the blog section (region "Blog posts") is displayed
- **THEN** each post SHALL show an uppercase orange date, a serif title, an
  excerpt and an uppercase byline
- **AND** "standard" posts SHALL show a 600×420 photo plus a category row
  with a share link (aria-label "Share this post")
- **AND** "plain" posts SHALL render as a bordered card without a photo
- **AND** "small" posts SHALL render as a 110px thumbnail beside the text
- **AND** a centered "Load More" button SHALL sit below the grid (hover
  orange/white)

### Requirement: Sidebar widgets

The system SHALL render a sidebar with About Me, Follow, Featured Posts,
Categories, and Subscribe widgets.

#### Scenario: About and Follow widgets

- **GIVEN** the Savor page is rendered
- **WHEN** the sidebar is displayed
- **THEN** the About Me widget SHALL show a 160px circular photo (alt names
  the author) and an italic serif blurb
- **AND** the Follow widget SHALL show a row of 6 labelled social icons

#### Scenario: Featured Posts widget

- **GIVEN** the Savor page is rendered
- **WHEN** the sidebar is displayed
- **THEN** the Featured Posts widget SHALL show one large post (photo +
  serif title + orange date) and a list of 4 small posts (70px thumb + title
  - date)

#### Scenario: Categories widget

- **GIVEN** the Savor page is rendered
- **WHEN** the sidebar is displayed
- **THEN** the Categories widget SHALL list Dinner, Desserts, Vegan and
  Breakfast with counts in parentheses, each a bordered-bottom link

#### Scenario: Subscribe widget

- **GIVEN** the Savor page is rendered
- **WHEN** the sidebar Subscribe widget is displayed
- **THEN** it SHALL show helper text plus an email input (placeholder "Enter
  your email", required) and an orange Subscribe submit button
- **AND** submitting the form SHALL NOT navigate away and SHALL replace the
  form with a `role="status"` confirmation ("Thanks for subscribing!")

### Requirement: Footer

The system SHALL render a footer with an Instagram strip, social links, a
copyright bar and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the Savor page is rendered
- **WHEN** the footer is displayed
- **THEN** the Instagram strip SHALL show a 60px round avatar, the
  "@savorblog" handle, "128k Followers" and 6 square tiles
- **AND** the footer text SHALL show the serif-italic wordmark and 6
  labelled social icons
- **AND** the copyright bar SHALL read "© {year} Savor. All rights reserved."
- **AND** the footer SHALL link `https://www.componentdock.com/` branded
  "Component Dock"

### Requirement: Page composition and metadata

The system SHALL compose the sections in one static-exportable page and
declare page metadata from the root layout.

#### Scenario: Composition and metadata

- **GIVEN** the Savor page is rendered
- **WHEN** the page loads
- **THEN** the landmarks SHALL appear in order: header (banner), hero,
  categories, blog grid + sidebar, footer (contentinfo)
- **AND** the root layout SHALL export `metadata` with title "Savor — Food
  Magazine Blog" and a description naming Savor and Next.js
- **AND** the root layout SHALL load Nunito Sans + Unna from Google Fonts
  with `display=swap`
- **AND** `npm run build` SHALL produce a static export (`out/index.html`)
  containing the rendered section seeds

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/savor/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/savor/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing
  at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `export const metadata` in
   `src/app/layout.tsx` (title "Savor — Food Magazine Blog", description from
   the twin's `index.html` with "React" → "Next.js").
2. Vite `index.html` Google Fonts `<link>` → the root layout's `<head>`.
3. `<a href>` internal anchors stay plain anchors (single page, hash links —
   no router involved); no `next/link` needed since there are no routes.
4. Components with state (`Header`, `HeroSlider`, `Sidebar`) carry
   `'use client'`; `CategoryTiles`, `BlogGrid`, `Footer`, `BrandIcon` and
   `data.ts` stay server components.
5. Tailwind tokens move from the Vite `src/index.css` to
   `src/app/globals.css` (`@import 'tailwindcss'` + `@source` lines for
   `packages/ui`, `@theme` block unchanged values).
6. `new Date().getFullYear()` in `Footer` runs at build time under static
   export — acceptable for a static demo (same value the twin renders at
   runtime in the test year).
7. Testing setup: vitest + Testing Library with `oxc.jsx.runtime:
automatic` (the app tsconfig keeps `"jsx": "preserve"` for Next).
8. `scripts/verify-app.sh savor` runs tsc, eslint, 100%-coverage vitest and
   the static-export build as the single gate.
9. Package name `@free-nextjs-templates/savor`; `cn` imported from
   `@free-nextjs-templates/ui`.

## Verification checklist

- [x] `npx openspec validate --specs` passes
- [x] `apps/savor` created from the crumb app pattern, package renamed to
      `@free-nextjs-templates/savor`
- [x] TDD: tests written first (red), then implementation (green)
- [x] 100% coverage lines/functions/branches/statements
      (`bash scripts/verify-app.sh savor`)
- [x] Brand orange `#f4952f` + ink `#111111` + body `#444444` + meta `#888888`
      in `@theme`; Nunito Sans (body/nav) + Unna (headings/wordmark) via one
      Google Fonts link in the root layout
- [x] Section order matches the original 1:1 (see Design reference)
- [x] Circular About/avatar photos; square buttons, cards and tiles (radius 0) — only the photos are rounded
- [x] Hero slider implemented with slide switching and accessible wrap-around
      controls (aria-labels)
- [x] Blog grid renders all three post variants with the share links on
      standard cards; Load More hover orange
- [x] Placeholder images via `picsum.photos/seed/savor-<n>/<w>/<h>`; no assets
      copied; social brand icons as inline SVG
- [x] Subscribe form shows `role="status"` confirmation and replaces itself
- [x] Footer links `https://www.componentdock.com/` branded "Component Dock"
- [x] Static export: `npm run build` produces `out/index.html` with the title
      and rendered `savor-*` seeds
- [x] PR/commit description: source template, preview URL, design tokens,
      what differs
- [x] After merge: TEMPLATES.md `[~]` → `[x]`
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
