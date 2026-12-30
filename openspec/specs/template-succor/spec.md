# Template: Succor (Charity / Nonprofit Landing)

## Purpose

Succor is a single-page charity/nonprofit landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Aid" design (see TEMPLATES.md — listed under BOTH the
Bootstrap (216) and Charity (37) categories), built under the monorepo
stack: Next.js App Router with static export (`output: 'export'`), React 19,
Tailwind CSS 4 + TypeScript strict.

The original is a bold, emotional nonprofit landing page: a transparent
navbar floating over a full-bleed black-and-white photo hero ("We can help
to save the world" + "How Can I Help" button + a vertical "Play video"
link), a volunteer/donation split section (photo panel with "We need
volunteers in Africa" + a black "Donation so far $380,000" animated counter
panel), a light 4-column services band, a circular-avatar causes carousel
("Let's build the world without child abuse and neglect"), a purple
"Success Stories" testimonial section, and a dark 4-widget footer. Succor
recreates that structure section-for-section with matching layout, colors,
typography, and content types (no ColorLib assets copied).

> NAMING NOTE: the ColorLib source name "Aid" is FORBIDDEN as the app name.
> **Succor** (help or relief given in time of need — the charity theme) is
> the new, original name — single lowercase word, no collision with
> `apps/`, `openspec/specs/` or TEMPLATES.md. Source slug + preview URL are
> recorded below.

Source: https://colorlib.com/wp/template/aid/ (free Bootstrap charity
website template)
React twin (PRIMARY reference): `/root/free-react-templates/apps/succor`

## Design reference (replication findings)

