# Template: Lensly (Photography / Portfolio)

## Purpose

Lensly is a single-page wedding & event photography portfolio template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the React
pipeline's `apps/lensly` app, which itself is an original recreation of the
ColorLib free "Capture 2" design (see TEMPLATES.md — listed under Bootstrap
line 359, Photography line 2524, and Wedding line 3181), built under the
monorepo stack: Next.js App Router (static export) + React 19 + Tailwind CSS 4

- TypeScript.

The original is a dark, elegant photographer landing page: a transparent dark
navbar over a full-height photo hero ("Wedding & Event Photographer"), a
12-tile "See My Works" portfolio grid with hover overlays, a black "About Me"
section with circular social icons, a "See The Video" play block with a
lightbox, a light testimonial row ("What Client Says"), a "News / Events"
blog strip, and a black footer (About blurb, Quick Links, Newsletter form,
bottom bar). Lensly recreates that structure section-for-section with
matching layout, colors, typography, and content types (no ColorLib assets
copied).

## Design reference (replication findings)

Inherited from the React prep (`free-react-templates` spec
`template-lensly`) — the React twin is the PRIMARY reference for this port:

- **Original:** ColorLib "Capture 2" — free wedding & event photographer
  website template (source: https://colorlib.com/wp/template/capture-2/).
  New name: **lensly** (photography "lens"; single word, no collision with
  `ls apps/` or existing spec folders).
- **Live preview DOM analyzed (React prep):** the TEMPLATES.md slug
  `capture-2` returns HTTP 404 on the preview host — the real preview is
  `https://preview.colorlib.com/theme/capture2/` (HTTP 200, ~18KB) +
  stylesheets `css/style.css` (~24KB, custom) and `css/bootstrap.min.css`
  (Bootstrap 4.3.1, **re-themed**: `--primary: #f4ad2d`, `--yellow: #f4ad2d`),
  plus owl.carousel, fancybox, aos, flaticon/icomoon icon fonts. Google
  Fonts: `Muli:400,700|Hepta+Slab:400,700` (Muli is now served as **Mulish**
  on Google Fonts — same family, use the current name). The TEMPLATES.md
  screenshot (`capture2-free-template.jpg`, 1200×946) confirms the visual
  design: transparent dark navbar with white "CAPTURE" logo +
  Home/About/Photography/Event/Contact links, photo hero of a kissing couple
  with dark overlay, white eyebrow "Hey there! I'm Craig Smith", **amber
  serif headline** "Wedding & Event Photographer", amber "Contact Me" button,
  white "See My Works" section with a 3×4 photo grid, dark About Me section,
  black footer.
- **Section order (1:1):** navbar (absolute over the hero, transparent dark
  `rgba(0,0,0,.5)`; on scroll → fixed white bar + shadow `4px 0 20px -5px
rgba(0,0,0,.2)`, amber logo/active link, black links; mobile: hamburger →
  300px white off-canvas panel from the right with close button) → 677px
  photo hero (dark `rgba(0,0,0,.3)` overlay, white eyebrow "Hey there! I'm
  Craig Smith", amber Hepta Slab h1 "Wedding & Event Photographer" weight
  900, white paragraph, amber "Contact Me" button) → white "My Works"
  section (amber eyebrow + serif h2 "See My Works", 12-tile grid 4/3/2 cols,
  radius 4px, hover `rgba(0,0,0,.4)` overlay + image scale(1.1) + centered
  icon/label fade-in; tags web/brand/design → Camera/Heart/Aperture icons)
  → black (#000) about section (portrait left; "About Me" h3 + two lorem
  paragraphs + 4 circular 50px social buttons bg `rgba(255,255,255,.2)`,
  amber icons, hover white) → white "See The Video" section (amber eyebrow +
  serif h2, media block with `rgba(0,0,0,.2)` overlay, 70px circular
  2px-white-border play button → full-screen video lightbox dialog: dark
  backdrop, 16:9 iframe, X close, Escape close) → `#f8f9fa` testimonials
  (amber eyebrow "Testimonials" + serif h2 "What Client Says", 3 white quote
  cards) → white "News / Events" section (amber eyebrow "News" + serif h2
  "Events", 3 post cards: image, meta line `#ccc` "July 17, 2019 by Admin",
  22px title link black → amber on hover, excerpt) → black (#000) footer
  (About blurb col-span-3, nested 2-col block: Quick Links + Newsletter form
  with amber subscribe, bottom bar border `rgba(255,255,255,.1)` with
  `© <year> Lensly. All rights reserved.` + Component Dock credit).
- **Design tokens extracted from `css/style.css` + re-themed
  `bootstrap.min.css` (Bootstrap 4.3.1):**
  - Fonts: **"Hepta Slab", serif** for headings (hero h1 weight 900, section
    h2s), **"Mulish", sans-serif** for body + nav (the original's "Muli" is
    now served as Mulish on Google Fonts). Loaded via `<link>` in the root
    layout's `<head>`.
  - Brand amber: **#f4ad2d** — the re-themed Bootstrap `--primary`; hero h1,
    section eyebrows, nav hover/active, scrolled logo/active link, blog title
    hover, social icons on dark, subscribe button, hero CTA.
  - Black: **#000** — about section bg, footer bg, portfolio hover overlay
    base, blog title color.
  - Light gray: **#f8f9fa** (testimonials band); meta text **#ccc**; body
    copy **#666666**; ink **#212529**.
  - Overlays: hero `rgba(0,0,0,.3)`, works hover `rgba(0,0,0,.4)`, video
    `rgba(0,0,0,.2)`, navbar over hero `rgba(0,0,0,.5)`, footer link color
    `rgba(255,255,255,.5)`, footer top border `rgba(255,255,255,.1)`.
  - Buttons: `btn-primary` bg #f4ad2d / text #212529 / border #f4ad2d,
    Bootstrap radius ~4px.
  - Sections: responsive padding rhythm (`py-16 md:py-24 lg:py-28`); hero
    `min-height: 677px`.
- **Recreation decisions (carried 1:1 from the React twin):** navbar =
  absolute over hero, transparent dark (white "Lensly" uppercase logo +
  white links), turns white + shadow on scroll (amber logo + active link,
  black links), mobile hamburger → 300px slide-in panel with close button;
  hero = full-bleed photo + dark overlay, white eyebrow, amber serif h1,
  white paragraph, amber "Contact Me" ButtonLink; works = 12-tile responsive
  grid with hover overlay + zoom (data tags web/brand/design drive the hover
  icon); about = black section, portrait left, "About Me" + two paragraphs +
  4 circular social buttons (inline SVG brand paths); video = 70px circular
  play button → lightbox dialog with the Vimeo placeholder iframe; testimonials
  = 3 light-gray-band cards; events = 3 post cards with meta/title/excerpt;
  footer = black, About blurb + Quick Links + Newsletter form + bottom bar
  with the repo-standard Component Dock credit (already present in the twin);
  images picsum-seeded (`picsum.photos/seed/lensly-N/w/h` + pinned
  `picsum.photos/id/64/1920/1280` hero); fonts Google Fonts `<link>` (Mulish
  - Hepta Slab); icons via lucide-react.

> **Hero photo deviation (React prep, 2026-08-12):** the arbitrary
> `lensly-1` seed rendered an Empire State Building double-exposure — wrong
> subject for a wedding photographer hero. Screened picsum IDs with a
> warm/bright pixel metric + vision; pinned `https://picsum.photos/id/64/
1920/1280` (golden-hour woman in white with bouquet, bride-like subject).
> Carried 1:1 into this port (same `HERO_IMAGE` constant).

Lensly lives in `apps/lensly` and uses shared components from `packages/ui`
(Button, ButtonLink, Card, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a full-width navbar that is transparent dark over the
hero and turns solid white on scroll.

#### Scenario: Nav content

- **GIVEN** the Lensly page is rendered
- **WHEN** the navigation bar is displayed at the top of the page
- **THEN** it SHALL show the site name "Lensly" in uppercase white text on
  the left
- **AND** it SHALL show the links Home, About, Photography, Event, and
  Contact
- **AND** the bar SHALL be transparent with a dark tint over the hero

#### Scenario: Scroll state

- **GIVEN** the page is scrolled past the hero
- **WHEN** the navigation bar is displayed
- **THEN** it SHALL have a solid white background with a subtle shadow
- **AND** the logo and the active/hover link SHALL be amber (#f4ad2d) and
  the other links black

#### Scenario: Mobile menu

- **GIVEN** the navigation is displayed on a narrow viewport
- **WHEN** the user activates the hamburger control
- **THEN** a slide-in menu SHALL open showing the nav links
- **AND** the user SHALL be able to close it with a close control

### Requirement: Hero section

The system SHALL render a full-height photo hero with an eyebrow, an amber
serif headline, a paragraph, and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show a full-width photographic background with a dark
  overlay
- **AND** it SHALL show the white eyebrow text "Hey there! I'm Craig Smith"
- **AND** it SHALL show the heading "Wedding & Event Photographer" in the
  serif display font, colored amber (#f4ad2d)
- **AND** it SHALL show a supporting paragraph
- **AND** it SHALL show an amber "Contact Me" button with dark text

### Requirement: Works portfolio grid

The system SHALL render a centered "See My Works" header and a responsive
grid of portfolio image tiles with hover overlays.

#### Scenario: Works section content

- **GIVEN** the page is rendered
- **WHEN** the works section is displayed
- **THEN** it SHALL show an amber eyebrow label "My Works" above the serif
  heading "See My Works", centered
- **AND** it SHALL show a grid of twelve image tiles (4 across on desktop,
  collapsing to 2 on smaller screens)

#### Scenario: Tile hover

- **GIVEN** a portfolio tile is displayed
- **WHEN** the user hovers or focuses the tile
- **THEN** a dark overlay SHALL appear and the image SHALL zoom slightly
- **AND** a centered label/icon SHALL fade in

### Requirement: About section

The system SHALL render a black two-column about section with circular social
buttons.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL have a black (#000) background
- **AND** it SHALL show a portrait image on the left and the heading "About
  Me" with two supporting paragraphs on the right
- **AND** it SHALL show a row of four circular social buttons with amber
  icons

### Requirement: Video section

The system SHALL render a "See The Video" section with a centered play
button that opens a video lightbox.

#### Scenario: Video block

- **GIVEN** the page is rendered
- **WHEN** the video section is displayed
- **THEN** it SHALL show the amber eyebrow "See The Video" above the serif
  heading "See The Video", centered
- **AND** it SHALL show a media block with a dark overlay and a centered
  70px circular play button with a white border and white icon

#### Scenario: Play interaction

- **GIVEN** the play button is displayed
- **WHEN** the user activates it
- **THEN** a video lightbox dialog SHALL open with a 16:9 iframe
- **AND** the dialog SHALL close via its close control, the Escape key, or a
  backdrop click

### Requirement: Testimonials

The system SHALL render a light-gray testimonials section with three quote
cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL have a light-gray (#f8f9fa) background
- **AND** it SHALL show the amber eyebrow "Testimonials" above the serif
  heading "What Client Says", centered
- **AND** it SHALL show three cards — "The Best Photographer", "Easy To
  Work With", and "Professional Photographer" — each with a quote paragraph

### Requirement: News / Events section

The system SHALL render a white "Events" section with three blog post cards.

#### Scenario: Post cards

- **GIVEN** the page is rendered
- **WHEN** the events section is displayed
- **THEN** it SHALL show the amber eyebrow "News" above the serif heading
  "Events", centered
- **AND** it SHALL show three post cards, each with an image, a meta line
  (e.g. "July 17, 2019 by Admin"), a title link, and an excerpt
- **AND** a card title SHALL turn amber on hover

### Requirement: Footer

The system SHALL render a black footer with an about blurb, quick links, a
newsletter form, and a bottom bar.

#### Scenario: Footer columns

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL have a black (#000) background
- **AND** it SHALL show an "About Me" column with a short description
- **AND** it SHALL show a "Quick Links" column with the links About Us,
  Testimonials, Terms of Service, Privacy, and Contact Us
- **AND** it SHALL show a "Newsletter" column with an email input and an
  amber subscribe button
- **AND** the bottom bar SHALL carry the repo-standard footer credit

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and page metadata carrying the document title.

#### Scenario: Full page render

- **GIVEN** the Lensly app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose navbar, hero, works, about, video,
  testimonials, events, and footer inside the main landmark in the
  original's order
- **AND** the `metadata` export of the root layout SHALL carry the title
  "Lensly — Wedding & Event Photographer" (static export has no runtime
  `document.title`)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/lensly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/lensly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

1. `index.html` `<title>`/`<meta name="description">` → the `metadata` export
   of `src/app/layout.tsx` (title "Lensly — Wedding & Event Photographer";
   description ported with "built with React" → "built with Next.js").
2. `index.html` Hepta Slab `400;700;900` + Mulish `400;700` `css2?family=`
   `<link>` + both preconnects → the root layout `<head>` (verbatim).
3. Vite `src/index.css` → `src/app/globals.css`: `@import 'tailwindcss'` +
   the conventions-required `@source` lines (`../..` and
   `../../../../packages/ui/src`); the twin's class-based
   `@custom-variant dark` KEPT 1:1 (light-only template, kept for
   shared-ui parity); `@theme` tokens ported 1:1; the font comment reworded
   for the root layout ("via the `<link>` in index.html" → "root layout's
   `<head>`").
4. `main.tsx` / `App.tsx` → `src/app/page.tsx` (server component; the
   twin's `useEffect(document.title)` is dropped — the title lives in
   `metadata` — everything else, including the `flex min-h-screen flex-col
bg-white font-sans text-ink` wrapper, the `main flex-1` landmark and the
   exact section order, is kept 1:1).
5. **`'use client'` on exactly 4 files** — every file that itself uses a
   hook or an event handler: `Navbar` (scroll + mobile-menu state), `Video`
   (lightbox open state), `VideoLightbox` (Escape effect), `Footer`
   (newsletter form state). `Hero`, `Works`, `About`, `Testimonials`,
   `Events`, `page` and `layout` stay server components.
6. ui-import swap: `@free-react-templates/ui` → `@free-nextjs-templates/ui`
   (`cn` in Navbar, `ButtonLink` in Hero, `Card` in Testimonials, `Button`
   in Footer — the twin's only ui imports).
7. `App.test.tsx` → `page.test.tsx` (the `document.title` assertion moves
   out; the section-order + landmark assertions stay) + `layout.test.tsx`
   (title / description / Hepta Slab + Mulish stylesheet / `lang`).
8. App-level `vitest.config.ts` carries the `oxc: { jsx: { runtime:
'automatic' } }` override (the tsconfig's `jsx: "preserve"` would emit
   raw JSX in the test pipeline) — same as every other app here.
9. Plain `<img>` tags (no `next/image`), hash anchors via plain `<a>` (no
   `next/link` needed for same-page anchors), `next.config.mjs` with
   `output: 'export'` + `images.unoptimized`.
10. No react-router, no `import.meta.env`, no Vite plugin, no
    `document.title` effect, no deploy config (Next demo deploy target is
    an open decision — see PIPELINE.md).
11. The video lightbox behaviour (Escape / backdrop / close button), the
    newsletter submit clearing, and the picsum hero pin are unchanged.

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `bash scripts/verify-app.sh lensly` passes: typecheck → lint →
      vitest (100% coverage) → build.
- [x] Section order matches the original 1:1 (navbar → hero → works → about
      → video → testimonials → events → footer).
- [x] Design tokens applied: brand amber #f4ad2d (hero h1, eyebrows, nav
      hover/active, scrolled navbar logo, social icons, blog title hover,
      subscribe button), black #000 (about bg, footer bg), light gray
      #f8f9fa (testimonials), overlays rgba(0,0,0,.3/.4/.5), Hepta Slab
      (headings, weight 900 hero h1) + Mulish (body) fonts.
- [x] Navbar is transparent dark over the hero and turns white with shadow
      on scroll; mobile hamburger opens a closable slide-in menu.
- [x] Hero has the white eyebrow, amber serif h1, paragraph, and amber
      "Contact Me" button on a full-height photo with dark overlay
      (pinned picsum id/64).
- [x] Works grid renders 12 tiles with hover overlay + zoom; about section
      is black with 4 circular amber social buttons; video section has the
      70px circular play button opening the lightbox (Escape + backdrop +
      close).
- [x] Testimonials: 3 cards on #f8f9fa; events: 3 post cards with
      date/author meta, title, excerpt; footer: 3 columns + newsletter +
      bottom bar with the Component Dock credit.
- [x] All images are picsum-seeded placeholders (no ColorLib assets).
- [x] `metadata` title and description ported from the twin's index.html
      (React → Next.js in the description) and asserted in
      `layout.test.tsx`.
- [x] `'use client'` on exactly the 4 hook/handler files listed above; all
      other components, `page` and `layout` stay directive-free.
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in this
      spec, TEMPLATES.md and the PR.
