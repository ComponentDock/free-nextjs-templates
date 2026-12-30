# Template: Canvas (Creative Agency)

## Purpose

Canvas is a single-page creative-agency / design-studio website template in
the free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Approach" website template (source:
https://colorlib.com/wp/template/approach/), built under a DIFFERENT name
(**Canvas** — a designer's blank surface, creative-branded) per the monorepo
naming mandate (never reuse the ColorLib source name), with the monorepo
stack: Next.js App Router (static export) + React 19 + Tailwind CSS 4 +
TypeScript.

The original is a minimal, high-contrast creative studio landing page: a
solid BLACK full-height hero (no image) with a bold Poppins-900 headline and
a 50px white circle video-play button, an asymmetric mosaic portfolio collage
that overlaps the hero's bottom edge over a black band, a plain white
three-card services row with large indigo glyph icons, a vivid INDIGO
`#3b4eda` "Blog Updates" band with a white-text carousel of post cards, a
light gray client-logos row, and a white footer with an indigo brand mark,
three link columns, a centered social-icon row, and a copyright bar. Canvas
recreates that structure 1:1 with matching layout, colors, typography, and
content types (no ColorLib assets copied).

> NAMING NOTE: the ColorLib source name "Approach" / slug `approach` is
> FORBIDDEN as the app name. **Canvas** is the new, original name — single
> lowercase word, no collision with `apps/`, `openspec/specs/` or TEMPLATES.md.
> Source slug + preview URL are recorded below.

## Design reference (replication findings)

- **Original:** ColorLib "Approach" — creative agency / studio website
  template. Category in TEMPLATES.md: **Bootstrap (216)**. THREE checklist
  rows are `- [x] **Approach**` duplicates — lines **340** (Bootstrap),
  **947** (Business) and **2044** (Interior Design) — all point to
  https://colorlib.com/wp/template/approach/. The recreation brands itself
  **Canvas** but keeps the same section structure and copy kinds.
- **Live preview DOM analyzed (verified 2026-08-09 in the React pipeline):**
  the official preview `https://preview.colorlib.com/theme/approach/` is LIVE
  — HTTP 200, title "Approach — Website Template by Colorlib". Structure
  extracted from the rendered DOM + HTML source + `css/style.css` +
  Bootstrap 4 vendor CSS + `js/main.js` behaviors. The TEMPLATES.md
  screenshot (`approach-free-template.jpg`, 1200×946) confirms the visual
  design below.
- **Visual design (live render + screenshot — match 1:1):** minimal,
  editorial, high-contrast creative-studio aesthetic. Palette: solid BLACK
  hero + white Poppins-900 headline + a single vivid INDIGO brand accent
  **`#3b4eda`** (rgb 59,78,218; 14 uses in style.css: active nav, sticky
  logo, dropdown border-top, service icons, blog band, footer logo,
  mobile-menu hover, post-link hover) + white sections + `#f8f9fa`
  light-gray bands + slate body text `#6c7b95` (Source Serif Pro, weight
  300). Typography is the signature: body = **Source Serif Pro** (serif,
  1rem, line-height 1.7, weight 300, color `#6c7b95`) while ALL headings
  h1–h5 = **Poppins** (weight 900/700, color `#000`). No images in the hero
  (plain black), no buttons except the round play glyph. The portfolio
  mosaic mixing B&W and color photos over a black band is the most
  distinctive element.
- **Section order (1:1, verified from live DOM):**
  1. **Navbar** (absolute, transparent, top 0, `padding: 1rem`,
     z-index 1999): brand left (uppercase Poppins, 1rem, white); right
     (hidden ≤991px) links **Home (active), Portfolio, About, Services,
     Blog, Contact** — 15px horizontal margin each, `padding: 20px 0`,
     color `rgba(255,255,255,.7)` (hover `#fff`); the active link is
     WHITE. Mobile (≤991px): hamburger in **indigo** + 300px white
     off-canvas panel sliding from the right (shadow
     `-10px 0 20px -10px rgba(0,0,0,.1)`; links `#212529`, hover/active
     `#3b4eda`; close = 30px X). **Sticky state:** navbar background flips
     to WHITE with shadow `4px 0 20px -5px rgba(0,0,0,.2)`; logo turns
     `#3b4eda`; links turn `#000` (active `#3b4eda`).
  2. **Hero** (solid `#000` background — NO image; height
     `calc(100vh - 196px)`, min-height 677px — mobile
     `calc(70vh - 196px)` / 600px): centered headline
     **"Creativity is a wild mind and a disciplined eye."** (Poppins,
     **4rem/64px** — 2rem mobile, line-height 1.3, weight 900, white);
     `lead` paragraph (18px, `rgba(255,255,255,.6)`); and a play button —
     a **50×50px white circle** with a small black play glyph (14px)
     opening a Vimeo lightbox (`https://vimeo.com/191947042`).
  3. **Portfolio mosaic** (light-gray section pulled UP with
     `margin-top: -5rem` over the hero's bottom edge, `position: relative;
z-index: 2`; a `:before` pseudo-element paints a **solid black
     strip** across the top 70% of the section): row 1 = 3/6/3 columns
     (bottom-aligned), row 2 = three equal 4-column cells. Each cell has
     `overflow:hidden` + `box-shadow 0 4px 40px -5px rgba(0,0,0,.4)`;
     hover → image `scale(1.05)` + black overlay at opacity .2. Seeded
     picsum photos in a mix of portrait/landscape crops.
  4. **Services** (white): 3 cards — a **64px (4rem) indigo `#3b4eda`
     glyph** (no circle, plain glyph) + `h3` (20px, weight 900, black) +
     lorem paragraph. Cards: **Interface Design**, **Product Design**,
     **Quality Results**.
  5. **Blog Updates** (background **`#3b4eda`**): heading "Blog Updates"
     (Poppins, 32px, bold, white) + white lead paragraph, then a
     **carousel of 12 post cards** (3 per view on desktop, 1 on mobile):
     thumbnail image, date **"October 18, 2019"** (white), bold 26px white
     title link, and an author row: a 60px round avatar + "by John
     Freeman" / "Thinker & Designer" in Poppins 14px white. White 10px
     round dots below, auto-rotating loop with prev/next.
  6. **Client logos** (`#f8f9fa`): 4 cells of client logos (Google,
     InVision, Nike, Microsoft). Recreate as muted gray wordmarks (text) —
     never copy the logo images.
  7. **Footer** (white): brand mark "Canvas" (**Poppins, bold, UPPERCASE,
     `#3b4eda`**) left and THREE link columns right (links
     `rgba(0,0,0,.5)` → hover black, `10px` bottom margin per li): col 1 =
     **Contact Us / hello@mydomain.com / +1 829 2293 382 / Support**;
     col 2 = **Home / Blog / Services / About Us**; col 3 = the SAME four
     links repeated (the source duplicates them — keep the duplication).
  8. **Social + copyright band:** **five centered plain social glyphs**
     (Facebook / Twitter / LinkedIn / Instagram / Skype — `m-2` spacing,
     NO circles) then the copyright line → **"© Canvas. All rights
     reserved."** (the source's own credit line is dropped; the
     recreation credits Component Dock instead — see the attribution
     requirement).
- **JS behaviors (original, `js/main.js` + vendor):** Owl Carousel 2
  (auto-rotating blog carousel, dots below), sticky header on scroll,
  AOS scroll animations, fancybox Vimeo lightbox on the hero play button,
  Bootstrap scrollspy + off-canvas mobile menu toggle (the `typed.js`
  config targets `.typed-words` which does NOT exist in the home DOM —
  the typed effect is inert; skip it). Recreated here: a state-driven
  blog carousel (auto-advance, dots, prev/next, 3-per-page on desktop →
  1-per-view mobile), a scroll listener for the sticky white navbar, and
  a client-side video-lightbox modal for the play button.

## Design tokens

| Token           | Value                                                                         | Evidence in the reference                                                                                                                                          |
| --------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Brand (indigo)  | `#3b4eda`                                                                     | `css/style.css` paints it ×14 (active nav, sticky logo, service icons, blog band, footer logo, mobile-menu hover) — <https://preview.colorlib.com/theme/approach/> |
| Ink (black)     | `#000000`                                                                     | hero background, all headings, portfolio `:before` strip                                                                                                           |
| Body (slate)    | `#6c7b95`                                                                     | Source Serif Pro body copy color                                                                                                                                   |
| Mist (bg-light) | `#f8f9fa`                                                                     | portfolio wrap + client-logos bands                                                                                                                                |
| Fonts           | Poppins 400/700/900 (headings, logo, vcard) + Source Serif Pro 300/400 (body) | Google Fonts stylesheet in the reference `index.html`                                                                                                              |

## Requirements

### Requirement: Navbar with sticky state

The system SHALL render a transparent absolute navbar over the black hero with
an uppercase brand, top-level links, and a white sticky state on scroll.

#### Scenario: Desktop navbar (top state)

- **GIVEN** the Canvas page is rendered on a desktop viewport
- **WHEN** the navbar is displayed at the top of the page
- **THEN** the navbar SHALL be transparent and absolutely positioned (padding
  1rem) with the brand "Canvas" in uppercase Poppins white on the left
- **AND** the links "Home" (active), "Portfolio", "About", "Services",
  "Blog", "Contact" SHALL be right-aligned, `rgba(255,255,255,.7)`, turning
  white on hover, with the active link white (15px side margins, 20px
  vertical padding)

#### Scenario: Sticky navbar on scroll

- **GIVEN** the page is scrolled past the hero
- **WHEN** the navbar enters the sticky state
- **THEN** the navbar SHALL become a white bar with shadow `4px 0 20px -5px
rgba(0,0,0,.2)`, the brand turning indigo `#3b4eda`
- **AND** the links SHALL turn black with the active link indigo `#3b4eda`

#### Scenario: Mobile navbar

- **GIVEN** the Canvas page is rendered on a viewport ≤991px
- **WHEN** the navbar is displayed
- **THEN** an indigo hamburger icon SHALL be shown on the right
- **AND** tapping it SHALL slide in a 300px white off-canvas panel from the
  right listing the same links in `#212529` (hover/active indigo) with a
  close button

### Requirement: Black hero with play button

The system SHALL render the solid-black full-height hero with the display
headline, lead copy, and a round video-play button.

#### Scenario: Hero content

- **GIVEN** the Canvas page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL be a solid black band (`calc(100vh - 196px)` tall, min
  677px) with the centered headline "Creativity is a wild mind and a
  disciplined eye." in Poppins weight 900, 4rem (2rem on ≤991px), white
- **AND** a lead paragraph (18px, `rgba(255,255,255,.6)`) SHALL sit beneath
- **AND** a 50px white circle with a small black play glyph SHALL be
  centered below the lead

#### Scenario: Video button

- **GIVEN** the hero play button is displayed
- **WHEN** it is clicked
- **THEN** a video lightbox SHALL open embedding
  https://player.vimeo.com/video/191947042 (client-side modal)

### Requirement: Portfolio mosaic

The system SHALL render the asymmetric portfolio collage that overlaps the
hero's bottom edge over a black band.

#### Scenario: Mosaic layout

- **GIVEN** the Canvas page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL overlap the hero's bottom edge (`margin-top: -5rem`) on
  a `#f8f9fa` background with a solid black band covering the top 70% of the
  section
- **AND** six portfolio images SHALL be arranged in two rows — row 1:
  3/6/3 columns; row 2: three equal 4-column cells — each with shadow
  `0 4px 40px -5px rgba(0,0,0,.4)`, scaling to 1.05 with a 20% black
  overlay on hover
- **AND** the six images SHALL be a mix of portrait and landscape crops
  (seeded picsum; the reference mixes B&W and color photography)

### Requirement: Services row

The system SHALL render the three services cards with large indigo icons on
white.

#### Scenario: Service cards

- **GIVEN** the Canvas page is rendered
- **WHEN** the services section is displayed
- **THEN** three cards SHALL be shown in a 3-up row on desktop (stacked on
  small screens), each with a 64px indigo `#3b4eda` icon, a 20px weight-900
  black heading, and a lorem paragraph
- **AND** the cards SHALL be "Interface Design" (Monitor), "Product Design"
  (Compass), and "Quality Results" (Layers)

### Requirement: Blog Updates band

The system SHALL render the indigo "Blog Updates" band with an auto-rotating
white-text post carousel.

#### Scenario: Band header and carousel

- **GIVEN** the Canvas page is rendered
- **WHEN** the blog section is displayed
- **THEN** the section SHALL have a `#3b4eda` background with the heading
  "Blog Updates" (Poppins bold, white, 32px) and a white lead paragraph
- **AND** a carousel SHALL show post cards (3 per view on desktop, 1 on
  mobile), each with a thumbnail image, the date "October 18, 2019", a bold
  26px white title link, and an author row: a 60px round avatar plus
  "by John Freeman" / "Thinker & Designer" in Poppins 14px white
- **AND** white 10px round dots SHALL sit centered below the carousel
- **AND** the carousel SHALL auto-advance with working prev/next controls
  and wrapping (the reference repeats the same card 12 times — keep 8–12
  distinct post titles)

#### Scenario: Carousel behavior

- **GIVEN** the blog carousel is displayed
- **WHEN** time passes, a dot is clicked, or an arrow is used
- **THEN** the visible page of posts SHALL change accordingly (auto-advance,
  dot jump, prev/next, wrapping)

### Requirement: Client logos row

The system SHALL render the light-gray client logos row with four wordmarks.

#### Scenario: Logos

- **GIVEN** the Canvas page is rendered
- **WHEN** the client section is displayed
- **THEN** four cells SHALL be shown in a 4-up row on desktop (stacked on
  small screens) on a `#f8f9fa` background
- **AND** the clients SHALL read Google, InVision, Nike, and Microsoft,
  rendered as muted gray wordmarks (the reference uses logo images — never
  copy them)

### Requirement: White footer

The system SHALL render the white footer with an indigo brand mark, three
link columns, and a social + copyright band.

#### Scenario: Footer columns

- **GIVEN** the Canvas page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL be white with the brand "Canvas" (Poppins bold
  uppercase, indigo `#3b4eda`) on the left
- **AND** three link columns SHALL sit to the right (links
  `rgba(0,0,0,.5)`, black on hover, 10px spacing): column 1 = "Contact Us",
  "hello@mydomain.com", "+1 829 2293 382", "Support"; columns 2 and 3 = the
  same four links "Home", "Blog", "Services", "About Us" (the reference
  duplicates them — keep the duplication)

#### Scenario: Social band and copyright

- **GIVEN** the footer is displayed
- **WHEN** the bottom band is rendered
- **THEN** five centered social glyphs (Facebook, Twitter, LinkedIn,
  Instagram, Skype — inline SVG, no circles) SHALL be shown with even
  spacing
- **AND** the centered copyright line SHALL read "© Canvas. All rights
  reserved."

### Requirement: Responsive behavior

The system SHALL adapt the layout across breakpoints: the off-canvas mobile
menu, the shrinking hero headline, the stacked portfolio, and the collapsing
grids.

#### Scenario: Mobile layout (≤991px)

- **GIVEN** the Canvas page is rendered on a viewport ≤991px
- **WHEN** the page is displayed
- **THEN** the navbar SHALL show the indigo hamburger with the off-canvas
  panel; the hero headline SHALL be 2rem; the portfolio images, services,
  client logos, and footer columns SHALL stack to one column; and the blog
  carousel SHALL show one card per view

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (AGENTS.md rule). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/canvas/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/canvas/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

1. `index.html` `<title>`/description → `metadata` export in
   `src/app/layout.tsx` (static export has no runtime `document.title`);
   `App.test.tsx`'s brand assertions → `layout.test.tsx`.
2. `index.html` Google Fonts `<link>` (preconnect ×2 + one stylesheet for
   `Poppins` + `Source Serif Pro`) → the root layout `<head>` (same URL
   shape, `display=swap`).
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
   explicit `@source '../..'` + `@source '../../../../packages/ui/src'` +
   the class-based `@custom-variant dark` + the `@theme` tokens ported
   1:1); `main.tsx`/`#root` → the App Router `layout.tsx`/`page.tsx` tree.
