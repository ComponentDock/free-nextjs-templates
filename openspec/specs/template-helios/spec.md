# Template: Helios (Solar Energy Company)

## Purpose

Helios is a single-page solar energy company landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "Solarshift" website template design
(source: https://colorlib.com/wp/template/solarshift/, slug `solarshift`),
built under a DIFFERENT name (Helios — the Greek sun god) per the
monorepo naming mandate, with the monorepo stack: Next.js App Router +
static export (`output: 'export'`) + React 19 + Tailwind CSS 4 +
TypeScript strict.

This spec is the Next.js port of the finished React twin
(`free-react-templates/openspec/specs/template-helios/spec.md`,
implementation at `/root/free-react-templates/apps/helios`): same design,
same copy, same sections — the App-Router deltas are documented in the
"Next.js port deltas" section below.

## Design reference (replication findings)

- **Original:** ColorLib "Solarshift" — solar energy website template
  (category "Astro Website Templates"; built with Astro and Tailwind
  CSS, featuring a savings calculator, product showcases, ROI charts and
  financing comparisons). The TEMPLATES.md screenshot
  (`solarshift-template.jpg`) shows the design visually: light,
  green-accented, flat minimal.
- **Visual design:** clean light theme with a green brand accent
  (`#16A34A` primary), amber badges, gray neutrals, rounded-2xl cards,
  blurred tinted blobs in the hero. Sections sit on alternating white /
  gray-50 bands, with two solid-green bands (Impact, CTA) and a dark
  gray-900 footer. The demo supports **dark mode** (a navbar toggle
  flips `dark:` variants, persisted to `localStorage`).
- **Section order (1:1):**
  1. **Navbar** (sticky, translucent white): sun-tile brand "Helios" →
     `#home`; desktop links About, Products, Services (dropdown:
     Residential Solar, Commercial Solar, Battery Storage), Pricing,
     Blog, Contact; dark-mode toggle; "Get Free Quote" CTA → `#contact`;
     mobile hamburger → `#mobile-menu` (closes on Escape, link or CTA).
  2. **Hero** (`#home`, green-tinted gradient + two blurred blobs):
     pill badge "Go Solar Today" (leaf icon), H1 "Power Your Home With
     **Clean Energy**" (accent word in `text-primary-600`), subtext,
     "Get Free Quote" CTA + phone link "Call (555) 123-4567", social
     proof "Join 10,000+ homeowners who switched to solar"; right column
     = **savings calculator card** (state dropdown, monthly-bill range
     slider $50–$500, four estimate tiles Annual Savings / CO2 Offset /
     Payback Period / Total Cost, "Get Free Assessment" button).
  3. **Stats bar** (bordered gray band): 10K+ Installations, $50M+
     Saved for Customers, 98% Customer Satisfaction, 50 States Served.
  4. **Services** (`#services`): 6 cards — Residential Solar,
     Commercial Solar, Battery Storage, Solar Maintenance, Energy Audit,
     Roof Assessment (icon tile + title + blurb).
  5. **Products** (`#products`): 3 cards — SunPower Maxeon 6, LG NeON
     H+, Canadian Solar HiKu7 (picsum image + blurb + 3 spec cells).
  6. **Impact** (solid `bg-primary-600` band): 4 IntersectionObserver /
     rAF count-up counters — Tons CO2 Offset, Trees Equivalent, kWh
     Generated, Homes Powered (final values shown instantly when
     `IntersectionObserver` is unavailable).
  7. **Financing** (`#pricing`): 3 plans — Cash Purchase (badge "Best
     Value"), Solar Lease ("Most Popular"), Power Purchase Agreement
     ("Zero Risk"), each with blurb, 4 bullets and a "Learn More" link.
  8. **Process**: 4 numbered steps — Free Consultation, Design &
     Permits, Professional Installation, Activation & Monitoring, with a
     connecting line on large screens.
  9. **Testimonials** (`#testimonials`): 6-figure carousel with prev /
     next wrapping arrows and dot indicators, 5-star rows.
  10. **CTA banner** (solid green): "Ready to Go Solar?" + "Get Free
      Quote" + phone link.
  11. **FAQ** (`#faq`): 5 single-open accordions (first open) with
      `aria-expanded` / `aria-controls`.
  12. **Quote form** (`#contact`): Name / Email / Service select /
      Message with validation → `role="status"` thank-you panel, plus an
      Office Hours aside (address, phone, email, response time).
  13. **Footer** (dark gray-900): brand + blurb + 4 inline-SVG socials,
      Solutions / Resources / Company link columns, Contact Us block,
      "© 2026 Helios. All rights reserved." + Privacy Policy / Terms of
      Service, Component Dock credit.
- **Design tokens:** primary green scale `#f0fdf4` … `#052e16` (600
  `#16a34a`), accent amber `#fef3c7` / `#fbbf24` / `#f59e0b` / `#d97706`
  / `#b45309`, gray neutrals, `--font-sans: 'Manrope'` (300–800).
- **Images:** picsum.photos seeded placeholders only (`helios-p-sunpower`,
  `helios-p-lg`, `helios-p-canadian` — 3 unique seeds); icons from
  lucide-react; the brand mark is a lucide `SunMedium` tile; socials are
  inline SVG.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Helios",
anchor links to the page's sections, a "Get Free Quote" CTA, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Helios page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Helios" and links to
  About, Products, Services, Pricing, Blog, and Contact
- **AND** the navbar SHALL show a "Get Free Quote" button and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Dark mode persistence

- **GIVEN** the user has toggled dark mode
- **WHEN** the page is reloaded
- **THEN** the stored preference SHALL be restored from
  `window.localStorage['helios-dark']`
- **AND** the dark class SHALL be removed from the document root when the
  navbar unmounts

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the mobile navigation menu SHALL expand and the button SHALL
  reflect the expanded state via `aria-expanded`
- **AND** pressing Escape, a nav link or the CTA SHALL close the menu

#### Scenario: Services dropdown

- **GIVEN** the desktop navbar is displayed
- **WHEN** the user presses the "Services" button
- **THEN** a dropdown SHALL open with Residential Solar, Commercial
  Solar and Battery Storage links
- **AND** activating a dropdown link SHALL close the dropdown

### Requirement: Hero section

The system SHALL render a light hero with a badge, a headline, CTAs, a
social-proof line, and a savings calculator card.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a pill badge "Go Solar Today" and a level-1
  heading "Power Your Home With Clean Energy"
- **AND** it SHALL show buttons "Get Free Quote" and a phone link
- **AND** it SHALL show the line "Join 10,000+ homeowners who switched to
  solar"

#### Scenario: Savings calculator

- **GIVEN** the hero is displayed
- **WHEN** the user changes the monthly-bill slider or the state dropdown
- **THEN** the four estimate values (Annual Savings, CO2 Offset, Payback
  Period, Total Cost) SHALL update accordingly
- **AND** the card SHALL show a "Get Free Assessment" button

### Requirement: Stats bar

The system SHALL render a stats bar with four key metrics.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats bar is displayed
- **THEN** it SHALL show the metrics 10K+ Installations, $50M+ Saved for
  Customers, 98% Customer Satisfaction, and 50 States Served

### Requirement: Services section

The system SHALL render a services section with six service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Complete Solar Solutions"
- **AND** it SHALL show cards for Residential Solar, Commercial Solar,
  Battery Storage, Solar Maintenance, Energy Audit, and Roof Assessment
- **AND** each card SHALL show an icon tile, a title, and a blurb

### Requirement: Products section

The system SHALL render a products section with three product cards.

#### Scenario: Products content

- **GIVEN** the page is rendered
- **WHEN** the products section is displayed
- **THEN** it SHALL contain a heading "Premium Solar Equipment"
- **AND** it SHALL show cards for SunPower Maxeon 6, LG NeON H+, and
  Canadian Solar HiKu7
- **AND** each card SHALL show an image, a title, a blurb, and three
  mini-spec cells

### Requirement: Impact section

The system SHALL render an impact section on a green band with four
animated counters.

#### Scenario: Impact content

- **GIVEN** the page is rendered
- **WHEN** the impact section is displayed
- **THEN** it SHALL contain a heading "Our Environmental Impact"
- **AND** it SHALL show counters for Tons CO2 Offset, Trees Equivalent,
  kWh Generated, and Homes Powered

#### Scenario: Counter animation

- **GIVEN** the impact section is displayed
- **WHEN** a counter scrolls into view
- **THEN** it SHALL count up from 0 to its final value over ~1200 ms and
  disconnect its observer
- **AND** when `IntersectionObserver` is unavailable (jsdom) it SHALL
  show the final value immediately

### Requirement: Financing section

The system SHALL render a financing section with three pricing cards.

#### Scenario: Financing content

- **GIVEN** the page is rendered
- **WHEN** the financing section is displayed
- **THEN** it SHALL contain a heading "Flexible Payment Options"
- **AND** it SHALL show Cash Purchase (badge "Best Value"), Solar Lease
  (badge "Most Popular"), and Power Purchase Agreement (badge "Zero
  Risk") cards
- **AND** each card SHALL show a blurb, four feature bullets, and a
  "Learn More" link

### Requirement: Process section

The system SHALL render a four-step process section.

#### Scenario: Process content

- **GIVEN** the page is rendered
- **WHEN** the process section is displayed
- **THEN** it SHALL contain a heading "How It Works"
- **AND** it SHALL show the steps Free Consultation, Design & Permits,
  Professional Installation, and Activation & Monitoring in order, each
  with a numbered circle and a description

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with at least three quote
cards.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Customers Say"
- **AND** it SHALL show at least three testimonials, each with a 5-star
  rating, a quote, a name, and a role

#### Scenario: Carousel navigation

- **GIVEN** the testimonials section is displayed
- **WHEN** the user presses the next/previous control or a dot indicator
- **THEN** the visible testimonial SHALL change accordingly

### Requirement: Call to action

The system SHALL render a closing CTA banner on a green band.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA banner is displayed
- **THEN** it SHALL contain a heading "Ready to Go Solar?"
- **AND** it SHALL show a "Get Free Quote" button and a phone link

### Requirement: FAQ section

The system SHALL render an FAQ section with at least four accordion items.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show accordion items for cost, installation time,
  cloudy-day performance, power outages, and maintenance

#### Scenario: Accordion behavior

- **GIVEN** the FAQ section is displayed
- **WHEN** the user presses an accordion header
- **THEN** the corresponding answer SHALL expand and the item SHALL be
  marked expanded

### Requirement: Quote form

The system SHALL render a contact form with name, email, service, and
message fields, plus a submit button.

#### Scenario: Form content

- **GIVEN** the page is rendered
- **WHEN** the quote form is displayed
- **THEN** it SHALL show labeled inputs for Name, Email, a Service select,
  and Message
- **AND** it SHALL show a "Submit Request" button

#### Scenario: Validation and success

- **GIVEN** the quote form is displayed
- **WHEN** the user submits with an empty name, an invalid email, or an
  empty message
- **THEN** the form SHALL show a `role="alert"` error for each invalid
  field and SHALL NOT submit
- **AND** when all fields are valid the form SHALL be replaced by a
  `role="status"` thank-you message naming the requester

### Requirement: Footer

The system SHALL render a dark footer with link columns, contact info, and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns Solutions, Resources, Company, and
  Contact Us
- **AND** it SHALL show the address "890 Solar Way, Austin, TX 78701",
  a phone number, and an email address
- **AND** it SHALL show a copyright line with Privacy Policy and Terms of
  Service links

### Requirement: Page extras (repo standard)

The system SHALL provide a skip-to-content link and a back-to-top button,
and SHALL compose all sections in a single page with proper landmarks and
a document title.

#### Scenario: Skip to content

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** a "Skip to main content" link SHALL be the first focusable
  element

#### Scenario: Back to top

- **GIVEN** the page is scrolled down past 400px
- **WHEN** the user presses the back-to-top button
- **THEN** the page SHALL scroll to the top smoothly

#### Scenario: Full page render

- **GIVEN** the Helios app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Helios — Solar Energy Template"
  via the `metadata` export of `src/app/layout.tsx`
- **AND** sections SHALL render in the exact order: Navbar → Hero →
  Stats bar → Services → Products → Impact → Financing → Process →
  Testimonials → CTA → FAQ → Quote form → Footer (then BackToTop)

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
`apps/helios/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata, static export
and filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/helios/` (source, configs and `out/`) is
  inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

The React twin at `/root/free-react-templates/apps/helios` is the primary
reference; the following conversions are the only permitted deviations:

1. `document.title` effect in `App.tsx` → the `metadata` export in
   `src/app/layout.tsx` (static export has no runtime document-title
   effect; the title is asserted via `metadata` in `layout.test.tsx`).
2. The twin's unguarded `window.localStorage` `useState` initializer
   (Navbar `helios-dark`) → guarded with
   `typeof window !== 'undefined' && …` — the static-export prerender
   runs in Node where `window` does not exist. Browser behaviour
   (restore the persisted preference) is unchanged.
3. `src/App.tsx` + `src/main.tsx` → `src/app/page.tsx` +
   `src/app/layout.tsx`; the skip link + `<main id="main">` move into
   `page.tsx`.
4. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (`../..` + `../../../../packages/ui/src`).
5. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui`.
6. `'use client'` on exactly the eight hook/state components: Navbar,
   Reveal, SavingsCalculator, Impact (the `Counter`), Testimonials, Faq,
   QuoteForm, BackToTop. Hero, StatsBar, Services, Products, Financing,
   Process, CtaBanner and Footer stay server components (they import the
   client `Reveal`, which is a legal server→client boundary).
7. No `next/navigation` / `next/link` needed — every link is a plain
   anchor (`#home`, `#services`, `tel:`/`mailto:` links included).
8. `App.test.tsx` → `src/app/page.test.tsx` (landmarks, section ids,
   skip link, light default, Component Dock credit; the title moves to
   `layout.test.tsx`) + `src/app/layout.test.tsx` (children, `metadata`
   title/description, font link, `lang="en"`).
9. `src/test/setup.ts` is jest-dom plus the twin's in-memory Storage
   polyfill (jsdom 30 removed `localStorage`, which the dark-mode
   persistence tests exercise).
10. Test-only: `page.test.tsx` clears `localStorage` and the root `.dark`
    class per render for determinism (the Navbar effect writes
    `helios-dark` on mount), and `Reveal`'s delay is asserted on the
    inline `style.transitionDelay` (`'200ms'`) because jsdom's computed
    style normalizes `200ms` → `0.2s` (the ported `toHaveStyle` fails on
    a false mismatch).

## Verification checklist

- [x] `bash scripts/verify-app.sh helios` (typecheck + lint + vitest
      100% coverage + static-export build) passes
- [x] Sections render in the exact order: Navbar → Hero → Stats bar →
      Services → Products → Impact → Financing → Process → Testimonials →
      CTA → FAQ → Quote form → Footer (then BackToTop), with the
      reference anchor ids `home`, `services`, `products`, `pricing`,
      `testimonials`, `faq` and `contact` (the remaining sections are
      id-less)
- [x] Design tokens match the reference: green `#16a34a` primary scale,
      amber `#f59e0b` accent, gray neutrals, Manrope (300–800) via one
      Google Fonts link, rounded-2xl cards, green icon tiles
- [x] Savings calculator (slider + dropdown → four estimates), FAQ
      accordion, testimonial carousel, mobile menu (`aria-expanded`,
      Escape close), Services dropdown, dark-mode persistence — all
      client-side, no extra dependencies
- [x] Impact counters animate with IntersectionObserver + rAF and fall
      back to the final value without the observer
- [x] Images are picsum placeholders (`helios-p-sunpower`,
      `helios-p-lg`, `helios-p-canadian` — 3 unique seeds, never copied
      assets); icons from lucide-react; socials inline SVG
- [x] `apps/helios` package registered in `package-lock.json`
      (`grep -c "free-nextjs-templates/helios" package-lock.json`)
- [x] TEMPLATES.md Solarshift items (Astro, Tailwind Css) flipped to `[x]`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit message
