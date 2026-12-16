# Template: Tessera (Architecture Firm Template)

## Purpose

Tessera is a single-page architecture firm website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
free "Mosaic" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** "Mosaic" — architecture firm template (source link in
  TEMPLATES.md).
- **Primary reference:** the React twin `/root/free-react-templates/apps/tessera`
  — this port is section-for-section from it (layout, copy, colours, fonts,
  responsive behaviour), converting `document.title` → `metadata`, react-router
  idioms → plain in-page anchors, and Vite entry → App Router layout/page.
- **Secondary reference:** the live preview and the screenshot linked in
  TEMPLATES.md.
- **Section order (1:1):** Navbar (Tessera brand + Home, About, Project,
  Services, Team, Blog, Contact) → Hero slider (2 slides: "Architecture Firm /
  We Love Modern Designs" and "Since - 2018 / We Create Amazing Architecture
  Designs", both with the Duden river copy + "View our works" button) → About
  ("About" eyebrow, "We are the best Interior, Exterior & Architecture Firm" +
  copy + read-more link, image left) → Counter band (Years of Experience /
  Happy Clients / Finished Projects / Working Days) → Our Work Flow (Perfectly
  Design, Carefully Planned, Smartly Execute) → Services (Design, Industrial
  Design, Architecture Support, Renovation) → Featured Projects (filter tabs
  All Work / Interior / Exterior / Landscape — 8 project cards) → Testimony
  ("Our satisfied customer says" carousel, Garreth Smith — CEO) → Team ("Our
  Architect Team": John Wilson Co-Founder / CEO, David Smith Architect ×2) →
  Recent Blog (3 posts with date/admin/comments meta) → Clients (7 text logos)
  → Footer (brand blurb, Links + Services columns, Newsletter widget,
  copyright bar).
- **Design tokens (from the React twin's `globals.css`, measured from the
  reference stylesheet):** brand blue `#0033c7` (service icon circles),
  brand-dark `#00299e`; Bootstrap action blue `#007bff` carried as the shared
  `--color-primary-*` scale (hover `#0069d9`); ink `#212529`; mist `#6c757d`;
  paper `#f8f9fa`; charcoal `#141313` (footer). Font: Poppins 300–800 via a
  Google Fonts `<link>` in the root layout (the original links it in
  `index.html`); `next/font` avoided because its bundler-only loader does not
  run under vitest. Hero: min-h 600px (750px on lg), background image + dark
  overlay, centered text, uppercase subheading with 2px letter-spacing;
  service icons in 100px blue circles; section padding ~py-20 / lg:py-28.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/tessera-<n>/<w>/<h>`); icons → lucide-react
  (PencilRuler, Factory, HardHat, Hammer, PenTool, ClipboardList, Rocket,
  ChevronLeft/Right, Calendar, User, MessageSquare, Menu, X, ArrowRight);
  brand icons → inline SVG (BrandIcon); no assets copied. The slider
  auto-advances (6s) with prev/next buttons and dot indicators. The project
  filter tabs are functional (All Work / Interior / Exterior / Landscape).
  Blog/Team/Contact nav links point to page anchors (the original links to
  separate pages not part of this single-page recreation).

Tessera lives in `apps/tessera` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                  |
| --------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#0033c7` | live sheet paints it ×26 — `background` on `.hero-wrap .overlay`; style.css (77,535 B, sha256 62680c7f9e35) · <https://preview.colorlib.com/theme/mosaic/> |

Recorded so the palette is machine-readable: the prep already states this colour in its design notes, and this row carries the same value with the live-sheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a navbar with the site name "Tessera", anchor links to
the page's sections, a dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Tessera page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Tessera"
- **AND** it SHALL show links to Home, About, Project, Services, Team, Blog,
  and Contact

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
- **THEN** the menu SHALL list every nav link
- **AND** the user SHALL be able to close the menu
- **AND** choosing a link SHALL close the menu

### Requirement: Hero slider

The system SHALL render a two-slide hero slider that auto-advances and
supports manual navigation.

#### Scenario: First slide content

- **GIVEN** the page is rendered
- **WHEN** the hero loads
- **THEN** it SHALL show the subheading "Architecture Firm", the heading
  "We Love Modern Designs", a supporting paragraph, and a "View our works"
  button

#### Scenario: Second slide content

- **GIVEN** the first slide is displayed
- **WHEN** the user advances the slider
- **THEN** it SHALL show the subheading "Since - 2018" and the heading
  "We Create Amazing Architecture Designs"

#### Scenario: Slider navigation

- **GIVEN** any slide is displayed
- **WHEN** the user presses the next or previous button, or a dot indicator
- **THEN** the slider SHALL show the corresponding slide

#### Scenario: Auto-advance

- **GIVEN** a slide is displayed
- **WHEN** six seconds elapse without interaction
- **THEN** the slider SHALL advance to the next slide (wrapping to the first)

### Requirement: About section

The system SHALL render an about section with an image, an "About" eyebrow, a
headline, a supporting paragraph, and a read-more link.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the eyebrow "About"
- **AND** it SHALL show the heading "We are the best Interior, Exterior &
  Architecture Firm"
- **AND** it SHALL show a read-more link

### Requirement: Stats band

The system SHALL render a stats band with four counters and labels.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the values 25, 600, 1200, and 300
- **AND** each stat SHALL carry its label: Years of Experience, Happy Clients,
  Finished Projects, and Working Days

### Requirement: Work flow

The system SHALL render a work flow section with three steps.

#### Scenario: Work flow content

- **GIVEN** the page is rendered
- **WHEN** the work flow section is displayed
- **THEN** it SHALL show the heading "Our Work Flow"
- **AND** it SHALL show the steps "Perfectly Design", "Carefully Planned",
  and "Smartly Execute"

### Requirement: Services

The system SHALL render a services section with four services, each with an
icon and a description.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL show the services Design, Industrial Design,
  Architecture Support, and Renovation

### Requirement: Featured projects

The system SHALL render a projects section with filter tabs and a grid of
eight project cards.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL show the heading "Featured Projects"
- **AND** it SHALL show eight project cards, each with a title and a category

#### Scenario: Project filtering

- **GIVEN** the projects section is displayed
- **WHEN** the user presses the Exterior or Landscape filter tab
- **THEN** the grid SHALL show only projects of that category
- **AND** pressing "All Work" SHALL restore all eight projects

### Requirement: Testimonials

The system SHALL render a testimonials carousel with quotes and navigation.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Our satisfied customer says"
- **AND** it SHALL show a quote with the author "Garreth Smith" and a role

#### Scenario: Testimonials navigation

- **GIVEN** a testimonial is displayed
- **WHEN** the user advances the carousel
- **THEN** a different testimonial SHALL be displayed
- **AND** going back SHALL restore the first one

### Requirement: Team

The system SHALL render a team section with three members.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Our Architect Team"
- **AND** it SHALL show the member "John Wilson" with the role
  "Co-Founder / CEO"
- **AND** it SHALL show two "David Smith" members with the role "Architect"

### Requirement: Blog

The system SHALL render a blog section with three recent posts.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Recent Blog"
- **AND** it SHALL show three posts, each with a date, an author, a comment
  count, and a title

### Requirement: Clients

The system SHALL render a clients strip with seven client logos.

#### Scenario: Clients content

- **GIVEN** the page is rendered
- **WHEN** the clients section is displayed
- **THEN** it SHALL show the heading "Our Clients"
- **AND** it SHALL show seven client logo items

### Requirement: Footer

The system SHALL render a footer with a brand blurb, Links and Services
columns, a newsletter form, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand name "Tessera" and a blurb
- **AND** it SHALL show a "Links" column with Home, About, Services,
  Projects, and Contact
- **AND** it SHALL show a "Services" column with Architectural Design,
  Interior Design, Exterior Design, Lighting Design, and AutoCAD Service
- **AND** it SHALL show a "Newsletter" heading with an email form
- **AND** it SHALL show a copyright line

#### Scenario: Newsletter validation

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an invalid email address
- **THEN** the form SHALL show an error message
- **AND** it SHALL NOT submit

#### Scenario: Newsletter success

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits a valid email address
- **THEN** the form SHALL show a success message

### Requirement: Document metadata

The system SHALL export App Router metadata for the page.

#### Scenario: Document title and description

- **GIVEN** the layout is rendered
- **WHEN** the document metadata is read
- **THEN** the title SHALL be "Tessera — Architecture Template"
- **AND** the description SHALL mention Tessera and Next.js

### Requirement: Google Fonts

The system SHALL load the Poppins webfont the reference uses, via a Google
Fonts stylesheet link in the root layout.

#### Scenario: Poppins stylesheet

- **GIVEN** the layout is rendered
- **WHEN** the document head is inspected
- **THEN** a stylesheet link to `fonts.googleapis.com/css2` with
  `Poppins:wght@300;400;500;600;700;800` and `display=swap` SHALL be present

### Requirement: Page composition

The system SHALL compose all sections in a single page with landmarks, a
document title, and resolvable in-page anchors.

#### Scenario: Full page render

- **GIVEN** the Tessera app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the
  page sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the sections SHALL appear in the reference order
  (Hero, About, Stats, Work flow, Services, Projects, Testimonials, Team,
  Blog, Clients)

#### Scenario: Anchor sweep

- **GIVEN** the page is rendered
- **WHEN** every `#`-anchor on the page is collected
- **THEN** each anchor target SHALL resolve to an existing element id
  (`#home` on the header, `#about`, `#services`, `#projects`, `#team`,
  `#blog` on the sections, `#contact` on the footer)

### Requirement: Accessibility

The system SHALL expose the page with basic landmarks and accessible names.

#### Scenario: Landmarks and names

- **GIVEN** the page is rendered
- **WHEN** the accessibility tree is inspected
- **THEN** there SHALL be exactly one banner, one main, and one contentinfo
- **AND** icon-only controls (menu, slider, testimonial navigation) SHALL
  carry accessible names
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
`apps/tessera/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/tessera/` (excluding `out/`, `.next/`,
  `node_modules/`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar shows the site name "Tessera" plus Home, About, Project, Services, Team, Blog, Contact, a dark-mode toggle (with unmount cleanup) and a closable mobile menu
- [x] Hero slider — shows "Architecture Firm" / "We Love Modern Designs", the second slide via next/prev/dots, and auto-advances every 6s
- [x] About section — shows the "About" eyebrow, the headline, the copy, and the read-more link
- [x] Stats band — shows 25 / 600 / 1200 / 300 with the four labels
- [x] Work flow — shows "Our Work Flow" and the three steps
- [x] Services — shows "Our Services" and the four services
- [x] Featured projects — shows "Featured Projects", eight cards, and working filter tabs
- [x] Testimonials — shows "Our satisfied customer says", Garreth Smith, and working navigation
- [x] Team — shows "Our Architect Team", John Wilson, and two David Smiths
- [x] Blog — shows "Recent Blog" and three posts with date/author/comments meta
- [x] Clients — shows "Our Clients" and seven logo items
- [x] Footer — shows the Tessera brand, Links and Services columns, Newsletter form (error + success), and the copyright line
- [x] Document metadata — title "Tessera — Architecture Template" and a Next.js description
- [x] Google Fonts — Poppins 300–800 stylesheet linked from the root layout
- [x] Page composition — banner/main/contentinfo landmarks, reference section order, every `#`-anchor resolves
- [x] Accessibility — exactly one banner/main/contentinfo, named icon controls, one level-1 heading
- [x] Component Dock attribution — footer link to https://www.componentdock.com/
- [x] No source-site references in any app file or filename
