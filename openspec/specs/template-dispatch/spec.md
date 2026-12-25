# Template: Dispatch (Blog)

## Purpose

Dispatch is a single-page magazine / lifestyle blog template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
free "Avision" magazine design (see TEMPLATES.md — Blog category, line 246;
the source slug appears only here, in TEMPLATES.md and in the commit text),
built under a different name with the monorepo stack: Next.js (App Router +
static export) + React 19 + Tailwind CSS 4 + TypeScript.

The original is a modern editorial magazine site: a **fixed transparent
header** (Ubuntu uppercase "dispatch" logo, Home / Fashion / Gadgets /
Lifestyle / Video / Contact menu, a `+10°` weather block, a translucent
search input, a dark-mode toggle and a mobile hamburger) that darkens on
scroll; a **full-viewport cinematic hero slider** (3 slides, each a full-bleed
photo under a `bg-black/50` overlay with a gray-blue category pill, a large
white Work Sans headline and a "Continue Reading" link, plus a 3-column
similar-posts strip, a right-edge "next" panel, prev/next arrows and dots);
then a two-column body — a **3fr content column** holding "Don't Miss" and
"What's Trending" card grids with pill tag filters, a dark **"Most Popular
Videos"** player + 4-row playlist, and "Latest Articles" with a pill "Load
More" button — plus a **gray `#ededed` sidebar** (Top Stories carousel, a
tall `-15%` ad, Newest Videos carousel, a square ad, Future Events carousel
with 70×70 day/month boxes); then a **near-black `#1f1f1f` footer** with the
logo, 6 social roundels, a copyright line, and an `#111111` **Subscribe
panel** (underline email input, arrow submit, zod validation with
alert/status states). Signature look: page `#f7f7f7`, chips `#ededed`,
dark surfaces `#1f1f1f` / `#111111`, gray-blue pill `#899091`, green accent
`#2ddf80` (active video marker, `-15%` badge), tan `#937c6f` (mobile menu
hover), **Ubuntu** for logo/nav/titles/pills/meta and **Work Sans** for body
and headlines.

The React twin (`/root/free-react-templates/apps/dispatch`) is the PRIMARY
reference: this spec ports that implementation section-for-section, changing
only what the Next.js App Router + static export requires (documented in the
"Next.js port deltas" section at the end).

## Design reference (replication findings)

<!-- type-rhythm-reverify:2026-10-22 -->

