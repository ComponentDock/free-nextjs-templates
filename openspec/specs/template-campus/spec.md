# Template: Campus (Online University Landing)

## Purpose

Campus is a single-page online-university landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Academy" design (see TEMPLATES.md — listed under BOTH the
Bootstrap (216) and Education (43) categories), built under the monorepo
stack: Next.js App Router with static export (`output: 'export'`), React 19,
Tailwind CSS 4 + TypeScript strict.

The original is a bold green-gradient education landing page: a split header
(logo + "Register / Login" strip over a light-gray menu bar with a slanted
green phone block), a full-screen photo hero slider ("Welcome to our Online
University"), a green gradient feature band overlapping the hero bottom
(Online Courses · Amazing Teachers · Great Support), a 3×2 grid of course
cards with circular green icon badges, a dark photo-overlay testimonials
section, a 2×2 grid of popular-course cards (photo thumb + meta + star
rating), a partner logo row, a green gradient call-to-action band, and a
dark 4-column footer with a bottom bar. Campus recreates that structure
section-for-section with matching layout, colors, typography, and content
types (no ColorLib assets copied).

> NAMING NOTE: the ColorLib source name "Academy" is FORBIDDEN as the app
> name. **Campus** (the grounds of a university — the online-university
> theme) is the new, original name — single lowercase word, no collision
> with `apps/`, `openspec/specs/` or TEMPLATES.md. Source slug + preview URL
> are recorded below.

Source: https://colorlib.com/wp/template/academy/ (free Bootstrap education
website template)
React twin (PRIMARY reference): `/root/free-react-templates/apps/campus`

## Design reference (replication findings)

