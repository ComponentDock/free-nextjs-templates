# Template: Motorly (Auto Garage / Car Service Landing)

## Purpose

Motorly is a single-page auto garage / car service landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Automotive" website template design
(source: https://colorlib.com/wp/template/automotive/, slug `automotive`;
categories: Automotive — and a second, separate "Automotive" row in the
Business category, which the React pipeline ships as the distinct app
`veloce`), built under a DIFFERENT name
(Motorly — "motor" + the repo's friendly "-ly" suffix) per the monorepo
naming mandate (never reuse the ColorLib source name), with the monorepo
stack: Next.js App Router + static export (`output: 'export'`) + React 19 +
Tailwind CSS 4 + TypeScript strict.

This spec is the Next.js port of the finished React twin
(implementation at `/root/free-react-templates/apps/motorly`): same design,
same copy, same sections — the App-Router deltas are documented in the
"Next.js port deltas" section below.

## Design reference (replication findings)

- **Original:** ColorLib "Automotive" — auto garage / car service website
  template (source: https://colorlib.com/wp/template/automotive/).
- **Design (from the React twin, which analyzed the live preview DOM +
  `css/style.css` and the TEMPLATES.md screenshot):** dark top bar (phone +
  hours + "Find us on map") over a white sticky nav; photo hero with a white
  60px display headline and an indigo CTA; centered section titles; flat
  icon-bubble service cards on light gray; product cards with seeded photos
  and an indigo price; an image-backed stats band; news cards with an
  indigo meta line; a black footer with a booking form, contact column and
  link columns. Class-based full dark mode (`.dark` on `<html>`, toggled in
  the navbar).
- **Section order (1:1 from the React twin):**
  1. **Navbar** (`header`, sticky top-0): black **top bar** — phone
     `(+123) 4567-7890-123`, hours "Mon-Sat: 10:00 - 16:00 / Sunday Close",
     indigo **"Find us on map"** → `#contact`; white nav bar — **"Motorly."**
     wordmark (indigo dot), 6 anchors **Home (`#home`), Services
     (`#services`), Shop (`#shop`), About (`#about`), News (`#news`),
     Contact (`#contact`)**, an outlined pill **dark-mode toggle** (label
     "Dark mode" / "Light mode"), a hamburger opening a full-screen
     `#mobile-menu` (logo, close button, the same 6 links, each closing the
     menu on click).
  2. **Hero** (`#home`, seeded photo `motorly-1` as a CSS background):
     H1 **"Welcome To Motorly Garage"**, blurb ("It is a long established
     fact…"), indigo **"Our Services"** button.
  3. **Services** (`#services`, white): heading **"What We Do?"** + blurb;
     4 cards (Engine Overhaul, Power Steering, Oil change, Upgrades Car)
     with icon bubbles (Wrench, Settings, Droplet, Gauge).
  4. **ChooseUs** (`#about`, paper gray): 2-col — seeded photo
     `motorly-2` ("Motorly garage workshop") + heading **"We Have 20 Years
     Of Experience In Auto Car"**, blurb, indigo **"About Us"** button.
  5. **Products** (`#shop`, white): heading **"Our Products"** + blurb; 4
     cards (High Flow Fuel `motorly-3`, Revolution Wheels `motorly-4`, Tone
     Interior Kit `motorly-5`, Matte Gunmetal `motorly-6`), **$800.00** and
     a **"+Add To Cart"** button with a ShoppingCart icon.
  6. **Stats** (`#stats`, seeded photo band `motorly-7`): heading **"About
     Our Statistics"** + blurb; 4 counters **560+** (All Project, Project
     Completed, Customers Action, Awards Winner).
  7. **News** (`#news`, white): heading **"Latest News"** + blurb; 3 cards
     ("Benjamin Franlin Method", meta "By Brian Gardner on April 1, 2017",
     seeded `motorly-8/9/10`) each with a **"Continue Reading"** link +
     ChevronRight.
  8. **Footer** (`footer#contact`, black `bg-coal`): **Booking Repair**
     appointment form (Your name / Phone number / Preferred date →
     "Book Appointment" with a CalendarCheck icon; empty submit is blocked,
     valid submit shows "Booking confirmed — see you on {date}, {name}!");
     **Contact Us Now!** with phone `123-4567-7890`, Location ("Find us on
     map" + hours), Contact Us blurb, 4 inline-SVG social circles
     (Facebook, X, Instagram, LinkedIn via `BrandIcon`); **Quick Link** /
     **News** link columns + **My Office** (address/fax/mobile); bottom bar
     "© 2026 Motorly. All rights reserved." + **Component Dock** credit →
     `https://www.componentdock.com/`.
- **Design tokens (from the React twin's `@theme`):** brand indigo
  `--color-brand: #5f67ff` (buttons/accents) + `--color-brand-dark:
#454dd6` (hover); ink `#353535` (headings), mist `#727171` (body),
  paper `#f7f7f7` (light section bg), coal `#000000` (top bar + footer);
  a `primary-50…900` scale so shared ui `Button primary` resolves to the
  brand indigo (500 `#5f67ff`, 600 `#454dd6`); **Public Sans** as both
  `--font-sans` and `--font-display` via one Google Fonts link (400–800);
  `@custom-variant dark` (class-based `.dark` on `<html>`).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/motorly-<n>/<w>/<h>` — 10 unique seeds,
  `motorly-1` … `motorly-10`); icons → lucide-react (Menu, X, Wrench,
  Settings, Droplet, Gauge, ShoppingCart, Phone, MapPin, Clock,
  CalendarCheck, ChevronRight) + one inline-SVG `BrandIcon` set; Public
  Sans via Google Fonts; repo-standard Navbar (dark toggle) + Footer
  chrome; no new dependencies beyond the React twin's.

Motorly lives in `apps/motorly` and uses shared components from
`packages/ui` (Button, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with a dark information
strip, the site name "Motorly", anchor links to the page's sections, a
dark-mode toggle button, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Motorly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the phone `(+123) 4567-7890-123`, the hours
  "Mon-Sat: 10:00 - 16:00 / Sunday Close", and a "Find us on map" link →
  `#contact` in the dark top bar
- **AND** the nav bar SHALL show the site name "Motorly." and links labeled
  Home, Services, Shop, About, News, and Contact
- **AND** the nav SHALL be sticky (`sticky top-0 z-50`)

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered (light by default)
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle label SHALL reflect the current mode ("Dark mode" when
  light, "Light mode" when dark)
- **AND** unmounting SHALL clean up the `.dark` class

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered on a narrow viewport
- **WHEN** the user presses the hamburger button ("Open menu")
- **THEN** the `#mobile-menu` panel SHALL open with the 6 section links
- **AND** pressing the close button or any section link SHALL close it
  again

### Requirement: Hero section

The system SHALL render a full-width photo hero with a headline, blurb, and
a services button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Welcome To Motorly Garage"
- **AND** it SHALL show the "long established fact" blurb
- **AND** it SHALL show an "Our Services" button

#### Scenario: Hero backdrop

- **GIVEN** the hero is displayed
- **WHEN** its background is inspected
- **THEN** it SHALL use the seeded placeholder photo `motorly-1`
  (`picsum.photos/seed/motorly-1/1600/900`)

### Requirement: Services section

The system SHALL render a services section with four icon cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "What We Do?" and the section blurb
- **AND** it SHALL show cards for Engine Overhaul, Power Steering, Oil
  change, and Upgrades Car, each with an icon bubble (Wrench, Settings,
  Droplet, Gauge)

### Requirement: Experience section

The system SHALL render an experience section with an about button and a
placeholder image.

#### Scenario: Experience content

- **GIVEN** the page is rendered
- **WHEN** the experience section (`#about`) is displayed
- **THEN** it SHALL contain a heading "We Have 20 Years Of Experience In
  Auto Car" and the two-paragraph blurb
- **AND** it SHALL show an "About Us" button
- **AND** it SHALL show the seeded image `motorly-2` with the alt text
  "Motorly garage workshop"

### Requirement: Products section

The system SHALL render a products section with four product cards.

#### Scenario: Products content

- **GIVEN** the page is rendered
- **WHEN** the products section (`#shop`) is displayed
- **THEN** it SHALL contain a heading "Our Products"
- **AND** it SHALL show four cards — High Flow Fuel, Revolution Wheels,
  Tone Interior Kit, Matte Gunmetal — each with a seeded photo
  (`motorly-3` … `motorly-6`), the price **$800.00**, and a "+Add To Cart"
  button

### Requirement: Statistics section

The system SHALL render a statistics band with four counters over a seeded
photo background.

#### Scenario: Statistics content

- **GIVEN** the page is rendered
- **WHEN** the statistics section (`#stats`) is displayed
- **THEN** it SHALL contain a heading "About Our Statistics" and the
  section blurb
- **AND** it SHALL show four counters, each "560" with an indigo "+" and
  the labels All Project, Project Completed, Customers Action, Awards
  Winner
- **AND** its background SHALL use the seeded placeholder photo `motorly-7`

### Requirement: News section

The system SHALL render a latest news section with three blog post cards.

#### Scenario: News content

- **GIVEN** the page is rendered
- **WHEN** the news section (`#news`) is displayed
- **THEN** it SHALL contain a heading "Latest News"
- **AND** it SHALL show three cards titled "Benjamin Franlin Method" with
  the meta line "By Brian Gardner on April 1, 2017", a seeded photo
  (`motorly-8` … `motorly-10`), and a "Continue Reading" link each

### Requirement: Appointment section

The system SHALL render an appointment booking form in the footer with a
confirmation state.

#### Scenario: Appointment content

- **GIVEN** the page is rendered
- **WHEN** the footer (`#contact`) is displayed
- **THEN** it SHALL show a "Booking Repair" heading and a form with Your
  name, Phone number, and Preferred date fields plus a "Book Appointment"
  button
- **AND** it SHALL show the contact number "123-4567-7890", the Location
  block ("Find us on map" + hours), and the Contact Us blurb

#### Scenario: Form validation and confirmation

- **GIVEN** the appointment form is displayed
- **WHEN** the user submits with any field empty
- **THEN** no confirmation SHALL appear
- **AND** when all three fields are filled and submitted, the form SHALL be
  replaced by "Booking confirmed — see you on {date}, {name}!"

### Requirement: Footer

The system SHALL render a footer with link columns, an office block, social
links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the Quick Link, News, and My Office columns
- **AND** it SHALL show 4 social links (Facebook, X, LinkedIn, Instagram)
  rendered with the inline-SVG `BrandIcon`
- **AND** it SHALL show the copyright line "© 2026 Motorly. All rights
  reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Motorly app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the
  sections Hero → Services → ChooseUs → Products → Stats → News in the main
  landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Motorly — Garage Template" (via the
  `metadata` export)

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
`apps/motorly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/motorly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

Documented deltas of this App-Router port vs the React twin
(`/root/free-react-templates/apps/motorly`):

1. `document.title = 'Motorly — Garage Template'` effect → the `metadata`
   export in `src/app/layout.tsx` (static export has no runtime title
   effect); asserted in `layout.test.tsx`.
2. The twin's Navbar keeps the dark preference in component state only — no
   `window.localStorage` read, so no prerender guard and no pre-hydration
   bootstrap script is needed; the twin's `useEffect` toggles/removes the
   `.dark` class on `<html>` exactly as ported (cleanup on unmount kept).
3. `App.tsx` / `main.tsx` / `index.html` → `src/app/page.tsx` +
   `src/app/layout.tsx` (the twin has NO skip link and no `main#main` id —
   neither is added, matching the treadly precedent); the Google Fonts
   `<link>`s (Public Sans 400–800, one css2 URL) move to the layout
   `<head>`; the meta description from `index.html` moves to
   `metadata.description`.
4. `src/index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`) and the same `@theme`
   tokens (brand `#5f67ff` / brand-dark `#454dd6`, ink, mist, paper, coal,
   `primary-50…900`, `--font-sans` = `--font-display` = Public Sans) +
   `@custom-variant dark`.
5. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (Button, cn — same API).
6. `'use client'` on exactly 2 components (Navbar, Footer — the only files
   with hooks/state); Hero, Services, ChooseUs, Products, Stats and News
   stay server components.
7. No `next/navigation` / `next/link` — all navigation is plain anchors
   (`#home`, `#services`, …, matching the twin).
8. `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
   via `metadata` instead of `document.title`); `src/test/setup.ts` =
   jest-dom (the twin's setup is jest-dom only — no Storage polyfill needed
   because nothing persists).

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-motorly`
- [x] Tests ported 1:1 from the TDD'd React twin: one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [x] `bash scripts/verify-app.sh motorly` passes (typecheck + lint +
      100% coverage tests + static-export build)
- [x] Fidelity: section order 1:1 with the twin (navbar → hero → services →
      choose-us → products → stats → news → footer); brand tokens from this
      spec (indigo `#5f67ff` primary, ink `#353535`, mist `#727171`, paper
      `#f7f7f7`, coal `#000000`, Public Sans display + body) in `@theme`
- [x] Light-first class-based dark mode: `.dark` off by default, toggled on
      `<html>` by the navbar toggle with unmount cleanup (no persistence —
      matching the twin)
- [x] Appointment form blocks empty submits and confirms with name + date;
      icons from lucide-react + one inline-SVG `BrandIcon`; no new
      dependencies; 10 unique picsum seeds (`motorly-1` … `motorly-10`)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and
      the commit
