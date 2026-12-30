# Template: Palate (Bootstrap / Restaurant)

## Purpose

Palate is a single-page restaurant website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Appetizer" website template
(source: https://colorlib.com/wp/template/appetizer/), built under a DIFFERENT
name (**Palate** — a culinary term for the sense of taste, restaurant-branded;
the ColorLib source name is FORBIDDEN as the app name) with the monorepo stack:
Next.js App Router (static export) + React 19 + Tailwind CSS 4 + TypeScript.

The original is a dark, upscale restaurant landing page: a black top info bar
(phone, email, open hours), a transparent navbar with an orange "Book a table"
pill, a 750px hero slider with 3 full-width food/interior photographs (black
overlay 50%, uppercase display-font headlines, "Order Now" + "View Menu"
buttons, white dot indicators), a centered about block with a floating orange
video-play circle, a photo counter band with 4 animated stats (18 Years of
Experienced, 15000 Happy Customers, 100 Menus, 20 Staffs), a light "Catering
Services" row of 3 cards with black circular icon badges, a 6-column "Our
Menu" grid (Breakfast, Lunch, Dinner, Desserts, Wine Card, Drinks — 3 items
each with circular photo, title, $29 price, ingredient tags), a "Make
Reservation" split with a booking form + map, a 4-card "Our Master Chef" row
(photos, roles, social icons), a photo "Happy Customer" testimonial carousel
with a white overlay (5 slides, circular avatars), and a dark footer with
brand blurb + social icons, an "Open Hours" list, a newsletter subscribe
form, an Instagram thumbnails widget, and a copyright bar. Palate recreates
that structure 1:1 with matching layout, colors, typography, and content
types (no source assets copied), ported section-for-section from the
finished React twin `/root/free-react-templates/apps/palate`.

> NAMING NOTE: the ColorLib source name / slug is FORBIDDEN as the app name.
> **Palate** is the new, original name — single lowercase word, no collision
> with `apps/`, `openspec/specs/`. Source slug + preview URL are recorded
> below.

## Design reference (replication findings)

- **Original:** ColorLib "Appetizer" — restaurant / food website template.
  Category in TEMPLATES.md: **Bootstrap (216)**. FOUR checklist rows are
  `- [ ] **Appetizer**` duplicates — lines **338**, **946**, **1852** and
  **2752** in this repo's TEMPLATES.md — all point to
  https://colorlib.com/wp/template/appetizer/. The recreation brands itself
  **Palate** but keeps the same section structure and copy kinds. This run
  claims the Bootstrap row (line 338); the other three rows are flipped at
  bookkeeping (same pattern as the `Apart`/`dwell` duplicate rows).
- **Live preview DOM analyzed (verified by the React prep, 2026-08-09):**
  the official preview `https://preview.colorlib.com/theme/appetizer/` is
  LIVE — HTTP 200, 52,018 bytes, title "Appetizer - Free Bootstrap 4 Template
  by Colorlib". Structure extracted from the rendered DOM + HTML source +
  `css/style.css` (76,270 bytes) + Bootstrap 4 vendor CSS. The TEMPLATES.md
  screenshot (`appetizer-free-template.jpg`, 1200×946) confirms the visual
  design. This run inherits those findings (same source design, same
  tokens); the React twin's `src/index.css` `@theme` block is the measured
  token source ported 1:1 into `src/app/globals.css`.
- **Visual design (live render + screenshot — match 1:1):** dark, modern,
  upscale restaurant aesthetic. Palette: near-black hero photographs with a
  50% black overlay + **orange `#ffa323`** as the single brand accent (30
  occurrences in style.css: links, `btn-primary`, nav CTA pill, active nav
  link, video circle, script subheadings, hover states) + white + body text
  `#666666` + dark `#141313` footer. Typography is the signature: body =
  **Poppins** (17px, line-height 2); hero h1 = **Monoton** (cursive display,
  5vw, uppercase, white); section subheadings = **Miss Fajardose** (cursive
  script, 100px, orange, floating above each h2). Hero = restaurant interior
  / food photographs; menu items = 100px circular food photos; section h2s
  are 50px weight 900 with a script word (About / Services / Specialties /
  Book a table / Chef / Testimony) overlapping above. The aesthetic is dark
  imagery + bold display type + a single warm orange accent.
