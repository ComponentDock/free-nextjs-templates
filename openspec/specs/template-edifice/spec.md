# Template: Edifice (Construction Template)

## Purpose

Edifice is a single-page construction landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Construction" website template design (see TEMPLATES.md),
built under a different name with the monorepo stack: Next.js App Router with
static export + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Construction" — construction template
  (source: https://colorlib.com/wp/template/construction/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/edifice` — the port is section-for-section
  from that app (layout, copy, colors, fonts, responsive behaviour).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`construction-free-construction-website-template.jpg`) and the live
  preview https://preview.colorlib.com/theme/construction/ recorded in the
  React spec (section order, design tokens and copy all recorded there).
- **Section order (1:1):** Navbar (Edifice. wordmark + Home, Feature,
  Project, Service, Blog, Contact + phone +1 234 567 8910 + dark toggle) →
  Hero (`#home`, full-bleed dark photo band: "Discover the Colorful World"
  eyebrow, "Build Your Dream" h1, blurb, "Discover Now" button) → Features
  (`#feature`, 3 "Building Drawings" icon cards) → Projects (`#project`,
  "Alex Complex for residence" — 6-image gallery with gradient captions) →
  Facts (coal stats band: 2536 Projects Completed, 6784 Happy Clients, 1059
  Expert Workers, 2239 Awards Won) → Services (`#service`, "Some Features
  that Made us Unique" — 3 cards: Basic & Common Repairs, Brake Repairs &
  Services, Preventive Maintenance) → Testimonials ("Why we are the best" —
  3-quote carousel with prev/next controls) → Blog (`#blog`, "Latest From
  Blog" — 3 post cards: Smart City Construction, Green Building Materials,
  Safe Site Operations) → Footer (`#contact`, About + newsletter form,
  Navigations, Resources, Connect with us socials, copyright + Component
  Dock credit).
- **Design tokens (from the React twin's `src/index.css`, measured from the
  original stylesheet):** primary **yellow `#fab700`** (buttons, eyebrow
  labels, stat numbers), hover `#e6a500`, ink `#222222`, mist `#777777`,
  paper `#f9f9ff`, coal `#1a1a1a` + full primary scale; font **"Poppins"**
  for both body and display.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/edifice-<n>/<w>/<h>`); icons → lucide-react + inline
  SVG brand icons; forms prevent default (no backend); no assets copied.

Edifice lives in `apps/edifice` and uses shared components from
`packages/ui` (Button, ButtonLink, cn) exactly like the React twin.

## Deviations from the React twin

- The metadata description says "built with Next.js" instead of "with React"
  (the React twin sets the description from `index.html`).
- The React twin's `document.title` `useEffect` is replaced by the App
  Router `metadata` export.
- `next/font` is not used: the Google Fonts stylesheet loads via `<link>`
  tags in `layout.tsx`'s `<head>` (weights exactly as the React
  `index.html`: `Poppins:wght@300;400;500;600;700;800`), because
  `next/font`'s bundler-only loader does not run under vitest.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Edifice",
anchor links to the page's sections, a phone number, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Edifice page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Edifice" and links to Home, Feature, Project, Service, Blog, and Contact
- **AND** the navbar SHALL show the phone number +1 234 567 8910
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Dark toggle unmount cleanup

- **GIVEN** the navbar is mounted and the dark mode is switched on
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root element

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user opens the mobile menu
- **THEN** a menu with the same links SHALL be shown
- **AND** the user SHALL be able to close it
- **AND** clicking a link in the menu SHALL close it

### Requirement: Hero section

The system SHALL render a full-width dark hero band with a background
image, an eyebrow line, a headline, a blurb, and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Build Your Dream"
- **AND** it SHALL show the eyebrow "Discover the Colorful World"
- **AND** it SHALL show a blurb
- **AND** it SHALL show a "Discover Now" button linking to `#feature`

#### Scenario: Hero image

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a decorative image whose seed belongs to the
  `edifice-` picsum family

### Requirement: Features section

The system SHALL render a features section with three icon cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain three "Building Drawings" headings with blurbs

### Requirement: Projects section

The system SHALL render a projects section with a heading and a project
gallery.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain the heading "Alex Complex for residence"
- **AND** it SHALL show six project images with gradient captions

### Requirement: Facts band

The system SHALL render a coal statistics band with four counters.

#### Scenario: Facts content

- **GIVEN** the page is rendered
- **WHEN** the facts band is displayed
- **THEN** it SHALL show the values 2536, 6784, 1059, and 2239
- **AND** each value SHALL carry its label (Projects Completed, Happy
  Clients, Expert Workers, Awards Won)

### Requirement: Services section

