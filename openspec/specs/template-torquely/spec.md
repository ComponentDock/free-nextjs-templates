# Template: Torquely (Car Repair Service Landing)

## Purpose

Torquely is a single-page car repair service landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Autorepair" website template design
(source: https://colorlib.com/wp/template/autorepair/, slug `autorepair`;
category: Automotive), built under a DIFFERENT name
(Torquely — "torque", the turning force of an engine, evoking the car-repair
theme, plus the friendly "-ly" suffix matching the naming family convention:
Motorly, Nestly, Drivly, Wingly; re-branded) per the monorepo naming mandate
(never reuse the ColorLib source name), with the monorepo stack: Next.js App
Router + static export (`output: 'export'`) + React 19 + Tailwind CSS 4 +
TypeScript strict.

This spec is the Next.js port of the finished React twin
(implementation at `/root/free-react-templates/apps/torquely`): same design,
same copy, same sections — the App-Router deltas are documented in the
"Next.js port deltas" section below.

## Design reference (replication findings)

- **Original:** ColorLib "Autorepair" — car repair services website template
  (source: https://colorlib.com/wp/template/autorepair/).
- **Design (from the React twin, which analyzed the live preview DOM +
  `css/style.css` and the TEMPLATES.md screenshot):** dark top bar with
  address/phone/socials over a white nav (orange active link); image hero
  with 2 slides and an orange "BOOK AN APPOINTMENT" CTA; a bright blue
  "Are you ready? Let's repair it now!" strip below the hero; blue circular
  icons on the service cards; alternating white/light-gray sections;
  image-backed counter band, appointment band and footer. Class-based full
  dark mode (`.dark` on `<html>`, toggled in the navbar).
- **Section order (1:1 from the React twin):**
  1. **Navbar** (`header`, sticky top-0): dark **top bar** — MapPin
     "Address: 721 New York NY 10016", Phone "Call us: (+01) 123 456 7890",
     4 social icon links (Facebook, Twitter, Instagram, Dribbble); white nav
     bar — **"Torquely."** wordmark (orange dot), 6 anchors **Home
     (`#home`), About (`#about`), Services (`#services`), Projects
     (`#projects`), Blog (`#blog`), Contact (`#contact`)**, an outlined
     orange **dark-mode toggle** (label "Dark mode" / "Light mode"), a
     hamburger opening a full-screen `#mobile-menu` (logo, close button,
     the same 6 links, each closing the menu on click).
  2. **Hero** (`#home`, 2-slide carousel over seeded photos `torquely-1` /
     `torquely-2` as CSS backgrounds): slide 1 kicker "We are best car
     repair services" + H1 **"Make your car last longer"**; slide 2 kicker
     "We care about your car" + H1 "It's time to come to repair your car";
     both with an orange **"Book an appointment"** button; dot indicators;
     auto-advance every 6s.
  3. **IntroStrip** (blue band `bg-accent`): Wrench icon + H2 **"Are you
     ready? Let's repair it now!"** + white **"Book an Appointment"** link →
     `#appointment`.
  4. **Services** (`#services`, white): kicker "We offer Services" + H2
     **"Our car services"** — 6 cards (Oil change, Tire Change, Batteries,
     Engine Repair, Tow Truck, Car Maintenance), blue circular icon + title
     - blurb + "Read more" link, 3 columns.
  5. **About** (`#about`, paper gray): kicker "Welcome to Torquely" + H2
     **"We help more than 45 years serving customer car"** + paragraph +
     2-col with seeded photo `torquely-3` ("Torquely mechanic repairing an
     engine") and three value columns **Our Mission / Our Vision / Our
     Value**.
  6. **Stats** (`#stats`, image band `torquely-4`): 4 counters **45** Years
     of Experienced, **8500** Project completed, **2342** Happy Customers,
     **30** Award Winning.
  7. **Appointment** (`#appointment`, image band `torquely-5`): kicker
     "Booking an Appointment" + H2 **"Free Consultation"** + form (Select
     services: Change Oil / Battery Replace / Change Tire; Your Name;
     Vehicle number; Date; Time; Message; orange "Send message" button) —
     empty submit blocked, valid submit → "Booking confirmed — see you on
     {date}, {name}!".
  8. **Testimonials** (`#testimonials`, paper): kicker "Testimonies" + H2
     **"Happy Clients & Feedbacks"** — 3-slide carousel (quote icon,
     quote, avatar `torquely-13/14/15`, "Roger Scott" / "Marketing
     Manager"), dot indicators, auto-advance every 7s.
  9. **Blog** (`#blog`, white): kicker "News & Blog" + H2 **"Latest news
     from our blog"** — 3 post cards (meta "Posted by John doe · 24 February
     2020", title "Best wheel alignment & air conditioning", seeds
     `torquely-6/7/8`).
  10. **Pricing** (`#pricing`, paper): kicker "Price & Plans" + H2
      **"Pricing"** — 4 plans (First PMS $78.98, Engine Diagnostics
      $83.75, Tow Truck $85.00, Car Wash $30.50), each with an orange
      "Get Started" button.
  11. **Projects** (`#projects`, white): kicker "Projects" + H2 **"Done
      Projects"** — 4 image cards (Engine → "Engine Testing Complated"
      `torquely-9`, Oil Change → "Change Oil Completed" `torquely-10`,
      Engine → "Engine Diagnostics" `torquely-11`, Tire → "Tire Change"
      `torquely-12`) with gradient overlay.
  12. **Footer** (`#contact`, dark `bg-coal`): "Torquely." + blurb + 4
      social circles; **Services** column (the 6 services); **Contact
      information** (203 Fake St. Mountain View, San Francisco, California,
      USA; +2 392 3929 210; info@yourdomain.com); **Business Hours**
      (Opening Days: Monday – Friday 9am to 20pm, Saturday 9am to 17pm;
      Vacations: All Sunday Days, All Official Holidays) + copyright
      "© 2026 Torquely. All rights reserved." + Component Dock credit.
- **Design tokens (from the React twin's `src/index.css`, measured from the
  reference stylesheet):** brand **orange #f79f24** / brand-dark **#d97f0d**
  (primary CTAs, accents, active nav); accent **blue #064acb** (intro
  strip, service icons); ink **#212529** (headings); mist **#6c757d**
  (muted body); paper **#f8f9fa** (light sections); coal **#212529** (top
  bar / footer); `primary-50…900` scale centred on `#f79f24`; font
  **Poppins** (400–800, Google Fonts, `display=swap`) as both
  `--font-sans` and `--font-display`.
