# Template: Zenith (SaaS / product landing)

## Purpose

Zenith is a single-page SaaS product landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "SaaSify" website template design
(source: https://colorlib.com/wp/template/saasify/), built under a
DIFFERENT name (Zenith — a peak/zenith of the product sky) per the monorepo
naming mandate, with the monorepo stack: Next.js App Router (static export
`output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript (strict), 100%
test coverage. The React/Vite twin that this app ports section-for-section
lives at `/root/free-react-templates/apps/zenith`.

## Design reference (replication findings)

- **Original:** ColorLib "SaaSify" — SaaS / product website template
  (source: https://colorlib.com/wp/template/saasify/).
- **Screenshot:** the TEMPLATES.md preview
  (`saasify-template-1770211006733.jpg`) — violet check-tile wordmark,
  five grey nav items, moon toggle, filled violet "Get Started" pill,
  centred pill badge, "Build better products," in near-black over
  "faster than ever" clipped to a violet→cyan gradient, 18px grey blurb,
  solid violet CTA with a trailing arrow beside the white bordered
  "Watch demo", a four-statistics row over a hairline rule, and the top of
  a dashboard frame (dark sidebar, metric cards `$24,563 Total Revenue`,
  `1,234 Active Users`, `98.5% Uptime`).
- **Live preview:** `https://preview.colorlib.com/theme/saasify/` — the
  React twin is the authoritative structure reference for this port (its
  spec records the live-DOM probe of the source design: 5 `<section>`
  elements, 1 `h1`, 4 `h2`, 13 `h3`, one newsletter `<form>`, violet
  `#7c3aed` palette, `Inter` 300–800, hero `py-20 lg:py-32`, body bands
  `py-20 lg:py-28`).
- **Visual design:** pale violet wash hero with two blur orbs, white /
  `#f9fafb` alternating body bands, violet primary scale (`#7c3aed`
  family), gradient-clipped headline, `rounded-2xl` soft-shadow cards,
  violet→deep-violet CTA band, `#111827` dark footer; Inter via Google
  Fonts; class-based dark mode (`.dark` on `<html>`).
- **Section order (1:1, from the React twin):**
  1. Navbar (`header.sticky.top-0.z-50.border-b.bg-white/80.backdrop-blur-lg`)
     — Rocket tile + "Zenith" wordmark → `#home`, links Features
     `#features` / Pricing `#pricing` / Testimonials `#testimonials` /
     Resources / Documentation / Blog / Help Center / Contact (flat list:
     the source's Resources dropdown has no inner routes to point at in a
     single-page recreation), Moon/Sun dark toggle persisting
     `zenith-dark` `'1'`/`'0'` (`typeof window`-guarded restore + unmount
     cleanup), "Get Started" fill → `#pricing` (lg+), hamburger →
     `#mobile-menu` closing on link / CTA.
  2. Hero (`#home`, `bg-gradient-to-b from-primary-50 to-white`) — two
     `aria-hidden` blur orbs (violet + cyan), pulsing-dot pill badge
     "New with AI-powered automation", H1 "Build better products," +
     gradient-clipped second line "faster than ever", 18px grey blurb,
     CTAs "Start free trial" (arrow) / "Watch demo" (play) → `#pricing` /
     `#demo`, four-stat row under a `border-t` hairline (`10k+` Active
     users, `99.9%` Uptime SLA, `50+` Integrations, `4.9★` User rating),
     dashboard preview frame (`rounded-2xl shadow-2xl ring-1`, dark
     sidebar Overview/Analytics/Customers/Billing/Settings, metric cards
     `$24,563` Total Revenue +18.2% / `1,234` Active Users +6.4% /
     `98.5%` Uptime 99.9% SLA target, "Monthly growth" bar row).
  3. Features (`#features`, `bg-gray-50`) — H2 "Everything you need to
     ship faster" + subtext, 6 `rounded-2xl bg-white p-8 shadow-soft`
     cards in `sm:grid-cols-2 lg:grid-cols-3`: Workflow Automation,
     Real-time Collaboration, Advanced Analytics, Enterprise Security,
     API & Integrations, 24/7 Support — each a violet icon tile + `h3` +
     blurb.
  4. Pricing (`#pricing`, `bg-white`) — H2 "Simple, transparent
     pricing" + "All plans include a 14-day free trial" subtext, a
     `role="switch"` monthly/annual toggle with a "Save 20%" chip, three
     tiers (Starter `$29` → `$23`, Pro `$79` → `$63` marked "Most
     Popular", Enterprise `$199` → `$159`), each with description, price
     - `/month`, billing note ("Billed monthly" ↔ "Billed annually
       ($276/$756/$1908 per year)"), a check list (6/6/5 items) and a
       full-width CTA ("Get started" ×2 outline, "Contact sales").
  5. Testimonials (`#testimonials`, `bg-gray-50`) — H2 "Loved by teams
     worldwide" + subtext, three white cards: `role="img"`
     "5 out of 5 stars" row, quote, initial avatar (S/M/E), name and
     role (Sarah Chen CTO TechFlow, Marcus Johnson Head of Engineering
     DataSync, Emily Rodriguez Product Manager CloudBase).
  6. CTA band (`#cta`, `from-primary-600 to-primary-800`, two `aria-hidden`
     white orbs) — H2 "Ready to transform your workflow?", "Join thousands
     of teams already using Zenith…", white fill "Start free trial" →
     `#pricing` and outlined "Contact sales" → `#cta`.
  7. Footer (`bg-gray-900`) — brand column (Rocket tile + "Zenith" →
     `#home`, blurb, three social tiles Twitter/GitHub/LinkedIn), three
     `uppercase` link columns (Product: Features, Pricing, Integrations,
     Changelog · Company: About, Blog, Careers, Contact · Legal: Privacy,
     Terms, Security), a "Stay Updated" newsletter column (e-mail field +
     "Subscribe" → in-place "Thanks for subscribing!"), then a
     `border-t` bar with "© 2026 Zenith. All rights reserved." + Privacy
     Policy / Terms of Service, and the Component Dock credit line.
  - Extras: scroll-reveal wrapper (`Reveal`) fading content up on
    `IntersectionObserver` intersect (instantly visible when the API is
    unavailable, e.g. jsdom), skip-to-content link → `#main`.
- **Tokens (violet primary scale in `@theme`):** `#f5f3ff` (50) ·
  `#ede9fe` (100) · `#ddd6fe` (200) · `#c4b5fd` (300) · `#a78bfa` (400) ·
  `#8b5cf6` (500) · `#7c3aed` (600) · `#6d28d9` (700) · `#5b21b6` (800) ·
  `#4c1d95` (900) · `#2e1065` (950); `--font-sans` Inter;
  `--shadow-soft` / `--shadow-soft-lg`; `.text-gradient`
  `linear-gradient(90deg, #a78bfa, #7c3aed)` clipped to text.
- **Deliberate deltas inherited from the React twin** (recorded, not
  claimed): violet-only headline gradient (the source's oklab
  violet→cyan endpoint is fidelity debt for a later pass), hand-built DOM
  dashboard mock instead of a copied screenshot, dark "Most Popular"
  card, flattened nav Resources group, footer link columns carry the
  usual template link set. Assets are never copied (picsum-free — this
  design has no photos); brand icons are inline SVG / lucide.
- **Next.js deltas vs the React twin:** `document.title` → `metadata`
  export in `src/app/layout.tsx` (static export has no runtime title
  effect); unguarded `window.localStorage` read in the navbar →
  `typeof window` guard (static prerender runs in Node); `App.tsx` →
  `src/app/page.tsx` + `src/app/layout.tsx` (skip link + `id="main"`);
  `index.css` → `src/app/globals.css`; ui package renamed to
  `@free-nextjs-templates/ui`; `'use client'` on the four hook-bearing
  components (Navbar, Pricing, Footer, Reveal) — Hero, Features,
  Testimonials and CtaBanner stay server components; no
  `next/navigation` / `next/link` (all links are in-page `#` anchors);
  no picsum — this design has no photos.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky, translucent navbar with the wordmark,
eight flat navigation entries, a dark-mode toggle and a filled CTA, and
SHALL collapse the navigation into a toggleable panel below the `lg`
breakpoint.

#### Scenario: Navbar content

- **GIVEN** the Zenith application is loaded
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the wordmark "Zenith" linked to `#home`
- **AND** it SHALL show the links "Features", "Pricing", "Testimonials",
  "Resources", "Documentation", "Blog", "Help Center" and "Contact"
- **AND** it SHALL show a "Toggle dark mode" control and a "Get Started"
  call to action

#### Scenario: Sticky translucent bar

- **GIVEN** the page is at the top
- **WHEN** the visitor scrolls down
- **THEN** the navbar SHALL remain pinned to the top of the viewport
- **AND** its ground SHALL stay translucent (`bg-white/80` +
  `backdrop-blur-lg`) with a bottom hairline

#### Scenario: Mobile menu

- **GIVEN** the viewport is narrower than the `lg` breakpoint
- **WHEN** the visitor activates the menu control
- **THEN** the navigation entries SHALL be revealed in `#mobile-menu`
  below the bar
- **AND** the control SHALL report `aria-expanded="true"`
- **AND** activating a menu link or the mobile CTA SHALL close the panel
  (`aria-expanded="false"`)

### Requirement: Dark mode

The system SHALL toggle a class-based dark theme from the navbar control,
SHALL restore a persisted choice on mount behind a `typeof window` guard,
and SHALL remove the class on unmount.

#### Scenario: Toggle persists

- **GIVEN** the navbar dark-mode control
- **WHEN** the visitor activates it
- **THEN** the document root SHALL gain the `dark` class
- **AND** the choice SHALL be written to `localStorage` under
  `zenith-dark` (`'1'` when dark, `'0'` when light)
- **AND** activating it again SHALL remove the class and store `'0'`

#### Scenario: Restore and cleanup

- **GIVEN** `localStorage.zenith-dark` holds `'1'` before mount
- **WHEN** the navbar mounts
- **THEN** the document root SHALL gain the `dark` class
- **AND** when the navbar unmounts the root SHALL no longer carry the
  class
- **AND** the initial read SHALL NOT throw when `window` is undefined
  (static prerender)

#### Scenario: Toggle geometry

- **GIVEN** the theme is light
- **WHEN** the control is inspected
- **THEN** it SHALL sit in a `rounded-lg` hit area with the accessible
  name "Toggle dark mode"
- **AND** its icon SHALL change with the active theme (Moon → Sun)

### Requirement: Hero section

The system SHALL render a gradient hero with a pulsing-dot pill badge, a
two-line headline whose second line is gradient-clipped, a blurb, two
calls to action, a four-statistic row and a framed dashboard preview.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the badge "New with AI-powered automation"
- **AND** it SHALL show the headline "Build better products, faster than
  ever" as the page's only `h1`
- **AND** it SHALL show a blurb beginning "The all-in-one platform that
  helps teams ship quality software."
- **AND** it SHALL show a "Start free trial" CTA and a "Watch demo" CTA

#### Scenario: Hero ground

- **GIVEN** the hero is painted
- **WHEN** its layers are inspected
- **THEN** its ground SHALL be a vertical gradient from `#f5f3ff` to
  white
- **AND** the second headline line SHALL carry the `.text-gradient`
  violet clip class
- **AND** both blur orbs SHALL be `aria-hidden`

#### Scenario: Statistics row

- **GIVEN** the hero is displayed
- **WHEN** the statistics are read
- **THEN** there SHALL be exactly four: `10k+` Active users, `99.9%`
  Uptime SLA, `50+` Integrations, `4.9★` User rating
- **AND** each SHALL pair a value (`dd`) with a label (`dt` sr-only + visible `p`)
- **AND** the row SHALL be separated from the CTAs by a top hairline

#### Scenario: Dashboard preview

- **GIVEN** the hero is displayed
- **WHEN** the dashboard preview is inspected
- **THEN** it SHALL be exposed as `role="img"` with the accessible name
  "Product dashboard preview"
- **AND** it SHALL show three metric tiles: Total Revenue `$24,563`,
  Active Users `1,234` and Uptime `98.5%`
- **AND** it SHALL contain no interactive content

### Requirement: Features section

The system SHALL render six feature cards, each an icon, a heading and a
blurb, in a responsive grid.

#### Scenario: Features content

- **GIVEN** the features band is displayed
- **WHEN** its cards are read
- **THEN** there SHALL be exactly six `h3` headings: "Workflow
  Automation", "Real-time Collaboration", "Advanced Analytics",
  "Enterprise Security", "API & Integrations" and "24/7 Support"
- **AND** the band SHALL carry the `h2` "Everything you need to ship
  faster" and a one-sentence subtext
- **AND** each card SHALL carry a violet icon tile and a blurb

#### Scenario: Feature layout

- **GIVEN** a viewport at or above the `lg` breakpoint
- **WHEN** the grid is measured
- **THEN** it SHALL lay the six cards out in three columns
- **AND** it SHALL fall back to two columns at `sm` and one below it

### Requirement: Pricing section

The system SHALL render three pricing tiers with a monthly/annual switch
that reprices every tier.

#### Scenario: Pricing copy

- **GIVEN** the pricing band is displayed
- **WHEN** its heading is read
- **THEN** it SHALL read "Simple, transparent pricing"
- **AND** the subtext SHALL mention the 14-day free trial

#### Scenario: Tier content

- **GIVEN** the pricing band is displayed
- **WHEN** the tiers are read
- **THEN** there SHALL be three: Starter `$29`, Pro `$79`, Enterprise
  `$199` per month
- **AND** each SHALL show a description, a price with a `/month` unit, a
  billing note, a feature list and a call to action
- **AND** exactly one tier (Pro) SHALL be marked "Most Popular"

#### Scenario: Billing switch

- **GIVEN** the switch reports monthly billing (`aria-checked="false"`)
- **WHEN** the visitor activates it
- **THEN** it SHALL report `aria-checked="true"` and every tier's price
  SHALL change to `$23`, `$63` and `$159`
- **AND** each tier SHALL show its annual total ("Billed annually
  ($276/year)", "($756/year)", "($1908/year)")
- **AND** the switch SHALL advertise a 20% saving and switching back
  SHALL restore `$29` / `$79` / `$199` with "Billed monthly"

### Requirement: Testimonials section

The system SHALL render three testimonial cards, each a five-star rating,
a quote, an initial avatar, a name and a role.

#### Scenario: Testimonials content

- **GIVEN** the testimonials band is displayed
- **WHEN** its cards are read
- **THEN** there SHALL be three star rows exposed as `role="img"` with
  the accessible name "5 out of 5 stars"
- **AND** each card SHALL show a quote, an avatar initial, a name and a
  role
- **AND** the names SHALL include "Sarah Chen", "Marcus Johnson" and
  "Emily Rodriguez"
- **AND** the band SHALL carry the `h2` "Loved by teams worldwide"

### Requirement: Call to action

The system SHALL render a full-width gradient band with a headline, a
supporting line and two calls to action.

#### Scenario: CTA content

- **GIVEN** the CTA band is displayed
- **WHEN** it is read
- **THEN** it SHALL show the headline "Ready to transform your
  workflow?"
- **AND** it SHALL show a "Start free trial" CTA and a "Contact sales"
  CTA
- **AND** its ground SHALL be a diagonal violet gradient
  (`from-primary-600 to-primary-800`) with two `aria-hidden` white orbs

### Requirement: Footer

The system SHALL render a dark footer with a brand column, three link
columns, a newsletter form and a copyright bar.

#### Scenario: Footer columns

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the wordmark "Zenith" with a blurb and three
  social links (Twitter, GitHub, LinkedIn)
- **AND** it SHALL show three link columns with `uppercase` headings
  (Product, Company, Legal)
- **AND** it SHALL show a "Stay Updated" column with an e-mail field and
  a "Subscribe" control

#### Scenario: Newsletter submit

- **GIVEN** the newsletter form
- **WHEN** the visitor submits an e-mail address
- **THEN** the form SHALL NOT reload the page
- **AND** it SHALL confirm the subscription in place with "Thanks for
  subscribing!" and remove the field

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** its last row is read
- **THEN** it SHALL show "© 2026 Zenith. All rights reserved."
- **AND** the row SHALL be separated from the columns by a top hairline
- **AND** it SHALL show Privacy Policy and Terms of Service links

### Requirement: Scroll reveal

The system SHALL wrap band content in a `Reveal` component that fades it
up once it intersects the viewport, and SHALL degrade to instantly
visible when `IntersectionObserver` is unavailable.

#### Scenario: Reveal fallback

- **GIVEN** `IntersectionObserver` is undefined (jsdom)
- **WHEN** a `Reveal` mounts
- **THEN** its wrapper SHALL carry `opacity-100` immediately
- **AND** no observer SHALL be constructed

#### Scenario: Reveal on intersect

- **GIVEN** `IntersectionObserver` is available
- **WHEN** a `Reveal` mounts
- **THEN** its wrapper SHALL start at `opacity-0`
- **AND** once the observed node intersects it SHALL transition to
  `opacity-100`
- **AND** unmounting SHALL disconnect the observer
- **AND** a `delay` prop SHALL be applied as `transition-delay`

### Requirement: Page composition

The system SHALL compose the bands in reference order inside one page
with a banner, a main and a contentinfo landmark, and SHALL set the
document title through the layout's `metadata` export.

#### Scenario: Full page render

- **GIVEN** the Zenith app is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be in the banner landmark, the hero,
  features, pricing, testimonials and CTA band SHALL be in the main
  landmark (`id="main"`), and the footer SHALL be in the contentinfo
  landmark
- **AND** the bands SHALL appear in the order navbar, hero, features,
  pricing, testimonials, CTA, footer
- **AND** the `section` ids inside main SHALL be, in order, `home`,
  `features`, `pricing`, `testimonials`, `cta`
- **AND** the page SHALL render exactly one `h1`
- **AND** a skip link SHALL target `#main`

#### Scenario: Document metadata

- **GIVEN** the root layout is rendered
- **WHEN** its exports are read
- **THEN** `metadata.title` SHALL be "Zenith — SaaS Template"
- **AND** the layout SHALL load Inter (weights 300–800, `display=swap`)
  from Google Fonts with `preconnect` hints and set `<html lang="en">`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit replaces the source's
own copyright-only line and SHALL NOT change the footer's layout
otherwise.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/zenith/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/zenith/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] App exists and ships from `apps/zenith` (package
      `@free-nextjs-templates/zenith`); no deploy target invented — the Next
      demo URL is an open pipeline decision
- [x] Footer links `https://www.componentdock.com/`
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, `TEMPLATES.md` and
      the commit text
- [x] Requirements describe what the app renders (navbar + dark mode,
      hero + stats + dashboard, six features, three tiers with billing
      switch, three testimonials, CTA band, footer + newsletter, reveal,
      page composition, credit)
- [x] Spec is the structural twin of the React twin's spec for the same
      design, with Next.js deltas recorded explicitly
- [x] `openspec validate --specs` passes for `template-zenith`
- [x] Typecheck / lint / 100% coverage / build — per-app gate, run by
      the implementer on any app change (green: `scripts/verify-app.sh
zenith`, 2026-12-19)