- **Original:** ColorLib "Aid" — free Bootstrap 4 charity website template
  (source: https://colorlib.com/wp/template/aid/; page title "Aid - Free
  Bootstrap 4 Template by Colorlib"). TEMPLATES.md lists it under
  **Bootstrap (216)** (line 333) and **Charity (37)** (line 1329) — the
  same source, duplicated checklist entry — both rows get marked `[x]`
  when shipped. The recreation brands itself **Succor**.
- **Live preview DOM analyzed (verified 2026-08-09 by the React prep):**
  `https://preview.colorlib.com/theme/aid/` — HTTP 200, 27.5 KB HTML +
  `css/style.css` 69.5 KB (Bootstrap 4 + owl.carousel + magnific-popup +
  AOS + flaticon/icomoon icon fonts + Nunito Sans). URL confirmed via
  `preview.colorlib.com/assets/js/products.js` (`["aid","Aid","Business",...]`
  → `U[1] + 'aid/'`). Screenshot `aid-free-template.jpg` (1200×946,
  browser-verified 2026-08-09) matches the live render 1:1: monochrome
  photo hero with white uppercase headline, black CTA button, vertical
  "PLAY VIDEO" text on the left; below the fold a smiling volunteer photo +
  black "Donation so far $380,000" panel.
- **Section order (1:1, verified from live DOM):**
  1. **Navbar** (`nav.navbar.ftco_navbar.bg-dark.ftco-navbar-light`,
     absolute over hero, top 20px, transparent, z-index 3): brand
     `Aid<span>.</span>` (white text + `#ffb400` dot; mobile: solid black
     bg, static) + hamburger (`.navbar-toggler` "Menu", `oi oi-menu` icon,
     `aria-label="Toggle navigation"`) + `.navbar-nav.ml-auto` links:
     Home (active) · Who we are · Causes · Stories · Contact — 18px w700
     white, hover `#ffb400`, padding 1.8rem 20px.
  2. **Hero** (`div.hero-wrap`, `background-image: url('images/bg_1.jpg')`,
     height 800px, cover, top center): `.overlay` (white, opacity .1) →
     `.container` → `.row.no-gutters.slider-text`: left col `.play-video`
     (vertical-lr text rotated 180°, uppercase 16px ls 2px "Play video" +
     black 3px-radius play icon box, link to Vimeo modal) and right col:
     `<h1 class="mb-4">` "We can help to save the world" (54px w900 white
     uppercase ls 5px) + `<p>` CTA `a.btn.btn-black.py-3.px-4` "How Can I
     Help".
  3. **Volunteer / donation split** (`section.ftco-volunteer`): `.row` —
     left `.col-md-7.img-volunteer` (bg image `images/about.jpg`,
     `margin-top: -70px` desktop, overlap hero) with an inner white text
     block on the photo: `<h2>` "We need volunteers in Africa" (50px w900
     black) + paragraph (lorem) + `a.btn.btn-primary` "Join now"
     (`#ffb400` bg); right `.col-md-5.bg-black` (`#1e1e1e`) — `<h2>`
     "Donation so far <span>$</span><strong class="number"
     data-number="380000">0</strong>" — animated counter 0→380,000
     (`jquery.animateNumber`; span/strong `rgba(255,255,255,0.2)`) +
     paragraph + `a.btn.btn-black` "Donate now".
  4. **Services band** (`section.services-section.bg-light`, `#f8f9fa`):
     `.row.no-gutters` of 4 cards (padding 40px 25px; 3rd card `.active` →
     bg `#ffb400` on desktop): 60px icon (`rgba(0,0,0,0.2)`) + `<h3>`
     (22px w900) + `<p>`. Cards: **Help & Support** (text is the 203 Fake
     St. address) · **Adoption** · **Volunteering** (active) · **Education**
     (last two share the "A small river named Duden…" lorem).
  5. **Causes** (`section.ftco-causes`, padding 7em 0): centered heading
     block: `<h2>` "Let's build the world without child abuse and neglect"
     (50px w900) + paragraph; then `.carousel-causes.owl-carousel` of 5
     items: 200px circular image (bg `images/causes-1..5.jpg`, hover:
     card `margin-top: -10px`, circular img overlay opacity .8) + `<h2>`
     (20px w900): "Adoption, Fostering & Children Care" · "Disadvantages
     Young People" · "Meditation & Crisis Services" · "Providing Children
     Care and Education" · "Safeguarding & Consultancy Services".
  6. **Testimonials** (`section.testimony-section`, bg `#6b76ff`, overlay
     `#232931` opacity .7): left `.testimony-img` (bg
     `images/testimony-img.png`, `margin-top: -150px` desktop) + right
     column: `<h2>` "Success Stories" (40px w900 white) + carousel of 5
     items: quote `<p>` (20px, `rgba(255,255,255,0.8)`) + author row
     (80px round avatar bg `images/person_1.jpg` + name "Jeff Nucci"
     20px w800 white + position "Businessman").
  7. **Footer** (`footer.ftco-footer`, bg `#1e1e1e`, padding 7em 0): 4
     widgets — a) brand `Aid.` (24px w900 white) + blurb + social icon
     links (Twitter / Facebook / Instagram); b) "Information": Donation ·
     Privacy · Terms Condition; c) "Links": Home · Who we are · Causes ·
     Blog · Contact; d) "Have a Questions?": address (map-marker icon) ·
     phone (+2 392 3929 210) · email (info@yourdomain.com) — text
     `rgba(255,255,255,0.4)`. Bottom bar: © line "Copyright © [year] All
     rights reserved | This template is made with ♥ by Colorlib" → reword
     the credit (Component Dock), keep © line.
- **JS behaviors (original):** jQuery owl.carousel (causes + testimonials
  sliders), `jquery.animateNumber` count-up (0 → 380,000), magnific-popup
  Vimeo modal ("Play video"), AOS + scrollax, Bootstrap collapse (mobile
  nav). Recreated as React: count-up hook (IntersectionObserver-triggered),
  index-based testimonial slider, mobile nav toggle with `aria-expanded`,
  Vimeo as a plain external link.

## Design tokens (from `css/style.css`, verified 2026-08-09)

- **Font:** Nunito Sans (Google Fonts, weights 200–900; body weight 600,
  size 16px, line-height 1.8; headings w900). Loaded via Google Fonts
  `<link>` in the root layout `<head>`.
