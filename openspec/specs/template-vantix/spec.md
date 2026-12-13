# Template: Vantix (IT Services Landing)

## Purpose

Vantix is a single-page IT-services landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Itkol" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router (static export) +
React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Itkol" — IT-solutions / corporate landing page
  (source: https://colorlib.com/wp/template/itkol/).
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/vantix` (section-for-section port of
  copy, colors, fonts, responsive behaviour).
- **Secondary reference:** live preview https://preview.colorlib.com/theme/itkol/
  and the TEMPLATES.md screenshot (`itkol-free-template.jpg`).
- **Section order (1:1):**
  1. Navbar: logo "Vantix" + Home, Services, About, Contact + "Get Free
     Quote" pill button + dark-mode toggle.
  2. Hero (`#home`): "We provide best IT solution" + Naxly/data-science
     blurb + "Get Free Quote" button + seeded preview image.
  3. Services (`#services`): "IT solutions for startup and enterprises" +
     blurb + three cards ("Managed IT services", "Backup and recovery",
     "Cyber security").
  4. Features: eyebrow "New Features" + "Grow your business fast." + two
     tiles ("Engage Teammates", "Level Up Productivity") each with icon,
     blurb and a "Learn More" link to `#about`.
  5. Industries: "IT services customized for your industry" + four cards
     ("Industries & Manufacturing", "Education & Health", "Retail &
     Ecommerce", "Travel & Hospitality").
  6. CTA band: pink full-width band "Innovative IT Solution for your
     Business & Startup" + "Get Started Now" button.
  7. About (`#about`): "Vantix - Partner for Your Business" + blurb +
     "Request a Quote" + three stats (2500+ / 350+ / 20+).
  8. Case studies: "Some of Our Great Stuffs" + three cards.
  9. Footer (`#contact`): About Us / Contact Info / Important Link /
     Newsletter columns + social icons + copyright + Component Dock credit.
- **Design tokens (from the reference stylesheet):**
  - Primary **pink `#ff4495`** (buttons, accents, headings) with **navy
    `#232f55`** and **dark violet `#140c40`** for dark hero/footer sections.
  - Light sections **`#f9f9ff` / `#f0e9ff`**; muted body **`#999999`**;
    cyan **`#4cd3e3`** accent.
  - Fonts: **"Josefin Sans"** (display/headings) + **"Mulish"** (body),
    both Google Fonts loaded via `<link>` in `layout.tsx`.
  - Rounded-full pink buttons with white text; class-based dark mode.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/vantix-<n>/<w>/<h>`); icons → lucide-react + inline
  SVG brand icons; forms prevent default (no backend); no assets copied.

Vantix lives in `apps/vantix` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Vantix",
anchor links to the page's sections, a "Get Free Quote" button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Vantix page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Vantix" and links to Home,
  Services, About, and Contact
- **AND** the navbar SHALL show a "Get Free Quote" button and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Toggle cleanup on unmount

- **GIVEN** the navbar is mounted with the `.dark` class applied to the
  document root
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and a
quote call to action.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "We provide best IT solution"
- **AND** it SHALL show a blurb mentioning data science and artificial
  intelligence and a "Get Free Quote" button

### Requirement: Services section

The system SHALL render a services section with a heading, a blurb, and
three service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "IT solutions for startup and
  enterprises"
- **AND** it SHALL show cards titled "Managed IT services", "Backup and
  recovery", and "Cyber security"

#### Scenario: Services anchor

- **GIVEN** the page is rendered
- **WHEN** the in-page anchors are inspected
- **THEN** an element with id `services` SHALL exist so the navbar's
  `#services` link resolves

### Requirement: Features section

The system SHALL render a features section with an eyebrow label, a
heading, and two feature tiles, each tile offering a "Learn More" link to
the about section.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show tiles titled "Engage Teammates" and "Level Up
  Productivity"
- **AND** each tile SHALL carry a "Learn More" link targeting `#about`

### Requirement: Industries section

The system SHALL render an industries section with a heading and four
industry cards.

#### Scenario: Industries content

- **GIVEN** the page is rendered
- **WHEN** the industries section is displayed
- **THEN** it SHALL contain a heading "IT services customized for your
  industry"
- **AND** it SHALL show cards titled "Industries & Manufacturing",
  "Education & Health", "Retail & Ecommerce", and "Travel & Hospitality"

### Requirement: Call-to-action band

The system SHALL render a full-width call-to-action band with the heading
"Innovative IT Solution for your Business & Startup" and a "Get Started
Now" button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain the heading "Innovative IT Solution for your
  Business & Startup"
- **AND** it SHALL show a "Get Started Now" button linking to `#contact`

### Requirement: About section

The system SHALL render an about section with a heading, a blurb, a quote
button, and three stats.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain the heading "Vantix - Partner for Your
  Business"
- **AND** it SHALL show a "Request a Quote" button and the stats 2500+,
  350+, and 20+

### Requirement: Case studies

The system SHALL render a case-studies section with a heading and three
case-study cards.

#### Scenario: Case studies content

- **GIVEN** the page is rendered
- **WHEN** the case-studies section is displayed
- **THEN** it SHALL contain the heading "Some of Our Great Stuffs"
- **AND** it SHALL show three cards titled "Inspire Design Studio"

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the About Us / Contact Info / Important Link /
  Newsletter columns and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

#### Scenario: Newsletter submit does not reload

- **GIVEN** the footer is rendered
- **WHEN** the user types an email and presses Subscribe
- **THEN** the form SHALL prevent the default submission and keep the
  typed value

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, one banner, one contentinfo landmark, and a document title.

#### Scenario: Full page render

- **GIVEN** the Vantix app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Vantix — App Landing Template"

#### Scenario: Sections in reference order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** they SHALL be hero (`home`), services (`services`), features,
  industries, call to action, about (`about`), and case studies

#### Scenario: Anchors resolve

- **GIVEN** the page is rendered
- **WHEN** every `#`-prefixed anchor href is inspected
- **THEN** each target id SHALL exist in the document

### Requirement: Document metadata

The system SHALL declare the page title and description through the
Next.js `metadata` export in `src/app/layout.tsx` (static-export
convention; the React reference used a `useEffect` document.title write).

#### Scenario: Metadata title

- **GIVEN** the layout module is imported
- **WHEN** its `metadata` export is read
- **THEN** `metadata.title` SHALL be "Vantix — App Landing Template"
- **AND** `metadata.description` SHALL name the IT-services landing
  template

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
under `apps/vantix/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
nor the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/vantix/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Recreation decisions (Next.js deltas vs. the React reference)

- **Title:** `metadata` export in `layout.tsx` instead of the React app's
  `useEffect` `document.title` (asserted by `layout.test.tsx`).
- **Fonts:** Josefin Sans 500–700 + Mulish 300–700 load from Google Fonts
  via `<link>` tags in `layout.tsx`'s `<head>`; `next/font` is avoided
  because its bundler-only loader does not run under vitest.
- **Client boundaries:** `Navbar` (dark-mode toggle) and `Footer`
  (newsletter form) are `'use client'`; every other section is a server
  component.
- **Build-time year:** `Footer` renders `new Date().getFullYear()` — the
  static export freezes the build year.
- **No zod:** the newsletter keeps the React app's controlled input +
  `preventDefault`-on-submit behaviour verbatim.
- **Anchors:** unlike the React reference's known dangling-anchor defect
  in other templates, every `#`-anchor here (`#home`, `#services`,
  `#about`, `#contact`) already resolves in the reference; the page test
  asserts it so it stays true.

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and the
      commit text
- [x] Navigation bar — the navbar SHALL show the site name "Vantix" and
      links to Home, Services, About, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "We provide best
      IT solution"
- [x] Services section — it SHALL contain a heading "IT solutions for
      startup and enterprises" and three service cards
- [x] Features section — it SHALL show tiles titled "Engage Teammates" and
      "Level Up Productivity"
- [x] Industries section — it SHALL show the four industry cards
- [x] Call-to-action band — it SHALL contain the heading "Innovative IT
      Solution for your Business & Startup"
- [x] About section — it SHALL contain the heading "Vantix - Partner for
      Your Business" and the three stats
- [x] Case studies — it SHALL contain the heading "Some of Our Great
      Stuffs" and three cards
- [x] Footer — it SHALL show link columns, a newsletter form, social links
      and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner
      landmark, all sections in the main landmark, and the Footer in the
      contentinfo landmark
- [x] Document metadata — `metadata.title` SHALL be "Vantix — App Landing
      Template"