> **Type-rhythm re-verify (2026-10-22) — carried over from the React
> twin.** The reference now serves a REBUILT kit (`?v=3`/`?v=4` restyle at
> https://preview.colorlib.com/theme/avision/), so the line-height /
> letter-spacing values quoted below no longer match the rules the live
> sheet paints. Compare with the screenshot before copying a number. The
> React app has shipped, so those numbers remain the design-of-record for
> the built template.

<!-- /type-rhythm-reverify -->

- **Original:** modern editorial/magazine blog with a full-viewport cinematic
  hero slider, a mixed-size card feed ("Don't Miss", "What's Trending",
  "Latest Articles"), a dark video player section, a gray sidebar with
  story/video/event carousels, and a dark footer with a subscribe panel
  (source link lives only in TEMPLATES.md and the commit text).
- **Live preview reachable:** `https://preview.colorlib.com/theme/<slug>/`
  (HTTP 200). DOM + `styles/main_styles.css` (34KB) + `styles/responsive.css`
  were extracted and analyzed by the React twin; the tokens below come from
  that stylesheet.
- **Visual design (from the preview screenshot + DOM):** high-contrast
  editorial magazine aesthetic. Dark cinematic hero with a near-black
  overlay, large white sans headline, a small gray-blue category pill and a
  "Continue Reading →" link; a second photo peeks from the bottom right
  (next-slide preview). Below: white cards on `#f7f7f7`, pill filter tabs,
  a dark `#1f1f1f` sidebar and playlist, a near-black footer with a
  subscribe panel. Accent green `#2ddf80`, warm tan `#937c6f`, hero pill
  gray-blue `#899091`.
- **Section order (1:1) as implemented by the twin:**
  1. Fixed header — transparent over the hero; on scroll gains
     `bg-black/75` + `shadow-[0_5px_5px_rgba(0,0,0,0.1)]`; content height
     106px: logo "dispatch" (Ubuntu 20px 700 uppercase,
     `letter-spacing: 0.075em`) → nav (Home active full white, others
     `text-white/50`, Ubuntu 14px 700) → weather `+10°` + Cloud icon →
     search input 262×46px `bg-white/20` radius 5px, placeholder "Type to
     Search..." → dark-mode toggle (round, border `white/20`, flips `.dark`
     on `<html>`, persists to `localStorage`) → hamburger (mobile only).
     Mobile: backdrop `bg-black/60` + right slide-in `w-72` dialog (logo,
     search, nav links hover `#937c6f`, close button, `aria-expanded`).
  2. Hero slider (`h-screen min-h-[560px]`, 3 slides): full-bleed cover +
     `bg-black/50` overlay → block absolutely centered at `top-[45%]`:
     83×28px pill `bg-pill #899091` radius 14px white uppercase Ubuntu 12px
     → Work Sans 36px 600 white headline `leading-[1.27]` → "Continue
     Reading" (Ubuntu 14px 500 `white/50`, hover white) + ArrowRight. At
     the bottom (lg+): 3-column similar-posts strip (transparent, hover
     white, 2-line clamp); right edge: "next" panel (hover `bg-black/50`).
     Prev/next round buttons (`bg-black/40`, hover `bg-pill`) bottom-left,
     numbered dots (`aria-current`, active white) bottom-right; auto-advance
     every 6s, wrap-around, inactive slides `aria-hidden`.
  3. Content (`max-w-7xl`, `lg:grid-cols-[3fr_1fr]`):
     - Main — "Don't Miss" (7 cards: 1 large image + image / background /
       text-only variants), "What's Trending" (7 cards incl. large
       background + large image), "Most Popular Videos", "Latest Articles"
       (~14 cards + Load More). Every section starts with a `SectionPanel`:
       Ubuntu 18px 700 black title + pill filters (`all`, `style hunter`,
       `vogue`, `health & fitness`, `travel`; 28px chips `bg-chip` radius
       14px Ubuntu 12px 500 uppercase `black/40`, active/hover white) +
       "more" toggle expanding 6 extra pills (`new look 2018`, `street
fashion`, `business`, `recipes`, `sport`, `celebrities`). Cards:
       `rounded-md`, images radius 6px (large `aspect-[17/10]`, small
       `aspect-[4/3]`), background variant = full-bleed image +
       `bg-black/40` overlay + title bottom-left, text variant = title only;
       titles Work Sans 600 black (large 18px, small 15px), hover
       `text-pill`. Empty state "No articles found in this category."
       Load More: 118×36px pill, 1px `#d7d7d7` border, Ubuntu 14px 500
       `black/50`, pages of 8, disabled when exhausted.
     - Video section: `bg-dark #1f1f1f` rounded, `lg:grid-cols-[1fr_263px]`
       — player `aspect-video` (image + `bg-black/30` + 88px green `#2ddf80`
       play circle; bottom-left title + `views · date`) and the playlist
       (absolute right 263px, 4 rows: 96×64 thumb + play marker, title
       `white/25` → white when active, meta `white/10`), `aria-current` on
       the active row, clicking a row swaps the player.
     - Sidebar (`bg-chip #ededed` rounded, p-6): Top Stories (story rows:
       96×64 thumb + 14px title `leading-[1.285]` + `author · date`),
       ad 1 (340px tall image + `bg-black/30` + green "-15%" 40px + "Shop
       the sale" underlined link), Newest Videos (same row shape, `views ·
date`), ad 2 (square image + `bg-black/40` + centered "Turbulent
       Mind"), Future Events (70×70 white date box: day 40px 800
       `black/15`, month uppercase 12px + title). Each carousel shows 2
       rows, prev/next round arrows, wrap-around.
  4. Footer (`bg-dark #1f1f1f`): logo "dispatch" (Ubuntu 20px 700 white
     uppercase) → 6 social roundels (`bg-white/10`, hover `bg-accent`, inline
     SVG brand icons: facebook, twitter, pinterest, vimeo, instagram, google)
     → copyright line Ubuntu 12px 500 `white/10` "Copyright © {year} All
     rights reserved | This template is made with ♥ by …" → `#111111`
     Subscribe panel (Ubuntu 18px 700 white title, `white/40` blurb, email
     input with `#888888` bottom border / focus white, arrow submit) →
     centered credit line "More templates at Component Dock" linking
     `https://www.componentdock.com/`.
