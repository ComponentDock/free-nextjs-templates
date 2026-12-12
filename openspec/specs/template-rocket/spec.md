# Template: Rocket (App Landing Page)

## Purpose

Rocket is a single-page app landing template in the free-nextjs-templates
monorepo. It is a Next.js App Router recreation of the ColorLib free "Appru"
website template design (see TEMPLATES.md), built under a different name with
the monorepo stack: Next.js 16 (App Router, `output: 'export'`) + React 19 +
Tailwind CSS 4 + TypeScript. The app ships as **Rocket** (`apps/rocket`) — an
original app-landing name; the source design's own name is never reused as
the app folder, package or brand.

The original design is a cyan-to-blue app-promo landing page: a photo-backed
dark hero ("App That Suits You Better" + store buttons + phone mockup), a
shadowed stats band (five key figures), three "Unique Features" tiles, two
alternating about sections with a square gradient "Get Details" button, a
full-bleed photo video band with a round gradient play button, a single
testimonial (Fanny Spencer + 5 stars), a "Featured Screens" image row, three
square pricing plans (Standard £199 / Business £399 / Ultimate £499), and a
dark multi-column footer with a newsletter form. Rocket follows the same
structure and tokens and keeps the repo's standard dark-mode toggle and
accessible patterns. All imagery is recreated with seeded placeholder images
(no assets copied).

This app is ported section-for-section from the React pipeline's finished
app at `/root/free-react-templates/apps/rocket` (layout, copy, colors,
fonts, responsive behaviour), converting its React/Vite idioms to Next.js
App Router conventions: `document.title` in `useEffect` → `metadata` export
in `layout.tsx`; Vite `index.html` entry → `app/layout.tsx` +
`app/page.tsx`; plain anchor links (`#section`) stay `<a>` tags (static
export, no router navigation needed). The Navbar (dark-mode toggle) and the
Footer (newsletter form) are `'use client'` components; everything else is
a server component.

### Naming

The source design is called "Appru"; this recreation ships as **Rocket**
so the app folder, package and brand never reuse the source name (AGENTS.md
rule 5). Provenance (the source name and its domain) appears only here, in
`TEMPLATES.md` and in the commit/PR text.

## Design reference (replication findings)

