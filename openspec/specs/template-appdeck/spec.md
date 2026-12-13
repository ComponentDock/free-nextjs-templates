# Template: Appdeck (App Landing Showcase)

## Purpose

Appdeck is a single-page app-landing **showcase** template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Prantokon" website template design (see TEMPLATES.md), built under a
**different name** (Appdeck) with the monorepo stack: Next.js App Router
(static export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Prantokon" — apps landing HTML template
  (source: https://colorlib.com/wp/template/prantokon/).
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/appdeck`, ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour). The React
  implementation itself analyzed the live preview
  (`https://preview.colorlib.com/theme/prantokon/`, HTTP 200 — a product
  showcase page advertising the template's home-page variants and blog
  layouts); the TEMPLATES.md screenshot (`prantokon-free-template.jpg`)
  matches it.
- **Section order (1:1):**
  1. Hero (`#home`): full-viewport photo background darkened with a
     `#353535` overlay at 0.9 opacity; h1 "Appdeck" (white, uppercase,
     extrabold, wide tracking) + subline "Apps Landing Html Template";
     orange pills "Purchase Now" (cart icon) and "View Demo" (link icon).
  2. Showcase (`#showcase`): heading "3 Home Page | and other layout's"
     (brand blue) + five variant cards: #1 Home (Image), #2 Home
     (Slider), #3 Home (Video), #4 Blog, #5 Blog Details — each a preview
     thumb with a blue-bordered title.
  3. CTA band (`#contact`, aria-label "Purchase"): "Make your website
     with our apps awesome landing template" + "Purchase Now!" pill.
  4. Footer: dark background, brand + blurb, socials, copyright line +
     Component Dock credit.
- **Design tokens (from the reference stylesheet):** primary accent
  **blue `#0F7CDD`** (ramp `#e8f4fd → #073159`); hero purchase buttons
  orange (`--color-accent-500: #ff9800`, hover `#e08600` — exact hex not
  exposed in the preview stylesheets, approximated per the design's
  `btn-orange`); ink `#1f2937`; hero/footer dark `neutral-900`;
  **Poppins** 400–800 (display + body) via Google Fonts `<link>` in
  `layout.tsx` head.
- **Recreation decisions:** same showcase page (Navbar → Hero → variant
  grid → CTA band → Footer); photos → seeded picsum placeholders
  (`picsum.photos/seed/appdeck-<n>/<w>/<h>`); icons → lucide-react;
  social icons → inline SVG brand paths; no assets copied.
- **Next.js conversions:** the React `document.title` effect is replaced
  by the `metadata` export in `src/app/layout.tsx`; the Navbar keeps its
  class-based dark-mode toggle and is a `'use client'` component; all
  other sections are server components; anchor links stay plain `<a>`
  (in-page fragments work identically under static export); `<img>` is
  used instead of `next/image` because static export serves plain files
  and the images are remote seeded placeholders (no image optimizer).

Appdeck lives in `apps/appdeck` and uses shared components from
`packages/ui` (ButtonLink, Card, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Appdeck",
anchor links, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Appdeck page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Appdeck" and links to Home,
  Showcase, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Toggle cleanup on unmount

- **GIVEN** the Navbar has been mounted and the dark class applied
- **WHEN** the Navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root
  element

### Requirement: Hero section

The system SHALL render a full-viewport hero with a headline, a subline, and
call-to-action buttons over a darkened photo background.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Appdeck"
- **AND** it SHALL show the subline "Apps Landing Html Template"
- **AND** it SHALL show "Purchase Now" and "View Demo" buttons

### Requirement: Showcase section

The system SHALL render a showcase section listing the template's home-page
variants as cards.

#### Scenario: Showcase variants

- **GIVEN** the page is rendered
- **WHEN** the showcase section is displayed
- **THEN** it SHALL show a heading announcing "3 home page" variants
- **AND** it SHALL list at least five variants including Home (Image),
  Home (Slider), Home (Video), Blog, and Blog Details
- **AND** each variant SHALL carry a preview image

### Requirement: CTA band

The system SHALL render a call-to-action band with a headline and a purchase
button.

#### Scenario: CTA band content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a headline and a "Purchase Now" button

### Requirement: Footer

The system SHALL render a dark footer with social links and a copyright
line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Appdeck app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Appdeck — App Landing Showcase"
  (via the `metadata` export in `src/app/layout.tsx`)

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** they SHALL match the reference order: home, showcase, contact

#### Scenario: In-page anchors resolve

- **GIVEN** the page is rendered
- **WHEN** every `href="#…"` anchor is inspected
- **THEN** each fragment SHALL resolve to an element that exists on the
  page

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
under `apps/appdeck/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/appdeck/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Appdeck" and links to Home, Showcase, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Appdeck"
- [x] Showcase section — it SHALL show a heading announcing "3 home page" variants
- [x] CTA band — it SHALL contain a headline and a "Purchase Now" button
- [x] Footer — it SHALL show a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
