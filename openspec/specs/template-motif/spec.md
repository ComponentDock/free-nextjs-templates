# Template: Motif (App Landing Page)

## Purpose

Motif is a single-page creative-business landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Mosh" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router (static export),
React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Mosh" — creative business template
  (source: https://colorlib.com/wp/template/mosh/).
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/motif` (section-for-section port of copy,
  colors, fonts, responsive behaviour; it analyzed the live preview DOM and
  stylesheet in its own run).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`mosh-free-template.jpg`); the live preview
  `https://preview.colorlib.com/theme/mosh/` (HTTP 200, rendered DOM +
  `style.css` (33KB) extracted in the React run).
- **Section order (1:1):**
  1. Navbar (sticky): site name "Motif" + Home, About Us, Services,
     Portfolio, Contact + "Login" link + dark-mode toggle (class-based,
     toggled on `<html>`).
  2. Hero (`#home`): "A Clean and Modern Template" + blurb + "Get your
     freebie template now!" button (`#services`) on the primary-blue band
     with a seeded background image.
  3. Highlights (aria-label "Highlights"): six numbered cards — 01. No1 in
     Sales!, 02. Online Marketing, 03. Modern Design, 04. Easy Customize, 05. Fast Performance, 06. Great Support — each with a lucide icon.
  4. Clients (`#about`): "All our clients love our work" + six seeded
     client logo images (grayscale row).
  5. Services (`#services`): "What you get if you start your business with
     us" + Development, Design, SEO.
  6. Feature cards (aria-label "Features"): No1 in Sales!, Documentation
     inside, Modern Design, Marketing Strategist.
  7. Portfolio (`#portfolio`): "See our Online Portfolio" + six seeded
     project cards with gradient captions.
  8. Workflow (aria-label "Workflow"): "This is how we work on Projects" +
     four numbered steps.
  9. Call-to-action (`#contact`): "give us a shout / Are you Ready to have
     a Talk?" + "Contact Us" button on the primary-blue band.
  10. Footer: ink footer — About Motif / Fast links / Blog / Contact Info
      columns + social links (GitHub, X, LinkedIn) + copyright + Component
      Dock credit.
- **Design tokens (extracted from the reference stylesheet in the React
  run):**
  - Primary **blue `#4a7aec`** with light blue `#a2baff` ramp
    (`--color-primary-50…900`).
  - Dark text **`#211b31`** (ink), secondary **`#404551`** (muted), light
    gray **`#f1f2f3`** (paper).
  - Font: **"Roboto"** 400/500/700/900 (Google Fonts `<link>` in
    `layout.tsx`, weights exactly as the React `index.html`).
  - Blue buttons with white text; pill-shaped CTAs; class-based dark mode
    (`@custom-variant dark`).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/motif-<n>/<w>/<h>`); icons → lucide-react (social
  brand icons via inline SVG); no assets copied. The React app's
  `document.title` `useEffect` is replaced by the App Router `metadata`
  export in `src/app/layout.tsx` (static-export equivalent). The footer's
  "Fast links" labels are kept verbatim but each href points at a section
  id that actually exists (`About Us` → `#about`, `Blog` → `#home`, since
  the page has no blog section) so every in-page anchor resolves.

Motif lives in `apps/motif` and uses shared components from `packages/ui`
(Button, ButtonLink, Badge, Card, cn).

**Naming (rule 5).** The app, package and demo host carry the original name
**Motif**; the source design name (ColorLib "Mosh") appears only in this
spec, `TEMPLATES.md` and the PR/commit text.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Motif",
anchor links to the page's sections, a "Login" link, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Motif page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Motif" and links to Home, About Us, Services, Portfolio, and Contact
- **AND** the navbar SHALL show a "Login" link and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Toggle cleanup on unmount

- **GIVEN** the navbar is mounted with dark mode active
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root element

### Requirement: Hero section

The system SHALL render a full-width hero with a headline and a "Get your
freebie template now!" call-to-action.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "A Clean and Modern Template"
- **AND** it SHALL show a "Get your freebie template now!" call-to-action