- **Section order (1:1, from the React twin's `App.tsx` — the twin governs):**
  1. **Top info bar** — black strip above the nav: three centered columns —
     phone `+ 1235 2355 98` (`Phone` icon), email `youremail@email.com`
     (`Send` icon), and `Open hours: Monday - Sunday 8:00AM - 9:00PM`.
  2. **Navbar** — transparent, absolute, top 50px below the info bar
     (z-index 3): brand "Palate" (white) left; right-aligned links Home
     (active), About, Menu, Blog, Contact — 14px, weight 400, white,
     padding 20px horizontal; active link `#ffa323`; CTA "Book a table"
     pill (bg `#ffa323`, white, radius 5px). Toggler = `Menu` icon +
     "Menu" text (uppercase, letter-spacing .1em). Scrolled: navbar becomes
     FIXED, white bg, shadow `0 0 10px 0 rgba(0,0,0,.1)`; nav links turn
     black, active stays `#ffa323`, CTA keeps orange bg/white text. ≤991px:
     solid dark bar + "Menu" toggle expanding the link list.
  3. **Hero slider** (`#home`) — 750px tall, relative, z-0: 3 slides, cover
     photos under a full-cover black overlay at **opacity .5**, centered
     content: `<h1>` headline in **Monoton** (5vw, uppercase, white,
     letter-spacing 1px, line-height 1.5) + "Order Now" (orange bg, white
     text, radius 2px) + "View Menu" (white bg, black text, 1px white
     border; hover → transparent bg, white border, orange text).
     Headlines: **"Our Delicious Specialties"**, **"The Best Place to Kick
     Off Your Day"** (source typo "Kick of" — fixed), **"Creamy Hot and
     Ready to Serve"**. White dot indicators (18px circles, `2px solid
     rgba(255,255,255,.5)`, active = white) centered at bottom 40px;
     auto-advance every 5s, wrapping; dots jump to a slide.
  4. **About** (`#about`) — centered block: script word "About"
     (Miss Fajardose, 100px, orange) floating above the heading **"Palate
     Restaurant"** (50px, weight 900) with a lorem paragraph beneath, and a
     90px orange circle play button (white `Play` glyph, shadow `0 0 34px
     -8px rgba(0,0,0,.1)`) with `margin-bottom:-45px` so it overlaps the
     counter section's top edge. (The twin keeps the source brand word in
     this heading; this port rebrands it to "Palate Restaurant" — see the
     provenance requirement; nav/footer brand copy is already "Palate".)
  5. **Counter** — photo band (cover food photo, NO overlay) with 4 stats:
     `strong` numbers (40px, weight 500, black, count-up from 0 on scroll
     via IntersectionObserver + rAF) + 16px `rgba(0,0,0,.8)` labels:
     **18** Years of Experienced · **15000** Happy Customers · **100**
     Menus · **20** Staffs.
  6. **Catering Services** — light **`#fafafa`** background: script
     "Services" + `<h2>` "Catering Services"; 3 centered cards: 130px
     **black** circle with an orange lucide glyph, title, lorem paragraph —
     **Birthday Party** (`Cake`), **Business Meetings** (`Users`),
     **Wedding Party** (`UtensilsCrossed`).
  7. **Our Menu** (`#menu`) — script "Specialties" + `<h2>` "Our Menu"; 6
     menu columns (3-up lg / 2-up md / stacked): category name (30px,
     weight 900) + 3 items, each a 100×100px circular cover photo, 24px
     weight-500 dish title, 20px weight-600 `$29` price, ingredient tag
     line. Categories: **Breakfast, Lunch, Dinner, Desserts, Wine Card,
     Drinks**; 18 distinct dish names (the source repeats 3 — varied), all
     `$29`.
  8. **Make Reservation** (`#reservation`) — split: left half = script
     "Book a table" + `<h2>` "Make Reservation" + a 2-column labeled form
     (Name / Email / Phone / Date / Time / Person select with
     `Person`/`1`/`2`/`3`/`4+` + `ChevronDown`), full-width orange submit
     "Make a Reservation" → success state (`role="status"`); right half = a
     muted map placeholder (CSS grid pattern + `MapPin` pin — the source
     embeds Google Maps; no third-party dependency).
  9. **Our Master Chef** — script "Chef" + `<h2>` "Our Master Chef"; 4
     cards: 320px-tall cover photo (radius 5px, top center), name (18px,
     weight 600), role (14px, `rgba(0,0,0,.3)`), lorem, and 4 circular
     social icon links (inline-SVG twitter/facebook/google/instagram).
     Chefs: **John Smooth** — Restaurant Owner, **Rebeca Welson** — Head
     Chef, **Kharl Branyt** — Chef, **Luke Simon** — Chef.
  10. **Testimony** — cover photo under a full-cover **white overlay at
      opacity .8**: script "Testimony" + `<h2>` "Happy Customer"; 5 slides
      shown ONE at a time: 130×130px circular avatar with a small orange
      quote badge overlapping bottom-right, lorem quote, name (18px,
      weight 500, black), position "Customer". Customers: **Jason
      McClean, Mark Stevenson, Art Leonard, Rose Henderson, Ian Boner**.
      Centered dot indicators + prev/next controls (wrapping).
  11. **Footer** (`#contact`) — bg **`#141313`**, padding 6em 0, 14px: 4
      widgets — (a) "Palate" heading (17px, weight 700, white) + blurb + 3
      circular social icons; (b) "Open Hours" 7 rows (Monday–Thursday
      `9:00 - 24:00`, Friday–Sunday `9:00 - 02:00`, text
      `rgba(255,255,255,.7)`); (c) "Newsletter" blurb + full-width email
      input (bg `rgba(255,255,255,.1)`, border `rgba(255,255,255,.4)`,
      placeholder "Enter email address") + orange "Subscribe" submit →
      validation (`role="alert"`) / confirmation (`role="status"`); (d)
      "Instagram" 2 rows × 3 square thumbnails. Copyright bar: **"©
      Palate. All rights reserved."** + Component Dock credit line.
