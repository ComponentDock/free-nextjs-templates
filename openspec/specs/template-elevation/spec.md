# Template: Elevation (Architecture Template)

## Purpose

Elevation is a single-page architecture landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Buildarch" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router with
static export + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Buildarch" — architecture template
  (source: https://colorlib.com/wp/template/buildarch/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/elevation` — the port is section-for-section
  from that app (layout, copy, colors, fonts, responsive behaviour).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`buildarch-free-template.jpg`) and the live preview
  https://preview.colorlib.com/theme/buildarch/ recorded in the React spec
  (section order, design tokens and copy all recorded there).
- **Section order (1:1):** Navbar (Home, About Us, Services, Projects,
  Contact, absolute over the hero) → Hero (`#home`, "Precise Concept" white
  card over a foggy-skyline photo + "Get Started" button) → Concept
  (`#about`, image + "Precise Concept Design for Stylish Living" dark panel
  - "More About Us") → Features (`#services`, three "Architecture" items
    with lime Building2 icons + detail photo) → FunFacts ("Quick Facts"
    596/552/1009/435 on paper) → Testimonials (Fanny Spencer quote card over a
    photo backdrop + 4.5-star rating) → Projects (`#projects`, "Recent
    Projects" 4-image gallery with hover expand) → ClientsLogo (four client
    wordmarks) → Footer (`#contact`, Newsletter form + socials + copyright).
- **Design tokens (from the React twin's `src/index.css`, measured from the
  original stylesheet):** primary **lime `#a7cb00`** (buttons, feature
  icons, link hovers), hover `#8fae00`, sun `#f8b600` (star ratings), ink
  `#000000`, mist `#777777`, paper `#f9f9ff`, coal `#000410` + full
  primary scale; fonts **"Roboto"** (body + headings) + **"Heebo"**
  (display).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/elevation-<n>/<w>/<h>`); icons → lucide-react +
  inline SVG brand icons; forms prevent default (no backend); no assets
  copied.

Elevation lives in `apps/elevation` and uses shared components from
`packages/ui` (Button, ButtonLink, cn) exactly like the React twin.

## Deviations from the React twin

- The footer blurb and metadata description say "built with Next.js"
  instead of "with React" (the React twin sets the description from
  `index.html`).
- The React twin's `document.title` `useEffect` is replaced by the App
  Router `metadata` export.
- `next/font` is not used: the Google Fonts stylesheet loads via `<link>`
  tags in `layout.tsx`'s `<head>` (weights exactly as the React
  `index.html`: `Heebo:wght@300;400;500;700;800` + `Roboto:wght@300;400;500;700`),
  because `next/font`'s bundler-only loader does not run under vitest.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Elevation",
anchor links to the page's sections, a dark-mode toggle button, and a
mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Elevation page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Elevation" and links to
  Home, About Us, Services, Projects, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode (Dark mode / Light mode)

#### Scenario: Dark toggle unmount cleanup

- **GIVEN** the navbar is mounted with the `.dark` class set on the
  document root
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a viewport where the menu button shows
- **WHEN** the user presses the open-menu button
- **THEN** a full-screen mobile menu SHALL render with the same section
  links
- **AND** pressing the close-menu button or any mobile link SHALL close it

### Requirement: Hero section

The system SHALL render a full-width hero with a headline card over a
background photo and a "Get Started" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Precise Concept" with the
  blank-cassettes blurb and a "Get Started" button linking to `#about`

#### Scenario: Hero image

- **GIVEN** the hero is displayed
- **WHEN** its background image is inspected
- **THEN** it SHALL be a seeded picsum photo in the `elevation-` family
  with descriptive alt text

### Requirement: Concept section

The system SHALL render a split concept section with an image, a heading,
and a "More About Us" button.

#### Scenario: Concept content

- **GIVEN** the page is rendered
- **WHEN** the concept section (`#about`) is displayed
- **THEN** it SHALL contain the heading "Precise Concept Design for Stylish
  Living" and the blank-cassettes blurb
- **AND** it SHALL show a "More About Us" button and an image with an
  accessible name

### Requirement: Features section

The system SHALL render a features section with at least three feature
items and an image.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section (`#services`) is displayed
- **THEN** it SHALL contain three feature items titled "Architecture" with
  the blank-cassettes blurb
- **AND** it SHALL show a feature image with an accessible name

### Requirement: Fun facts section

The system SHALL render a "Quick Facts" section with four statistics.

#### Scenario: Fun facts content