### Requirement: Highlights section

The system SHALL render a highlights section with at least four numbered
items.

#### Scenario: Highlights content

- **GIVEN** the page is rendered
- **WHEN** the highlights section is displayed
- **THEN** it SHALL show numbered items including "No1 in Sales!", "Online Marketing", and "Modern Design"

### Requirement: Clients section

The system SHALL render a clients section with a heading and a row of client
logos.

#### Scenario: Clients content

- **GIVEN** the page is rendered
- **WHEN** the clients section is displayed
- **THEN** it SHALL contain a heading "All our clients love our work"
- **AND** it SHALL show at least four client logo images

### Requirement: Services section

The system SHALL render a services section with a heading and at least three
service items.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "What you get if you start your business with us"
- **AND** it SHALL show services titled "Development", "Design", and "SEO"

### Requirement: Feature cards section

The system SHALL render a feature-cards section with at least three cards
titled with value propositions.

#### Scenario: Feature cards content

- **GIVEN** the page is rendered
- **WHEN** the feature cards section is displayed
- **THEN** it SHALL show cards titled "No1 in Sales!", "Documentation inside", and "Modern Design"

### Requirement: Portfolio section

The system SHALL render a portfolio section with a heading and a grid of
project cards.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL contain a heading "See our Online Portfolio"
- **AND** it SHALL show at least four project cards with images

### Requirement: Workflow section

The system SHALL render a workflow section with a heading and four steps.

#### Scenario: Workflow content

- **GIVEN** the page is rendered
- **WHEN** the workflow section is displayed
- **THEN** it SHALL contain a heading "This is how we work on Projects"
- **AND** it SHALL show four steps including "This is the first step"

### Requirement: Call-to-action section

The system SHALL render a call-to-action band with a heading and a "Contact
Us" button.

#### Scenario: Call-to-action content

- **GIVEN** the page is rendered
- **WHEN** the call-to-action section is displayed
- **THEN** it SHALL contain a heading "Are you Ready to have a Talk?"
- **AND** it SHALL show a "Contact Us" button

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** the footer SHALL show link columns (About Motif, Fast links, Blog, Contact Info) and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: In-page anchor navigation

Every `#`-anchor rendered by the page SHALL resolve to an element that exists
in the document, so static-export navigation never dangles.

#### Scenario: Anchors resolve

- **GIVEN** the Motif page is rendered
- **WHEN** every anchor whose href starts with `#` is inspected
- **THEN** each target id SHALL exist in the rendered document
- **AND** no anchor SHALL have the bare href `#`

### Requirement: Page composition and document metadata

The system SHALL compose all sections in a single page with a main landmark
and a document title carried by the App Router `metadata` export.

#### Scenario: Full page render

- **GIVEN** the Motif app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** exactly one level-1 heading SHALL be present

#### Scenario: Document metadata

- **GIVEN** the root layout is loaded
- **WHEN** the exported metadata is read
- **THEN** the title SHALL be "Motif — App Landing Template"
- **AND** the description SHALL mention the creative business landing template

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/motif/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/motif/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Motif" and links to Home, About Us, Services, Portfolio, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "A Clean and Modern Template"
- [x] Highlights section — it SHALL show numbered items including "No1 in Sales!", "Online Marketing", and "Modern Design"
- [x] Clients section — it SHALL contain a heading "All our clients love our work"
- [x] Services section — it SHALL contain a heading "What you get if you start your business with us"
- [x] Feature cards section — it SHALL show cards titled "No1 in Sales!", "Documentation inside", and "Modern Design"
- [x] Portfolio section — it SHALL contain a heading "See our Online Portfolio"
- [x] Workflow section — it SHALL contain a heading "This is how we work on Projects"
- [x] Call-to-action section — it SHALL contain a heading "Are you Ready to have a Talk?"
- [x] Footer — it SHALL show link columns and a copyright line
- [x] In-page anchors — every `#`-anchor resolves to an existing element; no bare `#`
- [x] Page composition — banner/main/contentinfo landmarks, one level-1 heading; metadata title "Motif — App Landing Template"