- **JS behaviors (React twin's dependency-free equivalents govern):** state
  hero slider (auto-advance 5s + dots), testimonial carousel (one slide,
  dots + wrapping prev/next), count-up hook fired by IntersectionObserver
  (final value derived during render when the API is missing — jsdom), a
  scroll listener for the navbar scrolled/fixed state, form state for the
  reservation + newsletter forms, CSS hover states. The original's Owl
  Carousel / jQuery counter / stellar.js parallax / Magnific Popup / AOS
  are NOT ported.

## Design tokens (from the reference stylesheet, inherited from the twin's `src/index.css`; ported 1:1 into this app's `src/app/globals.css`)

- **Fonts:** THREE families, loaded via one Google Fonts `<link>`
  (preconnect ×2 + stylesheet) in the root layout `<head>`:
  `Poppins:wght@300;400;500;600;700;900` (body, `--font-sans`, 17px,
  line-height 2, `#666666`), `Monoton` (hero h1, `--font-display`, 5vw
  uppercase white), `Miss Fajardose` (script subheadings, `--font-script`,
  100px, `#ffa323`).
- **Brand colors (tokens):**
  - `--color-brand: #ffa323` — brand orange: links, `.btn-primary`, active
    nav link, CTA pill, video circle, script subheadings, services icon
    glyphs, hover states.
  - `--color-ink: #000000` — services icon circles, `.price`, counter
    numbers, staff names, reservation labels, scrolled nav links.
  - `--color-body: #666666` — body copy; `--color-footer: #141313` —
    footer bg; `--color-mist: #fafafa` — services section bg.
  - rgba: hero overlay `rgba(0,0,0,.5)` (`bg-black/50`), testimony overlay
    white `.8`, footer text `rgba(255,255,255,.7)`, footer input bg
    `rgba(255,255,255,.1)` + border `rgba(255,255,255,.4)`, counter label
    `rgba(0,0,0,.8)`, staff position `rgba(0,0,0,.3)`, hero dots
    `rgba(255,255,255,.5)`.
- **Radii:** 50% (menu-img 100px circles, services icon 130px, testimony
  avatar 130px, video circle 90px, hero dots 18px); 5px (nav CTA pill,
  staff photos); 2px (buttons, footer inputs).
- **Spacing/geometry:** sections `py-28` (footer `py-24`); hero 750px;
  navbar absolute `top-[50px]`; hero h1 5vw Monoton; section h2 50px
  weight 900 with the script word at `top-[-45px]` z-below; menu category
  h3 30px weight 900; menu item title 24px/500, price 20px/600; menu-img
  100×100; services icon 130×130; counter number 40px/500; chef photo
  320px; testimony avatar 130px; footer heading 17px/700; thumb-menu
  100px tall.
- **Buttons (shared recipes in `src/buttons.ts`):** `BTN_PRIMARY` —
  `#ffa323` bg + border, white text, radius 2px, uppercase (hover
  `#f5960a`); `BTN_WHITE` — white bg, black text, 1px white border; hover →
  transparent bg, white border, **orange** text.
- **Responsive:** ≤991px — navbar becomes a solid dark bar with a "Menu"
  toggle; grids collapse (services/menu/chef/footer 2-up → stacked). Hero
  dots bottom 40px. Plain `<img>` tags kept (static export,
  `images.unoptimized`); hash links stay plain anchors.
- **Placeholder images (never copy source assets):** hero slides → pinned
  picsum photo IDs `id/292`, `id/1080`, `id/431` (1920×1080 — culinary
  still-life, strawberries, latte art; verified food-subject by the React
  prep 2026-08-12); counter bg → `id/425/1920/600` (roasted coffee beans —
  light photo, no overlay, black numbers stay readable); menu items →
  `seed/palate-m1..m18/200/200`; chefs → `seed/palate-c1..c4/600/800`;
  testimony avatars → `seed/palate-t1..t5/200/200`; testimony bg →
  `seed/palate-testimonial/1920/800`; instagram thumbs →
  `seed/palate-i1..i6/300/300`; map → CSS grid pattern + pin.
- **Icons:** lucide-react (`Phone`, `Send`, `Menu`, `Cake`, `Users`,
  `UtensilsCrossed`, `Play`, `ChevronDown`, `ChevronLeft`, `ChevronRight`,
  `Quote`, `MapPin`) + inline-SVG brand glyphs (twitter/facebook/instagram/
  google) in `BrandIcon.tsx` — lucide-react removed its brand icons.

## Requirements

### Requirement: Top info bar

The system SHALL render a black info strip above the navbar with contact details and opening hours.

#### Scenario: Info bar content

- **GIVEN** the Palate page is rendered
- **WHEN** the top info bar is displayed
- **THEN** it SHALL be a thin black strip with three centered items: a phone number with a `Phone` icon, an email address with a `Send` icon, and the text "Open hours: Monday - Sunday 8:00AM - 9:00PM"

### Requirement: Navbar with CTA and scrolled state

The system SHALL render a transparent navbar over the hero with the brand, top-level links, an orange "Book a table" pill, and a fixed white state on scroll.

#### Scenario: Desktop navbar

- **GIVEN** the Palate page is rendered on a desktop viewport
- **WHEN** the navbar is displayed at the top of the page
- **THEN** the navbar SHALL be transparent (absolute, top 50px, no background bar) with the brand "Palate" in white on the left
- **AND** the links "Home" (active), "About", "Menu", "Blog", "Contact" SHALL be right-aligned, 14px, white, with 20px horizontal padding
- **AND** the active link SHALL be brand orange `#ffa323`
- **AND** a "Book a table" CTA pill (orange `#ffa323` background, white text, radius 5px) SHALL sit at the far right of the link row

#### Scenario: Scrolled navbar

- **GIVEN** the page is scrolled past the hero
- **WHEN** the navbar transitions to the scrolled state
- **THEN** the navbar SHALL become fixed to the top with a white background and shadow `0 0 10px 0 rgba(0,0,0,.1)`
- **AND** the nav links SHALL turn black with the active link staying orange, while the "Book a table" CTA keeps its orange background and white text

#### Scenario: Mobile navbar

- **GIVEN** the Palate page is rendered on a viewport ≤991px
- **WHEN** the navbar is displayed
- **THEN** the navbar SHALL be a solid dark bar with a "Menu" toggle (uppercase, letter-spacing .1em)
- **AND** tapping the toggle SHALL expand/collapse the link list

### Requirement: Hero slider

The system SHALL render a 750px-tall hero slider with three full-width photo slides, a black overlay, display-font headlines, and two call-to-action buttons.

#### Scenario: Hero slides and content

- **GIVEN** the Palate page is rendered
- **WHEN** the hero slider is displayed
- **THEN** it SHALL be 750px tall with three cover-photo slides, each under a full-cover black overlay at opacity .5
- **AND** each slide SHALL show a centered headline in the Monoton display font (5vw, uppercase, white, letter-spacing 1px) and two buttons: "Order Now" (orange `#ffa323`, white text) and "View Menu" (white background, black text, 1px white border; on hover → transparent background, white border, orange text)
- **AND** the three headlines SHALL read "Our Delicious Specialties", "The Best Place to Kick Off Your Day" (source typo "Kick of" fixed), and "Creamy Hot and Ready to Serve"
- **AND** white dot indicators (18px circles, `rgba(255,255,255,.5)` borders; active = white) SHALL sit centered at the bottom (40px)

#### Scenario: Slider rotation

- **GIVEN** the hero slider is displayed
- **WHEN** time passes or a dot is clicked
- **THEN** the slider SHALL advance to the next slide automatically, and clicking a dot SHALL jump to that slide (wrapping after the third)

### Requirement: About block with video button

The system SHALL render the centered about block with a script subheading, intro copy, and a floating orange play button.

#### Scenario: About content

- **GIVEN** the Palate page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the script subheading "About" (Miss Fajardose, 100px, orange) floating above the heading "Palate Restaurant" (50px, weight 900, centered) with a lorem paragraph beneath
- **AND** a 90px orange circle play button (white `Play` glyph, shadow `0 0 34px -8px rgba(0,0,0,.1)`) SHALL sit centered below the paragraph with `margin-bottom:-45px` so it overlaps the next section's top edge

### Requirement: Stats counter band

The system SHALL render the photo counter band with four animated count-up statistics.

#### Scenario: Counter stats

- **GIVEN** the Palate page is rendered
- **WHEN** the counter section is displayed
- **THEN** the section SHALL show a cover food photo (no overlay) with four stats in a centered row, each a black 40px weight-500 number that counts up from 0 when scrolled into view, with a 16px `rgba(0,0,0,.8)` label beneath
- **AND** the stats SHALL read: 18 Years of Experienced · 15000 Happy Customers · 100 Menus · 20 Staffs

### Requirement: Catering services row

The system SHALL render the three catering-service cards with black circular icon badges on a light background.

#### Scenario: Service cards

- **GIVEN** the Palate page is rendered
- **WHEN** the catering services section is displayed
- **THEN** the section SHALL have a light `#fafafa` background and show the script subheading "Services" above the heading "Catering Services"
- **AND** three cards SHALL be shown in a 3-up row on desktop (stacked on small screens), each with a centered 130px black circle containing an orange icon, a title, and a lorem paragraph
- **AND** the cards SHALL be "Birthday Party" (Cake), "Business Meetings" (Users), and "Wedding Party" (UtensilsCrossed)

### Requirement: Menu grid

The system SHALL render the "Our Menu" grid: six category columns with three items each, using circular photos, dish titles, prices, and ingredient tags.

#### Scenario: Menu categories and items

- **GIVEN** the Palate page is rendered
- **WHEN** the menu section is displayed
- **THEN** the section SHALL show the script subheading "Specialties" above the heading "Our Menu"
- **AND** six category columns SHALL be shown in a 3-up row on desktop (2-up on ≤991px, stacked on small screens), headed by the category name in 30px weight 900: "Breakfast", "Lunch", "Dinner", "Desserts", "Wine Card", "Drinks"
- **AND** each column SHALL list three items, each with a 100×100px circular cover photo, a 24px weight-500 dish title, a 20px weight-600 `$29` price, and an ingredient tag line
- **AND** the 18 dishes SHALL be distinct food names, all priced `$29`

### Requirement: Reservation form with map

The system SHALL render the "Make Reservation" split: a booking form on the left and a map placeholder on the right.

#### Scenario: Reservation form

- **GIVEN** the Palate page is rendered
- **WHEN** the reservation section is displayed
- **THEN** the section SHALL show the script subheading "Book a table" above the heading "Make Reservation" in the left half
- **AND** a two-column form SHALL present labeled fields: Name, Email, Phone, Date, Time, and a Person select (options Person/1/2/3/4+), with a full-width orange submit button "Make a Reservation"
- **AND** the right half SHALL show a map placeholder (static image or muted map-style block)

#### Scenario: Form submission

- **GIVEN** the reservation form is filled with valid values
- **WHEN** "Make a Reservation" is submitted
- **THEN** the form SHALL show a success state (client-side confirmation, no backend call)

### Requirement: Master chef row

The system SHALL render the "Our Master Chef" row: four staff cards with photos, roles, blurbs, and social icons.

#### Scenario: Staff cards

- **GIVEN** the Palate page is rendered
- **WHEN** the chef section is displayed
- **THEN** the section SHALL show the script subheading "Chef" above the heading "Our Master Chef"
- **AND** four cards SHALL be shown in a 4-up row on desktop (2-up on ≤991px, stacked on small screens), each with a 320px-tall cover photo (radius 5px), the staff name (18px, weight 600), the role (14px, `rgba(0,0,0,.3)`), a lorem paragraph, and a row of four circular social icon links
- **AND** the staff SHALL be "John Smooth — Restaurant Owner", "Rebeca Welson — Head Chef", "Kharl Branyt — Chef", and "Luke Simon — Chef"

### Requirement: Testimonial carousel

The system SHALL render the "Happy Customer" testimonial carousel over a photo with a white overlay: five testimonials, one slide at a time, with avatars and quote badges.

#### Scenario: Carousel content and behavior

- **GIVEN** the Palate page is rendered
- **WHEN** the testimonial section is displayed
- **THEN** the section SHALL show a cover photo under a full-cover white overlay at opacity .8, with the script subheading "Testimony" above the heading "Happy Customer"
- **AND** five slides SHALL exist, each showing a 130px circular avatar with a small quote badge, a lorem quote, the customer name (18px, weight 500, black), and the position "Customer"
- **AND** the customers SHALL be Jason McClean, Mark Stevenson, Art Leonard, Rose Henderson, and Ian Boner
- **AND** exactly one slide SHALL be visible at a time with centered dot indicators and prev/next controls (wrapping)

### Requirement: Dark footer

The system SHALL render the dark `#141313` footer with four widgets (brand + social, open hours, newsletter, Instagram) and a copyright bar.

#### Scenario: Footer widgets

- **GIVEN** the Palate page is rendered
- **WHEN** the footer is displayed
- **THEN** the footer SHALL have a `#141313` background (padding 6em 0) with four columns: the "Palate" brand heading with a blurb and three circular social icons (Twitter, Facebook, Instagram); an "Open Hours" list (Monday–Thursday 9:00 - 24:00, Friday–Sunday 9:00 - 02:00, text `rgba(255,255,255,.7)`); a "Newsletter" blurb with a full-width email input and an orange "Subscribe" button; and an "Instagram" widget with two rows of three square thumbnails

#### Scenario: Newsletter and copyright

- **GIVEN** the footer is displayed
- **WHEN** the newsletter form is submitted with an email
- **THEN** the form SHALL show a confirmation state (invalid input → `role="alert"` error instead)
- **AND** the bottom bar SHALL read "© Palate. All rights reserved."

### Requirement: Responsive behavior

The system SHALL adapt the layout across breakpoints: collapsing grids, the dark mobile navbar, and the moving hero dots.

#### Scenario: Mobile layout (≤991px)

- **GIVEN** the Palate page is rendered on a viewport ≤991px
- **WHEN** the page is displayed
- **THEN** the navbar SHALL be a solid dark bar with a "Menu" toggle
- **AND** the services, menu, chef, and footer grids SHALL collapse (2-up/1-up), stacking to one column on ≤767px

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (docs/conventions.md rule). The credit is chrome, not source content:
it SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/palate/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or a
preview.colorlib.com URL — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead. (The About heading is design copy rebranded to "Palate Restaurant"
— no source brand word ships in the app either.)

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/palate/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

1. `index.html` `<title>`/"description" → `metadata` export in
   `src/app/layout.tsx` (static export has no runtime `document.title`);
   `App.test.tsx`'s brand assertions → `layout.test.tsx`.
2. `index.html` Google Fonts `<link>` (preconnect ×2 + one stylesheet for
   `Poppins` + `Monoton` + `Miss+Fajardose`) → the root layout `<head>`
   (same URL shape, `display=swap`).
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
   explicit `@source '../..'` + `@source '../../../../packages/ui/src'` +
   the class-based `@custom-variant dark` + the `@theme` tokens ported
   1:1); `main.tsx`/`#root` → the App Router `layout.tsx`/`page.tsx` tree.