- **Original:** ColorLib "Appru" — app landing / mobile app marketing site
  (source: https://colorlib.com/wp/template/appru/).
- **Live preview:** `https://preview.colorlib.com/theme/appru/` was the
  secondary reference; the React pipeline analyzed it first, so this port
  follows the React app as primary reference.
- **Structure (1:1, section order):** Navbar → Hero → Stats → Features →
  AboutOne → AboutTwo → Video → Testimonials → Screenshots → Pricing →
  Footer.
- **Design tokens (from the React app's stylesheet, which follows the
  original CSS):**
  - Brand primary gradient **#46dbf9 → #204be3** (cyan → blue) — buttons,
    accents, stat numbers. Scale keyed on
    `--color-primary-600: #204be3` so the shared `ButtonLink` "primary"
    variant resolves.
  - Cyan accent `#46dbf9` (`--color-azure`).
  - Dark footer `#04091e` (`--color-night`), headings `#222222`
    (`--color-ink`).
  - Light section backgrounds: **#f9f9ff** (`bg-paper`), **#f8fcff**
    (`bg-mist`); muted text **#777777** (`text-muted`).
  - Buttons: square (border-radius 0), gradient background, white
    uppercase text.
  - Fonts: **"Poppins"** (display, 300–800) + **"Roboto"** (body,
    400/500/700) via Google Fonts.
- **Confirmed copy (from the React app):** nav links Home / About /
  Pricing / Features / Blog / Contact with dark-mode toggle; hero h1 "App
  That Suits You Better" + blurb + "Available on App Store" / "Available on
  Play Store" buttons + phone mockup; stats 100K+ Total Downloads, 10K+
  Positive Reviews, 50K+ Daily Visitors, 0.02% Uninstallation Rate, 15K+
  Pro User; "Unique Features" with Expert Technicians / Professional
  Service / Great Support; two about sections sharing the heading "We
  Believe that Interior beautifies the Total Architecture" with "Get
  Details" and store buttons; video band play button (YouTube link);
  testimonial Fanny Spencer + 5 stars + quote + four customer avatars;
  "Featured Screens" with four screenshots; "Suitable Pricing Plans" with
  Standard £199 / Business £399 / Ultimate £499 (five shared features,
  "Purchase Plan"); footer Top Products / Quick Links / Features /
  Resources columns + Newsletter email form + copyright + GitHub / X /
  LinkedIn social links + Component Dock credit.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/rocket-<n>/<w>/<h>`); icons → lucide-react; the
  phone mockup → stylized image; store badges → styled links with lucide
  icons; no assets copied.

Rocket lives in `apps/rocket` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar over the hero with the site
name "Rocket", anchor links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Rocket page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Rocket" and links to Home, About, Pricing, Features, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the `.dark` class SHALL be removed from the document root on unmount

### Requirement: Hero section

The system SHALL render a full-width photo-backed hero with a headline, a
blurb, a phone mockup illustration, and two store buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "App That Suits You Better"
- **AND** it SHALL show a supporting blurb and a phone mockup illustration
- **AND** it SHALL show "App Store" and "Play Store" buttons

### Requirement: Stats band

The system SHALL render a stats band with five key figures.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the figures 100K+ Total Downloads, 10K+ Positive Reviews, 50K+ Daily Visitors, 0.02% Uninstallation Rate, and 15K+ Pro User

### Requirement: Features section

The system SHALL render a features section with a heading and three feature
tiles, each with an icon, a title, and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Unique Features" and a blurb
- **AND** it SHALL show tiles titled "Expert Technicians", "Professional Service", and "Great Support"

### Requirement: About sections

The system SHALL render two about sections (text/image and image/text)
sharing the heading "We Believe that Interior beautifies the Total
Architecture", each with a blurb and a call to action.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** an about section is displayed
- **THEN** it SHALL contain the heading "We Believe that Interior beautifies the Total Architecture"
- **AND** the first section SHALL show a blurb and a "Get Details" button
- **AND** the second section SHALL show a blurb and the store buttons

### Requirement: Video band

The system SHALL render a photo-backed video band with a centered round
gradient play button.

#### Scenario: Video play button

- **GIVEN** the page is rendered
- **WHEN** the video band is displayed
- **THEN** a play button with the accessible label "Play video" SHALL link to the reference video URL

### Requirement: Testimonials section

The system SHALL render a testimonials section with a customer quote.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show a quote and the reviewer name "Fanny Spencer"
- **AND** it SHALL show a 5-star rating (announced to assistive tech) and four customer avatar images

### Requirement: Screenshots section

The system SHALL render a screenshots section with a heading and a row of
screenshot placeholder images.

#### Scenario: Screenshots content

- **GIVEN** the page is rendered
- **WHEN** the screenshots section is displayed
- **THEN** it SHALL contain a heading "Featured Screens"
- **AND** it SHALL show four screenshot placeholder images

### Requirement: Pricing section

The system SHALL render a pricing section with three plans, each with a
name, an audience line, a price, a feature list, and a purchase button.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Suitable Pricing Plans"
- **AND** it SHALL show plans "Standard" (£199), "Business" (£399), and "Ultimate" (£499), each with a feature list and a "Purchase Plan" button

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns "Top Products" and "Quick Links" with their links
- **AND** it SHALL show a newsletter email form with a subscribe button
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a copyright line

#### Scenario: Newsletter behaviour

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user types an email and submits
- **THEN** the input SHALL be cleared on submit (no navigation, static export)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and page metadata carrying the document title.

#### Scenario: Full page render

- **GIVEN** the Rocket app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the metadata title SHALL be "Rocket — App Landing Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/rocket/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/rocket/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Rocket" and links to Home, About, Pricing, Features, Blog, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "App That Suits You Better"
- [x] Stats band — it SHALL show the figures 100K+ Total Downloads, 10K+ Positive Reviews, 50K+ Daily Visitors, 0.02% Uninstallation Rate, and 15K+ Pro User
- [x] Features section — it SHALL contain a heading "Unique Features" and a blurb
- [x] About sections — it SHALL contain the heading "We Believe that Interior beautifies the Total Architecture"
- [x] Video band — a play button with the accessible label "Play video" SHALL link to the reference video URL
- [x] Testimonials section — it SHALL show a quote and the reviewer name "Fanny Spencer"
- [x] Screenshots section — it SHALL contain a heading "Featured Screens"
- [x] Pricing section — it SHALL contain a heading "Suitable Pricing Plans"
- [x] Footer — the footer SHALL show link columns, a newsletter form, social links, and a copyright line
- [x] Page composition — the metadata title SHALL be "Rocket — App Landing Template"