- **Original:** ColorLib "Academy" — free Bootstrap education website
  template (source: https://colorlib.com/wp/template/academy/). TEMPLATES.md
  lists it twice: line 332 under **Bootstrap (216)** and line 1705 under
  **Education (43)** (same source, duplicated checklist entry — both rows get
  marked `[x]` when shipped). The recreation brands itself **Campus**.
- **Live preview DOM analyzed (verified 2026-08-09 by the React prep):**
  `https://preview.colorlib.com/theme/academy/` — HTTP 200, 33.9 KB HTML +
  `style.css` 37.7 KB (Bootstrap 4 + owl.carousel + classy-nav + custom icon
  font + Montserrat). Screenshot `academy-free-template.jpg` (1200×946,
  browser-verified) matches the live render 1:1: white top strip with
  "ACADEMY" wordmark + graduation-cap icon and "Register / Login"; light menu
  bar with HOME / PAGES / MEGA MENU / ABOUT US / COURSE / CONTACT and a
  slanted bright-green phone banner "(+65) 456 332 5568 889"; hero photo of
  a smiling graduate; green "Read More" button; green 3-feature band at the
  bottom of the fold.
- **⚠ KEY TRAP:** do NOT build a full multipage site. The page is ONE
  single-page landing — the nav's About Us / Course / Blog / Contact links
  point to sibling pages that are out of scope. Recreate the header/nav as a
  single-page anchor structure (all `href="#"`) and the 9 rendered sections
  below. The source hero copy has a typo ("Wellcome") — the React twin fixed
  it deliberately to "Welcome"; keep that fix.
- **Section order (1:1, verified from live DOM):**
  1. **Header** — 95px white top strip: graduation-cap badge (green
     gradient circle) + "CAMPUS" wordmark left, "Register / Login" link
     (weight 600, hover `#69bc5f`) right. Below it an 85px light-gray
     `#f5f7fa` menu bar (overlapping the hero): uppercase weight-700 links
     Home · About Us · Course · Blog · Contact (active item `#69bc5f`), a
     mobile hamburger trigger (≤1023px) opening a dropdown nav, and a
     right-side green gradient phone block — skewed leading edge, phone icon
     in a 45px white-bordered circle, white bold 14px "(+65) 456 332 5568
     889". Sticky on scroll past 100px: `fixed top-0` +
     `0 5px 40px rgba(0,0,0,0.2)` shadow + a 25%-wide `#83c331` band at the
     right edge.
  2. **Hero** — 850px full-width slider, 2 photo slides (`campus-1`,
     `campus-2` seeds), `bg-black/30` readability overlay, centered content:
     eyebrow "All the courses you need" (uppercase, tracking 0.3em) + h1
     "Welcome to our Online University" (white, 60px, weight 800) + sharp
     green-gradient "Read More" button. 56px square green arrows at left/right
     5%, revealed on group hover (desktop only); slide indicators (dots) at
     the bottom; autoplay every 5000ms with wrap-around.
  3. **Feature band** — green gradient band `-mt-14` (overlaps the hero's
     bottom edge), 3 columns with white 40px lucide icons + white
     weight-600 titles: Online Courses · Amazing Teachers · Great Support,
     2px white dividers between columns (last none).
  4. **Courses grid** — NO heading; 3×2 grid (1 col mobile, 2 cols ≥640px,
     3 cols ≥1024px) of 6 cards: 91px circular green-gradient icon badge
     (white 40px icon) + h3 title (hover `#69bc5f`) + blurb. Titles:
     Business School · Marketing · Photography · Social Media · Development ·
     Design.
  5. **Testimonials** — photo background (`campus-testimonials` seed) with a
     near-black overlay, white h2 "See what our satisfied customers are
     saying about us", 2×2 grid (1 col ≤767px) of 4 figures: 55px round
     avatar (2px transparent border → `#69bc5f` on hover), white quote
     title, `white/85` quote, white name + green `#69bc5f` role.
  6. **Popular courses** — eyebrow "The Best" (12px uppercase `#606060`,
     tracking 0.2em) + h2 "Top Popular Courses"; 2×2 grid of 4 cards
     (bg `#eef3f6`, photo thumb 46% / content 54%, stacked on mobile): h3
     title, 12px green meta "By Simon Smith · March 18, 2018", 5 stars
     (filled `#fbb710`, empty `#e0e3e4`), blurb, "See More" link.
  7. **Partners** — centered row of 5 seeded placeholder logo links
     (max-height 64px, max-width 130px, opacity 60→100% on hover).
  8. **CTA band** — green gradient, 70px vertical padding, centered h2 "Do
     you want to enrol at Campus? Get in touch!" + sharp white-outline
     "See More" button (inverts to white bg / green text on hover).
  9. **Footer** — `#232323`, 4 widgets (4 cols desktop / 2 tablet / 1
     mobile): About (wordmark + blurb + 4 inline-SVG social icons) · "Usefull
     Links" (6 links, `#606060` → `#69bc5f` hover) · Gallery (6 seeded
     thumbs, green overlay on hover) · Contact (green MapPin/Phone/Mail icons
     - address, phones, email). Then a `#141414` bottom bar with the
       copyright + reworded credit ("Made with ♥ by Component Dock"), and the
       repo-standard Component Dock link band.
- **Visual design (screenshot `academy-free-template.jpg` + live render):**
  clean education aesthetic. Palette: white top strip, light-gray `#f5f7fa`
  menu bar, vibrant green `#61ba6d → #83c331` gradient (buttons, phone
  banner, feature band, icon badges, CTA band), accent `#69bc5f`, dark photo
  overlays behind testimonials, charcoal `#232323`/`#141414` footer. Sharp
  corners everywhere (buttons radius 0), uppercase nav, white-on-photo hero
  text.

## Design tokens (from the reference `style.css`, verified 2026-08-09)

| Token          | Value                                              | Use                                                                      |
| -------------- | -------------------------------------------------- | ------------------------------------------------------------------------ |
| Brand gradient | `#61ba6d → #83c331`                                | buttons, phone block, feature band, icon badges, CTA band, slider arrows |
| Accent         | `#69bc5f`                                          | nav/role/title hovers, active nav, gallery/contact icons                 |
| Menu bg        | `#f5f7fa`                                          | menu bar + sticky menu                                                   |
| Card bg        | `#eef3f6`                                          | popular-course cards                                                     |
| Stars          | `#fbb710` filled / `#e0e3e4` empty                 | ratings                                                                  |
| Muted          | `#606060`                                          | footer links, social icons, eyebrow                                      |
| Footer         | `#232323` main / `#141414` bottom bar, arrow hover | footer                                                                   |
| Heading        | `#242424`                                          | body/headings                                                            |
| Overlay        | `rgba(0,0,0,0.9)` (twin uses `bg-black/90`)        | testimonials                                                             |
| Font           | Montserrat 300–900 (Google Fonts `<link>`)         | whole page                                                               |

