# Template: Coverly (Insurance Template)

## Purpose

Coverly is a single-page insurance company landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
free "Shieldguard" website template design
(source: https://colorlib.com/wp/template/shieldguard/), built under a
DIFFERENT name (Coverly — coverage, made personal) per the monorepo naming
mandate, with the monorepo stack: Next.js App Router + static export
(`output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript. The
React/Vite pipeline's `apps/coverly` is the primary implementation
reference: this port follows it section-for-section, with the App Router
deltas documented below and in `PIPELINE.md`.

## Design reference (replication findings)

- **Original:** ColorLib "Shieldguard" — insurance company landing template
  (source: https://colorlib.com/wp/template/shieldguard/; TEMPLATES.md item
  "Shieldguard", categories Astro / Finance / Tailwind Css).
- **Preview DOM analyzed (React prep):** the ColorLib preview portal hosts
  the demo at `https://preview.colorlib.com/theme/shieldguard/` (HTTP 200,
  ~79 KB HTML + `/_astro/Base.*.css` ~63 KB parsed for tokens); the
  TEMPLATES.md screenshot (`shieldguard-template-1771943902281.jpg`) is the
  visual reference: airy white-to-ice-blue hero, corporate blue (#2563eb)
  primary + vibrant green (#16a34a) accent, no photography (typography +
  icons/badges), dark navy-gray footer. ⚠️ The React `apps/coverly` was
  built from the earlier Cloudflare-Pages mirror's tokens, so this port
  follows the React twin 1:1 (that is the binding rule for this pipeline).
- **Section order (1:1, from the React twin):**
  1. Navbar (`header`, sticky, `bg-white/80` + `backdrop-blur-lg`):
     rounded `bg-primary-600` Shield-icon mark + "ShieldGuard" wordmark →
     `#home`; links About → `#home`, Coverage → `#coverage`, Why Us →
     `#why-us`, Process → `#process`, Testimonials → `#testimonials`,
     Pricing → `#calculator`, Blog → `#faq`, FAQ → `#faq`, Services →
     `#coverage`, Contact → `#contact`; Moon/Sun dark-mode toggle
     persisting `coverly-theme`; "Get a Quote" pill → `#contact` (sm+);
     hamburger → mobile drawer closing on link / CTA.
  2. Hero (`section#home`, `bg-gradient-to-b from-primary-50 to-white`):
     pill badge "Trusted by 50,000+ Families", H1 "Protection You Can
     <Typewriter>" where the tail is a `text-gradient` span cycling
     ["Count On", "Depend On", "Trust In", "Rely On"] character-by-character,
     blurb, CTAs "Get Free Quote" (`rounded-lg`, `shadow-lg
shadow-primary-600/25`) + "Call (555) 567-8901" (bordered white),
     stats row (50,000+ Clients Protected, 98% Claim Approval, A+ AM Best
     Rating, 24/7 Support Available), 3 green trust badges (BBB
     Accredited, AM Best Rated, Licensed in 50 States).
  3. Stats band (`section` aria-label "Key numbers", `border-y
border-gray-200 bg-gray-50`): 4 animated counters — $2.5M+ Claims
     Paid, 50K+ Active Policies, 99% Claims Approval, 30+ Years Trusted —
     count up from 0 via `requestAnimationFrame` when they intersect
     (IntersectionObserver), instant final value when the observer is
     unavailable (jsdom).
  4. Coverage (`section#coverage`, `bg-gray-50`): kicker pill "Coverage
     Options", h2 "Insurance for Every Need", blurb, 6 cards (Auto, Home,
     Life, Health, Business, Umbrella) each with icon, blurb and "Learn
     More" → `#contact`.
  5. Why Us (`section#why-us`, white): kicker "Why ShieldGuard", h2 "The
     Smart Choice for Coverage", 4 accent-icon cards (Save Up to 35%,
     Claims in 24 Hours, Personal Advisors, Digital First).
  6. Process (`section#process`, `bg-gray-50`): kicker "How It Works", h2
     "Getting Covered is Easy", 3 numbered steps (01 Get a Quote, 02
     Choose Your Plan, 03 You're Covered).
  7. Calculator (`section#calculator`, white): GREEN accent kicker pill
     "Savings", h2 "See How Much You Could Save", form — Coverage Type
     select (Auto/Home/Life/Health), Current Monthly Premium ($) number
     input, Age Range select (18-25 … 65+), "Calculate Savings" accent
     `Button` — invalid/empty premium → `role="alert"` error; valid →
     `role="status"` panel "Estimated Annual Savings / Up to $N/year"
     (~20% of the annual premium rounded to the nearest $10) + the
     illustration disclaimer.
  8. Testimonials (`section#testimonials`, `bg-gray-50`): kicker
     "Testimonials", h2 "What Our Clients Say", blurb, 3-of-6 quote
     carousel (figures with initials avatar + name + role) with round
     prev/next buttons and a "N / 4" page indicator that wraps both ways.
  9. FAQ (`section#faq`, white): kicker "FAQ", h2 "Common Questions", 6
     `h3 > button` accordions (`aria-expanded`, first open, ChevronDown
     `rotate-180`), single-open, answer rendered only while open.
  10. Contact (`section#contact`, `bg-gray-50`): kicker "Get Started", h2
      "Request Your Free Quote", blurb; form (Full Name, Email Address,
      Phone Number, Coverage Type select incl. Umbrella/Other, Message,
      accent "Request Free Quote" submit) — 3 `role="alert"` errors on
      invalid submit (name, email pattern, message) → success panel
      "Request received! … Thanks, {name}!"; Contact Information card
      (Phone (555) 567-8901, Email info@shieldguard.com, Office Hours
      Mon-Fri 8am-6pm / Sat 9am-1pm) + "Licensed in All 50 States" note.
  11. Footer (`footer` `bg-gray-900`): ShieldGuard brand → `#home` +
      blurb, Coverage / Resources / Company / Contact Us blocks, "©
      {year} ShieldGuard. All rights reserved." + Privacy Policy / Terms
      of Service / Style Guide → `#home`, Component Dock credit line.
- **Design tokens (from the React twin's `src/index.css`):** primary blue
  scale `#eff6ff` … `#172554` (600 `#2563eb`, 700 `#1d4ed8`), accent green
  scale `#f0fdf4` … `#052e16` (600 `#16a34a`, 700 `#15803d`), Tailwind
  gray neutrals (#f9fafb … #030712), font **Manrope** (`--font-sans`), CTAs
  `rounded-lg` (NOT pill) with `shadow-lg shadow-primary-600/25`, kicker
  pills `rounded-full bg-primary-100`, cards `rounded-2xl`, alternating
  white / `bg-gray-50` sections with `py-20 lg:py-28`, full `dark:`
  variants, `.text-gradient` = `linear-gradient(to right,
var(--color-primary-600), var(--color-accent-600))` clipped to text.
- **Recreation decisions:** no photography in the reference — icon/badge
  driven; icons from lucide-react; shared components from `packages/ui`
  (`Button`, `cn`); Manrope via Google Fonts; repo-standard dark toggle.

Coverly lives in `apps/coverly` and uses shared components from
`packages/ui` (Button, cn).

## Next.js port deltas (vs the React/Vite twin)

- `document.title` effect (`'Coverly — Insurance Template'`) → `metadata`
  export in `src/app/layout.tsx` (static export has no runtime title
  effect); meta description written for this port.
- The twin's unguarded `window.localStorage.getItem('coverly-theme')`
  `useState` initializer → a `typeof window !== 'undefined' &&` guard:
  static-export prerender runs in Node where `window` does not exist
  (browser behaviour — restore the persisted preference — identical).
- `src/App.tsx` + `src/main.tsx` → `src/app/page.tsx` +
  `src/app/layout.tsx` (skip link + `id="main"` moved onto `<main>`,
  Google Fonts `<link>`s in the layout head).
- `src/index.css` → `src/app/globals.css`, plus `@source` lines pointing
  at the app root and `packages/ui/src` (Tailwind 4 only auto-scans within
  the app folder).
- ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`.
- `'use client'` on exactly seven components: `Navbar`, `Typewriter`
  (timers), `StatsBand` (IntersectionObserver + rAF), `Calculator`,
  `Testimonials`, `Faq`, `Contact` — i.e. every component with hooks,
  timers or form handlers. `Hero`, `Coverage`, `WhyUs`, `Process` and
  `Footer` stay server components (static markup only; `Footer`'s
  `new Date().getFullYear()` is evaluated at build time inside the static
  export).
- No router: all navigation is plain `#section` anchors — neither
  `react-router` nor `next/link`/`next/navigation` is needed.
- Test-only: the page/layout tests assert the `metadata` title instead of
  `document.title`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name,
anchor links to the page's sections, a "Get a Quote" button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Coverly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "ShieldGuard" and links to
  Coverage, Why Us, Process, Testimonials, FAQ, and Contact
- **AND** the navbar SHALL show a "Get a Quote" button and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the preference SHALL be persisted to `coverly-theme` in
  `localStorage` with a `typeof window`-guarded initial read
- **AND** the root SHALL lose the `.dark` class on unmount

#### Scenario: Mobile navigation

- **GIVEN** the page is rendered at a mobile viewport
- **WHEN** the user presses the hamburger toggle
- **THEN** a navigation drawer SHALL open with the same links and a "Get a
  Quote" button, and the toggle SHALL reflect the state via
  `aria-expanded`
- **AND** following a link or the "Get a Quote" CTA inside the drawer
  SHALL close it

### Requirement: Hero section

The system SHALL render a hero with a trust badge, a headline with a
gradient typewriter tail, a blurb, two call-to-action buttons, a stats
row, and trust badges.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a badge "Trusted by 50,000+ Families"
- **AND** it SHALL contain a level-1 heading that starts "Protection You
  Can" and whose typewriter tail renders the first word "Count On" on
  first paint and cycles through Depend On / Trust In / Rely On
- **AND** it SHALL show a "Get Free Quote" button and a "Call (555)
  567-8901" link

#### Scenario: Hero stats and trust badges

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the stats "50,000+ Clients Protected", "98%
  Claim Approval", "A+ AM Best Rating", and "24/7 Support Available"
- **AND** it SHALL show the badges "BBB Accredited", "AM Best Rated", and
  "Licensed in 50 States"

#### Scenario: Typewriter cycling

- **GIVEN** the hero is displayed with fake timers
- **WHEN** typing/holding/deleting timers advance
- **THEN** the tail SHALL type each word character-by-character, hold it,
  delete it and move to the next word, wrapping to the first word
- **AND** rendering with an empty word list SHALL be safe (no throw)

### Requirement: Stats band

The system SHALL render a stats band with four counters that animate from
zero when scrolled into view.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the labels Claims Paid, Active Policies, Claims
  Approval, and Years Trusted with the values $2.5M+, 50K+, 99% and 30+

#### Scenario: Counter animation

- **GIVEN** the stats band is rendered where `IntersectionObserver` is
  unavailable
- **WHEN** the counters render
- **THEN** they SHALL show their final values immediately (jsdom
  fallback)
- **GIVEN** an `IntersectionObserver` reports an entry intersecting
- **WHEN** animation frames advance
- **THEN** the counters SHALL count up to their final values
- **AND** when nothing intersects the counters SHALL stay at zero

### Requirement: Coverage section

The system SHALL render a coverage section with six insurance cards.

#### Scenario: Coverage content

- **GIVEN** the page is rendered
- **WHEN** the coverage section is displayed
- **THEN** it SHALL contain a heading "Insurance for Every Need"
- **AND** it SHALL show cards for Auto, Home, Life, Health, Business, and
  Umbrella insurance, each with a "Learn More" link

### Requirement: Why us section

The system SHALL render a why-us section with four value cards.

#### Scenario: Why us content

- **GIVEN** the page is rendered
- **WHEN** the why-us section is displayed
- **THEN** it SHALL contain a heading "The Smart Choice for Coverage"
- **AND** it SHALL show cards for "Save Up to 35%", "Claims in 24
  Hours", "Personal Advisors", and "Digital First"

### Requirement: Process section

The system SHALL render a process section with three steps.

#### Scenario: Process content

- **GIVEN** the page is rendered
- **WHEN** the process section is displayed
- **THEN** it SHALL contain a heading "Getting Covered is Easy"
- **AND** it SHALL show the steps Get a Quote, Choose Your Plan, and
  You're Covered with the numbers 01, 02, 03

### Requirement: Savings calculator

The system SHALL render a savings calculator that reveals an estimate when
activated and validates the premium input.

#### Scenario: Calculator content

- **GIVEN** the page is rendered
- **WHEN** the calculator section is displayed
- **THEN** it SHALL contain a heading "See How Much You Could Save"
- **AND** it SHALL show a Coverage Type select, a premium input, an Age
  Range select, and a "Calculate Savings" button under the green "Savings"
  kicker

#### Scenario: Invalid submission

- **GIVEN** the calculator is displayed
- **WHEN** the user presses "Calculate Savings" without a positive premium
- **THEN** a `role="alert"` error SHALL appear and no estimate SHALL be
  shown

#### Scenario: Calculate savings

- **GIVEN** the calculator is displayed
- **WHEN** the user enters a valid monthly premium and presses "Calculate
  Savings"
- **THEN** the section SHALL reveal "Estimated Annual Savings" with the
  computed "Up to $N/year" value and the illustration disclaimer in a
  `role="status"` panel

### Requirement: Testimonials section

The system SHALL render a testimonials section with a paginated carousel
of six quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Clients Say"
- **AND** it SHALL show three quote figures at a time with author names
  and a "1 / 4" page indicator

#### Scenario: Carousel paging

- **GIVEN** the testimonials section is displayed
- **WHEN** the user presses "Next testimonials"
- **THEN** the page SHALL advance and wrap from the last page to the
  first
- **AND** pressing "Previous testimonials" from the first page SHALL wrap
  to the last page

### Requirement: FAQ section

The system SHALL render an FAQ section with accordion items that expand on
activation.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Common Questions"
- **AND** it SHALL show six question items with `aria-expanded`, the
  first one open

#### Scenario: Expand answer

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question item
- **THEN** the item's answer SHALL be revealed, the previous item SHALL
  collapse (single-open), and activating the open item SHALL collapse it

### Requirement: Contact section

The system SHALL render a contact section with a validated quote form and
contact information.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Request Your Free Quote"
- **AND** it SHALL show a form with name, email, phone, coverage type, and
  message fields and a "Request Free Quote" submit button
- **AND** it SHALL show the phone number (555) 567-8901, the email
  info@shieldguard.com, the office hours, and the "Licensed in All 50
  States" note

#### Scenario: Validation errors

- **GIVEN** the contact form is displayed
- **WHEN** the user submits it empty
- **THEN** three `role="alert"` errors SHALL appear (name, email,
  message) and the success panel SHALL NOT show

#### Scenario: Successful submission

- **GIVEN** the contact form is displayed
- **WHEN** the user fills it in validly and submits
- **THEN** the form SHALL be replaced by the "Request received!"
  confirmation greeting the user by name

### Requirement: Footer

The system SHALL render a dark footer with link columns, contact details,
and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Coverage, Resources, and Company link columns
  plus Contact Us and a copyright line
- **AND** it SHALL show a phone number and an email address
- **AND** it SHALL show the legal links Privacy Policy, Terms of Service,
  and Style Guide

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Coverly app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark (`id="main"` behind a skip link), and the
  Footer in the contentinfo landmark
- **AND** the document title SHALL be "Coverly — Insurance Template"
  (via the `metadata` export)

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the `main` landmark's sections are listed
- **THEN** their ids SHALL be, in order: `home`, null (stats band),
  `coverage`, `why-us`, `process`, `calculator`, `testimonials`, `faq`,
  `contact`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer. The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/coverly/` may contain "ColorLib"/"Colorlib" or a colorlib.com
URL — code, comments, CSS, markup, metadata and filenames included.
Provenance lives only in this spec, `TEMPLATES.md` and the commit/PR text;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead. (The brand name
"ShieldGuard" is the site's own name in the React twin and is ported 1:1
— it is not a provenance string; the forbidden token is the source site's
name/domain.)

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/coverly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-coverly`
- [x] `scripts/verify-app.sh coverly` passes: typecheck + lint + vitest
      with 100% coverage + static-export build
- [x] Section order matches the React twin 1:1 (navbar, hero, stats band,
      coverage, why us, process, calculator, testimonials, faq, contact,
      footer)
- [x] Design tokens in `@theme`: primary blue `#2563eb` scale
      (#eff6ff … #172554), accent green `#16a34a` scale (#f0fdf4 …
      #052e16), Manrope `--font-sans`, rounded-lg CTAs with
      `shadow-lg shadow-primary-600/25`, alternating white/gray-50
      sections
- [x] Hero headline tail uses the gradient typewriter effect (Count On /
      Depend On / Trust In / Rely On)
- [x] Stats band counters animate (IntersectionObserver + rAF, instant
      final value without the observer)
- [x] Dark mode: class-based `.dark`, toggle in navbar, persisted to
      `coverly-theme` with a `typeof window`-guarded initial read
- [x] Interactive behaviors: mobile drawer (aria-expanded), calculator
      validation + estimate, testimonial carousel wrap, single-open FAQ,
      contact validation + success panel
- [x] No photography — icon/badge-driven; icons from lucide-react; shared
      `Button`/`cn` from packages/ui
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit
- [x] `TEMPLATES.md` updated by the implementer (`[~]` → `[x]`)
