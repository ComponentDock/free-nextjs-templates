# Template: Blastoff (Startup / SaaS Landing)

## Purpose

Blastoff is a single-page startup/SaaS landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib free
"Launchpad" website template design
(source: https://colorlib.com/wp/template/launchpad/), built under a DIFFERENT
name (Blastoff — launch/startup pun) per the monorepo naming mandate, with the
monorepo stack: Next.js App Router (static export `output: 'export'`) +
React 19 + Tailwind CSS 4 + TypeScript (strict), 100% test coverage. The
React/Vite twin that this app ports section-for-section lives at
`/root/free-react-templates/apps/blastoff`.

## Design reference (replication findings)

- **Original:** ColorLib "Launchpad" — startup / SaaS product landing template
  (source: https://colorlib.com/wp/template/launchpad/).
- **Screenshot:** the TEMPLATES.md preview
  (`launchpad-template-1771943657968.jpg`) — light indigo-accented SaaS
  landing with dashboard mockup hero.
- **Live preview:** `https://preview.colorlib.com/theme/launchpad/`.
- **Visual design:** light indigo-accented SaaS landing: gradient hero with
  beta badge + dashboard mockup photo, alternating white / gray-50 sections,
  indigo primary CTAs, class-based dark mode (`.dark` on `<html>`), single
  body font (Manrope), dark gray-900 footer.
- **Section order (1:1, from the React twin):**
  1. Navbar — fixed, transparent until scrolled (`data-variant`
     transparent → solid), "Blastoff" brand (Rocket tile + wordmark), links
     About `#features` / Features `#features` / How It Works `#how-it-works`
     / Pricing `#pricing` / Testimonials `#testimonials` / FAQ `#faq` /
     Integrations `#integrations` / Blog `#` / Changelog `#` / Contact
     `#contact`, Moon/Sun dark toggle persisting `blastoff-dark`, "Get Early
     Access" `#waitlist`, hamburger → `#mobile-menu` (closes on link / CTA).
  2. Hero (`#home`) — indigo gradient (`from-primary-50`), "Now in Beta —
     2,000+ on the waitlist" badge (Rocket icon), H1 "Ship products **10x
     faster**" (indigo accent), blurb, 2 CTAs "Join the Waitlist" `#waitlist`
     / "See it in action" `#how-it-works` (Play icon), 4 stats 2,000+ Beta
     Users / 99.9% Uptime / $2.5M Raised / 4.9 Rating, dashboard mockup
     picsum photo.
  3. StatsBand — `aria-label="Key statistics"`, 4 count-ups 0→N over 1400 ms
     in 48 interval steps: Active Users 2,000+ / Uptime 99.9% / Funding
     Raised $2.5M / User Rating 4.9.
  4. Features (`#features`) — "Everything you need to ship": 6 cards
     (CI/CD Pipeline, Real-time Analytics, Team Collaboration, Auto-scaling,
     Security First, Developer API) with icon tile + blurb.
  5. How It Works (`#how-it-works`) — "From idea to production in minutes":
     3 numbered steps 01 Connect / 02 Build / 03 Deploy.
  6. Integrations (`#integrations`) — "Works with your favorite tools": 8
     tool cards (GitHub, GitLab, Slack, AWS, Vercel, Docker, Jira, Figma),
     each with a "Connected" pill.
  7. Pricing (`#pricing`) — "Simple, transparent pricing": Monthly⇄Yearly
     `role="switch"` + "Save 20%", 3 tiers Hobby $0 / Startup $49 "Most
     Popular" (indigo card) / Scale $149; yearly $0 / $468 / $1428.
  8. Testimonials (`#testimonials`) — "Trusted by fast-moving startups":
     carousel of 6 quotes (figure + figcaption) with prev/next round buttons
     - slide dots.
  9. FAQ (`#faq`) — "Frequently Asked Questions": 4 accordion items, first
     open initially, single-open `h3 > button` with `aria-expanded` +
     `aria-controls`, ChevronDown rotates when open.
  10. Waitlist (`#waitlist`) — indigo gradient band "Ready to launch faster?"
      - "Get Early Access" (ArrowRight icon) → `#contact` + note "Join
        2,000+ developers already on the waitlist…".
  11. Footer (`#contact`) — dark gray-900: brand + blurb + GitHub/LinkedIn
      inline-SVG socials, Product / Resources / Company columns, "Stay
      Updated" newsletter (email input + Subscribe → confirmation message),
      © + Privacy Policy / Terms of Service / Style Guide, Component Dock
      credit.
- **Design tokens (from the React twin's `index.css`, ported into
  `@theme`):**
  - **Brand indigo (primary scale IS indigo-600):** `--color-primary-50
#eef2ff` … `--color-primary-600 #4f46e5` … `--color-primary-900
#312e81` (steps 100 `#e0e7ff`, 200 `#c7d2fe`, 300 `#a5b4fc`, 400
    `#818cf8`, 500 `#6366f1`, 700 `#4338ca`, 800 `#3730a3`).
  - **Neutrals:** Tailwind's built-in gray scale (light/dark section rhythm,
    footer `gray-900`).
  - **Font** (Google Fonts `<link>` in the root layout): **"Manrope"**
    (300–800) → `--font-sans`.
- **Recreation decisions:** photo → seeded picsum placeholder
  (`picsum.photos/seed/blastoff-1/1200/675`); icons → lucide-react + inline
  SVG brand icons; Manrope via Google Fonts; testimonial carousel +
  count-up animation with no extra dependencies.
- **Provenance:** the React twin carries no source-site references (verified
  by grep); this port likewise keeps provenance only in this spec,
  `TEMPLATES.md` and the commit text.

Blastoff lives in `apps/blastoff` and uses the shared `packages/ui` `cn` /
`ButtonLink` helpers.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Blastoff", anchor links to the page's sections, a "Get Early Access" CTA, a
dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Blastoff page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Blastoff" and links for
  About, Features, How It Works, Pricing, Testimonials, FAQ, Integrations,
  Blog, Changelog, and Contact
- **AND** the navbar SHALL show a "Get Early Access" link to `#waitlist`
  and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL persist the choice under `blastoff-dark`
  (`'1'` / `'0'`) and restore it on mount

#### Scenario: Scroll-aware background

- **GIVEN** the page is rendered at scroll position 0
- **WHEN** the header is inspected
- **THEN** its `data-variant` SHALL be `transparent`
- **AND** after a scroll event past 10 px it SHALL become `solid`

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the hamburger button is pressed
- **THEN** `#mobile-menu` SHALL become visible and the toggle SHALL report
  `aria-expanded="true"`
- **AND** selecting a menu link or the Get Early Access CTA SHALL close the
  menu

### Requirement: Hero section

The system SHALL render a gradient hero with a badge, a headline, a blurb,
two CTAs, a stats row, and a dashboard mockup image.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a badge "Now in Beta — 2,000+ on the waitlist"
  and a level-1 heading "Ship products 10x faster"
- **AND** it SHALL show "Join the Waitlist" (`#waitlist`) and "See it in
  action" (`#how-it-works`) links
- **AND** it SHALL show the stats 2,000+ Beta Users, 99.9% Uptime, $2.5M
  Raised, and 4.9 Rating

#### Scenario: Hero mockup image

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL render an image whose `src` points at the seeded
  `picsum.photos/seed/blastoff-1` placeholder with alt text naming the
  dashboard analytics mockup

### Requirement: Stats band

The system SHALL render an animated statistics band with four counters.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL expose a region labelled "Key statistics"
- **AND** it SHALL show counters for Active Users, Uptime, Funding Raised,
  and User Rating
- **AND** the counters SHALL animate from zero to their targets (2,000+,
  99.9%, $2.5M, 4.9)

### Requirement: Features section

The system SHALL render a features section with at least six feature cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything you need to ship"
- **AND** it SHALL show cards for CI/CD Pipeline, Real-time Analytics, Team
  Collaboration, Auto-scaling, Security First, and Developer API

### Requirement: How it works section

The system SHALL render a three-step "how it works" section.

#### Scenario: Steps content

- **GIVEN** the page is rendered
- **WHEN** the how-it-works section is displayed
- **THEN** it SHALL contain a heading "From idea to production in minutes"
- **AND** it SHALL show the numbered steps 01 Connect, 02 Build, and 03
  Deploy

### Requirement: Integrations section

The system SHALL render an integrations section with at least eight tool
cards.

#### Scenario: Integrations content

- **GIVEN** the page is rendered
- **WHEN** the integrations section is displayed
- **THEN** it SHALL contain a heading "Works with your favorite tools"
- **AND** it SHALL show cards for GitHub, GitLab, Slack, AWS, Vercel,
  Docker, Jira, and Figma
- **AND** every tool card SHALL carry a "Connected" badge

### Requirement: Pricing section

The system SHALL render a pricing section with a billing toggle and three
tiers.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Simple, transparent pricing"
- **AND** it SHALL show Hobby, Startup, and Scale tiers with Startup marked
  "Most Popular"
- **AND** it SHALL show a monthly/yearly billing toggle with a "Save 20%"
  hint

#### Scenario: Billing toggle

- **GIVEN** the pricing section is displayed on monthly billing
- **WHEN** the toggle is flipped
- **THEN** prices SHALL switch to the yearly amounts ($0 / $468 / $1428 per
  year) and the toggle SHALL report `aria-checked="true"`
- **AND** flipping it back SHALL restore the monthly amounts

### Requirement: Testimonials section

The system SHALL render a testimonial carousel with at least one quote.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Trusted by fast-moving startups"
- **AND** it SHALL show a testimonial quote with the author's name and role
- **AND** the user SHALL be able to move between slides with previous/next
  controls (wrapping around the six quotes)

### Requirement: FAQ section

The system SHALL render an FAQ section with at least three accordion
questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show at least three question buttons, the first one open
  initially
- **AND** opening one question SHALL close any other open question

### Requirement: Waitlist call to action

The system SHALL render a closing gradient waitlist band with a headline,
a CTA, and a note.

#### Scenario: Waitlist content

- **GIVEN** the page is rendered
- **WHEN** the waitlist section is displayed
- **THEN** it SHALL contain a heading "Ready to launch faster?"
- **AND** it SHALL show a "Get Early Access" link to `#contact`
- **AND** it SHALL show the note "Join 2,000+ developers already on the
  waitlist"

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter signup,
social icons, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns Product, Resources, and Company
- **AND** it SHALL show a newsletter form whose submit replaces it with a
  subscription confirmation
- **AND** it SHALL show a copyright line and legal links (Privacy Policy,
  Terms of Service, Style Guide) plus GitHub and LinkedIn social links

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, banner/contentinfo landmarks, and a document title delivered by
the static-export `metadata` export.

#### Scenario: Full page render

- **GIVEN** the Blastoff app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the exported document title SHALL be "Blastoff — Startup Template"

#### Scenario: Static export validity

- **GIVEN** `next build` runs with `output: 'export'`
- **WHEN** the build finishes
- **THEN** it SHALL emit `apps/blastoff/out/index.html` containing the title
- **AND** the page SHALL use no server-only APIs and no dynamic routes

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (AGENTS.md rule 5). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/blastoff/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included, any casing. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/blastoff/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it (case-insensitive)
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] `bash scripts/verify-app.sh blastoff` passes: typecheck + lint +
      vitest with 100% coverage + static-export build
- [x] Section order matches the React twin 1:1 (navbar, hero, statsband,
      features, how-it-works, integrations, pricing, testimonials, faq,
      waitlist, footer)
- [x] Design tokens in `@theme`: brand indigo `#4f46e5` (+ scale #eef2ff,
      #e0e7ff, #c7d2fe, #a5b4fc, #818cf8, #6366f1, #4338ca, #3730a3,
      #312e81), gray neutrals
- [x] Font: Manrope (300–800) via Google Fonts `<link>` in the root layout
- [x] Testimonial carousel + count-up animation without extra dependencies
- [x] Placeholder image seeded (`picsum.photos/seed/blastoff-1/1200/675`);
      no copied assets
- [x] Navbar `localStorage` read is `typeof window` guarded (static-export
      prerender safety)
- [x] `TEMPLATES.md` updated by the implementer (all three `Launchpad`
      lines `[~]` → `[x]`) — NOT by the prep stream
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