4. `App.tsx` → `src/app/page.tsx`, a **server component**; section order
   unchanged (8 `<main>` sections + TopBar + Navbar + Footer).
5. **`'use client'` on exactly 6 files** — `Navbar.tsx` (scroll + mobile
   state), `HeroSlider.tsx` (auto-advance + dots), `Counter.tsx`
   (IntersectionObserver + rAF count-up), `Reservation.tsx` (form state),
   `Testimony.tsx` (carousel state), `Footer.tsx` (newsletter state). The
   other 7 components (TopBar, About, Services, MenuSection, Chefs,
   BrandIcon, SectionHeading), `page` and `layout` stay server components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `Navbar`, `HeroSlider`, `Testimony`).
7. All 13 component tests + `buttons.test` + `data.test` port with the
   import-path swap only; `App.test.tsx`'s section-order assertions →
   `page.test.tsx`.
8. Vitest config uses the app-level `oxc: { jsx: { runtime: 'automatic' } }`
   override (the tsconfig's `"jsx": "preserve"` is required by Next.js).
9. Plain `<img>` tags kept (static export, `images.unoptimized`) — no
   next/image migration; hash links (`#home`, `#about`, …) stay plain
   anchors (no next/link targets on a one-pager).
10. **One copy delta:** the twin's About heading "Appetizer Restaurant" is
    rebranded to **"Palate Restaurant"** so no source brand word ships in
    the app (provenance requirement); the twin's own nav/footer brand copy
    is already "Palate". Tests assert the rebranded heading.
11. No react-router, no `import.meta.env`, no Vite plugin.
12. No deploy config: demo URL for this app is undecided (open decision in
    PIPELINE.md); TEMPLATES.md keeps the existing `react demo` link only.

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-palate`
- [ ] `bash scripts/verify-app.sh palate` passes (typecheck + lint + vitest
      100% coverage + static-export build)
- [x] Sections in order (1:1 with the twin): black top info bar →
      transparent navbar (white links, orange active + "Book a table"
      pill; scrolled = fixed white) → 750px hero slider (3 Monoton
      headlines + Order Now/View Menu + dots) → About (script "About" +
      "Palate Restaurant" + orange video circle overlapping next section)
      → Counter band (18/15000/100/20 on photo) → Catering Services (3
      cards, black 130px circles, bg `#fafafa`) → Our Menu (6 categories ×
      3 items, 100px circular photos, $29) → Make Reservation (form + map
      placeholder) → Our Master Chef (4 cards) → Happy Customer (5-slide
      carousel, white overlay) → dark footer (4 widgets + copyright +
      Component Dock credit)
