# Template: Gleam (Cleaning Services)

## Purpose

Gleam is a single-page professional cleaning services landing template in
the free-nextjs-templates monorepo. It is a Next.js App Router recreation
of the ColorLib free "Sparkleclean" website template design
(source: https://colorlib.com/wp/template/sparkleclean/, slug
`sparkleclean`), built under a DIFFERENT name (Gleam — the shine left
behind by a professional clean) per the monorepo naming mandate, with the
monorepo stack: Next.js App Router + static export (`output: 'export'`) +
React 19 + Tailwind CSS 4 + TypeScript strict.

This spec is the Next.js port of the finished React twin
(`free-react-templates/openspec/specs/template-gleam/spec.md`,
implementation at `/root/free-react-templates/apps/gleam`): same design,
same copy, same sections — the App-Router deltas are documented in the
"Next.js port deltas" section below.

## Design reference (replication findings)

- **Original:** ColorLib "Sparkleclean" — professional cleaning services
  website template (category "Astro Website Templates"). The demo's
  internal brand is "SparkleClean Pro"; the recreation brands itself
  **Gleam** instead, keeping the same section structure and copy kinds.
  The TEMPLATES.md screenshot (`sparkleclean-template.jpg`) matches the
  design: light theme, split hero with a teal "Instant Quote" calculator
  card, teal accents, trust icon row, big faint stat numbers.
