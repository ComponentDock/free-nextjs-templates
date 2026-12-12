# Template: Hatch (App Landing Page)

## Purpose

Hatch is a single-page app landing template in the free-nextjs-templates
monorepo. It is a Next.js App Router recreation of the ColorLib free "Apps"
website template design (see TEMPLATES.md), built under a different name with
the monorepo stack: Next.js 16 (App Router, `output: 'export'`) + React 19 +
Tailwind CSS 4 + TypeScript. The app ships as **Hatch** (`apps/hatch`) — an
original app-landing name; the source design's own name is never reused as
the app folder, package or brand.

The original design is a blue-to-cyan app-promo landing page: a photo-backed
dark hero ("The Best App in the Universe" + "Load More Item" pill button), a
three-card categories row ("Latest News from all categories" — Maintenance /
Residental Service / Commercial Service), an about split ("We Believe that
Interior beautifies the Total Architecture" + "see details"), a three-tile
services row ("Some Features that Made us Unique"), a full-bleed photo video
band ("Being unique is the preference" + round gradient play button), a
three-column icon features row (sharing the "Some Features that Made us
Unique" heading), three pill pricing plans (Standard £199 / Business £399 /
Ultimate £499), an FAQ accordion with a four-figure stats row (5962 / 2394 /
1439 / 933), a gradient download CTA ("Download This App Today!" + store
buttons), and a dark footer (Top Products / Newsletter / Instagram Feed +
copyright). Hatch follows the same structure and tokens and keeps the repo's
standard dark-mode toggle and accessible patterns. All imagery is recreated
with seeded placeholder images (no assets copied).

This app is ported section-for-section from the React pipeline's finished
app at `/root/free-react-templates/apps/hatch` (layout, copy, colors,
fonts, responsive behaviour), converting its React/Vite idioms to Next.js
App Router conventions: `document.title` in `useEffect` → `metadata` export
in `layout.tsx`; Vite `index.html` entry → `app/layout.tsx` +
`app/page.tsx`; plain anchor links (`#section`) stay `<a>` tags (static
export, no router navigation needed). The Navbar (dark-mode toggle), Faq
(accordion) and Footer (newsletter form) are `'use client'` components;
everything else is a server component.

### Naming

The source design is called "Apps"; this recreation ships as **Hatch** so
the app folder, package and brand never reuse the source name (AGENTS.md
rule 5). Provenance (the source name and its domain) appears only here, in
`TEMPLATES.md` and in the commit/PR text.

## Design reference (replication findings)

- **Original:** ColorLib "Apps" — app landing / software showcase site
  (source: https://colorlib.com/wp/template/apps/).
- **Live preview:** `https://preview.colorlib.com/theme/apps/` was the
  secondary reference; the React pipeline analyzed it first, so this port
  follows the React app as primary reference.
- **Structure (1:1, section order):** Navbar → Hero → Categories → About →
  Services → Video → Features → Pricing → Faq → Cta → Footer.
- **Design tokens (from the React app's stylesheet, which follows the
  original CSS):**
  - Brand primary gradient **#3ea7ff → #42d1ff** (blue → cyan) — buttons,
    accents, stat numerals. Scale keyed on
    `--color-primary-600: #3ea7ff` so the shared `ButtonLink` "primary"
    variant resolves.
  - Cyan accent `#42d1ff` (`--color-azure`).
  - Dark footer `#222222` (`--color-night`).
  - Light section backgrounds: **#f9f9ff** (`bg-paper`), **#f1f1f1**
    (`--color-fog`); muted text **#777777** (`text-muted`).
  - Buttons: pill (border-radius 25px / `rounded-full`), gradient
    background, white text.
  - Fonts: **"Poppins"** (300–800) via Google Fonts.
- **Confirmed copy (from the React app):** nav links Home / Service /
  Features / Pricing / FAQ with dark-mode toggle; hero h1 "The Best App in
  the Universe" + blurb + "Load More Item" button; "Latest News from all
  categories" with Maintenance / Residental Service / Commercial Service
  cards; about "We Believe that Interior beautifies the Total Architecture"
  - "see details"; "Some Features that Made us Unique" twice (services
    tiles and icon features, Expert Technicians / Professional Service / Great
    Support); video band "Being unique is the preference" (YouTube play
    link); pricing "Choose the Perfect Plan for you" with Standard £199 /
    Business £399 / Ultimate £499 (five shared features, "Purchase Plan");
    "Frequently Asked Questions" with three expandable questions + stats
    5962 Projects Completed / 2394 New Projects / 1439 Tickets Submitted /
    933 Cups of Coffee; "Download This App Today!" + App Store / Play Store
    buttons; footer Top Products / Newsletter / Instagram Feed + copyright +
    GitHub / X / LinkedIn social links + Component Dock credit.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/hatch-<n>/<w>/<h>`); icons → lucide-react; the video
  band → styled play button (no actual video); FAQ → accessible disclosure
  accordion; no assets copied.

Hatch lives in `apps/hatch` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar over the hero with the site
name "Hatch", anchor links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Hatch page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Hatch" and links to Home, Service, Features, Pricing, and FAQ
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the `.dark` class SHALL be removed from the document root on unmount

### Requirement: Hero section

The system SHALL render a full-width photo-backed hero with a headline, a
blurb, and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "The Best App in the Universe"
- **AND** it SHALL show a supporting blurb and a "Load More Item" button

### Requirement: Categories section

The system SHALL render a categories section with a heading and three
category cards, each with an icon, a title, and a blurb.

#### Scenario: Categories content

- **GIVEN** the page is rendered
- **WHEN** the categories section is displayed
- **THEN** it SHALL contain a heading "Latest News from all categories"
- **AND** it SHALL show cards titled "Maintenance", "Residental Service", and "Commercial Service"

### Requirement: About section

The system SHALL render an about section with the heading "We Believe that
Interior beautifies the Total Architecture", a blurb, an illustration, and
a details link.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain the heading "We Believe that Interior beautifies the Total Architecture"
- **AND** it SHALL show a blurb, an illustration image, and a "see details" link

### Requirement: Services section

The system SHALL render a services section with a heading and three service
tiles, each with an icon, a title, and a blurb.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Some Features that Made us Unique"
- **AND** it SHALL show tiles titled "Expert Technicians", "Professional Service", and "Great Support"

### Requirement: Video band

The system SHALL render a photo-backed video band with a heading "Being
unique is the preference" and a play button.

#### Scenario: Video band content

- **GIVEN** the page is rendered
- **WHEN** the video band is displayed
- **THEN** it SHALL contain the heading "Being unique is the preference"
- **AND** a play button with the accessible label "Play video" SHALL link to the reference video URL

### Requirement: Features section

The system SHALL render an icon features section with the heading "Some
Features that Made us Unique" and three feature tiles, each with an icon,
a title, and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Some Features that Made us Unique"
- **AND** it SHALL show tiles titled "Expert Technicians", "Professional Service", and "Great Support"

### Requirement: Pricing section

The system SHALL render a pricing section with three plans, each with a
name, an audience line, a price, a feature list, and a purchase button.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Choose the Perfect Plan for you"
- **AND** it SHALL show plans "Standard" (£199), "Business" (£399), and "Ultimate" (£499), each with a feature list and a "Purchase Plan" button

### Requirement: FAQ and stats section

The system SHALL render a FAQ section with a heading, three expandable
questions, and a stats row with four figures.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions" with the questions "Are your Templates responsive?", "Does it have all the plugin as mentioned?", and "Can i use the these theme for my client?"
- **AND** it SHALL show stats for 5962 Projects Completed, 2394 New Projects, 1439 Tickets Submitted, and 933 Cups of Coffee

#### Scenario: FAQ toggle

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question
- **THEN** the answer SHALL expand and the question SHALL be marked expanded
- **AND** activating it again SHALL collapse the answer

### Requirement: Call-to-action band

The system SHALL render a gradient download CTA with a heading, a blurb,
and two store buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Download This App Today!" and a blurb
- **AND** it SHALL show "App Store" and "Play Store" buttons

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form,
an Instagram feed, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a "Top Products" link column, a "Newsletter" form with a "Subscribe" button, and an "Instagram Feed" image grid
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a copyright line

#### Scenario: Newsletter behaviour

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user types an email and submits
- **THEN** the input SHALL be cleared on submit (no navigation, static export)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and page metadata carrying the document title.

#### Scenario: Full page render

- **GIVEN** the Hatch app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the metadata title SHALL be "Hatch — App Landing Template"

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
`apps/hatch/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/hatch/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Hatch" and links to Home, Service, Features, Pricing, and FAQ
- [x] Hero section — it SHALL contain a level-1 heading "The Best App in the Universe"
- [x] Categories section — it SHALL contain a heading "Latest News from all categories"
- [x] About section — it SHALL contain the heading "We Believe that Interior beautifies the Total Architecture"
- [x] Services section — it SHALL contain a heading "Some Features that Made us Unique"
- [x] Video band — a play button with the accessible label "Play video" SHALL link to the reference video URL
- [x] Features section — it SHALL contain a heading "Some Features that Made us Unique"
- [x] Pricing section — it SHALL contain a heading "Choose the Perfect Plan for you"
- [x] FAQ and stats section — it SHALL contain a heading "Frequently Asked Questions", three expandable questions, and the four stats
- [x] Call-to-action band — it SHALL contain a heading "Download This App Today!" and a blurb
- [x] Footer — the footer SHALL show link columns, a newsletter form, social links, and a copyright line
- [x] Page composition — the metadata title SHALL be "Hatch — App Landing Template"
