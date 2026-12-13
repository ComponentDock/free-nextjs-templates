# Template: Verve (App Landing Page)

## Purpose

Verve is a single-page services/portfolio landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Racks" website template design (see TEMPLATES.md), built under a
**different name** (Verve) with the monorepo stack: Next.js App Router
(static export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Racks" — free Bootstrap 4 services template
  (source: https://colorlib.com/wp/template/racks/).
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/verve`, ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour). The React
  implementation itself analyzed the live preview
  (`https://preview.colorlib.com/theme/racks/`, HTTP 200 — full rendered
  DOM + `css/style.css` extracted); the TEMPLATES.md screenshot
  (`racks-free-template.jpg`) is the visual reference.
- **Section order (1:1):** Navbar (Home, Services, Portfolio, Blog,
  Contact) → Hero (`#home`, "I love to" + blurb + Watch Video) →
  Services (`#services`, "Our Services — Verve provides a fully featured
  text services platform!" + Unlimited Features, Multiple Functions,
  Advanced Visualizations, Community & Supports) → CTA (`#cta`, "Turn
  every channel into a revenue channel and drive business growth" +
  View more details) → Works (`#works`, "Recent Works" + Illustration,
  Application, Web Design) → Testimonials (`#testimonials`, "Customer
  Says — Our satisfied customer says" + Dennis Green as Marketing
  Manager / Interface Designer / UI Designer) → Counter
  (`#achievements`, "Our achievements" + 3 stats) → Blog (`#blog`,
  "Recent Blog" + 3 posts) → Footer (`#contact`, Company blurb, Quick
  Links, Contact Information, Newsletter).
- **Design tokens (from the reference stylesheet):** primary **cyan
  `#78d5ef`** (ramp `#eaf8fd → #124f66`, button text dark `#212529`);
  pink **`#ee76ad`** accent (achievements band background); hero overlay
  blue **`#448ef6`** (opacity ~0.9); service icon tinted pairs
  `#eaf8fd`/`#78d5ef`, `#ebfdf4`/`#79efb4`, `#fce7f1`/`#ee76ad`,
  `#fdf2ea`/`#efac78`; dark text `--color-ink: #404044`;
  **Work Sans** 400–700 (display + body) via Google Fonts `<link>` in
  `layout.tsx` head.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/verve-<n>/<w>/<h>`); icons → lucide-react; social
  icons → inline SVG brand paths; video button → styled play button;
  counter animation → static values; no assets copied.
- **Next.js conversions:** the React `document.title` effect is replaced
  by the `metadata` export in `src/app/layout.tsx`; the Navbar (dark-mode
  toggle) and the Footer (newsletter form) are `'use client'`
  components; every other section is a server component; anchor links
  stay plain `<a>` (in-page fragments work identically under static
  export); `<img>` is used instead of `next/image` because static export
  serves plain files and the images are remote seeded placeholders (no
  image optimizer).
- **Anchors:** every `#`-anchor in the React reference resolves on the
  composed page (`#home`, `#services`, `#works`, `#blog`, `#contact`
  are all carried by sections/the footer) — no anchor delta this time;
  the page test's sweep asserts it anyway.

Verve lives in `apps/verve` and uses shared components from
`packages/ui` (ButtonLink, Card, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Verve",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Verve page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Verve" and links to Home,
  Services, Portfolio, Blog, and Contact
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

The system SHALL render a full-width hero with a headline, a blurb, and
a "Watch Video" button over a blue-tinted photo background.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "I love to"
- **AND** it SHALL show a supporting blurb and a "Watch Video" button
- **AND** the button SHALL point at the services section

### Requirement: Services section

The system SHALL render a services section with a heading and four
service cards, each with an icon, a title, and a blurb.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Verve provides a fully featured
  text services platform!"
- **AND** it SHALL show cards titled "Unlimited Features", "Multiple
  Functions", "Advanced Visualizations", and "Community & Supports"

### Requirement: Call-to-action band

The system SHALL render a cyan call-to-action band with a heading and a
"View more details" link.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain the heading "Turn every channel into a
  revenue channel and drive business growth"
- **AND** it SHALL show a "View more details" link pointing at the
  works section

### Requirement: Works section

The system SHALL render a works section with a heading and at least
three project cards.

#### Scenario: Works content

- **GIVEN** the page is rendered
- **WHEN** the works section is displayed
- **THEN** it SHALL contain a heading "Recent Works"
- **AND** it SHALL show at least three project cards titled
  "Illustration", "Application", and "Web Design"
- **AND** each card SHALL carry a preview image

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading, quotes,
and reviewers.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Our satisfied customer says"
- **AND** it SHALL show three quotes from "Dennis Green" with the roles
  Marketing Manager, Interface Designer, and UI Designer

### Requirement: Achievements counter

The system SHALL render an achievements band with a heading and three
stats.

#### Scenario: Counter content

- **GIVEN** the page is rendered
- **WHEN** the achievements band is displayed
- **THEN** it SHALL contain a heading "Our achievements"
- **AND** it SHALL show stats about customers satisfied, preset
  options, and response time

### Requirement: Blog section

The system SHALL render a blog section with a heading and three posts.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Recent Blog"
- **AND** it SHALL show three blog posts with titles and excerpts
- **AND** each post SHALL carry a cover image

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Quick Links, Contact Information, and
  Newsletter columns and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

#### Scenario: Newsletter subscribe

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user enters an email address and presses Subscribe
- **THEN** the form SHALL submit without reloading and the input SHALL
  be cleared

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Verve app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Verve — App Landing Template"
  (via the `metadata` export in `src/app/layout.tsx`)

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** they SHALL match the reference order: home, services, cta,
  works, testimonials, achievements, blog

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
under `apps/verve/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/verve/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Verve" and links to Home, Services, Portfolio, Blog, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "I love to"
- [x] Services section — it SHALL contain a heading "Verve provides a fully featured text services platform!"
- [x] Call-to-action band — it SHALL contain the heading "Turn every channel into a revenue channel and drive business growth"
- [x] Works section — it SHALL contain a heading "Recent Works"
- [x] Testimonials section — it SHALL contain a heading "Our satisfied customer says"
- [x] Achievements counter — it SHALL contain a heading "Our achievements"
- [x] Blog section — it SHALL contain a heading "Recent Blog"
- [x] Footer — it SHALL show Quick Links, Contact Information, and Newsletter columns and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
