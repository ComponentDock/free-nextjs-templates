# Template: Fixly (ColorLib Carepair)

## Purpose

Fixly is a single-page auto repair shop landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Carepair" website template design
(https://colorlib.com/wp/template/carepair/), built under a NEW name with
the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Carepair" — auto repair shop website template
  (source: https://colorlib.com/wp/template/carepair/).
- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/fixly`, ported section-for-section.
- **Secondary reference:** the TEMPLATES.md screenshot
  (`carepair-free-template-1.jpg`) and the live preview
  https://preview.colorlib.com/theme/carepair/.
- **Section order (1:1):**
  1. Top bar (navy `bg-accent`): hours "Monday - Friday 8:00AM-8:00PM",
     "Call Us: +2 392 3929 210", "Location".
  2. Navbar (dark `bg-coal`): "Fixly." wordmark + "Auto Repair Shop"
     tagline, nav (Home, About, Services, Gallery, Blog, Contact),
     "Make An Appointment" button, dark-mode toggle, mobile menu.
  3. Hero (image bg, coal/70 overlay): 2-slide carousel — "Looking for
     the Right Vehicle Repair Service?" / "Best Auto Repair Shop and
     Maintenance Services" — eyebrow, blurb, "Make An Appointment" /
     "See Services" buttons, prev/next controls.
  4. Intro (`#about`): "Contact Details" card (phone / location / open
     hours) + "Your Trusted Auto Repair & Maintenance Experts" with
     "Make An Appointment" / "Maintenance Services" / "More Services".
  5. WhyChooseUs (`#gallery`, paper): "Our advantages" + "Why Choose Us?"
     — 4 cards (Expert Mechanics, Convenient Place, Modern Equipments,
     Fast Service Delivery).
  6. AppointmentBand (`#appointment`, image bg + brand/80 overlay):
     "Book your visit" + "Schedule Your Appointment Today!" + "Make An
     Appointment".
  7. Services (`#services`, white): "What we offer" + "This is our some of
     the many auto repair services we offer" — 12 service cards (General
     Auto Repair & Maintenance, Brake Repair and Replacement, Air
     Conditioning A/C Repair, Tire Repair and Replacement, Fuel System
     Repair, Exhaust System Repair, Engine Cooling System Maintenance,
     Electrical Diagnostics, Oil Change, Tune Up, Wheel Alignment,
     Computer Diagnostic Testing).
  8. Steps (paper): "How it works" + "Get Car Repair In Easy Steps" — 3
     numbered cards (Get A Free Quote, Book Car Inspection, Get Your Car
     Fixed) + "Learn More" / "Book An Appointment".
  9. Stats (image bg + coal/80 overlay): "Our track record" + "Technical
     Statistics" — 4 counters (20 Expert Mechanics, 3,200+ Happy
     Customers, 98% Repair Success, 100% Satisfaction Rate).
  10. Mechanics (white): "Our team" + "Expert Mechanics" — 2 team cards
      (Jason Smith, Jeffrey Rockenson).
  11. Testimonials (`#testimonials`, paper): "Testimonial" + "Happy
      Customers" — 3 Roger Scott cards with 5-star rows.
  12. Blog (`#blog`, white): "Blog" + "Recent From Blog" — 3 post cards
      ("Aug. 5, 2026 · Admin · 3") with "Read more" links.
  13. Footer (`#contact`, image bg + coal/95 overlay): "Fixly Auto Repair
      Shop" + blurb + 3 social circles, Services / Recent Posts columns,
      "Have a Questions?" contact block, © 2026 Fixly + Component Dock
      credit.
