# Template: Blush (App Landing Page)

## Purpose

Blush is a single-page app landing template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib free "Selene"
website template design (see TEMPLATES.md), built under a **different
name** (Blush) with the monorepo stack: Next.js App Router (static
export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Selene" — app landing page template
  (source: https://colorlib.com/wp/template/selene/).
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/blush`, ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour). The React
  implementation itself analyzed the live preview
  (`https://preview.colorlib.com/theme/selene/`, HTTP 200 — full
  rendered DOM + `style.css` extracted); the TEMPLATES.md screenshot
  (`selene-free-template.jpg`) is the visual reference.
- **Section order (1:1):** Navbar (Home, About, Features, Pricing,
  Contact + "Get the App" + dark-mode toggle) → Hero (`#home`, "Blush
  The App" + blurb + Google/Apple store buttons, device image right) →
  About split (`#about`, "Mobile ready" + 4 app-screen images + 4
  feature icons) → FAQ (`aria-label` "Frequently asked questions",
  "An app for Each & Everyone" + 3 accordion panels + "Used worldwide"
  map panel with 4 city pins) → Stats band (10 Years of Experience,
  +500 Happy Clients, 17k Followers on FB, 132 Finished Projects, 3
  Coffees a day) → Features (`#features`, "All the best features" + 6
  cards) → Pricing (`#pricing`, "Purchase App" + 3 plans Free / $29 /
  $59 per month, tags Beginner / Recommended / Always, Buy Now) →
  Footer (`#contact`, brand + store buttons + social links + copyright
  - Component Dock credit).
- **Design tokens (from the reference stylesheet):** primary pink
  **`#ff4c8b`** (darker pink `#fb397d`, light pink `#fa91b9`), lime
  accent **`#ccfa87`**, ink `#292d4f`, muted text `#9597a6`;
  **Poppins** (headings) + **Open Sans** (body) via Google Fonts
  `<link>` in `layout.tsx` — recreating the reference's Futura +
  Open Sans pairing with widely available fonts.
- **Copy fixes (carried over from the React reference):** "SELENE THE
  APP" → "Blush The App"; "Coffes a day" → "Coffees a day";
  "begginer" → "Beginner"; "Documetation inside" → "Documentation
  inside"; "2 E-mail Addresess" → "2 Email Addresses"; product name in
  copy → "Blush".
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/blush-<n>/<w>/<h>`); icons → lucide-react
  (social icons as inline SVG brand paths); the map area is recreated
  as a stylized "Used worldwide" band with MapPin markers (no
  copyrighted map asset); forms/links have no backend; no assets
  copied.
- **Next.js conversions:** the React `document.title` effect is
  replaced by the `metadata` export in `src/app/layout.tsx`; the
  Navbar (dark-mode toggle) and FAQ (accordion state) are `'use
client'` components; every other section is a server component;
  anchor links stay plain `<a>` (in-page fragments work identically
  under static export); `<img>` is used instead of `next/image`
  because static export serves plain files and the images are remote
  seeded placeholders (no image optimizer).
- **Anchors:** every `#`-anchor in the React reference resolves on the
  composed page (`#home`, `#about`, `#features`, `#pricing`,
  `#contact` are all carried by sections/the footer) — no anchor delta
  this time; the page test's sweep asserts it anyway.

Blush lives in `apps/blush` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Blush", anchor links to the page's sections, a "Get the App" button,
and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Blush page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Blush" and links to
  Home, About, Features, Pricing, and Contact
- **AND** the navbar SHALL show a "Get the App" button and a dark-mode
  toggle button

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

The system SHALL render a full-width hero with a headline, a blurb,
and two store buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Blush The App"
- **AND** it SHALL show "available on Google Store" and "available on
  Apple Store" buttons

### Requirement: About split section

The system SHALL render a split section with the heading "Mobile
ready", a blurb, four app-screen images, and four feature icons with
labels.

#### Scenario: About split content

- **GIVEN** the page is rendered
- **WHEN** the about split is displayed
- **THEN** it SHALL contain the heading "Mobile ready"
- **AND** it SHALL show the labels Fast Setup, Secure, Smart Sync, and
  Lovable Design

### Requirement: FAQ section

The system SHALL render an FAQ section with the heading "An app for
Each & Everyone", three collapsible question panels, and a "Used
worldwide" map panel with four city pins.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain the heading "An app for Each & Everyone"
- **AND** it SHALL show three question buttons (How do I get started?,
  Is Blush available on mobile?, Can I cancel anytime?)

#### Scenario: Accordion behaviour

- **GIVEN** the FAQ section is rendered
- **WHEN** the user activates a question button
- **THEN** its answer SHALL become visible
- **AND** activating the same button again SHALL collapse the answer

#### Scenario: Worldwide map panel

- **GIVEN** the page is rendered
- **WHEN** the map panel is displayed
- **THEN** it SHALL contain the heading "Used worldwide"
- **AND** it SHALL show pins for New York, London, Dubai, and
  Singapore

### Requirement: Stats section

The system SHALL render a stats band with five metrics.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show 10 Years of Experience, +500 Happy Clients,
  17k Followers on FB, 132 Finished Projects, and 3 Coffees a day

### Requirement: Features section

The system SHALL render a features section with a heading, a blurb,
and six feature cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain the heading "All the best features"
- **AND** it SHALL show six cards titled No1 in Sales!, Online
  Marketing, Modern Design, Documented, Easy to use, and Google Font

### Requirement: Pricing section

The system SHALL render a pricing section with a heading, a blurb, and
three plans with prices, features, and purchase buttons.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain the heading "Purchase App"
- **AND** it SHALL show three plans priced Free, $29, and $59 per
  month
- **AND** each plan SHALL list its features (2 Email Addresses, 25 GB
  Space, 24h Live Support, Documentation inside, SEO Plan where
  applicable) and show a "Buy Now" button

### Requirement: Footer

The system SHALL render a footer with the brand, store buttons, social
links, a copyright line, and a Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the Google/Apple store buttons, social links
  (GitHub, X, LinkedIn), and a copyright line "© <year> Blush. All
  rights reserved."
- **AND** the footer SHALL carry `id="contact"` so the contact anchors
  resolve

### Requirement: Document metadata

The system SHALL declare the document title and description through the
`metadata` export in `src/app/layout.tsx` (the Next.js replacement for
the React app's `document.title` effect).

#### Scenario: Metadata title

- **GIVEN** the Blush app is rendered
- **WHEN** the layout metadata is read
- **THEN** the title SHALL be "Blush — App Landing Template"
- **AND** the description SHALL describe the template and name Next.js

### Requirement: Google Fonts

The layout SHALL load Poppins (headings) and Open Sans (body) from
Google Fonts via `<link>` tags in the head, with the weights used by
the reference (Poppins 400–700, Open Sans 400–700).

#### Scenario: Font stylesheets

- **GIVEN** the root layout is rendered
- **WHEN** the head is inspected
- **THEN** a Google Fonts stylesheet SHALL link Poppins weights
  400;500;600;700 and Open Sans weights 400;500;600;700
- **AND** both Google Fonts hosts SHALL be preconnected

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Blush app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Blush — App Landing Template"
  (via the `metadata` export in `src/app/layout.tsx`)

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** they SHALL match the reference order: home, about,
  Frequently asked questions, Stats, features, pricing

#### Scenario: In-page anchors resolve

- **GIVEN** the page is rendered
- **WHEN** every `href="#…"` anchor is inspected
- **THEN** each fragment SHALL resolve to an element that exists on the
  page

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/blush/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/blush/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Blush" and links to Home, About, Features, Pricing, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Blush The App"
- [x] About split section — it SHALL contain the heading "Mobile ready"
- [x] FAQ section — it SHALL contain the heading "An app for Each & Everyone" with three collapsible questions
- [x] Stats section — it SHALL show 10 Years of Experience, +500 Happy Clients, 17k Followers on FB, 132 Finished Projects, and 3 Coffees a day
- [x] Features section — it SHALL contain the heading "All the best features" with six cards
- [x] Pricing section — it SHALL show three plans priced Free, $29, and $59 per month
- [x] Footer — it SHALL show the store buttons, social links, and the copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- [x] Document metadata — the title SHALL be "Blush — App Landing Template"
- [x] Google Fonts — Poppins 400–700 and Open Sans 400–700 via `<link>` with both hosts preconnected
- [x] In-page anchors resolve — every `#`-fragment has a target element
