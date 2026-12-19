# Template: Movere (Transportation / Moving Company)

## Purpose

Movere is a single-page moving-company landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "SwiftMove" website template design
(source: https://colorlib.com/wp/template/swiftmove/, slug `swiftmove`;
"Astro" + "Tailwind CSS" + "Transportation" categories), built under a
DIFFERENT name (Movere — Latin: "to move") per the monorepo naming
mandate, with the monorepo stack: Next.js App Router + static export
(`output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript strict.

This spec is the Next.js port of the finished React twin
(`free-react-templates/openspec/specs/template-movere/spec.md`,
implementation at `/root/free-react-templates/apps/movere`): same design,
same copy, same sections — the App-Router deltas are documented in the
"Next.js port deltas" section below.

## Design reference (replication findings)

- **Original:** ColorLib "SwiftMove" — moving & relocation company
  landing template. The demo's internal brand is "SwiftMove"; the
  recreation brands itself **Movere** instead, keeping the same section
  structure and copy kinds. The TEMPLATES.md screenshot
  (`swiftmove-template-1771943964825.jpg`) matches the design: white
  hero with a soft blue gradient, blue/white palette with orange CTA,
  stats row, moving-crew photo.
- **Visual design:** clean, modern, corporate yet approachable; white
  hero with a soft blue gradient (from-primary-50 to white), **blue
  primary** (#2563eb) + **orange accent** (#f97316) two-tone brand
  system; headline second line rendered as a blue→orange text gradient
  with a typewriter word rotation; pill badges with soft blue
  backgrounds; sticky translucent white navbar; stats row under the hero
  CTAs; light alternating sections (gray-50/white); gradient blue CTA
  band (primary-600 → primary-800); dark gray-900 footer. Full dark
  mode via `.dark` variants throughout.
- **Section order (1:1, 12 sections):**
  1. **Navbar** (sticky white/95 backdrop-blur, border-b, h-16 lg:h-20):
     Truck tile + "Movere" wordmark → `#home`; links About (`#about`),
     Services (`#services`), How It Works (`#how-it-works`), Areas
     (`#areas`), Pricing (`#pricing`), Testimonials (`#testimonials`),
     Quote (`#quote`), Contact (`#contact`); Moon/Sun dark-mode toggle
     persisting `movere-dark`; "Free Quote" pill → `#quote`; hamburger →
     `#mobile-menu` closing on Escape / link / CTA.
  2. **Hero** (`#home`, `bg-gradient-to-b from-primary-50 to-white`):
     pill badge "Licensed & Insured in All 50 States" (check icon), h1
     "Moving Made" + typewriter span rotating ["Fast & Reliable",
     "Safe & Secure", "Smooth & Easy"] in a blue→orange text gradient,
     blurb, CTAs "Get Free Quote" (blue solid, rounded-full) + "Call
     (555) 890-1234" (white outline, `tel:`), stats row (25,000+ Moves
     Completed, 98% Satisfaction Rate, 15+ Years Experience, Same-Day
     Available); right side: moving-crew photo (picsum `movere-1`) with
     "Fully Insured / All belongings protected" floating badge;
     decorative blurred circles (primary-200/50, accent-200/30).
  3. **StatsBand** (`#about`, `border-y border-gray-200 bg-gray-50`):
     4 count-up counters (25000+ Successful Moves, 98% On-Time Rate,
     120+ Trucks & Vehicles, 15+ Years Experience) with animated
     count-up on scroll (IntersectionObserver + rAF, no-observer
     fallback).
  4. **Services** (`#services`, `bg-gray-50`): "Moving Solutions for
     Every Need" — 6 Reveal-wrapped cards (Local Moving, Long Distance,
     Commercial Moving, Packing Services, Storage Solutions, Specialty
     Items), each icon + title + blurb.
  5. **How It Works** (`#how-it-works`, `bg-white`): "Your Move in 4
     Easy Steps" — numbered steps 01 Request a Quote, 02 Schedule Your
     Move, 03 We Handle Everything, 04 Welcome Home.
  6. **Service Areas** (`#areas`, `bg-gray-50`): "We Move You Anywhere"
     — two columns: Local Moves (Chicago Metro, Milwaukee,
     Indianapolis, Detroit, St. Louis, Minneapolis — ~hr drive each) and
     Long Distance (Chicago to New York / Los Angeles / Dallas / Denver
     / Atlanta / Miami — ~miles each).
  7. **Pricing** (`#pricing`, `bg-white`): "Transparent, Honest
     Pricing" — 3 tiers: Studio / 1BR from $299, 2-3 Bedrooms from $599
     ("Most Popular" — ring-2 ring-primary-600 + floating pill badge),
     4+ Bedrooms from $999; each with feature list + "Get Exact Quote"
     (the popular tier's button is accent orange); disclaimer line
     under.
  8. **Testimonials** (`#testimonials`, `bg-gray-50`): "Trusted by
     Thousands of Families" — carousel (6 slides: Jennifer Martinez,
     Robert Chen, Amanda Foster, Brian & Kelly Adams, Patricia Nguyen,
     David Hoffman) with quote, initials avatar, name, move-type label;
     prev/next arrows + dot indicators (wrapping both ways).
  9. **QuoteForm** (`#quote`, `bg-white`): "Get Your Free Moving Quote"
     — fields Full Name*, Email*, Phone, Move Date (date picker),
     Moving From*, Moving To*, Home Size select (Studio / 1 Bedroom /
     2-3 Bedrooms / 4+ Bedrooms), checkboxes (Packing & Unpacking,
     Storage, Piano / Specialty Items), Additional Details textarea,
     zod-validated "Get Free Quote" submit → per-field errors then
     "Quote Request Received" confirmation panel; sidebar column with
     "Why Choose Movere?" (4 reasons), "Prefer to Call?" (555)
     890-1234, Business Hours.
  10. **Faq** (`#faq`, `bg-white`): "Frequently Asked Questions" — 5
      single-open accordion items (`aria-expanded` / `aria-controls`,
      first open, ChevronDown rotates).
  11. **CtaBand** (`bg-gradient-to-br from-primary-600 to-primary-800`):
      "Ready to Make Your Move?" + "Get Free Quote" → `#quote` / "Call
      Now" (`tel:`) buttons; decorative blurred circles.
  12. **Footer** (`#contact`, `bg-gray-900 text-gray-300`): brand tile +
      "Movere" + blurb + address/phone/email + 4 inline-SVG socials +
      SERVICES / COMPANY / SUPPORT link columns + legal row (Privacy
      Policy, Terms of Service, Style Guide) + copyright "© 2026
      Movere." + Component Dock credit.