- **Design tokens (from the React twin's measured stylesheet):**
  - Brand colors: **red** #e02f33 (primary CTAs/accents) + **navy blue**
    #1a508b (top bar, secondary); ink #212529 headings, mist #6c757d
    body, paper #f8f9fa light sections, coal #111111 dark topbar/footer.
  - Font: **"Roboto"** via Google Fonts.
  - Shapes: flat icon cards, filled rounded buttons, image-backed
    hero/appointment/stats/footer sections (seeded picsum placeholders).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/fixly-<n>/<w>/<h>`); icons → lucide-react
  (Clock, MapPin, Phone, CalendarCheck, Menu, X, Wrench, ChevronLeft,
  ChevronRight, Cog, Users, Zap, Car, Percent, Smile, Battery, Cpu,
  Droplet, Gauge, Thermometer, Quote, Star, MessageCircle, Mail) + one
  inline-SVG `BrandIcon`; Roboto via Google Fonts; repo-standard Navbar
  (dark-mode toggle + mobile menu) + Footer chrome. Brand renamed
  "Carepair" → "Fixly" (new name rule).

Fixly lives in `apps/fixly` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Top bar

The system SHALL render a contact top bar above the navigation with the
opening hours, a phone link, and a location label.

#### Scenario: Top bar content

- **GIVEN** the Fixly page is rendered
- **WHEN** the top bar is displayed
- **THEN** it SHALL show the hours "Monday - Friday 8:00AM-8:00PM"
- **AND** it SHALL show a `tel:` link labelled "Call Us: +2 392 3929 210"
  and the "Location" label

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Fixly",
anchor links to the page's sections, an appointment button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Fixly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Fixly" with the "Auto
  Repair Shop" tagline and links to Home, About, Services, Gallery, Blog
  and Contact
- **AND** the navbar SHALL show a "Make An Appointment" button and a
  dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode ("Dark mode" /
  "Light mode")

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user opens the mobile menu
- **THEN** a "Mobile menu" navigation SHALL appear with the section
  links
- **AND** it SHALL close when the user presses close, activates a
  section link, or activates the appointment link

### Requirement: Hero section

The system SHALL render a full-width image hero with a two-slide
carousel, eyebrow, headline, blurb, and two CTAs.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Looking for the Right
  Vehicle Repair Service?"
- **AND** it SHALL show "Make An Appointment" and "See Services"
  controls
- **AND** it SHALL show the eyebrow "Welcome to Fixly Auto Repair Shop"

#### Scenario: Hero slide navigation

- **GIVEN** the hero is displayed on its first slide
- **WHEN** the user presses "Next slide"
- **THEN** the headline SHALL change to "Best Auto Repair Shop and
  Maintenance Services"
- **AND** pressing "Previous slide" from the first slide SHALL wrap to
  the second slide

### Requirement: Intro section

The system SHALL render an intro section with a contact-details card and
an about block with three action links.

#### Scenario: Intro content

- **GIVEN** the page is rendered
- **WHEN** the intro section is displayed
- **THEN** it SHALL contain a heading "Contact Details" with the phone
  "+2 392 3929 210", the address "203 Fake St. Mountain View, San
  Francisco" and the hours "Mon – Fri: 8:00AM – 8:00PM"
- **AND** it SHALL show the links "Make An Appointment", "Maintenance
  Services" and "More Services"

### Requirement: Why choose us

The system SHALL render a why-choose-us section with four cards.

#### Scenario: Why us content

- **GIVEN** the page is rendered
- **WHEN** the why-choose-us section is displayed
- **THEN** it SHALL contain a heading "Why Choose Us?"
- **AND** it SHALL show cards for Expert Mechanics, Convenient Place,
  Modern Equipments and Fast Service Delivery

### Requirement: Appointment band

The system SHALL render an appointment CTA band.

#### Scenario: Appointment band content

- **GIVEN** the page is rendered
- **WHEN** the appointment band is displayed
- **THEN** it SHALL contain the heading "Schedule Your Appointment
  Today!" with the "Book your visit" kicker
- **AND** it SHALL show a "Make An Appointment" link

### Requirement: Services section

The system SHALL render a services section with at least ten services.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain the heading "This is our some of the many
  auto repair services we offer"
- **AND** it SHALL show twelve service cards including General Auto
  Repair & Maintenance, Brake Repair and Replacement, Oil Change and
  Computer Diagnostic Testing

### Requirement: Steps section

The system SHALL render an easy-steps section with three steps.

#### Scenario: Steps content

- **GIVEN** the page is rendered
- **WHEN** the steps section is displayed
- **THEN** it SHALL contain a heading "Get Car Repair In Easy Steps"
- **AND** it SHALL show the steps Get A Free Quote, Book Car
  Inspection, and Get Your Car Fixed
- **AND** it SHALL show "Learn More" and "Book An Appointment" links

### Requirement: Statistics section

The system SHALL render a technical statistics section with counters.

#### Scenario: Statistics content

- **GIVEN** the page is rendered
- **WHEN** the statistics section is displayed
- **THEN** it SHALL contain a heading "Technical Statistics"
- **AND** it SHALL show four counters: 20, 3,200+, 98% and 100%

### Requirement: Mechanics section

The system SHALL render a mechanics section with team cards.

#### Scenario: Mechanics content

- **GIVEN** the page is rendered
- **WHEN** the mechanics section is displayed
- **THEN** it SHALL contain a heading "Expert Mechanics"
- **AND** it SHALL show at least two mechanic cards with names Jason
  Smith and Jeffrey Rockenson

### Requirement: Testimonials section

The system SHALL render a testimonials section with at least one quote.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Happy Customers"
- **AND** it SHALL show three "Roger Scott" testimonials, each with a
  5-star rating row

### Requirement: Blog section

The system SHALL render a recent blog section with post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Recent From Blog"
- **AND** it SHALL show three post cards with a "Read more" link each

### Requirement: Footer

The system SHALL render a footer with link columns, contact details, and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand "Fixly Auto Repair Shop" with three
  social links, the columns Services and Recent Posts, and the "Have a
  Questions?" block with 203 Fake St. Mountain View, +2 392 3929 210 and
  info@yourdomain.com
- **AND** it SHALL show a copyright line "© 2026 Fixly. All rights
  reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Fixly app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the TopBar + Navbar in the banner
  landmark, all sections in the main landmark, and the Footer in the
  contentinfo landmark
- **AND** the document title SHALL be "Fixly — Auto Repair Template"

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the main landmark's headings are listed in document order
- **THEN** they SHALL start Hero, Intro, Why Choose Us, Appointment
  band, Services, Steps, Statistics, Mechanics, Testimonials and Blog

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
under `apps/fixly/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/fixly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Top bar — the hours "Monday - Friday 8:00AM-8:00PM", the `tel:` link "Call Us: +2 392 3929 210" and the "Location" label
- [x] Navigation bar — the navbar SHALL show the site name "Fixly" with the "Auto Repair Shop" tagline, the six section links, a "Make An Appointment" button, a dark-mode toggle and a mobile menu that closes on close/link/appointment
- [x] Hero section — it SHALL contain a level-1 heading "Looking for the Right Vehicle Repair Service?", the eyebrow "Welcome to Fixly Auto Repair Shop", the two CTAs and working prev/next slide controls
- [x] Intro section — it SHALL contain the "Contact Details" card (phone, address, hours) and the three action links
- [x] Why choose us — it SHALL contain a heading "Why Choose Us?" and the four reason cards
- [x] Appointment band — it SHALL contain the heading "Schedule Your Appointment Today!" and a "Make An Appointment" link
- [x] Services section — it SHALL contain the section heading and all twelve service cards
- [x] Steps section — it SHALL contain a heading "Get Car Repair In Easy Steps", the three steps and the two links
- [x] Statistics section — it SHALL contain a heading "Technical Statistics" and the four counters
- [x] Mechanics section — it SHALL contain a heading "Expert Mechanics" and the two mechanic cards
- [x] Testimonials section — it SHALL contain a heading "Happy Customers" and three "Roger Scott" quotes with 5-star rows
- [x] Blog section — it SHALL contain a heading "Recent From Blog" and three post cards with "Read more" links
- [x] Footer — it SHALL show the brand, the three social links, the Services / Recent Posts columns, the contact block and the copyright line
- [x] Page composition — the page SHALL compose the TopBar + Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark; the title SHALL be "Fixly — Auto Repair Template" via the `metadata` export
- [x] Component Dock attribution — the footer SHALL link https://www.componentdock.com/ with the text "Component Dock"
- [x] Clean provenance — no file under `apps/fixly/` contains the source site's name, domain or URL

## Next.js port deltas

1. `document.title = 'Fixly — Auto Repair Template'` effect → `metadata`
   export in `src/app/layout.tsx` (static export has no runtime title
   effect).
2. The twin's Navbar dark preference is component state only (no
   `localStorage` read/write) → ported 1:1, so no `typeof window` guard
   and no pre-hydration bootstrap script.
