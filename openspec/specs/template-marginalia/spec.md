# Template: Marginalia (Blog)

## Purpose

Marginalia is a single-page personal blog template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "Blog Wordpress Themes" roundup entry in TEMPLATES.md
(Blog category, line 250), built under a different name with the monorepo
stack: Next.js (static export) + React 19 + Tailwind CSS 4 + TypeScript.
The React pipeline's `marginalia` app
(`/root/free-react-templates/apps/marginalia`) is the primary reference —
this port follows it section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Blog Wordpress Themes" — a blog-themes
  ROUNDUP/listicle page, not a single free template
  (source: https://colorlib.com/wp/template/blog-wordpress-themes/; the
  article is "37 Best WordPress Blog Themes (Free & Premium) 2026").
  All demo links on that page are third-party affiliate links; there is
  no hosted free template behind this slug.
- **Live preview UNREACHABLE:** `https://preview.colorlib.com/theme/blog-wordpress-themes/`
  returned HTTP 404 and the slug is absent from the preview product
  list. Per `docs/replication.md`, the design is reconstructed from the
  TEMPLATES.md screenshot (`blog-templates.jpg`, 1200×904) as the sole
  visual reference — the screenshot depicts a third-party blog theme
  featured in the roundup; we recreate the VISUAL DESIGN shown (dark
  header, dark photo hero with serif-italic accent, alternating
  horizontal post cards, floating share rail) under the new name
  "Marginalia" and do NOT copy that theme's assets or name.
- **Section order (1:1, as implemented by the React twin):**
  1. Navbar: sticky charcoal bar — search trigger icon on the LEFT,
     centered thin white "Marginalia" wordmark (letterspaced
     `tracking-[0.35em]`), dark-mode toggle + hamburger on the RIGHT;
     clicking search reveals a full-width dark strip with a search input
     ("Search...") and a close button; the hamburger opens a mobile menu
     (Home / About / Blog / Contact) that closes on link click; the dark
     toggle flips `.dark` on `<html>` and persists to
     `localStorage['marginalia:dark']`.
  2. Hero (`#home`): `min-h-[90vh]` full-bleed seeded photo
     (`marginalia-hero`, 1600×900) with a `bg-charcoal/60` overlay and a
     centered white h1 "My personal journey for _inspiration_" where the
     accent word is italic serif (Playfair Display). No CTA button.
  3. Blog feed (`#blog`): white section with 4 alternating horizontal
     post cards (`md:grid-cols-2`, every other card mirrored via
     `md:order-2`/`md:order-1`): photo left/right, uppercase meta row
     ("by <author> · <date>"), h2 title, excerpt, uppercase tags row +
     MessageCircle comment count.
  4. Share rail: fixed right-edge vertical rail (`hidden md:flex`) with
     4 social icon links (Facebook / Twitter / Instagram / Pinterest,
     inline-SVG `BrandIcon`, aria-labelled "Share on …") plus a
     back-to-top ArrowUp link.
  5. Footer: charcoal — centered "Marginalia" wordmark, nav links,
     social icon list, dark bar with "Copyright © 2026 Marginalia. All
     rights reserved.", then the Component Dock credit line →
     `https://www.componentdock.com/`.
- **Design tokens (`@theme`, measured by the React twin):** charcoal
  `#141414` (header bar, hero overlay, footer), ink `#222222`
  (headings, body), meta `#9b9b9b` (byline, tags, icons), description
  `#6b6b6b` (excerpts). Monochrome editorial scheme — the only "accent"
  is the italic serif hero word. Fonts: Montserrat (thin sans — logo,
  headlines, meta) + Playfair Display italic (accent word) via Google
  Fonts `<link>`; no bundled font files.
- **Recreation decisions (from the twin):** seeded picsum placeholders
  (`picsum.photos/seed/marginalia-hero/1600/900`, card images
  `…/marginalia-post-<n>/800/600`); lucide-react icons (Search, Menu,
  X, Moon, Sun, MessageCircle, ArrowUp) with inline-SVG social brand
  icons; same-page `#` anchors throughout; class-based dark mode via
  `@custom-variant dark`; no assets copied.