- **Recreation decisions (carried from the twin):** photos → seeded picsum
  placeholders (`picsum.photos/seed/torquely-<n>/<w>/<h>`, 15 seeds
  `torquely-1` … `torquely-15`); icons → lucide-react (MapPin, Phone, Menu,
  X, Wrench, Droplet, Disc, BatteryCharging, Cog, Truck, Quote, Send,
  ChevronRight, Clock, Mail); brand icons → inline SVG (`BrandIcon` with
  facebook, x, instagram, dribbble); Poppins via Google Fonts; carousels
  rebuilt with a dependency-free index + dots pattern; repo-standard
  dark-mode toggle in the navbar.

Torquely lives in `apps/torquely` and uses shared components from
`packages/ui` (Button, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar with a dark top strip (address,
phone, social icons), the site name "Torquely", anchor links to the page's
sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Torquely page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Torquely" and links to
  Home, About, Services, Projects, Blog, and Contact
- **AND** the navbar SHALL show the address "721 New York NY 10016", the
  phone "(+01) 123 456 7890", and social icon links (Facebook, Twitter,
  Instagram, Dribbble)
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode ("Dark mode" ↔ "Light
  mode")

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small viewport
- **WHEN** the user opens the hamburger menu
- **THEN** a full-screen mobile menu SHALL appear with the same 6 links
- **AND** activating the close button or any link SHALL close it

### Requirement: Hero section

The system SHALL render a full-width hero carousel with two slides, each
with a kicker, a level-1 headline, and a booking button, plus dot
indicators.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Make your car last longer"
- **AND** it SHALL show a "Book an appointment" button

#### Scenario: Hero slide navigation

- **GIVEN** the hero is rendered
- **WHEN** the user activates the second dot
- **THEN** the level-1 heading SHALL change to "It's time to come to repair
  your car"

### Requirement: Intro strip

The system SHALL render a blue intro strip with a wrench icon, a readiness
headline, and a booking call-to-action.

#### Scenario: Intro content

- **GIVEN** the page is rendered
- **WHEN** the intro strip is displayed
- **THEN** it SHALL show "Are you ready?" and "Let's repair it now!"
- **AND** it SHALL show a "Book an Appointment" link pointing to
  `#appointment`

### Requirement: Services section

The system SHALL render a services section with six service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Our car services"
- **AND** it SHALL show cards for Oil change, Tire Change, Batteries,
  Engine Repair, Tow Truck, and Car Maintenance, each with a "Read more"
  link

### Requirement: About section

The system SHALL render an about section with a headline, a paragraph, an
image, and three value columns (Mission, Vision, Value).

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "We help more than 45 years serving
  customer car"
- **AND** it SHALL show columns for Our Mission, Our Vision, and Our Value
- **AND** it SHALL show an image with alt text "Torquely mechanic
  repairing an engine"

### Requirement: Statistics section

The system SHALL render a statistics section with four counters.

#### Scenario: Statistics content

- **GIVEN** the page is rendered
- **WHEN** the statistics section is displayed
- **THEN** it SHALL show counters for "Years of Experienced" (45),
  "Project completed" (8500), "Happy Customers" (2342), and "Award
  Winning" (30)

### Requirement: Appointment section

The system SHALL render an appointment booking section with a form that
shows a confirmation after a valid submit.

#### Scenario: Appointment content

- **GIVEN** the page is rendered
- **WHEN** the appointment section is displayed
- **THEN** it SHALL contain a heading "Free Consultation"
- **AND** it SHALL show a service select and fields for name, vehicle
  number, date, time, and message

#### Scenario: Appointment confirmation

- **GIVEN** the appointment form is displayed
- **WHEN** the user submits without name, vehicle number, or date
- **THEN** no confirmation SHALL be shown
- **WHEN** the user fills the required fields and submits
- **THEN** a confirmation message naming the date and the name SHALL be
  shown and the form SHALL be replaced

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with three slides and dot
indicators.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Happy Clients & Feedbacks"
- **AND** it SHALL show a quote from "Roger Scott" / "Marketing Manager"

#### Scenario: Testimonial slide navigation

- **GIVEN** the testimonials carousel is rendered
- **WHEN** the user activates the third dot
- **THEN** the third testimonial SHALL be displayed (the "regelialia"
  quote)

### Requirement: Blog section

The system SHALL render a blog section with three post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Latest news from our blog"
- **AND** it SHALL show three posts titled "Best wheel alignment & air
  conditioning" with the meta "Posted by John doe · 24 February 2020"

### Requirement: Pricing section

The system SHALL render a pricing section with four plans.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Pricing"
- **AND** it SHALL show plans for First PMS ($78.98), Engine Diagnostics
  ($83.75), Tow Truck ($85.00), and Car Wash ($30.50), each with a "Get
  Started" button

### Requirement: Projects section

The system SHALL render a projects section with four image cards.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain a heading "Done Projects"
- **AND** it SHALL show cards for "Engine Testing Complated", "Change Oil
  Completed", "Engine Diagnostics", and "Tire Change"

### Requirement: Footer

The system SHALL render a footer with contact information, business hours,
and a copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page is rendered
- **THEN** it SHALL show the brand blurb, social icon links, the Services
  link column, contact information (address, phone, email), and business
  hours (opening days + vacations)
- **AND** it SHALL show the copyright line "© 2026 Torquely. All rights
  reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Torquely app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the sections SHALL appear in the reference order (hero → intro
  strip → services → about → stats → appointment → testimonials → blog →
  pricing → projects)
- **AND** the document title SHALL be "Torquely — Car Repair Template"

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
`apps/torquely/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/torquely/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

Documented deltas of this App-Router port vs the React twin
(`/root/free-react-templates/apps/torquely`):

1. `document.title = 'Torquely — Car Repair Template'` effect → the
   `metadata` export in `src/app/layout.tsx` (static export has no runtime
   title effect); asserted in `layout.test.tsx`.
2. The twin keeps the dark preference in component state only — no
   `window.localStorage` read, so no prerender guard and no pre-hydration
   bootstrap script is needed; the Navbar `useEffect` toggles/removes the
   `.dark` class on `<html>` exactly as ported (cleanup on unmount kept).
3. `App.tsx` / `main.tsx` / `index.html` → `src/app/page.tsx` +
   `src/app/layout.tsx` (the twin has NO skip link and no `main#main` id —
   neither is added); the Google Fonts `<link>`s (Poppins 400–800, one css2
   URL) move to the layout `<head>`; the meta description from `index.html`
   moves to `metadata.description`.
4. `src/index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`) and the same `@theme`
   tokens (brand `#f79f24` / brand-dark `#d97f0d`, accent `#064acb`, ink,
   mist, paper, coal, `primary-50…900`, `--font-sans` = `--font-display` =
   Poppins) + `@custom-variant dark`.
5. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (Button, cn — same API).
6. `'use client'` on exactly 4 components (Navbar, Hero, Appointment,
   Testimonials — the only files with hooks/state/carousels); IntroStrip,
   Services, About, Stats, Blog, Pricing, Projects and Footer stay server
   components.
7. No `next/navigation` / `next/link` — all navigation is plain anchors
   (`#home`, `#about`, …, matching the twin).
8. `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted via
   `metadata` instead of `document.title`); component tests ported 1:1;
   `src/test/setup.ts` = jest-dom only (nothing persists).

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-torquely`
- [x] Tests ported 1:1 from the TDD'd React twin: one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [x] `bash scripts/verify-app.sh torquely` passes (typecheck + lint +
      100% coverage tests + static-export build)
- [x] Fidelity: section order 1:1 with the twin (navbar → hero → intro
      strip → services → about → stats → appointment → testimonials →
      blog → pricing → projects → footer); brand tokens from this spec
      (orange `#f79f24` primary, blue `#064acb` accent, ink `#212529`,
      mist `#6c757d`, paper `#f8f9fa`, coal `#212529`, Poppins display +
      body) in `@theme`
- [x] Light-first class-based dark mode: `.dark` off by default, toggled on
      `<html>` by the navbar toggle with unmount cleanup (no persistence —
      matching the twin)
- [x] Appointment form blocks empty submits and confirms with name + date;
      hero + testimonial carousels use the dependency-free dots pattern;
      icons from lucide-react + one inline-SVG `BrandIcon`; no new
      dependencies; 15 unique picsum seeds (`torquely-1` … `torquely-15`)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and
      the commit
