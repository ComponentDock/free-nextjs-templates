# Template: Terracotta (Architecture & Design Template)

## Purpose

Terracotta is a single-page architecture & design landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Heaven" website design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router with static
export + React 19 + Tailwind CSS 4 + TypeScript.

The design: a sticky white navbar with an orange wordmark and a dark-mode
toggle, a full-bleed photo hero under a left-to-right dark gradient with an
"Architecture + Design" eyebrow, a three-card feature strip, an "About Us"
band on a light ground, a six-card services grid behind a huge faint
"our service" watermark, a six-card project grid, a six-card blog grid, an
orange contact band (Melbourne details), and a dark charcoal four-column
footer with a newsletter form.

## Design reference (replication findings)

- **Original:** ColorLib "Heaven" — architecture + interior design template
  (source: https://colorlib.com/wp/template/heaven/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/terracotta` — the port is
  section-for-section from that app (layout, copy, colors, fonts,
  responsive behaviour). Its spec
  (`openspec/specs/template-terracotta/spec.md`) records the measured
  design tokens and the live preview reading.
- **Secondary reference:** the TEMPLATES.md screenshot
  (`heaven-free-template.jpg`) and the live preview
  https://preview.colorlib.com/theme/heaven/.
- **Section order (1:1):** Navbar (sticky white bar: "Terracotta." wordmark,
  Home · About · Service · Project · Blog · Contact, `Dark mode` toggle,
  mobile menu panel) → Hero (`#home`, full-bleed facade photo under a
  black→transparent left gradient: "Architecture + Design" eyebrow, "Terracotta
  Latest Project" h1, lorem blurb, `Learn More` → `#project`) → Innovative
  strip (id-less: three icon cards — Innovative Design, Smart Planning,
  Creative Build) → About (`#about`, "About Us" h2, lorem paragraph, `Learn
More` → `#project`) → Services (`#service`, huge faint "Our Service"
  watermark behind the h2, six cards: Home Decor, Landscape Design, Interior
  Styling, Furniture Layout, Lighting Setup, Space Remodel) → Projects
  (`#project`, "Our Project" h2, six cards — City Villa, Lake House, Skyline
  Tower, Garden Court, Loft Studio, Urban Terrace — each John Doe + `Learn
More`, then `View All Projects` → `#blog`) → Blog (`#blog`, "Blog Post"
  h2, six cards with author John Deo / May 02 2019 / title / excerpt, then
  `Next` → `#blog`) → Contact (`#contact`, orange band: Melbourne + email +
  phone, Call Directly, Brand Office, Working Hours) → Footer (dark
  `#242429`: About Us blurb + four social circles, Projects links, Contact
  us, Newsletter form, © 2026 + Component Dock credit bar).
- **Design tokens (from the React twin's `src/index.css`, measured from the
  original stylesheet):** brand orange **`#ff7e00`**, hover `#e56f00`, ink
  `#2c2c2c`, mist `#999999`, paper `#f9f9ff`, coal `#242429`; font
  **"Poppins"** (the reference's only typeface, body + display).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/terracotta-<n>/<w>/<h>`); icons → lucide-react
  (`Menu`, `X`, `Lightbulb`, `PenTool`, `Layers`, `Home`, `Ruler`, `Palette`,
  `Sofa`, `Lamp`, `Armchair`, `ArrowRight`, `MapPin`, `Phone`, `Clock`) + an
  inline SVG for the four social brand glyphs; carousels from the original
  render as static grids; forms prevent default (no backend); no assets
  copied.

Terracotta lives in `apps/terracotta` and uses shared components from
`packages/ui` (Button, ButtonLink, cn) exactly like the React twin.

## Deviations from the React twin

- The React twin's `document.title` `useEffect` is replaced by the App
  Router `metadata` export (title "Terracotta — Architecture & Design
  Template"); the description says "built with Next.js" instead of "with
  React" and lists the bands this page actually has.
- `next/font` is not used: the Google Fonts stylesheet loads via `<link>`
  tags in `layout.tsx`'s `<head>` (weights exactly as the React twin's
  `index.html`: `Poppins:wght@300;400;500;700`), because `next/font`'s
  bundler-only loader does not run under vitest.
- A `--color-primary-*` scale is added to `@theme` so the shared
  `packages/ui` `Button`/`ButtonLink` primary variants resolve to the brand
  orange (the React twin's `packages/ui` has the same dependency on a
  primary scale); every use site overrides the ground anyway, as in the
  React twin.
- The footer's "About Us" blurb keeps the React twin's lorem copy verbatim
  (content, not provenance — the binding provenance rule covers the source
  site's name/domain/URL, which appear nowhere in the app).
- No deploy target: the React spec's `homepage` line is omitted (the Next
  demo deploy target is an open decision recorded in PIPELINE.md).

## Requirements

### Requirement: Navbar

The system SHALL render a sticky top navigation bar with the "Terracotta."
wordmark linking to `#home`, six anchor links to the page's sections
(`Home`, `About`, `Service`, `Project`, `Blog`, `Contact`), a dark-mode
toggle button, and a mobile menu panel.

#### Scenario: Navbar content

- **GIVEN** the Terracotta page is rendered
- **WHEN** the navbar loads
- **THEN** the wordmark SHALL link to the `#home` anchor and read "Terracotta"
- **AND** the primary navigation SHALL offer Home, About, Service, Project, Blog and Contact links plus a dark-mode toggle button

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

### Requirement: Hero

The system SHALL render a full-width hero on `#home` whose building
photograph sits under a left-to-right dark gradient, with the eyebrow
"Architecture + Design", the level-1 headline "Terracotta Latest Project",
one supporting sentence and a `Learn More` call to action pointing at
`#project`.

#### Scenario: Hero content

- **GIVEN** the page has loaded
- **WHEN** the hero is in view
- **THEN** the headline SHALL be the only level-1 heading on the page
- **AND** the backdrop image SHALL carry descriptive alternative text while the gradient overlay is decorative

#### Scenario: Hero image seed

- **GIVEN** the hero is rendered
- **WHEN** the image source is inspected
- **THEN** it SHALL be a seeded picsum placeholder for `terracotta-hero`

### Requirement: Innovative strip

The system SHALL render a three-card feature strip below the hero —
`Innovative Design`, `Smart Planning`, `Creative Build` — each with a
brand-orange lucide icon and an identical one-line blurb.

#### Scenario: Innovative cards

- **GIVEN** the page is rendered
- **WHEN** the strip is displayed
- **THEN** exactly three feature cards with titles and blurbs SHALL be present

### Requirement: About section

The system SHALL render an about band on `#about` with the heading "About
Us", a paragraph and a `Learn More` call to action pointing at `#project`.

#### Scenario: About content

- **GIVEN** the about band is rendered
- **WHEN** the visitor reads it
- **THEN** a level-2 heading SHALL read "About Us"
- **AND** the band SHALL show the paragraph and a Learn More link targeting `#project`

### Requirement: Services section

The system SHALL render a services band on `#service` with a huge faint
"Our Service" watermark behind the level-2 heading and six cards — `Home
Decor`, `Landscape Design`, `Interior Styling`, `Furniture Layout`,
`Lighting Setup`, `Space Remodel` — each with a brand-orange icon and a
one-sentence blurb.

#### Scenario: Services content

- **GIVEN** the services band is rendered
- **WHEN** the visitor counts the cards
- **THEN** six cards with the six titles SHALL be present
- **AND** the watermark SHALL be decorative (`aria-hidden`)

### Requirement: Projects section

The system SHALL render a projects band on `#project` with the heading
"Our Project", six project cards — `City Villa`, `Lake House`, `Skyline
Tower`, `Garden Court`, `Loft Studio`, `Urban Terrace` — each with a seeded
image, the author "John Doe" and a `Learn More` link, and a `View All
Projects` call to action pointing at `#blog`.

#### Scenario: Projects content

- **GIVEN** the projects band is rendered
- **WHEN** the visitor scans it
- **THEN** six project cards with images and captions SHALL be present
- **AND** the trailing call to action SHALL target the `#blog` anchor

### Requirement: Blog section

The system SHALL render a blog band on `#blog` with the heading "Blog
Post", six post cards — each with a seeded image, the author `John Deo`,
the date `May 02 2019`, a level-4 title and an excerpt — and a `Next`
call to action pointing at `#blog`.

#### Scenario: Blog content

- **GIVEN** the blog band is rendered
- **WHEN** the visitor reads it
- **THEN** six post cards with author, date, title and excerpt SHALL be present
- **AND** exactly six "John Deo" bylines and six "May 02 2019" dates SHALL appear

### Requirement: Contact section

The system SHALL render an orange contact band on `#contact` with the
heading "Melbourne", an email address and phone number, plus "Call
Directly", "Brand Office" and "Working Hours" details.

#### Scenario: Contact content

- **GIVEN** the contact band is rendered
- **WHEN** the visitor reads it
- **THEN** it SHALL show `info@terracotta.example`, the phone number `23 113 6456 888`, and the three detail headings

### Requirement: Footer

The system SHALL render a dark (`#242429`) four-column footer — About Us
(with four social links), Projects, Contact us, Newsletter — whose
newsletter field clears on submit, plus a copyright bar linking **Component
Dock** at `https://www.componentdock.com/`.

#### Scenario: Footer content

- **GIVEN** the footer is rendered
- **WHEN** the visitor reads it
- **THEN** the four column headings and the line "© 2026 Terracotta. All rights reserved." SHALL be present
- **AND** the four social links (Facebook, X, LinkedIn, Instagram) SHALL resolve to in-page anchors

#### Scenario: Visitor subscribes

- **GIVEN** the footer is rendered
- **WHEN** the visitor types an address into the newsletter field and submits
- **THEN** the form SHALL NOT navigate away and the field SHALL be cleared

### Requirement: Document metadata

The layout SHALL export `metadata` with the title "Terracotta —
Architecture & Design Template" and a description of the template; the
static export SHALL carry that title in `out/index.html`.

#### Scenario: Title is exported

- **GIVEN** the app is built with static export
- **WHEN** `out/index.html` is inspected
- **THEN** the `<title>` SHALL be "Terracotta — Architecture & Design Template"

### Requirement: Google Fonts

The layout SHALL load the reference's only typeface, Poppins (weights
300–700), from Google Fonts via `<link>` tags in the root layout, and the
static export SHALL contain that stylesheet link.

#### Scenario: Poppins stylesheet in the export

- **GIVEN** the app is built with static export
- **WHEN** `out/index.html` is inspected
- **THEN** a `fonts.googleapis.com/css2` link for `Poppins:wght@300;400;500;700` with `display=swap` SHALL be present

### Requirement: Page composition

The page SHALL compose the bands in the reference order inside the
standard landmarks (`header`, `main`, `footer`), with resolvable in-page
anchors for every `#`-link.

#### Scenario: Full page render

- **GIVEN** the Terracotta app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar in the banner landmark, all sections in the main landmark, and the footer in the contentinfo landmark
- **AND** there SHALL be exactly one banner, one main, one contentinfo, and one level-1 heading

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside the main landmark are listed in document order
- **THEN** their ids SHALL be `home`, the id-less feature strip, `about`, `service`, `project`, `blog`, `contact`, matching the reference order

#### Scenario: In-page anchors

- **GIVEN** the page is rendered
- **WHEN** every anchor with an `href` starting with `#` is collected
- **THEN** each fragment target SHALL resolve to an element that exists in the document

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `footer`), label every form control, expose the mobile menu and
dark mode as named controls, name every icon-only control with `aria-label`,
and mark decorative imagery and the services watermark `aria-hidden`.

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is rendered
- **WHEN** a screen reader walks the landmarks
- **THEN** one `header`, one `main`, one `footer` and the named sections SHALL be announced
- **AND** every icon-only control SHALL expose an accessible name

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/terracotta/` may contain "ColorLib"/"Colorlib" or a
colorlib.com URL — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/terracotta/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navbar — "Terracotta." wordmark → `#home`, Home/About/Service/Project/Blog/Contact links, dark-mode toggle with unmount cleanup, mobile menu
- [x] Hero — level-1 heading "Terracotta Latest Project", "Architecture + Design" eyebrow, blurb, seeded `terracotta-hero` image, dark gradient overlay
- [x] Innovative strip — three icon cards with titles and blurbs
- [x] About — "About Us" h2, paragraph, Learn More → `#project`
- [x] Services — watermark + six cards (Home Decor … Space Remodel)
- [x] Projects — six cards with seeded images, John Doe captions, View All Projects → `#blog`
- [x] Blog — six cards with John Deo / May 02 2019 / title / excerpt, Next → `#blog`
- [x] Contact — Melbourne band with email, phone, Call Directly, Brand Office, Working Hours
- [x] Footer — four columns, four social links, newsletter form that clears on submit, © 2026 line
- [x] Document metadata — `metadata` export with title "Terracotta — Architecture & Design Template"
- [x] Google Fonts — Poppins 300–700 `<link>` stylesheets in the export
- [x] Page composition — landmarks, section order, in-page anchor sweep
- [x] Accessibility — landmarks, labelled controls, named icon controls, decorative imagery hidden
- [x] Component Dock attribution — footer link to https://www.componentdock.com/
- [x] No source-site references — provenance grep over app source and export
