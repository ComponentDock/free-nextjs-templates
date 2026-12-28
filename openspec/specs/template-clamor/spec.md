# Template: Clamor (Blog)

## Purpose

Clamor is a single-page blog template in the free-nextjs-templates monorepo. It
is a Next.js App Router recreation of the ColorLib "Shout" blog template (see
TEMPLATES.md), built under a different name with the monorepo stack: Next.js
App Router with static export + React 19

- Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Shout" — a personal blog / creative-agency hybrid
  (source: https://colorlib.com/wp/template/shout/). TEMPLATES.md has
  **TWO copies** of this item (Blog line 291 and Fashion line 1813 — mark both
  `[x]` when done).
- **Preview URL:** https://preview.colorlib.com/theme/shout/ (the live DOM and
  stylesheet were analyzed in the React twin's prep; the screenshot
  `shout-free-template.jpg` matches: hot-pink branding panel beside lifestyle
  image slides, centered "Most popular post" / "What's hot" heading over a
  white card grid, hamburger top-right).
- **Screenshot:** `shout-free-template.jpg` — clean modern blog as described
  above.
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/clamor`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** skip link → header
  (absolute top bar over the featured area: white uppercase serif wordmark
  "Clamor." left with 5px letter-spacing, 44px hamburger toggle right —
  translucent `bg-black/5` square that turns solid black on hover, bars → X
  while the menu is open, `aria-expanded` + `aria-controls="clamor-off-canvas"`)
  → main: featured flex (`aria-label="Featured posts"`, a 30% hot-pink intro
  panel — table-centered white Tenor Sans h1 "We Are Functional & Creative
  Agency" + uppercase sub-line "html5 blog template" — beside a 70% five-slide
  image carousel: each slide 600px tall with a `bg-black/30` overlay, white
  serif title + uppercase meta line pinned to the bottom, labelled prev/next
  chevrons, 5000ms autoplay with wrap-around and unmount cleanup) → blog grid
  (`aria-label="Blog posts"`, centered "Most popular post" label + Tenor Sans
  "What's hot" h2 above a 3/2/1-column grid of nine white cards in twin order:
  image variants with a photo scaling 1 → 1.1 on card hover, a video variant
  with a 90px white circular play button over a darkened overlay, a quote
  variant (`#fafafa` Tenor Sans blockquote + "— John Doe" attribution, no
  title heading), an audio variant with an aria-labelled audio area, a gallery
  variant with two side-by-side tiles; every card carries the meta line
  "Feb 07, 2018 | Web Design | 4", image cards the lorem excerpt, and all a
  pill pink "Read More" ButtonLink with ArrowRight) → Instagram strip
  (`aria-label="Instagram feed"`, centered uppercase Tenor Sans "Instagram"
  heading + exactly 8 image tiles, 2-across mobile / 4-across tablet /
  8-across desktop, 200px tall) → white footer (`contentinfo`: About Me —
  96px round portrait, Tenor Sans "Vanessa Morgan", blurb, pink social icons;
  Latest Blog — four 80×80 thumb rows with a Calendar date line and a serif
  title that turns pink on hover; Newsletter — blurb + rounded email input +
  full-width pink Subscribe button replacing the form with a
  `role="status"` success line, invalid input showing `role="alert"` +
  `aria-invalid`) → centered copyright bar `© <year> Clamor. All rights
reserved.` + the https://www.componentdock.com/ "Component Dock" credit
  link) → footer. The off-canvas menu (`nav` labelled "Off-canvas menu",
  `id="clamor-off-canvas"`, fixed right slide-in panel 360px white with
  `0 0 40px rgba(0,0,0,0.2)` shadow) is rendered by the header: labelled X
  close button, search form (bordered `#f2f2f2` `#fafafa` input + pink submit
  button that does not navigate), four uppercase menu links (Blog active →
  pink with `aria-current="page"`, each closing the panel on click), an About
  Me block (round portrait, name, blurb, pink socials) and a 2×2 Instagram
  tile grid.
