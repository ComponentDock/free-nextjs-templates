# Template: Journal (Lifestyle Blog Template)

## Purpose

Journal is a single-page lifestyle blog website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Original" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router with
static export + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Original" — lifestyle blog template
  (source: https://colorlib.com/wp/template/original/).
  TEMPLATES.md has ONE copy of this item (Blog line 282 — mark it `[x]`
  when done).
- **Screenshot:** `original-free-template.jpg`: clean magazine-style blog on
  white; thin top bar with a black "Breaking News" pill + rotating headline
  left and six social icons right; white logo area with bold uppercase
  "Journal"-style wordmark + tagline; black sticky nav with a white
  Subscribe button, uppercase links and a search toggle; full-width hero
  photo carousel with a black tag pill + black headline bar on the active
  slide and grey chevron controls; three-column intro row (text panel with
  an outlined square Read More button + two photo cards with centered black
  category boxes that fill indigo on hover); alternating image-left /
  image-right blog posts with an absolute white date box (day numeral +
  month), tag, bold headline, excerpt and `By author · comments` meta; a
  centered square Read More button; right sidebar (underline search,
  newsletter, advertisement, latest posts with 115px thumbs, tag chips);
  Instagram strip "Follow us @ Instagram" with chevrons; centered footer
  with uppercase links, six socials and a copyright line with a heart. The
  only strong color is the deep indigo accent `#30336b`.
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/journal`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** TopBar (ticker +
  socials) → Navbar (logo area + sticky nav) → main (HeroSlider →
  MagazineIntro → `lg:grid-cols-12` row [BlogList in `col-span-9` |
  Sidebar in `col-span-3`] → InstagramFeed) → Footer; the nav Subscribe
  button opens the newsletter modal.
- **Design tokens extracted from the twin's `index.css`:**
  - Font: **"Open Sans"** (Google Fonts, weights 300/400/600/700) for
    everything; body 400, lh 1.7, color `#4f4d4d` on white.
  - Accent **deep indigo `#30336b`** (buttons hover fill, category boxes,
    tag chips, post title hover, ticker link hover, instagram overlay,
    footer credit hover, primary-600 of the shared Button scale).
  - Ink **`#000000`** (nav bar, hero tag pill + headline bar, category
    boxes, headings, date numerals) · near-black **`#0d0d0d`** (Subscribe
    button).
  - Greys: body/nav/footer links `#4f4d4d`, meta `#878787`, post tag
    `#a1a1a1`.
  - Borders: `#dcdcdc` (square buttons, instagram top), `#e1e1e1` (logo
    area), `#c5c5c5` (tag chips), `#787878` (date box + newsletter
    inputs), `#bbbec1` (search underline/placeholder).
  - Square button recipe: 1px `#dcdcdc` border, radius 0, min-width 175px,
    height 60px, 14px uppercase, letter-spacing 3px, black text, shadow
    `0 0 30px rgba(0,0,0,0.1)`; hover bg+border `#30336b`, white text.
  - Primary scale `#eeeff8 … #141537` with `--color-primary-600: #30336b`
    so the shared `Button` renders the accent.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/journal-<n>/<w>/<h>`); icons → lucide-react (Menu,
  Search, X, ChevronLeft, ChevronRight, ChevronDown, Heart) + inline SVG
  BrandIcon for the six socials (lucide removed brand icons) and the
  Instagram overlay glyph; no assets copied. The hero auto-advances (4s),
  the ticker rotates (3s), the Instagram strip auto-advances (5s);
  newsletter forms validate email and show a success state; the nav has
  Pages / Catagory / Megamenu menus on desktop and accordions in the
  off-canvas mobile dialog.

Journal lives in `apps/journal` and uses shared components from
`packages/ui` (Button, cn).

## Requirements

### Requirement: Top bar ticker

The system SHALL render a thin white top bar with an auto-rotating
breaking-news ticker on the left and six social icons on the right.

#### Scenario: Ticker content and rotation

- **GIVEN** the Journal page is rendered
- **WHEN** the top bar is displayed
- **THEN** it SHALL show a black "Breaking News" pill followed by the
  current headline from Hello World! / Hello Universe! / Hello Journal! /
  Hello Earth! / Hello Component Dock!
- **AND** the headline SHALL rotate every 3000ms, cycling back to the
  first after the last
- **AND** it SHALL show the six social icons Pinterest, Facebook, Twitter,
  Dribbble, Behance and Linkedin on the right

### Requirement: Logo area and sticky navigation

The system SHALL render a white logo area with the wordmark and tagline,
followed by a black magazine nav with a Subscribe button, the desktop
menus, an expanding search control, a hamburger and the off-canvas mobile
menu.

#### Scenario: Logo area

- **GIVEN** the page is rendered
- **WHEN** the header is displayed
- **THEN** it SHALL show the wordmark "Journal" (uppercase, bold) linked
  to `#top` with the tagline "Lifestyle Blog" beneath it

#### Scenario: Desktop menu

- **GIVEN** the nav is rendered on a large screen
- **WHEN** the desktop menu is displayed
- **THEN** it SHALL list Home (`aria-current="page"`), a "Pages" toggle
  (`aria-expanded`/`aria-haspopup`) with Home / About Us / Single Post /
  Contact / Coming Soon, a "Catagory" toggle with the two-level groups
  Lifestyle (Fashion, Travel) and Music (Rock, Jazz), "About Us", a
  "Megamenu" toggle opening a four-column panel of five items each
  (Headline 1–4), and "Contact"
- **AND** each toggle SHALL close its own panel when clicked again, and
  opening one panel SHALL close the others

#### Scenario: Sticky state

- **GIVEN** the nav is rendered
- **WHEN** the page is scrolled past 100px
- **THEN** the nav SHALL become fixed at the top with a white background
  and a shadow, its links SHALL switch to the body grey (Home to accent),
  and its height SHALL shrink from 100px to 70px
- **AND** scrolling back to the top SHALL restore the black bar

#### Scenario: Search control

- **GIVEN** the nav is rendered on a large screen
- **WHEN** the user presses the Search icon button
- **THEN** an inline search input (placeholder "Search something...")
  SHALL expand with a labelled Close search button
- **AND** pressing Close search SHALL collapse it again

#### Scenario: Subscribe modal

- **GIVEN** the nav is rendered
- **WHEN** the user presses the Subscribe button
- **THEN** a labelled dialog SHALL open with the heading "Subscribe to
  our newsletter", the blurb "Get the latest stories straight to your
  inbox." and the shared email form
- **AND** it SHALL close via the red close button (labelled "Close
  newsletter") or a click on the backdrop

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user presses the hamburger (`aria-expanded`, Open menu /
  Close menu labels)
- **THEN** a `role="dialog"` labelled "Menu" SHALL open with a `nav
aria-label="Mobile"` listing Home, the expandable Pages / Catagory /
  Megamenu accordions, About Us, Contact and the six social icons
- **AND** it SHALL close via the X, the backdrop, or picking any link

### Requirement: Hero carousel

The system SHALL render a full-width hero carousel of three photo slides
with the tag and headline shown only on the active slide.

#### Scenario: Slide content

- **GIVEN** the page is rendered
- **WHEN** a hero slide is active
- **THEN** it SHALL show the black "lifestyle" tag pill and an uppercase
  headline on a black bar — "Take a look at last night's party!", "We
  love colors in 2018" or "10 Tips to organize the perfect party"
- **AND** non-active slides SHALL render their photo without the overlay

#### Scenario: Slider navigation

- **GIVEN** any slide is active
- **WHEN** the user presses the labelled Previous slide / Next slide
  chevrons
- **THEN** the track SHALL translate to the corresponding slide, wrapping
  around at both ends
- **AND** it SHALL auto-advance every 4000ms, cycling back to the first
  slide after the last

### Requirement: Magazine intro row

The system SHALL render a three-column intro row below the hero with an
editorial text panel and two photo cards.

#### Scenario: Intro content

- **GIVEN** the page is rendered
- **WHEN** the "Magazine intro" region is displayed
- **THEN** the text panel SHALL show the small accent rule, the tag
  "Lifestyle", the heading "Welcome to this Lifestyle blog", the lorem
  intro paragraph and a square outlined Read More button
- **AND** each photo card SHALL show its photo with a centered black box
  ("Lifestyle posts" / "latest posts") that fills the accent on hover

### Requirement: Blog post list

The system SHALL render five blog posts in an alternating image-left /
image-right layout, the third spanning the full column, plus a load-more
button.

#### Scenario: Post rows

- **GIVEN** the page is rendered
- **WHEN** the "Latest posts" region is displayed
- **THEN** it SHALL show five articles in twin order with day/month date
  boxes ("12 march" … "05 jan"), the "Lifestyle" tag, the title, the
  excerpt and the `By james smith · 3 comments` meta
- **AND** rows 2, 4 and 5 SHALL flip the image to the right on `md`
  screens while row 3 (fullWidth) SHALL stack image above content
- **AND** the list SHALL end with a centered square "Read More" button

### Requirement: Sidebar widgets

The system SHALL render a right sidebar with search, newsletter,
advertisement, latest posts and tags widgets.

#### Scenario: Search widget

- **GIVEN** the sidebar is displayed
- **WHEN** the search form is submitted
- **THEN** it SHALL be a `role="search"` form with an underline input
  (placeholder "Search") whose submit does NOT navigate the page

#### Scenario: Newsletter widget

- **GIVEN** the sidebar is displayed
- **WHEN** the "Subscribe to my newsletter" widget is rendered
- **THEN** it SHALL show the shared email form (40px input + square
  Subscribe button)
- **AND** submitting an invalid email SHALL show `role="alert"` with
  `aria-invalid` and the message "Please enter a valid email address."
- **AND** submitting a valid email SHALL replace the form with
  `role="status"` "Thanks for subscribing! Please check your inbox."
- **AND** after an error, correcting the email and resubmitting SHALL
  recover to the success state

#### Scenario: Advertisement and latest posts

- **GIVEN** the sidebar is displayed
- **WHEN** the widgets are rendered
- **THEN** it SHALL show an "Advertisement" heading with a 300×250 ad
  image
- **AND** it SHALL show "Latest Posts" with four rows (115px thumb,
  tag, bold title, date)

#### Scenario: Tags widget

- **GIVEN** the sidebar is displayed
- **WHEN** the "Tags" widget is rendered
- **THEN** it SHALL show the eight chips design, fashion, travel, music,
  party, video, photography, adventure
- **AND** hovering a chip SHALL fill it accent with white text

### Requirement: Instagram feed strip

The system SHALL render a bordered Instagram strip with a translating
carousel of seven square photos.

#### Scenario: Strip content and controls

- **GIVEN** the page is rendered
- **WHEN** the "Follow us @ Instagram" region is displayed
- **THEN** it SHALL show the heading and seven square photos, four
  visible per view
- **AND** the labelled Previous photos / Next photos chevrons SHALL step
  the track with wrap-around
- **AND** the track SHALL auto-advance every 5000ms
- **AND** hovering a photo SHALL show the accent overlay with the
  Instagram glyph

### Requirement: Footer

The system SHALL render a centered footer with uppercase nav links, six
social icons and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the nav links Home, About Us, Lifestyle, Travel,
  Music, Contact and the six social icons
- **AND** the copyright SHALL read "Copyright © 2026 All rights reserved |
  This template is made with ♥ by Component Dock", with "Component Dock"
  linking to `https://www.componentdock.com/`

### Requirement: Page composition and metadata

The system SHALL compose the page in the reference section order and
export static metadata.

#### Scenario: Landmarks and order

- **GIVEN** the page is rendered
- **WHEN** the document is inspected
- **THEN** it SHALL contain banner, main and contentinfo landmarks
- **AND** the region order SHALL be Featured posts → Magazine intro →
  Latest posts → Sidebar → Follow us @ Instagram
- **AND** the root shell SHALL carry `min-h-screen bg-white font-sans`

#### Scenario: Metadata and static export

- **GIVEN** the app is built with static export
- **WHEN** `out/index.html` is inspected
- **THEN** it SHALL carry the title "Journal — Lifestyle Blog Template",
  the Open Sans stylesheet, the componentdock.com credit and the
  rendered `journal-*` picsum seed URLs

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/journal/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/journal/` (excluding `node_modules`,
  `.next`, `out`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Journal — Lifestyle Blog Template",
   description from the twin's `index.html` with "React" → "Next.js");
   asserted by `layout.test.tsx` instead of `App.test.tsx`'s
   `document.title`.
2. `index.html` Google Fonts `<link>` (Open Sans 300/400/600/700) → root
   layout `<head>`; `layout.test.tsx` asserts the stylesheet link.
3. Vite `src/index.css` → `src/app/globals.css` with `@import
'tailwindcss'` + `@source` for the app root and `packages/ui/src`, the
   twin's `@custom-variant dark`, `@theme` tokens 1:1 (accent `#30336b`,
   ink `#000000`, nearblack `#0d0d0d`, body `#4f4d4d`, meta `#878787`,
   tag `#a1a1a1`, line `#dcdcdc`, hairline `#e1e1e1`, chip `#c5c5c5`,
   input `#787878`, search `#bbbec1`, the full primary scale, Open Sans
   `--font-sans`) and the `@layer base` body rule (white bg, `#4f4d4d`,
   lh 1.7).
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → `TopBar` → `Navbar` → `main`
   (HeroSlider → MagazineIntro → the `lg:grid-cols-12` row [BlogList |
   Sidebar] → InstagramFeed) → `Footer`. All `href="#top"` anchors stay
   plain `<a>` (no router).
5. `'use client'` on exactly 9 files — `TopBar` (ticker interval),
   `Navbar` (sticky/search/mobile/modal state), `DesktopMenu` (dropdown
   state), `MobileMenu` (accordion state), `NewsletterModal` (close
   handler), `NewsletterForm` (form state), `HeroSlider` (slide index +
   4000ms interval), `InstagramFeed` (offset + hover state + 5000ms
   interval) and `Sidebar` (search form `onSubmit`); `page`, `layout`,
   `BlogList`, `MagazineIntro`, `Footer`, `BrandIcon` stay server
   components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button` in
   `MagazineIntro`/`BlogList`/`NewsletterForm`, `cn` in
   `Navbar`/`DesktopMenu`/`MobileMenu`/`BlogList`/`BrandIcon`/
   `NewsletterForm`).
7. Tests: `App.test.tsx` splits into `layout.test.tsx` (metadata +
   Open Sans stylesheet + lang) and `page.test.tsx` (composition/
   landmark/order assertions plus a shell-class check); the 11 component
   test files port 1:1.
8. Build gate: `npm run build` runs `next build` with static export
   (`output: 'export'`), verified by `scripts/verify-app.sh journal`.
9. Package name `@free-react-templates/journal` →
   `@free-nextjs-templates/journal`; no react-router anywhere; no
   `injectUiSource` plugin (the `@source` lines replace it).
10. Static export constraints: no server-only APIs, no dynamic routes;
    images are plain `<img>` with `images.unoptimized: true`.
11. The twin's source-name comment references ("the original's ...") are
    reworded to neutral "reference design" phrasing and the
    `originalBtnClasses` constant is renamed `journalBtnClasses`, so the
    provenance grep stays clean.

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx tsc --noEmit`)
- [x] Lint clean (`npx eslint .` → 0 errors)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for the app
- [x] Build succeeds (`npm run build -w @free-nextjs-templates/journal`,
      static export produces `out/index.html`)
