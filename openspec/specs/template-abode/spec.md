# Template: Abode (Architecture Template)

## Purpose

Abode is a single-page architecture landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Belara" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router with
static export + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Belara" — architecture template
  (source: https://colorlib.com/wp/template/belara/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/abode` — the port is section-for-section
  from that app (layout, copy, colors, fonts, responsive behaviour).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`belara-colorlib-template.jpg`) and the live preview
  https://preview.colorlib.com/theme/belara/ analyzed in the React spec
  (section order, design tokens and copy all recorded there).
- **Section order (1:1):** Navbar (Home, About, Services, Projects, Why Us,
  Contact) → Hero ("Homeownership never looked so affordable" + "Play Reel"
  button + location label) → About ("About Us" + Learn More) → Services
  ("What We Do?" + Commercial/Residential/Architecture Design cards) →
  Projects ("Projects" + "Casa la perla nera residential interior design" +
  Learn More) → Why Us ("Curating a workplace that inspires all of us" +
  three reasons) → Footer (Quick Links, Services, Newsletter + social,
  `id="contact"`).
- **Design tokens (from the React twin's `src/index.css`, measured from the
  original stylesheet):** primary **gold `#D6A04C`** (buttons, accents),
  hover `#B98A3C`, secondary royal `#415094`, ink `#222222`,
  mist `#999999`, paper `#f9f9ff`, lavender `#f0e9ff`, cream `#E9E3D9`,
  coal `#10142a` + full primary scale; fonts **"Questrial"** (display) +
  **"Cabin"** (body).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/abode-<n>/<w>/<h>`); icons → lucide-react + inline
  SVG brand icons; forms prevent default (no backend); no assets copied.

Abode lives in `apps/abode` and uses shared components from
`packages/ui` (Button, Card, cn) exactly like the React twin.

## Deviations from the React twin

- picsum seed family renamed `belara-*` → `abode-*` (provenance hygiene —
  the source template's name must not appear in app files or filenames).
- The footer blurb says "built with Next.js" instead of "with React".
- The metadata description says "built with Next.js" (the React twin sets
  it from `index.html`).
- The React twin's `document.title` `useEffect` is replaced by the App
  Router `metadata` export.
- `next/font` is not used: the Google Fonts stylesheet loads via `<link>`
  tags in `layout.tsx`'s `<head>` (weights exactly as the React
  `index.html`), because `next/font`'s bundler-only loader does not run
  under vitest.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Abode",
anchor links to the page's sections, a dark-mode toggle button, and a
mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Abode page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Abode" and links to Home,
  About, Services, Projects, Why Us, and Contact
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

The system SHALL render a full-width hero with a headline, a location
label, a "Play Reel" button, and a background photo.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Homeownership never looked
  so affordable"
- **AND** it SHALL show the "Salt Lake City, United States" location label
  and a "Play Reel" button

#### Scenario: Hero image

- **GIVEN** the hero is displayed
- **WHEN** its background image is inspected
- **THEN** it SHALL be a seeded picsum photo in the `abode-` family with
  descriptive alt text

### Requirement: About section

The system SHALL render an about section with a heading and a "Learn More"
button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "About Us" and a description
- **AND** it SHALL show a "Learn More" button and an image

### Requirement: Services section

The system SHALL render a services section with a heading and at least
three service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "What We Do?"
- **AND** it SHALL show at least three service cards with titles
  (Commercial Architecture Design, Residential Architecture Design,
  Architecture Design) and blurbs

### Requirement: Projects section

The system SHALL render a projects section with a heading and a featured
project.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain a heading "Projects"
- **AND** it SHALL show a featured project image titled "Casa la perla
  nera residential interior design" and a "Learn More" button

### Requirement: Why Us section

The system SHALL render a "Why Us" section with a heading and reasons.

#### Scenario: Why Us content

- **GIVEN** the page is rendered
- **WHEN** the why-us section is displayed
- **THEN** it SHALL contain a heading "Curating a workplace that inspires
  all of us"
- **AND** it SHALL show at least two reason items

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Quick Links, Services) and a
  newsletter form
- **AND** it SHALL show social links (Facebook, X, LinkedIn) and the line
  "© 2026 Abode. All rights reserved."

#### Scenario: Newsletter submit

- **GIVEN** the footer newsletter form is filled in
- **WHEN** the user submits it
- **THEN** the page SHALL NOT navigate (prevent default)
- **AND** the email input SHALL be cleared

### Requirement: Document metadata

The system SHALL export App Router page metadata: the document title
"Abode — Architecture Template" and a description naming the template and
the Next.js stack.

#### Scenario: Metadata title

- **GIVEN** the app is built
- **WHEN** the exported document is inspected
- **THEN** the title SHALL be "Abode — Architecture Template"
- **AND** the layout test SHALL assert the `metadata` export

### Requirement: Google Fonts

The system SHALL load the reference's fonts — Questrial (display) and
Cabin 400–700 (body) — from Google Fonts via `<link>` tags in the root
layout's `<head>`.

#### Scenario: Font stylesheets

- **GIVEN** the app is built
- **WHEN** `out/index.html` is inspected
- **THEN** it SHALL contain the Google Fonts stylesheet link for
  `Questrial` and `Cabin:wght@400;500;600;700` with `display=swap`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, the reference's section order, and resolvable in-page anchors.

#### Scenario: Full page render

- **GIVEN** the Abode app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** there SHALL be exactly one of each landmark and exactly one
  level-1 heading

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside `main` are listed in document order
- **THEN** their ids SHALL be `home`, `about`, `services`, `projects`,
  `why-us` in that order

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
under `apps/abode/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/abode/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] `bash scripts/verify-app.sh abode` (typecheck + lint + 100% coverage
      tests + static-export build)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and the
      commit text
- [x] Navigation bar — site name "Abode", links Home/About/Services/
      Projects/Why Us/Contact, dark-mode toggle with unmount cleanup, mobile
      menu
- [x] Hero section — level-1 heading, location label, Play Reel button,
      `abode-` seeded background image
- [x] About section — heading "About Us", description, Learn More button,
      image
- [x] Services section — heading "What We Do?" and three service cards
- [x] Projects section — heading "Projects", featured project, Learn More
      button
- [x] Why Us section — heading "Curating a workplace that inspires all of
      us" and at least two reasons
- [x] Footer — Quick Links + Services columns, newsletter form that
      clears on submit, socials, copyright, Component Dock credit
- [x] Document metadata — `metadata` export with the title
      "Abode — Architecture Template"
- [x] Google Fonts — Questrial + Cabin 400–700 stylesheet in
      `out/index.html`
- [x] Page composition — landmarks, section order
      (`home, about, services, projects, why-us`), every `#`-anchor resolves
