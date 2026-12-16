# Template: Endpoint (API Platform Template)

## Purpose

Endpoint is a single-page API platform landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Apiforge" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router + React 19
+ Tailwind CSS 4 + TypeScript, statically exported.

## Design reference (replication findings)

- **Original:** ColorLib "Apiforge" — API platform template
  (source: https://colorlib.com/wp/template/apiforge/).
- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/endpoint`, ported section-for-section
  (same layout, copy, colors, fonts, responsive behaviour); Vite-specific
  code (`index.html` entry, runtime `document.title` effect) → Next App
  Router conventions (`app/layout.tsx` metadata + `<link>` fonts).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`apiforge-template-1771944059634.jpg`) and the live preview
  https://preview.colorlib.com/theme/apiforge/.
- **Section order (1:1):** Header (sticky: Endpoint wordmark, Products /
  Pricing / About / Blog / Contact, "Get API Key" pill button, dark-mode
  toggle) → Hero (`#home`: eyebrow "Trusted by 1M+ developers worldwide",
  H1 "Ship Better APIs Faster" with an orange highlight word, blurb, two
  pill CTAs, 4-stat row, dark terminal window with a CLI walkthrough) →
  Stats band (the same 4 metrics repeated) → Features (`#services`:
  "Everything You Need to Ship APIs" + 6 icon cards) → Testimonials
  (`#testimonials`: "Trusted by Engineering Teams" + carousel with
  prev/next arrows) → Contact (`#contact`: "Start Building Today" + form
  with Full Name / Email Address / Phone Number / Project Type / Project
  Details + 4 info cards) → FAQ (`#faq`: "Frequently Asked Questions" +
  5-question accordion, closed initially) → CTA band ("Ready to Ship
  Better APIs?" + two buttons) → Footer (brand blurb, Products /
  Developers / Company columns, GitHub / X / LinkedIn socials, copyright
  bar, Component Dock credit).
- **Design tokens:** light theme with gray neutrals and **orange** accents
  (Tailwind orange scale in `@theme` as `primary-*`), class-based dark mode
  toggled on `<html>`; font **Outfit** (everything) via a Google Fonts
  `<link>` in the root layout, mono stack for the terminal; pill buttons,
  rounded cards.
- **Recreation decisions:** no assets copied; terminal window recreated
  with `bg-gray-900` + traffic-light dots; icons → lucide-react (brand
  icons GitHub/X/LinkedIn → inline SVGs); title via the `metadata` export
  instead of a runtime `document.title` effect; brand name "Apiforge" →
  "Endpoint", CLI `@apiforge/cli` → `@endpoint/cli`.

Endpoint lives in `apps/endpoint` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Design tokens

Measured from the reference stylesheet as recorded in the React twin's
spec (`_astro/Base.mMnpPx9A.css`, 69,535 B, sha256 `f103be96fd37…`).
CSS values are canonical over any screenshot sample.

- `@theme` orange accent scale: `#fff7ed 50 / #ffedd5 100 / #fed7aa 200 /
  #fdba74 300 / #fb923c 400 / #f97316 500 / #ea580c 600 / #c2410c 700 /
  #9a3412 800 / #7c2d12 900` — used as `primary-*` utilities.
- Named surfaces: `--color-paper: #f9fafb`, `--color-ink: #111827`,
  `--color-body: #6b7280`, `--color-muted: #9ca3af`, `--color-night:
  #030712`, `--color-carbon: #111827`, `--color-slate: #1f2937`.
- `--font-sans: 'Outfit'`, mono stack for terminal code.
- Radii: `rounded-xl` cards, `rounded-2xl` panels, `rounded-full` pills.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Endpoint", anchor links to the page's sections, a "Get API Key" button,
and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Endpoint page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Endpoint" and links to
  Products, Pricing, About, Blog, and Contact
- **AND** the navbar SHALL show a "Get API Key" button and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle's accessible label SHALL reflect the current mode
- **AND** unmounting the navbar SHALL remove the `.dark` class

### Requirement: Hero section

The system SHALL render a full-width hero with an eyebrow line, a
headline, a blurb, two CTA links, a stats row, and a terminal window.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Ship Better APIs Faster"
- **AND** it SHALL show the eyebrow line, the blurb, a "Get Free API Key"
  CTA, and a "View Documentation" CTA
- **AND** it SHALL show the stats (1M+ Developers, 50B+ API Calls/mo,
  99.999% Uptime, 200+ SDKs)
- **AND** it SHALL show a terminal window with CLI command lines

### Requirement: Stats band

The system SHALL render a stats band repeating the hero metrics.

#### Scenario: Stats band content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show four metrics (Developers, API Calls/mo, Uptime,
  SDKs) with their values

### Requirement: Features section