- [x] Section order matches the React twin 1:1 (TopBar → Navbar →
      HeroSlider → MagazineIntro → BlogList | Sidebar → InstagramFeed →
      Footer)
- [x] Design tokens from the twin used in `@theme` (accent #30336b, ink
      #000000, nearblack #0d0d0d, body #4f4d4d, meta #878787, tag #a1a1a1,
      line #dcdcdc, hairline #e1e1e1, chip #c5c5c5, input #787878, search
      #bbbec1, primary scale, Open Sans)
- [x] Top bar: 5-headline ticker rotating every 3000ms + six social icons
- [x] Navbar: wordmark/tagline, sticky scroll state, Pages/Catagory/
      Megamenu dropdowns, expanding search, Subscribe modal, off-canvas
      mobile dialog with accordions
- [x] Hero: 3 slides, auto-advance 4000ms, labelled prev/next wrapping,
      tag + headline only on the active slide
- [x] Blog list: 5 posts alternating, third full-width, date boxes, meta,
      square Read More button
- [x] Sidebar: search (preventDefault submit), newsletter (valid →
      `role="status"` success replacing the form, invalid → `role="alert"` + `aria-invalid`, recovery), advertisement, 4 latest posts, 8 tag
      chips
- [x] Instagram strip: 7 photos, labelled prev/next wrap-around, 5000ms
      auto-advance, hover overlay
- [x] Footer: 6 links, 6 socials, copyright + heart + Component Dock link
- [x] `'use client'` on exactly 9 files; `page`/`layout` are server
      components
- [x] No ColorLib/source-slug strings anywhere under `apps/journal/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [x] TEMPLATES.md: the single Original row (Blog line 282) marked `[x]`
