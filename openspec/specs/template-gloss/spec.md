# Template: Gloss (Makeup Artist Portfolio)

## Purpose

Gloss is a single-page makeup-artist portfolio template in the
free-nextjs-templates monorepo. It is the Next.js recreation of the ColorLib
free "Makeupartist" design (see TEMPLATES.md — the first unchecked item at
claim time), built under the monorepo stack: Next.js App Router + React 19 +
Tailwind CSS 4 + TypeScript, statically exported (`output: 'export'`).

The original is a pink-accented makeup portfolio on maroon/ink bands: a hero
("Make your face the center of attention." + "Contact us"), a "Professional
makeup" services grid (Daily makeup $20.0 / Wedding makeup $50.0 / Event
makeup $30.0 / Creative Makeup $70.0), a "What clients say about my work"
testimonial band (Danielle Benton, Dani Alves), a "Latest projects" portfolio
grid (7 "Brown hair wave" tiles), a "Makeup artist tips" blog row (3 posts by
Rosie Chapman), a "Beauty products" shop grid (4 × "Leather shopper bag"
$49.00 with hover actions + "View all products"), a "Book online for 20%
discount" booking band (name / phone / email / service select / message form
→ thank-you status), and an ink footer (Contact / Follow us on columns).
Makeupartist recreates that structure section-for-section with matching
layout, colors, typography, and content types (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Makeupartist" — free makeup artist website template
  (source: https://colorlib.com/wp/template/makeupartist/). New name:
  **gloss** (React twin name, reused 1:1; single word, no collision with
  `ls apps/` or existing spec folders). React twin: `apps/gloss` in
  free-react-templates — the PRIMARY reference for this port.
- **Live preview DOM analyzed (by the React pipeline):**
  `https://preview.colorlib.com/theme/makeupartist/` + stylesheet
  `css/style.css`. The TEMPLATES.md screenshot
  (`makeupartist-colorlib-template.jpg`) confirms the visual design (maroon
  bands, pink accents, serif display type).
- **Section order (1:1):**
  1. Navbar: maroon bar, "Gloss" wordmark (pink initial `G`), nav (Home,
     About, Services, Shop, Blog, Contact), social icons (Twitter, Facebook,
     Instagram), dark-mode toggle, hamburger (mobile menu).
  2. Hero (`#home`): maroon band, "Makeup Artist" eyebrow, h1 "Make your
     face the center of attention." (pink second half), copy, rounded
     "Contact us" pill → `#contact`, seeded photo right (rounded top).
  3. About (`#about`): light `#f8f2f2` band, "Best makeup services" eyebrow,
     "Professional makeup" h2, 4 cards (Daily makeup / Wedding makeup /
     Event makeup / Creative Makeup with initial-letter avatars and prices).
  4. Services (`#services`): ink band, "Client love" eyebrow, "What clients
     say about my work" h2, 2 testimonial cards (Danielle Benton, Dani
     Alves — "Blogger/Client", identical quote, seeded avatars).
  5. Projects: white band, "Portfolio" eyebrow, "Latest projects" h2, 7
     seeded tiles titled "Brown hair wave" (last tile spans two columns on
     `sm`, single on `lg`), gradient figcaption.
  6. Blog (`#blog`): light band, "From the blog" eyebrow, "Makeup artist
     tips" h2, 3 post cards (seeded photos, author Rosie Chapman, date
     Jun 15, 2020).
  7. Shop (`#shop`): white band, "Shop the collection" eyebrow, "Beauty
     products" h2, 4 product tiles ("Leather shopper bag" $49.00, category
     "Palettes", hover overlay with Add to cart / Keep an eye on / Love
     buttons), rounded "View all products" outline pill → `#shop`.
  8. Cta (`#contact`): maroon band, "Limited time offer" eyebrow, "Book
     online for 20% discount" h2, copy left; "Get a quote" booking form
     right (name / number phone / email / choose services select / your
     message → "Book services" submit → thank-you `role="status"`).
  9. Footer (ink `#111111`): brand column (Gloss wordmark + blurb + 3
     inline-SVG socials), "Contact" column (MapPin 509 Myrtle Ave, Brooklyn,
     NY 11205, USA / Phone +1 718-783-1936, +1 718-783-1966 / Mail
     Makeup.artist@gmail.com), "Follow us on" column (@gloss), copyright bar
     - Component Dock credit.
