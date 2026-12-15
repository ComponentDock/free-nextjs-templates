# Template: Gable (Architecture Template)

## Purpose

Gable is a single-page architecture studio landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Kd" website design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router with static
export + React 19 + Tailwind CSS 4 + TypeScript.

The design: a sticky white navbar with the "Gable." wordmark, six anchor
links, a gold-outlined dark-mode toggle and a full-screen mobile menu
panel; a light paper hero on `#home` with a gold eyebrow and the h1
"Architects with need a different design"; an `#about` band with a
full-bleed photo under a black wash ("Who we are" / "About Gable
Architecture"), a four-item stat counter strip, and three feature cards;
a `#projects` six-image gallery ("Our Projects") with a `View All
Projects` CTA; and a black footer on `#contact` with About / Navigation /
Archives / newsletter columns, four social circles and the Component
Dock credit bar.

## Design reference (replication findings)

- **Original:** ColorLib "Kd" — free architecture website template
  (source: https://colorlib.com/wp/template/kd/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/gable` — the port is section-for-section
  from that app (layout, copy, colors, fonts, responsive behaviour). Its
  spec (`openspec/specs/template-gable/spec.md`) records the measured
  design tokens.
- **Secondary reference:** the TEMPLATES.md screenshot
  (`kd-free-template.jpg`).
- **Section order (1:1):** Navbar ("Gable." wordmark → `#home`, Home ·
  About · Services · Projects · Blog · Contact, `Dark mode` toggle,
  mobile menu panel) → Hero (`#home`, paper band: "Gable Architecture
  Studio" gold eyebrow, "Architects with need a different design" h1,
  lorem blurb) → About (`#about`: full-bleed seeded photo under a
  `bg-black/70` wash with "Who we are" eyebrow + "About Gable
  Architecture" h2 + blurb; four stat counters — 18 Years of
  Experienced, 351 Happy Clients, 564 Finished Projects, 300 Working
  Days; three feature cards — Perfectly Design, Carefully Planned,
  Smartly Execute with `Lightbulb`/`Compass`/`Layers` icons) → Projects
  (`#projects`: "Selected work" eyebrow, "Our Projects" h2,
  `View All Projects` → `#contact`, six seeded cards — Home Interior
  Design, Office Interior Design, Apartment Design, Dining Table,
  Workspace Design, Lounge Design, each captioned "Interior
  Architecture") → Footer (coal black on `#contact`: About blurb + four
  social circles, Navigation (six labels → `#home`), Archives (January
  2026 / December 2025 / November 2025 → `#projects`), "Have a
  Questions?" newsletter form that clears on submit; © 2026 Gable +
  Component Dock credit bar).
- **Design tokens (from the React twin's `src/index.css`, measured from
  the original stylesheet):** brand gold **`#ccb78f`**, hover
  `#b59a68`, ink `#212529`, mist `#6c757d`, paper `#f8f9fa`, coal
  `#000000`; fonts **"Work Sans"** (display) and **"Poppins"** (body),
  Google Fonts weights Poppins 300–700 + Work Sans 400–800.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/gable-<n>/<w>/<h>`); icons → lucide-react
  (`Menu`, `X`, `ArrowRight`, `Lightbulb`, `Compass`, `Layers`) + an
  inline SVG for the four social brand glyphs; no assets copied;
  forms/links are in-page anchors (no backend).

Gable lives in `apps/gable` and uses shared components from
`packages/ui` (Button, ButtonLink, cn) exactly like the React twin.

## Deviations from the React twin

- The React twin's `document.title` `useEffect` is replaced by the App
  Router `metadata` export (title "Gable — Architecture Template"); the
  description says "built with Next.js" instead of "with React" and
  lists the bands this page actually has.
- `next/font` is not used: the Google Fonts stylesheet loads via `<link>`
  tags in `layout.tsx`'s `<head>` (weights exactly as the React twin's
  `index.html`: `Poppins:wght@300;400;500;600;700&family=Work+Sans:
wght@400;500;600;700;800`), because `next/font`'s bundler-only loader
  does not run under vitest.
- A `--color-primary-*` scale is added to `@theme` so the shared
  `packages/ui` `Button`/`ButtonLink` primary variants resolve to the
  brand gold (the React twin's `packages/ui` has the same dependency on
  a primary scale); every use site overrides the ground anyway, as in
  the React twin.
- No deploy target: the React spec's `homepage` line is omitted (the
  Next demo deploy target is an open decision recorded in PIPELINE.md).

## Requirements

### Requirement: Navbar

The system SHALL render a sticky top navigation bar with the "Gable"
wordmark linking to `#home`, six anchor links to the page's sections
(`Home`, `About`, `Services`, `Projects`, `Blog`, `Contact`), a
dark-mode toggle button, and a full-screen mobile menu panel.

#### Scenario: Navbar content

- **GIVEN** the Gable page is rendered
- **WHEN** the navbar loads
- **THEN** the wordmark SHALL link to the `#home` anchor and read "Gable."
- **AND** the primary navigation SHALL offer Home, About, Services, Projects, Blog and Contact links plus a dark-mode toggle button

#### Scenario: Visitor toggles dark mode

- **GIVEN** the page is rendered in light mode
- **WHEN** the visitor activates the dark-mode toggle
- **THEN** the `.dark` class SHALL be present on the document root and the toggle SHALL read "Light mode"
- **AND** activating it again removes the class and the toggle reads "Dark mode"

#### Scenario: Dark mode is cleaned up on unmount

- **GIVEN** the document root carries the `.dark` class
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root

#### Scenario: Visitor opens and closes the mobile menu

- **GIVEN** the navbar is rendered
- **WHEN** the visitor activates the menu control
- **THEN** a navigation landmark named "Mobile menu" SHALL appear with the same six links
- **AND** activating the close control — or following a link inside it — removes the panel again

### Requirement: Hero section

The system SHALL render a full-width paper hero on `#home` with the gold
eyebrow "Gable Architecture Studio", the level-1 headline "Architects
with need a different design", and a supporting paragraph.

#### Scenario: Hero content

- **GIVEN** the page has loaded
- **WHEN** the hero is in view
- **THEN** the headline SHALL be the only level-1 heading on the page
- **AND** the eyebrow and blurb SHALL be present as written in the reference

### Requirement: About section

The system SHALL render an `#about` band with a full-bleed seeded
photograph under a black wash carrying the eyebrow "Who we are", the
level-2 heading "About Gable Architecture" and a blurb; a four-item stat
counter strip (18 Years of Experienced, 351 Happy Clients, 564 Finished
Projects, 300 Working Days); and three feature cards — Perfectly
Design, Carefully Planned, Smartly Execute — each with a lucide icon
and identical blurb.

#### Scenario: About content

- **GIVEN** the about band is rendered
- **WHEN** the visitor scans it
- **THEN** the heading SHALL read "About Gable Architecture"
- **AND** the four counters with their labels SHALL be present
- **AND** the three feature card titles SHALL be present with their icons and blurbs

#### Scenario: About image seed

- **GIVEN** the about band is rendered
- **WHEN** the backdrop image URL is inspected
- **THEN** it SHALL be a seeded picsum placeholder for `gable-1`

### Requirement: Projects section

The system SHALL render a projects gallery on `#projects` with the
eyebrow "Selected work", the level-2 heading "Our Projects", a
`View All Projects` call to action pointing at `#contact`, and six
cards — each a seeded image, the project title (Home Interior Design,
Office Interior Design, Apartment Design, Dining Table, Workspace
Design, Lounge Design) and the caption "Interior Architecture".

#### Scenario: Projects content

- **GIVEN** the projects band is rendered
- **WHEN** the visitor counts the cards
- **THEN** six cards with the six titles SHALL be present
- **AND** a `View All Projects` link targeting `#contact` SHALL be present

#### Scenario: Project image seeds

- **GIVEN** the projects band is rendered
- **WHEN** the card image sources are inspected
- **THEN** they SHALL be seeded picsum placeholders in the `gable-` seed family (`gable-2` … `gable-7`)

### Requirement: Footer

The system SHALL render a coal-black footer on `#contact` with four
columns — About (blurb + four social circle links: Facebook, X,
LinkedIn, Instagram), Navigation (six labels → `#home`), Archives (three
month labels → `#projects`), and a "Have a Questions?" newsletter form
that clears its email input on submit — plus a bottom bar with the
"© 2026 Gable. All rights reserved." line and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the footer is rendered
- **WHEN** the visitor reads it
- **THEN** the four column headings SHALL be present
- **AND** the four social links SHALL expose accessible names

#### Scenario: Newsletter clears on submit

- **GIVEN** the newsletter input holds a typed address
- **WHEN** the Subscribe button is activated
- **THEN** the input SHALL be empty again

### Requirement: Document metadata

The App Router `layout.tsx` SHALL export `metadata` whose title is
"Gable — Architecture Template" and whose description names the bands of
this page and the Next.js stack.

#### Scenario: Title and description

- **GIVEN** the app is built
- **WHEN** the exported HTML head is inspected
- **THEN** the title SHALL be "Gable — Architecture Template"
- **AND** the description SHALL mention the architecture template and Next.js

### Requirement: Google Fonts

The layout SHALL load the reference fonts from Google Fonts via `<link>`
tags with exactly the React twin's families and weights: Poppins
300/400/500/600/700 and Work Sans 400/500/600/700/800, `display=swap`,
plus preconnect hints.

#### Scenario: Font stylesheet

- **GIVEN** the layout renders
- **WHEN** the document head is inspected
- **THEN** a `fonts.googleapis.com/css2` stylesheet link SHALL carry both families with the weights above and `display=swap`

### Requirement: Page composition

The page SHALL compose one banner (navbar), one main landmark containing
the sections in the reference order (`home`, `about`, `projects`), and
one contentinfo footer; every in-page anchor SHALL resolve to an element
that exists in the document.

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside the main landmark are listed in document order
- **THEN** their ids SHALL be `home`, `about`, `projects`, matching the reference order

#### Scenario: In-page anchors

- **GIVEN** the page is rendered
- **WHEN** every anchor with an `href` starting with `#` is collected
- **THEN** each fragment target SHALL resolve to an element that exists in the document

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `article`, `footer`), expose the mobile menu and dark mode as
named controls, name every icon-only control with `aria-label`, and mark
decorative imagery `aria-hidden`.

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is rendered
- **WHEN** a screen reader walks the landmarks
- **THEN** one `header`, one `main`, one `footer` and the named sections SHALL be announced
- **AND** every icon-only control SHALL expose an accessible name

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/gable/` may contain "ColorLib"/"Colorlib" or a colorlib.com
URL — code, comments, CSS, markup, metadata and filenames included.
Provenance lives only in this spec, `TEMPLATES.md` and the PR; where the
source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead. The generic words
"Architecture" / "Interior Design" in copy (eyebrow "Gable Architecture
Studio", heading "About Gable Architecture", card captions "Interior
Architecture", the page's own title) are content, not provenance.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/gable/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navbar — "Gable." wordmark → `#home`, Home/About/Services/Projects/Blog/Contact links, dark-mode toggle with unmount cleanup, mobile menu
- [x] Hero — level-1 heading "Architects with need a different design", gold eyebrow, blurb
- [x] About — "About Gable Architecture" h2 over a `gable-1` seeded backdrop, four stat counters, three feature cards with icons
- [x] Projects — "Our Projects" h2 + View All Projects → `#contact` + six cards with `gable-2`…`gable-7` seeds
- [x] Footer — four columns (About, Navigation, Archives, newsletter), four social links, `id="contact"`, © 2026 line, newsletter clears on submit
- [x] Document metadata — `metadata` export with title "Gable — Architecture Template"
- [x] Google Fonts — Poppins + Work Sans `<link>` stylesheet with the reference weights
- [x] Page composition — landmarks, section order, in-page anchor sweep
- [x] Accessibility — landmarks, named icon controls, decorative imagery hidden
- [x] Component Dock attribution — footer link to https://www.componentdock.com/
- [x] No source-site references — provenance grep over app source and export
