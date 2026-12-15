# Template: Truss (Architecture Template)

## Purpose

Truss is a single-page architecture landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the
free "Kraft" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router (static
export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** "Kraft" — architecture template
  (source: https://colorlib.com/wp/template/kraft/ — provenance recorded
  here and in TEMPLATES.md only).
- **Live preview analyzed:** https://preview.colorlib.com/theme/kraft/
  (full rendered DOM + `css/style.min.css` extracted). The TEMPLATES.md
  screenshot (`kraft-free-template.jpg`) is the visual reference; the
  design below is reconstructed from the DOM structure and CSS tokens.
- **Primary porting reference:** the finished React twin
  `/root/free-react-templates/apps/truss` — section-for-section source
  of copy, structure, colours and behaviour.
- **Section order (1:1):** Navbar (Home, Services, Projects, About,
  Contact Us) → Hero (`#home`: "Creates Smart Architecture." + INTRO
  label, stats 25/159/298, overlapping photo stack, then the `#about`
  mission block "Architectures for Complex Projects") → Services
  (`#services`: "Our Services" + Architect, Interior Design, Landscape
  Design, Consultancy — staggered 2×2 grid) → Testimonials (4-slide
  quote carousel with prev/next + dot controls) → Projects
  (`#projects`: "Our Projects" + La Lega Stadium, France Building,
  22 New Homes, Manage Center, Sports Hall — 3-column gallery with
  hover overlay) → Footer (`#contact`: About Truss. + Connect socials,
  Projects, Services, Contact columns + copyright).
- **Design tokens (from `css/style.min.css`):**
  - Primary **orange `#ff5200`** (buttons, links, active nav, stat
    numbers, logo dot); hover `#ff6014`.
  - Black `#000000` headings / white `#ffffff` sections; footer
    background `#efefef`, muted text `#888`, subtext labels `#bfbfbf`;
    testimonial band tint `#fff9f6`.
  - Font: Bootstrap system sans stack → recreated with **Inter** via
    Google Fonts (`<link>` in the root layout head).
  - Buttons/CTA: hero arrow CTA is a 60×60 orange square with a white
    arrow; small uppercase section labels are 11px `#bfbfbf` with wide
    letter-spacing.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/truss-<n>/<w>/<h>`); icons → lucide-react +
  inline SVG brand icons in the footer; Inter via Google Fonts; no
  assets copied. The source nav "Dropdown" boilerplate menu is dropped
  in favour of the five meaningful anchor links. Class-based dark mode
  (`@custom-variant dark`, `.dark` toggled on `<html>` by the navbar)
  replaces Tailwind v4's `prefers-color-scheme` default.

Truss lives in `apps/truss` and uses shared components from
`packages/ui` (`cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Truss", anchor links to the page's sections, a dark-mode toggle, and a
mobile menu that opens and closes.

#### Scenario: Navbar content

- **GIVEN** the Truss page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Truss." linking to `#home`
- **AND** it SHALL show a primary navigation with Home, Services, Projects, About, and Contact Us links
- **AND** it SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle label SHALL reflect the current mode ("Dark mode" / "Light mode")

#### Scenario: Dark mode cleanup on unmount

- **GIVEN** the dark class is active on the document root
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the open-menu button
- **THEN** a full-screen mobile menu with the five section links SHALL appear
- **AND** pressing the close button, or choosing a link, SHALL close it

### Requirement: Hero section

The system SHALL render a hero with a headline, an intro label, a
call-to-action, three stat counters, and an overlapping photo stack.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Creates Smart Architecture."
- **AND** it SHALL show the INTRO label, a CTA anchor to `#about`, and a stat row with 25 Years experience, 159 Projects build, 298 Number people

#### Scenario: Hero photo stack

- **GIVEN** the hero is displayed
- **WHEN** the user views the hero
- **THEN** it SHALL show two overlapping seeded placeholder images

### Requirement: Mission block

The system SHALL render a mission block inside the hero band with a
label, a heading, a blurb, and a read-more link.

#### Scenario: Mission content

- **GIVEN** the page is rendered
- **WHEN** the mission block is displayed
- **THEN** it SHALL contain a MISSION label and a heading "Architectures for Complex Projects"
- **AND** it SHALL show a blurb and a READ MORE link to `#services`

### Requirement: Services section

The system SHALL render a services section with a heading and four
service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Our Services"
- **AND** it SHALL show four cards titled Architect, Interior Design, Landscape Design, and Consultancy, each with a blurb, a seeded image, and a READ MORE link to `#contact`

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with quote, name, role,
avatar, and slide controls.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the first slide's quote, name (Carl Anderson), and role (CEO, Co-Founder) with an avatar image

#### Scenario: Slide navigation

- **GIVEN** the carousel is displayed
- **WHEN** the user presses the next control
- **THEN** the next slide SHALL be displayed (Maria Gomez)
- **AND** pressing a dot control SHALL jump to that slide and mark it selected

#### Scenario: Slide wrap-around

- **GIVEN** the last slide is displayed
- **WHEN** the user presses the next control
- **THEN** the carousel SHALL wrap to the first slide
- **AND** pressing previous on the first slide SHALL wrap to the last

### Requirement: Projects section

The system SHALL render a projects section with a heading and a gallery
of five project cards with hover overlays.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain a heading "Our Projects"
- **AND** it SHALL show five cards — La Lega Stadium (Madrid, Spain), France Building (Paris, France), 22 New Homes (Berlin, Germany), Manage Center (London, UK), Sports Hall (Milan, Italy) — each a seeded image linking to `#contact`

### Requirement: Footer

The system SHALL render a footer with an about blurb, social links, link
columns, contact details, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed on `id="contact"`
- **THEN** it SHALL show an "About Truss." blurb, six social circle links (Instagram, X, Facebook, LinkedIn, Pinterest, Dribbble), a Projects column, a Services column, and contact details
- **AND** it SHALL show the copyright line "© 2026 Truss. All rights reserved."

### Requirement: Metadata and Google Fonts

The system SHALL set the document title through the App Router
`metadata` export (not runtime `document.title`) and load the Inter
typeface from Google Fonts via stylesheet links in the root layout.

#### Scenario: Metadata export

- **GIVEN** the app is built
- **WHEN** the root layout module is evaluated
- **THEN** `metadata.title` SHALL be "Truss — Architecture Template"
- **AND** `metadata.description` SHALL describe the template and name Next.js

#### Scenario: Font stylesheet

- **GIVEN** the root layout is rendered
- **WHEN** the head is inspected
- **THEN** it SHALL contain a `fonts.googleapis.com/css2` stylesheet link for Inter (`Inter:wght@300;400;500;600;700`) with `display=swap`, preceded by preconnect hints

### Requirement: Page composition

The system SHALL compose all sections on one statically exported page
with correct landmarks, section order, and resolvable in-page anchors.

#### Scenario: Landmarks and order

- **GIVEN** the Truss page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL sit in the banner landmark, all bands in a single main landmark, and the footer in the contentinfo landmark
- **AND** the sections inside main SHALL appear in the order `home`, `services`, `projects`, with `contact` on the footer

#### Scenario: Anchor sweep

- **GIVEN** the rendered page
- **WHEN** every `href^="#"` anchor is collected
- **THEN** each anchor's target id SHALL exist as an element on the page

### Requirement: Accessibility

The interactive controls SHALL be keyboard-reachable, labelled buttons
or links, and decorative images SHALL be hidden from assistive
technology.

#### Scenario: Control labelling

- **GIVEN** the page is rendered
- **WHEN** the interactive controls are inspected
- **THEN** the menu, carousel and toggle buttons SHALL carry accessible names (Open menu, Close menu, Dark mode / Light mode, Previous testimonial, Next testimonial, Go to slide N)
- **AND** the primary navigation SHALL be a labelled `navigation` landmark

#### Scenario: Image alternatives

- **GIVEN** the page is rendered
- **WHEN** images are inspected
- **THEN** content images SHALL carry meaningful `alt` text and decorative images SHALL use an empty `alt`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer. The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/truss/` may contain the source site's name, a colorlib.com
URL, or the source template's own name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
TEMPLATES.md and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock instead.
Words such as "Architecture"/"Architects" in visible copy are content
describing the design, not provenance references.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/truss/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Truss.", five section links, dark-mode toggle with unmount cleanup, open/close mobile menu
- [x] Hero section — level-1 heading "Creates Smart Architecture.", INTRO label, stats 25/159/298, two overlapping placeholder images
- [x] Mission block — MISSION label and heading "Architectures for Complex Projects" with READ MORE link
- [x] Services section — heading "Our Services" and four cards with images and READ MORE links
- [x] Testimonials section — quote, name, role, avatar; next/prev/dot navigation with wrap-around
- [x] Projects section — heading "Our Projects" and five captioned cards linking to `#contact`
- [x] Footer — "About Truss." blurb, six social links, Projects/Services columns, contact details, copyright
- [x] Metadata — `metadata.title` "Truss — Architecture Template"; Inter stylesheet + preconnects in the layout head
- [x] Page composition — banner/main/contentinfo landmarks, section order home → services → projects (+ contact footer), every in-page anchor resolves
- [x] Accessibility — labelled controls, labelled primary navigation, content/decorative alt handling