- **Design tokens extracted from `css/style.css` (via the React twin):**
  - Brand color: **#e65783** (pink — buttons, headings, accents) + deep
    **#cf3f6d**; maroon **#200204**; ink **#111111**; muted **#888888**;
    light section **#f8f2f2**; soft pink **#fceef3**.
  - Fonts: **"Spartan"** (sans — headings/body) + **"Playfair Display"**
    (display — Spartan's stand-in serif for the original's decorative
    "Mattings Regular", which Google Fonts does not host) via Google Fonts.
  - Buttons: pink filled pill + white/outline variants.
- **Recreation decisions:** repo-standard Navbar (site name, original nav
  links, social icons, mobile menu, dark-mode toggle) + Footer chrome; hero =
  seeded picsum photo + headline + CTA; services cards with letter avatars;
  dark testimonial band; portfolio grid; blog cards; shop grid with hover
  action buttons; booking form with submit state; footer with link columns;
  all images picsum-seeded (`picsum.photos/seed/gloss-N/w/h`); Google Fonts
  via `<link>` in the root layout.

### Next.js port deltas (vs the React twin)

1. `index.html`/`main.tsx`/`App.tsx` → `src/app/layout.tsx`/`page.tsx`; the
   twin's `document.title = 'Gloss — Makeup Artist Portfolio Template'`
   effect → `metadata.title` (the twin's `<meta name="description">` copy →
   `metadata.description`, copy kept verbatim).
2. Spartan + Playfair Display via `<link>` tags in the layout `<head>` (the
   twin's exact Google Fonts URL:
   `Spartan:wght@300;400;500;600;700&family=Playfair+Display:wght@400;600&display=swap`)
   with `display=swap`.
3. All navigation is same-page anchors so no `next/navigation`/`next/link`
   (plain `<a>`).
4. `'use client'` on exactly 2 components (Navbar — dark toggle + mobile-
   menu state; Cta — form submitted state), 8 server (Hero, About,
   Services, Projects, Blog, Shop, Footer, BrandIcon); `page.tsx` is a
   server component composing Navbar → `main` (Hero … Cta) → Footer.
5. The twin's dark toggle mutates `document.documentElement.classList` from
   a `useEffect` → identical client behaviour, no `localStorage`, no
   pre-hydration script.
6. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source` lines
   (app root + `packages/ui/src`).
7. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (Hero and Shop use `ButtonLink`; Cta uses
   `Button`; Services uses `Card`/`CardContent`).
8. `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted via
   `metadata`), component tests ported 1:1; `src/test/setup.ts` = jest-dom
   only (the twin never touches `localStorage`).
9. Static export: no server-only APIs, no dynamic routes; the footer's
   `new Date().getFullYear()` runs at build time in the export.

