# Template: Seacliff (Travel / Luxury Resort Hotel)

## Purpose

Seacliff is a single-page luxury resort hotel landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "The Grand Azure" website template design
(source: https://colorlib.com/wp/template/the-grand-azure/, slug
`the-grand-azure`; "Astro" category), built under a DIFFERENT name
(Seacliff — "sea" + "cliff") per the monorepo naming mandate (never
reuse the ColorLib source name), with the monorepo stack: Next.js App
Router + static export (`output: 'export'`) + React 19 + Tailwind CSS 4

- TypeScript strict.

This spec is the Next.js port of the finished React twin
(`free-react-templates/openspec/specs/template-seacliff/spec.md`,
implementation at `/root/free-react-templates/apps/seacliff`): same
design, same copy, same sections — the App-Router deltas are documented
in the "Next.js port deltas" section below.

## Design reference (replication findings)

- **Original:** ColorLib "The Grand Azure" — luxury oceanfront hotel /
  resort landing template. The demo's internal brand is "The Grand
  Azure"; the recreation brands itself **Seacliff** instead, keeping the
  same section structure, content kinds, and design tokens. The
  TEMPLATES.md screenshot (`grandazure-template-1771943856380.jpg`)
  matches the design: luxury tropical resort, deep-blue hero photo with
  gold accents, serif headings, floating booking widget.
- **Visual design:** luxury, tropical, sophisticated 5-star resort
  aesthetic. Full-viewport hero photograph of an oceanfront pool resort
  with a dark navy gradient overlay (`from-primary-900/70 via-primary-900/50
to-primary-900/80`) for text readability; white serif H1 "Experience"
  with a **gold/amber** (`text-accent-400`) typewriter span rotating
  ["Unforgettable Moments", "Pure Elegance", "True Comfort"]; white
  sans-serif blurb; floating **booking widget** (check-in / check-out /
  guests / gold "Check Availability" button) on a translucent
  `bg-primary-900/60 backdrop-blur-md` bar; scroll-down indicator.
  Below: white stats band (4 counters), alternating light sections
  (white / gray-50), dark gray-950 sections for rooms/dining/testimonials,
  gold `accent-500` primary buttons, deep-navy gradient CTA band
  (`from-primary-700 to-primary-900`), dark gray-900 footer. Full dark
  mode via `.dark` variants (toggle in navbar).
- **Section order (1:1, 12 sections):**
  1. **Preloader** — fixed white overlay (`role="status"`
     `aria-label="Loading"`) with a pulsing navy diamond tile, dismissed
     once the document `load` fires (or immediately when the document is
     already complete).
  2. **Navbar** (sticky white/80 backdrop-blur, border-b, h-16 lg:h-20):
     navy Diamond tile + "Seacliff" wordmark → `#home`; links About
     (`#`), Rooms (`#rooms`), Amenities (`#amenities`), Dining
     (`#dining`), Gallery (`#`), Rates (`#`), Blog (`#`), Experiences
     (`#`), Contact (`#`) — Rates / Blog / Experiences / Contact are
     dead anchors in the twin, kept as same-kind links; Moon/Sun
     dark-mode toggle persisting `seacliff-dark`; "Book Now" gold pill
     → `#booking`; hamburger → `#mobile-menu` closing on Escape / link /
     CTA.
  3. **Hero** (`#home`, min-h-screen, picsum `seacliff-1` photo + navy
     gradient overlay): gold hairline, H1 "Experience" + typewriter span
     (3 phrases, 2200 ms), blurb about Miami Beach, floating booking
     widget `#booking` (Check-in date, Check-out date, Guests select
     1/2/3/4/5+, gold "Check Availability" submit), scroll indicator →
     `#rooms`.
  4. **Stats** (`border-y border-gray-200 bg-gray-50`): 4 count-up
     counters — Guests Hosted (10,000+), Luxury Rooms (150+), Guest
     Rating (4.9), Years of Service (25+), animated on a 30 ms interval
     with cleanup.
  5. **Rooms** (`#rooms`, dark:bg-gray-950): "Rooms & Suites" — 3 cards
     (Deluxe Ocean Room $299, Premium Suite $499, Presidential Villa
     $899), each photo + blurb + 4 feature rows + "Book This Room" →
     `#booking`.
  6. **Amenities** (`#amenities`, bg-gray-50): "World-Class Amenities" —
     6 icon cards (Infinity Pool, Full-Service Spa, Fine Dining,
     Fitness Center, Private Beach, Concierge).
  7. **Dining** (`#dining`, dark:bg-gray-950): "Culinary Excellence" —
     3 venue cards (The Azure, Coral Bar, Sunrise Cafe) each with
     cuisine line + hours + blurb.
  8. **Gallery** (`#gallery`, bg-gray-50): "A Glimpse of Paradise" — 6
     captioned image tiles with hover zoom + gradient caption scrim.
  9. **Testimonials** (`#testimonials`, dark:bg-gray-950): "What Our
     Guests Say" — 5-slide carousel (prev/next wrapping, gold initials
     avatar, name, occasion label, 5-star `role="img"` row).
  10. **Faq** (`#faq`): "Frequently Asked Questions" — 5 single-open
      accordion items (`aria-expanded` / `aria-controls`, +/- round
      toggle).
  11. **Cta** (gradient `from-primary-700 to-primary-900`): "Make Your
      Stay Extraordinary" + "Book Your Stay" → `#booking` / "View
      Offers" → `#rooms`.
  12. **Footer** (`bg-gray-900`): brand + blurb + address (1 Ocean
      Drive, Miami Beach, FL 33139) / phone / email + 3 inline-SVG
      socials + Hotel / Explore / Guest Services columns + "Stay
      Updated" newsletter (email + Subscribe → `role="status"`
      confirmation) + legal row (Privacy Policy, Terms of Service, Style
      Guide) + "© 2026 Seacliff. All rights reserved." + Component Dock
      credit.
  - Page chrome: skip link → `#main`, `main#main`, cookie-consent
    dialog (Decline / Accept All persisting `seacliff-cookie-consent`),
    back-to-top button (appears past 300 px).
