# Template: Deskly (Coworking Space)

## Purpose

Deskly is a single-page coworking space landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Workhub" website template design
(source: https://colorlib.com/wp/template/workhub/, slug `workhub`;
categories: Astro, Business, Tailwind Css), built under a DIFFERENT name
(Deskly — a coworking "desk" brand) per the monorepo naming mandate (never
reuse the ColorLib source name), with the monorepo stack: Next.js App
Router + static export (`output: 'export'`) + React 19 + Tailwind CSS 4 +
TypeScript strict. The source demo's in-page brand ("WorkHub") is renamed
to **Deskly** everywhere.

This spec is the Next.js port of the finished React twin
(`free-react-templates/openspec/specs/template-deskly/spec.md`,
implementation at `/root/free-react-templates/apps/deskly`): same design,
same copy, same sections — the App-Router deltas are documented in the
"Next.js port deltas" section below.

## Design reference (replication findings)

- **Original:** ColorLib "Workhub" — coworking space / shared office
  landing template. The demo's internal brand is "WorkHub" — the
  recreation brands itself **Deskly**. The React twin was built from the
  TEMPLATES.md screenshot (`workhub-template-1771943925457.jpg`)
  cross-checked against the live preview
  `https://preview.colorlib.com/theme/workhub/` — see the React spec for
  the full probe history and token provenance.
- **Visual design (from the React twin):** modern, minimalist,
  professional; warm cream/off-white hero (`from-primary-50 to-white`
  gradient), **amber** brand accents (headline highlight, primary buttons,
  badge), muted sage-green secondary outline button, dark charcoal text;
  fixed translucent navbar with blur, hero stats row above a large
  interior photo, light alternating sections (gray-50/white), dark
  gray-900 footer, class-based dark mode.
- **Section order (1:1 from the React twin):**
  1. **Navbar** (`fixed left-0 right-0 top-0 z-50 border-b bg-white/80
backdrop-blur-lg`, container `h-16 lg:h-20`): brand tile (amber
     `Building2` mark) + wordmark **"Deskly"**; links **About, Spaces,
     Amenities, Community, Pricing, Contact**; dark-mode toggle (Moon when
     light, Sun when dark) + **"Book a Tour"** pill button → `#contact`;
     mobile menu button (`aria-controls="mobile-menu"`,
     `aria-expanded`) opening a full-width panel that repeats the links
     plus "Book a Tour".
  2. **Hero** (`#home`, `from-primary-50 to-white`, `pt-28 lg:pt-40`):
     pill badge "Austin's Premier Coworking Space" (Star icon); H1
     **"Where Great Work Happens Together"** ("Happens Together" in
     amber); blurb (premium coworking for productivity, creativity and
     community); CTA row: amber solid **"Book a Free Tour"** → `#contact`
     - sage-green outline **"View Plans"** → `#pricing` + ghost **"Watch
       Demo"** (Play icon) → `#about`; stats `dl` (4): **500+ Members, 3
       Locations, 95% Occupancy, 4.9 Google Rating**; large interior photo
       (`picsum.photos/seed/deskly-hero/1600/800`).
  3. **Spaces** (`#spaces`, white): eyebrow "Spaces" + heading **"Find
     Your Perfect Workspace"** + sub; 4 cards (Hot Desk, Dedicated Desk,
     Private Office, Meeting Rooms) each with seeded photo, amber icon
     tile, description and a "Reserve" link → `#contact`.
  4. **Amenities** (`#amenities`, gray-50): eyebrow + heading
     **"Everything You Need"** + sub; 8 cards (High-Speed WiFi, Free
     Coffee & Snacks, 24/7 Access, Phone Booths, Event Space, Bike
     Storage, Showers, Printing) with amber icon tiles.
  5. **Community** (`#community`, white): eyebrow + heading **"Join a
     Thriving Community"** + sub; 3 event cards (Startup Pitch Night —
     Thu, Aug 21 6:00 PM; Web Dev Meetup — Sat, Aug 30 10:00 AM;
     Networking Lunch — Fri, Sep 5 12:30 PM) each with icon tile,
     date · time line and an outline **"RSVP"** button → `#contact`.
  6. **Pricing** (`#pricing`, gray-50): eyebrow + heading **"Flexible
     Plans for Every Team"** + sub; a Monthly/Annual segmented toggle
     (`aria-pressed`); 3 plans — Hot Desk $199/$159, Dedicated Desk
     $349/$279 (highlighted: amber border + ring + "Most Popular" badge),
     Private Office $799/$639 — each with feature list (Check icons,
     sage-green) and a "Get Started" button → `#contact`; annual shows
     "/month, billed annually".
  7. **Testimonials** (`#testimonials`, white): eyebrow + heading
     **"What Our Members Say"** + sub; 3 figure cards (Quote icon,
     `role="img"` 5-star row, blockquote, name + role: Maya Chen /
     Diego Alvarez / Sarah Kim).
  8. **FAQ** (`#faq`, gray-50): eyebrow + heading **"Frequently Asked
     Questions"** + sub; 5 single-open accordion items
     (`aria-expanded`, `aria-controls="faq-answer-<i>"`, chevron
     rotate, grid-rows reveal) + "Still have questions? Contact our
     team" line → `#contact`.
  9. **CTA** (`#contact`, `bg-gradient-to-br from-primary-600
to-primary-800`): heading **"See It for Yourself"** + blurb +
     white **"Schedule a Tour"** + outline **"Call Us"** (`tel:`).
  10. **Footer** (`bg-gray-900`): brand tile + "Deskly" wordmark +
      blurb, `address` (500 Congress Ave, Austin, TX 78701 / (512)
      555-0147 `tel:` / hello@deskly.example `mailto:`), link columns
      **Spaces, Company, Support**, copyright "© <year> Deskly. All
      rights reserved." + Component Dock credit line.
