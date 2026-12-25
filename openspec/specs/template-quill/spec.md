# Template: Quill (Blogger)

## Purpose

Quill is a single-page magazine/blog template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "Blogger" template in TEMPLATES.md (line 251), built
under a different name with the monorepo stack: Next.js (static export) +
React 19 + Tailwind CSS 4 + TypeScript. The React pipeline's `quill` app
(`/root/free-react-templates/apps/quill`) is the primary reference —
this port follows it section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Blogger"
  (source: https://colorlib.com/wp/template/blogger/; preview image
  `blogger-free-blogging-website-template.jpg` in TEMPLATES.md).
- **Live preview:** `https://preview.colorlib.com/theme/blogger/` —
  reachable (200); secondary reference only. The React twin is the
  authoritative section-by-section source.
- **Section order (1:1, as implemented by the React twin):**
  1. Navbar (`header`, sticky): white bar — pen-icon brand "Quill" on
     the left; desktop section links Home / News / Travel / Fashion /
     Team (uppercase, `#` anchors: Home → `#home`, others →
     `#news`/`#travel`/`#fashion`/`#team`); a "Pages" dropdown button
     (Single / Category / Search / Archive / Generic / Elements, opens
     and closes with `aria-expanded`, chevron rotates 180°); on the
     right a dark-mode toggle and a hamburger (hidden `lg:hidden`).
     The hamburger opens a mobile nav (`aria-label="Mobile"`) listing
     the section links and the page links; picking any link closes it.
     Dark toggle flips `.dark` on `<html>` and persists to
     `localStorage['quill:dark']`.
  2. Hero: `min-h-[85vh]` seeded photo (`quill-hero`, 1920×1080) under
     a `brand-gradient` overlay at 60% opacity plus a `bg-black/40`
     layer, centered white h1 "A Discount Toner Cartridge Is Better
     Than Ever."; a bottom meta bar (`border-t border-white/20