4. `App.tsx` → `src/app/page.tsx`, a **server component**; section order
   unchanged (5 `<main>` sections + Navbar + Footer).
5. **`'use client'` on exactly 4 files** — `Navbar.tsx` (scroll + mobile
   state), `Hero.tsx` (lightbox open state), `VideoLightbox.tsx` (Escape
   listener), `BlogCarousel.tsx` (auto-advance + page state). The other 5
   components (PortfolioMosaic, Services, ClientLogos, Footer, BrandIcon),
   `page` and `layout` stay server components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `Navbar`, `BlogCarousel`).
7. All 9 component tests + `data.test` port with the import-path swap only;
   `App.test.tsx`'s section-order assertions → `page.test.tsx`.
8. Vitest config uses the app-level `oxc: { jsx: { runtime: 'automatic' } }`
   override (the tsconfig's `"jsx": "preserve"` is required by Next.js).
9. Plain `<img>` tags kept (static export, `images.unoptimized`) — no
   next/image migration; hash links (`#home`, `#portfolio`, …) stay plain
   anchors (no next/link targets on a one-pager).
10. **No copy deltas:** the twin already rebrands everything to "Canvas"
    (brand, copyright, no source credit line) — the port ships the twin's
    copy 1:1.
11. No react-router, no `import.meta.env`, no Vite plugin.
12. No deploy config: demo URL for this app is undecided (open decision in
    PIPELINE.md); TEMPLATES.md keeps the existing `react demo` link only.

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-canvas`
- [x] `bash scripts/verify-app.sh canvas` passes (typecheck + lint + vitest
      100% coverage + static-export build)
- [x] Sections in order (1:1 with the reference): transparent navbar
      (uppercase white brand, white links, active white; sticky = white bar,
      indigo brand/active) → solid-black hero (Poppins 900 4rem headline +
      lead + 50px white play circle) → portfolio mosaic (margin-top -5rem
      overlap, black 70% band, 3/6/3 + 4/4/4 rows) → services (3 cards,
      64px indigo icons) → Blog Updates (`#3b4eda` band, white-text
      carousel, dots) → client logos (`#f8f9fa`, 4 wordmarks) → white
      footer (indigo brand + 3 link columns) → social band (5 centered
      glyphs) + copyright