- **Design tokens:**
  - **primary (blue) scale** — #eff6ff (50), #dbeafe (100), #bfdbfe
    (200), #93c5fd (300), #60a5fa (400), #3b82f6 (500), **#2563eb (600)**
    , #1d4ed8 (700), #1e40af (800), #1e3a8a (900), #172554 (950).
  - **accent (orange) scale** — #fff7ed (50), #ffedd5 (100), #fed7aa
    (200), #fdba74 (300), #fb923c (400), **#f97316 (500)**, #ea580c
    (600), #c2410c (700), #9a3412 (800), #7c2d12 (900).
  - **Headline gradient:** `.text-gradient` =
    `linear-gradient(to right in oklab, #2563eb, #f97316)` with
    background-clip: text.
  - Neutrals: the Tailwind gray scale (#f9fafb … #030712).
  - Font: **"Outfit"** (`--font-sans`, weights 300–800) via one Google
    Fonts stylesheet link.
  - Shapes: rounded-lg buttons, rounded-xl/2xl cards, rounded-full
    pills, featured pricing card `ring-2 ring-primary-600`, alternating
    `bg-gray-50`/white sections `py-20 lg:py-28`, container
    `mx-auto max-w-7xl px-4 lg:px-8`.
  - Dark mode: `.dark` class toggled on `<html>`, class-based
    `@custom-variant dark`, persisted per repo pattern.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/movere-<n>/<w>/<h>`); icons → lucide-react
  (Truck, BadgeCheck, Phone, ShieldCheck, ArrowRight, Check,
  CheckCircle2, Clock, Mail, MapPin, Boxes, Building2, Piano, Route,
  Warehouse, Star-free set, ChevronDown, ChevronLeft, ChevronRight,
  Menu, Moon, Sun, Quote); Outfit via Google Fonts; repo-standard
  Navbar + Footer chrome. Brand text renames "SwiftMove" → "Movere"
  everywhere (logo wordmark, "Why Choose Movere?", social aria-labels).

Movere lives in `apps/movere` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Movere",
anchor links to the page's sections, a "Free Quote" button, a mobile
hamburger menu, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Movere page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Movere" and links to at
  least Services, How It Works, Pricing, and Quote
- **AND** the navbar SHALL show a "Free Quote" button and a dark-mode
  toggle button
- **AND** the hamburger SHALL toggle `aria-expanded` and control
  `#mobile-menu`

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the preference SHALL persist under the localStorage key
  `movere-dark` (`'1'` / `'0'`)
- **AND** the toggle SHALL reflect the current mode (Sun when dark,
  Moon otherwise)

#### Scenario: Mobile menu closes

- **GIVEN** the mobile menu is open
- **WHEN** the user presses Escape, follows a menu link, or activates
  the "Free Quote" CTA
- **THEN** the menu SHALL close (`aria-expanded` back to `false`)

### Requirement: Hero section

The system SHALL render a full-width hero with a badge, headline with a
rotating word, call-to-action buttons, a stats row, and a moving-crew
photo.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a pill badge reading "Licensed & Insured in
  All 50 States"
- **AND** it SHALL contain a level-1 heading starting "Moving Made"
  whose second span rotates through "Fast & Reliable", "Safe & Secure"
  and "Smooth & Easy" on a 2600 ms interval
- **AND** it SHALL show "Get Free Quote" and "Call (555) 890-1234"
  buttons (the call button a `tel:` anchor)
- **AND** it SHALL show a stats row with four statistics (25,000+ moves
  completed, 98% satisfaction rate, 15+ years experience, Same-Day
  availability)
- **AND** it SHALL show the seeded moving-crew photo with the "Fully
  Insured" floating badge

#### Scenario: Rotation cleanup

- **GIVEN** the hero is mounted
- **WHEN** the component unmounts
- **THEN** the rotation interval SHALL be cleared (no throw on
  advancing timers after unmount)

### Requirement: About stats band

The system SHALL render an about band with four animated counters.

#### Scenario: Counters content

- **GIVEN** the page is rendered
- **WHEN** the about band is displayed
- **THEN** it SHALL show four statistics (25000+ Successful Moves, 98%
  On-Time Rate, 120+ Trucks & Vehicles, 15+ Years Experience)

#### Scenario: Count-up behaviour

- **GIVEN** the band is rendered with `IntersectionObserver` available
- **WHEN** a stat scrolls into view
- **THEN** its value SHALL animate from 0 to the target over ~1200 ms
  via requestAnimationFrame
- **AND** a second intersection SHALL NOT restart the animation
- **AND** observers SHALL disconnect on unmount
- **AND** with no `IntersectionObserver` (jsdom) the final values SHALL
  render immediately

### Requirement: Services section

The system SHALL render a services section with six cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Moving Solutions for Every Need"
- **AND** it SHALL show cards for Local Moving, Long Distance,
  Commercial Moving, Packing Services, Storage Solutions, and Specialty
  Items

### Requirement: How It Works section

The system SHALL render a four-step "How It Works" section.

#### Scenario: Steps content

- **GIVEN** the page is rendered
- **WHEN** the how-it-works section is displayed
- **THEN** it SHALL contain a heading "Your Move in 4 Easy Steps"
- **AND** it SHALL show numbered steps 01 Request a Quote, 02 Schedule
  Your Move, 03 We Handle Everything, and 04 Welcome Home

### Requirement: Service Areas section

The system SHALL render a service areas section with local and
long-distance destination lists.

#### Scenario: Areas content

- **GIVEN** the page is rendered
- **WHEN** the areas section is displayed
- **THEN** it SHALL contain a heading "We Move You Anywhere"
- **AND** it SHALL show a Local Moves list with at least three city
  entries and drive times
- **AND** it SHALL show a Long Distance list with at least three routes
  and mileages

### Requirement: Pricing section

The system SHALL render a pricing section with three tiers.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Transparent, Honest Pricing"
- **AND** it SHALL show tiers for Studio / 1BR, 2-3 Bedrooms, and 4+
  Bedrooms with prices $299, $599, and $999
- **AND** the 2-3 Bedrooms tier SHALL be highlighted as "Most Popular"
  (ring-2 ring-primary-600 + floating pill badge)
- **AND** all three tiers SHALL show a "Get Exact Quote" link to
  `#quote`

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with six quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Trusted by Thousands of Families"
- **AND** it SHALL show six testimonial quotes with author names and
  move-type labels

#### Scenario: Carousel navigation

- **GIVEN** the testimonials section is displayed
- **WHEN** the user activates the next/previous control or a dot
  indicator
- **THEN** the displayed testimonial SHALL change to the adjacent slide
- **AND** next from the last slide SHALL wrap to the first, and
  previous from the first SHALL wrap to the last

### Requirement: Quote form section

The system SHALL render a quote form with contact fields, move details,
and service checkboxes, validated before submission.

#### Scenario: Quote form content

- **GIVEN** the page is rendered
- **WHEN** the quote section is displayed
- **THEN** it SHALL contain a heading "Get Your Free Moving Quote"
- **AND** it SHALL show required fields for Full Name, Email, Moving
  From, and Moving To plus Phone, Move Date, Home Size select and
  service checkboxes (Packing & Unpacking, Storage, Piano / Specialty
  Items)
- **AND** it SHALL show a "Get Free Quote" submit button and a sidebar
  with "Why Choose Movere?", "Prefer to Call?" and "Business Hours"

#### Scenario: Validation and confirmation

- **GIVEN** the quote form is submitted with invalid required fields
- **WHEN** submission is prevented by zod validation
- **THEN** per-field errors SHALL render ("Please enter your full
  name", "Please enter a valid email", "Please enter a pickup
  location", "Please enter a destination")
- **AND** correcting a field SHALL clear its error
- **GIVEN** the form is filled validly
- **WHEN** it is submitted
- **THEN** a "Quote Request Received" confirmation SHALL replace the
  form with the entered name in the message

### Requirement: FAQ section

The system SHALL render an FAQ section with accordion items that expand
on activation.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show five question items with the first open

#### Scenario: Expand answer

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question item
- **THEN** that item's answer SHALL be revealed and `aria-expanded`
  set true
- **AND** activating it again SHALL collapse it, and opening another
  item SHALL close the currently open one (single-open accordion)

### Requirement: Call to action

The system SHALL render a closing CTA band with a headline and two
buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Ready to Make Your Move?"
- **AND** it SHALL show "Get Free Quote" → `#quote` and "Call Now"
  (`tel:`) buttons

### Requirement: Footer

The system SHALL render a footer with link columns, contact details,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (SERVICES, COMPANY, SUPPORT) and
  a copyright line "© 2026 Movere. All rights reserved."
- **AND** it SHALL show the phone number, email address, and street
  address
- **AND** it SHALL show four social links labelled "Movere on {network}"
  and the legal links (Privacy Policy, Terms of Service, Style Guide)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, a skip link, and a document title.

#### Scenario: Full page render

- **GIVEN** the Movere app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark `#main`, and the Footer in the
  contentinfo landmark
- **AND** it SHALL provide a "Skip to content" link to `#main`
- **AND** the level-2 headings in main SHALL appear in the order:
  "Moving Solutions for Every Need", "Your Move in 4 Easy Steps", "We
  Move You Anywhere", "Transparent, Honest Pricing", "Trusted by
  Thousands of Families", "Get Your Free Moving Quote", "Frequently
  Asked Questions", "Ready to Make Your Move?"
- **AND** the document title SHALL be "Movere — Moving Company
  Template" (via the `metadata` export)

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
under `apps/movere/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/movere/` (excluding `node_modules`,
  `.next`, `out`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Next.js port deltas

Documented deltas of this App-Router port vs the React twin
(`/root/free-react-templates/apps/movere`):

1. `document.title = 'Movere — Moving Company Template'` effect → the
   `metadata` export in `src/app/layout.tsx` (static export has no
   runtime title effect); asserted in `layout.test.tsx`.
2. The twin's unguarded `window.localStorage.getItem(DARK_KEY)`
   `useState` read in `Navbar` → a `typeof window` guard (static-export
   prerender runs in Node); hydration still restores the persisted
   preference.
3. `App.tsx` + `main.tsx` → `src/app/page.tsx` + `src/app/layout.tsx`
   (the twin HAS a skip link and `main#main` — both kept 1:1).
4. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (app root + `packages/ui/src`).
5. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui`.
6. `'use client'` on exactly 7 components (Navbar, Hero, StatsBand,
   Reveal, Testimonials, QuoteForm, Faq); Services, HowItWorks,
   ServiceAreas, Pricing, CtaBand and Footer stay server components
   (they import the client `Reveal` / `ButtonLink` / `Badge`, a legal
   server→client boundary).
7. zod v4 in this repo: `result.error.flatten()` →
   `z.flattenError(result.error)` (matching `apps/canter`).
8. No `next/navigation` / `next/link` usage (all plain anchors,
   `tel:` included).
9. `App.test.tsx` → `src/app/page.test.tsx` + `src/app/layout.test.tsx`
   (title asserted via `metadata`); `page.test.tsx` clears
   `localStorage` + the root `.dark` class per render for determinism.
10. Test-only: `Reveal`'s delay is asserted on the inline
    `style.transitionDelay` (`'200ms'`) because jsdom's computed style
    normalizes `200ms` → `0.2s`; `src/test/setup.ts` = jest-dom + the
    twin's in-memory Storage polyfill.

## Verification checklist

- [x] Section structure + order matches the source 1:1 (12 sections
      above)
- [x] Brand blue scale in `@theme` (primary-600 #2563eb) + accent
      orange scale (accent-500 #f97316), used via Tailwind classes;
      headline text-gradient #2563eb → #f97316
- [x] Outfit (300–800) loaded via one Google Fonts stylesheet link in
      the root layout
- [x] Rounded buttons (rounded-lg / rounded-full pills), rounded-2xl
      cards, featured pricing card ring-2 ring-primary-600, alternating
      gray-50/white sections, gradient CTA band, gray-900 footer
- [x] Dark-mode toggle persists (`movere-dark`, `typeof window`-guarded
      restore + unmount cleanup); dark sections gray-900/950
- [x] No copied assets: picsum.photos/seed/movere-<n> placeholders,
      lucide-react icons (socials via inline SVG per repo pattern)
- [x] Brand renamed "SwiftMove" → "Movere" everywhere; document title
      "Movere — Moving Company Template" via `metadata`
- [x] `bash scripts/verify-app.sh movere` green: typecheck + lint +
      vitest 100% coverage + build
- [x] Uses packages/ui (Button, ButtonLink, Badge, cn) — knip-safe
- [x] Spec validated: `npx openspec validate --specs`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Movere" and
      links
- [x] Hero section — it SHALL contain a pill badge reading "Licensed &
      Insured in All 50 States"
- [x] About stats band — it SHALL show four statistics (25000+
      Successful Moves, 98% On-Time Rate, 120+ Trucks & Vehicles, 15+
      Years Experience)
- [x] Services section — it SHALL contain a heading "Moving Solutions
      for Every Need"
- [x] How It Works section — it SHALL contain a heading "Your Move in 4
      Easy Steps"
- [x] Service Areas section — it SHALL contain a heading "We Move You
      Anywhere"
- [x] Pricing section — it SHALL contain a heading "Transparent, Honest
      Pricing"
- [x] Testimonials section — it SHALL contain a heading "Trusted by
      Thousands of Families"
- [x] Quote form section — it SHALL contain a heading "Get Your Free
      Moving Quote"
- [x] FAQ section — it SHALL contain a heading "Frequently Asked
      Questions"
- [x] Call to action — it SHALL contain a heading "Ready to Make Your
      Move?"
- [x] Footer — it SHALL show link columns (SERVICES, COMPANY, SUPPORT)
      and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the
      banner landmark, all sections in main, the Footer in contentinfo,
      and the title "Movere — Moving Company Template"
