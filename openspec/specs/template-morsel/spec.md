# Template: Morsel (Bona)

## Purpose

Morsel is a single-page blog/magazine landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "Bona" template in TEMPLATES.md (lines 252 and 1530 —
Blog and Food Drinks categories), built under a different name with the
monorepo stack: Next.js (static export) + React 19 + Tailwind CSS 4 +
TypeScript. The React pipeline's `morsel` app
(`/root/free-react-templates/apps/morsel`) is the primary reference —
this port follows it section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Bona" — food blog/magazine template
  (source: https://colorlib.com/wp/template/bona/).
- **Live preview:** `https://preview.colorlib.com/theme/bona/` —
  secondary reference only (the React twin's spec records the token
  extraction from it); the React twin is the authoritative
  section-by-section source.
- **Section order (1:1, as implemented by the React twin):**
  1. Navbar (`header`, sticky): white bar with soft shadow — text
     brand "Morsel" → `#home` on the left; a desktop nav landmark
     labelled "Primary" listing Home / Categories / Features as
     uppercase same-page anchors (`#home` / `#categories` /
     `#features`), each `border-r`-divided, hover `bg-gray-100` +
     brand text; on the right a rounded search input (sr-only label
     "Search", placeholder "Type of search") plus an aria-labelled
     magnifier button. The desktop nav is hidden below `md` (the
     twin has no hamburger).
  2. Slider: a `role="img"` decorative banner strip
     (`aria-label="Decorative banner"`, `h-[300px]` full width) with a
     seeded picsum background image (`morsel-banner`, 1920×300) and no
     text content.
  3. Blog area (`#blog`, `bg-blog-bg`): four grid rows of white cards
     (shadow `0 0 5px rgba(0,0,0,0.1)`):
     - 3 normal cards — 640×400 image (max-height 200px), a circular
       avatar pulled up `-mt-10` over the image bottom (70px, 7px
       white border), a centered title linking `#blog`, and the stats
       meta bar;
     - 1 extra-big split card (`sm:grid-cols-2 lg:col-span-2`: image
       half + info half with uppercase category tag, title, excerpt,
       author row — 40px avatar + author + date — and the stats bar)
       beside 1 extra-medium card (same info, full-width under its
       640×360 image);
     - 2 more normal cards + 1 extra-small card (compact 640×300
       image, title, stats bar);
     - 1 extra-big card beside 1 extra-small card;
     - a centered "Load More" link (`bg-peri`, uppercase, hover lift
       - big shadow) → `#blog`.
         The stats bar is a 3-column divided `#EDF3F3` strip
         (Heart likes / MessageCircle comments / Eye views).
  4. Footer (`bg-white`): 3 columns — brand ("Morsel" → `#home`,
     "Morsel @ 2026. All rights reserved.", "Designed by Component
     Dock" credit → `https://www.componentdock.com/`, five 40px round
     `bg-brand` social buttons with inline-SVG aria-labelled brand
     icons: Facebook / Twitter / Instagram / Vimeo / Pinterest) ·
     "Categories" nav (`aria-label="Footer categories"`, 6 uppercase
     links Beauty / Health / Music / Sport / Design / Travel in a
     2-column grid) · "Subscribe" (zod-validated email form:
     invalid → `role="alert"` "Please enter your email" / "Please
     enter a valid email", valid → `role="status"` "Thanks! You are
     subscribed to the Morsel newsletter." and the input clears;
     editing after an error clears it; envelope icon round submit
     button).
- **Design tokens (`@theme`, measured by the React twin):** brand
  `#498bf9` (link/button hover, footer social circles), peri
  `#c3d8f5` (Load More background), blog-bg `#edf3f3` (body, blog
  area, meta bars), input-bg `#f5f7f6` (search + subscribe inputs),
  ink `#444444` (text). Fonts: Roboto (300/400/500, `--font-sans`)
  - Maven Pro (400/500/600, `--font-display`) via Google Fonts
    `<link>`; `body` base rule background `#edf3f3`, color `#444444`,
    font-weight 300. No dark mode in the twin → no
    `@custom-variant dark`.
- **Recreation decisions (from the twin):** seeded picsum
  placeholders (banner `morsel-banner`, 5 normal posts
  `morsel-normal-1…5`, 5 avatars `morsel-avatar-1…5`, 2 big
  `morsel-big-1/2`, 1 medium `morsel-medium-1`, 2 small
  `morsel-small-1/2`); lucide-react icons (Search, Heart,
  MessageCircle, Eye, Mail) with inline-SVG social brand icons; no
  assets copied; same-page `#` anchors throughout.

Morsel lives in `apps/morsel`; it uses `zod` for the subscribe form
(as the twin does) and needs no `packages/ui` helpers (the twin
imports none).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky white navigation bar with the site
name, a primary anchor menu and a search input.

#### Scenario: Navbar content

- **GIVEN** the Morsel page is rendered
- **WHEN** the page loads
- **THEN** the banner SHALL show the "Morsel" brand link to `#home`
- **AND** the primary nav landmark SHALL list the links Home,
  Categories and Features as same-page anchors
- **AND** the navbar SHALL show a search input with placeholder "Type
  of search" and an aria-labelled Search button

#### Scenario: Navbar styling

- **GIVEN** the navbar is rendered
- **WHEN** the page loads
- **THEN** it SHALL have a white background with a soft shadow
- **AND** the nav links SHALL be separated by thin vertical dividers
  and turn brand-blue with a light-grey background on hover

### Requirement: Slider banner

The system SHALL render a full-width banner strip below the navbar
with a background image and no text content.

#### Scenario: Banner display

- **GIVEN** the page is rendered
- **WHEN** the banner area is displayed
- **THEN** it SHALL be a `role="img"` strip approximately 300px tall
  labelled "Decorative banner" with a seeded background image
- **AND** it SHALL contain no heading or text

### Requirement: Blog post grid

The system SHALL render a blog area on a `#EDF3F3` background
containing a grid of post cards in four variants — normal, extra-big,
extra-medium and extra-small — plus a Load More button.

#### Scenario: Normal post card

- **GIVEN** the blog area is rendered
- **WHEN** a normal post card is displayed
- **THEN** it SHALL show a post image (max-height 200px), a circular
  avatar overlapping the image bottom, a centered post title linking
  `#blog`, and a bottom meta bar
- **AND** the meta bar SHALL show three stats — likes, comments and
  views (e.g. 57 / 6 / 138) — with icons on an `#EDF3F3` background

#### Scenario: Extra-big post card

- **GIVEN** the blog area is rendered
- **WHEN** an extra-big post card is displayed
- **THEN** it SHALL split horizontally into an image half and an info
  half
- **AND** the info half SHALL show an uppercase category tag, a title
  linking `#blog`, an excerpt paragraph, an author row (circular
  avatar, author name, publication date) and the stats meta bar

#### Scenario: Extra-medium and extra-small cards

- **GIVEN** the blog area is rendered
- **WHEN** the extra-medium card is displayed
- **THEN** it SHALL show the same content as the extra-big card with
  a full-width info area under its image
- **AND** extra-small cards SHALL show a compact image, a title
  linking `#blog` and the stats meta bar

#### Scenario: Load More button

- **GIVEN** the blog area is rendered
- **WHEN** the Load More control is displayed
- **THEN** it SHALL be a centered link to `#blog` with the `bg-peri`
  (periwinkle) background and uppercase "Load More" text
- **AND** hovering it SHALL lift the button slightly with a larger
  shadow

### Requirement: Footer

The system SHALL render a white footer with three columns: brand +
copyright + Component Dock credit + social icons, a categories link
list, and a subscribe email form.

#### Scenario: Footer brand column

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** the left column SHALL show the site name "Morsel", the
  copyright line "Morsel @ 2026. All rights reserved.", a "Designed
  by" Component Dock credit, and five circular blue social icon
  buttons (Facebook, Twitter, Instagram, Vimeo, Pinterest) with
  aria-labels

#### Scenario: Categories column

- **GIVEN** the footer is displayed
- **WHEN** the categories column is rendered
- **THEN** it SHALL show the heading "Categories"
- **AND** the footer-categories nav SHALL list the links Beauty,
  Health, Music, Sport, Design and Travel in uppercase

#### Scenario: Subscribe form

- **GIVEN** the footer is displayed
- **WHEN** the user submits the subscribe form empty
- **THEN** a `role="alert"` per-field error "Please enter your
  email" SHALL appear
- **WHEN** the user submits a non-email value
- **THEN** a `role="alert"` error "Please enter a valid email" SHALL
  appear
- **WHEN** the user submits a valid email
- **THEN** a `role="status"` success message SHALL appear and the
  input SHALL be cleared
- **AND** the form SHALL have an envelope icon submit button with an
  sr-only "Email address" label and placeholder "Enter your email"

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and export static-export-safe page metadata.

#### Scenario: Full page render

- **GIVEN** the Morsel app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  the banner and blog grid in the main landmark, and the Footer in
  the contentinfo landmark

#### Scenario: Document title and description

- **GIVEN** the Next.js app is built
- **WHEN** the `layout.tsx` metadata is read
- **THEN** `metadata.title` SHALL be "Morsel" (the React twin's
  `document.title`)
- **AND** `metadata.description` SHALL describe the template (the
  twin's `index.html` `<meta name="description">` copy, with the
  framework word adapted to Next.js)

#### Scenario: Static export

- **GIVEN** `npm run build` runs for `apps/morsel`
- **WHEN** the build completes
- **THEN** `out/index.html` SHALL be produced
- **AND** the app SHALL use only static-export-safe APIs (no
  server-only APIs, no dynamic routes, plain `<img>` with
  `images.unoptimized`)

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
under `apps/morsel/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/morsel/` (src + configs, excluding
  `.next`/`out`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `bash scripts/verify-app.sh morsel` passes (typecheck + lint +
      vitest 100% coverage + static-export build)
- [x] Section order matches the twin 1:1 (navbar → banner → blog grid
      [normal / extra-big / extra-medium / extra-small cards] → Load
      More → footer [brand / categories / subscribe])
- [x] Design tokens wired through `@theme`: brand `#498bf9`, peri
      `#c3d8f5`, blog-bg `#edf3f3`, input-bg `#f5f7f6`, ink `#444444`;
      Roboto as `--font-sans`, Maven Pro as `--font-display`; `body`
      base rule (bg `#edf3f3`, color `#444444`, weight 300) ported
- [x] Roboto (300/400/500) + Maven Pro (400/500/600) loaded via the
      twin's exact Google Fonts `<link>` in `layout.tsx` — no copied
      @font-face files
- [x] All images are seeded picsum placeholders (`morsel-banner`,
      `morsel-normal-1…5`, `morsel-avatar-1…5`, `morsel-big-1/2`,
      `morsel-medium-1`, `morsel-small-1/2`); no assets copied
- [x] Blog grid renders all four card variants (3+2 normal, 2 big, 1
      medium, 2 small = 10 articles) with the divided stats bar
- [x] Subscribe form: zod validation, alert on empty/invalid, status
      on valid, input cleared, error cleared on edit
- [x] `'use client'` on exactly 1 file (Footer — subscribe form
      state); Navbar, Slider, Blog, BrandIcon, page and layout stay
      server components
- [x] `npx openspec validate --specs` passes for this spec
- [x] README status counts regenerated after the run
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and
      the commit

## Next.js port deltas (vs. the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `useEffect(() => { document.title =
'Morsel' })` becomes the `metadata` export (`title: 'Morsel'`,
   `description` adapted from the twin's `index.html` meta description
   with "React" → "Next.js").
2. Roboto + Maven Pro are loaded with `<link>` tags in the layout
   `<head>` — the twin's exact Google Fonts URL. `next/font` is not
   used: its loader does not run under vitest.
3. All navigation is same-page `#` anchors, so no `next/navigation` /
   `next/link` is needed (plain `<a>`), exactly as in the twin.
4. `'use client'` on exactly 1 file (Footer — subscribe form state);
   `Navbar`, `Slider`, `Blog`, `BrandIcon`, `page` and `layout` stay
   server components (the twin's Navbar and Slider hold no state).
5. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (app root + `packages/ui/src`), the `@theme` tokens
   and the `@layer base` body rule ported unchanged; the twin has no
   dark mode, so no `@custom-variant dark`.
6. No `packages/ui` import needed (the twin imports none); `zod` kept
   for the subscribe form.
7. `App.test.tsx` → `page.test.tsx` (composition + attribution; the
   `document.title` assertion moves to `layout.test.tsx` against the
   `metadata` export) + the four component tests ported 1:1.
8. `src/test/setup.ts` = jest-dom + the twin's in-memory
   `localStorage` polyfill (jsdom 30 dropped Storage; the app persists
   nothing, kept for symmetry with the twin).
9. Static export validity: plain `<img>`, `images.unoptimized`, no
   server-only APIs.
10. The banner `<div role="img">` uses a CSS background image (as the
    twin) — no `<img>` element, so no Next image handling at all.