- [x] Brand colors in `@theme`, used via Tailwind classes: `#3b4eda` (brand
      indigo: active nav, sticky logo, service icons, blog band, footer
      logo), `#000000` (hero, headings), `#6c7b95` body, `#f8f9fa`
      bg-light, `#ffffff`
- [x] Fonts via Google Fonts `<link>` in the root layout: Poppins
      400/700/900 (headings, logo, vcard) + Source Serif Pro 300/400
      (body); title "Canvas — Creative Agency Template" via `metadata`
- [x] Sticky navbar on scroll (white + shadow, indigo brand); blog carousel
      auto-advances with dots + arrows; mobile off-canvas menu; video
      lightbox on play click
- [x] Placeholder images = seeded picsum (`canvas-p1..6`, `canvas-b1..12`,
      `canvas-a`); hero stays SOLID BLACK (no image); client logos = gray
      text wordmarks; icons from lucide-react (`Monitor`, `Compass`,
      `Layers`, `Play`, `Menu`, `X`, `ChevronLeft`, `ChevronRight`) +
      inline-SVG brand glyphs for Facebook/Twitter/LinkedIn/Instagram/Skype
      — no copied assets
- [x] Source quirks kept: the blog band's 12 posts are distinct titles
      (reference repeats one card 12×); footer columns 2 and 3 duplicate the
      same links; the typed.js `.typed-words` effect is inert — skipped
- [x] Apps MUST import `cn` from `packages/ui` (Navbar, BlogCarousel)
- [x] TEMPLATES.md ALL THREE "Approach" rows `[~]`/`[ ]` → `[x]` at
      bookkeeping (claim row line 340 Bootstrap early; rows 947 Business and
      2044 Interior Design flip at ship); README status counts regenerated
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
