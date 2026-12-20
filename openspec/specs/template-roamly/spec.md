# Template: Roamly (Travel Agency)

## Purpose

Roamly is a single-page travel agency landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "Wanderlust" website template design
(source: https://colorlib.com/wp/template/wanderlust/, slug `wanderlust`;
categories: Travel), built under a DIFFERENT name (Roamly — evokes "roam",
fitting a travel brand) per the monorepo naming mandate (never reuse the
ColorLib source name), with the monorepo stack: Next.js App Router + static
export (`output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript
strict.

This spec is the Next.js port of the finished React twin
(`free-react-templates/openspec/specs/template-roamly/spec.md`,
implementation at `/root/free-react-templates/apps/roamly`): same design,
same copy, same sections — the App-Router deltas are documented in the
"Next.js port deltas" section below.

## Design reference (replication findings)

- **Original:** ColorLib "Wanderlust" — free travel agency website
  template (demo internal brand "Wanderlust / TRAVEL AGENCY"); the
  recreation brands itself **Roamly**. The React twin was built from the
  TEMPLATES.md screenshot (`wanderlust-template-1770211435145.jpg`,
  2400×1892, matching the live build above-the-fold 1:1) plus the live
  preview; the preview host re-probed HTTP 200 with stylesheet
  `Base.BnAJDKUQ.css` carrying the teal token below.
- **Visual design (from the React twin):** modern travel-agency landing,
  teal brand accent on white/gray with a dark-mode variant. Sticky white
  translucent navbar (layered-mountain mark + "Roamly" wordmark, nav
  links, Resources hover/focus dropdown, teal "Book Now", Moon/Sun
  toggle); full-bleed hero photo (alpine lake + rowboat) with dark
  overlay: pill badge "Top-Rated Travel Agency 2025", H1 "Discover Your
  Next **Adventure**" with teal→yellow gradient span, blurb, 2 CTAs
  (teal "Explore Tours →", glassy "Watch Our Story" with play icon),
  4-stat row, and a floating white search card (Destination / Check In /
  Check Out / Travelers + "Search Tours"). Below: gray-50 Explore the
  World (6 destination cards), white Unforgettable Experiences (4 tour
  cards with pricing), gray-50 Travel with Confidence (6 feature cards),
  white testimonials (3 cards, `Reveal`-wrapped), photo CTA band with
  yellow glow blobs, dark footer with newsletter. Rounded corners
  (`rounded-lg` inputs/CTAs, `rounded-2xl` cards), hover image zoom
  (`hover:scale-110`), section rhythm `py-20 lg:py-28`.
- **Section order (1:1, from the React twin):**
  1. Sticky navbar (`z-50`, `bg-white/80 backdrop-blur-lg`): Mountain
     mark (teal) + "Roamly"; desktop links Destinations, Tours, About;
     Resources dropdown (chevron rotates on hover/focus-within; panel
     Travel Blog, Travel Guides, FAQ); right cluster: dark-mode toggle
     (Moon/Sun), teal "Book Now" → `#tours`, hamburger → `#mobile-menu`
     (`aria-expanded`, closes on Escape / link / resource link / CTA).
  2. Hero (`#home`, full-bleed picsum `roamly-hero` 1920×1080 +
     `bg-gray-950/60` overlay): badge pill with MapPin "Top-Rated Travel
     Agency 2025"; H1 with gradient "Adventure"; blurb; CTAs "Explore
     Tours" (`#tours`) + "Watch Our Story" (`#about`); 4 stats (50+
     Destinations, 200+ Tour Packages, 15k+ Happy Travelers, 98%
     Satisfaction Rate); white `rounded-2xl shadow-2xl` search card —
     Destination (placeholder "Where to?", required, error "Please enter
     a destination"), Check In / Check Out (`type="date"`), Travelers
     (select, default "1 Traveler"), teal "Search Tours" submit →
     success "Thanks! We will find the perfect tours for you."
  3. `#destinations` (gray-50): H2 "Explore the World" + 6 cards (Bali
     4.9 · 24, Santorini 4.8 · 18, Machu Picchu 4.9 · 12, Tokyo 4.7 ·
     32, Maldives 4.9 · 15, Swiss Alps 4.8 · 20) with 4:3 picsum image,
     amber star rating + tour count, name, blurb; "View all destinations"
     link below.
  4. `#tours` (white): eyebrow "Featured Tours", H2 "Unforgettable
     Experiences" + 4 cards (Bali Cultural Journey 7d 4.9 (128) $1299
     / ~~$1599~~; Greek Island Hopping 10d 4.8 (96) $2199 / ~~$2499~~;
     Peru Discovery 8d 4.9 (74) $1899; Japan Explorer 12d 4.7 (156)
     $3499 / ~~$3999~~) — picsum `roamly-tour-N`, country chip, duration
     with Calendar icon, star rating + reviews, two tag chips, price row,
     outline "View" button.
  5. `#about` (gray-50): H2 "Travel with Confidence" + 6 feature cards
     (Safe & Secure Travel, Expert Local Guides, Curated Experiences,
     Best Price Guarantee, Flexible Booking, 24/7 Support) with lucide
     icons in teal tiles.
  6. `#testimonials` (white, wrapped in `Reveal`): H2 "What Our
     Travelers Say" + 3 cards (Sarah Mitchell / Adventure Traveler /
     Bali; James Carter / Backpacker / Santorini; Elena Rodriguez /
     Photography Enthusiast / Machu Picchu) with 5-star rows and initial
     avatars.
  7. `#contact` CTA band (picsum `roamly-cta` 1920×600 + `bg-gray-950/70`
     overlay + two `accent-500/20` blur blobs): H2 "Ready for Your Next
     Adventure?", blurb, white "Contact Us" → `mailto:hello@roamly.example`.
  8. Footer (`bg-gray-900`): brand column (Mountain mark + "Roamly" +
     blurb); Destinations column (Bali/Greece/Japan/Peru →
     `#destinations`); Company column (About Us → `#about`, Our Team,
     Careers, Contact → `#contact`); Support column (intro, phone
     "(555) 123-4567", `hello@roamly.example`, "123 Explorer Avenue,
     Springfield"); Travel Inspiration newsletter (zod email → error
     "Please enter a valid email address." / success "Thanks for
     subscribing! Your first travel guide is on its way."); bottom bar
     "© 2026 Roamly. All rights reserved." + Privacy Policy / Terms of
     Service; Component Dock credit line.
  - Extras: skip-to-content link → `#main`, dark mode persisted under
    `theme` ("dark"/"light") with pre-hydration bootstrap, cookie banner
    (`roamly-cookie-consent`), back-to-top (> 300 px), `Reveal`
    scroll-reveal.
- **Design tokens (React twin `index.css`, ported 1:1):** `primary`
  teal scale `#f0fdfa`…`#042f2e` (600 `#0d9488`, 500 `#14b8a6`, 700
  `#0f766e` (button hover), 400 `#2dd4bf`, 300
  `#5eead4`, 100 `#ccfbf1`); `accent` yellow 400 `#facc15`, 500 `#eab308`, 600
  `#ca8a04` (headline gradient end, CTA glow blobs); gradient
  `from-primary-600 to-accent-500` with `bg-clip-text text-transparent`;
  amber stars `text-amber-400`; `--font-sans: 'Inter'` (300–800 via one
  Google Fonts link); class-based dark mode via `@custom-variant dark`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/roamly-<n>/<w>/<h>` — hero `roamly-hero`,
  destinations `roamly-dest-1..6`, tours `roamly-tour-1..4`, CTA
  `roamly-cta`); icons → lucide-react (Mountain, ChevronDown, Moon, Sun,
  Menu, X, ArrowRight, MapPin, Calendar, Users, Play, Star,
  ShieldCheck, Compass, Sparkles, BadgePercent, CalendarCheck,
  Headphones, Phone, Mail, ArrowUp); forms = client-side validation
  (search widget manual, newsletter zod v4) with inline error/success
  states (no backend); dark mode class-based on `document.documentElement`,
  persisted to `localStorage` key `theme`.

Roamly lives in `apps/roamly` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky translucent navigation bar with the site
name "Roamly", anchor links to the page's sections, a Resources dropdown,
a "Book Now" CTA, a dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Roamly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show a teal Mountain icon and the wordmark
  "Roamly" linking to `#home`
- **AND** the desktop nav SHALL show links Destinations, Tours, About,
  Contact and a Resources dropdown trigger
- **AND** the right cluster SHALL show a dark-mode toggle button, a teal
  "Book Now" button → `#tours`, and a mobile menu button
- **AND** the navbar SHALL be sticky at the top with a translucent
  backdrop-blur background

#### Scenario: Resources dropdown

- **GIVEN** the navbar is rendered on a desktop viewport
- **WHEN** the user hovers (or focuses within) the Resources trigger
- **THEN** a dropdown panel SHALL become visible listing Travel Blog,
  Travel Guides, and FAQ
- **AND** the chevron SHALL rotate 180° while the group is hovered

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the `#mobile-menu` panel SHALL expand and the button SHALL
  reflect the expanded state via `aria-expanded`
- **AND** pressing Escape SHALL close the menu
- **AND** activating a mobile nav link, a mobile resource link, or the
  mobile "Book Now" CTA SHALL close the menu

#### Scenario: Dark mode toggle

- **GIVEN** the navbar is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
- **AND** the toggle SHALL reflect the current mode (Moon when light,
  Sun when dark)
- **AND** the choice SHALL persist across reloads (key `theme`, values
  "dark"/"light")

### Requirement: Hero

The system SHALL render a full-screen photo hero with a dark overlay,
badge, gradient headline, blurb, two CTAs, a stats row, and a floating
search widget.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show a full-bleed landscape photo (picsum
  `roamly-hero`) with a `bg-gray-950/60` overlay
- **AND** a pill badge SHALL read "Top-Rated Travel Agency 2025" with a
  MapPin icon
- **AND** the level-1 heading SHALL read "Discover Your Next Adventure"
  with "Adventure" rendered in a teal→yellow gradient
  (`bg-clip-text text-transparent`)
- **AND** the blurb SHALL describe expertly curated tours

#### Scenario: Hero CTAs

- **GIVEN** the hero is displayed
- **WHEN** the user views the CTA row
- **THEN** a primary "Explore Tours" link → `#tours` SHALL use the teal
  primary with a right-arrow icon and shadow
- **AND** a secondary "Watch Our Story" link → `#about` SHALL use a
  translucent glass style with a play icon

#### Scenario: Hero stats

- **GIVEN** the hero is displayed
- **WHEN** the user views the stats row
- **THEN** four stats SHALL show: 50+ Destinations, 200+ Tour Packages,
  15k+ Happy Travelers, 98% Satisfaction Rate
- **AND** each stat SHALL show a large bold number with an uppercase
  label

#### Scenario: Search widget

- **GIVEN** the hero is displayed
- **WHEN** the user views the bottom of the hero
- **THEN** a white rounded search card SHALL float over the hero and
  contain labeled fields: Destination (placeholder "Where to?"), Check
  In and Check Out (`type="date"`), and Travelers (select defaulting to
  "1 Traveler")
- **AND** submitting with an empty destination SHALL show the inline
  error "Please enter a destination" and no success message
- **AND** typing after the error SHALL clear it
- **AND** submitting with a destination SHALL show "Thanks! We will find
  the perfect tours for you."

### Requirement: Explore the World destinations grid

The system SHALL render an "Explore the World" section on a light-gray
background with a heading and a 6-card destinations grid.

#### Scenario: Destination cards

- **GIVEN** the page is rendered
- **WHEN** the destinations section is displayed
- **THEN** the heading SHALL read "Explore the World"
- **AND** six destination cards SHALL be shown: Bali (4.9 · 24 tours),
  Santorini (4.8 · 18), Machu Picchu (4.9 · 12), Tokyo (4.7 · 32),
  Maldives (4.9 · 15), Swiss Alps (4.8 · 20)
- **AND** each card SHALL show a 4:3 image, a star rating with tour
  count, the destination name, and a one-line blurb
- **AND** a "View all destinations" link SHALL appear below the grid

### Requirement: Unforgettable Experiences tours grid

The system SHALL render an "Unforgettable Experiences" section with a
"Featured Tours" eyebrow and a 4-card tours grid with pricing.

#### Scenario: Tour cards

- **GIVEN** the page is rendered
- **WHEN** the tours section is displayed
- **THEN** the section SHALL show the eyebrow "Featured Tours" and the
  heading "Unforgettable Experiences"
- **AND** four tour cards SHALL be shown: Bali Cultural Journey (7 days,
  4.9 (128), $1299 / ~~$1599~~), Greek Island Hopping (10 days, 4.8
  (96), $2199 / ~~$2499~~), Peru Discovery (8 days, 4.9 (74), $1899),
  Japan Explorer (12 days, 4.7 (156), $3499 / ~~$3999~~)
- **AND** each card SHALL show an image with a country chip, title,
  duration, star rating with review count, two highlight tags, a price
  row with a strikethrough original price where discounted, and a
  "View" outline button

### Requirement: Travel with Confidence features

The system SHALL render a "Travel with Confidence" section with six
feature cards (icon, title, description).

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** six features SHALL be shown: Safe & Secure Travel, Expert
  Local Guides, Curated Experiences, Best Price Guarantee, Flexible
  Booking, and 24/7 Support
- **AND** each feature SHALL include its supporting description (e.g.
  insurance + 24/7 emergency support; free cancellation up to 30 days
  before departure)

### Requirement: What Our Travelers Say testimonials

The system SHALL render a testimonials section wrapped in the scroll
reveal with a heading, an intro line, and three testimonial cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** the heading SHALL read "What Our Travelers Say"
- **AND** each card SHALL show a 5-star row, a quote, an initial avatar,
  a name, a role, and a "Traveled to <destination>" line
- **AND** the first card SHALL feature Sarah Mitchell — Adventure
  Traveler — Traveled to Bali, Indonesia

#### Scenario: Scroll reveal

- **GIVEN** the testimonials are wrapped in the reveal component
- **WHEN** the component mounts with IntersectionObserver available
- **THEN** the content SHALL start hidden (`opacity-0 translate-y-6`)
- **AND** once the observed element intersects, it SHALL become visible
  and the observer SHALL disconnect
- **AND** when IntersectionObserver is unavailable, the content SHALL be
  immediately visible

### Requirement: Ready for Your Next Adventure CTA

The system SHALL render a full-width photo CTA section with centered
content and a Contact Us button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** the section SHALL show a background photo (picsum
  `roamly-cta`) with a dark overlay and two yellow glow blobs
- **AND** the heading SHALL read "Ready for Your Next Adventure?"
- **AND** a "Contact Us" button SHALL link to
  `mailto:hello@roamly.example` with white background and teal text

### Requirement: Footer

The system SHALL render a dark footer with a brand column, three link
columns, a newsletter form, and a bottom bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** the brand column SHALL show the Mountain mark, "Roamly", and
  the blurb "Discover extraordinary destinations…"
- **AND** a Destinations column SHALL link Bali, Greece, Japan, and Peru
  to `#destinations`
- **AND** a Company column SHALL link About Us, Our Team, Careers, and
  Contact
- **AND** a Support column SHALL show the intro text, phone "(555)
  123-4567", `hello@roamly.example`, and "123 Explorer Avenue,
  Springfield"
- **AND** a Travel Inspiration column SHALL contain a newsletter with an
  email input ("Enter your email") and a Subscribe button
- **AND** the bottom bar SHALL read "© 2026 Roamly. All rights
  reserved." with Privacy Policy and Terms of Service links

#### Scenario: Newsletter submit

- **GIVEN** the footer newsletter is rendered
- **WHEN** the user submits an invalid email
- **THEN** the inline error "Please enter a valid email address." SHALL
  appear and no success message SHALL show
- **AND** when the user submits a valid email, the form SHALL be
  replaced by "Thanks for subscribing! Your first travel guide is on its
  way."

### Requirement: Cookie consent

The system SHALL render a fixed cookie-consent dialog that persists the
visitor's choice.

#### Scenario: Consent choices

- **GIVEN** no consent choice is stored
- **WHEN** the page renders
- **THEN** a dialog labelled "Cookie consent" SHALL be visible with
  Decline and Accept All buttons
- **AND** pressing Accept All SHALL store `roamly-cookie-consent` =
  "accepted" and dismiss the dialog
- **AND** pressing Decline SHALL store "declined" and dismiss the
  dialog

#### Scenario: Stored choice

- **GIVEN** `roamly-cookie-consent` is "accepted"
- **WHEN** the page renders
- **THEN** the dialog SHALL NOT be rendered

### Requirement: Accessibility and page composition

The system SHALL render a single-page composition with standard
accessibility features.

#### Scenario: Skip link and landmarks

- **GIVEN** the Roamly page is rendered
- **WHEN** the page loads
- **THEN** a "Skip to content" link SHALL be the first focusable element
  pointing at `#main`
- **AND** the page SHALL compose the navbar in the banner landmark, all
  sections inside `main#main`, and the footer in the contentinfo
  landmark

#### Scenario: Back to top

- **GIVEN** the page is scrolled past 300 px
- **WHEN** the user presses the back-to-top button
- **THEN** the button SHALL be visible and scrolling SHALL move to the
  top (`window.scrollTo({ top: 0, behavior: 'smooth' })`)
- **AND** the button SHALL start hidden before that threshold

#### Scenario: Full page render

- **GIVEN** the Roamly page is rendered
- **WHEN** the page loads
- **THEN** the document title SHALL be "Roamly — Travel Agency"
- **AND** sections SHALL render in the exact order: Navbar → Hero →
  Explore the World → Unforgettable Experiences → Travel with
  Confidence → What Our Travelers Say → Ready for Your Next Adventure →
  Footer
- **AND** the cookie banner and back-to-top button SHALL be present

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer. The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/roamly/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/roamly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Next.js port deltas

Documented deltas of this App-Router port vs the React twin
(`/root/free-react-templates/apps/roamly`):

1. `document.title = 'Roamly — Travel Agency'` effect → the `metadata`
   export in `src/app/layout.tsx` (static export has no runtime title
   effect); asserted in `layout.test.tsx`.
2. The twin's unguarded `window.localStorage` `useState` reads (Navbar
   `theme` — light is the DEFAULT, so the guard reads `typeof window !==
   'undefined' && getItem(DARK_KEY) === 'dark'`; CookieConsent
   `roamly-cookie-consent` — `typeof window !== 'undefined' && getItem(...)
   !== 'accepted'`) → guarded reads (static-export prerender runs in Node
   where `window` does not exist). The twin's `useEffect` already wrote
   the stored value on mount, so first paint keeps the light default
   exactly.