The system SHALL render a features section with a heading and six
feature cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything You Need to Ship APIs"
- **AND** it SHALL show six feature cards with titles (API Gateway, Rate
  Limiting, Authentication, Analytics Dashboard, Webhook Management, SDK
  Generation) and blurbs

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and a
carousel of quotes with previous/next controls.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Trusted by Engineering Teams"
- **AND** it SHALL show a testimonial quote with an author name and role

#### Scenario: Testimonial navigation

- **GIVEN** the testimonials carousel is displayed
- **WHEN** the user activates the next or previous control
- **THEN** the carousel SHALL show the following or preceding testimonial
- **AND** the controls SHALL wrap around at both ends of the carousel

### Requirement: Contact section

The system SHALL render a contact section with a validated form and
contact info cards.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show a form with Full Name, Email Address, Phone
  Number, Project Type, and Project Details fields and a "Send Message"
  button
- **AND** it SHALL show contact info cards (Phone, Email, Address,
  Office Hours)

#### Scenario: Form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits the form with an invalid email
- **THEN** the form SHALL show a validation error and not submit
- **AND** when the user submits a valid form, a success message SHALL be
  shown

### Requirement: FAQ section

The system SHALL render an FAQ section with an accordion of questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show five accordion questions whose buttons expose
  `aria-expanded`

#### Scenario: Accordion toggle

- **GIVEN** the FAQ accordion is displayed with all questions closed
- **WHEN** the user activates a question's toggle button
- **THEN** its answer SHALL expand, and activating it again SHALL
  collapse it

### Requirement: CTA band

The system SHALL render a call-to-action band with a heading and two
buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Ready to Ship Better APIs?"
- **AND** it SHALL show "Get Free API Key" and "Talk to Sales" links

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the footer is rendered
- **THEN** it SHALL show three link columns (Products, Developers,
  Company) and a brand blurb
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a
  copyright line "© 2026 Endpoint. All rights reserved."

### Requirement: Document metadata

The system SHALL export page metadata with the document title and a
description, and SHALL load the Outfit stylesheet.

#### Scenario: Metadata and fonts

- **GIVEN** the app is built
- **WHEN** the root layout renders
- **THEN** `metadata.title` SHALL be "Endpoint — API Platform Template"
- **AND** the layout SHALL include a Google Fonts `<link>` tag for
  `Outfit:wght@400;500;600;700;800` with `display=swap`, plus preconnects

### Requirement: Page composition

The system SHALL compose all sections in a single page with landmarks,
section ids in the reference order, and resolvable in-page anchors.

#### Scenario: Full page render

- **GIVEN** the Endpoint page is rendered
- **WHEN** the page loads
- **THEN** the Navbar SHALL be the only `banner`, the sections SHALL sit
  in the only `main`, and the Footer SHALL be the only `contentinfo`
- **AND** the sections inside `main` SHALL sit in the order hero
  (`#home`), stats band, features (`#services`), testimonials
  (`#testimonials`), contact (`#contact`), FAQ (`#faq`), CTA band

#### Scenario: Heading outline

- **GIVEN** the page is rendered
- **WHEN** the heading outline is counted
- **THEN** it SHALL contain exactly one level-1 heading, five level-2
  headings (Everything You Need to Ship APIs, Trusted by Engineering
  Teams, Start Building Today, Frequently Asked Questions, Ready to Ship
  Better APIs?), and eighteen level-3 headings (6 feature cards + 5 FAQ
  questions + 4 contact info cards + 3 footer columns)

#### Scenario: Anchor sweep

- **GIVEN** the page is rendered
- **WHEN** every `href^="#"` anchor is collected
- **THEN** each target id SHALL exist on the page (empty dangling set)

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
under `apps/endpoint/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/endpoint/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Endpoint", section links, "Get API
      Key" button, dark toggle (both directions + unmount cleanup)
- [x] Hero — level-1 heading "Ship Better APIs Faster", eyebrow, blurb,
      2 CTAs, 4-stat row, terminal window with CLI lines
- [x] Stats band — four metrics with their values
- [x] Features section — heading "Everything You Need to Ship APIs" +
      6 feature cards
- [x] Testimonials section — heading + carousel with prev/next wraparound
- [x] Contact section — heading "Start Building Today" + 5 form fields +
      validation + success message + 4 info cards
- [x] FAQ section — heading + 5 questions, closed initially, toggle
      expand/collapse
- [x] CTA band — heading "Ready to Ship Better APIs?" + 2 links
- [x] Footer — 3 columns (Products, Developers, Company), socials,
      copyright line
- [x] Document metadata — title "Endpoint — API Platform Template" +
      Outfit `<link>` font
- [x] Page composition — landmarks, section ids in order, heading counts
      1/5/18, anchor sweep with an empty dangling set
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
