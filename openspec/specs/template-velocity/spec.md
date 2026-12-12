# Template: Velocity (App & SaaS Landing Page)

## Purpose

Velocity is a multi-section app/SaaS landing page template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Applab" design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js 16 (App Router, `output: 'export'`) +
React 19 + Tailwind CSS 4 + TypeScript. The app ships as **Velocity**
(`apps/velocity`) — an original app-landing name; the source design's own
name is never reused as the app folder, package or brand.

The original design is an orange app-promo landing page: hero with a
"Promote your app" headline, feature blocks, a three-step "how it works", a
features strip, testimonials, a three-tier pricing table, a productivity
CTA, and a multi-column footer. Velocity follows the same structure and
keeps the repo's standard dark-mode toggle and accessible patterns. All
imagery is recreated with seeded placeholder images (no assets copied).

This app is ported section-for-section from the React pipeline's finished
app at `/root/free-react-templates/apps/velocity` (layout, copy, colors,
fonts and responsive behaviour), converting its React/Vite idioms to Next.js
App Router conventions: `document.title` in `useEffect` → `metadata` export
in `layout.tsx`; Vite `index.html` entry → `app/layout.tsx` +
`app/page.tsx`; plain anchor links (`#section`) stay `<a>` tags (static
export, no router navigation needed). The Navbar (dark-mode toggle) is the
only `'use client'` component; everything else is a server component.

### Naming

The source design is called "Applab"; this recreation ships as **Velocity**
so the app folder, package and brand never reuse the source name
(AGENTS.md rule 5). Provenance (the source name and its domain) appears
only here, in `TEMPLATES.md` and in the commit/PR text.

## Design reference (replication findings)

- **Original:** ColorLib "Applab" — free app/SaaS landing page template
  (source: https://colorlib.com/wp/template/applab/).
- **Live preview:** `https://preview.colorlib.com/theme/applab/` was the
  secondary reference; the React pipeline analyzed it first, so this port
  follows the React app as primary reference.
- **Structure (1:1, section order):** Navbar → Hero → FeatureBlocks →
  HowItWorks → Features → Testimonials → Pricing → Cta → Footer.
- **Design tokens (from the React app's stylesheet, which follows the
  original CSS):**
  - Brand orange: **#ff5e13** (primary buttons/accents) — full orange scale
    `--color-primary-50` … `--color-primary-900` keyed on
    `--color-primary-600: #ff5e13` so the shared `ButtonLink` "primary"
    variant resolves.
  - Green accent: **#37ef8d** (`--color-accent`, star ratings).
  - Blue accent: **#0181f5** (`--color-sky`).
  - Text: **#415094** (`text-navy`), muted **#999999** (`text-muted`).
  - Light section backgrounds: **#f9f9ff** (`bg-paper`), **#f0e9ff**
    (`bg-lavender`).
  - Fonts: **"Poppins"** (display, 300–800) + **"Roboto"** (body,
    400/500/700) via Google Fonts.
- **Confirmed copy (from the React app):** nav links Home / Features /
  Pricing / Blog / Contact + "Download"; hero h1 "Promote your app with
  Velocity" over the eyebrow "App & SaaS Landing Page"; feature blocks
  "Manage team in One Place" / "All-powerful Pointing has no control" /
  "Establish a solid online presence"; how-it-works "Get started in three
  simple steps" (01 Sign Up for free / 02 Make your profile / 03 Enjoy the
  app); features strip "Features that give you real feel" / "Easy setup and
  management"; testimonials "Review from our regular users" (Robert Smile,
  Sarah Mitchell, James Carter, Emma Wilson); pricing "Unlock full Power"
  (Basic / Team / Business at $06/mo, "Get Now"); CTA "Get start from now
  and increase productivity"; footer about blurb, Services / Useful Links /
  Downloads columns, social links (GitHub, X, LinkedIn inline SVGs),
  Component Dock credit.

