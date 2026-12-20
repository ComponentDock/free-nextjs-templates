# Template: Drively (ColorLib Carrent)

## Purpose

Drively is a single-page car rental landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Carrent" website template design
(https://colorlib.com/wp/template/carrent/), built under a NEW name with
the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Carrent" — car rental website template (source:
  https://colorlib.com/wp/template/carrent/).
- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/drively`, ported section-for-section.
- **Secondary reference:** the TEMPLATES.md screenshot
  (`carrent-free-template.jpg`) and the live preview
  https://preview.colorlib.com/theme/carrent/.
- **Section order (1:1):**
  1. Navbar (sticky `bg-coal`): blue Car-icon tile + "Drively." wordmark
     (blue dot) with the "Car Rental" tagline, nav (Home, Services, Cars,
     About, Blog, Contact), dark-mode toggle, hamburger → mobile menu.
  2. Hero (`#home`, image bg + black/60 overlay): white "Range Rover S7"
     spec card with a brand top stripe, 5 spec rows (Doors 4, Seats 6,
     Luggage 2 Suitcase/2 Bags, Transmission Automatic, Minimum age 21),
     `$150/day` + "Rent Now" → `#cars`.
  3. TripForm (`bg-paper`): "Begin your trip here" + "32 cars available
     for rent" + brand pill "32 cars available", white form with Pickup
     address / Drop-off address / Journey date / Return date + "Submit";
     empty submit → four inline errors, valid submit → "Thanks! Your trip
     from {pickup} to {dropoff} has been requested." + reset.
  4. Offer (`#cars`, paper): "Our Offer" + blurb + Previous/Next controls
     (wrapping 3-card carousel: Range Rover S64 Coupe $250,
     Mercedes-Benz C-Class $190, BMW 3 Series $210 — each with 5-star
     strip, 4 spec rows with icons, "Rent Now" → `#contact`).
  5. Services (`#services`, image bg `drively-services` + black/70):
     "Our services" — 3 icon-circle cards (Repair, Car Accessories, Own
     a Car).
  6. Steps (`#about`, white): "How it works" + "Renting a car with
     Drively takes just five easy steps." — 5 numbered circle steps (01
     Time & Place, 02 Car, 03 Details, 04 Checkout, 05 Done).
  7. Testimonials (`bg-paper`): "Customer Testimony" — 3 figures (Mike
     Fisher, Jean Stanley, Katie Rose) with Quote icon + initials avatar.
  8. Blog (`#blog`, white): "Our Blog" — 3 cards (seeds
     `drively-blog-1..3`, "July 17/12/5, 2019 by Admin").
  9. Footer (`#contact`, `bg-coal`): Drively. brand + blurb + 3 social
     circles (GitHub / X / LinkedIn inline-SVG `BrandIcon`), two identical
     "Quick Links" columns (About Us … Contact Us → `#about`),
     "Copyright © {year} All rights reserved | Drively", then the
     Component Dock credit line.