- **Design tokens extracted from the twin's `index.css`:**
  - Primary brand **pink `#FF63B5`** (`--color-brand`, plus a full
    `--color-primary-50…900` scale so shared `Button`/`ButtonLink` `primary`
    variants resolve to `#FF63B5` at 600 with the `#ff7dc1` hover shade at
    700): intro panel background, active menu link, footer social icons,
    search button, Subscribe button, focus borders/rings
    (`rgba(255,99,181,0.8)`), `::selection`.
  - Text: **`#000000`** ink (headings, card titles, menu links),
    **`#666666`** muted body, `rgba(0,0,0,0.5)` meta, `#999999` dates,
    `#bfbfbf` intro label, `#4d4d4d` latest-post titles, `#1a1a1a`
    copyright.
  - Surfaces: **`whitesmoke`** page background, white cards/footer/nav,
    `#fafafa` quote + inputs, `#f2f2f2` search border.
  - Fonts: **Tenor Sans** (`--font-serif`: h1–h6, card titles, quote,
    author name, footer headings) + **Open Sans** (`--font-sans`: body,
    meta) — Google Fonts via `<link>` (the original bundles its own font
    files; DO NOT copy them).

## Requirements

### Requirement: Header

The system SHALL render an absolute-positioned header over the featured area
with a white uppercase logo wordmark on the left and a hamburger menu toggle
on the right that controls the off-canvas navigation panel.

#### Scenario: Header content

- **GIVEN** the Clamor page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL be in the banner landmark and show a link with
  the text "Clamor." styled white, uppercase and letter-spaced
- **AND** the toggle SHALL be a button labelled "Open menu" with
  `aria-expanded="false"` and `aria-controls="clamor-off-canvas"`
- **AND** the toggle SHALL show a Menu icon, switching to an X icon with the
  label "Close menu" while the panel is open

#### Scenario: Toggle opens and closes the off-canvas menu

- **GIVEN** the header is rendered
- **WHEN** the user clicks the toggle
- **THEN** the off-canvas panel SHALL appear as a navigation landmark named
  "Off-canvas menu" and the toggle SHALL read `aria-expanded="true"`
- **AND** clicking the panel's own close button SHALL remove the panel and
  restore `aria-expanded="false"`

### Requirement: Off-canvas menu

The system SHALL render a right-side off-canvas navigation panel with a
search form, uppercase menu links, an About Me block, and Instagram tiles.

#### Scenario: Menu content