- **Brand colors:**
  - `#ffb400` — golden yellow: navbar brand dot, nav-link hover, primary
    button bg ("Join now"), active services card bg (desktop).
  - `#000000` — black buttons ("How Can I Help", "Donate now"), hero play
    icon box, mobile navbar bg.
  - `#1e1e1e` — near-black: donation panel (`.bg-black`), footer bg.
  - `#6b76ff` — purple-blue testimonial section bg (overlay `#232931` at
    opacity .7).
  - `#f8f9fa` — light gray services band bg.
  - `#fff` — text/headings on dark; hero overlay at opacity .1.
  - `rgba(255,255,255,0.2)` — donation counter `$`/number,
    `rgba(0,0,0,0.2)` — services icons, `rgba(255,255,255,0.4)` — footer
    link text, `rgba(255,255,255,0.7)` — footer paragraph text,
    `rgba(255,255,255,0.8)` — hero subtext + testimonial quote.
- **Radii:** 3px (all buttons + play icon box), 50% (causes circular
  images, testimonial/user avatars).
- **Spacing:** hero height 800px; navbar padding-top 1.8rem links;
  section padding 7em 0 (6em ≤768px); services cards padding 40px 25px;
  footer padding 7em 0; causes image 200px circle, margin-bottom 20px;
  play-video vertical text 16px ls 2px uppercase.
- **Responsive:** ≤992px navbar solid black + static; ≤768px hero h1 40px,
  heading h2 28px; services band stacks 1-col; footer widgets stack.
- **Placeholder images (never copy ColorLib assets):** hero →
  `https://picsum.photos/seed/succor-hero/1920/1080` (CSS `grayscale`),
  volunteer → `https://picsum.photos/seed/succor-nature/1200/900` (the
  original `succor-volunteer` seed was screened 2026-08-11 and rejected —
  coffee scene, off-subject), causes 1–5 →
  `https://picsum.photos/seed/succor-cause-<n>/400/400` (circle),
  testimonial side → `https://picsum.photos/seed/succor-story/800/900`,
  avatar → `https://picsum.photos/seed/succor-person/160/160`.

## Design tokens (machine-readable claim)

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                       |
| --------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#ffb400` | live sheet paints it ×23 — `background` on `.bg-primary`; style.css (69,467 B, sha256 5c05c8e01132) · <https://preview.colorlib.com/theme/aid/> |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
live-sheet evidence.

## Port deltas vs the React twin

The React twin `/root/free-react-templates/apps/succor` is the PRIMARY
reference — the port is section-for-section identical in DOM tree, copy,
colors and tests. The Next.js deltas are:

1. **No react-router / Vite entry.** `src/main.tsx` + `index.html` are
   replaced by the App Router: `src/app/layout.tsx` (metadata + font
   `<link>`s) and `src/app/page.tsx` (the composition, a server
   component).
2. **`document.title` effect → `metadata` export.** The twin's
   `App.tsx` sets `document.title = 'Succor — Charity & Nonprofit
Template'` in an effect; the Next app exports `metadata` with that
   title from `layout.tsx` (static export has no runtime title effect).
   `App.test.tsx`'s title assertion moves to `layout.test.tsx`.
3. **`App.test.tsx` → `page.test.tsx`** carrying the section-order
   assertions (5 `main section`s + nav + contentinfo), minus the title
   assertion.
4. **`src/index.css` → `src/app/globals.css`** — `@import 'tailwindcss'`
   - the class-based `@custom-variant dark` + the `@theme` tokens ported
     1:1 (brand `#ffb400`, ink `#000000`, coal `#1e1e1e`, violet `#6b76ff`,
     slate `#232931`, mist `#f8f9fa`, soft-white, Nunito Sans
     `--font-sans`).
5. **`'use client'` on exactly 3 files** — `Navbar.tsx` (hamburger
   state), `Testimonials.tsx` (slider index), `DonationCounter.tsx`
   (count-up hooks). `Hero`, `VolunteerSection`, `ServicesBand`,
   `CausesCarousel`, `Footer`, `page` and `layout` stay server
   components (`VolunteerSection` renders the client
   `DonationCounter` as a child — legal RSC pattern; all icons are
   static SVG/lucide components safe to render server-side).
