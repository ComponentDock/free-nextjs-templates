# Template: Stratos (Cloud Platform Template)

## Purpose

Stratos is a single-page cloud platform landing template in the
free-nextjs-templates monorepo. It is an original Next.js App Router recreation
of the ColorLib free "Cloudnest" website template design
(source: https://colorlib.com/wp/template/cloudnest/), built under a DIFFERENT
name (Stratos — clouds/stratosphere) per the monorepo naming mandate, with the
monorepo stack: Next.js 16 App Router + static export + React 19 + Tailwind
CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Cloudnest" — cloud platform / Astro template
  (source: https://colorlib.com/wp/template/cloudnest/).
- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/stratos`, ported here section-for-section
  (layout, copy, colors, fonts, responsive behaviour), converting
  `document.title` effects to the App Router `metadata` export and keeping
  every anchor/landmark identical.
- **Preview DOM analyzed:** the official preview
  (`https://preview.colorlib.com/theme/cloudnest/`) returned 404 at the React
  twin's prep time; the ColorLib preview portal hosted the demo at
  `https://cloudnest-colorlib.pages.dev/` (HTTP 200 at prep time, ~59 KB HTML
  - `/_astro/Base.*.css` ~65 KB parsed for tokens). Re-probed later — the
    preview host answered HTTP 200 with a 64,602 B page; its stylesheet
    `https://preview.colorlib.com/theme/cloudnest/_astro/Base.Br5w7dWI.css` is
    65,014 B and carries 17 of the 18 hex tokens recorded below (DM Sans); the
    Cloudflare Pages mirror `https://cloudnest-colorlib.pages.dev` went NXDOMAIN
    after that. ⚠️ `apps/stratos` follows the React twin, whose tokens were
    measured from the mirror before it disappeared.
- **Screenshot analyzed:** `cloudnest-template-1771944017064.jpg` (2400×1892)
  viewed in the browser: modern dark-mode SaaS aesthetic — deep navy hero
  with electric indigo accents, white light sections below, terminal mockup,
  DM Sans typography.
- **Section order (1:1):**
  1. Navbar (`header.sticky`): Cloud tile logo "Stratos", links Products
     (`#services`), Pricing (`#faq`), About (`#testimonials`), Blog (`#cta`),
     Contact (`#contact`), primary CTA "Get Started Free" (`#cta`),
     dark-mode toggle (light by default, class on `<html>`).
  2. Hero (`section#home.bg-gradient-to-br from-gray-950 via-primary-950 to
gray-950`): badge pill with pulsing dot "Trusted by 10,000+ developers
     worldwide", H1 "Deploy at the Speed of Light" (gradient text on "Speed
     of Light"), blurb, buttons "Start Deploying Free" (primary, `#cta`) +
     "View Documentation" (outline, `#services`), left-column stats row
     (border-t white/10): 500K+ Deployments, 40+ Global Regions, 99.99%
     Uptime SLA, <50ms Global Latency; right: terminal/CLI mockup (traffic
     dots + "stratos — zsh" title bar, `$ stratos login` → `$ stratos deploy`
     → "Deployment successful! URL: https://myapp.stratos.app").
  3. Stats band (`section[aria-label="Company statistics"].border-y
bg-gray-50`, id-less): 500K+ Deployments, 40+ Global Regions, 99.99%
     Uptime SLA, 10K+ Active Teams (static values, no count-up JS).
  4. Features (`section#services.bg-gray-50`): "Products" pill badge, H2
     "Everything You Need to Ship", blurb, 6 cards — App Hosting, Managed
     Databases, Edge Functions, Object Storage, Container Registry, Load
     Balancing (lucide icon + title + blurb each).
  5. Testimonials (`section#testimonials.bg-gray-50`): H2 "Loved by
     Developers", blurb, 3 quote cards — Sarah Chen (CTO, DataStream),
     Marcus Rodriguez (Lead Engineer, Fintech Labs), Aisha Patel (VP
     Engineering, NovaTech), each with a seeded picsum avatar.
  6. FAQ (`section#faq.bg-white`): "FAQ" eyebrow, H2 "Frequently Asked
     Questions", blurb, 5 accordion items (frameworks/languages, pricing,
     uptime guarantee, migration, security & compliance) — closed initially,
     single-open.
  7. CTA (`section#cta.bg-gradient-to-br from-primary-600 to-primary-800`):
     H2 "Ready to Ship Faster?", blurb, buttons "Get Started Free" (`#services`)
     - "Talk to Sales" (`#contact`).
  8. Footer (`footer#contact.bg-gray-900`): brand tile + blurb "Deploy
     anything, scale everything.", contact (phone, email, address), GitHub /
     X / LinkedIn inline-SVG socials, link columns Products / Developers /
     Company, copyright "© 2026 Stratos. All rights reserved." + Privacy
     Policy, Terms of Service, Style Guide, Component Dock credit line.
- **Design tokens extracted from the demo stylesheet (oklch → hex):**
  - Brand primary: indigo scale — `#6366f1` (primary-500), `#4f46e5`
    (primary-600), `#4338ca` (primary-700), `#818cf8` (primary-400),
    `#a5b4fc` (primary-300), `#c7d2fe` (primary-200), `#e0e7ff` (primary-100),
    `#eef2ff` (primary-50), `#3730a3` (primary-800), `#312e81` (primary-900),
    indigo-950 `#1e1b4b` for the hero gradient.
  - Accent: sky `#38bdf8` (hero gradient text end stop).
  - Dark surfaces: `#030712` (gray-950), `#111827` (gray-900), `#1f2937`
    (gray-800); light surfaces: `#f9fafb` (gray-50).
  - Text grays: `#6b7280`, `#4b5563`, `#374151`, `#9ca3af`, `#d1d5db`.
  - Font: **"DM Sans"** (Google Fonts `<link>` in the root layout).
  - Buttons: rounded-lg, primary solid indigo with white text; outline
    variant border-white/15 on the dark hero; pill badges with
    border-primary-500/30 + bg-primary-500/10.
- **Recreation decisions:** avatars → seeded picsum placeholders
  (`picsum.photos/seed/stratos-<n>/<w>/<h>`); icons → lucide-react; brand
  glyphs (GitHub / X / LinkedIn) → inline SVG `BrandIcon`; DM Sans via a
  Google Fonts `<link>` in `layout.tsx`; indigo palette in `@theme`;
  `document.title` effect → `metadata` export in `layout.tsx`.
- **What differs from the original:** name (Stratos vs Cloudnest), no
  count-up/typewriter/parallax JS animations (static values), placeholder
  avatars instead of stock photos, single-page anchors for Pricing/About/
  Blog/Contact links.

Stratos lives in `apps/stratos` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, Card, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Stratos",
anchor links to the page's sections, a "Get Started Free" CTA, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Stratos page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Stratos" and links to Products, Pricing, About, Blog, and Contact
- **AND** the navbar SHALL show a "Get Started Free" CTA link
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the `.dark` class SHALL be removed when the navbar unmounts

### Requirement: Hero section

The system SHALL render a full-width dark hero with a badge, a headline, a
blurb, two CTAs, a stats row, and a terminal mockup.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the badge "Trusted by 10,000+ developers worldwide"
- **AND** it SHALL contain a level-1 heading with the text "Deploy at the Speed of Light"
- **AND** it SHALL show a blurb and two CTA buttons ("Start Deploying Free", "View Documentation")

#### Scenario: Hero stats

- **GIVEN** the hero is displayed
- **WHEN** the stats row renders
- **THEN** it SHALL show 500K+ Deployments, 40+ Global Regions, 99.99% Uptime SLA, and <50ms Global Latency

#### Scenario: Terminal mockup

- **GIVEN** the hero is displayed
- **WHEN** the terminal panel renders
- **THEN** it SHALL show a "stratos login" command line and a "Deployment successful!" status line

### Requirement: Stats band

The system SHALL render an id-less stats band with four headline statistics.

#### Scenario: Stats band content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show 500K+ Deployments, 40+ Global Regions, 99.99% Uptime SLA, and 10K+ Active Teams

### Requirement: Features section

The system SHALL render a features section with a heading and six feature cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything You Need to Ship"
- **AND** it SHALL show six feature cards titled App Hosting, Managed Databases, Edge Functions, Object Storage, Container Registry, and Load Balancing, each with a blurb

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and three quote cards.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Loved by Developers"
- **AND** it SHALL show three testimonials with author names (Sarah Chen, Marcus Rodriguez, Aisha Patel) and roles

### Requirement: FAQ section

The system SHALL render an FAQ section with an accordion of five questions.

#### Scenario: FAQ accordion

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL show five questions including "What frameworks and languages does Stratos support?" and "How does pricing work?"
- **AND** all answers SHALL be collapsed initially
- **AND** pressing a question SHALL expand its answer and SHALL collapse a previously expanded answer

### Requirement: CTA section

The system SHALL render a gradient CTA section with a heading and two buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Ready to Ship Faster?"
- **AND** it SHALL show "Get Started Free" and "Talk to Sales" buttons

### Requirement: Footer

The system SHALL render a footer with a blurb, contact details, social
links, link columns, a copyright line, and legal links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the blurb, contact details (phone, email, address), and link columns Products, Developers, and Company
- **AND** it SHALL show a copyright line and legal links (Privacy Policy, Terms of Service, Style Guide)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark,
resolvable in-page anchors, and document metadata.

#### Scenario: Full page render

- **GIVEN** the Stratos app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose exactly one banner landmark, one main landmark, and one contentinfo landmark
- **AND** the sections inside main SHALL appear in reference order with ids `home`, (none), `services`, `testimonials`, `faq`, `cta`
- **AND** every `href="#…"` anchor on the page SHALL resolve to an element id

#### Scenario: Heading structure

- **GIVEN** the page is rendered
- **WHEN** headings are collected
- **THEN** there SHALL be exactly one level-1 heading, four level-2 headings, and fourteen level-3 headings

#### Scenario: Document metadata

- **GIVEN** the app is built
- **WHEN** `layout.tsx` exports are read
- **THEN** the metadata title SHALL be "Stratos — Cloud Platform Template"
- **AND** the root layout SHALL load the DM Sans stylesheet from Google Fonts with `display=swap`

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
`apps/stratos/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/stratos/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Stratos" and links to Products, Pricing, About, Blog, and Contact
- [x] Dark mode toggle — the `.dark` class SHALL toggle on the document root and be removed on unmount
- [x] Hero section — badge, level-1 heading "Deploy at the Speed of Light", blurb, 2 CTAs
- [x] Hero stats — 500K+ Deployments, 40+ Global Regions, 99.99% Uptime SLA, <50ms Global Latency
- [x] Terminal mockup — "stratos login" and "Deployment successful!" lines
- [x] Stats band — 500K+ Deployments, 40+ Global Regions, 99.99% Uptime SLA, 10K+ Active Teams
- [x] Features section — heading "Everything You Need to Ship" + 6 titled cards
- [x] Testimonials section — heading "Loved by Developers" + 3 named quotes
- [x] FAQ section — 5 questions, closed initially, single-open accordion
- [x] CTA section — heading "Ready to Ship Faster?" + "Get Started Free" / "Talk to Sales"
- [x] Footer — blurb, contact details, 3 link columns, copyright, legal links
- [x] Page composition — 1 banner / 1 main / 1 contentinfo, section ids in reference order, empty dangling-anchor set
- [x] Heading structure — 1 × h1, 4 × h2, 14 × h3
- [x] Document metadata — title "Stratos — Cloud Platform Template" + DM Sans `<link>` with display=swap
