# Template: Keyhaven (Real Estate Template)

## Purpose

Keyhaven is a single-page luxury real-estate landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Estatehub" website template design (see TEMPLATES.md — THREE copies:
Astro, Real Estate and Tailwind Css category lines), built under a different
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/keyhaven` — ported section-for-section
  (layout, copy, colours, fonts, responsive behaviour), converting the
  Vite entry to the App Router (`layout.tsx` + `page.tsx`, `metadata` export
  instead of the twin's `document.title` effect).
- **Original:** ColorLib "Estatehub" — luxury real-estate template
  (source: https://colorlib.com/wp/template/estatehub/). TEMPLATES.md has
  **THREE copies** of this item — all three are marked `[x]` when done.
- **Secondary references:** the TEMPLATES.md screenshot
  (`estatehub-template-1770211352442.jpg`) and the live preview
  https://preview.colorlib.com/theme/estatehub/. This port follows the twin.
- **Visual design (from screenshot + twin):** upscale real-estate listing
  site. Dark full-bleed photo hero with a gradient wash, serif display
  headline with a green accent phrase, a white search card with Buy/Rent/Sell
  tabs and three selects. White / gray-50 alternating body sections, brand
  green (Tailwind green scale) used for accents, prices, icons and the CTA
  band. Serif display type (Playfair Display) for headings + sans (Inter) for
  body.
- **Section order (1:1, from the twin):**
  1. Navbar (fixed, `bg-white/95` blur): green Building2 tile + serif
     "Keyhaven" wordmark → `#home`; links Properties (`#properties`), Agents
     (`#agents`), About (`#why-choose`), Contact (`#contact`); outline
     "List Your Property" button → `#properties`; dark-mode toggle;
     hamburger → `#mobile-menu` with the same links + CTA.
  2. Hero (`#home`, `min-h-[85vh]`, dark): seeded picsum background
     (`keyhaven-hero`, 1920×1080) under a `bg-gradient-to-t` wash; H1 "Find
     Your <span green>Dream Home</span>"; sub "Discover luxury properties in
     the most prestigious neighborhoods with our expert guidance."; search
     card with Buy / Rent / Sell tabs (aria-pressed, hidden `status` input),
     Location / Property Type / Price Range selects and a Search submit
     button (form submit prevented client-side); three quick stats 500+
     Properties Listed / $2B+ Sales Volume / 15+ Years Experience.
  3. Stats strip (id-less, `border-b`): $2B+ Total Sales Volume, 500+
     Properties Sold, 15+ Years Experience, 98% Client Satisfaction.
  4. Featured Properties (`#properties`): H2 + sub + "View All Properties"
     link; 4 cards (`keyhaven-1..4`): Luxury Manhattan Penthouse $8.5M (New
     badge, horizontal `lg:flex` card), Modern Brooklyn Townhouse $3.2M,
     Waterfront Hamptons Estate $24.5M, Tribeca Industrial Loft $4.8M — each
     with For Sale badge, price chip, location and beds/baths/sqft.
  5. Why Choose (`#why-choose`, `bg-gray-50`): H2 "Why Choose Keyhaven" + 4
     icon cards (Trusted Expertise, Exclusive Listings, Personal Service,
     Best Value).
  6. Agents (`#agents`, `bg-gray-50`): H2 "Meet Our Agents" + 3 cards
     (Sarah Mitchell / Michael Chen / Jennifer Ross) with seeded circular
     portraits (`keyhaven-<firstname-lastname>`), role, sales line, tag
     chips, Call (`tel:`) and Email (`mailto:`) links, plus a "View All
     Agents" link.
  7. Testimonials (id-less): H2 "What Our Clients Say" + 3 quote figures
     (David & Emma Thompson / Robert Chen / Sofia Martinez) with property
     caption, role, seeded avatar (`keyhaven-<slug>`) and a Quote icon;
     first figure white/shadowed, the rest gray-50.
  8. CTA banner (id-less, `bg-primary-700` with a 20px grid overlay): H2
     "Ready to Find Your Dream Home?", white "Browse Properties" →
     `#properties` + outline "Contact Us" → `#contact`.
  9. Footer (`id="contact"`, `bg-gray-50`): green tile + serif "Keyhaven" →
     `#home`, blurb, 4 inline-SVG socials (Facebook / Instagram / LinkedIn /
     YouTube → `#`), Quick Links (6 → sections), Neighborhoods (6 → `#`),
     Contact Us address (100 Park Avenue, Suite 500 / New York, NY 10017 /
     `tel:+155****5678` / `mailto:info@keyhaven.example`), legal links
     (Privacy Policy / Terms of Service / Fair Housing → `#`), "© 2026
     Keyhaven. All rights reserved." + Component Dock credit line.
