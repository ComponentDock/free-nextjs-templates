# Template: Pinnacle (Architecture Template)

## Purpose

Pinnacle is a single-page architecture studio landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
free "Sparsh" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** "Sparsh" — architecture template (source link in
  TEMPLATES.md).
- **Primary reference:** the React twin `/root/free-react-templates/apps/pinnacle`
  — this port is section-for-section from it (layout, copy, colours, fonts,
  responsive behaviour), converting `document.title` → `metadata`, the Vite
  entry (`index.html`/`main.tsx`) → App Router layout/page, and keeping the
  static export valid (no server-only APIs, no dynamic routes).
- **Secondary reference:** the live preview and the screenshot linked in
  TEMPLATES.md.
- **Section order (1:1):** Navbar (Pinnacle + yellow dot; Home, About,
  Projects, Service, Contact; dark-mode toggle; full-screen mobile menu,
  transparent over the hero) → Hero (`#home`, 3-slide carousel — seeded
  photos with a navy overlay, bottom card with level-1 "Dream Heaven City",
  blurb and bordered "Details" link → `#about`, prev/next arrows with
  wrap-around, dot indicators) → About (`#about` — photo with the yellow
  "26 Years of Creativity" badge, "About our Company" eyebrow, "We've been
  creating Awesome Since 1992", two blurb paragraphs, "Read More" link) →
  Overview (dark stats band: 286+ Projects done, 942+ Happy Clients, 263+
  Real professionals, 2000+ Cups of Coffee — translucent cards that fill
  yellow on hover) → Portfolio (`#projects` — "OUR PORTFOLIO" eyebrow,
  "Latest Completed Projects", 4 alternating cards `pinnacle-portfolio-1..4`
  with date / "Pure Bedroom Architecture" / blurb / "Read More", plus 2 extra
  cards revealed by "Load More Projects") → Estimate (yellow CTA band —
  "Get to Know Project Estimate?" + copy + dark "Get Estimate" button →
  `#contact`) → Testimonials ("OUR TESTIMONIAL" eyebrow, "What People Say
  About Us", 2 quote cards — Falcon Astle / Google Android) → Footer
  (`#contact` — Top Products / Quick Links / Features / Resources columns,
  Newsletter form with subscribe confirmation, Facebook / X / Instagram /
  LinkedIn circles, copyright bar © 2026 Pinnacle + Component Dock credit).
- **Design tokens (from the React twin's `globals.css`, measured from the
  reference stylesheet):** brand yellow `#f9cc41` (buttons, eyebrows, badge,
  accents), brand-dark (hover) `#e2b62a`; ink/navy `#262533` (headings, hero
  and footer base, dark buttons); mist `#8f8f8f`; paper `#f9f9ff`; night
  `#262533`. A `--color-primary-*` scale carries the brand yellow so shared
  ui `Button`/`ButtonLink` primary variants resolve to it. Fonts: **Oswald**
  (display, uppercase headings) + **Roboto** (body) via Google Fonts
  `<link>` tags in the root layout; `next/font` avoided because its
  bundler-only loader does not run under vitest. The page starts in dark
  mode (the original design is dark navy) — the navbar toggle flips the
  `.dark` class on `<html>` with unmount cleanup.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/pinnacle-<n>/<w>/<h>`); icons → lucide-react
  (ChevronLeft, ChevronRight, Menu, X, Building2, Smile, Users, Coffee,
  ArrowRight); social brands → inline SVG BrandIcon (lucide-react dropped
  brand glyphs); no assets copied. The hero is a functional slide carousel
  (prev/next with wrap-around + dots), the portfolio a functional "Load
  More" reveal, the newsletter a functional confirmation. The React twin
  leaves its `#service` anchors without a target; this port binds them to
  the estimate CTA band (`id="service"`), the natural service-offer section
  in the nav order Home → About → Projects → Service → Contact.

Pinnacle lives in `apps/pinnacle` and uses shared components from
`packages/ui` (`cn`).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                                      |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Brand (stated in this prep) | `#f9cc41` | live sheet paints it ×71 — `background` on `.section-intro__title.left-border:after`; style.css (57,448 B, sha256 af8a6aa86e32) · <https://preview.colorlib.com/theme/sparsh/> |
| Surface (measured)          | `#4cd3e3` | paints it ×7 — `background` on `.genric-btn.success`; style.css (57,448 B, sha256 af8a6aa86e32) · <https://preview.colorlib.com/theme/sparsh/>                                 |

Recorded so the palette is machine-readable: the prep already states this colour in its design notes, and this row carries the same value with the live-sheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Pinnacle",
anchor links to the page's sections, a dark-mode toggle button, and a
closable full-screen mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Pinnacle page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Pinnacle" and links to Home, About, Projects, Service, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** removing the navbar SHALL remove the `.dark` class from the document root (unmount cleanup)

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered on a narrow viewport
- **WHEN** the user presses the open-menu button
- **THEN** a full-screen menu SHALL appear with the same section links
- **AND** pressing the close button or any menu link SHALL close it

### Requirement: Hero section

The system SHALL render a full-width hero carousel with a headline and a
"Details" link.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Dream Heaven City"
- **AND** it SHALL show a "Details" link pointing at `#about`

#### Scenario: Hero carousel navigation

- **GIVEN** the hero carousel is rendered with three seeded slides
- **WHEN** the user presses the next/previous buttons or a dot indicator
- **THEN** the active slide SHALL change accordingly
- **AND** the previous button on the first slide SHALL wrap to the last slide

### Requirement: About section

The system SHALL render an about section with a heading, copy, a "26 Years
of Creativity" badge, and a "Read More" link.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain the eyebrow "About our Company" and the heading "We've been creating Awesome Since 1992"
- **AND** it SHALL show a "26" badge labelled "Years of Creativity"
- **AND** it SHALL show a "Read More" link

### Requirement: Overview section

The system SHALL render an overview section with four stat counters.

#### Scenario: Overview content

- **GIVEN** the page is rendered
- **WHEN** the overview section is displayed
- **THEN** it SHALL show four stat counters (286+, 942+, 263+, 2000+) with the labels Projects done, Happy Clients, Real professionals, and Cups of Coffee

### Requirement: Portfolio section

The system SHALL render a portfolio section with project cards and a
"Load More Projects" button.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL show the eyebrow "OUR PORTFOLIO" and the heading "Latest Completed Projects"
- **AND** it SHALL show four project cards with dates, titles, and "Read More" links

#### Scenario: Load more projects

- **GIVEN** the portfolio section is displayed
- **WHEN** the user presses "Load More Projects"
- **THEN** two additional project cards SHALL appear and the button SHALL disappear

### Requirement: Estimate call to action

The system SHALL render a yellow call-to-action band with a "Get Estimate"
link, carrying `id="service"` so the navbar's Service link resolves.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the call-to-action section is displayed
- **THEN** it SHALL show a "Get to Know Project Estimate?" heading
- **AND** it SHALL show a "Get Estimate" link pointing at `#contact`
- **AND** the section element SHALL carry the id `service`

### Requirement: Testimonials

The system SHALL render a testimonials section with quote cards.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the eyebrow "OUR TESTIMONIAL" and the heading "What People Say About Us"
- **AND** it SHALL show two quote cards attributing "Falcon Astle" / "Google Android"

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show link columns (Top Products, Quick Links, Features, Resources)
- **AND** it SHALL show a newsletter form with an email field and a subscribe button
- **AND** it SHALL show social links (Facebook, X, Instagram, LinkedIn)
- **AND** it SHALL show a copyright line "© 2026 Pinnacle. All rights reserved."

#### Scenario: Newsletter subscribe

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user enters an email and presses subscribe
- **THEN** a confirmation message SHALL appear in place of the form

### Requirement: Document metadata

The system SHALL export App Router metadata for the page title and
description instead of mutating `document.title` at runtime.

#### Scenario: Document title and description

- **GIVEN** the app is built
- **WHEN** the exported HTML is inspected
- **THEN** the title SHALL be "Pinnacle — Architecture Template"
- **AND** the description SHALL name Pinnacle and the stack

### Requirement: Google Fonts

The system SHALL load the original design's fonts (Oswald display, Roboto
body) from Google Fonts via `<link>` tags in the root layout.

#### Scenario: Oswald and Roboto stylesheet

- **GIVEN** the root layout is rendered
- **WHEN** the document head is inspected
- **THEN** a stylesheet link to `fonts.googleapis.com/css2` SHALL include `Oswald` and `Roboto`
- **AND** it SHALL request `display=swap`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and every in-page anchor SHALL resolve.

#### Scenario: Full page render

- **GIVEN** the Pinnacle page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the sections SHALL appear in the reference order: hero, about, overview, portfolio, estimate, testimonials

#### Scenario: Anchor sweep

- **GIVEN** the full page is rendered
- **WHEN** every `href="#…"` anchor on the page is collected
- **THEN** each anchor's target id SHALL exist on the page

### Requirement: Accessibility

The system SHALL expose exactly one banner, one main, and one contentinfo
landmark, named interactive controls, and a single level-1 heading.

#### Scenario: Landmarks and names

- **GIVEN** the page is rendered
- **WHEN** the accessibility tree is inspected
- **THEN** there SHALL be exactly one banner, one main, and one contentinfo landmark
- **AND** icon-only buttons (menu, carousel arrows, dots, subscribe) SHALL have accessible names
- **AND** there SHALL be exactly one level-1 heading

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/pinnacle/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/pinnacle/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Pinnacle", links Home / About / Projects / Service / Contact, dark-mode toggle with unmount cleanup, closable full-screen mobile menu
- [x] Hero section — level-1 "Dream Heaven City", the "Details" link, three seeded slides, prev/next with wrap-around and dot indicators
- [x] About section — "About our Company" eyebrow, the heading, the 26 badge, two blurbs, and the "Read More" link
- [x] Overview section — four stat counters 286+ / 942+ / 263+ / 2000+ with their labels
- [x] Portfolio section — "OUR PORTFOLIO", "Latest Completed Projects", four cards with date / title / "Read More", and "Load More Projects" revealing two more
- [x] Estimate call to action — "Get to Know Project Estimate?", the "Get Estimate" link, and `id="service"` on the band
- [x] Testimonials section — "OUR TESTIMONIAL", "What People Say About Us", two Falcon Astle quote cards
- [x] Footer — four link columns, newsletter form with confirmation, four labelled social links, copyright line
- [x] Document metadata — title "Pinnacle — Architecture Template" and a Next.js description
- [x] Google Fonts — Oswald + Roboto stylesheet with display=swap linked from the root layout
- [x] Page composition — banner/main/contentinfo landmarks, reference section order, every `#`-anchor resolves
- [x] Accessibility — exactly one banner/main/contentinfo, named icon controls, one level-1 heading
- [x] Component Dock attribution — footer link to https://www.componentdock.com/
- [x] No source-site references in any app file or filename
