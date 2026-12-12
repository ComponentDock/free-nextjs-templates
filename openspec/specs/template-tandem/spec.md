# Template: Tandem (App Landing Page)

## Purpose

Tandem is a single-page app landing template in the free-nextjs-templates
monorepo. It is an original Next.js recreation of the ColorLib free "Appy"
website template design (see TEMPLATES.md), built under a different name
with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

Naming (docs/conventions.md rule): the template ships as **Tandem** — a
single lowercase word that differs from the source design's name; the source
name is never the app folder, npm package or brand. Provenance stays in this
spec, `TEMPLATES.md` and the commit/PR text.

## Design reference (replication findings)

- **Original:** ColorLib "Appy" — modern mobile app landing page for iOS &
  Android (source: https://colorlib.com/wp/template/appy/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/tandem` — ported section-for-section
  (same layout, copy, colors, responsive behaviour), converting react-router
  idioms to App Router conventions (no router needed here: one static page,
  `metadata` export instead of `document.title`, `'use client'` only where
  component state requires it).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/appy/ and the TEMPLATES.md screenshot
  (`appy-free-template.jpg`).
- **Section title pattern:** every section pairs a small uppercase kicker
  with a large heading. The recreation renders the large title as the
  section `h2` heading and the kicker as a small styled label, keeping one
  `h2` per section.
- **Section order (1:1):** Navbar (Home, About, Features, Pricing, FAQ,
  Contact + Sign Up + dark-mode toggle) → Hero ("Start your amazing stuff
  through tandem." + Download App) → About ("About Tandem" + Our Progress) →
  Split ("Great Application Ever" + Learn More) → Video Features ("Great
  Application Ever" + Learn More) → Features ("Powerful Features As Always"
  - 6 tiles: Fast & Powerful, Easily Editable, Cloud Storage, Easy
    Notifications, Fully Responsive, Editable Layout) → Testimonials ("Our
    Clients Love Us" + Ashekur Rahman, Art Director) → Screenshots
    ("Screenshot 01" + Learn More) → Our Features ("Our Approach to Design
    is Pretty Simple and Clear" + Easy Notifications, Fully Responsive,
    Editable Layout) → Download ("Download The App" + App Store / Play Store
    buttons) → Pricing ("Our Awesome Pricing Plan" + Free $0 / Medium $49 /
    Business $99 - Purchase) → FAQ ("Frequently Asked Questions" + 3 Q&A) →
    Footer (About, Solutions, Company link columns + subscribe form +
    socials + copyright).
- **Design tokens (from the React recreation's stylesheet, which extracted
  them from the source `style.css`):**
  - Primary **blue `#5e88fc`** (buttons, accents) with supporting
    `#4a7aff`, `#768ede`, `#8790af`.
  - Light section backgrounds `#f5f6ff`, `#f2f3fc`; dark text `#434345`;
    dark footer `#2b2b3d`; muted text `#8790af`.
  - Font: **"Open Sans"** (Google Fonts, `<link>` in the root layout).
  - Blue rounded buttons with white text; class-based dark mode toggled on
    `<html>`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/tandem-<n>/<w>/<h>`); icons → lucide-react; the video
  section → styled play button; no assets copied.

Tandem lives in `apps/tandem` and uses shared components from `packages/ui`
(Button, ButtonLink, Badge, Card, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Tandem",
anchor links to the page's sections, a "Sign Up" button, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Tandem page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Tandem" and links to Home, About, Features, Pricing, FAQ, and Contact
- **AND** the navbar SHALL show a "Sign Up" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, a phone
mockup illustration, and a download button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Start your amazing stuff through tandem."
- **AND** it SHALL show a supporting blurb and a "Download App" button

### Requirement: About section

The system SHALL render an about section with the heading "About Tandem", a
blurb, and progress indicators.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "About Tandem" and a blurb
- **AND** it SHALL show progress indicators labeled "Our Progress"

### Requirement: Split sections

The system SHALL render two split sections with the heading "Great
Application Ever", each with a blurb and a "Learn More" button.

#### Scenario: Split content

- **GIVEN** the page is rendered
- **WHEN** a split section is displayed
- **THEN** it SHALL contain a heading "Great Application Ever"
- **AND** it SHALL show a blurb and a "Learn More" button

### Requirement: Features section

The system SHALL render a features section with a heading and six feature
tiles, each with an icon, a title, and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Powerful Features As Always"
- **AND** it SHALL show tiles titled "Fast & Powerful", "Easily Editable", "Cloud Storage", "Easy Notifications", "Fully Responsive", and "Editable Layout"

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading, a quote, and
a reviewer.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Our Clients Love Us"
- **AND** it SHALL show a quote from "Ashekur Rahman", Art Director

### Requirement: Screenshots section

The system SHALL render a screenshots section with a heading and a row of
screenshot placeholder images.

#### Scenario: Screenshots content

- **GIVEN** the page is rendered
- **WHEN** the screenshots section is displayed
- **THEN** it SHALL contain a heading "Screenshot 01"
- **AND** it SHALL show at least three screenshot placeholder images and a "Learn More" button

### Requirement: Download section

The system SHALL render a download section with a heading, a blurb, and two
store buttons.

#### Scenario: Download content

- **GIVEN** the page is rendered
- **WHEN** the download section is displayed
- **THEN** it SHALL contain a heading "Download The App" and a blurb
- **AND** it SHALL show "Available on App Store" and "Available on Play Store" buttons

### Requirement: Pricing section

The system SHALL render a pricing section with three plans, each with a
name, a price, a feature list, and a purchase button.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Our Awesome Pricing Plan"
- **AND** it SHALL show plans "Free" ($0), "Medium" ($49), and "Business" ($99), each with a feature list and a "Purchase" button

### Requirement: FAQ section

The system SHALL render an FAQ section with a heading and at least three
questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show at least three expandable questions with answers

#### Scenario: FAQ accordion toggling

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question
- **THEN** the question SHALL expand and reveal its answer
- **AND** when the user activates the same question again, it SHALL collapse and hide the answer

### Requirement: Footer

The system SHALL render a footer with link columns, a subscribe form,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns for about, solutions, and company
- **AND** it SHALL show a subscribe form, social links (GitHub, X, LinkedIn), and a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single static page with a main
landmark and a document title provided by the root layout's `metadata`
export.

#### Scenario: Full page render

- **GIVEN** the Tandem page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the root layout metadata SHALL set the document title to "Tandem — App Landing Template"

### Requirement: Root layout

The system SHALL render a root layout that wraps the page in `<html lang="en">`
and `<body>`, loads the Open Sans Google Fonts stylesheet, and exports
`metadata` with the template title and description.

#### Scenario: Layout and fonts

- **GIVEN** the app is rendered
- **WHEN** the root layout is rendered
- **THEN** it SHALL render its children inside `<body>` within `<html lang="en">`
- **AND** it SHALL link the Google Fonts stylesheet for Open Sans (weights 400–800)

#### Scenario: Metadata export

- **GIVEN** the root layout module is imported
- **WHEN** its `metadata` export is inspected
- **THEN** the title SHALL be "Tandem — App Landing Template"
- **AND** the description SHALL describe the template as an app landing page

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (docs/conventions.md attribution rule). The credit is chrome, not
source content: it SHALL NOT change the footer's own layout or copy beyond
the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/tandem/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the
commit/PR text; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/tandem/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar shows the site name "Tandem" and links to Home, About, Features, Pricing, FAQ, and Contact, plus Sign Up and the dark-mode toggle
- [x] Hero section — level-1 heading "Start your amazing stuff through tandem." with blurb, Download App button, phone mockup
- [x] About section — heading "About Tandem" with blurb and "Our Progress" indicators
- [x] Split sections — two sections headed "Great Application Ever" with blurb and Learn More
- [x] Features section — heading "Powerful Features As Always" with the six feature tiles
- [x] Testimonials section — heading "Our Clients Love Us" with quote and reviewer
- [x] Screenshots section — heading "Screenshot 01" with three placeholders and Learn More
- [x] Download section — heading "Download The App" with App Store / Play Store buttons
- [x] Pricing section — heading "Our Awesome Pricing Plan" with Free/Medium/Business plans
- [x] FAQ section — heading "Frequently Asked Questions" with three expandable questions
- [x] Footer — link columns (about, solutions, company), subscribe form, socials, copyright
- [x] Page composition — Navbar in banner, sections in main, Footer in contentinfo, title "Tandem — App Landing Template" from the layout metadata
- [x] Root layout — children in body, Open Sans Google Fonts stylesheet linked