- **GIVEN** the page is rendered
- **WHEN** the fun-facts section is displayed
- **THEN** it SHALL show the eyebrow "CAREER OVERVIEW" and the heading
  "Quick Facts"
- **AND** it SHALL show the four statistics 596 Projects Completed, 552
  Really Happy Clients, 1009 Cups of Coffee Taken, and 435 In House
  Professionals

### Requirement: Testimonials section

The system SHALL render a testimonial card over a photo backdrop with a
quote, author, and star rating.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the "As conscious traveling Paupers" quote and
  the author heading "Fanny Spencer"
- **AND** it SHALL expose a 4.5-out-of-5 star rating with an accessible
  label

### Requirement: Projects section

The system SHALL render a projects gallery with a heading and four images
with accessible expand actions.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section (`#projects`) is displayed
- **THEN** it SHALL show the eyebrow "CAREER OVERVIEW" and the heading
  "Recent Projects"
- **AND** it SHALL render four images, each with alt text and an
  accessible "View project" expand link

### Requirement: Clients section

The system SHALL render a client-logo strip with at least four client
names.

#### Scenario: Clients content

- **GIVEN** the page is rendered
- **WHEN** the clients section is displayed
- **THEN** it SHALL show the client names Vertex & Co, Arcform Studio,
  Skyline Works, and Granite Group

### Requirement: Footer

The system SHALL render a footer with a newsletter form, social links, and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer (`#contact`) is displayed
- **THEN** it SHALL show the "Newsletter" heading, the email input, and a
  "Subscribe" button
- **AND** it SHALL show social links (Facebook, X, LinkedIn, Instagram)
  and the line "© 2026 Elevation. All rights reserved."

#### Scenario: Newsletter submit

- **GIVEN** the footer newsletter form is filled in
- **WHEN** the user submits it
- **THEN** the page SHALL NOT navigate (prevent default)
- **AND** the email input SHALL be cleared

### Requirement: Document metadata

The system SHALL export App Router page metadata: the document title
"Elevation — Architecture Template" and a description naming the template
and the Next.js stack.

#### Scenario: Metadata title

- **GIVEN** the app is built
- **WHEN** the exported document is inspected
- **THEN** the title SHALL be "Elevation — Architecture Template"
- **AND** the layout test SHALL assert the `metadata` export

### Requirement: Google Fonts

The system SHALL load the reference's fonts — Roboto 300–700 (body +
headings) and Heebo 300–800 (display) — from Google Fonts via `<link>`
tags in the root layout's `<head>`.

#### Scenario: Font stylesheets

- **GIVEN** the app is built
- **WHEN** `out/index.html` is inspected
- **THEN** it SHALL contain the Google Fonts stylesheet link for
  `Roboto:wght@300;400;500;700` and `Heebo:wght@300;400;500;700;800` with
  `display=swap`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, the reference's section order, and resolvable in-page anchors.

#### Scenario: Full page render

- **GIVEN** the Elevation app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** there SHALL be exactly one of each landmark and exactly one
  level-1 heading

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside `main` are listed in document order
- **THEN** their ids SHALL be `home`, `about`, `services`, `projects` in
  that order

#### Scenario: In-page anchors

- **GIVEN** the page is rendered
- **WHEN** every anchor with a `#`-href is swept
- **THEN** each fragment SHALL resolve to an element that exists (the
  footer carries `id="contact"`)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/elevation/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/elevation/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] `bash scripts/verify-app.sh elevation` (typecheck + lint + 100%
      coverage tests + static-export build)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
- [x] Navigation bar — site name "Elevation", links Home/About Us/Services/
      Projects/Contact, dark-mode toggle with unmount cleanup, mobile menu
- [x] Hero section — level-1 heading "Precise Concept", Get Started button,
      `elevation-` seeded background image
- [x] Concept section — heading "Precise Concept Design for Stylish
      Living", More About Us button, image
- [x] Features section — three "Architecture" items and a feature image
- [x] Fun facts section — "Quick Facts" with the four statistics
- [x] Testimonials section — Fanny Spencer quote and 4.5-star rating
- [x] Projects section — "Recent Projects", four images with accessible
      expand links
- [x] Clients section — four client names
- [x] Footer — newsletter form that clears on submit, four socials,
      copyright, Component Dock credit
- [x] Document metadata — `metadata` export with the title
      "Elevation — Architecture Template"
- [x] Google Fonts — Roboto + Heebo stylesheet in `out/index.html`
- [x] Page composition — landmarks, section order
      (`home, about, services, projects`), every `#`-anchor resolves