- **Buttons:** sharp corners (radius 0), green gradient, white weight-600
  14px uppercase text; hero "Read More" and CTA "See More" are the only two.
- **Radii:** 0 (buttons), 50% (course badges, phone-icon circle, avatars).
- **Responsive:** features band 3→1 column (dividers flip), courses 3→2→1,
  popular cards stack ≤767px, footer 4→2→1 columns, hero h1 scales
  60→48→36px, desktop nav hidden ≤1023px behind a hamburger.

## Design tokens (machine-readable claim)

<!-- brand-claim:2026-12-30 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                                        |
| --------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#61ba6d` | React twin `src/index.css` `@theme` — ported 1:1; matches the measured `#61ba6d → #83c331` gradient pair from the reference `style.css` (recorded in the React prep, 2026-08-09) |

## Port deltas vs the React twin

1. **Stack:** Next.js App Router + static export (`output: 'export'`,
   `images.unoptimized`) replaces Vite; no `index.html`, `main.tsx`,
   `import.meta.env` or react-router (the page is a single anchor
   structure — no client router needed).
2. **Document title:** the twin's `useEffect(() => { document.title = ... })`
   in `App.tsx` is replaced by the `metadata` export in
   `src/app/layout.tsx` (static export has no runtime title effect).
3. **`'use client'` on exactly 2 files:** `Header.tsx` and `Hero.tsx`
   (both hold state + effects). `page.tsx`, `layout.tsx` and the seven
   presentational sections stay server components.
4. **UI import swap:** `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (`cn`, `ButtonLink`) — the only edit inside
   the ported component bodies.
5. **Fonts:** Montserrat 300–900 via `<link>` tags in the root layout
   `<head>` (the twin loaded them from `index.html`).
6. **Tests split:** the twin's `App.test.tsx` (title + composition + skip
   link) becomes `page.test.tsx` (composition + skip link) plus
   `layout.test.tsx` (metadata title); the ten component tests port as-is.
7. **`data.ts`, `globals.css` (`@theme` tokens) and all component markup
   port 1:1** from the twin (section-for-section, same class strings).

## Requirements

### Requirement: Split header with top strip and green phone block

The system SHALL render the two-tier header: a 95px top strip (wordmark
left, "Register / Login" right) above a light-gray 85px menu bar (uppercase
nav links + green gradient phone block on the right) that overlaps the hero's
top edge and becomes a fixed bar with shadow on scroll.

#### Scenario: Header renders on load

- **GIVEN** the Campus page is rendered
- **WHEN** the page loads
- **THEN** the top strip SHALL show the "Campus" wordmark (styled text,
  graduation-cap icon) on the left
- **AND** the top strip SHALL show a "Register / Login" link on the right
- **AND** the menu bar SHALL show uppercase nav links (Home, About Us,
  Course, Blog, Contact)
- **AND** the right end of the menu bar SHALL show the green gradient phone
  block with a phone icon in a white-bordered circle and the number
  "(+65) 456 332 5568 889"
- **AND** the menu bar SHALL be light gray (`#f5f7fa`) and overlap the top
  of the hero

#### Scenario: Sticky menu on scroll

- **GIVEN** the page is scrolled past the hero
- **WHEN** the menu bar's sticky state activates (scrollY > 100)
- **THEN** the menu SHALL fix to the top of the viewport with a
  `0 5px 40px rgba(0,0,0,0.2)` shadow and a 25%-wide `#83c331` band at the
  right edge

#### Scenario: Mobile menu toggle

- **GIVEN** the viewport is ≤1023px wide
- **WHEN** the hamburger button is activated
- **THEN** a mobile navigation dropdown SHALL open (`aria-expanded="true"`)
  listing the same nav links
- **AND** activating a link or the close button SHALL close it again

### Requirement: Hero slider

The system SHALL render a full-width 850px hero with two photo slides,
centered white headline text, a green "Read More" button, arrow controls and
dot indicators with autoplay.

#### Scenario: Hero content