6. **ui import swap** `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (`cn`) in `Navbar`, `ServicesBand`,
   `Testimonials`.
7. **Font `<link>` in the root layout `<head>`** (preconnect ×2 +
   `Nunito+Sans:wght@200..900`) instead of the twin's `index.html`.
8. **Workspace registration**: `apps/succor/package.json` +
   `package-lock.json` (npm workspaces — committed, unlike the React
   repo's bun rule).
9. **`<img>` stays `<img>`** — the causes/testimonial avatars use plain
   `<img>` with `loading="lazy"`; no `next/image` (static export +
   remote picsum, `images.unoptimized: true`).
10. **Anchors stay `<a href="#...">`** — single-page in-page navigation
    needs no `next/link`.

## Requirements

### Requirement: Transparent navbar over hero

The system SHALL render a fixed-position transparent navbar at the top of
the page (absolute, top 20px, z-index 3) with the brand "Succor." on the
left (white text, `#ffb400` dot) and right-aligned nav links (Home active,
Who we are, Causes, Stories, Contact) in 18px white weight-700 that turn
`#ffb400` on hover, plus a mobile hamburger ("Menu" + icon,
`aria-label="Toggle navigation"`).

#### Scenario: Desktop navbar

- **GIVEN** the Succor page is rendered on a desktop viewport
- **WHEN** the navbar is displayed
- **THEN** the navbar SHALL be transparent and positioned over the hero
- **AND** the brand SHALL read "Succor." with the trailing dot in `#ffb400`
- **AND** the nav links SHALL read Home · Who we are · Causes · Stories ·
  Contact in white weight-700
- **AND** hovering a nav link SHALL turn it `#ffb400`

#### Scenario: Mobile navbar

- **GIVEN** the Succor page is rendered on a viewport ≤992px
- **WHEN** the navbar is displayed
- **THEN** the navbar SHALL have a solid black background and be static
- **AND** a hamburger toggle SHALL be shown with aria-expanded state
- **AND** activating it SHALL expand/collapse the nav links

### Requirement: Full-bleed photo hero with headline and CTAs

The system SHALL render a full-width 800px-tall hero with a cover photo
background (white overlay at 10% opacity), the headline "We can help to
save the world" (54px w900 white uppercase, letter-spacing 5px) aligned to
the right half, a black "How Can I Help" button below it, and a vertical
"Play video" link on the left side.

#### Scenario: Hero layout

- **GIVEN** the Succor page is rendered
- **WHEN** the hero section is displayed
- **THEN** the hero SHALL have a full-bleed cover background photo
  (`background-size: cover`, top-center) and height 800px on desktop
- **AND** a 10%-opacity white overlay SHALL cover the hero
- **AND** the h1 SHALL read "We can help to save the world" in white
  uppercase weight-900, 54px, letter-spacing 5px (40px ≤768px)
- **AND** a black button reading "How Can I Help" SHALL be shown below the
  headline (white text, 3px radius, padding ~0.75rem 1.5rem)

#### Scenario: Play video link

- **GIVEN** the Succor page is rendered on a desktop viewport
- **WHEN** the hero section is displayed
- **THEN** a "Play video" link SHALL be shown on the left side of the hero
  with vertical (rotated) uppercase text, 16px, letter-spacing 2px
- **AND** a black play icon in a 3px-radius box SHALL accompany the text
- **AND** activating the link SHALL open the video in a new tab (external
  Vimeo link — no copied media)

### Requirement: Volunteer / donation split section

The system SHALL render a two-column section that overlaps the hero: a
photo panel (left, 7/12 width, pulled up -70px on desktop) with a white
text block on the photo ("We need volunteers in Africa" 50px w900 + lorem
paragraph + yellow "Join now" button), and a black panel (right, 5/12,
`#1e1e1e`) with a white 50px w900 heading "Donation so far $380,000", a
lorem paragraph, and a black "Donate now" button.

#### Scenario: Volunteer panel

- **GIVEN** the Succor page is rendered
- **WHEN** the volunteer/donation section is displayed
- **THEN** a photo panel SHALL be shown on the left with a white text
  block overlaid on its right side
- **AND** the text block SHALL contain the heading "We need volunteers in
  Africa" (weight-900) and a paragraph
- **AND** a `#ffb400` button reading "Join now" SHALL be shown (white
  text, 3px radius)

