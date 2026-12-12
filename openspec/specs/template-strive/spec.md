# Template: Strive (App Landing Page)

## Purpose

Strive is a single-page startup/marketing landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Bold" website template design (see TEMPLATES.md), built under
a different name with the monorepo stack: Next.js App Router (static export)

- React 19 + Tailwind CSS 4 + TypeScript.

Naming (docs/conventions.md rule): the template ships as **Strive** — a
single lowercase word that differs from the source design's name; the source
name is never the app folder, npm package or brand. Provenance stays in this
spec, `TEMPLATES.md` and the commit/PR text.

## Design reference (replication findings)

- **Original:** ColorLib "Bold" — startup / software marketing landing page
  (source: https://colorlib.com/wp/template/bold/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/strive` — ported section-for-section
  (same layout, copy, colors, responsive behaviour), converting its
  idioms to App Router conventions (no router needed here: one static page,
  `metadata` export instead of `document.title`, `'use client'` only where
  component state requires it).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/bold/ and the TEMPLATES.md screenshot
  (`bold-free-template.jpg`).
- **Section order (1:1):** Navbar (Home, About, Contact + dark-mode toggle)
  → Hero ("Another cool free template from Component Dock" + blurb + Try it
  Free) → Achievements (0 M+ Members, 0 K+ Likes, 0 K+ Share) → Brand trust
  ("Leading brands trust Strive for good" + Fast setup / Modern design /
  Reliable support) → Feature rows (3 × "Far far away Behind the Word
  Mountains" + Learn more) → Testimonial ("Join over 1M+ people who enjoy
  using our app" + Kayla Bryant, Social Media Manager) → Contact form
  ("Fill out the form" + Name, Email, Company size 1/2/3+, Message + Send
  message) → Footer (About, Solutions, Why Strive, Resources, Company link
  columns + socials + copyright + Terms & Conditions / Privacy Policy).
- **Design tokens (from the React recreation's stylesheet, which extracted
  them from the source `style.css`):**
  - Primary **coral `#ff926b`** (buttons, accents) with lighter `#ffa585`.
  - Light section backgrounds `#f8f9fa`, `#f9f9f9`; dark text `#000`;
    dark footer `#262626`; muted text `#7b7b7b`.
  - Font: **"Raleway"** (Google Fonts, `<link>` in the root layout).
  - Rounded coral buttons with white text; class-based dark mode toggled on
    `<html>`.
- **Form fields (confirmed from the reference):** input ×2, select (Company
  size: 1 / 2 / 3+), textarea, submit — recreated as Name, Email, Company
  size, Message + "Send message" button; submit prevents default (no
  backend), shows a thank-you status and clears the fields.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/strive-<n>/<w>/<h>`); icons → lucide-react; no assets
  copied.

Strive lives in `apps/strive` and uses shared components from `packages/ui`
(Button, ButtonLink, Badge, Card, cn).

## Design tokens

| Token       | Value                                          | Evidence in the reference                            |
| ----------- | ---------------------------------------------- | ---------------------------------------------------- |
| Brand coral | `#ff926b` (primary-500; `#ffa585` primary-400) | reference stylesheet paints it on `.btn.btn-primary` |

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Strive",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Strive page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Strive" and links to Home, About, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and a
call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Another cool free template from Component Dock"
- **AND** it SHALL show a supporting blurb and a call-to-action button
- **AND** the hero SHALL show a seeded placeholder illustration

### Requirement: Achievements section

The system SHALL render an achievements section with three metrics.

#### Scenario: Achievements content

- **GIVEN** the page is rendered
- **WHEN** the achievements section is displayed
- **THEN** it SHALL show metrics for Members, Likes, and Share

### Requirement: Brand trust section

The system SHALL render a brand trust section with a heading and three
columns.

#### Scenario: Brand trust content

- **GIVEN** the page is rendered
- **WHEN** the brand trust section is displayed
- **THEN** it SHALL contain a heading "Leading brands trust Strive for good"
- **AND** it SHALL show three columns each with a heading and a blurb

### Requirement: Feature rows

The system SHALL render three alternating feature rows, each with a heading,
a blurb, and a "Learn more" button.

#### Scenario: Feature row content

- **GIVEN** the page is rendered
- **WHEN** a feature row is displayed
- **THEN** it SHALL show a heading, a blurb, and a "Learn more" button
- **AND** exactly three rows SHALL be rendered

### Requirement: Testimonial section

The system SHALL render a testimonial section with a heading, a quote, and
a reviewer.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonial section is displayed
- **THEN** it SHALL contain a heading "Join over 1M+ people who enjoy using our app"
- **AND** it SHALL show a quote from "Kayla Bryant", Social Media Manager

### Requirement: Contact form

The system SHALL render a contact form with a heading, a company-size
selector, and a submit button.

#### Scenario: Form content

- **GIVEN** the page is rendered
- **WHEN** the contact form is displayed
- **THEN** it SHALL contain a heading "Fill out the form" and a company-size selector
- **AND** it SHALL show a submit button

#### Scenario: Submit without navigation

- **GIVEN** the contact form is filled in and submitted
- **WHEN** the submit button is pressed
- **THEN** the page SHALL NOT navigate away
- **AND** the fields SHALL clear and a thank-you status SHALL appear

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns for about, solutions, and company
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Strive page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Strive — App Landing Template"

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
`apps/strive/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/strive/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Strive" and links to Home, About, and Contact
- [x] Achievements section — it SHALL show metrics for Members, Likes, and Share
- [x] Brand trust section — it SHALL contain a heading "Leading brands trust Strive for good"
- [x] Feature rows — it SHALL show a heading, a blurb, and a "Learn more" button
- [x] Testimonial section — it SHALL contain a heading "Join over 1M+ people who enjoy using our app"
- [x] Contact form — it SHALL contain a heading "Fill out the form" and a company-size selector
- [x] Footer — it SHALL show link columns for about, solutions, and company
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
