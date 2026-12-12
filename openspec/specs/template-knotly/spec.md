# Template: Knotly (App Landing Page)

## Purpose

Knotly is a single-page app landing template in the free-nextjs-templates
monorepo. It is a Next.js App Router recreation of the ColorLib free "Appli"
website template design (see TEMPLATES.md), built under a different name with
the monorepo stack: Next.js 16 (App Router, `output: 'export'`) + React 19 +
Tailwind CSS 4 + TypeScript. The app ships as **Knotly** (`apps/knotly`) — an
original app-landing name; the source design's own name is never reused as
the app folder, package or brand.

The original design is a purple/indigo app-promo landing page: a full-bleed
purple→blue gradient hero ("Stay connected together in your own business
network"), an overlapping app-dashboard screenshot, a logo strip, six service
cards, two alternating about sections, a play-video band, customer
testimonials, a "Browse Job" CTA, and a dark multi-column footer. Knotly
follows the same structure and tokens and keeps the repo's standard
dark-mode toggle and accessible patterns. All imagery is recreated with
seeded placeholder images (no assets copied).

This app is ported section-for-section from the React pipeline's finished
app at `/root/free-react-templates/apps/knotly` (layout, copy, colors,
fonts, responsive behaviour), converting its React/Vite idioms to Next.js
App Router conventions: `document.title` in `useEffect` → `metadata` export
in `layout.tsx`; Vite `index.html` entry → `app/layout.tsx` +
`app/page.tsx`; plain anchor links (`#section`) stay `<a>` tags (static
export, no router navigation needed). The Navbar (dark-mode toggle) is the
only `'use client'` component; everything else is a server component.

### Naming

The source design is called "Appli"; this recreation ships as **Knotly**
so the app folder, package and brand never reuse the source name (AGENTS.md
rule 5). Provenance (the source name and its domain) appears only here, in
`TEMPLATES.md` and in the commit/PR text.

## Design reference (replication findings)

- **Original:** ColorLib "Appli" — free app landing template
  (source: https://colorlib.com/wp/template/appli/).
- **Live preview:** `https://preview.colorlib.com/theme/appli/` was the
  secondary reference; the React pipeline analyzed it first, so this port
  follows the React app as primary reference.
- **Structure (1:1, section order):** Navbar → Hero → ProjectScreen →
  Brands → Services → AboutOne → AboutTwo → Video → Testimonials → Cta →
  Footer.
- **Design tokens (from the React app's stylesheet, which follows the
  original CSS):**
  - Brand primary: **#404DFF** (indigo) — full scale
    `--color-primary-50` … `--color-primary-900` keyed on
    `--color-primary-600: #404dff` so the shared `ButtonLink` "primary"
    variant resolves.
  - Hero/gradient band: **#c054ff → #5274ff** (purple → blue) as
    `--color-grape` / `--color-cobalt`.
  - CTA button **#f067ff** (`--color-blush`), icon badge **#cc51ff**
    (`--color-orchid`).
  - Text: headings **#1d2547** (`text-navy`), muted **#717b9b**
    (`text-muted`), light muted **#a5a7c5** (`text-muted-light`).
  - Light section backgrounds: **#f9f9ff** (`bg-paper`), **#f0e9ff**
    (`bg-lavender`).
  - Fonts: **"Raleway"** (display, 400–900) + **"Muli"** (body, 300–800)
    via Google Fonts.
- **Confirmed copy (from the React app):** nav links Home / Features /
  About / FAQ / Blog / Contact + ghost "Log in"; hero h1 "Stay connected
  together in your own business network" with "Get Started Now"; dashboard
  preview image; brand strip Nexora / Vantum / Brightly / Orbitix / Lumina /
  Keystone; services "Finally focus on my marketing strategy and delegate"
  with six cards (Design & creatives, Telecommunication, Restaurant,
  Programing, Architecture, Photography); about sections "You have the power
  to personalize your website coding." and "Personalized experiences are
  proven to increase conversions" each with "See how it work"; video band
  play button (YouTube link); testimonials "Amazing customer review"
  (Robert Brown — Creative designer, Sarah Mitchell — Product lead); CTA
  "Start finding your dream job" + "Browse Job"; footer blurb, X / Facebook /
  Pinterest circles, Our solutions / Company / Support columns, copyright,
  Component Dock credit.

Knotly lives in `apps/knotly` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar over the hero with the site name
"Knotly", links to the main sections (Home, Features, About, FAQ, Blog,
Contact), a "Log in" button, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Knotly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Knotly" and links to the main sections
- **AND** the navbar SHALL show a "Log in" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the `.dark` class SHALL be removed from the document root on unmount

### Requirement: Hero

The system SHALL render a full-width purple-to-blue gradient hero with a
headline, supporting copy, and a "Get Started Now" call-to-action button,
followed by an overlapping app-dashboard placeholder image.

#### Scenario: Hero content

- **GIVEN** the Knotly page is rendered
- **WHEN** the user views the top of the page
- **THEN** the hero SHALL show the headline "Stay connected together in your own business network"
- **AND** the hero SHALL show supporting copy about personalized experiences
- **AND** the hero SHALL show a "Get Started Now" link styled as a rounded primary button
- **AND** the dashboard screenshot image SHALL render below the hero

### Requirement: Brand strip

The system SHALL render a bordered strip of client wordmarks below the hero.

#### Scenario: Brand strip content

- **GIVEN** the Knotly page is rendered
- **WHEN** the user scrolls past the hero
- **THEN** a strip of six client wordmarks SHALL be visible with a top border

### Requirement: Services

The system SHALL render a "Finally focus on my marketing strategy and
delegate" section with a 3×2 grid of six service cards, each with an icon,
title, and description.

#### Scenario: Services grid

- **GIVEN** the Knotly page is rendered
- **WHEN** the user scrolls to the services section
- **THEN** the section SHALL show the heading and its supporting paragraph
- **AND** the section SHALL show six cards, each with an icon, a title, and a description

### Requirement: About sections

The system SHALL render two alternating about sections, each with an icon
badge, a heading, copy, a "See how it work" link, and an image.

#### Scenario: First about section

- **GIVEN** the Knotly page is rendered
- **WHEN** the user scrolls to the first about section
- **THEN** the section SHALL show the heading "You have the power to personalize your website coding."
- **AND** the section SHALL show the "See how it work" link and an image

#### Scenario: Second about section

- **GIVEN** the Knotly page is rendered
- **WHEN** the user scrolls to the second about section
- **THEN** the section SHALL show the heading "Personalized experiences are proven to increase conversions"
- **AND** the layout SHALL alternate (image on the left, copy on the right)

### Requirement: Video band

The system SHALL render a play-video band with a centered round gradient play
button.

#### Scenario: Video play button

- **GIVEN** the Knotly page is rendered
- **WHEN** the user scrolls to the video band
- **THEN** a play button with the accessible label "Play video" SHALL be visible

### Requirement: Testimonials

The system SHALL render an "Amazing customer review" section with at least
two customer quotes, each with a founder name and role.

#### Scenario: Testimonial cards

- **GIVEN** the Knotly page is rendered
- **WHEN** the user scrolls to the testimonials section
- **THEN** the section SHALL show the heading and its supporting paragraph
- **AND** the section SHALL show two quotes, each with a name and a role

### Requirement: CTA band

The system SHALL render a rounded gradient CTA band with the heading "Start
finding your dream job", supporting copy, and a "Browse Job" button.

#### Scenario: CTA content

- **GIVEN** the Knotly page is rendered
- **WHEN** the user scrolls to the CTA band
- **THEN** the band SHALL show the heading, copy, and a "Browse Job" button

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, social links (X,
Facebook, Pinterest), three link columns ("Our solutions", "Company",
"Support"), and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the Knotly page is rendered
- **WHEN** the user scrolls to the bottom
- **THEN** the footer SHALL show the brand blurb and three social links
- **AND** the footer SHALL show the "Our solutions", "Company", and "Support" link columns
- **AND** the footer SHALL show the copyright line

### Requirement: Page composition

The system SHALL compose all sections in the documented order with the
document title "Knotly — App Landing Page Template".

#### Scenario: Full page composition

- **GIVEN** the Knotly page is rendered
- **WHEN** the page loads
- **THEN** the page metadata title SHALL be "Knotly — App Landing Page Template"
- **AND** the page SHALL contain a banner, a main landmark with every section, and a contentinfo landmark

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
`apps/knotly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/knotly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Knotly" and links to the main sections
- [x] Hero — the hero SHALL show the headline "Stay connected together in your own business network"
- [x] Brand strip — a strip of six client wordmarks SHALL be visible with a top border
- [x] Services — the section SHALL show the heading and its supporting paragraph
- [x] About sections — the section SHALL show the heading "You have the power to personalize your website coding."
- [x] Video band — a play button with the accessible label "Play video" SHALL be visible
- [x] Testimonials — the section SHALL show the heading and its supporting paragraph
- [x] CTA band — the band SHALL show the heading, copy, and a "Browse Job" button
- [x] Footer — the footer SHALL show the brand blurb and three social links
- [x] Page composition — the metadata title SHALL be "Knotly — App Landing Page Template"