3. `App.tsx` / `main.tsx` / `index.html` → `page.tsx` / `layout.tsx`.
   The twin has NO skip link and no `main#main` id — neither is added;
   `<main>` keeps only `className="flex-1"`.
4. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`).
5. `@free-react-templates/ui` → `@free-nextjs-templates/ui` imports.
6. `'use client'` on exactly 2 components: Navbar (state + effect) and
   Hero (slide-index state + prev/next handlers). The other 11
   components (TopBar, Intro, WhyChooseUs, AppointmentBand, Services,
   Steps, Stats, Mechanics, Testimonials, Blog, Footer) stay server
   components — every CTA is a plain anchor with no handlers.
7. No `next/navigation` / `next/link` — all plain anchors (the twin uses
   hash anchors and `tel:` only).
8. `App.test.tsx` → `src/app/page.test.tsx` + `src/app/layout.test.tsx`
   (title asserted via `metadata` instead of `document.title`);
   component tests ported 1:1 (the twin's testimonial fixture comment
   referencing the source template is dropped — provenance rule);
   `src/test/setup.ts` = jest-dom only (the twin's setup is jest-dom
   only — no Storage polyfill needed).
9. Google Fonts Roboto `<link>`s live in the layout `<head>` (the
   twin's `index.html` head), `display=swap` kept.
