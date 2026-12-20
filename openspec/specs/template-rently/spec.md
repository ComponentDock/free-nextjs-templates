# Template: Rently (ColorLib Carbook)

## Purpose

Rently is a single-page car rental landing template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib free "Carbook" website
template design (https://colorlib.com/wp/template/carbook/), built under a NEW
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Carbook" — car rental website template
  (source: https://colorlib.com/wp/template/carbook/).
- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/rently`, ported section-for-section.
- **Secondary reference:** the TEMPLATES.md screenshot
  (`carbook-free-template.jpg`) and the live preview
  https://preview.colorlib.com/theme/carbook/.
- **Section order (1:1):**
  1. Navbar (dark `bg-coal`): "Rently." wordmark (blue dot) + nav (Home,
     About, Services, Pricing, Cars, Blog, Contact), dark-mode toggle,
     mobile menu.
  2. Hero (image bg): kicker "Premium car rental", h1 "Fast & Easy Way To
     Rent A Car" (accent-blue "Rent A Car"), blurb, play button
     "Easy steps for renting a car".
  3. Steps (paper): "Rent a car" kicker + "Make your trip" — 4 icon cards
     (Better Way to Rent Your Perfect Cars / Choose Your Pickup Location /
     Select the Best Deal / Reserve Your Rental Car) + "Reserve Your
     Perfect Car" CTA.
  4. Vehicles (white): "What we offer" + "Feeatured Vehicles" — 4 cards
     (Mercedes Grand Sedan; Sedan/Convertible/SUV/Coupe), "$500 /Day"
     overlay, "Book now" / "Details".
  5. About (paper): "About us" + "Welcome to Rently" + 2 paragraphs +
     "Search Vehicle".
  6. Services (white): "Our Services" + "Our Latest Services" — 4 cards
     (Wedding Ceremony, City Transfer, Airport Transfer, Whole City Tour).
  7. DriverCta (brand gradient band): "Earn with Rently" + "Do You Want
     To Earn With Us? So Don't Be Late." + "Become A Driver".
  8. Testimonials (paper): "Testimonial" + "Happy Clients" — 3 Roger
     Scott cards (Marketing Manager / Interface Designer / UI Designer).
  9. Blog (white): "Blog" + "Recent Blog" — 3 posts ("Why Lead Generation
     is Key for Business Growth", July. 24, 2019, "Read more").
  10. Footer (dark `bg-coal`): "About Rently" + 3 social circles,
      Information / Customer Support / "Have a Questions?" columns,
      contact details, © 2026 Rently + Component Dock credit.
- **Design tokens (from the React twin's measured stylesheet):**
  - Brand colors: **blue** #1089ff (primary CTAs/accents) + **green**
    #01d28e accents; ink #212529 headings, mist #6c757d body, paper
    #f8f9fa light sections, coal #343a40 dark navbar/footer.
  - Font: **"Poppins"** via Google Fonts.
  - Shapes: rounded icon cards, image-backed hero (seeded picsum
    placeholders), gradient CTA band.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/rently-<n>/<w>/<h>`); icons → lucide-react
  (Menu, X, Play, KeyRound, MapPin, BadgeDollarSign, CalendarCheck,
  Gift, Building2, Plane, Map, Quote, Star, ChevronRight, MessageCircle,
  Mail, MapPin, Phone) + one inline-SVG `BrandIcon`; Poppins via Google
  Fonts; repo-standard Navbar (dark-mode toggle + mobile menu) + Footer
  chrome.

Rently lives in `apps/rently` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Rently",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Rently page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Rently" and links to
  Home, About, Services, Pricing, Cars, Blog and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode ("Dark mode" /
  "Light mode")

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user opens the mobile menu
- **THEN** a "Mobile menu" navigation SHALL appear with the section links
- **AND** it SHALL close when the user presses close or activates a link

### Requirement: Hero section

The system SHALL render a full-width image hero with a kicker, headline,
blurb, and a play button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Fast & Easy Way To Rent A
  Car" with the "Rent A Car" part in the brand color
- **AND** it SHALL show the "Premium car rental" kicker, the blurb, and a
  "Play intro video" button labelled "Easy steps for renting a car"

### Requirement: Steps section

The system SHALL render a four-step "how to rent" section with an icon
card per step and a reserve CTA.

#### Scenario: Steps content

- **GIVEN** the page is rendered
- **WHEN** the steps section is displayed
- **THEN** it SHALL contain a "Rent a car" kicker and a heading "Make your
  trip"
- **AND** it SHALL show the steps "Better Way to Rent Your Perfect Cars",
  "Choose Your Pickup Location", "Select the Best Deal" and "Reserve Your
  Rental Car", each numbered "Step 1"–"Step 4"
- **AND** it SHALL show a "Reserve Your Perfect Car" button

### Requirement: Vehicles section

The system SHALL render a featured-vehicles section with car cards,
prices, and book/details links.

#### Scenario: Vehicles content

- **GIVEN** the page is rendered
- **WHEN** the vehicles section is displayed
- **THEN** it SHALL contain a "What we offer" kicker and a heading
  "Feeatured Vehicles"
- **AND** it SHALL show four "Mercedes Grand Sedan" cards with the types
  Sedan, Convertible, SUV and Coupe, each with a "$500" "From /Day"
  price overlay
- **AND** every card SHALL offer "Book now" and "Details" links

### Requirement: About section

The system SHALL render an about section with copy and a search CTA.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain an "About us" kicker and a heading "Welcome
  to Rently" with two paragraphs
- **AND** it SHALL show a "Search Vehicle" button

### Requirement: Services section

The system SHALL render a services section with four service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain an "Our Services" kicker and a heading "Our
  Latest Services"
- **AND** it SHALL show cards for Wedding Ceremony, City Transfer,
  Airport Transfer and Whole City Tour

### Requirement: Driver CTA section

The system SHALL render an earn-with-us CTA band.

#### Scenario: Driver CTA content

- **GIVEN** the page is rendered
- **WHEN** the driver CTA band is displayed
- **THEN** it SHALL contain the kicker "Earn with Rently" and the heading
  "Do You Want To Earn With Us? So Don't Be Late."
- **AND** it SHALL show a "Become A Driver" button

### Requirement: Testimonials section

The system SHALL render a testimonials section with quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a "Testimonial" kicker and a heading "Happy
  Clients"
- **AND** it SHALL show three "Roger Scott" quotes with the roles
  Marketing Manager, Interface Designer and UI Designer, each with a
  5-star rating

### Requirement: Blog section

The system SHALL render a recent blog section with post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a "Blog" kicker and a heading "Recent Blog"
- **AND** it SHALL show three post cards dated "July. 24, 2019" titled
  "Why Lead Generation is Key for Business Growth", each with a "Read
  more" link

### Requirement: Footer

The system SHALL render a footer with link columns, contact details, and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show "About Rently" with three social links and the
  columns Information, Customer Support and "Have a Questions?" with
  contact details (203 Fake St. Mountain View, +2 392 3929 210,
  info@yourdomain.com)
- **AND** it SHALL show a copyright line "© 2026 Rently. All rights
  reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Rently app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Rently — Car Rental Template"

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the main landmark's headings are listed in document order
- **THEN** they SHALL be Hero, Steps, Vehicles, About, Services, Driver
  CTA, Testimonials and Blog

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/rently/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/rently/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Rently" and links to Home, About, Services, Pricing, Cars, Blog and Contact, a dark-mode toggle, and a mobile menu that closes on close/link
- [x] Hero section — it SHALL contain a level-1 heading "Fast & Easy Way To Rent A Car", the "Premium car rental" kicker and a "Play intro video" button labelled "Easy steps for renting a car"
- [x] Steps section — it SHALL contain a "Rent a car" kicker, a heading "Make your trip", the four numbered step cards and a "Reserve Your Perfect Car" button
- [x] Vehicles section — it SHALL contain a "What we offer" kicker, a heading "Feeatured Vehicles", four "Mercedes Grand Sedan" cards with "$500 /Day" overlays and "Book now" / "Details" links
- [x] About section — it SHALL contain an "About us" kicker, a heading "Welcome to Rently", two paragraphs and a "Search Vehicle" button
- [x] Services section — it SHALL contain an "Our Services" kicker, a heading "Our Latest Services" and the four service cards
- [x] Driver CTA section — it SHALL contain the kicker "Earn with Rently", the heading "Do You Want To Earn With Us? So Don't Be Late." and a "Become A Driver" button
- [x] Testimonials section — it SHALL contain a "Testimonial" kicker, a heading "Happy Clients" and three "Roger Scott" quotes with distinct roles
- [x] Blog section — it SHALL contain a "Blog" kicker, a heading "Recent Blog" and three post cards dated "July. 24, 2019" with "Read more" links
- [x] Footer — it SHALL show "About Rently", the three link columns, the contact details and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark; the title SHALL be "Rently — Car Rental Template" via the `metadata` export
- [x] Component Dock attribution — the footer SHALL link https://www.componentdock.com/ with the text "Component Dock"
- [x] Clean provenance — no file under `apps/rently/` contains the source site's name, domain or URL

## Next.js port deltas

1. `document.title = 'Rently — Car Rental Template'` effect → `metadata`
   export in `src/app/layout.tsx` (static export has no runtime title
   effect).
2. The twin's Navbar dark preference is component state only (no
   `localStorage` read/write) → ported 1:1, so no `typeof window` guard
   and no pre-hydration bootstrap script.
3. `App.tsx` / `main.tsx` / `index.html` → `page.tsx` / `layout.tsx`. The
   twin has NO skip link and no `main#main` id — neither is added;
   `<main>` keeps only `className="flex-1"`.
4. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`).
5. `@free-react-templates/ui` → `@free-nextjs-templates/ui` imports.
6. `'use client'` on exactly 1 component: Navbar (state + effect). The
   other 9 components (Hero, Steps, Vehicles, About, Services,
   DriverCta, Testimonials, Blog, Footer) stay server components — the
   Hero play button and every CTA are plain elements with no handlers.
7. No `next/navigation` / `next/link` — all plain anchors (the twin uses
   hash anchors only).
8. `App.test.tsx` → `src/app/page.test.tsx` + `src/app/layout.test.tsx`
   (title asserted via `metadata` instead of `document.title`);
   component tests ported 1:1; `src/test/setup.ts` = jest-dom only (the
   twin's setup is jest-dom only — no Storage polyfill needed).
9. Google Fonts Poppins `<link>`s live in the layout `<head>` (the
   twin's `index.html` head), `display=swap` kept.