- **GIVEN** the off-canvas menu is open
- **WHEN** the user inspects it
- **THEN** it SHALL show a labelled search input (placeholder "Enter any key
  to search...") with a pink submit button labelled "Submit search"
- **AND** it SHALL list the links Blog, Single Blog, About me and Contact me,
  with the Blog link carrying `aria-current="page"` and the brand pink color
- **AND** it SHALL show the About Me block (portrait, "Vanessa Morgan",
  blurb, four social links) and a 2×2 Instagram tile grid

#### Scenario: Search submit does not navigate

- **GIVEN** the open menu's search form
- **WHEN** the user types a query and submits
- **THEN** the form SHALL NOT navigate away and the typed query SHALL remain
  in the input

#### Scenario: Closing the panel

- **GIVEN** the menu is open
- **WHEN** the user clicks the labelled X close button or any menu link
- **THEN** the panel SHALL close (the link click calls the same close
  handler)
- **AND** while closed, the panel SHALL render nothing

### Requirement: Featured flex

The system SHALL render a two-part featured area: a 30% hot-pink intro panel
with the agency headline, and a 70% carousel of five image slides with white
title and uppercase meta text.

#### Scenario: Intro panel

- **GIVEN** the page is rendered
- **WHEN** the featured area is displayed
- **THEN** the left panel SHALL have the brand pink background and show the
  h1 "We Are Functional & Creative Agency" in white serif type with the
  uppercase sub-line "html5 blog template" beneath it

#### Scenario: Slide content

- **GIVEN** the featured area is displayed
- **WHEN** the user inspects the slides
- **THEN** all five seeded slides SHALL render with a dark `bg-black/30`
  overlay, a white serif title and the uppercase meta line "Feb 08, 2018 |
  Web Design | 4"
- **AND** exactly one slide SHALL be active (opacity 1, `data-active="true"`,
  not `aria-hidden`) — the first on initial render

#### Scenario: Slider navigation

- **GIVEN** the featured carousel is displayed
- **WHEN** the user activates "Next slide" / "Previous slide"
- **THEN** the active slide SHALL advance to / return to the adjacent slide,
  wrapping at both ends of the five-slide list

#### Scenario: Autoplay

- **GIVEN** the featured carousel is mounted
- **WHEN** `sliderAutoplayMs` (5000ms) elapses
- **THEN** the active slide SHALL advance by one
- **AND** unmounting the component SHALL clear the interval

### Requirement: Blog grid

The system SHALL render a centered "Most popular post" / "What's hot" section
heading above a responsive 3/2/1-column grid of nine blog entry cards with
image, video, quote, audio and gallery variants.

#### Scenario: Section heading

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL be a region labelled "Blog posts" showing the small
  uppercase label "Most popular post" above the centered serif heading
  "What's hot"

#### Scenario: Image post card

- **GIVEN** the blog grid is displayed
- **WHEN** the user inspects an image post card
- **THEN** the card SHALL show a seeded photo carrying the
  `group-hover:scale-110` hover class, the title, the meta line "Feb 07,
  2018 | Web Design | 4" with a comment icon, the lorem excerpt, and a pill
  "Read More" link with an arrow icon

#### Scenario: Video post card

- **GIVEN** the blog grid is displayed
- **WHEN** the user inspects the video post card
- **THEN** it SHALL show a seeded background photo under a dark overlay that
  darkens further on card hover, with a centered 90px white circular play
  button labelled "Play video"

#### Scenario: Quote post card

- **GIVEN** the blog grid is displayed
- **WHEN** the user inspects the quote post card
- **THEN** it SHALL show a `#fafafa` serif blockquote with the quote text and
  the attribution "— John Doe", the meta line and a Read More link
- **AND** the card SHALL NOT render a title heading

#### Scenario: Audio and gallery post cards

- **GIVEN** the blog grid is displayed
- **WHEN** the user inspects the remaining card variants
- **THEN** the audio card SHALL show an aria-labelled "Audio post player"
  area above its description
- **AND** the gallery card SHALL show two side-by-side seeded image tiles
  above its description

### Requirement: Instagram strip

The system SHALL render a centered uppercase "Instagram" heading followed by
a row of eight image tiles in a responsive 2/4/8-column grid.

#### Scenario: Instagram content

- **GIVEN** the page is rendered
- **WHEN** the Instagram strip is displayed
- **THEN** it SHALL be a region labelled "Instagram feed" with the serif
  "Instagram" heading
- **AND** it SHALL render exactly eight tiles with per-index alt text
  ("Instagram image 1" … "Instagram image 8") at 200px tall

### Requirement: Footer

The system SHALL render a white footer with About Me, Latest Blog and
Newsletter columns plus a centered copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL be the contentinfo landmark with the three columns:
  "About Me" (round portrait, "Vanessa Morgan", blurb, four pink social
  links), "Latest Blog" (four rows of 80×80 thumb + Calendar date + serif
  title) and "Newsletter" (blurb + email input + full-width pink Subscribe
  button)
- **AND** the bottom bar SHALL show "© <year> Clamor. All rights reserved."
  and the Component Dock credit link

#### Scenario: Newsletter subscribe

- **GIVEN** the footer Newsletter column is rendered
- **WHEN** the user submits an invalid email
- **THEN** the form SHALL show `role="alert"` with "Please enter a valid
  email address." and the input SHALL carry `aria-invalid`, with no status
  message
- **AND** when the user submits a valid email, the form SHALL be replaced by
  a `role="status"` success line "Thanks for subscribing!"

### Requirement: Page composition

The system SHALL compose all sections in a single page with a skip link, the
banner/main/contentinfo landmarks, the reference section order, and the
exported metadata.

#### Scenario: Full page render

- **GIVEN** the Clamor app is rendered
- **WHEN** the page loads
- **THEN** the first tab stop SHALL be a "Skip to main content" link to
  `#main`
- **AND** the header SHALL be in the banner landmark, the featured flex /
  blog grid / Instagram strip SHALL be in the main landmark, and the footer
  SHALL be in the contentinfo landmark
- **AND** the main sections SHALL appear in the order "Featured posts",
  "Blog posts", "Instagram feed", with the footer last
- **AND** the exported metadata title SHALL be "Clamor — Blog Template"
- **AND** the shell SHALL carry `min-h-screen bg-page font-sans text-muted`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer. The credit replaces the source's own credit line and SHALL NOT
change the footer's layout otherwise.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer bottom bar is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/clamor/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the
commit/PR text; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/clamor/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` (`documentTitle = 'Clamor — Blog
Template'`) → `metadata` export in `src/app/layout.tsx` (title "Clamor —
   Blog Template", description from the twin's `index.html` with "React" →
   "Next.js"); asserted by `layout.test.tsx` instead of `App.test.tsx`'s
   `document.title`.
