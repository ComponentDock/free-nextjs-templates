# Template: Dwell (Bootstrap / Real Estate — Apartments)

## Purpose

Dwell is a single-page apartment-rental website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Apart" website template
(source: https://colorlib.com/wp/template/apart/), built under a DIFFERENT
name (**Dwell** — to dwell = to live/reside, apartment-branded; the ColorLib
source name "Apart" is forbidden as the app name) with the monorepo stack:
Next.js App Router (static export) + React 19 + Tailwind CSS 4 + TypeScript.

The original is a real-estate landing page: a full-viewport hero photograph
(loft-style apartment interior) with a dark overlay and a centered
"Excellent Space For Your Next Home" headline + "Take a Tour" button, a
white "Property Information" split panel (photo left, spec list right)
overlapping the hero by 100px, a 4-card "Browse Apartments" grid whose card
titles sit on a tan highlight, a "Featured Apartments" retro 1+2 collage, a
"Love By Our Customers" testimonial carousel, a light "News & Events" blog
grid, a tan social-icon strip, and a white 3-column footer with a subscribe
form and a "Watch Live Streaming" video card. Dwell recreates that structure
1:1 with matching layout, colors, typography, and content kinds (no source
assets copied), ported section-for-section from the finished React twin
`/root/free-react-templates/apps/dwell`.

> NAMING NOTE: the ColorLib source name "Apart" / slug `apart` is FORBIDDEN
> as the app name. **Dwell** is the new, original name — single lowercase
> word, no collision with `apps/` or `openspec/specs/`. Source slug + preview
> URL are recorded below.

## Design reference (replication findings)

- **Original:** ColorLib "Apart" — real-estate/apartment rental landing page.
  Category in TEMPLATES.md: **Bootstrap (216)** (line 337: `- [ ] **Apart** —
https://colorlib.com/wp/template/apart/`). The React pipeline maps that row
  to `dwell`; this repo reuses the same name 1:1.
- **Live preview DOM analyzed (verified by the React prep):** the official
  preview `https://preview.colorlib.com/theme/apart/` is LIVE — HTTP 200,
  title "Apart — Colorlib Website Template". Structure extracted from the
  rendered DOM + HTML source + `css/style.css` + `css/bootstrap.min.css`
  (Bootstrap 4.x with the theme's `--primary` overridden to `#e3c4a8`).
  Screenshot (`apart-free-template.jpg`, 1200×946) confirms the design.
- **Visual design:** modern, clean real-estate aesthetic. Palette: white +
  dark grey/black text + muted beige/tan (`#e3c4a8`) accents. Hero =
  full-viewport interior photograph under a `rgba(0,0,0,.4)` overlay;
  headline in white, tall condensed uppercase Oswald with wide
  letter-spacing; square tan buttons. The "Property Information" panel is a
  white split (photo left / text right) overlapping the hero bottom by 100px
  with a soft shadow. Apartment cards show the photo with the title on a tan
  highlight and the price on a black highlight at the bottom-left.
  Testimonials are white cards with rounded-circle avatars and italic
  quotes. The News section sits on a light grey-blue (`#edf0f5`)
  background. A full-width tan strip of 6 white social icons separates
  content from the white footer (black uppercase headings with tan 2px
  underline, grey links, subscribe input + tan button, video thumbnail with
  a circular white play button).
- **Section order (1:1 from the React twin's `App.tsx` — the twin governs):**
  1. **Navbar** — transparent, absolute over the hero (`top-4`, z-99): logo
     "Dwell**.**" (trailing period in the brand tan) left; right-aligned
     menu Home (active) / About / Apartments (hover/focus dropdown: Apartments,
     Rooms, Suites, Sub Menu → Menu One/Two/Three) / News / Contact; white
     links at `rgba(255,255,255,.6)` idle → `#fff` hover/active, `.05em`
     letter-spacing; mobile hamburger opens a 300px white right slide-in
     panel with a close button.
  2. **Hero** (`#home`) — 100vh (min-height 600px) cover photo + `black/40`
     overlay, centered column: H1 "Excellent Space For Your Next Home"
     (white uppercase Oswald, 4rem desktop, `.1em` letter-spacing), address
     "1105 Madison Plaza Suite 120 Chesapeake, CA, California" (white 1.5rem),
     square tan "Take a Tour" button.
  3. **Property Information** (`#about`) — white split panel, `-mt-[100px]`
     overlap of the hero, soft shadow, photo left / text right: H2
     "Property Information", lorem blurb, spec list (Property Name: **Marga
     Luxury Suite** · Room: **2** · Total Area: **482 Square Feet** ·
     Category: **Modern House** · Launch Date: **Jan 20, 2019** — source
     typos "Feets"/"Lunch" fixed, labels `#777`, values black bold, 10px
     spacing), square tan "Get Details" button.
  4. **Browse Apartments** (`#apartments`) — centered heading + 70×2px tan
     underline + intro, 4-up grid (2-up ≤991px, stacked ≤767px) of 300px
     cards: city name (Nashville / Baltimore / Austin / Atlanta) on a tan
     highlight and price ($130 / $230 / $130 / $150 per night) on a black
     highlight, both using the 10px box-shadow "gutter" trick; centered
     square tan "Browse All Apartments" button below.
  5. **Featured Apartments** (`#featured`) — retro collage: left 48% tall
     card "Baltimore Apartment" $600/night; right 48% column stacks "Austin
     Apartment" $290/night and "Atlanta Apartment" $1,290/night with an 8%
     gutter; same tan/black label treatment; columns stack ≤767px.
  6. **Testimonials** (`#customers`, "Love By Our Customers") — white card
     slides (round avatar, light-weight Oswald name, italic quote) for 6
     customers (Megan Smith, Brooke Cagle, Philip Martin, Steven Ericson,
     Nathan Dumlao, Brook Smith); exactly one slide visible at a time with
     centered dot indicators + prev/next arrows that wrap.
  7. **News & Events** (`#news`) — light `#edf0f5` background, 3-up grid of
     cards: cover image + white `p-4` block with an uppercase small date
     "Jan 20th, 2019" (`#6c757d`) and a black headline link.
  8. **Social strip** — full-width tan band, 6 equally-spaced white social
     icons (Facebook, Twitter, Instagram, LinkedIn, Pinterest, YouTube);
     hover yellow `#eec60a` on deeper tan `#ddb795`.
  9. **Footer** (white) — 3 columns: (1) "About Dwell" blurb + Subscribe
     form (60px input, placeholder "Enter your email", square tan button,
     inline validation → `role="status"` confirmation); (2) "Navigations"
     (two 2-col link lists: Home/Apartments/News/Featured Apartment ·
     About Us/Privacy Policy/Contact Us/Membership) + "Follow Us" (4 social
     icons); (3) "Watch Live Streaming" video thumbnail with a 70×70px
     white circular play button. Copyright bar "© Dwell. All rights
     reserved." + Component Dock credit band.
- **JS behaviors (React twin):** navbar hover/focus dropdown + mobile
  slide-in panel (state), testimonial carousel with wrapping prev/next and
  dots (state), newsletter inline validation (state). The original's Owl
  Carousel / Magnific Popup / AOS / stellar.js parallax are NOT ported — the
  twin's dependency-free state-driven equivalents govern.

## Design tokens (from the reference stylesheet, inherited from the twin's `src/index.css`; ported 1:1 into this app's `src/app/globals.css`)

- **Fonts:** **Oswald** (400/500/700) for ALL headings (`--font-heading`,
  condensed; H1 4rem/900 uppercase `.1em`, section H2 2rem uppercase `.2em`)
  and **Nunito Sans** (400/600/700) for body/nav (`--font-sans`, 1rem,
  line-height 1.7, color `#333`; hero p 1.5rem; nav links `.05em`).
  Loaded via Google Fonts `<link>` (preconnect ×2 + stylesheet) in the root
  layout `<head>`.
- **Brand colors (tokens):**
  - `--color-brand: #e3c4a8` — tan: buttons, 70×2px section underlines,
    unit-9 title highlight + 10px gutter, footer-heading 40×2px underline,
    dropdown-link hover, form focus border, logo dot, social strip bg.
  - `--color-brand-dark: #ddb795` — deeper tan (social hover bg, button
    hover); `--color-brand-hover: #eec60a` — yellow (social icon hover).
  - `--color-ink: #333333` body text; `--color-soft: #edf0f5` News bg;
    `--color-muted: #777777` spec labels; `--color-faint: #737373` footer
    blurb/copyright; `--color-secondary: #6c757d` news date labels.
  - Black `#000` price highlights + headings (via `text-black`); white hero
    text / nav idle `rgba(255,255,255,.6)` / button text; footer links
    `#999999`; hero overlay `rgba(0,0,0,.4)` (`bg-black/40`).
- **Radii:** 0 (square buttons/inputs); 50% (avatars, play button).
- **Spacing/geometry:** hero 100vh min 600px; panel `-mt-[100px]`, text
  padding 50–100px; section padding `7em`; unit-9 cards 300px, grid 4-up
  lg / 2-up sm; collage 48%+48% with 8% gutters; footer padding 7em;
  subscribe input 60px; play button 70×70px; heading underline 70×2px
  (footer 40×2px).
- **Placeholder images (never copy source assets):** seeded picsum —
  `dwell-hero/1920/1080`, `dwell-property/1200/900`, `dwell-1..4/800/600`,
  `dwell-t1..t6/200/200`, `dwell-n1..n3/800/600`,
  `dwell-video/800/500`.
- **Icons:** lucide-react (`ChevronDown`, `Menu`, `X`, `Play`,
  `ChevronLeft`, `ChevronRight`) + inline SVG paths for the 6 social brand
  marks (lucide removed brand icons).

## Requirements

### Requirement: Transparent navbar with dropdown

The system SHALL render a transparent navbar overlaying the hero with the
brand logo, top-level links, an Apartments dropdown, and a mobile menu.

#### Scenario: Desktop navbar

- **GIVEN** the Dwell page is rendered on a desktop viewport
- **WHEN** the navbar is displayed
- **THEN** the navbar SHALL be transparent (absolute over the hero, no
  background bar) and show the logo "Dwell**.**" on the left with the
  trailing period in the brand tan `#e3c4a8`
- **AND** links "Home" (active), "About", "Apartments" (with a
  chevron-down indicator), "News", "Contact" SHALL be right-aligned, white
  at `rgba(255,255,255,.6)` idle and `#fff` on hover/active,
  letter-spacing `.05em`
- **AND** hovering/focusing "Apartments" SHALL reveal a white dropdown with
  the items Apartments, Rooms, Suites, and Sub Menu (Sub Menu itself
  containing Menu One, Menu Two, Menu Three), shadowed
  `0 2px 10px -2px rgba(0,0,0,.25)`, links `#343a40` with tan hover
  `#e3c4a8`

#### Scenario: Mobile menu

- **GIVEN** the Dwell page is rendered on a viewport ≤991px
- **WHEN** the hamburger button is tapped
- **THEN** a white 300px panel SHALL slide in from the right with the same
  links (shadow `-10px 0 20px -10px rgba(0,0,0,.1)`), exposed as a
  `role="dialog"` with a labelled close button
- **AND** tapping the close button or any link in the panel SHALL dismiss it

### Requirement: Full-viewport hero

The system SHALL render a full-viewport hero with a cover photograph, dark
overlay, centered headline, address line, and primary CTA.

#### Scenario: Hero layout and content

- **GIVEN** the Dwell page is rendered
- **WHEN** the hero section is displayed
- **THEN** the hero SHALL be 100vh tall (min-height 600px) with a cover
  photograph and a `rgba(0,0,0,.4)` overlay
- **AND** the headline SHALL read "Excellent Space For Your Next Home" in
  white uppercase Oswald (4rem desktop, letter-spacing .1em), centered
- **AND** the address line SHALL read "1105 Madison Plaza Suite 120
  Chesapeake, CA, California" in white 1.5rem text below the headline
- **AND** a square tan "Take a Tour" button (radius 0, px-5 py-3) SHALL sit
  below the address

### Requirement: Property Information split panel

The system SHALL render a white split panel (photo left, details right) that
overlaps the hero bottom by 100px.

#### Scenario: Panel layout and spec list

- **GIVEN** the Dwell page is rendered
- **WHEN** the Property Information panel is displayed
- **THEN** the panel SHALL be white with `-mt-[100px]` (overlapping the
  hero) and a soft shadow `0 0 20px -5px rgba(0,0,0,.1)`, split into two
  50% columns
- **AND** the left column SHALL be a cover photograph
- **AND** the right column SHALL show the heading "Property Information"
  (Oswald uppercase), a lorem-style paragraph, and a spec list with:
  Property Name: **Marga Luxury Suite** · Room: **2** · Total Area:
  **482 Square Feet** (source "Feets" typo fixed) · Category: **Modern
  House** · Launch Date: **Jan 20, 2019** (source "Lunch Date" typo fixed)
  — values in black bold, labels `#777`, list items spaced 10px
- **AND** a square tan "Get Details" button SHALL be shown below the list

### Requirement: Browse Apartments grid

The system SHALL render the "Browse Apartments" section: a centered heading
with a tan underline, intro copy, and a 4-card apartment grid with
tan/black highlighted labels.

#### Scenario: Section heading

- **GIVEN** the Dwell page is rendered
- **WHEN** the Browse Apartments heading is displayed
- **THEN** the heading SHALL read "Browse Apartments" in uppercase Oswald
  2rem, letter-spacing .2em, centered, with a 70×2px tan `#e3c4a8`
  underline centered beneath it and a lorem intro paragraph

#### Scenario: Apartment cards

- **GIVEN** the Browse Apartments section is displayed
- **WHEN** the cards render
- **THEN** four cards SHALL be shown in a 4-up row on desktop (2-up ≤991px,
  stacked ≤767px), each a 300px-tall cover photo
- **AND** each card SHALL overlay at its bottom-left the city name
  (Nashville, Baltimore, Austin, Atlanta) in white text on a tan `#e3c4a8`
  highlight and the price ($130/night, $230/night, $130/night, $150/night)
  in white text on a black highlight (inline backgrounds with the 10px
  box-shadow gutter)
- **AND** a centered square tan "Browse All Apartments" button SHALL appear
  below the grid

### Requirement: Featured Apartments collage

The system SHALL render the "Featured Apartments" retro collage: one large
card on the left and two stacked cards on the right.

#### Scenario: Collage layout

- **GIVEN** the Dwell page is rendered
- **WHEN** the Featured Apartments section is displayed
- **THEN** the section heading SHALL read "Featured Apartments" with the
  tan underline and intro copy
- **AND** a left 48%-width tall card SHALL show "Baltimore Apartment"
  $600/night
- **AND** the right 48% column SHALL stack two 300px cards — "Austin
  Apartment" $290/night and "Atlanta Apartment" $1,290/night — with an 8%
  gutter between them
- **AND** all three cards SHALL use the same tan title / black price
  highlight treatment
- **AND** on ≤767px the columns SHALL stack full-width (left card 300px
  tall with 8% bottom margin)

### Requirement: Testimonial carousel

The system SHALL render the "Love By Our Customers" carousel with six
testimonials, one slide at a time, dot indicators, and prev/next controls.

#### Scenario: Carousel behavior and slides

- **GIVEN** the Dwell page is rendered
- **WHEN** the testimonial section is displayed
- **THEN** the heading SHALL read "Love By Our Customers" with the tan
  underline and intro copy
- **AND** six testimonial slides SHALL exist, each a white card showing a
  round avatar, the customer name (Megan Smith, Brooke Cagle, Philip Martin,
  Steven Ericson, Nathan Dumlao, Brook Smith) in light-weight Oswald, and an
  italic placeholder quote
- **AND** exactly one slide SHALL be visible at a time with centered dot
  indicators (`aria-current`) to switch slides
- **AND** prev/next arrows SHALL navigate the carousel (wrapping at both
  ends)

### Requirement: News & Events grid

The system SHALL render the "News & Events" section on a light background
with three news cards (image, date, headline link).

#### Scenario: News cards

- **GIVEN** the Dwell page is rendered
- **WHEN** the News & Events section is displayed
- **THEN** the section SHALL have a light `#edf0f5` background with the
  heading "News & Events", tan underline, and intro copy
- **AND** three cards SHALL be shown in a 3-up row on desktop (stacked
  ≤767px), each with a cover image, an uppercase small date "Jan 20th,
  2019" in `#6c757d`, and a black headline link, the text block on a white
  `p-4` card

### Requirement: Social strip

The system SHALL render a full-width tan social-icon strip between the News
section and the footer.

#### Scenario: Social icons

- **GIVEN** the Dwell page is rendered
- **WHEN** the social strip is displayed
- **THEN** a full-width band with background `#e3c4a8` SHALL show six
  equally-spaced white social icons (Facebook, Twitter, Instagram,
  LinkedIn, Pinterest, YouTube) at 20px
- **AND** on hover each icon SHALL turn yellow `#eec60a` on a deeper tan
  `#ddb795` background

### Requirement: Footer with subscribe, links, and video card

The system SHALL render the white 3-column footer with the About blurb +
subscribe form, navigation links + follow icons, and the Watch Live
Streaming video card, plus the copyright bar.

#### Scenario: Footer columns

- **GIVEN** the Dwell page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL be white with black uppercase Oswald headings
  (1.3rem, letter-spacing .1em) each carrying a tan 40×2px underline
- **AND** column 1 SHALL show an "About Dwell" lorem paragraph (`#737373`)
  and a "Subscribe" form: an email input (60px tall, transparent bg,
  secondary border, placeholder "Enter your email") with a square tan
  "Subscribe" button
- **AND** column 2 SHALL show "Navigations" as two two-item link lists
  (Home, Apartments, News, Featured Apartment · About Us, Privacy Policy,
  Contact Us, Membership; links `#999999`, hover black) and "Follow Us"
  with four social icons
- **AND** column 3 SHALL show "Watch Live Streaming" with a video
  thumbnail and a centered 70×70px white circular play button
- **AND** the bottom bar SHALL read "© Dwell. All rights reserved."

#### Scenario: Subscribe validation

- **GIVEN** the footer subscribe form is displayed
- **WHEN** the user submits an invalid email
- **THEN** an inline `role="alert"` error SHALL mark the field invalid
  (`aria-invalid`) — presentational, no backend call
- **AND** submitting a valid email SHALL swap the form for a
  `role="status"` confirmation message ("Thanks for subscribing!")

### Requirement: Responsive behavior

The system SHALL adapt the layout across breakpoints: 4→2→1 column grids,
the navbar collapsing to the slide-in mobile menu, and the collage stacking.

#### Scenario: Mobile layout (≤767px)

- **GIVEN** the Dwell page is rendered on a viewport ≤767px
- **WHEN** the page is displayed
- **THEN** the Browse Apartments and News grids SHALL stack to one column
- **AND** the Featured Apartments collage SHALL stack full-width with the
  left card at 300px height and an 8% bottom margin
- **AND** the navbar SHALL show the hamburger and the slide-in menu
  instead of the horizontal links
- **AND** the Property Information panel SHALL stack (photo above text,
  reduced padding)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (AGENTS.md rule 5). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/dwell/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/dwell/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

1. `index.html` `<title>`/"description" → `metadata` export in
   `src/app/layout.tsx` (static export has no runtime `document.title`
   effect); `App.test.tsx`'s title assertion → `layout.test.tsx`.
2. `index.html` Google Fonts `<link>` (preconnect ×2 + one stylesheet for
   `Oswald:wght@400;500;700` + `Nunito+Sans:wght@400;600;700`) → the root
   layout `<head>` (same URL shape, `display=swap`).
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
   the class-based `@custom-variant dark` + the `@theme` tokens ported
   1:1); `main.tsx`/`#root` → the App Router `layout.tsx`/`page.tsx` tree.
4. `App.tsx` (minus its `document.title` effect) → `src/app/page.tsx`, a
   **server component**; section order unchanged (6 `<main>` sections).
5. **`'use client'` on exactly 3 files** — `Navbar.tsx` (dropdown +
   mobile-panel state), `Testimonials.tsx` (carousel state) and
   `Footer.tsx` (newsletter state). The other 6 components
   (Hero, PropertyInformation, BrowseApartments, FeaturedApartments, News,
   SocialStrip), `page` and `layout` stay server components (no hooks or
   browser APIs; `ButtonLink`/`Button` from the ui package are plain
   components).
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui`
   (`cn` in `Navbar` + `Testimonials`, `ButtonLink` in
   Hero/PropertyInformation/BrowseApartments, `Button` in `Footer`).
7. All 9 component tests + `App.test.tsx` port with the import-path swap
   only; `App.test.tsx`'s section-order assertions → `page.test.tsx`.
8. Vitest config gains the app-level `oxc: { jsx: { runtime: 'automatic' } }`
   override (the tsconfig's `"jsx": "preserve"` is required by Next.js).
9. Plain `<img>` tags kept (static export, `images.unoptimized`) — no
   next/image migration; hash links (`#home`, `#about`, …) stay plain
   anchors (no next/link targets on a one-pager).
10. No react-router, no `import.meta.env`, no Vite plugin.
11. No deploy config: demo URL for this app is undecided (open decision in
    PIPELINE.md); TEMPLATES.md keeps the existing `react demo` link only.

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-dwell`
- [x] `bash scripts/verify-app.sh dwell` passes (typecheck + lint + vitest
      100% coverage + static-export build)
- [x] Sections in order (1:1 with the twin): transparent navbar →
      full-viewport hero (overlay + headline + address + Take a Tour) →
      Property Information split panel (overlapping -100px) → Browse
      Apartments (4 cards + Browse All Apartments) → Featured Apartments
      collage (1+2) → Love By Our Customers carousel (6 slides) → News &
      Events (3 cards, light bg) → tan social strip → footer
      (About+Subscribe / Navigations+Follow Us / Watch Live Streaming) →
      copyright bar → Component Dock credit
- [x] Brand tokens in `@theme`, used via Tailwind classes: `#e3c4a8` tan
      (buttons, underlines, card title highlights, logo dot, social strip),
      `#ddb795`/`#eec60a` social hover, `#edf0f5` news bg, `#333`/`#777`/
      `#737373`/`#6c757d` secondary text, `#999999` footer links
- [x] Fonts: Oswald (headings 400/500/700) + Nunito Sans (body) via Google
      Fonts `<link>` in the root layout; title "Dwell — Apartment & Real
      Estate Template" via `metadata`
- [x] Buttons square (radius 0), tan `#e3c4a8`, white text; hero overlay
      `bg-black/40`; unit-9 labels use the 10px box-shadow gutter
- [x] Photos = seeded picsum (`dwell-hero`, `dwell-property`, `dwell-1..4`,
      `dwell-t1..t6`, `dwell-n1..n3`, `dwell-video`); icons from
      lucide-react + inline SVG social marks — no copied assets
- [x] Testimonial carousel: one slide visible, dots + prev/next, wraps;
      nav dropdown + 300px slide-in mobile menu with `role="dialog"`
- [x] Source typos fixed: "Square Feets"→"Square Feet", "Lunch Date"→
      "Launch Date"; copyright rebranded "© Dwell. All rights reserved."
- [x] Subscribe form validates email inline (`role="alert"`) and confirms
      with `role="status"`; no backend calls
- [x] `'use client'` on exactly 3 non-test files (`Navbar.tsx`,
      `Testimonials.tsx`, `Footer.tsx`); everything else renders
      server-side
- [x] TEMPLATES.md `Apart` row (line 337) `[~]` → `[x]` at bookkeeping (no
      demo URL added — deploy target undecided); README status counts
      regenerated
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