- **Recreation decisions (carried from the React twin):** new name
  **Dispatch** (a news "dispatch" = a report sent from the field — fits an
  editorial magazine brand). Logo renders "dispatch" in Ubuntu uppercase.
  Hero: 3 slides with picsum placeholders, no real YouTube embed — the video
  section is an image player panel with a play overlay that swaps with the
  playlist. Subscribe form validates email with zod and a success state.
  Dark-mode `.dark` variants per repo conventions.
- **Design tokens (extracted from the reference stylesheet):** fonts
  `Ubuntu:400,500,700` + `Work+Sans:400,500,600,700,800` (Google Fonts);
  pill `#899091`, accent green `#2ddf80`, tan `#937c6f`, page `#f7f7f7`,
  chip/sidebar `#ededed`, dark `#1f1f1f`, ink `#111111`, body text
  `#a5a5a5`, borders `#d7d7d7` / `#888888`; scrolled header
  `rgba(0,0,0,0.75)` + shadow `0 5px 5px rgba(0,0,0,0.1)`; shapes — pills
  radius 14px, load-more radius 18px, search radius 5px, card images radius
  6px, event box 70×70, play marker 88px circle; rhythm — header 106px,
  hero 100vh, cards 555px large / 263px small, videos 395px with a 263px
  playlist, ad 340px, load-more margins 80px/140px.

## Requirements

### Requirement: Header with search and weather

The system SHALL render a fixed transparent header with a logo, a nav menu,
a weather + search block, a dark-mode toggle, and a mobile hamburger.

#### Scenario: Header content

- **GIVEN** the Dispatch page is rendered
- **WHEN** the header is displayed at the top of the page
- **THEN** it SHALL show the logo "dispatch" in uppercase bold sans on the
  left
- **AND** it SHALL show menu links Home, Fashion, Gadgets, Lifestyle,
  Video, and Contact
- **AND** the Home link SHALL be marked active (`aria-current="page"`)
- **AND** it SHALL show a temperature reading (`+10°` with a cloud icon)
  and a search input with placeholder "Type to Search..."

#### Scenario: Header on scroll

- **GIVEN** the page is scrolled down past 40px
- **WHEN** the header remains fixed at the top
- **THEN** it SHALL gain `bg-black/75` and a soft shadow
- **WHEN** the page is back at the top
- **THEN** it SHALL become transparent again

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the hamburger button is pressed
- **THEN** a slide-in menu SHALL open over a `bg-black/60` backdrop with
  the logo, a search input, and the nav links
- **AND** the toggle SHALL expose `aria-expanded`, the menu SHALL be a
  `role="dialog"` named "Menu", and close controls (X button, backdrop
  click, link activation) SHALL close it

#### Scenario: Dark-mode toggle

- **GIVEN** the header is displayed
- **WHEN** the toggle button ("Toggle dark mode") is activated
- **THEN** the `.dark` class SHALL flip on `<html>` and the icon SHALL
  swap between Moon and Sun
- **AND** the preference SHALL persist to `localStorage` under
  `dispatch-dark` and be restored on the next visit

### Requirement: Hero slider

The system SHALL render a full-viewport slider with 3 slides, each showing a
category pill, a headline, a Continue Reading link, and a similar-posts
strip, plus a "next" panel and navigation arrows.

#### Scenario: Slide content

- **GIVEN** the hero slider is displayed
- **WHEN** a slide is active
- **THEN** it SHALL show a full-bleed background image under a `bg-black/50`
  overlay
- **AND** it SHALL show a gray-blue rounded category pill (e.g. "sport")
- **AND** it SHALL show a large white Work Sans headline (36px, `leading-
[1.27]`) and a "Continue Reading" link below it
- **AND** it SHALL show 3 similar-post teasers pinned to the bottom of the
  slide (lg+ only)

#### Scenario: Slide navigation

- **GIVEN** the hero slider has 3 slides
- **WHEN** the user activates the next arrow
- **THEN** the slider SHALL advance to the next slide and show its headline
- **WHEN** the user activates the previous arrow
- **THEN** the slider SHALL go back to the previous slide (wrapping around)
- **WHEN** the user activates a numbered dot
- **THEN** the slider SHALL jump to that slide and mark the dot
  `aria-current`
- **WHEN** the slider is left idle
- **THEN** it SHALL auto-advance every 6 seconds and clear the timer on
  unmount
- **AND** inactive slides SHALL be `aria-hidden`

#### Scenario: Next panel

- **GIVEN** the hero slider is displayed (lg+ only)
- **WHEN** the "next" panel on the right edge is hovered
- **THEN** it SHALL darken with an overlay and show the "next" label with
  the following slide's title

### Requirement: Section panels with tag filters

The system SHALL render section headers with optional pill tag filters.

#### Scenario: Section panel

- **GIVEN** a blog section is displayed
- **WHEN** the section panel is rendered
- **THEN** it SHALL show a bold section title (e.g. "Don't Miss")
- **AND** when present, it SHALL show tag filter pills (all, style hunter,
  vogue, health & fitness, travel, more)
- **AND** each pill SHALL be a rounded gray chip (`bg-chip`, radius 14px,
  uppercase Ubuntu 12px) that turns white when active, with `aria-pressed`
- **AND** the "more" toggle SHALL expose `aria-expanded` and expand 6
  extra pills

#### Scenario: Filter interaction

- **GIVEN** a section with tag filters is displayed
- **WHEN** the user activates a tag pill
- **THEN** the pill SHALL be marked active
- **AND** the section's card grid SHALL filter to matching cards (or show
  the empty state "No articles found in this category.")
- **WHEN** "more" is open and any pill is selected
- **THEN** the more group SHALL collapse

### Requirement: Card grids

The system SHALL render the "Don't Miss", "What's Trending", and "Latest
Articles" sections as grids of article cards in the original's mixed sizes.

#### Scenario: Don't Miss grid

- **GIVEN** the "Don't Miss" section is displayed
- **WHEN** its grid is rendered
- **THEN** it SHALL show 7 cards — one large image card (2 columns on lg)
  plus 6 smaller cards spanning the image, background-image and text-only
  variants
- **AND** every card SHALL show a title link, with images rounded at 6px
  (large `aspect-[17/10]`, small `aspect-[4/3]`)

#### Scenario: What's Trending grid

- **GIVEN** the "What's Trending" section is displayed
- **WHEN** its grid is rendered
- **THEN** it SHALL show 7 cards including large background-image and large
  image variants

#### Scenario: Latest Articles grid and Load More

- **GIVEN** the "Latest Articles" section is displayed
- **WHEN** its grid is rendered
- **THEN** it SHALL show the first 8 small article cards
- **AND** a pill-shaped "Load More" button (118×36px, 1px `#d7d7d7`
  border) SHALL sit centered below the grid
- **WHEN** the user activates "Load More"
- **THEN** 8 more cards SHALL appear, and the button SHALL become disabled
  once all 14 cards are shown (or immediately, when the active filter has
  no further cards)

### Requirement: Video player section

The system SHALL render a dark video section with a player panel and a
playlist of 4 videos.

#### Scenario: Playlist

- **GIVEN** the "Most Popular Videos" section is displayed
- **WHEN** the playlist is rendered
- **THEN** it SHALL list 4 videos, each with a thumbnail, a play marker, a
  title, and metadata (views · date, e.g. "1.2M views · Sep 29")
- **AND** the playlist SHALL sit on a `bg-dark #1f1f1f` panel (263px wide
  on lg)

#### Scenario: Active video

- **GIVEN** the playlist is displayed
- **WHEN** the user activates a video row
- **THEN** the row SHALL become active (`aria-current`) with a green
  `#2ddf80` play marker and a white title
- **AND** the player panel SHALL update to show the selected video's
  thumbnail with a title, views · date, and an 88px green play circle

### Requirement: Sidebar

The system SHALL render a gray `#ededed` sidebar with "Top Stories",
"Newest Videos", and "Future Events" carousels plus two advertising blocks,
in that order.

#### Scenario: Top Stories carousel

- **GIVEN** the sidebar is displayed
- **WHEN** the "Top Stories" section is rendered
- **THEN** it SHALL show the title with prev/next round arrows
- **AND** it SHALL show a carousel of 2 visible story rows, each with a
  96×64 thumbnail, a title, and an `author · date` meta line

#### Scenario: Advertising blocks

- **GIVEN** the sidebar is displayed
- **WHEN** the first advertising block is rendered
- **THEN** it SHALL show a 340px-tall image block with a green "-15%"
  badge and a "Shop the sale" link
- **WHEN** the second advertising block is rendered
- **THEN** it SHALL show a centered square ad with a "Turbulent Mind" link

#### Scenario: Newest Videos carousel

- **GIVEN** the sidebar is displayed
- **WHEN** the "Newest Videos" section is rendered
- **THEN** it SHALL show a carousel of video rows with thumbnails, titles
  and `views · date` meta

#### Scenario: Future Events carousel

- **GIVEN** the sidebar is displayed
- **WHEN** the "Future Events" section is rendered
- **THEN** it SHALL show a carousel of event rows, each with a 70×70 white
  date box (day + month) and a title

#### Scenario: Carousel cycling

- **GIVEN** any sidebar carousel is displayed
- **WHEN** the user activates next or prev
- **THEN** the visible pair SHALL shift by one item, wrapping around the
  list in both directions

### Requirement: Footer with subscribe

The system SHALL render a near-black `#1f1f1f` footer with logo, social
icons, copyright, and a subscribe panel.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the logo, 6 social roundels (facebook, twitter,
  pinterest, vimeo, instagram, google — inline SVG icons, hover green), and
  a copyright line with a "made with ♥" credit

#### Scenario: Subscribe form

- **GIVEN** the subscribe panel is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show a "Subscribe" heading, an email input with an
  underline-style border (`#888888`, focus white), and an arrow submit
  button

#### Scenario: Subscribe validation

- **GIVEN** the subscribe form is displayed
- **WHEN** the user enters an invalid email and submits
- **THEN** the form SHALL show `role="alert"` "Please enter a valid email
  address.", mark the input `aria-invalid`, and SHALL NOT submit
- **WHEN** the user keeps typing after an error
- **THEN** the error SHALL clear
- **WHEN** the user enters a valid email and submits
- **THEN** the form SHALL be replaced by `role="status"` "Thanks for
  subscribing!"

### Requirement: Page composition

The system SHALL compose the page in the reference's section order and SHALL
set the document title through the Next.js `metadata` export.

#### Scenario: Section order

- **GIVEN** the Dispatch page is rendered
- **WHEN** the document is composed
- **THEN** the order SHALL be header → hero slider → Don't Miss → What's
  Trending → Most Popular Videos → Latest Articles → sidebar (Top Stories,
  ad 1, Newest Videos, ad 2, Future Events) → footer

#### Scenario: Title via metadata

- **GIVEN** the app is built
- **WHEN** the page metadata is read
- **THEN** `title` SHALL be "Dispatch — Magazine & Lifestyle Blog" and the
  description SHALL match the twin's meta description
- **AND** the exported `out/index.html` SHALL contain that `<title>`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/dispatch/` may contain the source site's name (any casing), its domain,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/dispatch/` (including `out/`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `bash scripts/verify-app.sh dispatch` passes (typecheck + lint +
      vitest 100% coverage + static-export build)
- [x] Section order matches the reference 1:1 (header [logo + menu +
      weather + search + dark toggle + hamburger] → hero slider [3 slides +
      similar posts + next panel + arrows + dots] → Don't Miss → What's
      Trending → Most Popular Videos → Latest Articles + Load More →
      sidebar [Top Stories, ad 1, Newest Videos, ad 2, Future Events] →
      footer [logo + socials + copyright + subscribe panel + credit])
- [x] Tokens wired through `@theme`: pill `#899091`, accent `#2ddf80`, tan
      `#937c6f`, surfaces `#f7f7f7` / `#ededed` / `#1f1f1f` / `#111111`,
      text `#a5a5a5`, borders `#d7d7d7` / `#888888`, `@custom-variant dark`,
      fonts `--font-display` (Ubuntu) + `--font-sans` (Work Sans)
- [x] Ubuntu + Work Sans loaded via the twin's exact Google Fonts `<link>`
      URL in `layout.tsx`
- [x] Header: transparent → `bg-black/75` + shadow past 40px scroll;
      `+10°` weather; 262×46 search; dark toggle persists to
      `localStorage['dispatch-dark']`; mobile dialog menu with
      `aria-expanded`, backdrop close and link close
- [x] Hero slider: 3 slides, `bg-black/50` overlay, pill + 36px headline +
      Continue Reading, similar-posts strip, next panel, prev/next + dots
      with `aria-current`, 6s auto-advance, inactive `aria-hidden`
- [x] Card grids: Don't Miss 7 cards (1 large), What's Trending 7 cards,
      Latest Articles 8 + Load More (pages of 8, disabled when exhausted);
      image / background / text variants, radius-6px images, empty state
- [x] Section panels: 5 filter pills + "more" (6 extras), `aria-pressed`,
      collapse on select
- [x] Video section: `#1f1f1f` panel, player with 88px green play circle,
      4-row playlist, `aria-current` active row swaps the player
- [x] Sidebar: Top Stories / Newest Videos / Future Events carousels (2
      visible, wrap-around arrows) + `-15%` tall ad + square "Turbulent
      Mind" ad + 70×70 event date boxes
- [x] Footer: logo, 6 social roundels, copyright "…made with ♥ by Free
      Next.js Templates", `#111111` Subscribe panel with zod validation
      (alert → status states)
- [x] Title via `metadata` ("Dispatch — Magazine & Lifestyle Blog"),
      asserted in `layout.test.tsx` and present in `out/index.html`
- [x] Placeholder images use `https://picsum.photos/seed/dispatch-<n>/<w>/<h>`
      (34 seeds in `data.ts`, all rendered into the export); no assets
      copied from the original
- [x] Icons from lucide-react (Cloud, Menu, Moon, Sun, Search, X,
      ArrowRight, ChevronLeft/Right, Play) + the twin's inline-SVG
      `BrandIcon` for the 6 brand glyphs
- [x] Dark-mode toggle present per repo conventions (`dark:` variants +
      `@custom-variant dark`)
- [x] `TEMPLATES.md` Blog line 246 marked `[x]` and README status counts
      regenerated when the run finishes
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source design site or its template name in any
      app file, filename or the export — provenance stays in this spec,
      TEMPLATES.md and the commit text

## Next.js port deltas (vs. the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `useEffect(() => { document.title = … })`
   becomes the `metadata` export (`title: 'Dispatch — Magazine & Lifestyle
Blog'`, `description` copied verbatim from the twin's index.html meta).
2. Ubuntu / Work Sans are loaded with `<link>` tags in the layout `<head>` —
   the twin's exact Google Fonts URL. `next/font` is not used: its loader
   does not run under vitest.
3. All navigation is same-page `#` anchors, so no `next/navigation` /
   `next/link` is needed (plain `<a>`), exactly as in the twin.
4. `'use client'` on exactly 8 files with state or browser effects:
   Navbar (scroll + dark toggle + menu), HeroSlider (active slide +
   interval), TaggedGrid and LatestArticles (filters + more + paging),
   VideoSection (active video), PostCarousel (carousel index), Sidebar
   (passes `renderItem` callbacks into the client `PostCarousel` — function
   props cannot cross a server → client boundary), SubscribeForm (zod
   validation states). `SectionPanel`, `ArticleCard`, `BrandIcon`, `Footer`,
   `page.tsx` and `layout.tsx` stay server components; `Footer` uses
   `new Date().getFullYear()` during prerender, which static export
   supports.
5. The twin reads `localStorage` in the lazy `useState` initializer — under
   static export the prerender runs without `window`, so the initializer is
   guarded with `typeof window !== 'undefined'` (returns `false` on the
   server; the browser restores the saved preference on hydration). The
   toggle effect, persistence key (`dispatch-dark`) and unmount cleanup are
   unchanged.
6. The twin's `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (app root + `packages/ui`); `@theme` tokens,
   `@custom-variant dark` and both `@layer base` rules port unchanged.
7. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   Navbar, HeroSlider, ArticleCard, SectionPanel, VideoSection).
8. `zod` is kept exactly as the twin uses it (`z.string().email(message)`
   with the same alert copy); the package is declared in the app's
   `package.json`.
9. Footer copy: the twin's copyright line ends "… by Free React Templates";
   here it reads "… by Free Next.js Templates". The twin's separate "More
   templates at Component Dock" credit line is unchanged.
10. `App.test.tsx` → `src/app/page.test.tsx` (composition + Component Dock
    link) + `src/app/layout.test.tsx` (title asserted against the
    `metadata` export and the Google Fonts `<link>`s); the 12 component
    tests port 1:1, plus one added assertion: `Footer.test.tsx` now also
    checks the footer's `https://www.componentdock.com/` anchor (the twin
    asserted only the copyright text).
11. Static export validity: no server-only APIs, no dynamic routes, plain
    `<img>` tags (the repo's ESLint config has no `no-img-element` rule and
    `images.unoptimized: true` is set in `next.config.mjs`), so every picsum
    seed URL survives into `out/`.
