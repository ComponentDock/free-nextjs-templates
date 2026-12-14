# Template: Violet (Startup Landing Page)

## Purpose

Violet is a single-page startup landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the
ColorLib free **"Sierra"** website template design (see TEMPLATES.md),
built under a **different name** ("Violet" — the mandatory naming rule
forbids reusing the ColorLib source name) with the monorepo stack:
Next.js App Router (static export) + React 19 + Tailwind CSS 4 +
TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Sierra" — startup / business landing template
  (source: https://colorlib.com/wp/template/sierra/).
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/violet`, ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour). The React
  implementation itself analyzed the live preview
  (`https://preview.colorlib.com/theme/sierra/`, HTTP 200 — rendered
  DOM + `css/style.css` extracted); the TEMPLATES.md screenshot
  (`sierra-free-template.jpg`) is the visual reference.
- **Section order (1:1):** Navbar (`#home` brand + Home, Features,
  Testimonials, Team, Contact + dark-mode toggle) → Hero (`#home`,
  "Choose a powerful design for your Start-up" + "Get your freebie
  template now!" + Discover button, blue→purple gradient) → Features
  (`#features`, "Discover the features" + "We are young but bold" + 3
  cards Brand Identity / Online Marketing / Social Media with Read
  More links) → Testimonials (`#testimonials`, "They are the best" +
  quote + Chriss Turner — CEO Enterprise) → Team (`#team`, "We build a
  strong team of great people" + 3 member cards) → Contact
  (`#contact`, "Get in touch, send us an e-mail or call us" + e-mail
  and phone + "Used worldwide" dotted map band with 4 city pins) →
  Footer (brand + 3 link columns Product/Company/Support + social
  links + copyright + Component Dock credit).
- **Design tokens (from the reference stylesheet):** primary purple
  **`#9b8aff`**; blue accent **`#6ebdfe`** (hero + buttons are a
  blue→purple gradient, `#6ebdfe → #9b8aff`); dark navy ink
  **`#0b1033`**; muted text **`#7c8d93`**; **Open Sans** (body) +
  **Roboto** (headings) via Google Fonts `<link>` in `layout.tsx`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/violet-team-<n>/<w>/<h>`); icons → lucide-react
  (social icons as inline SVG brand paths); hero slider recreated as a
  static gradient hero; the world map recreated as a stylized dotted
  band with MapPin markers (no copyrighted map asset); forms/links
  have no backend; no assets copied.
- **Next.js conversions:** the React `document.title` effect is
  replaced by the `metadata` export in `src/app/layout.tsx`; the
  Navbar (dark-mode toggle) is a `'use client'` component, every other
  section is a server component; anchor links stay plain `<a>`
  (in-page fragments work identically under static export); `<img>` is
  used instead of `next/image` because static export serves plain
  files and the images are remote seeded placeholders (no image
  optimizer). Copy note: the footer's framework mention reads
  "crafted with Next.js and Tailwind CSS" (the React twin says React).
- **Anchors:** every `#`-anchor in the React reference resolves on the
  composed page (`#home`, `#features`, `#testimonials`, `#team`,
  `#contact` are all carried by sections) — no anchor delta; the page
  test's sweep asserts it.

Violet lives in `apps/violet` and uses no shared package components
(the React reference used none either).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Violet", anchor links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Violet page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Violet" and links to
  Home, Features, Testimonials, Team, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Toggle cleanup on unmount

- **GIVEN** the Navbar has been mounted and the dark class applied
- **WHEN** the Navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root
  element

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a freebie
subheading, and a "Discover" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Choose a powerful
  design for your Start-up"
- **AND** it SHALL show a "Discover" button

### Requirement: Features section

The system SHALL render a features section with a heading and three
feature cards, each with a title, a blurb, and a "Read More" link.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Discover the features"
- **AND** it SHALL show cards titled "Brand Identity", "Online
  Marketing", and "Social Media" with "Read More" links

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading, a
quote, and a reviewer.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show a quote "They are the best" attributed to
  "Chriss Turner", CEO Enterprise

### Requirement: Team section

The system SHALL render a team section with a heading and three member
cards, each with a name and a role.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL contain a heading "We build a strong team of
  great people"
- **AND** it SHALL show three team member cards with names and roles

### Requirement: Contact section

The system SHALL render a contact section with a heading, contact
details, and a "used worldwide" map band.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Get in touch, send us an
  e-mail or call us"
- **AND** it SHALL show contact details (e-mail and phone)
- **AND** it SHALL show a "Used worldwide" band with pins for New
  York, London, Dubai, and Singapore

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Product, Company, Support) and
  a copyright line "© <year> Violet. All rights reserved."
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Document metadata

The system SHALL declare the document title and description through
the `metadata` export in `src/app/layout.tsx` (the Next.js
replacement for the React app's `document.title` effect).

#### Scenario: Metadata title

- **GIVEN** the Violet app is rendered
- **WHEN** the layout metadata is read
- **THEN** the title SHALL be "Violet — Startup Landing Template"
- **AND** the description SHALL describe the template and name Next.js

### Requirement: Google Fonts

The layout SHALL load Open Sans (body) and Roboto (headings) from
Google Fonts via `<link>` tags in the head, with the weights used by
the reference (Open Sans 400–700, Roboto 400;500;700).

#### Scenario: Font stylesheets

- **GIVEN** the root layout is rendered
- **WHEN** the head is inspected
- **THEN** a Google Fonts stylesheet SHALL link Open Sans weights
  400;500;600;700 and Roboto weights 400;500;700
- **AND** both Google Fonts hosts SHALL be preconnected

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Violet app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Violet — Startup Landing
  Template" (via the `metadata` export in `src/app/layout.tsx`)

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** they SHALL match the reference order: home, features,
  testimonials, team, contact

#### Scenario: In-page anchors resolve

- **GIVEN** the page is rendered
- **WHEN** every `href="#…"` anchor is inspected
- **THEN** each fragment SHALL resolve to an element that exists on
  the page

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer. The credit is
chrome, not source content: it SHALL NOT change the footer's own
layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/violet/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only
in this spec, `TEMPLATES.md` and the PR; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/violet/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Violet" and links to Home, Features, Testimonials, Team, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Choose a powerful design for your Start-up"
- [x] Features section — it SHALL contain a heading "Discover the features" with three cards
- [x] Testimonials section — it SHALL show a quote "They are the best" attributed to "Chriss Turner", CEO Enterprise
- [x] Team section — it SHALL contain a heading "We build a strong team of great people" with three member cards
- [x] Contact section — it SHALL contain a heading "Get in touch, send us an e-mail or call us" with the used-worldwide band
- [x] Footer — it SHALL show link columns, social links, and the copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- [x] Document metadata — the title SHALL be "Violet — Startup Landing Template"
- [x] Google Fonts — Open Sans 400–700 and Roboto 400;500;700 via `<link>` with both hosts preconnected
- [x] In-page anchors resolve — every `#`-fragment has a target element
