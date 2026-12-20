# Template: Roadly (ColorLib Autoroad)

## Purpose

Roadly is a single-page car rental landing template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib free "Autoroad" website
template design (https://colorlib.com/wp/template/autoroad/), built under a NEW
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Autoroad" — car rental website template
  (source: https://colorlib.com/wp/template/autoroad/).
- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/roadly`, ported section-for-section.
- **Secondary reference:** the TEMPLATES.md screenshot
  (`autoraod-free-template.jpg`) and the live preview
  https://preview.colorlib.com/theme/autoroad/.
- **Section order (1:1):**
  1. Navbar (dark): "Roadly" logo + nav (Home, About, Pricing, Our Car,
     Blog, Contact), dark-mode toggle, mobile menu.
  2. Hero (image bg): h1 "Now It's easy for you rent a car", play button +
     "Easy steps for renting a car", booking card "Make your trip"
     (Pick-up/Drop-off location, dates, time) + "Search Vehicle".
  3. Search strip: "Choose A Perfect Car" + filters (Select Model, Select
     Brand, Year Model, Price Limit) + "Search".
  4. Services: "Our Services" — 4 cards (24/7 Car Support, Lots of
     location, Reservation, Rental Cars).
  5. Cars: "Choose Your Car" — 8 car cards (Mercedes Grand Sedan) with
     "$25 /Day" + "Book now" / "Details".
  6. How it works (image bg): "Work flow" — 4 steps (Pick Destination,
     Select Term, Choose A Car, Enjoy The Ride).
  7. Testimonials: "Testimonial" — "Happy Clients" (4 Roger Scott cards).
  8. Search CTA: "About us" — "Choose A Perfect Car" + "Search Vehicle".
  9. Blog: "Recent Blog" — 3 posts (Why Lead Generation is Key for
     Business Growth, July. 24, 2019).
  10. Footer (dark): "About Roadly" + Information / Customer Support /
      "Have a Questions?" columns + copyright + Component Dock credit.
- **Design tokens (from the React twin's measured stylesheet):**
  - Brand colors: **orange** #fc983c (primary) + **yellow** #f7b71d
    accents + dark #212529 headings; white/paper sections.
  - Font: **"Poppins"** (Poppins, Arial, sans-serif) via Google Fonts.
  - Shapes: flat icon cards, filled rounded buttons; image-backed
    hero/how-it-works sections (seeded picsum placeholders).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/roadly-<n>/<w>/<h>`); icons → lucide-react
  (Headphones, MapPin, CalendarCheck, Car, Map, ClipboardList, KeyRound,
  Star, Phone, Mail, Play, Search, Quote, Fuel, Gauge); Poppins via Google
  Fonts; repo-standard Navbar (dark-mode toggle + mobile menu) + Footer
  chrome.

Roadly lives in `apps/roadly` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, Card, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Roadly",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Roadly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Roadly" and links to
  Home, About, Pricing, Our Car, Blog and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user opens the mobile menu
- **THEN** a "Mobile menu" navigation SHALL appear with the section links
- **AND** it SHALL close when the user presses close or activates a link

### Requirement: Hero section

The system SHALL render a full-width image hero with a headline, a play
button, and a booking form.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Now It's easy for you rent a
  car" and a "Play intro video" button
- **AND** it SHALL show a "Make your trip" booking card with Pick-up
  location, Drop-off location, Pick-up date, Drop-off date and Pick-up time
  fields and a "Search Vehicle" button

#### Scenario: Booking form submit

- **GIVEN** the user filled the booking form
- **WHEN** the user presses "Search Vehicle"
- **THEN** the form SHALL submit without navigating away

### Requirement: Search strip

The system SHALL render a car filter strip with model, brand, year and
price dropdowns and a search button.

#### Scenario: Search strip content

- **GIVEN** the page is rendered
- **WHEN** the search strip is displayed
- **THEN** it SHALL contain a heading "Choose A Perfect Car" and selects for
  Select Model, Select Brand, Year Model and Price Limit
- **AND** it SHALL show a "Search" button with model and brand options

### Requirement: Services section

The system SHALL render a services section with four service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Our Services"
- **AND** it SHALL show cards for 24/7 Car Support, Lots of location,
  Reservation and Rental Cars

### Requirement: Cars section

The system SHALL render a car selection section with car cards.

#### Scenario: Cars content

- **GIVEN** the page is rendered
- **WHEN** the cars section is displayed
- **THEN** it SHALL contain a heading "Choose Your Car" and a "What we
  offer" kicker
- **AND** it SHALL show eight car cards, each with a "Mercedes Grand Sedan"
  heading, a "$25 /Day" price, and "Book now" / "Details" links

### Requirement: How it works section

The system SHALL render a how-it-works section with four steps.

#### Scenario: Steps content

- **GIVEN** the page is rendered
- **WHEN** the how-it-works section is displayed
- **THEN** it SHALL contain a "Work flow" kicker and a heading "How it
  works"
- **AND** it SHALL show the steps Pick Destination, Select Term, Choose A
  Car and Enjoy The Ride

### Requirement: Testimonials section

The system SHALL render a testimonials section with quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a "Testimonial" kicker and a heading "Happy
  Clients"
- **AND** it SHALL show four "Roger Scott" quotes with distinct roles

### Requirement: Search CTA section

The system SHALL render an about/search CTA section.

#### Scenario: Search CTA content

- **GIVEN** the page is rendered
- **WHEN** the search CTA section is displayed
- **THEN** it SHALL contain an "About us" kicker and a heading "Choose A
  Perfect Car"
- **AND** it SHALL show a "Search Vehicle" button

### Requirement: Blog section

The system SHALL render a recent blog section with post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a "Blog" kicker and a heading "Recent Blog"
- **AND** it SHALL show at least three post cards dated "July. 24, 2019"

### Requirement: Footer

The system SHALL render a footer with link columns, contact details, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show "About Roadly" and link columns (Information,
  Customer Support, Have a Questions?) with contact details
- **AND** it SHALL show a copyright line "© 2026 Roadly. All rights
  reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Roadly app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Roadly — Car Rental Template"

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
`apps/roadly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/roadly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Roadly" and links to Home, About, Pricing, Our Car, Blog and Contact, a dark-mode toggle, and a mobile menu that closes on close/link
- [x] Hero section — it SHALL contain a level-1 heading "Now It's easy for you rent a car", a "Play intro video" button, and the "Make your trip" booking card with the five fields + "Search Vehicle"
- [x] Search strip — it SHALL contain a heading "Choose A Perfect Car" and selects for Select Model, Select Brand, Year Model and Price Limit plus a "Search" button
- [x] Services section — it SHALL contain a heading "Our Services" and the four service cards
- [x] Cars section — it SHALL contain a heading "Choose Your Car", the "What we offer" kicker, and eight "$25 /Day" cards with "Book now" / "Details"
- [x] How it works section — it SHALL contain a "Work flow" kicker, a heading "How it works" and the four steps
- [x] Testimonials section — it SHALL contain a "Testimonial" kicker, a heading "Happy Clients" and four "Roger Scott" quotes with distinct roles
- [x] Search CTA section — it SHALL contain an "About us" kicker, a heading "Choose A Perfect Car" and a "Search Vehicle" button
- [x] Blog section — it SHALL contain a "Blog" kicker, a heading "Recent Blog" and three post cards dated "July. 24, 2019"
- [x] Footer — it SHALL show "About Roadly", the three link columns, the contact details and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark; the title SHALL be "Roadly — Car Rental Template" via the `metadata` export
- [x] Component Dock attribution — the footer SHALL link https://www.componentdock.com/ with the text "Component Dock"
- [x] Clean provenance — no file under `apps/roadly/` contains the source site's name, domain or URL

## Next.js port deltas

1. `document.title = 'Roadly — Car Rental Template'` effect → `metadata`
   export in `src/app/layout.tsx` (static export has no runtime title
   effect).
2. The twin's Navbar dark preference is component state only (no
   `localStorage` read/write) → ported 1:1, so no `typeof window` guard and
   no pre-hydration bootstrap script.
3. `App.tsx` / `main.tsx` / `index.html` → `page.tsx` / `layout.tsx`. The
   twin has NO skip link and no `main#main` id — neither is added; `<main>`
   keeps only `className="flex-1"`.
4. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`).
5. `@free-react-templates/ui` → `@free-nextjs-templates/ui` imports.
6. `'use client'` on exactly 2 components: Navbar (state + effect) and
   Hero (the booking form's `onSubmit` handler — event handlers require a
   client component). The other 8 components (SearchBar, Services, Cars,
   HowItWorks, Testimonials, About, Blog, Footer) stay server components.
7. No `next/navigation` / `next/link` — all plain anchors (the twin uses
   hash anchors only).
8. `App.test.tsx` → `src/app/page.test.tsx` + `src/app/layout.test.tsx`
   (title asserted via `metadata` instead of `document.title`);
   component tests ported 1:1; `src/test/setup.ts` = jest-dom only (the
   twin's setup is jest-dom only — no Storage polyfill needed).
9. Google Fonts Poppins `<link>`s live in the layout `<head>` (the twin's
   `index.html` head), `display=swap` kept.
