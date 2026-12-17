# Template: Forma (Design Studio Template)

## Purpose

Forma is a single-page design studio landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Atelier" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router + React
19 + Tailwind CSS 4 + TypeScript, statically exported.

## Design reference (replication findings)

- **Original:** ColorLib "Atelier" — interior design studio template
  (source: https://colorlib.com/wp/template/atelier/).
- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/forma`, ported section-for-section
  (same layout, copy, colors, fonts, responsive behaviour); Vite-specific
  code (`index.html` entry, runtime `document.title` effect) → Next App
  Router conventions (`app/layout.tsx` metadata + `<link>` fonts).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`atelier-template.jpg`) and the live preview
  https://preview.colorlib.com/theme/atelier/.
- **Section order (1:1):** Header (sticky: "F" tile + Forma wordmark →
  `#home`, About → `#services` / Portfolio → `#portfolio` / Services →
  `#services` / Pricing → `#faq` / Blog → `#contact` / Contact →
  `#contact`, "Book Consultation" pill button → `#contact`, dark-mode
  toggle) → Hero (`#home`: eyebrow "Award-Winning Design Studio", serif
  H1 "Transforming Spaces Into Extraordinary Experiences" over a dark
  photographic-style background, blurb, two pill CTAs) → Services
  (`#services`: "Comprehensive Design Services" + 6 icon cards) →
  Portfolio (`#portfolio`: "Featured Projects" + 6 project figures with
  captions) → Process (`#process`: "How We Work" + 4 numbered steps) →
  Testimonials (`#testimonials`: "What Our Clients Say" + carousel with
  prev/next arrows + "n / 3" counter) → Awards (`#awards`: "Awards &
  Accolades" + 6 award items) → FAQ (`#faq`: "Frequently Asked
  Questions" + 5-question accordion, closed initially) → Contact
  (`#contact`: "Start Your Design Journey" + validated form with Full
  Name / Email Address / Phone Number / Project Type select / Project
  Details textarea + "Send Message" + 4 info cards) → CTA band (id-less,
  "Ready to Transform Your Space?" + two buttons) → Footer (brand blurb
  - contact line, Studio / Services / Resources columns, GitHub / X /
    LinkedIn socials, copyright bar, Component Dock credit).
- **Design tokens:** light theme with gray neutrals and **gold/bronze**
  accents (gold scale in `@theme` as `primary-*`: `#c49536` 500,
  `#a87a2a` 600, `#d4a854` 400, `#8c6124` 700), class-based dark mode
  toggled on `<html>`; fonts **Playfair Display** (serif display) +
  **DM Sans** (body) via Google Fonts `<link>` in the root layout; pill
  buttons, rounded cards.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/forma-hero/1920/1080`, `forma-port-<n>`); icons →
  lucide-react (brand icons GitHub/X/LinkedIn → inline SVGs); title via
  the `metadata` export instead of a runtime `document.title` effect;
  brand name "Atelier" → "Forma". No asset/CSS/font-file copying.

Forma lives in `apps/forma` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Design tokens

- `@theme` gold accent scale: `#fbf6ec 50 / #f5ead2 100 / #ead3a5 200 /
#ddba74 300 / #d4a854 400 / #c49536 500 / #a87a2a 600 / #8c6124 700 /
#6f4c1f 800 / #573a1a 900` — used as `primary-*` utilities.
- Named surfaces: `--color-paper: #f9fafb`, `--color-ink: #111827`,
  `--color-body: #6b7280`, `--color-muted: #9ca3af`, `--color-night:
#030712`, `--color-carbon: #111827`, `--color-slate: #1f2937`.
- `--font-sans: 'DM Sans'`, `--font-serif: 'Playfair Display'`.
- Radii: `rounded-xl` cards, `rounded-2xl` panels, `rounded-full` pills.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Forma",
anchor links to the page's sections, a "Book Consultation" button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Forma page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Forma" and links to About, Portfolio, Services, Pricing, Blog, and Contact
- **AND** the navbar SHALL show a "Book Consultation" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle's accessible label SHALL reflect the current mode
- **AND** unmounting the navbar SHALL remove the `.dark` class

### Requirement: Hero section

The system SHALL render a full-width hero with an eyebrow, a serif
headline, a blurb, and two CTA buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Transforming Spaces Into Extraordinary Experiences"
- **AND** it SHALL show the eyebrow line "Award-Winning Design Studio", a blurb, and primary and outline CTA buttons

### Requirement: Services section

The system SHALL render a services section with a heading and six
service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Comprehensive Design Services"
- **AND** it SHALL show six service cards with titles (Residential Design, Commercial Design, Hospitality Design, Color & Material Consulting, Space Planning, Renovation Management) and blurbs

### Requirement: Portfolio section

The system SHALL render a portfolio section with a gallery of six
projects.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL contain a heading "Featured Projects"
- **AND** it SHALL show six project captions (Coral Gables Residence, SoFi Office Complex, The Setai Penthouse, Mandarin Oriental Suite, Wynwood Gallery, Brickell Heights Loft)
- **AND** it SHALL show six lazy-loaded images sourced from seeded placeholder URLs

### Requirement: Process section

The system SHALL render a process section with a heading and four
numbered steps.

#### Scenario: Process content

- **GIVEN** the page is rendered
- **WHEN** the process section is displayed
- **THEN** it SHALL contain a heading "How We Work"
- **AND** it SHALL show four steps (Consult, Design, Refine, Execute) numbered 01–04

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and a
carousel of client quotes with previous/next controls.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Clients Say"
- **AND** it SHALL show a client quote with an author name and role and an "n / 3" counter

#### Scenario: Testimonial navigation

- **GIVEN** the testimonials carousel is displayed
- **WHEN** the user activates the next or previous control
- **THEN** the carousel SHALL show the following or preceding testimonial
- **AND** the controls SHALL wrap around at both ends of the carousel

### Requirement: Awards section

The system SHALL render an awards section with a heading and six award
items.

#### Scenario: Awards content

- **GIVEN** the page is rendered
- **WHEN** the awards section is displayed
- **THEN** it SHALL contain a heading "Awards & Accolades"
- **AND** it SHALL show six award items (Best Residential Design, Hospitality Design Award, Innovation in Commercial Design, Emerging Studio of the Year, Sustainable Design Leader, Top 50 Interior Designers)

### Requirement: FAQ section

The system SHALL render an FAQ section with an accordion of questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show five accordion questions whose buttons expose `aria-expanded`, all closed initially

#### Scenario: Accordion toggle

- **GIVEN** the FAQ accordion is displayed with all questions closed
- **WHEN** the user activates a question's toggle button
- **THEN** its answer SHALL expand, and activating it again SHALL collapse it

### Requirement: Contact section

The system SHALL render a contact section with a validated form and
contact info cards.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show a form with Full Name, Email Address, Phone Number, Project Type, and Project Details fields and a "Send Message" button
- **AND** it SHALL show contact info cards (Phone, Email, Studio, Studio Hours)

#### Scenario: Form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits the form with an invalid email
- **THEN** the form SHALL show a validation error and not submit
- **AND** when the user submits a valid form, a success message SHALL be shown

### Requirement: CTA band

The system SHALL render a call-to-action band with a heading and two
buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Ready to Transform Your Space?"
- **AND** it SHALL show "Book a Consultation" and "View Portfolio" links

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the footer is rendered
- **THEN** it SHALL show three link columns (Studio, Services, Resources) and a brand blurb
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a copyright line "© 2026 Forma. All rights reserved."

### Requirement: Document metadata

The system SHALL export page metadata with the document title and a
description, and SHALL load the DM Sans and Playfair Display
stylesheets.

#### Scenario: Metadata and fonts

- **GIVEN** the app is built
- **WHEN** the root layout renders
- **THEN** `metadata.title` SHALL be "Forma — Astro Template"
- **AND** the layout SHALL include a Google Fonts `<link>` tag for `DM+Sans:wght@400;500;600;700` and `Playfair+Display:wght@400;500;600;700` with `display=swap`, plus preconnects

### Requirement: Page composition

The system SHALL compose all sections in a single page with landmarks,
section ids in the reference order, and resolvable in-page anchors.

#### Scenario: Full page render

- **GIVEN** the Forma page is rendered
- **WHEN** the page loads
- **THEN** the Navbar SHALL be the only `banner`, the sections SHALL sit in the only `main`, and the Footer SHALL be the only `contentinfo`
- **AND** the sections inside `main` SHALL sit in the order hero (`#home`), services (`#services`), portfolio (`#portfolio`), process (`#process`), testimonials (`#testimonials`), awards (`#awards`), FAQ (`#faq`), contact (`#contact`), CTA band (id-less)

#### Scenario: Heading outline

- **GIVEN** the page is rendered
- **WHEN** the heading outline is counted
- **THEN** it SHALL contain exactly one level-1 heading, eight level-2 headings (Comprehensive Design Services, Featured Projects, How We Work, What Our Clients Say, Awards & Accolades, Frequently Asked Questions, Start Your Design Journey, Ready to Transform Your Space?), and thirty-four level-3 headings (6 service cards + 6 portfolio captions + 4 process steps + 6 awards + 5 FAQ questions + 4 contact info cards + 3 footer columns)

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
under `apps/forma/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/forma/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Forma", section links, "Book
      Consultation" button, dark toggle (both directions + unmount
      cleanup)
- [x] Hero — level-1 heading "Transforming Spaces Into Extraordinary
      Experiences", eyebrow, blurb, 2 CTAs
- [x] Services section — heading "Comprehensive Design Services" + 6
      service cards
- [x] Portfolio section — heading "Featured Projects" + 6 project
      captions + 6 seeded images
- [x] Process section — heading "How We Work" + 4 numbered steps
- [x] Testimonials section — heading + carousel with prev/next
      wrap-around and "n / 3" counter
- [x] Awards section — heading "Awards & Accolades" + 6 award items
- [x] FAQ section — heading + 5 questions, closed initially, toggle
      expand/collapse
- [x] Contact section — heading "Start Your Design Journey" + 5 form
      fields + validation + success message + 4 info cards
- [x] CTA band — heading "Ready to Transform Your Space?" + 2 links
- [x] Footer — 3 columns (Studio, Services, Resources), socials,
      copyright line
- [x] Document metadata — title "Forma — Astro Template" + DM Sans /
      Playfair Display `<link>` fonts
- [x] Page composition — landmarks, section ids in order, heading
      counts 1/8/34, anchor sweep with an empty dangling set
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