- **GIVEN** the Campus page is rendered
- **WHEN** the hero area is displayed
- **THEN** the hero SHALL show one full-bleed seeded photo per slide
  (`https://picsum.photos/seed/<seed>/1920/850`) under a `bg-black/30`
  overlay
- **AND** the hero SHALL show the eyebrow "All the courses you need" above
  the headline "Welcome to our Online University" in white
- **AND** the hero SHALL show a sharp-cornered green-gradient "Read More"
  button

#### Scenario: Slider navigation and autoplay

- **GIVEN** the hero is displayed with slide 0 active
- **WHEN** the next/prev arrow or a dot indicator is activated
- **THEN** the active slide SHALL change, wrapping around at both ends
- **AND** the active dot SHALL be marked `aria-current="true"`
- **AND** with no interaction the slider SHALL auto-advance every 5000ms
  and SHALL clear its timer on unmount

### Requirement: Green feature band

The system SHALL render the green gradient feature band overlapping the
hero's bottom edge, with three white-iconed features separated by white
dividers.

#### Scenario: Three features

- **GIVEN** the Campus page is rendered
- **WHEN** the feature band is displayed
- **THEN** the band SHALL have a green gradient background and overlap the
  hero's bottom edge (`-mt-14`)
- **AND** the band SHALL show three features with white lucide icons and
  white weight-600 titles: "Online Courses", "Amazing Teachers", "Great
  Support"
- **AND** adjacent columns SHALL be separated by a 2px white divider (last
  column none)

### Requirement: Courses grid

The system SHALL render a 3×2 grid of six course cards (no section
heading), each with a circular green-gradient icon badge, a title and a
blurb.

#### Scenario: Six course cards

- **GIVEN** the Campus page is rendered
- **WHEN** the courses grid is displayed
- **THEN** the grid SHALL show six cards in three columns on desktop
  (two ≥640px, one on mobile)
- **AND** each card SHALL show a 91px circular green-gradient icon badge
  with a white lucide icon
- **AND** each card SHALL show an h3 title and a short paragraph: Business
  School · Marketing · Photography · Social Media · Development · Design
- **AND** the title SHALL turn `#69bc5f` on hover

### Requirement: Testimonials with dark overlay

The system SHALL render the testimonials section over a dark-overlay photo
background with a white heading and four testimonial items in a 2×2 grid.

#### Scenario: Testimonials content

- **GIVEN** the Campus page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** the section SHALL show a seeded photo background
  (`campus-testimonials/1920/900`) with a near-black overlay
- **AND** the section SHALL show the white heading "See what our satisfied
  customers are saying about us"
- **AND** the section SHALL show four items (2×2 ≥768px): a 55px round
  avatar, a white quote title, `white/85` quote text, and a white name with
  a green role ("Maria Smith, Student" etc.)
- **AND** the avatar border SHALL turn green (`#69bc5f`) on hover

### Requirement: Popular courses grid

The system SHALL render the "Top Popular Courses" section: eyebrow + h2
heading and a 2×2 grid of four photo cards with meta, star ratings and a
"See More" link.

#### Scenario: Popular course cards

- **GIVEN** the Campus page is rendered
- **WHEN** the popular courses section is displayed
- **THEN** the section SHALL show the uppercase eyebrow "The Best" and the
  h2 "Top Popular Courses"
- **AND** the section SHALL show four cards on `#eef3f6` backgrounds, each
  with a photo thumb (46%) and content (54%) side by side on desktop
  (stacked on mobile)
- **AND** each card SHALL show the title, "By Simon Smith · March 18,
  2018" in green 12px, five star icons (filled `#fbb710`, empty
  `#e0e3e4`), a short paragraph and a "See More" link

### Requirement: Partners row

The system SHALL render a centered row of five partner logo links below the
popular courses section.

#### Scenario: Partner logos

- **GIVEN** the Campus page is rendered
- **WHEN** the partners area is displayed
- **THEN** the area SHALL show five seeded placeholder logo links
  (max-height 64px, max-width 130px, 60% opacity → 100% on hover)

### Requirement: Call-to-action band

The system SHALL render a green gradient CTA band with a headline and a
"See More" button.

#### Scenario: CTA content

- **GIVEN** the Campus page is rendered
- **WHEN** the CTA band is displayed
- **THEN** the band SHALL have a green gradient background
- **AND** the band SHALL show the heading "Do you want to enrol at Campus?
  Get in touch!"