Gloss lives in `apps/gloss` and uses shared components from `packages/ui`
(Button, ButtonLink, Card, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Gloss", the
original nav links, social icons, a dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Gloss page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Gloss" with the pink initial
  "G"
- **AND** it SHALL show the nav links Home, About, Services, Shop, Blog, and
  Contact (uppercase, pink hover)
- **AND** it SHALL show social icon links (Twitter, Facebook, Instagram) and
  a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode ("Dark mode" / "Light
  mode")

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user presses the mobile menu button
- **THEN** a mobile navigation panel SHALL open below the bar with the same
  nav links
- **AND** pressing a nav link in the panel SHALL close it

### Requirement: Hero

The system SHALL render a full-width hero section with a headline, a contact
call to action, and a photograph.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section (`#home`) is displayed
- **THEN** it SHALL show the eyebrow "Makeup Artist" and the level-1
  headline ending in "the center of attention."
- **AND** it SHALL show a "Contact us" link to `#contact`
- **AND** it SHALL show a seeded photo with alt text matching "featured
  makeup look"

### Requirement: Makeup services

The system SHALL render a "Professional makeup" section with four service
cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section (`#about`) is displayed
- **THEN** it SHALL show the heading "Professional makeup"
- **AND** it SHALL render four cards (Daily makeup, Wedding makeup, Event
  makeup, Creative Makeup) with prices From $20.0 / $50.0 / $30.0 / $70.0

### Requirement: Client testimonials

The system SHALL render a dark testimonial band with two client cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonial section (`#services`) is displayed
- **THEN** it SHALL show the heading "What clients say about my work"
- **AND** it SHALL render two cards (Danielle Benton, Dani Alves) with the
  role "Blogger/Client", a quote, and a seeded avatar each

### Requirement: Portfolio

The system SHALL render a "Latest projects" portfolio grid with seven photo
tiles.

#### Scenario: Portfolio tiles

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL show the heading "Latest projects"
- **AND** it SHALL render seven seeded tiles titled "Brown hair wave" with
  gradient figcaptions (the last tile spanning two columns at `sm` and one
  at `lg`)

### Requirement: Blog posts

The system SHALL render a "Makeup artist tips" section with three post cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section (`#blog`) is displayed
- **THEN** it SHALL show the heading "Makeup artist tips"
- **AND** it SHALL render three post cards, each with a seeded photo, the
  author "Rosie Chapman", and the date "Jun 15, 2020"

### Requirement: Shop

The system SHALL render a "Beauty products" shop grid with four product
tiles and hover actions.

#### Scenario: Product tiles

- **GIVEN** the page is rendered
- **WHEN** the shop section (`#shop`) is displayed
- **THEN** it SHALL show the heading "Beauty products"
- **AND** it SHALL render four "Leather shopper bag" tiles at $49.00 with
  the category "Palettes" and a "View all products" link to `#shop`

#### Scenario: Hover actions

- **GIVEN** the shop grid is rendered
- **WHEN** the page loads
- **THEN** each product SHALL expose three action buttons ("Add … to
  cart", "Keep an eye on …", "Love …")

### Requirement: Booking band

The system SHALL render a "Book online for 20% discount" band with a booking
form.

#### Scenario: Booking content

- **GIVEN** the page is rendered
- **WHEN** the booking band (`#contact`) is displayed
- **THEN** it SHALL show the heading "Book online for 20% discount"
- **AND** the form (accessible name "Booking form") SHALL expose name,
  number phone, email, choose-services, and message fields with a "Book
  services" submit button

#### Scenario: Form submission

- **GIVEN** the booking form is filled in
- **WHEN** the user presses "Book services"
- **THEN** the form SHALL be prevented from navigating and a `role="status"`
  message SHALL thank the user ("Thank you! Your booking request has been
  received")

### Requirement: Footer

The system SHALL render an ink footer with the site name, social links,
contact details, and a follow column.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Gloss" with a blurb and three social
  icon links (Twitter, Facebook, Instagram)
- **AND** it SHALL show a "Contact" column (509 Myrtle Ave, Brooklyn, NY
  11205, USA / +1 718-783-1936 / +1 718-783-1966 / Makeup.artist@gmail.com)
  and a "Follow us on" column (@gloss)
- **AND** the bottom bar SHALL carry the copyright line and the repo-standard
  footer credit

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Gloss app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar (banner landmark), the sections
  (Hero, About, Services, Projects, Blog, Shop, Cta) inside the main
  landmark, and the footer (contentinfo) in the original's order
- **AND** the document title SHALL be "Gloss — Makeup Artist Portfolio
  Template" (via the `metadata` export of the root layout)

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
`apps/gloss/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/gloss/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `bash scripts/verify-app.sh gloss` passes: typecheck → lint → vitest
      (100% coverage) → static-export build.
- [x] Navigation bar — site name "Gloss", the six nav links, three social
      icons, dark-mode toggle, mobile menu.
- [x] Hero — "Makeup Artist" eyebrow, "…the center of attention." h1,
      "Contact us" → `#contact`, seeded photo.
- [x] Makeup services — "Professional makeup" + four named cards with
      prices.
- [x] Client testimonials — "What clients say about my work" + two named
      cards.
- [x] Portfolio — "Latest projects" + seven captioned tiles.
- [x] Blog posts — "Makeup artist tips" + three post cards.
- [x] Shop — "Beauty products" + four product tiles + hover actions +
      "View all products".
- [x] Booking band — heading, five form fields, thank-you status on submit.
- [x] Footer — site name, Contact / Follow us on columns, copyright +
      Component Dock credit.
- [x] Page composition — banner / main / contentinfo landmarks, section
      order, title via `metadata`.
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