2. The twin's Google Fonts `<link>` (Open Sans 300/400/600/700 + Tenor Sans)
   moves into the root layout's `<head>`; `layout.test.tsx` asserts the
   hoisted stylesheet. `next/font` is avoided because its bundler-only
   loader does not run under vitest.
3. Vite `src/index.css` → `src/app/globals.css` with `@import
'tailwindcss'` + `@source` for the app root and `packages/ui/src`, the
   twin's `@theme` tokens 1:1 (primary scale 50–900 with 600 = `#ff63b5`,
   brand `#ff63b5`, ink `#000000`, muted `#666666`, meta
   `rgba(0,0,0,0.5)`, date `#999999`, label `#bfbfbf`, latest `#4d4d4d`,
   copyright `#1a1a1a`, surface `#fafafa`, border-soft `#f2f2f2`, page
   `whitesmoke`, Tenor Sans `--font-serif`, Open Sans `--font-sans`) and
   the `@layer base` rules (smooth scroll, whitesmoke/`#666666` body, pink
   `::selection`).
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → skip link → `Header` → `main`
   (FeaturedFlex → BlogGrid → InstagramStrip) → `Footer`. All `href="#"`
   anchors stay plain `<a>` (no router; static export has no client-side
   navigation).
5. `'use client'` on exactly 4 files — `Header` (menu open state),
   `OffCanvasMenu` (query state + submit handler), `FeaturedFlex` (slide
   index + 5000ms interval) and `Footer` (newsletter form state); `page`,
   `layout`, `BlogGrid`, `BlogCard`, `InstagramStrip`, `SocialIcons` stay
   server components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button` in
   `Footer`, `ButtonLink` in `BlogCard`, `cn` in `OffCanvasMenu` /
   `SocialIcons`).
7. Vite entry (`main.tsx`, `index.html`, `vite.config.ts`, the
   `injectUiSource` plugin) is dropped: the App Router route segment provides
   the entry and `globals.css` carries explicit `@source` directives; static
   export via `next.config.mjs` `output: 'export'` +
   `images.unoptimized: true` (all images are plain `<img>` with seeded
   picsum URLs).
8. `App.test.tsx` splits into `layout.test.tsx` (metadata + font stylesheets
   - `lang`) and `page.test.tsx` (skip link, landmark composition, section
     order of the three labelled main regions, banner-before-footer order,
     shell classes); the seven component test files port 1:1 with no assertion
     deltas (the off-canvas link-click test keeps its one-shot
     `preventDefault` listener against jsdom hash navigation).
9. Provenance scrub: no file under `apps/clamor/` may name the source design
   or its domain (the twin's neutral "reference design"/"reference
   stylesheet" wording is kept; the fixed-copy note in `data.ts` is reworded
   to avoid PR-specific language).
10. `package-lock.json` is committed (npm workspaces), unlike the React
    repo's bun lockfile rule.

## Recreation decisions (inherited from the twin)

- Brand name "Shout" → "Clamor"; multi-page links (Single Blog, About me,
  Contact me, Read More, latest-post titles, menu/footer/social links) are
  decorative anchors to `#`.