- **AND** the band SHALL show a sharp white-outline "See More" button that
  inverts to white background / green text on hover

### Requirement: Dark footer with four widgets and bottom bar

The system SHALL render the `#232323` footer with four widgets (About,
Usefull Links, Gallery, Contact) and the `#141414` bottom bar.

#### Scenario: Footer content

- **GIVEN** the Campus page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL show the About widget (wordmark, blurb, four
  inline-SVG social links), the "Usefull Links" list, the "Gallery"
  six-image grid, and the "Contact" widget (address, Main/Office phones,
  email) in four columns on desktop, two on tablet, one on mobile
- **AND** the footer SHALL show the dark bottom bar with the copyright
  line and a reworded credit (no ColorLib branding)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
branded "Component Dock" in the site footer (AGENTS.md rule 5). The credit
is chrome, not source content: it SHALL NOT change the footer's own layout
or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/campus/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/campus/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for
      `openspec/specs/template-campus`
- [ ] TDD: tests written before components, one `describe` per component,
      scenario `it` blocks mirroring the spec scenarios (left open — tests
      are ported alongside the implementation, not red-first)
- [x] `bash scripts/verify-app.sh campus` passes (typecheck + lint + 100%
      coverage tests + static-export build)
- [x] Sections in order (1:1 with source): header (wordmark + Register/Login
      strip over `#f5f7fa` menu bar with green phone block) → hero slider
      (2 slides, "All the courses you need" / "Welcome to our Online
      University", Read More) → green feature band (Online Courses ·
      Amazing Teachers · Great Support) → courses grid (3×2: Business
      School · Marketing · Photography · Social Media · Development ·
      Design) → testimonials (dark overlay, 4 items 2×2) → popular courses
      ("The Best" / "Top Popular Courses", 2×2 cards with thumb + meta +
      stars + See More) → partners (5 logos) → CTA band (Get in touch! +
      See More) → footer (4 widgets + bottom bar)
- [x] Brand colors in `@theme`, used via Tailwind classes: `#61ba6d` /
      `#83c331` (green gradient), `#69bc5f` (hover/accent), `#f5f7fa`
      (menu), `#eef3f6` (popular cards), `#fbb710` + `#e0e3e4` (stars),
      `#606060` (footer links/eyebrow), `#232323` / `#141414` (footer)
- [x] Font: Montserrat 300–900 via Google Fonts `<link>` in the root
      layout; title "Campus — Online University Template" from the
      `metadata` export
- [x] Buttons: sharp corners (radius 0), green gradient, white weight-600
      uppercase text — no rounded buttons anywhere
- [x] Placeholder images via
      `https://picsum.photos/seed/<seed>/<w>/<h>` (hero `campus-1`/`campus-2`
      1920×850, testimonials bg `campus-testimonials` 1920×900, avatars
      `campus-6..9` 110×110, popular thumbs `campus-2..5` 600×350, partners
      `campus-partner-1..5` 260×80, gallery `campus-gallery-1..6` 300×200)
      — NEVER copy source `img/` assets; icons from lucide-react
- [x] Interactions: hero slider (2 slides, prev/next arrows, hover-reveal
      on desktop, 5000ms autoplay, dot indicators), sticky menu on scroll
      (threshold 100), mobile hamburger menu; `aria-label` on icon-only
      controls, `aria-current` on active nav/dot
- [x] Copy kinds kept: nav labels, feature titles, course titles, quote
      kinds, "By Simon Smith · March 18, 2018", star ratings, footer
      contact lines; source typos fixed deliberately ("Wellcome" →
      "Welcome", "enrole" → "enrol")
- [x] Responsive: courses 3→2→1 columns, popular cards stack ≤767px, hero
      h1 scales 60→36px, footer 4→2→1 columns, desktop nav → hamburger
      ≤1023px
- [x] Footer credit reworded (no "made with by Colorlib"); copyright line
      kept
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] `'use client'` on exactly 2 files (`Header.tsx`, `Hero.tsx`); page,
      layout and the seven presentational sections are server components
- [x] TEMPLATES.md: both "Academy" rows (Bootstrap line 332 + Education
      line 1705) marked `[x]` at ship
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