Velocity lives in `apps/velocity` and uses shared components from
`packages/ui` (Button, ButtonLink, Card, Badge, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar with the site name "Velocity",
links to the main sections, a "Download" button, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Velocity page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Velocity" linking to `#home`
  and links to Home, Features, Pricing, Blog, and Contact
- **AND** the navbar SHALL show a "Download" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the `.dark` class SHALL be removed from the document root on unmount

### Requirement: Hero section

The system SHALL render a hero section with the headline "Promote your app
with Velocity", supporting copy, and CTA buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL contain a level-1 heading matching "Promote your app with Velocity"
- **AND** it SHALL show a supporting paragraph, "Get Start Now" and
  "Download Now" links targeting `#download`, and a seeded placeholder image

### Requirement: Feature blocks section

The system SHALL render feature blocks with at least two of: "Manage team
in One Place", "All-powerful Pointing has no control", "Establish a solid
online presence".

#### Scenario: Feature blocks

- **GIVEN** the page is rendered
- **WHEN** the feature blocks section is displayed
- **THEN** it SHALL show at least two feature blocks with headings, copy, and seeded images

### Requirement: How-it-works section

The system SHALL render a three-step section: Sign Up for free, Make your
profile, and Enjoy the app.

#### Scenario: Steps

- **GIVEN** the page is rendered
- **WHEN** the how-it-works section is displayed
- **THEN** it SHALL show the three steps in order, each with its number (01/02/03)

### Requirement: Features strip

The system SHALL render a features strip with "Features that give you real
feel" and "Easy setup and management".

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features strip is displayed
- **THEN** it SHALL show the two feature headings with supporting copy and images
- **AND** it SHALL show a "Download Now" link targeting `#download` per row

### Requirement: Testimonials section

The system SHALL render a "Review from our regular users" section with at
least two testimonial cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Review from our regular users"
- **AND** it SHALL show at least two testimonial cards with quotes, names,
  roles, and a 5-star rating label

### Requirement: Pricing section

The system SHALL render a pricing section titled "Unlock full Power" with
three plans: Basic, Team, and Business.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Unlock full Power"
- **AND** it SHALL show the Basic, Team, and Business plans with prices and "Get Now" links targeting `#download`

### Requirement: CTA section

The system SHALL render a CTA section with the heading "Get start from now
and increase productivity" and download buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL show the heading "Get start from now and increase productivity"
- **AND** it SHALL show Apple Store and Play Store download links

### Requirement: Footer

The system SHALL render a footer with an about blurb, link columns
(Services, Useful Links, Downloads), and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Velocity" and an about blurb
- **AND** it SHALL show the Services / Useful Links / Downloads columns,
  the social links (GitHub, X, LinkedIn), and a copyright line

### Requirement: Page composition

The system SHALL compose all sections in `app/page.tsx` with a main
landmark, and the document title SHALL come from the `metadata` export in
`app/layout.tsx`.

#### Scenario: Full page render

- **GIVEN** the Velocity app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the metadata title SHALL be "Velocity — App & SaaS Landing Page Template"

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
under `apps/velocity/` may contain the source site's name, a URL pointing
at it, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/velocity/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Velocity" and links to the main sections
- [x] Hero section — it SHALL contain a heading matching "Promote your app with Velocity"
- [x] Feature blocks section — it SHALL show at least two feature blocks with headings and copy
- [x] How-it-works section — it SHALL show the three steps in order
- [x] Features strip — it SHALL show the feature headings with supporting copy
- [x] Testimonials section — it SHALL show the heading "Review from our regular users"
- [x] Pricing section — it SHALL show the heading "Unlock full Power"
- [x] CTA section — it SHALL show the heading "Get start from now and increase productivity"
- [x] Footer — it SHALL show the site name "Velocity" and an about blurb
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, the sections in the main landmark, and the Footer in the contentinfo landmark, with metadata title "Velocity — App & SaaS Landing Page Template"