#### Scenario: Donation counter panel

- **GIVEN** the Succor page is rendered
- **WHEN** the volunteer/donation section is displayed
- **THEN** a `#1e1e1e` panel SHALL be shown on the right
- **AND** the panel SHALL contain the heading "Donation so far $380,000"
  with the "$" and digits rendered in `rgba(255,255,255,0.2)`
- **AND** the number SHALL count up from 0 to 380,000 when scrolled into
  view (client-side animation — no backend)
- **AND** a black button reading "Donate now" SHALL be shown

### Requirement: Services band

The system SHALL render a light-gray (`#f8f9fa`) band of four equal
service cards (icon + heading + blurb), each with a 60px icon in
`rgba(0,0,0,0.2)`, a 22px weight-900 heading, and the third card
("Volunteering") highlighted with a `#ffb400` background on desktop.

#### Scenario: Four service cards

- **GIVEN** the Succor page is rendered
- **WHEN** the services band is displayed
- **THEN** four cards SHALL be shown in a 4-column row on desktop
  (2-col tablet, 1-col mobile)
- **AND** the cards SHALL read "Help & Support" (with the address text
  "203 Fake St. Mountain View, San Francisco, California, USA"),
  "Adoption", "Volunteering", and "Education" with short blurbs
- **AND** each card SHALL show a 60px icon (lucide equivalents:
  `HandHeart` / `Users` / `HeartHandshake` / `BookOpen`) above the heading
- **AND** on desktop the "Volunteering" card SHALL have a `#ffb400`
  background

### Requirement: Causes carousel

The system SHALL render a centered section headed "Let's build the world
without child abuse and neglect" (50px w900) with a horizontal carousel of
five cause items, each a 200px circular photo with a 20px weight-900 title
below, that lifts -10px on hover.

#### Scenario: Cause items

- **GIVEN** the Succor page is rendered
- **WHEN** the causes section is displayed
- **THEN** a centered heading "Let's build the world without child abuse
  and neglect" SHALL be shown with a short paragraph below
- **AND** five cause items SHALL be shown in a carousel row, each with a
  200px circular image (`border-radius: 50%`) and the titles: "Adoption,
  Fostering & Children Care" · "Disadvantages Young People" · "Meditation
  & Crisis Services" · "Providing Children Care and Education" ·
  "Safeguarding & Consultancy Services"
- **AND** hovering a cause item SHALL lift it up 10px (with a photo
  overlay at 80% opacity)

### Requirement: Success Stories testimonials

The system SHALL render a purple (`#6b76ff`) section with a dark overlay
(`#232931` at 70%), a side photo panel (overlapping up -150px on desktop),
a white "Success Stories" heading, and a carousel of testimonial cards
(quote, 80px round avatar, name, position).

#### Scenario: Testimonial cards

- **GIVEN** the Succor page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** the section SHALL have a `#6b76ff` background with a `#232931`
  overlay at 70% opacity
- **AND** the heading "Success Stories" SHALL be shown in white 40px
  weight-900
- **AND** at least one testimonial card SHALL be shown with a quote
  (20px, `rgba(255,255,255,0.8)`), an 80px round avatar, the name "Jeff
  Nucci" (20px weight-800 white), and the position "Businessman"
- **AND** the carousel SHALL support navigating between items

### Requirement: Dark footer with four widgets

The system SHALL render a `#1e1e1e` footer with four widgets in a row —
brand + blurb + social icons, "Information" links (Donation · Privacy ·
Terms Condition), "Links" (Home · Who we are · Causes · Blog · Contact),
and "Have a Questions?" contact rows (address, phone, email) — plus a
centered bottom bar with the © line and a reworded credit (no Colorlib
link-back requirement).

#### Scenario: Footer layout

- **GIVEN** the Succor page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL have a `#1e1e1e` background with four widgets
  in a row on desktop (stacking on mobile)
- **AND** the first widget SHALL show the brand "Succor.", a short blurb,
  and three social icon links (Twitter/Facebook/Instagram — inline SVG
  brand icons, NOT lucide brand icons)