- **Section order (1:1):**
  1. **Navbar** (sticky, white/95 blur, border-b): Gleam logo (sparkle
     icon + wordmark), links About (`#about` → hero area), Services
     (`#services`), Pricing (`#pricing`), Blog (`#testimonials`),
     Contact (`#contact`); "Get Free Quote" pill → `#quote`;
     dark-mode toggle; mobile hamburger (`aria-expanded`) →
     `#mobile-menu`.
  2. **Hero** (`#home`, split, light): H1 "Professional Cleaning,
     Guaranteed Spotless", blurb (insured, background-checked,
     eco-friendly cleaners in Austin), CTAs "Get Free Quote" → `#quote`
     - "Call (555) 867-5309" (`tel:` outline button), trust stats row
       (5000+ Homes Cleaned, 4.9★ Star Rating, 100% Satisfaction, 200+
       5-Star Reviews); right column = **QuoteCalculator** card
       (`#quote`).
  3. **QuoteCalculator** (`#quote`): "Instant Quote" / "Get your
     estimated price in seconds" — Property Type select (House /
     Apartment / Condo / Office), Home Size range slider (500–5000 sq ft,
     default 1500), Bedrooms stepper (default 3, 0–9), Frequency toggle
     (One-Time / Weekly / Bi-Weekly / Monthly), "Estimated Price"
     display ($315 for the defaults), "Book Now" button. Documented
     formula: `propertyFactor × (size × 0.18 + bedrooms × 15) ×
frequencyFactor`.
  4. **TrustRow** (bordered `gray-50` band): 4 circular-icon items —
     Fully Insured, Background Checked, Eco-Friendly, Satisfaction
     Guaranteed, each with icon + title + blurb (Reveal-wrapped).
  5. **StatsBand**: 4 count-up counters — 5000+ Homes Cleaned, 200+
     Five-Star Reviews, 8+ Years Experience, 100% Satisfaction Rate
     (IntersectionObserver + requestAnimationFrame, no-observer
     fallback).
  6. **Services** (`#services`, `gray-50`): "Cleaning Services for Every
     Need" + 6 cards (icon + title + blurb): Regular Cleaning, Deep
     Cleaning, Move-In/Out Cleaning, Commercial Cleaning,
     Post-Construction, Green Cleaning.
  7. **Pricing** (`#pricing`): "Choose Your Clean" + frequency toggle
     (One-Time / Weekly / Bi-Weekly / Monthly, "Showing {frequency}
     pricing") + 4 package cards: Basic Clean $99, Deep Clean $199
     ("Most Popular" badge), Move-In/Out $299, Commercial "Custom" —
     each with tagline, feature list and booking button ("Book Basic" /
     "Book Deep Clean" / "Book Move Clean" / "Get Quote").
  8. **BeforeAfter** (`gray-50`): "See the Difference" + 2 comparison
     cards with a draggable range slider (clip-path reveal, Before /
     After pills, "Drag to compare") — Kitchen Deep Clean, Bathroom
     Restoration (picsum `gleam-1..4`).
  9. **Testimonials** (`#testimonials`): "What Our Clients Say" + 6
     quote figures with initials avatars (Sarah Mitchell, David Chen,
     Jessica Rodriguez, Amanda Foster, Michael Torres, Linda Park).
  10. **CtaBand** (`bg-primary-900`): "Ready for a Spotless Space?" +
      20% first-time-discount copy + "Get Free Quote" → `#quote` +
      "Call Now" (`tel:`).
  11. **Faq** (`#faq`): "Frequently Asked Questions" + 5 single-open
      `h3 > button` accordions (`aria-expanded` / `aria-controls`, first
      open, ChevronDown rotates).
  12. **Contact** (`#contact`): "Get in Touch" — form (Full Name,
      Email Address, Phone Number, Service Needed select, Preferred
      Date, Message, "Request Cleaning" submit → `role="status"`
      confirmation) + info cards Visit Us / Call Us / Email Us / Office
      Hours + "Interactive map coming soon".
  13. **Footer** (`gray-950`): Gleam brand + blurb + contact list,
      Services / Resources / Company nav columns, "© 2026 Gleam. All
      rights reserved." + Privacy Policy / Terms of Service / Style
      Guide, Component Dock credit line.
  - Extras: skip-to-content link, mobile hamburger menu, dark-mode
    toggle (class-based `.dark` on `<html>`, persisted to
    `localStorage['gleam-dark']`), scroll-reveal animations (Reveal),
    cookie consent banner (bottom dialog, "Decline" / "Accept All",
    persisted to `localStorage['gleam-cookie-consent']`), back-to-top
    floating button (> 300px).
- **Design tokens:** teal `@theme` scale — primary 600 `#0d9488`
  (buttons/links), 500 `#14b8a6`, 400 `#2dd4bf`, 300 `#5eead4`, 200
  `#99f6e4`, 100 `#ccfbf1`, 50 `#f0fdfa`, 700 `#0f766e`, 800
  `#115e59`, 900 `#134e4a` (dark hero/CTA sections), 950 `#042f2e`;
  gray neutrals incl. `#030712` (footer), `#111827`, `#1f2937`,
  `#d1d5db`, `#f9fafb`; `--font-sans: 'Inter'` (300–800) via one
  Google Fonts link.
- **Images:** picsum.photos seeded placeholders only (`gleam-1` …
  `gleam-4`, 4 unique seeds — the only photography is the before/after
  pair); icons from lucide-react; the brand mark is a lucide `Sparkles`
  tile.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Gleam", anchor links, a "Get Free Quote" CTA, a dark-mode toggle, and a
mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Gleam page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Gleam" and links to
  About, Services, Pricing, Blog, and Contact
- **AND** the navbar SHALL show a "Get Free Quote" button linking to
  `#quote`
- **AND** the header SHALL be sticky

#### Scenario: Dark mode toggle and persistence

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element and the preference SHALL be persisted to
  `window.localStorage['gleam-dark']` (`'1'` = dark)
- **AND** the dark class SHALL be removed from the document root when
  the navbar unmounts

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the `#mobile-menu` panel SHALL open and the button SHALL
  reflect the expanded state via `aria-expanded`
- **AND** pressing Escape, a nav link or the "Get Free Quote" link
  SHALL close the menu
- **AND** pressing a non-Escape key SHALL leave the menu open

### Requirement: Hero section

The system SHALL render a split hero with a headline, blurb, two CTAs,
a trust stats row, and the quote calculator card.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero (`#home`) is inspected
- **THEN** it SHALL contain a level-1 heading "Professional Cleaning,
  Guaranteed Spotless"
- **AND** it SHALL show a blurb about insured, background-checked,
  eco-friendly cleaning professionals
- **AND** it SHALL show "Get Free Quote" → `#quote` and a "Call (555)
  867-5309" `tel:` button
- **AND** it SHALL show trust stats: "5000+ Homes Cleaned", "4.9★ Star
  Rating", "100% Satisfaction" and "200+ 5-Star Reviews"

### Requirement: Instant Quote calculator

The system SHALL render an interactive quote calculator that estimates a
price from property type, home size, bedrooms, and cleaning frequency.

#### Scenario: Calculator inputs

- **GIVEN** the `#quote` card is displayed
- **WHEN** the page loads
- **THEN** it SHALL show a Property Type selector (House, Apartment,
  Condo, Office), a Home Size range slider (500–5000 sq ft, default
  1500), a Bedrooms stepper (default 3) and a Frequency toggle
  (One-Time, Weekly, Bi-Weekly, Monthly)
- **AND** it SHALL show the estimated price ($315 by default) and a
  "Book Now" button

#### Scenario: Price updates

- **GIVEN** the `#quote` card is displayed
- **WHEN** the user changes property type, size, bedrooms, or frequency
- **THEN** the estimated price SHALL update to reflect the new inputs
  (e.g. Office → $378, 2000 sq ft → $405, Weekly → $236)

### Requirement: Trust row

The system SHALL render a four-item trust row with icon, title, and
blurb for each item.

#### Scenario: Trust items

- **GIVEN** the page is rendered
- **WHEN** the trust row is displayed
- **THEN** it SHALL show Fully Insured, Background Checked,
  Eco-Friendly, and Satisfaction Guaranteed
- **AND** each item SHALL show an icon, a title, and a short blurb

### Requirement: Stats band

The system SHALL render a stats band with four animated counters.

#### Scenario: Stats counters

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show counters for Homes Cleaned (5000+), Five-Star
  Reviews (200+), Years Experience (8+) and Satisfaction Rate (100%)
- **AND** the counters SHALL count up when scrolled into view
  (IntersectionObserver + rAF), falling back to the final value when
  IntersectionObserver is unavailable

### Requirement: Services section

The system SHALL render a services grid with six service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the `#services` section is displayed
- **THEN** it SHALL contain a heading "Cleaning Services for Every
  Need"
- **AND** it SHALL show cards for Regular Cleaning, Deep Cleaning,
  Move-In/Out Cleaning, Commercial Cleaning, Post-Construction, and
  Green Cleaning
- **AND** each card SHALL show an icon, a title, and a short blurb

### Requirement: Pricing section

The system SHALL render a pricing section with a frequency toggle and
four package cards.

#### Scenario: Package cards

- **GIVEN** the page is rendered
- **WHEN** the `#pricing` section is displayed
- **THEN** it SHALL contain a heading "Choose Your Clean"
- **AND** it SHALL show cards for Basic Clean ($99), Deep Clean ($199),
  Move-In/Out ($299) and Commercial (Custom)
- **AND** each card SHALL show a name, a tagline, a price, a feature
  list, and a booking button ("Book ..." or "Get Quote")
- **AND** the Deep Clean card SHALL carry a "Most Popular" badge

#### Scenario: Frequency toggle

- **GIVEN** the `#pricing` section is displayed
- **WHEN** the user selects a frequency (One-Time, Weekly, Bi-Weekly,
  Monthly)
- **THEN** the selected frequency SHALL be reflected in the toggle
  state (`aria-pressed`) and in the "Showing {frequency} pricing" line

### Requirement: Before/After section

The system SHALL render a "See the Difference" section with two
Before/After comparison cards driven by a draggable slider.

#### Scenario: Comparison cards

- **GIVEN** the page is rendered
- **WHEN** the See the Difference section is displayed
- **THEN** it SHALL contain a heading "See the Difference"
- **AND** it SHALL show the Kitchen Deep Clean and Bathroom Restoration
  comparison cards, each with Before and After labels
- **AND** moving the range slider SHALL change the before/after reveal
  position

### Requirement: Testimonials section

The system SHALL render a testimonials section with six quote cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the `#testimonials` section is displayed
- **THEN** it SHALL contain a heading "What Our Clients Say"
- **AND** it SHALL show six quote cards, each with an initials avatar,
  a quote, and a name + role (Sarah Mitchell, David Chen, Jessica
  Rodriguez, Amanda Foster, Michael Torres, Linda Park)

### Requirement: CTA band

The system SHALL render a CTA band promoting a first-time discount.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Ready for a Spotless Space?"
- **AND** it SHALL show the first-time discount offer (20% off the
  initial cleaning)
- **AND** it SHALL show "Get Free Quote" → `#quote` and a "Call Now"
  `tel:` button

### Requirement: FAQ section

The system SHALL render an FAQ accordion with five questions.

#### Scenario: FAQ accordion

- **GIVEN** the page is rendered
- **WHEN** the `#faq` section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show questions about cleaning duration, products,
  standard scope, insurance and rescheduling
- **AND** pressing a question SHALL expand/collapse its answer
  (`aria-expanded`, single-open, first open by default, answers exposed
  via `aria-controls` panels)

### Requirement: Contact section

The system SHALL render a contact section with a request form and
contact info cards.

#### Scenario: Contact form

- **GIVEN** the page is rendered
- **WHEN** the `#contact` section is displayed
- **THEN** it SHALL contain a heading "Get in Touch"
- **AND** it SHALL show a form with Full Name, Email Address, Phone
  Number, Service Needed, Preferred Date, and Message fields
- **AND** submitting it SHALL prevent the default and show a
  `role="status"` confirmation ("be in touch within 24 hours")

#### Scenario: Contact info

- **GIVEN** the contact section is displayed
- **WHEN** the page loads
- **THEN** it SHALL show Visit Us (456 Clean Street, Portland, OR
  97201), Call Us ((555) 867-5309), Email Us (hello@gleamclean.com)
  and Office Hours cards, plus the "Interactive map coming soon" note

### Requirement: Footer

The system SHALL render a dark footer with brand blurb, link columns,
contact info, copyright line, and a Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Gleam" brand and a blurb
- **AND** it SHALL show Services, Resources and Company nav columns and
  the contact list (address, phone, email)
- **AND** it SHALL show "© 2026 Gleam. All rights reserved." with
  Privacy Policy, Terms of Service and Style Guide links

#### Scenario: Footer attribution

- **GIVEN** the footer is displayed
- **WHEN** the credit line is inspected
- **THEN** it SHALL link "Component Dock" to
  `https://www.componentdock.com/`

### Requirement: Page chrome and accessibility

The system SHALL render standard page chrome: skip link, landmarks,
dark-mode toggle, cookie consent, and a back-to-top control.

#### Scenario: Document and landmarks

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL be in the `banner` landmark, the main
  content in the `main` landmark (with the skip link targeting
  `#main`), and the Footer in the `contentinfo` landmark
- **AND** the H2 headings inside `main` SHALL appear in the order:
  "Get your estimated price in seconds", "Cleaning Services for Every
  Need", "Choose Your Clean", "See the Difference", "What Our Clients
  Say", "Ready for a Spotless Space?", "Frequently Asked Questions",
  "Get in Touch"
- **AND** the section ids SHALL be `home`, `services`, `pricing`,
  `testimonials`, `faq`, `contact` (TrustRow, StatsBand, BeforeAfter
  and CtaBand are id-less)

#### Scenario: Cookie consent

- **GIVEN** the page is rendered
- **WHEN** the cookie consent banner is shown
- **THEN** it SHALL offer "Decline" and "Accept All" choices
- **AND** the choice SHALL persist to
  `window.localStorage['gleam-cookie-consent']` and the banner SHALL
  disappear after a choice is made

#### Scenario: Back to top

- **GIVEN** the page is scrolled past 300px
- **WHEN** the back-to-top button is pressed
- **THEN** the page SHALL scroll to the top smoothly

### Requirement: Document metadata

The system SHALL expose the page title and description through the App
Router `metadata` export and load the reference font.

#### Scenario: Document metadata

- **GIVEN** the App Router layout is inspected
- **WHEN** the static export is produced
- **THEN** `metadata.title` SHALL be "Gleam — Cleaning Services"
- **AND** the exported HTML SHALL load Inter (300–800) from Google
  Fonts with `display=swap`

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/gleam/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata, static export and filenames included. Provenance lives only in
this spec, `TEMPLATES.md` and the commit/PR text; where the source
paints its own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/gleam/` (source, configs and `out/`)
  is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

The React twin at `/root/free-react-templates/apps/gleam` is the
primary reference; the following conversions are the only permitted
deviations:

1. `document.title` effect in `App.tsx` → the `metadata` export in
   `src/app/layout.tsx` (static export has no runtime document-title
   effect; the title is asserted via `metadata` in `layout.test.tsx`).
2. The twin's unguarded `window.localStorage` `useState` initializers
   (Navbar `gleam-dark`, CookieConsent `gleam-cookie-consent`) →
   guarded with `typeof window !== 'undefined' && …` — the
   static-export prerender runs in Node where `window` does not exist.
   Browser behaviour (restore the persisted preference / choice) is
   unchanged.
3. `src/App.tsx` + `src/main.tsx` → `src/app/page.tsx` +
   `src/app/layout.tsx`; the twin HAS a skip link and `main#main` —
   both are kept, on the page root `div` / `main` exactly as the twin
   composes them.
4. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (`../..` + `../../../../packages/ui/src`), the same
   `@custom-variant dark`, the same teal `@theme` scale and the same
   `--font-sans` token (comment notes the root layout instead of
   `index.html`).
5. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui`.
6. `'use client'` on exactly the ten hook/state components: Reveal,
   Navbar, QuoteCalculator, Pricing, BeforeAfter, StatsBand, Faq,
   Contact, CookieConsent, BackToTop. Hero, TrustRow, Services,
   Testimonials, CtaBand and Footer stay server components (they import
   the client `Reveal`/`QuoteCalculator`, a legal server→client
   boundary).
7. No `next/navigation` / `next/link` needed — every link is a plain
   anchor (`#home`, `#quote`, `#services`, …, plus `tel:` links).
8. `App.test.tsx` → `src/app/page.test.tsx` (landmarks, H2 order,
   hero H1, section ids, skip link; the title assertion moves to
   `layout.test.tsx`) + `src/app/layout.test.tsx` (children,
   `metadata` title/description, font link, `lang="en"`).
9. `src/test/setup.ts` is jest-dom plus the twin's in-memory Storage
   polyfill (jsdom 30 removed `localStorage`, which the dark-mode and
   cookie-consent persistence tests exercise).
10. Test-only: `Reveal`'s delay is asserted on the inline
    `style.transitionDelay` (`'200ms'`) because jsdom's computed style
    normalizes `200ms` → `0.2s` (the ported `toHaveStyle` fails on a
    false mismatch), and `page.test.tsx` clears `localStorage` and the
    root `.dark` class per render for determinism (the Navbar effect
    writes `gleam-dark` on mount).

## Verification checklist

- [x] `bash scripts/verify-app.sh gleam` (typecheck + lint + vitest
      100% coverage + static-export build) passes
- [x] Sections render in the exact order: Navbar → Hero (+ Quote
      calculator) → TrustRow → StatsBand → Services → Pricing →
      BeforeAfter → Testimonials → CtaBand → Faq → Contact → Footer,
      with the reference anchor ids `home`, `services`, `pricing`,
      `testimonials`, `faq`, `contact`
- [x] Design tokens match the reference: teal `#0d9488` primary scale,
      gray neutrals incl. `#030712`, Inter (300–800) via one Google
      Fonts link, pill CTAs, rounded-xl/2xl cards, `py-16`/`py-20`
      section rhythm
- [x] Quote calculator updates the estimated price from property type,
      size, bedrooms and frequency inputs ($315 default formula)
- [x] Pricing frequency toggle (One-Time/Weekly/Bi-Weekly/Monthly)
      reflects selection in `aria-pressed` and the "Showing … pricing"
      line
- [x] FAQ accordion expands/collapses single-open answers;
      Before/After slider moves the reveal position
- [x] Dark mode: class-based `.dark`, toggle in navbar, persisted to
      `gleam-dark`; cookie consent persists to `gleam-cookie-consent`
- [x] Interactive behaviors — mobile menu (`aria-expanded`, Escape /
      link close), animated stat counters, back-to-top — no extra
      dependencies
- [x] Images are picsum placeholders (4 unique `gleam-*` seeds, never
      copied assets); icons from lucide-react
- [x] `apps/gleam` package registered in `package-lock.json`
      (`grep -c "free-nextjs-templates/gleam" package-lock.json`)
- [x] TEMPLATES.md Sparkleclean (Astro category) item flipped to `[x]`;
      the two other Sparkleclean rows belong to a different port and
      stay `[ ]`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit message
