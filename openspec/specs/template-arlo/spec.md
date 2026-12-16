# Template: Arlo (Portfolio Template)

## Purpose

Arlo is a single-page portfolio landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Alex Rivera" website template design (see TEMPLATES.md),
built under a different name with the monorepo stack: Next.js App Router +
React 19 + Tailwind CSS 4 + TypeScript, statically exported.

## Design reference (replication findings)

- **Original:** ColorLib "Alex Rivera" — personal portfolio template
  (source: https://colorlib.com/wp/template/alex-rivera/).
- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/arlo`, ported section-for-section
  (same layout, copy, colors, fonts, responsive behaviour);
  react-router idioms → Next App Router conventions, `index.html` entry →
  `app/layout.tsx` metadata + `<link>` fonts.
- **Secondary reference:** the TEMPLATES.md screenshot
  (`alexrivera-template-1771943723675.jpg`) and the live preview
  https://preview.colorlib.com/theme/alex-rivera/.
- **Section order (1:1):** Navbar (About, Skills, Projects, Experience,
  Contact) → Hero ("I design & build digital experiences") → About
  ("About Me") → Expertise ("My Expertise" + Frontend, Backend, Design)
  → Featured Work ("Featured Work" + E-commerce Platform, Design System,
  Analytics Dashboard, Mobile Fitness App) → Experience ("Career Journey")
  → Testimonials ("What Clients Say") → FAQ ("Frequently Asked
  Questions") → Contact ("Let's Work Together") → Footer.
- **Design tokens:** light theme with gray neutrals and **yellow**
  accents (`yellow-400` scale in `@theme`), class-based dark mode toggled
  on `<html>`; fonts **Inter** (body) + **Space Grotesk** (display) via
  Google Fonts `<link>` tags in the root layout; rounded cards, pill
  badges.
- **Recreation decisions:** no assets copied; icons → lucide-react
  (brand icons GitHub/X/LinkedIn → inline SVGs); title via the `metadata`
  export instead of a runtime `document.title` effect.

Arlo lives in `apps/arlo` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Design tokens

Measured from the live reference stylesheet
`theme/alexrivera/_astro/Base.DSJ9xNgp.css` (62,363 B, sha256
`da08a5963991…`) as recorded in the React twin's spec. CSS values are
canonical over any screenshot sample.

- `@theme` yellow accent scale: `#fefce8 50 / #fef9c3 100 / #fef08a 200 /
#fde047 300 / #facc15 400 / #eab308 500 / #ca8a04 600 / #a16207 700 /
#854d0e 800 / #713f12 900` — used as `primary-*` utilities.
- `--font-sans: 'Inter'`, `--font-display: 'Space Grotesk'`.
- Radii: `rounded-2xl` cards, `rounded-lg` inputs, `rounded-full` pills.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Arlo",
anchor links to the page's sections, a dark-mode toggle button, and a
mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Arlo page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Arlo" and links to About,
  Skills, Projects, Experience, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button and a mobile
  menu toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle's accessible label SHALL reflect the current mode
- **AND** unmounting the navbar SHALL remove the `.dark` class

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at any viewport
- **WHEN** the mobile menu toggle is pressed
- **THEN** the menu SHALL open with `aria-expanded="true"` on the toggle
- **AND** pressing a menu link SHALL close the menu again

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and
call-to-action links.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "I design & build digital
  experiences"
- **AND** it SHALL show a blurb
- **AND** it SHALL link to `#projects` and `#contact`

### Requirement: About section

The system SHALL render an about section with a heading and at least two
paragraphs.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "About Me"
- **AND** it SHALL show at least two paragraphs of biography copy

### Requirement: Expertise section

The system SHALL render an expertise section with a heading and three
skill cards.

#### Scenario: Expertise content

- **GIVEN** the page is rendered
- **WHEN** the expertise section is displayed
- **THEN** it SHALL contain a heading "My Expertise"
- **AND** it SHALL show three skill cards (Frontend, Backend, Design)
  with blurbs

### Requirement: Featured work section

The system SHALL render a featured work section with a heading and four
project cards.

#### Scenario: Featured work content

- **GIVEN** the page is rendered
- **WHEN** the featured work section is displayed
- **THEN** it SHALL contain a heading "Featured Work"
- **AND** it SHALL show four project cards (E-commerce Platform, Design
  System, Analytics Dashboard, Mobile Fitness App) with titles and blurbs

### Requirement: Experience section

The system SHALL render a career timeline section with a heading and
four roles.

#### Scenario: Experience content

- **GIVEN** the page is rendered
- **WHEN** the experience section is displayed
- **THEN** it SHALL contain a heading "Career Journey"
- **AND** it SHALL show four roles with titles, companies, periods, and
  blurbs

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and three
client quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Clients Say"
- **AND** it SHALL show three testimonials with names and roles

### Requirement: FAQ section

The system SHALL render an FAQ section with a heading and four
expandable questions in a single-open accordion that starts with the
first question open.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show four questions whose buttons expose
  `aria-expanded`
- **AND** the first question SHALL be open initially and opening another
  question SHALL close the current one

### Requirement: Contact section

The system SHALL render a contact section with a heading, contact
details, and a message form.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Let's Work Together"
- **AND** it SHALL show contact details (email, location) and a form
  with name, email, and message fields
- **AND** the form submission SHALL be prevented (no navigation)

### Requirement: Footer

The system SHALL render a footer with three link columns, social links,
and a copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **THEN** it SHALL show three link columns (Explore, Resources,
  Contact) and a copyright line "© <year> Arlo. All rights reserved."
- **AND** it SHALL show social links (GitHub, X, LinkedIn) with
  accessible labels

### Requirement: Document metadata

The system SHALL export page metadata with the document title and a
description, and SHALL load the Inter + Space Grotesk stylesheets.

#### Scenario: Metadata and fonts

- **GIVEN** the app is built
- **WHEN** the root layout renders
- **THEN** `metadata.title` SHALL be "Arlo — Portfolio Template"
- **AND** the layout SHALL include Google Fonts `<link>` tags for
  `Inter:wght@400;500;600;700` and `Space+Grotesk:wght@500;600;700`
  with `display=swap`, plus preconnects

### Requirement: Page composition

The system SHALL compose all sections in a single page with landmarks,
section ids in the reference order, and resolvable in-page anchors.

#### Scenario: Full page render

- **GIVEN** the Arlo page is rendered
- **WHEN** the page loads
- **THEN** the Navbar SHALL be the only `banner`, the sections SHALL sit
  in the only `main`, and the Footer SHALL be the only `contentinfo`
- **AND** the sections inside `main` SHALL carry ids `home`, `about`,
  `skills`, `projects`, `experience`, `testimonials`, `faq`, `contact`
  in that order

#### Scenario: Heading outline

- **GIVEN** the page is rendered
- **WHEN** the heading outline is counted
- **THEN** it SHALL contain exactly one level-1 heading, seven level-2
  headings (About Me, My Expertise, Featured Work, Career Journey, What
  Clients Say, Frequently Asked Questions, Let's Work Together), and
  fourteen level-3 headings (3 skills + 4 projects + 4 roles + 3 footer
  columns)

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
under `apps/arlo/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/arlo/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Arlo", section links, dark toggle
      (both directions + unmount cleanup), mobile menu with `aria-expanded`
- [x] Hero — level-1 heading, blurb, CTAs to `#projects` / `#contact`
- [x] About section — heading "About Me" + two paragraphs
- [x] Expertise section — heading "My Expertise" + 3 skill cards
- [x] Featured work section — heading "Featured Work" + 4 project cards
- [x] Experience section — heading "Career Journey" + 4 roles
- [x] Testimonials section — heading "What Clients Say" + 3 quotes
- [x] FAQ section — heading + 4 questions, first open, single-open
- [x] Contact section — heading "Let's Work Together" + details + form
- [x] Footer — 3 columns, socials, copyright line
- [x] Document metadata — title "Arlo — Portfolio Template" + Inter /
      Space Grotesk `<link>` fonts
- [x] Page composition — landmarks, section ids in order, heading counts
      1/7/14, anchor sweep with an empty dangling set
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and the
      commit text