- **Design tokens (from the React twin's measured stylesheet):**
  - Brand colors: **bootstrap blue** #007bff (primary CTAs/accents) with
    #0062cc dark; ink #212529 headings, mist #6c757d body, paper #f8f9fa
    light sections, coal #1b1b1b header/footer.
  - Font: **"DM Sans"** (400/500/700/900) via Google Fonts.
  - Shapes: rounded white cards with soft shadows, filled blue buttons,
    image-backed hero/services bands (seeded picsum placeholders),
    class-based `.dark` variant.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/drively-<slug>/<w>/<h>`); icons → lucide-react
  (Car, Menu, X, CalendarCheck2, ChevronLeft, ChevronRight, DoorOpen,
  Gauge, Users, Star, Wrench, ShoppingBag, KeyRound, Quote) + one
  inline-SVG `BrandIcon`; DM Sans via Google Fonts; repo-standard Navbar
  (dark-mode toggle + mobile menu) + Footer chrome. Brand renamed
  "Carrent" → "Drively" (new name rule).

Drively lives in `apps/drively` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Drively", anchor links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Drively page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Drively" with the "Car
  Rental" tagline and links to Home, Services, Cars, About, Blog and
  Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user opens the mobile menu
- **THEN** a "Mobile" navigation SHALL appear with the section links
- **AND** it SHALL close when the user presses close or activates a
  section link

### Requirement: Hero section

The system SHALL render a full-width image hero with a featured-car
specification card.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a heading "Range Rover S7"
- **AND** it SHALL list the specs Doors, Seats, Luggage, Transmission
  and Minimum age
- **AND** it SHALL show the price "$150/day" with a "Rent Now" link to
  `#cars`

### Requirement: Trip booking form

The system SHALL render a trip booking form with four labelled fields,
per-field validation, and a confirmation message on a valid submit.

#### Scenario: Form fields

- **GIVEN** the page is rendered
- **WHEN** the trip form is displayed
- **THEN** it SHALL show labelled inputs for Pickup address, Drop-off
  address, Journey date and Return date and a "Submit" button

#### Scenario: Validation errors on empty submit

- **GIVEN** the trip form is rendered empty
- **WHEN** the user presses "Submit"
- **THEN** four inline errors SHALL appear: "Please enter your pickup
  address", "Please enter your drop-off address", "Please choose a
  journey date" and "Please choose a return date"
- **AND** the page SHALL NOT reload

#### Scenario: Error clears while typing

- **GIVEN** the empty form was submitted and shows the pickup error
- **WHEN** the user types into the Pickup address field
- **THEN** the pickup error SHALL disappear while the other errors
  remain

#### Scenario: Valid submit confirmation

- **GIVEN** the four fields are filled in
- **WHEN** the user presses "Submit"
- **THEN** the confirmation "Thanks! Your trip from {pickup} to
  {dropoff} has been requested." SHALL appear
- **AND** the form fields SHALL reset to empty
- **AND** a later invalid submit SHALL clear the confirmation

### Requirement: Offer section

The system SHALL render a featured-car offer section with a wrapping
three-card carousel.

#### Scenario: Offer content

- **GIVEN** the page is rendered
- **WHEN** the offer section is displayed
- **THEN** it SHALL contain the heading "Our Offer" with Previous and
  Next controls
- **AND** it SHALL show the cars Range Rover S64 Coupe ($250/day),
  Mercedes-Benz C-Class ($190/day) and BMW 3 Series ($210/day), each
  with a "Rent Now" link

#### Scenario: Carousel navigation

- **GIVEN** the offer shows Range Rover S64 Coupe first
- **WHEN** the user presses "Next cars"
- **THEN** Mercedes-Benz C-Class SHALL become the first card and the
  order SHALL wrap after three "Next" presses
- **AND** "Previous cars" from the first card SHALL wrap to BMW 3 Series

### Requirement: Services section

The system SHALL render a services section on an image band.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain the heading "Our services"
- **AND** it SHALL show the cards Repair, Car Accessories and Own a Car

### Requirement: Steps section

The system SHALL render a five-step "How it works" section.

#### Scenario: Steps content

- **GIVEN** the page is rendered
- **WHEN** the steps section is displayed
- **THEN** it SHALL contain the heading "How it works"
- **AND** it SHALL show the numbered steps 01 Time & Place, 02 Car,
  03 Details, 04 Checkout and 05 Done

### Requirement: Testimonials section

The system SHALL render a testimonials section with three quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the heading "Customer Testimony"
- **AND** it SHALL show three figure quotes authored by Mike Fisher,
  Jean Stanley and Katie Rose

### Requirement: Blog section

The system SHALL render a blog section with three post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain the heading "Our Blog"
- **AND** it SHALL show three cards including "The best car rent in the
  entire planet" dated "July 17, 2019 by Admin"

### Requirement: Footer

The system SHALL render a footer with the brand, social links, link
columns, a copyright line, and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Drively" brand with the GitHub, X and
  LinkedIn social links and two "Quick Links" columns
- **AND** it SHALL show a copyright line "Copyright © {year} All rights
  reserved | Drively"

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner,
main and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Drively app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  Hero, TripForm, Offer, Services, Steps, Testimonials and Blog in the
  main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Drively — Car Rental Template"

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the main landmark's headings are listed in document order
- **THEN** they SHALL start Range Rover S7, Begin your trip here, Our
  Offer, Our services, How it works, Customer Testimony and Our Blog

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
under `apps/drively/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/drively/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the site name "Drively" + "Car Rental" tagline, the six section links, a dark-mode toggle and a mobile menu that closes on close/link
- [x] Hero section — the heading "Range Rover S7", the five spec rows, "$150/day" and the "Rent Now" link to `#cars`
- [x] Trip booking form — four labelled fields, per-field errors on empty submit, error clears while typing, confirmation + reset on valid submit
- [x] Offer section — heading "Our Offer", Previous/Next controls and all three car cards with prices and "Rent Now" links
- [x] Services section — heading "Our services" and the three cards
- [x] Steps section — heading "How it works" and the five numbered steps
- [x] Testimonials section — heading "Customer Testimony" and three figures with the three author names
- [x] Blog section — heading "Our Blog" and three post cards
- [x] Footer — brand, three social links, two Quick Links columns and the copyright line
- [x] Page composition — banner/main/contentinfo landmarks, section order, title "Drively — Car Rental Template" via the `metadata` export
- [x] Component Dock attribution — the footer links https://www.componentdock.com/ with the text "Component Dock"
- [x] Clean provenance — no file under `apps/drively/` contains the source site's name, domain or URL

## Next.js port deltas

1. `document.title = 'Drively — Car Rental Template'` effect →
   `metadata` export in `src/app/layout.tsx` (static export has no
   runtime title effect); the twin's `index.html` `<meta
name="description">` → the `metadata.description` field.
2. The twin's Navbar dark preference is component state only (no
   `localStorage` read/write) → ported 1:1, so no `typeof window` guard
   and no pre-hydration bootstrap script.
3. `App.tsx` / `main.tsx` / `index.html` → `page.tsx` / `layout.tsx`.
   The twin has NO skip link and no `main#main` id — neither is added;
   `<main>` keeps only `className="flex-1"`.
4. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`).
5. `@free-react-templates/ui` → `@free-nextjs-templates/ui` imports.
6. `'use client'` on exactly 3 components: Navbar (dark + menu state),
   TripForm (form state) and Offer (carousel offset). Hero, Services,
   Steps, Testimonials, Blog, Footer and BrandIcon stay server
   components — every CTA is a plain anchor with no handlers.
7. No `next/navigation` / `next/link` — all plain anchors (the twin
   uses hash anchors and `/` only).
8. zod v4: the twin's `result.error.flatten().fieldErrors` →
   `z.flattenError(result.error).fieldErrors` (repo pattern,
   `apps/movere`, `apps/canter`, `apps/cura`); `zod` added as an app
   dependency (`^4.6.5`).
9. `App.test.tsx` → `src/app/page.test.tsx` + `src/app/layout.test.tsx`
   (title asserted via `metadata` instead of `document.title`);
   component tests ported 1:1; `src/test/setup.ts` = jest-dom only (the
   twin's setup is jest-dom only — no Storage polyfill needed).
10. Google Fonts DM Sans `<link>`s live in the layout `<head>` (the
    twin's `index.html` head), `display=swap` kept.