The system SHALL render a services section with a heading, subline, and
three service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain the heading "Some Features that Made us Unique"
  and the subline "Who are in extremely love with eco friendly system."
- **AND** it SHALL show the cards Basic & Common Repairs, Brake Repairs &
  Services, and Preventive Maintenance with blurbs

### Requirement: Testimonials section

The system SHALL render a testimonial carousel with heading, quote,
attribution, and previous/next controls.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the heading "Why we are the best"
- **AND** it SHALL show the first quote attributed to Alan Crew with the
  counter "1 / 3"

#### Scenario: Testimonial navigation

- **GIVEN** the carousel shows the first quote
- **WHEN** the user presses next
- **THEN** the quote SHALL advance to Jean Doe with the counter "2 / 3"
- **AND** pressing previous SHALL return to Alan Crew
- **AND** pressing next past the last quote SHALL wrap around to the first

### Requirement: Blog section

The system SHALL render a blog section with three post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain the heading "Latest From Blog"
- **AND** it SHALL show the posts Smart City Construction, Green Building
  Materials, and Safe Site Operations with their dates and three images

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form, a
social-link row, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the About, Navigations, Resources, and Connect with
  us columns with links
- **AND** it SHALL show social links (Facebook, X, LinkedIn, Instagram)
- **AND** it SHALL show the copyright line "© 2026 Edifice. All rights
  reserved."

#### Scenario: Newsletter submit

- **GIVEN** the footer is rendered
- **WHEN** the user types an email into the newsletter input and submits
- **THEN** the form SHALL NOT navigate
- **AND** the input SHALL be cleared

### Requirement: Document metadata

The system SHALL export App Router page metadata: the document title
"Edifice — Construction Template" and a description naming the template and
the Next.js stack.

#### Scenario: Metadata title

- **GIVEN** the app is built
- **WHEN** the exported document is inspected
- **THEN** the title SHALL be "Edifice — Construction Template"
- **AND** the layout test SHALL assert the `metadata` export

### Requirement: Google Fonts

The system SHALL load the reference font — Poppins 300–800 — from Google
Fonts via `<link>` tags in the root layout's `<head>`.

#### Scenario: Font stylesheets

- **GIVEN** the app is built
- **WHEN** `out/index.html` is inspected
- **THEN** it SHALL contain the Google Fonts stylesheet link for
  `Poppins:wght@300;400;500;600;700;800` with `display=swap`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, the reference section order, and resolvable in-page anchors.

#### Scenario: Full page render

- **GIVEN** the Edifice app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** there SHALL be exactly one banner, one main, one contentinfo, and one level-1 heading

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside the main landmark are listed in document order
- **THEN** their ids SHALL be `home`, `feature`, `project`, the id-less
  facts band, `service`, the id-less testimonials section, and `blog`,
  matching the reference order

#### Scenario: In-page anchors

- **GIVEN** the page is rendered
- **WHEN** every anchor with an `href` starting with `#` is collected
- **THEN** each fragment target SHALL resolve to an element that exists in
  the document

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
`apps/edifice/` may contain "ColorLib"/"Colorlib" or a colorlib.com URL —
code, comments, CSS, markup, metadata and filenames included. Provenance
lives only in this spec, `TEMPLATES.md` and the PR; where the source paints
its own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

The source template's slug is the generic English word "construction", which
appears in ordinary copy exactly as in the React twin (the title suffix
"Construction Template", the blog posts "Smart City Construction" and the
`Construction` tag, "under construction" in an image alt). Those uses are
content, not provenance; the provenance greps target the source site's
name/domain (`colorlib`, `colorlib.com`) and the source-slug URL path.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/edifice/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — site name "Edifice", links Home, Feature, Project, Service, Blog, Contact, phone number, dark-mode toggle (incl. unmount cleanup + mobile menu)
- [x] Hero section — level-1 heading "Build Your Dream", eyebrow, blurb, "Discover Now" CTA, seeded hero image
- [x] Features section — three "Building Drawings" icon cards with blurbs
- [x] Projects section — heading "Alex Complex for residence", six images with gradient captions
- [x] Facts band — four stat counters with labels
- [x] Services section — heading + subline and three service cards
- [x] Testimonials section — carousel with next/previous navigation and wrap-around
- [x] Blog section — heading "Latest From Blog", three post cards with dates and images
- [x] Footer — link columns, newsletter submit, social links, copyright
- [x] Document metadata — `metadata` export with title "Edifice — Construction Template"
- [x] Google Fonts — Poppins `<link>` stylesheets in the export
- [x] Page composition — landmarks, section order, in-page anchor sweep
- [x] Component Dock attribution — footer link to https://www.componentdock.com/
- [x] No source-site references — provenance grep over app source and export