3. `App.tsx` / `main.tsx` / `index.html` → `src/app/page.tsx` +
   `src/app/layout.tsx` (the twin HAS a skip link and `main#main` —
   both kept 1:1); the Google Fonts `<link>`s (Inter 300–800) and the
   twin's pre-hydration dark-mode `<script>` (adds `.dark` only when
   `theme` is `'dark'`) move into the layout `<head>`; the
   title/description live in `metadata`.
4. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (app root + `packages/ui/src`); the `@theme` scales
   (primary teal, accent yellow, Inter `--font-sans`) and
   `@custom-variant dark` port unchanged.
5. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui`.
6. zod v4: `result.error.flatten().fieldErrors` →
   `z.flattenError(result.error).fieldErrors` (repo pattern);
   `z.string().email(...)` unchanged.
7. `'use client'` on exactly 6 components (Navbar, Hero, Footer,
   CookieConsent, BackToTop, Reveal) — Destinations, Tours, Features,
   Testimonials and CtaSection stay server components (the page imports
   the client `Reveal` around Testimonials, a legal server→client
   boundary).
8. No `next/navigation` / `next/link` — all navigation is plain anchors
   (`#tours`, `mailto:`, `tel:`, …), matching the twin.
9. `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
   via `metadata`); test-only — `Reveal`'s delay asserted on the inline
   `style.transitionDelay`, the `MockIntersectionObserver` methods take
   no unused parameters (repo eslint rule), and `page.test.tsx` clears
   `localStorage` + the root `.dark` class per render for
   determinism; `src/test/setup.ts` = jest-dom + the twin's in-memory
   Storage polyfill.

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-roamly`
- [x] TDD: tests written before components, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [x] `bash scripts/verify-app.sh roamly` passes (typecheck + lint +
      100% coverage tests + static-export build)
- [x] Fidelity: section order 1:1 with the twin (navbar → hero →
      destinations → tours → features → testimonials → CTA → footer);
      brand tokens from this spec (teal `#0d9488` primary, yellow
      `#eab308` gradient accent, gray scale, Inter 300–800, `rounded-lg`
      CTAs, `aspect-[4/3]` destination images) in `@theme`
- [x] Light-first dark mode: `.dark` off by default, persisted via
      `theme` ("dark"/"light") with a pre-hydration bootstrap script
- [x] Search widget + newsletter validate client-side with inline
      error/success states; "Adventure" gradient word uses
      `bg-clip-text`/`text-transparent` with `from-primary-600
      to-accent-500`
- [x] Images are picsum placeholders (never copied assets); icons from
      lucide-react; no new dependencies
- [x] `bash scripts/verify-app.sh roamly` green; gates recorded in
      PIPELINE.md
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and the
      commit
