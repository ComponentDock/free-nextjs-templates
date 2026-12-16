# Template: Chisel (Architecture Template)

## Purpose

Chisel is a single-page architecture firm website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
free "Reshape" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** "Reshape" — architecture firm template (source link in
  TEMPLATES.md).
- **Primary reference:** the React twin `/root/free-react-templates/apps/chisel`
  — this port is section-for-section from it (layout, copy, colours, fonts,
  responsive behaviour), converting `document.title` → `metadata`, react-router
  idioms → plain in-page anchors, and Vite entry → App Router layout/page.
- **Secondary reference:** the live preview and the screenshot linked in
  TEMPLATES.md.
- **Section order (1:1):** Navbar (Chisel brand with the blue dot + Home,
  About us, Our services, Portfolio, Contact us; transparent over the hero)
  → Hero (split — eyebrow paragraph + level-1 "We are Chisel, and we shape
  buildings." + "About us" blue button + "Our services" black button, right
  architectural photo) → Stats band (dark strip: 1087 Number of Projects, 57
  Year of Experience, 670 Number of Employees, 900 Number of Clients) → About
  (photo + "About us" eyebrow + "Chisel shapes buildings from concept to
  completion." + two paragraphs + "About us" link) → Services ("OUR SERVICES"
  eyebrow + intro heading + 6 cards: Construction Consultation, House
  Renovation, Planning, Interior Design, Architecture, Installation Works —
  each with an icon circle, blurb, "Learn more") → Portfolio ("PORTFOLIO"
  heading + photo + project title slider (Project Title One..Four) with
  "See Case Study" button and prev/next controls) → Testimonials (avatar,
  blockquote, "James Anderson") → Blog ("Blog Posts" + 4 cards: image +
  "Separated they live in" + "Aug 4, 2020 by Admin in Architect") → Footer
  (dark `#222` 4 columns — Home links, Practice Area, Services, Contact
  address/phone/email — + "Connect" social circles + black copyright bar).
- **Design tokens (from the React twin's `globals.css`, measured from the
  reference stylesheet):** brand blue `#0779e4` (buttons, logo dot, icon
  circles, social circles), brand-dark (hover) `#0883f7`; black secondary
  buttons `#000000` (hover `#0a0a0a`); ink `#000000`; mist `#6c757d`; paper
  `#f8f9fa`; charcoal `#222222` (footer). A `--color-primary-*` scale carries
  the brand blue so the shared ui `ButtonLink` primary resolves to it. Font:
  Mulish 300–900 via a Google Fonts `<link>` in the root layout (the original
  links it in `index.html`); `next/font` avoided because its bundler-only
  loader does not run under vitest. Hero: min-h-screen split grid; section
  padding ~py-20 / lg:py-28.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/chisel-<n>/<w>/<h>`); icons → lucide-react (HardHat,
  Wrench, DraftingCompass, PencilRuler, Building2, Ruler, ArrowLeft,
  ArrowRight, Menu, X); social brands → inline SVG BrandIcon (lucide-react
  dropped brand glyphs); no assets copied. The portfolio slider is functional
  (prev/next with wrap-around).

Chisel lives in `apps/chisel` and uses shared components from
`packages/ui` (ButtonLink).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                |
| --------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#0779e4` | live sheet paints it ×25 — `background` on `.btn.btn-primary`; style.css (34,764 B, sha256 bcb19ad266c7) · <https://preview.colorlib.com/theme/reshape/> |

Recorded so the palette is machine-readable: the prep already states this colour in its design notes, and this row carries the same value with the live-sheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Chisel" (plus
a blue dot), anchor links to the page's sections, a dark-mode toggle button,
and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Chisel page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Chisel" and links to Home,
  About us, Our services, Portfolio, and Contact us
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle label SHALL reflect the current mode
- **AND** the `.dark` class SHALL be removed from the root element when the
  navbar unmounts

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** the menu SHALL list all section links
- **AND** the menu SHALL close when a link is chosen or the close button is
  pressed

### Requirement: Hero section

The system SHALL render a full-viewport hero with an eyebrow paragraph, a
level-1 heading, and two call-to-action buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "We are Chisel, and we shape
  buildings."
- **AND** it SHALL show an "About us" button and an "Our services" button

#### Scenario: Hero image

- **GIVEN** the hero is displayed
- **WHEN** the hero media is inspected
- **THEN** it SHALL show an architectural photo served from a seeded
  picsum placeholder with an accessible name

### Requirement: Stats band

The system SHALL render a dark stats band with four counters and labels.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the values 1087, 57, 670, and 900
- **AND** it SHALL label them Number of Projects, Year of Experience,
  Number of Employees, and Number of Clients

### Requirement: About section

The system SHALL render an about section with an image, a heading, copy,
and a read-more link.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the eyebrow "About us" and the heading "Chisel
  shapes buildings from concept to completion."
- **AND** it SHALL show at least one paragraph of copy
- **AND** it SHALL show an "About us" link