- Photos → seeded picsum placeholders (`picsum.photos/seed/clamor-<n>/…`):
  slides 1–5 (1200×600), posts 1–9 (600×400 / 600×300 / 400×400 pairs),
  Instagram 1–8 (300×200), latest 1–4 (80×80), footer portrait 200×200,
  menu portrait 120×120, menu Instagram 1–4 (300×150); no assets copied.
- Icons → lucide-react (`Menu`, `X`, `Search`, `ChevronLeft`,
  `ChevronRight`, `Play`, `Music`, `MessageCircle`, `ArrowRight`,
  `Calendar`); the four brand social icons are hand-inlined SVG paths
  (never copied assets).
- Copy quirks of the twin are kept, including its three documented typo
  fixes ("Unobtrusive", "places to visit", "Audio Post") and the lorem
  excerpt.
- The featured slider is a tiny `useState` opacity crossfade with labelled
  prev/next chevrons and a 5000ms interval (the source uses owl-carousel);
  the intro panel is static.
- The off-canvas panel mounts/unmounts on `open` (no slide transition under
  jsdom) and is a fixed right-hand white panel at 360px.
- Skip link "Skip to main content" (existing convention).

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx tsc --noEmit`)
- [x] Lint clean (`npx eslint .` → 0 errors)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for the
      app
- [x] Build succeeds (`npm run build -w @free-nextjs-templates/clamor`,
      static export produces `out/index.html` with the metadata title
      "Clamor — Blog Template", the Open Sans + Tenor Sans stylesheet, the
      componentdock.com credit and the `clamor-*` picsum seeds)
- [x] Section order matches the React twin 1:1 (skip link → Header →
      FeaturedFlex → BlogGrid → InstagramStrip → Footer)
- [x] Design tokens from the twin used in `@theme` (brand #ff63b5 + primary
      scale, ink #000000, muted #666666, surface #fafafa, page whitesmoke,
      Tenor Sans serif, Open Sans sans)
- [x] Header: absolute white wordmark "Clamor." + hamburger toggle with
      `aria-expanded`/`aria-controls`, Menu → X icon swap, opening the
      off-canvas panel and closing it again
- [x] Off-canvas menu: search form that does not navigate, four uppercase
      links with Blog `aria-current="page"` in pink, About Me block, 2×2
      Instagram tiles, close via X button or link click, renders nothing
      while closed
- [x] Featured flex: pink intro panel with h1 + uppercase sub-line, 5 seeded
      slides with overlay/title/meta, first active, labelled wrapping
      prev/next, 5000ms autoplay with unmount cleanup
- [x] Blog grid: label + serif heading, 9 cards in twin order with image
      hover scale, video play button, quote blockquote without a heading,
      audio area, gallery pair, meta/excerpt/Read More on every card
- [x] Instagram strip: heading + exactly 8 tiles with per-index alt text in
      a 2/4/8-column grid
- [x] Footer: About Me / Latest Blog ×4 / Newsletter columns, newsletter
      invalid → `role="alert"` + `aria-invalid` (no status), valid →
      `role="status"` replacing the form, copyright bar + Component Dock
      credit link
- [x] `'use client'` on exactly 4 files (`Header`, `OffCanvasMenu`,
      `FeaturedFlex`, `Footer`); `page`/`layout`/`BlogGrid`/`BlogCard`/
      `InstagramStrip`/`SocialIcons` are server components
- [x] No ColorLib/source-slug strings anywhere under `apps/clamor/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [x] TEMPLATES.md: BOTH Shout rows (Blog line 291, Fashion line 1813)
      marked `[x]`