Marginalia lives in `apps/marginalia` and uses shared helpers from
`packages/ui` (`cn` in `PostCard`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a dark top navigation bar with a search icon on
the left, the site name centered, and a menu trigger on the right.

#### Scenario: Navbar content

- **GIVEN** the Marginalia page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show a search trigger icon on the left
- **AND** the site name "Marginalia" SHALL be centered in the navbar
- **AND** a dark-mode toggle and a hamburger menu trigger SHALL be shown
  on the right

#### Scenario: Search overlay

- **GIVEN** the navbar is rendered
- **WHEN** the user clicks the search trigger icon
- **THEN** a full-width search bar SHALL appear with a text input and
  the placeholder "Search..."
- **AND** clicking the close icon SHALL hide it again

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user clicks the hamburger trigger
- **THEN** a menu SHALL open listing the navigation links (Home, About,
  Blog, Contact) with `aria-expanded="true"` on the trigger
- **AND** clicking a link or the close control SHALL close it

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the preference SHALL be persisted to
  `localStorage['marginalia:dark']` ("dark" / "light") and applied on
  mount

### Requirement: Hero section

The system SHALL render a full-height hero with a background photo, a
dark overlay, and a centered headline with a serif-italic accent word.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a level-1 heading ("My personal journey for
  inspiration") centered over the background image
- **AND** the accent word "inspiration" SHALL be an `<em>` styled with
  `font-serif italic`
- **AND** the hero SHALL use a full-viewport (`min-h-[90vh]`)
  background image with a `bg-charcoal/60` overlay
- **AND** the hero SHALL NOT render a call-to-action button (matches
  the reference screenshot)

### Requirement: Blog feed

The system SHALL render a blog feed of alternating horizontal post
cards, each with a photo, meta row, title, excerpt, tags and a comments
count.

#### Scenario: Post card content

- **GIVEN** the blog feed is rendered
- **WHEN** a post card is displayed
- **THEN** it SHALL show an uppercase meta row with an author and a date
  ("by <author> · <date>")
- **AND** it SHALL show a level-2 post title and a short excerpt
- **AND** it SHALL show an uppercase comma-separated tag list
  (e.g. "CLEAR, NATURE")
- **AND** it SHALL show a speech-bubble icon with a comments count

#### Scenario: Alternating layout

- **GIVEN** the blog feed is rendered
- **WHEN** the four post cards are displayed
- **THEN** cards 1 and 3 SHALL place the photo on the left and the text
  on the right
- **AND** cards 2 and 4 SHALL mirror that layout (`md:order-2` on the
  image wrapper)

### Requirement: Share rail

The system SHALL render a fixed vertical rail of social share icons on
the right edge of the viewport.

#### Scenario: Share rail content

- **GIVEN** the page is rendered
- **WHEN** the share rail is displayed
- **THEN** it SHALL show a vertical stack of social icon links
  (Facebook, Twitter, Instagram, Pinterest)
- **AND** each icon-only link SHALL have an accessible name
  ("Share on <network>")
- **AND** a back-to-top link SHALL sit at the bottom of the rail
- **AND** the rail SHALL be fixed to the viewport and hidden below the
  `md` breakpoint

### Requirement: Footer

The system SHALL render a footer with the site name, navigation links,
social icons and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Marginalia"
- **AND** it SHALL show navigation links (Home, About, Blog, Contact)
  in a `navigation` landmark labelled "Footer"
- **AND** it SHALL show social icon links
- **AND** it SHALL show a copyright line "Copyright © 2026 Marginalia.
  All rights reserved."

### Requirement: Static export metadata

The system SHALL export page metadata for the static build and remain
valid under `output: 'export'`.

#### Scenario: Document title and description

- **GIVEN** the Next.js app is built
- **WHEN** the `layout.tsx` metadata is read
- **THEN** `metadata.title` SHALL be "Marginalia — Blog Template" (the
  React twin's `document.title`)
- **AND** `metadata.description` SHALL describe the template (same copy
  as the twin's `index.html` `<meta name="description">`, with the
  framework word adapted to Next.js)

#### Scenario: Static export

- **GIVEN** `npm run build` runs for `apps/marginalia`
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
under `apps/marginalia/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit text; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/marginalia/` (src + configs, excluding
  `.next`/`out`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `bash scripts/verify-app.sh marginalia` passes (typecheck + lint + vitest 100% coverage + static-export build)
- [x] Section order matches the twin 1:1 (navbar → search overlay →
      hero → blog feed ×4 → share rail → footer)
- [x] Design tokens wired through `@theme`: charcoal `#141414`, ink
      `#222222`, meta `#9b9b9b`, description `#6b6b6b`; Montserrat +
      Playfair Display italic as `--font-sans` / `--font-serif`
- [x] Montserrat (200/300/400/600) + Playfair Display (italic 400/500)
      loaded via Google Fonts `<link>` in `layout.tsx` — the twin's
      exact URL, no copied @font-face files
- [x] All images are seeded picsum placeholders
      (`marginalia-hero` 1600×900, `marginalia-post-1…4` 800×600); no
      assets copied from the original
- [x] Alternating feed: cards 1/3 photo-left, cards 2/4 mirrored via
      `md:order-2` / `md:order-1`
- [x] Share rail fixed right-edge, `hidden md:flex`, 4 aria-labelled
      social links + back-to-top
- [x] Dark toggle flips `.dark` on `<html>` and persists
      `localStorage['marginalia:dark']` (guarded for static-export
      prerender)
- [x] `'use client'` on exactly 1 file (Navbar) — everything else stays
      a server component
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
… })` becomes the `metadata` export (`title: 'Marginalia — Blog
Template'`, `description` adapted from the twin's `index.html` meta
   description with "React" → "Next.js").
2. Montserrat + Playfair Display are loaded with `<link>` tags in the
   layout `<head>` — the twin's exact Google Fonts URL. `next/font` is
   not used: its loader does not run under vitest.
3. All navigation is same-page `#` anchors, so no `next/navigation` /
   `next/link` is needed (plain `<a>`), exactly as in the twin.
4. `'use client'` on exactly 1 file (Navbar — search/menu/dark state +
   localStorage persistence); `Hero`, `BlogFeed`, `PostCard`,
   `ShareRail`, `Footer`, `BrandIcon`, `page` and `layout` stay server
   components.
5. The twin's `useState(() => window.localStorage.getItem(...))`
   initializer is guarded with `typeof window !== 'undefined'` (static-
   export prerender runs it on the server; key `marginalia:dark`,
   toggle/persistence/cleanup identical, no pre-hydration script).
6. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (app root + `packages/ui/src`), `@custom-variant
dark`, `@theme` tokens and both `@layer base` rules ported unchanged.
7. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `PostCard`).
8. `src/test/setup.ts` = `@testing-library/jest-dom/vitest` only (the
   twin's setup, minus the Vite-specific bits).
9. `App.test.tsx` → `page.test.tsx` (composition + attribution; the
   title assertion moves to `layout.test.tsx` against the `metadata`
   export) + the five component tests ported 1:1.
10. Static export validity: plain `<img>`, `images.unoptimized`, no
    server-only APIs.