### Requirement: Services section

The system SHALL render a services section with an eyebrow, an intro
heading, and six service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain an "OUR SERVICES" eyebrow and an intro heading
- **AND** it SHALL show six cards: Construction Consultation, House
  Renovation, Planning, Interior Design, Architecture, and Installation
  Works
- **AND** each card SHALL have a "Learn more" link

### Requirement: Portfolio section

The system SHALL render a portfolio section with a heading and a project
slider that advances with prev/next buttons.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL contain a "PORTFOLIO" heading and the visible project
  title with a "See Case Study" button
- **AND** it SHALL show prev/next slider controls with accessible names

#### Scenario: Slider advances

- **GIVEN** the portfolio slider is displayed
- **WHEN** the user presses the next button
- **THEN** the visible project SHALL change
- **AND** pressing previous SHALL return to the first project

### Requirement: Testimonials section

The system SHALL render a testimonials section with a quote and an author.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show a blockquote and the author name "James Anderson"

### Requirement: Blog section

The system SHALL render a blog section with four post cards, each with an
image, a title, and a meta line.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show four posts with headings
- **AND** each post SHALL show meta text with a date, an author, and a
  category

### Requirement: Footer

The system SHALL render a dark footer with link columns, contact details,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the Home, Practice Area, and Services link columns
- **AND** it SHALL show a contact block (address, phone, email)
- **AND** it SHALL show social links labelled Facebook, X, Instagram, and
  LinkedIn
- **AND** it SHALL show a copyright line crediting Component Dock

### Requirement: Document metadata

The system SHALL export App Router metadata for the page.

#### Scenario: Document title and description

- **GIVEN** the layout is rendered
- **WHEN** the document metadata is read
- **THEN** the title SHALL be "Chisel — Architecture Template"
- **AND** the description SHALL mention Chisel and Next.js

### Requirement: Google Fonts

The system SHALL load the Mulish webfont the reference uses, via a Google
Fonts stylesheet link in the root layout.

#### Scenario: Mulish stylesheet

- **GIVEN** the layout is rendered
- **WHEN** the document head is inspected
- **THEN** a stylesheet link to `fonts.googleapis.com/css2` with
  `Mulish:wght@300;400;500;600;700;800;900` and `display=swap` SHALL be
  present

### Requirement: Page composition

The system SHALL compose all sections in a single page with landmarks, a
document title, and resolvable in-page anchors.

#### Scenario: Full page render

- **GIVEN** the Chisel app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the
  page sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the sections SHALL appear in the reference order
  (Hero, Stats, About, Services, Portfolio, Testimonials, Blog)

#### Scenario: Anchor sweep

- **GIVEN** the page is rendered
- **WHEN** every `#`-anchor on the page is collected
- **THEN** each anchor target SHALL resolve to an existing element id
  (`#home` on the hero, `#about`, `#services`, `#portfolio`, `#blog` on the
  sections, `#contact` on the footer)

### Requirement: Accessibility

The system SHALL expose the page with basic landmarks and accessible names.

#### Scenario: Landmarks and names

- **GIVEN** the page is rendered
- **WHEN** the accessibility tree is inspected
- **THEN** there SHALL be exactly one banner, one main, and one contentinfo
- **AND** icon-only controls (menu, portfolio navigation) SHALL carry
  accessible names
- **AND** the hero SHALL carry the page's single level-1 heading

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
`apps/chisel/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/chisel/` (excluding `out/`, `.next/`,
  `node_modules/`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar shows the site name "Chisel" plus Home, About us, Our services, Portfolio, Contact us, a dark-mode toggle (with unmount cleanup) and a closable mobile menu
- [x] Hero section — level-1 "We are Chisel, and we shape buildings.", the About us / Our services buttons, and the seeded hero photo
- [x] Stats band — shows 1087 / 57 / 670 / 900 with the four labels
- [x] About section — shows the "About us" eyebrow, the heading, the copy, and the read-more link
- [x] Services section — shows the "OUR SERVICES" eyebrow, the intro heading, six cards, and six "Learn more" links
- [x] Portfolio section — shows "PORTFOLIO", the visible project title with "See Case Study", and working prev/next navigation with wrap-around
- [x] Testimonials section — shows the blockquote and the author "James Anderson"
- [x] Blog section — shows "Blog Posts" and four cards with date / Admin / Architect meta
- [x] Footer — shows Home / Practice Area / Services columns, contact details, four labelled social links, and the copyright line
- [x] Document metadata — title "Chisel — Architecture Template" and a Next.js description
- [x] Google Fonts — Mulish 300–900 stylesheet linked from the root layout
- [x] Page composition — banner/main/contentinfo landmarks, reference section order, every `#`-anchor resolves
- [x] Accessibility — exactly one banner/main/contentinfo, named icon controls, one level-1 heading
- [x] Component Dock attribution — footer link to https://www.componentdock.com/
- [x] No source-site references in any app file or filename