bg-black/40`) with Heart "15 Likes" + MessageCircle "02 Comments"
     on the left and avatar (`quill-avatar`, 80×80) + "Mark wiens" +
     "12 Dec, 2017 11:21 am" on the right.
  3. Category section (`#news`, white): centered h2 "Latest News from
     all categories" + lorem blurb; a 3-card grid (`md:grid-cols-3`) of
     rounded shadow cards — 4:3 seeded photo (`quill-cat-1…3`,
     800×600), black date chip "Jan 2018" top-left, title, MessageCircle
     "N Comments"; below-right, two circular controls ("Previous
     category" ChevronUp / "Next category" ChevronDown) that ROTATE the
     three cards (offset state, wrap-around).
  4. Travel section (`#travel`, soft `#f9f9ff` bg): centered h2 "Hot
     topics from Travel Section" + lorem blurb; a `md:grid-cols-2` grid
     of 4 horizontal cards — 3:2 seeded photo (`quill-travel-1…4`,
     600×400) with an ink date box overlaid top-left (big day number +
     "Jan 2018"), title and "N Comments" beside it.
  5. Fashion section (`#fashion`, white): centered h2 "Fashion News
     This Week" + lorem blurb; a `sm:grid-cols-2 lg:grid-cols-4` grid of
     4:3 cards (`quill-fashion-1…4`, 600×400) with black date chip,
     title, comment count; a pill "Load More" button that reveals the
     remaining 4 posts (`quill-fashion-5…8`) and then disappears.
  6. Team section (`#team`, soft bg): centered h2 "About Quill Team" +
     blurb; 4 portrait cards (`quill-team-1…4`, 400×500, `aspect-[4/5]`)
     with a `group-hover` brand-tinted (`bg-brand/70`) overlay showing
     name + role, plus the name/role below the image.
  7. Footer (`bg-ink`): 3 columns — "Top Products" (4 links), "Newsletter"
     (blurb + pill email form with zod validation: invalid → `role="alert"`
     "Please enter a valid email address." + `aria-invalid`, valid →
     `role="status"` "Thanks for subscribing!" and the form is replaced;
     editing clears the error) and "Instagram Feed" (2×2 grid of 4
     seeded square images, `quill-insta-1…4`, 300×300); a bottom bar
     (`border-t border-white/10`) with "Copyright © 2026 Quill. All
     rights reserved.", the build credit and 4 round social chips
     (Facebook / Twitter / Instagram / Pinterest, inline-SVG `BrandIcon`,
     aria-labelled); then the Component Dock credit line →
     `https://www.componentdock.com/`.
- **Design tokens (`@theme`, measured by the React twin):** brand
  `#69b4fd` (light blue accent), brand-deep `#8490ff` (gradient end),
  ink `#222222` (headings + footer bg), muted `#777777` (body text),
  soft `#f9f9ff` (alternate section bg), chip `#111111` (footer social
  chips); `@utility brand-gradient` = `linear-gradient(45deg, #62bdfc
0%, #8490ff 100%)` (primary button, hero overlay, footer chip hover).
  Font: Poppins (300–700) via Google Fonts `<link>`; class-based dark
  mode via `@custom-variant dark` (whole app has `dark:` variants).
- **Recreation decisions (from the twin):** seeded picsum placeholders
  (25 seeds: `quill-hero`, `quill-avatar`, `quill-cat-1…3`,
  `quill-travel-1…4`, `quill-fashion-1…8`, `quill-team-1…4`,
  `quill-insta-1…4`); lucide-react icons (PenLine, ChevronDown,
  ChevronUp, Menu, X, Moon, Sun, Heart, MessageCircle) with inline-SVG
  social brand icons; same-page `#` anchors throughout; no assets
  copied.

Quill lives in `apps/quill` and uses shared helpers from `packages/ui`
(`cn` in `Navbar`) plus `zod` for the newsletter form (as the twin does).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky white navigation bar with the brand, a
desktop section menu with a Pages dropdown, a dark-mode toggle and a
hamburger-triggered mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Quill page is rendered
- **WHEN** the page loads
- **THEN** the banner SHALL show the "Quill" brand link with a pen icon
- **AND** the desktop menu SHALL list the section links Home, News,
  Travel, Fashion and Team as same-page anchors
- **AND** a dark-mode toggle and a hamburger trigger SHALL be shown on
  the right

#### Scenario: Pages dropdown

- **GIVEN** the navbar is rendered
- **WHEN** the user clicks the "Pages" button
- **THEN** a dropdown SHALL open listing Single, Category, Search,
  Archive, Generic and Elements with `aria-expanded="true"` on the
  button
- **AND** clicking the button again SHALL close it and reset
  `aria-expanded` to `false`

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user clicks the hamburger trigger
- **THEN** a nav landmark labelled "Mobile" SHALL open listing the
  section links and the page links
- **AND** clicking any link in it SHALL close the menu

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the preference SHALL be persisted to
  `localStorage['quill:dark']` ("dark" / "light") and applied on mount
  (the static-export prerender guards the `window` read)

### Requirement: Hero section

The system SHALL render a full-height photo hero with a gradient +
black overlay, a centered headline and a bottom engagement meta bar.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a level-1 heading "A Discount Toner Cartridge
  Is Better Than Ever." centered over the seeded photo
- **AND** a `brand-gradient` layer at 60% opacity plus a `bg-black/40`
  layer SHALL sit between the image and the text
- **AND** the meta bar SHALL show "15 Likes" and "02 Comments" on the
  left and the author avatar, "Mark wiens" and "12 Dec, 2017 11:21 am"
  on the right

### Requirement: Category section

The system SHALL render a three-card category carousel whose visible
cards rotate via previous/next controls.

#### Scenario: Category cards

- **GIVEN** the category section is rendered
- **WHEN** the section is displayed
- **THEN** it SHALL show the heading "Latest News from all categories"
  and exactly 3 cards
- **AND** each card SHALL show a seeded 4:3 photo, a black "Jan 2018"
  date chip, a title and a "N Comments" line

#### Scenario: Carousel rotation

- **GIVEN** the category section is rendered
- **WHEN** the user clicks "Next category"
- **THEN** the first card SHALL become the next post in the data list
- **AND** clicking "Previous category" SHALL step back, wrapping around
  the three cards

### Requirement: Travel section

The system SHALL render a two-column grid of four travel cards with
overlaid date boxes.

#### Scenario: Travel cards

- **GIVEN** the travel section is rendered
- **WHEN** the section is displayed
- **THEN** it SHALL show the heading "Hot topics from Travel Section"
  and 4 cards
- **AND** each card SHALL show a seeded photo with an ink date box
  (day number + month), the title and a "N Comments" line

### Requirement: Fashion section

The system SHALL render a four-column fashion grid with a Load More
control that reveals the remaining posts.

#### Scenario: Initial grid

- **GIVEN** the fashion section is rendered
- **WHEN** the section is displayed
- **THEN** it SHALL show the heading "Fashion News This Week" and 4
  cards plus a "Load More" button

#### Scenario: Load More

- **GIVEN** the fashion section is rendered with 4 visible cards
- **WHEN** the user clicks "Load More"
- **THEN** all 8 posts SHALL be rendered and the button SHALL disappear

### Requirement: Team section

The system SHALL render a four-member team grid with hover overlays.

#### Scenario: Team cards

- **GIVEN** the team section is rendered
- **WHEN** the section is displayed
- **THEN** it SHALL show the heading "About Quill Team" and 4 cards
- **AND** each card SHALL show the member name twice (overlay + caption)
  and the role twice, plus a portrait image with the member's name as
  its accessible name

### Requirement: Footer

The system SHALL render a three-column dark footer with a validated
newsletter form, an Instagram grid, a bottom bar and social chips.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show "Top Products" links, the "Newsletter" column
  and the "Instagram Feed" grid with 4 images
- **AND** the bottom bar SHALL show "Copyright © 2026 Quill. All rights
  reserved." and 4 aria-labelled social links (Facebook, Twitter,
  Instagram, Pinterest)