- **Design tokens (from the twin's measured stylesheet):**
  - **primary (deep blue/navy) scale** — #eff6ff (50), #dbeafe (100),
    #bfdbfe (200), #93c5fd (300), #60a5fa (400), #3b82f6 (500),
    **#1e40af (600)**, **#1e3a8a (700)** (CTA gradient start, hovers),
    #172554 (800), **#0f172a (900)** (CTA gradient end, hero overlay
    tints), #020617 (950).
  - **accent (gold) scale** — #fef3c7 (100), #fde68a (200), #fcd34d
    (300), **#fbbf24 (400)** (typewriter span + hairline), **#f59e0b
    (500)** (primary buttons), **#d97706 (600)** (hover), #b45309 (700),
    #92400e (800), #78350f (900).
  - Neutrals: the Tailwind gray scale (#f9fafb … #030712).
  - Fonts: **"Playfair Display"** (`--font-display`, 400–800) + **"Plus
    Jakarta Sans"** (`--font-sans`, 300–800) via one Google Fonts
    stylesheet link.
  - Shapes: rounded-lg buttons/inputs, rounded-xl/2xl cards,
    rounded-full FAQ toggle icons + avatar circles, booking widget
    rounded-2xl translucent bar; sections alternate white / gray-50 /
    dark gray-950 with py-20 lg:py-28 rhythm; container `mx-auto
max-w-7xl px-4 lg:px-8`; headings text-3xl/4xl font-bold
    tracking-tight.
  - Dark mode: `.dark` class on `<html>` (class-based
    `@custom-variant dark`), persisted under `seacliff-dark` with a
    pre-hydration bootstrap script, exactly per repo pattern.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/seacliff-<n>/<w>/<h>`); icons → lucide-react
  (Diamond, Menu, X, Moon, Sun, ChevronDown, ChevronLeft, ChevronRight,
  Check, Clock, ConciergeBell, Droplets, Dumbbell, Palmtree, Sparkles,
  UtensilsCrossed, Star, Minus, Plus, ArrowUp, Mail, MapPin, Phone);
  footer socials → inline SVG `BrandIcon` (facebook / instagram /
  twitter); Playfair Display + Plus Jakarta Sans via Google Fonts;
  repo-standard Button / ButtonLink / cn from `packages/ui`. Brand text
  renames "The Grand Azure" / "Grand Azure" → "Seacliff" everywhere
  (logo wordmark, `reservations@seacliff.com`, copyright).

Seacliff lives in `apps/seacliff` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Seacliff", anchor links to the page's sections, a "Book Now" button, a
mobile menu, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Seacliff page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Seacliff" and links to
  About, Rooms, Amenities, Dining, Gallery, Rates, Blog, Experiences,
  and Contact
- **AND** the navbar SHALL show a "Book Now" button linking to
  `#booking` and a dark-mode toggle button
- **AND** the hamburger SHALL toggle `aria-expanded` and control
  `#mobile-menu`

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the preference SHALL persist under the localStorage key
  `seacliff-dark` (`'1'` / `'0'`)
- **AND** the toggle SHALL reflect the current mode (Sun when dark,
  Moon otherwise)

#### Scenario: Mobile menu closes

- **GIVEN** the mobile menu is open
- **WHEN** the user presses Escape, follows a menu link, or activates
  the "Book Now" CTA
- **THEN** the menu SHALL close (`aria-expanded` back to `false`)

### Requirement: Preloader

The system SHALL render a loading overlay while the document is still
loading and remove it once the document has loaded.

#### Scenario: Overlay while loading

- **GIVEN** the document `readyState` is not `complete`
- **WHEN** the page renders
- **THEN** a `role="status"` overlay labelled "Loading" SHALL cover the
  viewport with a pulsing brand tile

#### Scenario: Overlay dismissal

- **GIVEN** the overlay is visible
- **WHEN** the window `load` event fires, or the document is already
  `complete`
- **THEN** the overlay SHALL be removed
- **AND** the load subscription SHALL be released on unmount
- **AND** the server snapshot SHALL report "loaded" so the static
  export ships no overlay (hydration agrees, no flash)

### Requirement: Hero section

The system SHALL render a full-viewport hero with a rotating headline,
a blurb, a floating booking widget, and a scroll indicator.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Experience" whose accent
  span rotates through "Unforgettable Moments", "Pure Elegance" and
  "True Comfort" on a 2200 ms interval
- **AND** it SHALL show the Miami Beach blurb
- **AND** it SHALL show a booking widget (`#booking`) with Check-in,
  Check-out and Guests fields and a "Check Availability" submit button
- **AND** it SHALL show a "Scroll" indicator linking to `#rooms`

#### Scenario: Rotation cleanup

- **GIVEN** the hero is mounted
- **WHEN** the component unmounts
- **THEN** the rotation interval SHALL be cleared (no throw on
  advancing timers after unmount)

### Requirement: Stats band

The system SHALL render a stats band with four animated counters.

#### Scenario: Counters content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show four statistics: Guests Hosted, Luxury Rooms,
  Guest Rating, and Years of Service

#### Scenario: Count-up behaviour

- **GIVEN** the band is rendered
- **WHEN** timers advance
- **THEN** each value SHALL count up from 0 to its target on a 30 ms
  interval (10,000+ / 150+ / 4.9 / 25+)
- **AND** the intervals SHALL be cleared on unmount

### Requirement: Rooms section

The system SHALL render a rooms section with three accommodation cards.

#### Scenario: Room cards

- **GIVEN** the page is rendered
- **WHEN** the Rooms section is displayed
- **THEN** it SHALL contain a heading "Rooms & Suites"
- **AND** it SHALL show cards for Deluxe Ocean Room, Premium Suite, and
  Presidential Villa, each with a price ($299 / $499 / $899 per night),
  a four-item feature list, and a "Book This Room" button

### Requirement: Amenities section

The system SHALL render an amenities section with six feature cards.

#### Scenario: Amenity cards

- **GIVEN** the page is rendered
- **WHEN** the amenities section is displayed
- **THEN** it SHALL contain a heading "World-Class Amenities"
- **AND** it SHALL show cards for Infinity Pool, Full-Service Spa, Fine
  Dining, Fitness Center, Private Beach, and Concierge

### Requirement: Dining section

The system SHALL render a dining section with three venue cards.

#### Scenario: Venue cards

- **GIVEN** the page is rendered
- **WHEN** the dining section is displayed
- **THEN** it SHALL contain a heading "Culinary Excellence"
- **AND** it SHALL show cards for The Azure, Coral Bar, and Sunrise
  Cafe, each with a cuisine description and opening hours

### Requirement: Gallery section

The system SHALL render a gallery with six captioned images.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL contain a heading "A Glimpse of Paradise"
- **AND** it SHALL show six image tiles with descriptive alt captions

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with five quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Guests Say"
- **AND** it SHALL show a quote slide with an initials avatar, a name,
  and an occasion label

#### Scenario: Carousel navigation

- **GIVEN** the testimonials section is displayed
- **WHEN** the user activates the next or previous control
- **THEN** the displayed testimonial SHALL change to the adjacent slide
- **AND** next from the last slide SHALL wrap to the first, and
  previous from the first SHALL wrap to the last

### Requirement: FAQ section

The system SHALL render an FAQ accordion with five expandable
questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show five question items, all collapsed initially

#### Scenario: Expand answer

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question item
- **THEN** the item's answer SHALL be revealed and `aria-expanded` SHALL
  become `true`
- **AND** activating it again SHALL collapse it
- **AND** opening a different item SHALL collapse the previously open
  one (single-open)

### Requirement: Call to action

The system SHALL render a closing CTA band with a headline and two
buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Make Your Stay Extraordinary"
- **AND** it SHALL show "Book Your Stay" (→ `#booking`) and "View
  Offers" (→ `#rooms`) buttons

### Requirement: Footer

The system SHALL render a dark footer with contact details, link
columns, a newsletter form, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Seacliff" brand and a blurb
- **AND** it SHALL show link columns (Hotel, Explore, Guest Services)
- **AND** it SHALL show the street address, phone number, and email
  address
- **AND** it SHALL show a "Stay Updated" newsletter form with an email
  input and a Subscribe button
- **AND** it SHALL show a copyright line with Privacy Policy and Terms
  links

#### Scenario: Newsletter confirmation

- **GIVEN** the footer newsletter is displayed
- **WHEN** the user submits a valid email
- **THEN** the form SHALL be replaced by a `role="status"` confirmation
  reading "Thanks for subscribing — see you at Seacliff!"

### Requirement: Cookie consent

The system SHALL render a cookie-consent dialog that remembers the
visitor's choice.

#### Scenario: Consent dialog

- **GIVEN** no choice is persisted
- **WHEN** the page renders
- **THEN** a `role="dialog"` labelled "Cookie consent" SHALL offer
  "Decline" and "Accept All"

#### Scenario: Persisted choice

- **GIVEN** the dialog is visible
- **WHEN** the user activates Decline or Accept All
- **THEN** the dialog SHALL disappear and the choice SHALL persist
  under `seacliff-cookie-consent`
- **AND** a later render with a persisted choice SHALL NOT show the
  dialog

### Requirement: Back to top

The system SHALL render a back-to-top button that appears after
scrolling.

#### Scenario: Visibility

- **GIVEN** the page is at the top (scrollY ≤ 300)
- **WHEN** the button renders
- **THEN** it SHALL be hidden (`opacity-0` + `pointer-events-none`)
- **AND** once scrollY exceeds 300 it SHALL become visible, and hidden
  again when scrolling back up

#### Scenario: Scroll action

- **GIVEN** the button is visible
- **WHEN** the user activates it
- **THEN** the window SHALL scroll to the top smoothly
- **AND** the scroll listener SHALL be removed on unmount

### Requirement: Page chrome and accessibility

The system SHALL render standard page chrome: landmarks, skip link, and
a document title.

#### Scenario: Document and landmarks

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL be in the `banner` landmark, the main
  content in the `main` landmark, and the footer in the `contentinfo`
  landmark
- **AND** the document title SHALL be "Seacliff — Luxury Resort Hotel"
  (via the `metadata` export)
- **AND** a skip-to-content link SHALL target `#main`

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
under `apps/seacliff/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/seacliff/` (excluding `node_modules`,
  `.next`, `out`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Next.js port deltas

Documented deltas of this App-Router port vs the React twin
(`/root/free-react-templates/apps/seacliff`):

1. `document.title = 'Seacliff — Luxury Resort Hotel'` effect → the
   `metadata` export in `src/app/layout.tsx` (static export has no
   runtime title effect); asserted in `layout.test.tsx`.
2. The twin's unguarded `window.localStorage.getItem(DARK_KEY)`
   `useState` read in `Navbar` → a `typeof window !== 'undefined' &&`
   guard (static-export prerender runs in Node); hydration still
   restores the persisted preference.
3. The twin's unguarded `window.localStorage.getItem(COOKIE_KEY)`
   `useState` read in `CookieConsent` → the same `typeof window` guard.
4. `App.tsx` + `main.tsx` → `src/app/page.tsx` + `src/app/layout.tsx`
   (the twin HAS a skip link and `main#main` — both kept 1:1).
5. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (app root + `packages/ui/src`).
6. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui`.
7. `'use client'` on exactly 10 components (Navbar, Preloader, Hero,
   Stats, Testimonials, Faq, Footer, CookieConsent, BackToTop, Reveal);
   Rooms, Amenities, Dining, Gallery, Cta and BrandIcon stay server
   components (they import the client `Reveal` / `ButtonLink` / `Button`
   / `cn`, a legal server→client boundary).
8. The twin's `Preloader` reads `document.readyState` during render and
   tracks `loaded` state from a `load` listener → `useSyncExternalStore`
   over the document's `readyState` with `getServerSnapshot() === true`
   (the export ships no overlay and hydration agrees; the `load` event
   drives dismissal). Test delta: the load test sets `readyState` to
   `complete` before dispatching `load`, because the store re-reads the
   document state on change.
9. The twin's pre-hydration `<script>` in `index.html` (apply the
   persisted `seacliff-dark` class before first paint) → the same
   inline script via `dangerouslySetInnerHTML` in the layout `<head>`
   (repo pattern, `apps/jobfield`).
10. No `next/navigation` / `next/link` usage (all plain anchors,
    `tel:`/`mailto:` included).
11. `App.test.tsx` → `src/app/page.test.tsx` + `src/app/layout.test.tsx`
    (title asserted via `metadata`); `page.test.tsx` clears
    `localStorage` + the root `.dark` class per render for determinism.
12. Test-only: `Reveal`'s delay is asserted on the inline
    `style.transitionDelay` (`'200ms'`) because jsdom's computed style
    normalizes `200ms` → `0.2s`; `src/test/setup.ts` = jest-dom + the
    twin's in-memory Storage polyfill.

## Verification checklist

- [x] Section structure + order matches the source 1:1 (12 sections
      above plus page chrome)
- [x] Brand navy scale in `@theme` (primary-700 #1e3a8a, primary-600
      #1e40af, primary-900 #0f172a) + accent gold scale (accent-500
      #f59e0b, accent-400 #fbbf24), used via Tailwind classes
- [x] Playfair Display (400–800) + Plus Jakarta Sans (300–800) loaded
      via one Google Fonts stylesheet link in the root layout
- [x] Rounded buttons (rounded-lg / gold accent-500 with accent-tinted
      shadow), rounded-2xl cards, translucent booking widget
      `bg-primary-900/60 backdrop-blur-md`, alternating gray-50/white
      sections, gradient CTA band `from-primary-700 to-primary-900`,
      gray-900 footer
- [x] Hero: full-viewport photo with `from-primary-900/70
via-primary-900/50 to-primary-900/80` overlay; H1 + typewriter
      accent-400 span (2200 ms); booking widget (Check-in, Check-out,
      Guests, Check Availability)
- [x] Dark-mode toggle persists (`seacliff-dark`, `typeof
window`-guarded restore + unmount cleanup) with a pre-hydration
      bootstrap script; dark sections gray-900/950
- [x] No copied assets: picsum.photos/seed/seacliff-<n> placeholders,
      lucide-react icons (socials via inline SVG per repo pattern)
- [x] Brand renamed "The Grand Azure" → "Seacliff" everywhere; document
      title "Seacliff — Luxury Resort Hotel" via `metadata`
- [x] `bash scripts/verify-app.sh seacliff` green: typecheck + lint +
      vitest 100% coverage + build
- [x] Uses packages/ui (Button, ButtonLink, cn) — knip-safe
- [x] Spec validated: `npx openspec validate --specs`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Seacliff"
      and links to About, Rooms, Amenities, Dining, Gallery, Rates,
      Blog, Experiences, and Contact
- [x] Preloader — a `role="status"` overlay labelled "Loading" SHALL
      cover the viewport while the document loads
- [x] Hero section — it SHALL contain a level-1 heading "Experience"
      with a typewriter span rotating through "Unforgettable Moments",
      "Pure Elegance", and "True Comfort"
- [x] Stats band — it SHALL show four statistics: Guests Hosted, Luxury
      Rooms, Guest Rating, and Years of Service
- [x] Rooms section — it SHALL contain a heading "Rooms & Suites"
- [x] Amenities section — it SHALL contain a heading "World-Class
      Amenities"
- [x] Dining section — it SHALL contain a heading "Culinary Excellence"
- [x] Gallery section — it SHALL contain a heading "A Glimpse of
      Paradise"
- [x] Testimonials section — it SHALL contain a heading "What Our
      Guests Say"
- [x] FAQ section — it SHALL contain a heading "Frequently Asked
      Questions"
- [x] Call to action — it SHALL contain a heading "Make Your Stay
      Extraordinary"
- [x] Footer — it SHALL show link columns (Hotel, Explore, Guest
      Services) and a copyright line
- [x] Cookie consent — a `role="dialog"` labelled "Cookie consent"
      SHALL offer Decline and Accept All
- [x] Back to top — the button SHALL be hidden at the top and visible
      past 300 px
- [x] Page composition — the page SHALL compose the Navbar in the
      banner landmark, all sections in main, the Footer in contentinfo,
      and the title "Seacliff — Luxury Resort Hotel"