- [x] Brand tokens in `@theme`, used via Tailwind classes: `#ffa323`
      (orange accent), `#000000` (icon circles, prices, numbers), `#666666`
      body, `#141313` footer, `#fafafa` bg-light
- [x] Fonts via Google Fonts `<link>` in the root layout: Poppins (body),
      Monoton (hero h1), Miss Fajardose (script subheadings); title
      "Palate — Restaurant Template" via `metadata`
- [x] Hero slider auto-rotates with white dot indicators; counter stats
      count up on scroll (IntersectionObserver; final value derived during
      render without the API); testimonial carousel one slide + dots +
      prev/next; navbar fixed white state on scroll
- [x] Placeholder images = picsum (hero `id/292|1080|431`, counter
      `id/425`, `palate-m1..18`, `palate-c1..4`, `palate-t1..5`,
      `palate-testimonial`, `palate-i1..6`); icons from lucide-react +
      inline-SVG brand glyphs — no copied assets
- [x] Source typos fixed: hero slide 2 "Kick of Your Day" → "Kick Off Your
      Day"; 18 distinct dish names; About heading rebranded "Palate
      Restaurant"; copyright "© Palate. All rights reserved."
- [ ] TEMPLATES.md all FOUR "Appetizer" rows `[~]` → `[x]` at bookkeeping
      (claim row line 338 early; rows 946/1852/2752 flip at ship); README
      status counts regenerated
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