- **Design tokens (from the React twin's `@theme`):** amber primary
  scale `#fffbeb`…`#451a03` (500 `#f59e0b`, **600 `#d97706`** buttons,
  700 `#b45309` hover, 800 `#92400e`, 900 `#78350f`); sage-green
  secondary scale (100 `#dcfce7`, 300 `#86efac`, 500 `#22c55e`, 600
  `#16a34a`, 700 `#15803d`, 800 `#166534`, 900 `#14532d`); gray
  neutrals; **Plus Jakarta Sans** as both `--font-sans` and
  `--font-display` via one Google Fonts link; `@custom-variant dark`
  (class-based `.dark` on `<html>`).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/deskly-<n>/<w>/<h>` — hero + 4 space cards, 5
  unique seeds); icons → lucide-react (Building2, Menu, Moon, Sun, X,
  Star, Play, ArrowRight, Armchair, Users, DoorOpen, Wifi, Coffee,
  Clock, Phone, CalendarDays, Bike, ShowerHead, Printer, Zap,
  PartyPopper, CalendarClock, Check, Quote, ChevronDown, MapPin, Mail);
  pill buttons (`rounded-full`), rounded cards, alternating
  gray-50/white sections.

Deskly lives in `apps/deskly` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Deskly", anchor links to the page's sections, a "Book a Tour" button,
a dark-mode toggle button, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Deskly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Deskly" and links to
  About, Spaces, Amenities, Community, Pricing and Contact (desktop and
  mobile)
- **AND** the navbar SHALL show a "Book a Tour" button (→ `#contact`)
  and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the preference SHALL be persisted under the `theme` key with
  the values "dark"/"light"
- **AND** unmounting SHALL clean up the `.dark` class

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered on a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the `#mobile-menu` panel SHALL open (`aria-expanded`
  flips to `true`)
- **AND** pressing Escape, a section link, or the "Book a Tour" button
  SHALL close it again

### Requirement: Hero section

The system SHALL render a full-width hero with a badge, headline,
call-to-action buttons, a stats row, and an interior photo.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a badge reading "Austin's Premier Coworking
  Space"
- **AND** it SHALL contain a level-1 heading "Where Great Work Happens
  Together" with "Happens Together" highlighted in amber
- **AND** it SHALL show "Book a Free Tour", "View Plans", and "Watch
  Demo" links
- **AND** it SHALL show a stats row with four statistics (500+
  Members, 3 Locations, 95% Occupancy, 4.9 Google Rating)

#### Scenario: Hero photo

- **GIVEN** the hero is displayed
- **WHEN** the image is inspected
- **THEN** it SHALL be a seeded placeholder
  (`picsum.photos/seed/deskly-hero/…`) with descriptive alt text

### Requirement: Spaces section

The system SHALL render a spaces section with four workspace cards.

#### Scenario: Spaces content

- **GIVEN** the page is rendered
- **WHEN** the spaces section is displayed
- **THEN** it SHALL contain a heading "Find Your Perfect Workspace"
- **AND** it SHALL show cards for Hot Desk, Dedicated Desk, Private
  Office, and Meeting Rooms, each with a "Reserve" link
- **AND** each card SHALL show a seeded placeholder image

### Requirement: Amenities section

The system SHALL render an amenities section with eight cards.

#### Scenario: Amenities content

- **GIVEN** the page is rendered
- **WHEN** the amenities section is displayed
- **THEN** it SHALL contain a heading "Everything You Need"
- **AND** it SHALL show High-Speed WiFi, Free Coffee & Snacks, 24/7
  Access, Phone Booths, Event Space, Bike Storage, Showers, and
  Printing

### Requirement: Community section

The system SHALL render a community section with upcoming events.

#### Scenario: Community content

- **GIVEN** the page is rendered
- **WHEN** the community section is displayed
- **THEN** it SHALL contain a heading "Join a Thriving Community"
- **AND** it SHALL show three upcoming events (Startup Pitch Night,
  Web Dev Meetup, Networking Lunch) with dates and times
- **AND** every event card SHALL show an "RSVP" link

### Requirement: Pricing section

The system SHALL render a pricing section with three plans and a
monthly/annual billing toggle.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Flexible Plans for Every Team"
- **AND** it SHALL show plans for Hot Desk ($199), Dedicated Desk
  ($349) and Private Office ($799) monthly
- **AND** the Dedicated Desk plan SHALL be highlighted as "Most
  Popular"

#### Scenario: Annual billing toggle

- **GIVEN** the pricing section is displayed
- **WHEN** the user presses the "Annual" toggle (`aria-pressed`)
- **THEN** prices SHALL switch to $159 / $279 / $639 with
  "billed annually" notes
- **AND** pressing "Monthly" SHALL restore the monthly prices

### Requirement: Testimonials section

The system SHALL render a testimonials section with at least three quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Members Say"
- **AND** it SHALL show at least three testimonial quotes (Maya Chen,
  Diego Alvarez, Sarah Kim), each with a 5-star row, quote, name and
  role

### Requirement: FAQ section

The system SHALL render an FAQ section with accordion items that expand on
activation.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show five question items

#### Scenario: Expand answer

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question item
- **THEN** the item's answer SHALL be revealed and `aria-expanded`
  SHALL flip to `true`
- **AND** activating it again SHALL collapse it, and activating a
  different item SHALL close the previously open one (single-open)

### Requirement: Call to action

The system SHALL render a closing CTA with a headline and tour buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "See It for Yourself" on an
  amber gradient background
- **AND** it SHALL show "Schedule a Tour" and "Call Us" (`tel:`)
  links

### Requirement: Footer

The system SHALL render a footer with link columns, contact details, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Spaces, Company, Support) and a
  copyright line "© <year> Deskly. All rights reserved."