- **Design tokens (from the twin's `index.css`, Tailwind v4 `@theme`):**
  - primary (green scale): 50 `#f0fdf4`, 100 `#dcfce7`, 200 `#bbf7d0`,
    300 `#86efac`, 400 `#4ade80`, 500 `#22c55e`, 600 `#16a34a`, 700
    `#15803d`, 800 `#166534`, 900 `#14532d`.
  - Fonts: **Playfair Display** (display serif) + **Inter** (body), loaded
    via one Google Fonts `<link>` in `layout.tsx`
    (`family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700`),
    mapped to `--font-serif` / `--font-sans`.
  - Class-based dark variant `@custom-variant dark (&:where(.dark, .dark *))`;
    sections alternate `bg-white` / `bg-gray-50` (dark: `bg-gray-950` /
    `bg-gray-900`).
- **Recreation decisions:** decorative `#` anchors (footer socials,
  neighborhoods, legal links) are kept 1:1 — this port does not invent ids
  or re-point hrefs, so the page's dangling-anchor set is exactly `{""}`.
  Photos → seeded picsum
  (`https://picsum.photos/seed/keyhaven-<seed>/<w>/<h>`: hero 1920×1080,
  properties 800×600, agents 400×400, testimonial avatars 100×100); icons →
  lucide-react + inline SVG brand socials; no assets copied. The masked
  `tel:+155****…` hrefs from the twin are preserved verbatim.
- **Next.js deltas vs the twin:** title/description come from the
  `metadata` export in `layout.tsx` (no `document.title` effect); the
  dark-mode preference restore keeps the twin's `useState` initializer but
  guards the `window.localStorage` read with `typeof window !== 'undefined'`
  (the twin's unguarded read would throw during static-export prerender);
  interactive components carry `'use client'`;
  the page is statically exported (`output: 'export'`); `<html>` keeps the
  twin's `scroll-smooth` class.

Keyhaven lives in `apps/keyhaven` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site wordmark,
anchor links, a primary CTA and a dark-mode toggle.

#### Scenario: Navbar content

- **GIVEN** the Keyhaven page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the wordmark "Keyhaven" next to a green
  Building2 tile
- **AND** SHALL show links for Properties, Agents, About and Contact
- **AND** SHALL show a "List Your Property" button linking to
  `#properties`
- **AND** SHALL show a dark-mode toggle button

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user activates the hamburger toggle
- **THEN** a collapsible menu (`#mobile-menu`) SHALL show the same nav links
  and the "List Your Property" button
- **AND** the toggle SHALL expose the menu state via `aria-expanded`
- **AND** activating a menu link or the CTA SHALL close the menu

### Requirement: Hero section

The system SHALL render a dark photo hero with a background image, a serif
headline with a green accent phrase, a property search card and quick stats.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the headline "Find Your Dream Home" with "Dream
  Home" in a green accent span
- **AND** SHALL show the sub-paragraph about luxury properties in
  prestigious neighborhoods
- **AND** the background image SHALL sit under a top-fading dark gradient
  overlay

#### Scenario: Property search card

- **GIVEN** the hero is displayed
- **WHEN** the search card is inspected
- **THEN** it SHALL show Buy / Rent / Sell tabs with `aria-pressed` state
  (Buy active by default) bound to a hidden `status` input
- **AND** SHALL show Location, Property Type and Price Range selects with
  the reference option lists
- **AND** SHALL show a Search submit button
- **AND** submitting the form SHALL NOT navigate the page

#### Scenario: Hero quick stats

- **GIVEN** the hero is displayed
- **WHEN** the quick stats are rendered
- **THEN** they SHALL show 500+ Properties Listed, $2B+ Sales Volume and
  15+ Years Experience

### Requirement: Stats strip

The system SHALL render a stats strip with four statistics.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats strip is displayed
- **THEN** it SHALL show $2B+ Total Sales Volume, 500+ Properties Sold, 15+
  Years Experience and 98% Client Satisfaction

### Requirement: Featured properties section

The system SHALL render a "Featured Properties" section with four listing
cards.

#### Scenario: Featured properties content

- **GIVEN** the page is rendered
- **WHEN** the section is displayed
- **THEN** it SHALL show the heading "Featured Properties" with a sub and a
  "View All Properties" link
- **AND** SHALL show four cards: Luxury Manhattan Penthouse ($8.5M),
  Modern Brooklyn Townhouse ($3.2M), Waterfront Hamptons Estate ($24.5M) and
  Tribeca Industrial Loft ($4.8M)
- **AND** each card SHALL show a For Sale badge, its location and its
  beds/baths/sqft line

#### Scenario: First card emphasis

- **GIVEN** the featured properties are displayed
- **WHEN** the first card is inspected
- **THEN** it SHALL carry the "New" badge
- **AND** SHALL use the horizontal (`lg:flex`) layout at large viewports
- **AND** no other card SHALL carry the "New" badge or that layout

### Requirement: Why-choose section

The system SHALL render a "Why Choose Keyhaven" section with four feature
cards.

#### Scenario: Why-choose content

- **GIVEN** the page is rendered
- **WHEN** the section is displayed
- **THEN** it SHALL show the heading "Why Choose Keyhaven" with a sub
- **AND** SHALL show four cards: Trusted Expertise, Exclusive Listings,
  Personal Service and Best Value, each with an icon, title and description

### Requirement: Agents section

The system SHALL render a "Meet Our Agents" section with three agent cards
and a view-all link.

#### Scenario: Agents content

- **GIVEN** the page is rendered
- **WHEN** the section is displayed
- **THEN** it SHALL show the heading "Meet Our Agents" with a sub
- **AND** SHALL show three cards: Sarah Mitchell (Senior Partner, $500M+ in
  sales), Michael Chen (Senior Agent, $250M+) and Jennifer Ross (Agent,
  $150M+)
- **AND** each card SHALL show a seeded circular portrait, tag chips and
  Call / Email links
- **AND** the section SHALL end with a "View All Agents" link

### Requirement: Testimonials section

The system SHALL render a testimonials section with three quote figures.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the section is displayed
- **THEN** it SHALL show the heading "What Our Clients Say" with a sub
- **AND** SHALL show three quotes from David & Emma Thompson (Homeowners,
  Manhattan Penthouse), Robert Chen (Investor, Multiple Properties) and
  Sofia Martinez (First-time Buyer, Brooklyn Condo)
- **AND** each figure SHALL show a seeded avatar, name, role and property
  caption

### Requirement: CTA banner

The system SHALL render a green call-to-action banner with two links.

#### Scenario: CTA banner content

- **GIVEN** the page is rendered
- **WHEN** the banner is displayed
- **THEN** it SHALL show the heading "Ready to Find Your Dream Home?" with
  a sub-paragraph
- **AND** SHALL show a "Browse Properties" link to `#properties` and a
  "Contact Us" link to `#contact`
- **AND** the band SHALL carry the subtle 20px grid-pattern overlay

### Requirement: Footer

The system SHALL render a footer with brand info, link columns, contact
details and legal links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the Keyhaven brand with a blurb and four social
  icon links (Facebook, Instagram, LinkedIn, YouTube)
- **AND** SHALL show Quick Links, Neighborhoods and Contact Us columns
- **AND** SHALL show the address (100 Park Avenue, Suite 500 / New York, NY
  10017), the phone link and the `info@keyhaven.example` mail link
- **AND** SHALL show legal links (Privacy Policy, Terms of Service, Fair
  Housing) and the copyright line "© 2026 Keyhaven. All rights reserved."
- **AND** the footer SHALL carry `id="contact"` (the contact anchor target)

### Requirement: Dark mode

The system SHALL support a class-based dark mode that toggles `.dark` on
the document root, persists the preference and restores it on mount.

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered in light mode
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** pressing it again SHALL remove the class

#### Scenario: Persistence and restore

- **GIVEN** the dark preference was stored as `keyhaven-dark` = `1`
- **WHEN** the navbar mounts
- **THEN** the `.dark` class SHALL be applied to the document root
- **AND** toggling SHALL write the preference back to local storage

#### Scenario: Unmount cleanup

- **GIVEN** the navbar is mounted with the `.dark` class applied
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner, a
main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Keyhaven app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** SHALL include a "Skip to main content" link targeting `#main`
- **AND** the document title SHALL be "Keyhaven — Real Estate Template"
  (via the `metadata` export in `layout.tsx`)

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside `main` are listed in order
- **THEN** their ids SHALL be `home`, null, `properties`, `why-choose`,
  `agents`, null, null (hero, stats strip, featured properties, why choose,
  agents, testimonials, CTA banner)

#### Scenario: Heading structure and anchors

- **GIVEN** the page is rendered
- **WHEN** headings and anchors are counted
- **THEN** there SHALL be exactly one level-1, five level-2, eleven level-3
  and three level-4 headings
- **AND** every `#`-anchor SHALL resolve to an in-page target except the
  decorative `#` hrefs, so the dangling set SHALL be exactly `{""}`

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
`apps/keyhaven/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/keyhaven/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx tsc --noEmit` passes for `apps/keyhaven`
- [x] `npx eslint .` passes (0 errors)
- [x] `bash scripts/verify-app.sh keyhaven` passes (typecheck + lint + 100%
      coverage tests + build)
- [x] Navbar: wordmark, 4 links, "List Your Property" button, dark-mode
      toggle (both directions + unmount cleanup + persistence), mobile menu
- [x] Hero: background image + gradient overlay, H1 with green accent,
      sub-paragraph, Buy/Rent/Sell search card with 3 selects + Search
      button, 3 quick stats
- [x] Stats strip: 4 statistics ($2B+ / 500+ / 15+ / 98%)
- [x] Featured Properties: heading + View All link, 4 cards with badges and
      specs, first card horizontal with the New badge
- [x] Why Choose: 4 feature cards with icons
- [x] Agents: 3 agent cards with portrait, role, sales, tags, Call/Email
      links + View All Agents
- [x] Testimonials: 3 quote figures with avatar, property, name and role
- [x] CTA banner: heading, sub, Browse Properties + Contact Us links,
      20px grid overlay
- [x] Footer: brand, 4 socials, Quick Links, Neighborhoods, Contact Us
      details, legal links, copyright, `id="contact"`
- [x] Dark mode toggles `.dark`, persists to `keyhaven-dark`, restores on
      mount, cleans up on unmount
- [x] Page composition: skip link, banner/main/contentinfo, title via
      `metadata`, section ids `home, null, properties, why-choose, agents,
null, null`, heading counts 1/5/11/3, dangling anchor set `{""}`
- [x] Placeholder images via seeded picsum (`seed/keyhaven-<seed>/<w>/<h>`)
- [x] Brand green scale `#22c55e` in `@theme`; Playfair Display + Inter via
      Google Fonts `<link>`
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
