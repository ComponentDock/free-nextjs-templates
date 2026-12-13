# Template: Soar (Domain & Hosting Landing Page)

## Purpose

Soar is a single-page domain/hosting landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Raptor" website template design (see TEMPLATES.md), built under a
**different name** (Soar) with the monorepo stack: Next.js App Router
(static export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Raptor" — Free Bootstrap 4 domain & hosting
  template (source: https://colorlib.com/wp/template/raptor/).
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/soar`, ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour). The React
  implementation itself analyzed the live preview
  (`https://preview.colorlib.com/theme/raptor/`, HTTP 200 — full rendered
  DOM + `css/style.css` extracted); the TEMPLATES.md screenshot
  (`raptor-free-template.jpg`) is the visual reference.
- **Section order (1:1):** Navbar (Home, Domain, Pricing, Contact +
  "Get started") → Hero (`#home`, "Design. Development. Hosting." +
  blurb + Get started / Get domain on a teal→green diagonal gradient) →
  Domain search (`#domain`, "Get A Domain Name" + search form + TLD
  prices .com 9.75 / .net 9.90 / .biz 8.95 / .me 7.95) → Services
  (`#services`, "Why choose us" + 100% Uptime Guarantee, Safe and
  Secured, Our Dedicated Support) → Pricing (`#pricing`, "Our Best
  Pricing" + Free $0, Startup $19, Premium $49, Pro $99) → Fun facts
  (`#fun-facts`, "Some fun facts" + "More than 100,000 websites hosted"
  - 4 stats) → Testimonials (`#testimonials`, "Our satisfied customer
    says" + Dennis Green, Marketing Manager) → How it works
    (`#how-it-works`, tabs Next gen VPS / Performance / Effectiveness) →
    Newsletter (`#newsletter`, "Subscribe to our Newsletter" + email form)
    → Recent Blog (`#blog`, 3 cards) → Footer (`#contact`, brand + Quick
    Links + Useful Links + Contact Information + copyright).
- **Design tokens (from the reference stylesheet):** primary teal
  **`#2ebdc4`** with green accent **`#68e5b2`** (hero
  `linear-gradient(135deg, #2ebdc4 0%, #68e5b2 100%)`); light-blue
  buttons `#78d5ef`; green CTA accent `#22d47b`; dark text `#3a4348`;
  muted `#6c757d`; **Poppins** (body) + **Work Sans** (display) via
  Google Fonts `<link>` in `layout.tsx` head.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/soar-<n>/<w>/<h>`); icons → lucide-react; social
  icons → inline SVG brand paths; domain search + newsletter forms
  prevent default (no backend); no assets copied.
- **Next.js conversions:** the React `document.title` effect is replaced
  by the `metadata` export in `src/app/layout.tsx`; the Navbar
  (dark-mode toggle), DomainSearch (form state), HowItWorks (tabs) and
  Newsletter (form state) are `'use client'` components; every other
  section is a server component; anchor links stay plain `<a>`
  (in-page fragments work identically under static export); `<img>` is
  used instead of `next/image` because static export serves plain files
  and the images are remote seeded placeholders (no image optimizer).
- **Anchors:** every `#`-anchor in the React reference resolves on the
  composed page (`#home`, `#domain`, `#services`, `#pricing`,
  `#fun-facts`, `#testimonials`, `#how-it-works`, `#newsletter`,
  `#blog`, `#contact` are all carried by sections/the footer) — no
  anchor delta this time; the page test's sweep asserts it anyway.

Soar lives in `apps/soar` and uses shared components from
`packages/ui` (ButtonLink, Card, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Soar",
anchor links to the page's sections, a "Get started" button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Soar page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Soar" and links to Home,
  Domain, Pricing, and Contact
- **AND** the navbar SHALL show a "Get started" button and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Toggle cleanup on unmount

- **GIVEN** the Navbar has been mounted and the dark class applied
- **WHEN** the Navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root
  element

### Requirement: Hero section

The system SHALL render a full-width hero with a headline and two
buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Design. Development.
  Hosting."
- **AND** it SHALL show "Get started" and "Get domain" buttons

### Requirement: Domain search section

The system SHALL render a domain search section with a heading, a
search form, and a list of domain extensions with prices.

#### Scenario: Domain search content

- **GIVEN** the page is rendered
- **WHEN** the domain search section is displayed
- **THEN** it SHALL contain a heading "Get A Domain Name"
- **AND** it SHALL show a search form and prices for .com, .net, .biz,
  and .me extensions

#### Scenario: Domain search submit

- **GIVEN** the domain search form is displayed
- **WHEN** the user submits a domain query
- **THEN** the form SHALL prevent the default submission and clear the
  input (no backend)

### Requirement: Services section

The system SHALL render a services section with a heading and three
service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Why choose us"
- **AND** it SHALL show cards titled "100% Uptime Guarantee", "Safe and
  Secured", and "Our Dedicated Support"

### Requirement: Pricing section

The system SHALL render a pricing section with a heading and four
plans, each with a price and a "Get Started" button.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Our Best Pricing"
- **AND** it SHALL show plans "Free" ($0), "Startup" ($19), "Premium"
  ($49), and "Pro" ($99)
- **AND** each plan SHALL have a "Get Started" button

### Requirement: Fun facts section

The system SHALL render a fun facts section with a heading and four
counter stats.

#### Scenario: Fun facts content

- **GIVEN** the page is rendered
- **WHEN** the fun facts section is displayed
- **THEN** it SHALL contain a heading "Some fun facts"
- **AND** it SHALL show stats for "CMS Installation", "Awards Won",
  "Registered Domains", and "Satisfied Customers"

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading, a quote,
and an author.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Our satisfied customer says"
- **AND** it SHALL show a quote and the author "Dennis Green" with role
  "Marketing Manager"

### Requirement: How it works section

The system SHALL render a "How it works" section with a tab list and a
feature description.

#### Scenario: How it works content

- **GIVEN** the page is rendered
- **WHEN** the how-it-works section is displayed
- **THEN** it SHALL contain a heading "How it works"
- **AND** it SHALL show tabs "Next gen VPS", "Performance", and
  "Effectiveness"

#### Scenario: Tab switching

- **GIVEN** the how-it-works tabs are displayed
- **WHEN** the user activates the "Performance" tab
- **THEN** the active tab SHALL change and the description SHALL update

### Requirement: Newsletter section

The system SHALL render a newsletter section with a heading, a blurb,
and an email form.

#### Scenario: Newsletter content

- **GIVEN** the page is rendered
- **WHEN** the newsletter section is displayed
- **THEN** it SHALL contain a heading "Subscribe to our Newsletter"
- **AND** it SHALL show an email input and a subscribe button

#### Scenario: Newsletter submit

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an email address
- **THEN** the form SHALL prevent the default submission and clear the
  input

### Requirement: Blog section

The system SHALL render a blog section with a heading and three blog
cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Recent Blog"
- **AND** it SHALL show three cards, each with a date, author, comments
  count, and a title

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Quick Links, Useful Links, and Contact
  Information columns and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)
- **AND** the footer SHALL carry `id="contact"` so the contact anchors
  resolve

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Soar app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Soar — Domain & Hosting
  Template" (via the `metadata` export in `src/app/layout.tsx`)

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** they SHALL match the reference order: home, domain, services,
  pricing, fun-facts, testimonials, how-it-works, newsletter, blog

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
under `apps/soar/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/soar/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Soar" and links to Home, Domain, Pricing, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Design. Development. Hosting."
- [x] Domain search section — it SHALL contain a heading "Get A Domain Name"
- [x] Services section — it SHALL contain a heading "Why choose us"
- [x] Pricing section — it SHALL contain a heading "Our Best Pricing"
- [x] Fun facts section — it SHALL contain a heading "Some fun facts"
- [x] Testimonials section — it SHALL contain a heading "Our satisfied customer says"
- [x] How it works section — it SHALL contain a heading "How it works"
- [x] Newsletter section — it SHALL contain a heading "Subscribe to our Newsletter"
- [x] Blog section — it SHALL contain a heading "Recent Blog"
- [x] Footer — it SHALL show Quick Links, Useful Links, and Contact Information columns and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