- **AND** it SHALL show the address, phone number, and email address

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Deskly app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark, in the order Navbar → Hero → Spaces → Amenities → Community
  → Pricing → Testimonials → FAQ → CTA → Footer
- **AND** a "Skip to content" link SHALL be the first focusable element
  pointing at `#main`
- **AND** the document title SHALL be "Deskly — Coworking Template"
  (via the `metadata` export)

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
`apps/deskly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/deskly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

Documented deltas of this App-Router port vs the React twin
(`/root/free-react-templates/apps/deskly`):

1. `document.title = 'Deskly — Coworking Template'` effect → the
   `metadata` export in `src/app/layout.tsx` (static export has no
   runtime title effect); asserted in `layout.test.tsx`.
2. The twin's unguarded `window.localStorage` `useState` read (Navbar
   `DARK_KEY = 'theme'` — light is the DEFAULT, so the guard reads
   `typeof window !== 'undefined' && getItem(DARK_KEY) === 'dark'`) →
   a guarded read (static-export prerender runs in Node where `window`
   does not exist). The twin's `useEffect` already writes the stored
   value on mount, so first paint keeps the light default exactly; a
   pre-hydration bootstrap `<script>` in the layout `<head>` applies a
   stored `dark` preference before first paint (repo pattern,
   `apps/vaultly`).
3. `App.tsx` / `main.tsx` / `index.html` → `src/app/page.tsx` +
   `src/app/layout.tsx` (the twin HAS a skip link and `main#main` —
   both kept 1:1); the Google Fonts `<link>`s (Plus Jakarta Sans
   400–800, one css2 URL) move to the layout `<head>`.
4. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (`../..` + `../../../../packages/ui/src`) and the
   same `@theme` tokens (amber primary scale, sage-green secondary
   scale, `--font-sans`/`--font-display` = Plus Jakarta Sans) +
   `@custom-variant dark`.
5. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (ButtonLink, cn — same API).
6. `'use client'` on exactly 3 components (Navbar, Pricing, Faq —
   the only files with hooks/state); Hero, Spaces, Amenities,
   Community, Testimonials, CtaSection and Footer stay server
   components.
7. No `next/navigation` / `next/link` — all navigation is plain
   anchors (`#contact`, `#pricing`, `tel:`, `mailto:`, …), matching
   the twin.
8. `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title
   asserted via `metadata` instead of `document.title`); `src/test/
setup.ts` = jest-dom + the twin's in-memory Storage polyfill
   (jsdom 30 has no localStorage).
9. Test-only: `page.test.tsx` clears `localStorage` + the root
   `.dark` class per render for determinism (the Navbar effect writes
   `theme` on mount).

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-deskly`
      (147 passed, 0 failed)
- [x] Tests ported 1:1 from the TDD'd React twin: one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [x] `bash scripts/verify-app.sh deskly` passes (typecheck + lint +
      100% coverage tests + static-export build)
- [x] Fidelity: section order 1:1 with the twin (navbar → hero →
      spaces → amenities → community → pricing → testimonials → FAQ →
      CTA → footer); brand tokens from this spec (amber `#d97706`
      primary, sage-green `#15803d` secondary, gray scale, Plus
      Jakarta Sans, `rounded-full` CTAs, `py-20 lg:py-28` rhythm,
      alternating gray-50/white sections, amber gradient CTA band) in
      `@theme`
- [x] Light-first dark mode: `.dark` off by default, persisted via
      `theme` ("dark"/"light") with a pre-hydration bootstrap script
      and a guarded `window.localStorage` read
- [x] FAQ accordion expands/collapses (single-open, `aria-expanded`);
      pricing toggle flips monthly/annual; icons from lucide-react; no
      new dependencies; 5 unique picsum seeds (`deskly-hero`,
      `deskly-hotdesk`, `deskly-dedicated`, `deskly-office`,
      `deskly-meeting`)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and
      the commit
