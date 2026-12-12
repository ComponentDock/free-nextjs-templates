# Template: Bundle (App Landing Page)

## Purpose

Bundle is a single-page app landing template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "BulkApp"
website template design (see TEMPLATES.md), built under a different name with
the monorepo stack: Next.js App Router (static export), React 19, Tailwind
CSS 4, TypeScript.

Naming (docs/conventions.md rule): the template ships as **Bundle** — a
single lowercase word that differs from the source design's name; the source
name is never the app folder, npm package or brand. Provenance stays in this
spec, `TEMPLATES.md` and the commit/PR text.

## Design reference (replication findings)

- **Original:** ColorLib "BulkApp" — app landing / software showcase site
  (source: https://colorlib.com/wp/template/bulkapp/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/bundle` — ported section-for-section
  (same layout, copy, colors, responsive behaviour), converting its idioms
  to App Router conventions (no router needed here: one static page,
  `metadata` export instead of `document.title`, `'use client'` only where
  component state or event handlers require it — Navbar dark-mode toggle,
  Footer newsletter submit handler).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/bulkapp/ and the TEMPLATES.md
  screenshot (`bulkapp-free-template.jpg`).
- **Section order (1:1):** Navbar (Home, Features, Pricing, Screens +
  dark-mode toggle) → Hero ("The Best App in the Universe" + blurb +
  Explore Now + phone mockup) → Features ("Unique Features" + 4 tiles,
  all titled "Maintenance") → About splits (2 × "We Believe that Interior
  beautifies the Total Architecture" + See Details; second embeds a video
  thumbnail with a play button) → Pricing ("Pricing Table" + Standard £199
  ×3 in a three-column row + Purchase Plan) → Screenshots ("Unique
  Screenshots" + 4 placeholders) → Testimonials ("Testimonials" + Mark
  Alviro Wiens, CEO at Google) → Download CTA ("Download This App Today!"
  - App Store / Google Play links) → Latest news ("Latest News" + 3
    article cards) → Footer (Top Products column + Newsletter form +
    Instagram feed + socials + copyright + Component Dock credit).
- **Design tokens (from the React recreation's stylesheet, which extracted
  them from the source `style.css`):**
  - Primary **purple gradient `#bc2bff` → `#7249fb`** (buttons, accents)
    with `#6247ea` supporting.
  - Light section backgrounds `#f9f9ff`; dark footer `#222222`; muted text
    `#777777`.
  - Fonts: **"Open Sans"** (headings) + **"Roboto"** (body), both Google
    Fonts via `<link>` in the root layout.
  - Purple gradient buttons with white text; class-based dark mode
    toggled on `<html>`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/bundle-<n>/<w>/<h>`); icons → lucide-react; no
  assets copied.

Bundle lives in `apps/bundle` and uses shared components from `packages/ui`
(Button, ButtonLink, Badge, Card, cn).

## Design tokens

| Token        | Value                                          | Evidence in the reference                         |
| ------------ | ---------------------------------------------- | ------------------------------------------------- |
| Brand purple | `#7249fb` (primary-500; `#9e74f5` primary-400) | reference stylesheet paints it on buttons/accents |

Gradient endpoints for hero + download CTA: `--color-brand-start: #bc2bff`,
`--color-brand-end: #7249fb`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Bundle",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Bundle page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Bundle" and links to Home, Features, Pricing, and Screens
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, a phone
mockup illustration, and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "The Best App in the Universe"
- **AND** it SHALL show a supporting blurb and an "Explore Now" button
- **AND** the hero SHALL show a seeded placeholder phone mockup

### Requirement: Features section

The system SHALL render a features section with a heading and four feature
tiles, each with an icon, a title, and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Unique Features" and a blurb
- **AND** it SHALL show at least four tiles each with a title and a blurb

### Requirement: About sections

The system SHALL render two about sections sharing the heading "We Believe
that Interior beautifies the Total Architecture", each with a blurb and a
"See Details" link. The second section SHALL embed a product tour video
thumbnail with a play button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** an about section is displayed
- **THEN** it SHALL contain the heading "We Believe that Interior beautifies the Total Architecture"
- **AND** it SHALL show a blurb and a "See Details" link

#### Scenario: Embedded video

- **GIVEN** the page is rendered
- **WHEN** the second about section is displayed
- **THEN** it SHALL show a video thumbnail image and a "Play the Bundle video" link

### Requirement: Pricing section

The system SHALL render a pricing section with a heading, a plan with a
name, an audience line, a price, a feature list, and a purchase button. The
original design renders the same "Standard" card three times in a
three-column row; the recreation keeps that 1:1.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Pricing Table"
- **AND** it SHALL show three "Standard" plan cards, each for "the individuals" at £199 with a five-item feature list and a "Purchase Plan" button

### Requirement: Screenshots section

The system SHALL render a screenshots section with a heading and a row of
screenshot placeholder images.

#### Scenario: Screenshots content

- **GIVEN** the page is rendered
- **WHEN** the screenshots section is displayed
- **THEN** it SHALL contain a heading "Unique Screenshots"
- **AND** it SHALL show at least three screenshot placeholder images

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading, a quote, and
a reviewer.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Testimonials"
- **AND** it SHALL show a quote from "Mark Alviro Wiens", CEO at Google

### Requirement: Download CTA

The system SHALL render a download call-to-action section with a heading, a
blurb, and two store links.

#### Scenario: Download content

- **GIVEN** the page is rendered
- **WHEN** the download section is displayed
- **THEN** it SHALL contain a heading "Download This App Today!"
- **AND** it SHALL show "Available on App Store" and "Available on Google Play" links

### Requirement: Latest news section

The system SHALL render a latest news section with a heading and three
article cards, each with a date, a title, and a blurb.

#### Scenario: News content

- **GIVEN** the page is rendered
- **WHEN** the news section is displayed
- **THEN** it SHALL contain a heading "Latest News"
- **AND** it SHALL show three article cards with dates, titles, and blurbs

### Requirement: Footer

The system SHALL render a footer with a link column, a newsletter form, an
Instagram feed, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a "Top Products" link column, a newsletter form, and an Instagram feed of six images
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a copyright line

#### Scenario: Newsletter submit without navigation

- **GIVEN** the newsletter form is rendered
- **WHEN** the submit button is pressed
- **THEN** the page SHALL NOT navigate away or reload

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Bundle page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Bundle — App Landing Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (docs/conventions.md rule). The credit is chrome, not source content:
it SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/bundle/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/bundle/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Bundle" and links to Home, Features, Pricing, and Screens
- [x] Hero section — it SHALL contain a level-1 heading "The Best App in the Universe"
- [x] Features section — it SHALL contain a heading "Unique Features" and a blurb
- [x] About sections — it SHALL contain the heading "We Believe that Interior beautifies the Total Architecture"
- [x] Pricing section — it SHALL contain a heading "Pricing Table" with three "Standard" cards
- [x] Screenshots section — it SHALL contain a heading "Unique Screenshots"
- [x] Testimonials section — it SHALL contain a heading "Testimonials"
- [x] Download CTA — it SHALL contain a heading "Download This App Today!"
- [x] Latest news section — it SHALL contain a heading "Latest News"
- [x] Footer — it SHALL show a link column, a newsletter form, an Instagram feed, and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