- **AND** the "Information" and "Links" widgets SHALL list their links
  (text `rgba(255,255,255,0.4)`)
- **AND** the "Have a Questions?" widget SHALL show address, phone, and
  email rows with icons
- **AND** a centered bottom bar SHALL show "Copyright © [current year] All
  rights reserved | This template is made with ♥ by Component Dock"
  (reworded credit, keeping the © line and heart)

### Requirement: Responsive behavior

The system SHALL stack all multi-column sections to single columns on
mobile: navbar solid black, hero height reduced and headline 40px,
services 1-col, causes items margin-bottom 30px, testimonial/footer
widgets stacked, and section padding reduced to 6em.

#### Scenario: Mobile layout (≤768px)

- **GIVEN** the Succor page is rendered on a viewport ≤768px
- **WHEN** the page is displayed
- **THEN** the navbar SHALL be solid black and static
- **AND** the hero h1 SHALL be 40px and the hero SHALL fit the viewport
- **AND** the volunteer/donation split, services, causes, testimonials,
  and footer widgets SHALL stack vertically
- **AND** section padding SHALL be 6em

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/succor/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/succor/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for
      `openspec/specs/template-succor`
- [ ] TDD: tests written before components, one `describe` per component,
      scenario `it` blocks mirroring the spec scenarios (left open — tests
      are ported alongside the implementation, not red-first)
- [x] `bash scripts/verify-app.sh succor` passes (typecheck + lint + 100%
      coverage tests + static-export build)
- [x] Sections in order (1:1 with source): transparent navbar (brand
      "Succor." + Home/Who we are/Causes/Stories/Contact, hover `#ffb400`)
      → 800px photo hero (white 10% overlay, h1 "We can help to save the
      world" uppercase ls 5px, black "How Can I Help" btn, vertical "Play
      video" left) → volunteer/donation split (`img-volunteer` -70px
      overlap + "We need volunteers in Africa" + `#ffb400` "Join now";
      `#1e1e1e` panel + animated "Donation so far $380,000" + "Donate now")
      → services band `#f8f9fa` (4 cards, 3rd active `#ffb400` desktop) →
      causes carousel (5 circular 200px items, hover lift) → purple
      testimonials (`#6b76ff` + `#232931` overlay, "Success Stories",
      avatar + name + position) → footer `#1e1e1e` (4 widgets + © bar)
- [x] Brand colors in `@theme`, used via Tailwind classes: `#ffb400`
      (brand), `#000000`, `#1e1e1e` (donation panel + footer), `#6b76ff`
      (testimonials bg), `#232931` (testimonial overlay), `#f8f9fa`
      (services bg); radii 3px buttons / 50% circles
- [x] Font: Nunito Sans 200–900 via Google Fonts `<link>` in the root
      layout `<head>`; title "Succor — Charity & Nonprofit Template" from
      the `metadata` export
- [x] All imagery via picsum seeds (succor-hero / -nature / -cause-1..5 /
      -story / -person) — NEVER copy source images; icons from
      `lucide-react` (brand social icons as inline SVG)
- [x] Interactions: mobile nav toggle (`aria-expanded`), animated
      donation counter (0 → 380,000, scroll-triggered), testimonial
      carousel (prev/next + dots), "Play video" opens external link;
      `aria-label`s on icon-only controls
- [x] Mobile (≤768px): navbar black + static, hero h1 40px, all sections
      stack 1-col, section padding 6em
- [x] Copy kinds kept: "We can help to save the world", "How Can I Help",
      "Play video", "We need volunteers in Africa", "Join now", "Donation
      so far $380,000", "Donate now", "Help & Support", "Adoption",
      "Volunteering", "Education", "Let's build the world without child
      abuse and neglect", "Success Stories", "Jeff Nucci — Businessman",
      footer widgets (Information/Links/Have a Questions?) + reworded
      credit
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] `'use client'` on exactly 3 files (`Navbar.tsx`,
      `Testimonials.tsx`, `DonationCounter.tsx`); page, layout and the
      four other presentational sections are server components
- [x] TEMPLATES.md: both "Aid" rows (Bootstrap line 333 + Charity line 1329) marked `[x]` at ship
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit
