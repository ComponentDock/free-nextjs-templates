# Template: Miscellany (Blog Template)

## Purpose

Miscellany is a single-page blog/magazine landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib "Stuff" website template (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router with static
export, React 19, Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Stuff" — blog/magazine template
  (source: https://colorlib.com/wp/template/stuff/). TEMPLATES.md has
  **THREE copies** of this item (Blog line 293, Bootstrap line 509 and
  Magazine line 2299 — mark all three `[x]` when done).
- **Preview URL:** https://preview.colorlib.com/theme/stuff/ (the live DOM
  and `css/style.css` were analyzed in the React twin's prep; the
  screenshot `stuff-free-template.jpg` matches: clean white minimalist
  magazine blog — white top bar with bold black uppercase logo + small
  uppercase nav links; full-width photo hero with a white article-preview
  box overlaid bottom-left; mixed rows of blog cards, one an orange-red
  solid card and one a photo carousel; white cards overlap their images
  with a negative margin; section headings small bold uppercase).
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/miscellany`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** skip link → Navbar
  (sticky top bar: bold uppercase "Miscellany" wordmark → `#home`, nav
  landmark labelled "Primary" with Home (`aria-current="page"` in the
  orange-red accent) / Blog dropdown (Blog Single, Video, Read, Lifestyle)
  / Event / Travel / About Me / Contact, a Moon/Sun dark-mode toggle, and
  an "Open menu" hamburger opening a full-screen mobile overlay with the
  wordmark, a "Close menu" X and a nav landmark labelled "Mobile") →
  main: hero slider (`aria-label="Featured posts slider"` — a 650px
  full-bleed seeded photo under a `bg-black/10` overlay with a white
  article-preview box bottom-left: uppercase meta line (category link,
  date, "By Rich") + bold level-1 headline; labelled square prev/next
  buttons and one dot per slide with `aria-current`, all wrapping at both
  ends of the four-slide list) → blog grid (`aria-label="Blog posts"`,
  id `blog` — five mixed rows (3-3-3 / 3-3-2 / 3-2-2... see rowRanges
  below) of 13 `.blog-entry`-style cards, each a photo (or the slider
  card, or the video card) with a white description box overlapping the
  image by `-mt-12` at 90% width: uppercase meta line, bold 28px title
  link, excerpt, uppercase "Read More →" link — plus the pagination
  control) → Instagram strip (`aria-label="Instagram feed"`, centered
  bold uppercase h2 "Instagram" + eight 12.5%-wide square tiles, each a
  seeded photo with an aria-hidden white Plus cross revealed on hover)
  → footer (`contentinfo`, dark `#212125`, four columns — "Miscellany"
  blurb, "Navigational" ×7 with Check icons, "Recent Post" ×3 with
  96×96 thumbnails + dates, "Archive" ×6 month links with Check icons —
  then the full-width "Tags" row of 19 bordered chips and the centered
  copyright line "Copyright © <year> | All rights reserved | Made with ♥
  by Miscellany" plus the "More templates at Component Dock" credit line
  linking https://www.componentdock.com/).
- **Design tokens extracted from the twin's `index.css`:**
  - Brand **orange-red `#f6490d`** (`--color-brand`, plus a full
    `--color-primary-50…900` scale so shared `Button`/`ButtonLink`
    `primary` variants resolve to `#f6490d` at 500 with `#f75b26`
    hover): all links, link hover, active nav item, video play icon,
    Read More links, footer link hover, tag chip hover bg, pagination
    active page, hero/blog slider control hover, `hover:bg-brand`
    states.
  - Accent **yellow `#f7af1d`** (`--color-accent`) — hero meta span
    icons; `::selection` background.
  - Surfaces/text: ink **`#666666`** body, heading **`#000000`**, coal
    **`#212125`** footer ground, paper **`#f8f9fa`** hover surfaces.
  - Font: **Roboto** (`--font-sans`, weight 300 body, line-height 2) —
    Google Fonts via `<link>` (the original bundles its own font files;
    DO NOT copy them).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/miscellany-<n>/<w>/<h>`); icons → lucide-react
  (`ChevronLeft`, `ChevronRight`, `Play`, `Plus`, `Check`, `Menu`, `X`,
  `Moon`, `Sun`, `ChevronDown`); Roboto via Google Fonts `<link>`; no
  assets copied.

Miscellany lives in `apps/miscellany` and uses shared components from
`packages/ui` (`cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Miscellany", anchor links to the page's sections, a Blog dropdown, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Miscellany page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be the banner landmark showing the site name
  "Miscellany" (bold, uppercase, black) as a link to `#home`
- **AND** it SHALL contain a navigation landmark labelled "Primary" with
  links to Home, Blog, Event, Travel, About Me, and Contact
- **AND** it SHALL show a dark-mode toggle button

#### Scenario: Blog dropdown

- **GIVEN** the navbar is rendered
- **WHEN** the user opens the Blog dropdown (button labelled "Blog
  dropdown", `aria-expanded` false → true)
- **THEN** it SHALL show links to Blog Single, Video, Read, and Lifestyle
- **AND** activating the button again SHALL collapse it (the child links
  unmount)

#### Scenario: Active link styling

- **GIVEN** the navbar is rendered
- **WHEN** a nav link is the current section
- **THEN** Home SHALL carry `aria-current="page"` and the orange-red
  accent (#F6490D / `text-brand`)

#### Scenario: Dark-mode toggle and mobile menu

- **GIVEN** the navbar is rendered
- **WHEN** the user activates the dark-mode toggle
- **THEN** the `dark` class SHALL toggle on `document.documentElement`
  and the button label SHALL swap between "Switch to dark mode" and
  "Switch to light mode" (Moon ↔ Sun), with unmount cleanup
- **AND** activating the "Open menu" hamburger SHALL mount a full-screen
  overlay with the "Miscellany" wordmark, a "Close menu" X button and a
  navigation landmark labelled "Mobile"; clicking the X or any mobile
  link SHALL close it (it renders nothing while closed)

### Requirement: Hero slider

The system SHALL render a full-width hero slider with multiple slides,
each a full-bleed photo with a subtle overlay and a white article-preview
box.

#### Scenario: Slide content

- **GIVEN** the page is rendered
- **WHEN** the hero slider is displayed
- **THEN** it SHALL be a region labelled "Featured posts slider" (id
  `home`) whose slide box contains a meta line with a category link, a
  date ("20 March 2018"), and an author ("By Rich")
- **AND** the slide SHALL carry a bold level-1 headline (first slide:
  "How a website designer began customizing and designing") in a white
  box at the bottom of the slide

#### Scenario: Slide navigation

- **GIVEN** the hero slider has four slides
- **WHEN** the user activates "Next slide" / "Previous slide" or a
  "Go to slide N" dot
- **THEN** the active headline SHALL change to that slide's title, with
  wrap-around at both ends of the list, and the active dot SHALL carry
  `aria-current="true"`

### Requirement: Blog grid

The system SHALL render a masonry-style blog grid of cards, each with an
image, a white overlapping description box (category, date, author, bold
title, excerpt), laid out in mixed-width rows.

#### Scenario: Blog card content

- **GIVEN** the page is rendered
- **WHEN** the blog grid is displayed
- **THEN** it SHALL be a region labelled "Blog posts" (id `blog`) with 13
  cards in five rows of 3 / 3 / 2 / 3 / 2 (the twin's `rowRanges` [0,3]
  [3,6] [6,8] [8,11] [11,13]); the video card and the last card SHALL
  be `wide` (`md:col-span-8`) with their row-mate at `md:col-span-4`, all
  other cards `md:col-span-4`
- **AND** each card SHALL contain a photo, an uppercase meta line
  (category, date, "By Rich"), a bold 28px title link, the excerpt and an
  uppercase "Read More →" link
- **AND** the white description box SHALL overlap the image with a
  negative top margin (`-mt-12`, 90% width)

#### Scenario: Photo slider card

- **GIVEN** the blog grid is rendered
- **WHEN** a card is the photo slider card (region labelled "Photo
  slider card", seeds `miscellany-slider-1..6`)
- **THEN** "Next photo" / "Previous photo" buttons SHALL cycle the
  displayed photo's alt ("Slide photo N") with wrap-around at both ends

#### Scenario: Video card

- **GIVEN** the blog grid is rendered
- **WHEN** a card is the video card ("Watch our video how to make
  website")
- **THEN** it SHALL show a rounded-full `h-24` white circular "Play
  video" button with the orange-red Play icon over a darkened image
- **AND** the card's heading SHALL sit in an `md:col-span-8` wide column

### Requirement: Pagination

The system SHALL render a pagination control below the blog grid.

#### Scenario: Pagination pages

- **GIVEN** the blog grid is displayed
- **WHEN** the user reaches the bottom of the grid
- **THEN** a pagination control SHALL show page numbers 1–4 with
  labelled prev ("Previous page") / next ("Next page") arrows and page 1
  highlighted (`aria-current="page"`, `bg-brand`)

### Requirement: Instagram strip

The system SHALL render a strip of eight square image tiles with a
heading "Instagram".

#### Scenario: Instagram tiles

- **GIVEN** the page is rendered
- **WHEN** the Instagram section is displayed
- **THEN** it SHALL be a region labelled "Instagram feed" with the h2
  "Instagram" (small, bold, uppercase)
- **AND** it SHALL show exactly eight linked tiles labelled "Instagram
  photo N", each with a square seeded photo and an aria-hidden span

#### Scenario: Tile hover

- **GIVEN** an Instagram tile is rendered
- **WHEN** the user hovers over a tile
- **THEN** the aria-hidden span SHALL reveal a white Plus cross over a
  `bg-black/30` overlay (`group-hover:` state)

### Requirement: Footer

The system SHALL render a dark footer with four columns, a tag chip row,
and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL be the contentinfo landmark with the "Miscellany"
  brand column (blurb), the "Navigational" column (Home, About Me, Blog,
  Travel, Lifestyle, Fashion, Health — each with a Check icon), the
  "Recent Post" column with three 96×96 thumbnail entries and dates
  ("25 March 2018", "24 March 2018", "23 March 2018") and the "Archive"
  column with month links (February 2018 … September 2017)
- **AND** it SHALL show a "Tags" heading with bordered chip links
  (Modeling, Fashion, Life, Blog, … 19 tags) that fill with the
  orange-red accent on hover
- **AND** it SHALL show the copyright line "Copyright © <year> | All
  rights reserved | Made with ♥ by Miscellany"

### Requirement: Page composition

The system SHALL compose all sections in a single page with a skip link,
the banner/main/contentinfo landmarks, the reference section order, and
the exported metadata.

#### Scenario: Full page render

- **GIVEN** the Miscellany app is rendered
- **WHEN** the page loads
- **THEN** the first tab stop SHALL be a "Skip to content" link to
  `#main`
- **AND** the navbar SHALL be in the banner landmark, the hero / blog /
  instagram sections SHALL be in the main landmark, and the footer SHALL
  be in the contentinfo landmark
- **AND** the main sections SHALL appear in the order "Featured posts
  slider", "Blog posts", "Instagram feed", with the footer last
- **AND** the exported metadata title SHALL be "Miscellany — Blog
  Template"
- **AND** the shell SHALL carry `min-h-screen bg-white font-sans text-ink`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer. The credit replaces the source's own credit line and
SHALL NOT change the footer's layout otherwise.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer bottom is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/miscellany/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name as a
brand/folder/package identifier — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/miscellany/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` (`documentTitle = 'Miscellany —
   Blog Template'`) → `metadata` export in `src/app/layout.tsx` (title
   "Miscellany — Blog Template", description from the twin's `index.html`
   with "React" → "Next.js"); asserted by `layout.test.tsx` instead of
   `App.test.tsx`'s `document.title`.
2. The twin's Google Fonts `<link>` (Roboto 300/400/500/700) moves into
   the root layout's `<head>`; `layout.test.tsx` asserts the hoisted
   stylesheet. `next/font` is avoided because its bundler-only loader
   does not run under vitest.
3. Vite `src/index.css` → `src/app/globals.css` with `@import
   'tailwindcss'` + `@source` for the app root and `packages/ui/src`, the
   twin's `@theme` tokens 1:1 (primary scale 50–900 with 500 =
   `#f6490d`, brand `#f6490d`, accent `#f7af1d`, ink `#666666`, heading
   `#000000`, coal `#212125`, paper `#f8f9fa`, Roboto `--font-sans`),
   the `@custom-variant dark` rule, and the `@layer base` rules (smooth
   scroll, white/`#666` body at weight 300, accent `::selection`).
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → skip link → `Navbar` → `main`
   (HeroSlider → BlogGrid → InstagramStrip) → `Footer`. All `href="#"`
   anchors stay plain `<a>` (no router; static export has no client-side
   navigation).
5. `'use client'` on exactly 3 files — `Navbar` (dark + dropdown +
   mobile-menu state and the `document.documentElement` effect),
   `HeroSlider` (slide index) and `BlogGrid` (the `SliderCard` photo
   index lives in this file); `page`, `layout`, `Pagination`,
   `InstagramStrip` and `Footer` stay server components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `Navbar`, `HeroSlider`, `BlogGrid`, `Pagination`; no
   `Button`/`ButtonLink` usage in this app).
7. Vite entry (`main.tsx`, `index.html`, `vite.config.ts`, the
   `injectUiSource` plugin) is dropped: the App Router route segment
   provides the entry and `globals.css` carries explicit `@source`
   directives; static export via `next.config.mjs` `output: 'export'` +
   `images.unoptimized: true` (all images are plain `<img>` with seeded
   picsum URLs).
8. `App.test.tsx` splits into `layout.test.tsx` (metadata + Roboto
   stylesheet + `lang`) and `page.test.tsx` (skip link, landmark
   composition, exact three-section order, banner-before-footer order,
   shell classes); the six component test files port 1:1 with no
   assertion deltas.
9. Provenance scrub: no file under `apps/miscellany/` may name the
   source design or its domain (the twin's neutral "reference
   rows/reference design" wording is kept).
10. `package-lock.json` is committed (npm workspaces), unlike the React
    repo's bun lockfile rule.

## Recreation decisions (inherited from the twin)

- Brand name "Stuff" → "Miscellany"; section anchors (`#home`, `#blog`,
  `#event`, `#travel`, `#about`, `#contact`) and every `href="#"` link
  are decorative — static export has no router.
- Photos → seeded picsum placeholders: hero 1–4 (1600×650), cards 1–13
  (800×500), slider 1–6 (800×500), instagram 1–8 (300×300), recent
  1–3 (96×96); no assets copied.
- Icons → lucide-react (`ChevronLeft`, `ChevronRight`, `Play`, `Plus`,
  `Check`, `Menu`, `X`, `Moon`, `Sun`, `ChevronDown`).
- The dark-mode toggle flips a `dark` class on `<html>` with an unmount
  cleanup (class-based `@custom-variant dark`); the mobile menu mounts a
  full-screen overlay while open; the Blog dropdown collapses on
  re-toggle.
- The hero slider and the slider card are `useState` index swaps (the
  source uses flexslider/owl-carousel); both wrap at both ends; there is
  no autoplay in the twin.
- The footer year is rendered at build time (`new Date().getFullYear()`
  in a server component).
- Copy quirks of the twin are kept (excerpt "regelialia", "Made with ♥
  by Miscellany", the reference copy in `data.ts`).
- Skip link "Skip to content" (existing convention).

## Verification checklist

- [ ] `npx openspec validate --specs` passes for this spec
- [ ] App typechecks (`npx tsc --noEmit`)
- [ ] Lint clean (`npx eslint .` → 0 errors)
- [ ] Tests at 100% coverage (lines/functions/branches/statements) for
      the app
- [ ] Build succeeds (`npm run build -w @free-nextjs-templates/miscellany`,
      static export produces `out/index.html` with the metadata title
      "Miscellany — Blog Template", the Roboto stylesheet, the
      componentdock.com credit and the `miscellany-*` picsum seeds)
- [ ] Section order matches the React twin 1:1 (skip link → Navbar →
      HeroSlider → BlogGrid → InstagramStrip → Footer)
- [ ] Design tokens from the twin used in `@theme` (brand #f6490d +
      primary scale, accent #f7af1d, ink #666666, heading #000000, coal
      #212125, paper #f8f9fa, Roboto sans)
- [ ] Navbar: "Miscellany" wordmark, six links with Home `aria-current`
      in orange-red, Blog dropdown with its four children, dark-mode
      toggle (label swap + `<html>` class with unmount cleanup),
      hamburger opening the full-screen "Mobile" menu and closing again
      via X or a link
- [ ] Hero slider: white article-preview box with meta line + bold h1,
      labelled prev/next + one dot per slide with `aria-current`, wrap
      at both ends
- [ ] Blog grid: 13 cards in five mixed rows with overlapping white
      description boxes, the photo slider card cycling six photos with
      wrap-around, the video card with its round play button in a
      col-span-8 column, pagination 1–4 with page 1 active
- [ ] Instagram strip: h2 "Instagram" + exactly eight labelled tiles
      with the hover Plus overlay
- [ ] Footer: four columns (brand, Navigational ×7, Recent Post ×3,
      Archive ×6) + Tags ×19 + copyright line + Component Dock credit
      link
- [ ] `'use client'` on exactly 3 files (`Navbar`, `HeroSlider`,
      `BlogGrid`); `page`/`layout`/`Pagination`/`InstagramStrip`/`Footer`
      are server components
- [ ] No ColorLib/source-slug strings anywhere under `apps/miscellany/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [ ] TEMPLATES.md: ALL THREE Stuff rows (Blog line 293, Bootstrap line
      509, Magazine line 2299) flipped `[~]` early and `[x]` at
      bookkeeping
