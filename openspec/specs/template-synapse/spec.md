# Template: Synapse (SaaS Landing Page)

## Purpose

Synapse is a single-page SaaS landing template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib free "Nexus" website
template design (see TEMPLATES.md), built under a **different name**
(Synapse) with the monorepo stack: Next.js App Router (static export) +
React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Nexus" — SaaS software landing page
  (source: https://colorlib.com/wp/template/nexus/).
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/synapse`, ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour) — the React
  implementation itself was reconstructed from the live demo DOM
  (https://preview.colorlib.com/theme/nexus/) plus its `css/style.css`
  (66KB); the TEMPLATES.md screenshot (`nexus-free-template.jpg`) is the
  visual reference.
- **Section order (1:1):** Navbar (Home, About, Services, Pricing, Contact
  - "Free Trial" button + dark-mode toggle) → Hero ("Mass People Oriented
    Software" + Get Started / Download) → How It Works ("How It work for
    you" + tiles: Easy to use, Unlimited Colors, Unique Features) → CTA
    split ("We've made a life that will change you" + "We are here to listen
    from you deliver exellence" + Get Started Now) → Screenshots ("Unique
    Screens that work perfectly") → CTA split (inverted) → Pricing ("Choose
    Your Price Plan" + Real Basic $39 / Real Standard $69 / Real Premium
    $99 + Get Started) → Testimonials ("Feedback from Customers" + author
    "Mark Alviro Wiens") → CTA split → Impress ("Got Impressed to our
    features?" + "Request Free Demo") → Footer (Product/Company/Support
    columns, socials, copyright + Component Dock credit).
- **Design tokens (from the reference stylesheet):**
  - Primary **blue `#3bacf0`** with **cyan `#62ddff`** and deep blue
    `#4dabff`; yellow `#f8b600` accent.
  - Dark sections `#222222` (ink); light `#f9f9ff` (paper).
  - Fonts: **"Heebo"** (display) + **"Roboto"** (body), Google Fonts
    `<link>` in `layout.tsx` head.
  - Blue buttons with white text; rounded-full CTAs.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/synapse-<n>/<w>/<h>`); icons → lucide-react /
  inline SVG brand paths; no assets copied.
- **Next.js conversions:** the React `document.title` effect is replaced
  by the `metadata` export in `src/app/layout.tsx`; the Navbar keeps its
  class-based dark-mode toggle and is a `'use client'` component; all
  other sections are server components; anchor links stay plain `<a>`
  (in-page fragments work identically under static export); `<img>` is
  used instead of `next/image` because static export serves plain files
  and the images are remote seeded placeholders (no image optimizer).
- **Documented deviation (dangling anchor):** the reference's Navbar
  "Services" link pointed at `#services`, but no section carried that id
  (the how-it-works/features section is `#about`). The label is kept
  verbatim; the href now points at `#about`, which exists — the page
  test's anchor-resolution sweep enforces this.

Synapse lives in `apps/synapse` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Synapse",
anchor links to the page's sections, a "Free Trial" button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Synapse page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Synapse" and links to Home,
  About, Services, Pricing, and Contact
- **AND** the navbar SHALL show a "Free Trial" button and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Toggle cleanup on unmount

- **GIVEN** the Navbar has been mounted and the dark class applied
- **WHEN** the Navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root
  element

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and
two buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Mass People Oriented
  Software"
- **AND** it SHALL show "Get Started" and "Download" buttons

### Requirement: How-it-works section

The system SHALL render a how-it-works section with a heading and three
feature tiles.

#### Scenario: How-it-works content

- **GIVEN** the page is rendered
- **WHEN** the how-it-works section is displayed
- **THEN** it SHALL contain a heading "How It work for you"
- **AND** it SHALL show tiles titled "Easy to use", "Unlimited Colors",
  and "Unique Features"

### Requirement: CTA splits

The system SHALL render three CTA splits (one inverted) with the heading
"We've made a life that will change you", a blurb, and a "Get Started
Now" button.

#### Scenario: CTA split content

- **GIVEN** a CTA split is displayed
- **WHEN** it is inspected
- **THEN** it SHALL contain the heading "We've made a life that will
  change you"
- **AND** it SHALL show a blurb and a "Get Started Now" button

#### Scenario: Inverted variant

- **GIVEN** the page is rendered
- **WHEN** the CTA splits are compared
- **THEN** one split SHALL render in the inverted (light) variant and the
  image SHALL be ordered to the opposite side

### Requirement: Screenshots section

The system SHALL render a screenshots section with a heading and a row of
screenshot placeholder images.

#### Scenario: Screenshots content

- **GIVEN** the page is rendered
- **WHEN** the screenshots section is displayed
- **THEN** it SHALL contain a heading "Unique Screens that work perfectly"
- **AND** it SHALL show at least three screenshot placeholder images

### Requirement: Pricing section

The system SHALL render a pricing section with a heading and at least
three plans, each with a monthly price and a "Get Started" button.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Choose Your Price Plan"
- **AND** it SHALL show plans including "Real Basic" at "$39" and "Real
  Standard" at "$69"

#### Scenario: Plan features

- **GIVEN** the pricing section is displayed
- **WHEN** each plan is inspected
- **THEN** each plan SHALL list its space allowance plus the shared
  features, each marked with a check icon

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and at
least one customer quote with an author name.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Feedback from Customers"
- **AND** it SHALL show a quote attributed to "Mark Alviro Wiens"

### Requirement: Impress section

The system SHALL render an impress section with a heading and a "Request
Free Demo" button.

#### Scenario: Impress content

- **GIVEN** the page is rendered
- **WHEN** the impress section is displayed
- **THEN** it SHALL contain a heading "Got Impressed to our features?"
- **AND** it SHALL show a "Request Free Demo" button

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show link columns (Product, Company, Support) and a
  copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Synapse app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Synapse — SaaS Landing Template"
  (via the `metadata` export in `src/app/layout.tsx`)

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** they SHALL match the reference order: home, about, screenshots,
  pricing, contact (CTA splits and content sections in their reference
  positions between them)

#### Scenario: In-page anchors resolve

- **GIVEN** the page is rendered
- **WHEN** every `href="#…"` anchor is inspected
- **THEN** each fragment SHALL resolve to an element that exists on the
  page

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
under `apps/synapse/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/synapse/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Synapse" and links to Home, About, Services, Pricing, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Mass People Oriented Software"
- [x] How-it-works section — it SHALL contain a heading "How It work for you"
- [x] CTA splits — it SHALL contain the heading "We've made a life that will change you"
- [x] Screenshots section — it SHALL contain a heading "Unique Screens that work perfectly"
- [x] Pricing section — it SHALL contain a heading "Choose Your Price Plan"
- [x] Testimonials section — it SHALL contain a heading "Feedback from Customers"
- [x] Impress section — it SHALL contain a heading "Got Impressed to our features?"
- [x] Footer — it SHALL show link columns and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