#### Scenario: Newsletter validation

- **GIVEN** the newsletter form is rendered
- **WHEN** the user submits an invalid email address
- **THEN** a `role="alert"` message "Please enter a valid email
  address." SHALL appear and the input SHALL be `aria-invalid`
- **AND** editing the field SHALL clear the error

#### Scenario: Newsletter success

- **GIVEN** the newsletter form is rendered
- **WHEN** the user submits a valid email address
- **THEN** a `role="status"` message "Thanks for subscribing!" SHALL
  replace the form

### Requirement: Static export metadata

The system SHALL export page metadata for the static build and remain
valid under `output: 'export'`.

#### Scenario: Document title and description

- **GIVEN** the Next.js app is built
- **WHEN** the `layout.tsx` metadata is read
- **THEN** `metadata.title` SHALL be "Quill — Blog Template" (the React
  twin's `document.title`)
- **AND** `metadata.description` SHALL describe the template (same copy
  as the twin's `index.html` `<meta name="description">`, with the
  framework word adapted to Next.js)

#### Scenario: Static export

- **GIVEN** `npm run build` runs for `apps/quill`
- **WHEN** the build completes
- **THEN** `out/index.html` SHALL be produced
- **AND** the app SHALL use only static-export-safe APIs (no server-only
  APIs, no dynamic routes, plain `<img>` with `images.unoptimized`)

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
under `apps/quill/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/quill/` (src + configs, excluding
  `.next`/`out`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `bash scripts/verify-app.sh quill` passes (typecheck + lint +
      vitest 100% coverage + static-export build)
- [x] Section order matches the twin 1:1 (navbar → hero → category →
      travel → fashion → team → footer)
- [x] Design tokens wired through `@theme`: brand `#69b4fd`, brand-deep
      `#8490ff`, ink `#222222`, muted `#777777`, soft `#f9f9ff`, chip
      `#111111`; Poppins as `--font-sans`; `@utility brand-gradient`
      ported verbatim
- [x] Poppins (300/400/500/600/700) loaded via Google Fonts `<link>` in
      `layout.tsx` — the twin's exact URL, no copied @font-face files
- [x] All images are seeded picsum placeholders (25 seeds:
      `quill-hero`, `quill-avatar`, `quill-cat-1…3`, `quill-travel-1…4`,
      `quill-fashion-1…8`, `quill-team-1…4`, `quill-insta-1…4`); no
      assets copied from the original
- [x] Category carousel rotates 3 cards with wrap-around via the
      aria-labelled prev/next buttons
- [x] Fashion "Load More" reveals posts 5–8 and removes itself
- [x] Team cards show name + role twice (hover overlay + caption)
- [x] Newsletter form: zod validation, alert on invalid, status on
      submit, error cleared on edit
- [x] Dark toggle flips `.dark` on `<html>` and persists
      `localStorage['quill:dark']` (guarded for static-export prerender)
- [x] `'use client'` on exactly 4 files (Navbar, CategorySection,
      FashionSection, Footer) — Hero, TravelSection, TeamSection,
      BrandIcon, page and layout stay server components
- [x] `npx openspec validate --specs` passes for this spec
- [x] README status counts regenerated after the run
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit

## Next.js port deltas (vs. the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `useEffect(() => { document.title =
… })` becomes the `metadata` export (`title: 'Quill — Blog
Template'`, `description` adapted from the twin's `index.html` meta
   description with "React" → "Next.js").
2. Poppins is loaded with `<link>` tags in the layout `<head>` — the
   twin's exact Google Fonts URL. `next/font` is not used: its loader
   does not run under vitest.
3. All navigation is same-page `#` anchors, so no `next/navigation` /
   `next/link` is needed (plain `<a>`), exactly as in the twin.
4. `'use client'` on exactly 4 files (Navbar — menu/dropdown/dark state
   - localStorage persistence; CategorySection — carousel offset;
     FashionSection — visible-count state; Footer — newsletter form
     state); `Hero`, `TravelSection`, `TeamSection`, `BrandIcon`, `page`
     and `layout` stay server components.
5. The twin's `useState(() => window.localStorage.getItem(...))`
   initializer is guarded with `typeof window !== 'undefined'` (static-
   export prerender runs it on the server; key `quill:dark`,
   toggle/persistence/cleanup identical).
6. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (app root + `packages/ui/src`), `@custom-variant
dark`, `@theme` tokens, `@utility brand-gradient` and both
   `@layer base` rules ported unchanged.
7. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `Navbar`).
8. Footer build credit "Made with React, Tailwind & TypeScript" →
   "Made with Next.js, Tailwind & TypeScript" (the framework word the
   twin's footer names is adapted, per the metadata rule).
9. `App.test.tsx` → `page.test.tsx` (composition + attribution; the
   title assertion moves to `layout.test.tsx` against the `metadata`
   export) + the seven component tests ported 1:1.
10. Static export validity: plain `<img>`, `images.unoptimized`, no
    server-only APIs.
