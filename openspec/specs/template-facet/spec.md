# Template: Facet (Architecture Template)

## Purpose

Facet is a single-page architecture landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
free "Square" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** "Square" — architecture template (source link in
  TEMPLATES.md).
- **Primary reference:** the React twin `/root/free-react-templates/apps/facet`
  — this port is section-for-section from it (layout, copy, colours, fonts,
  responsive behaviour), converting `document.title` → `metadata`, the Vite
  entry (`index.html`/`main.tsx`) → App Router layout/page, and keeping the
  static export valid (no server-only APIs, no dynamic routes).
- **Secondary reference:** the live preview and the screenshot linked in
  TEMPLATES.md.
- **Section order (1:1):** Navbar (Facet + green dot; Home, About, Projects,
  Team, Blog, Contact; green "Request a quote" button; dark-mode toggle;
  full-screen mobile menu, transparent over the hero) → Hero (`#home`,
  full-height photo under a charcoal wash: accent eyebrow, level-1 "We have a
  passion in creating new and unique spaces", subtext, green "Request a
  quote" ButtonLink → `#contact`, translucent "Watch Video" link with a Play
  glyph → `#projects`) → Services (`#about` — three icon cards: Perfectly
  Design (PencilRuler), Carefully Planned (DraftingCompass), Smartly Execute
  (Ruler), each with blurb + "Read more" → `#about`) → CTA (green band —
  "Be Part of our Business" + copy + white "Request A Quote" ButtonLink →
  `#contact`) → Stats (`#about`-adjacent id-less paper band — "Accomplishments"
  eyebrow, "Since we started work in 1980", four counters 42 Years of
  experience / 740 Project Done / 86 Our Architect / 1200 Happy Customers) →
  Projects (`#projects` — "Portfolio" eyebrow, "Our Projects", four seeded
  cards `facet-project-1..4` with category + title) → Team (`#team` — "Our
  Team" eyebrow, "Behind those Beautiful Works", five members `facet-team-1..5`
  with roles) → Blog (`#blog` — "Blog" eyebrow, "Read Our Stories", three
  posts `facet-blog-1..3` with month-year date + Admin + "Read More") →
  Contact (`#contact` — "Get in touch" eyebrow, "Contact Us", three icon
  cards: Address / Contact Number / Email Address) → Footer (`id`-less
  charcoal footer: Facet blurb + "Connect" social circles (Facebook, X,
  Instagram, LinkedIn — inline-SVG BrandIcon) → `#contact`, Links column →
  page sections, Services column → `#about`/`#projects`, "Have a Questions?"
  address/phone/email, black copyright bar © 2026 Facet + Component Dock
  credit).
- **Design tokens (from the React twin's `globals.css`, measured from the
  reference stylesheet):** brand green `#2e9e5b` (buttons, eyebrows, icons,
  accents), brand-dark (hover) `#268a4f`; accent yellow `#fdb72c`; ink
  `#000000` (headings); mist `#6c757d`; paper `#f8f9fa`; charcoal `#212529`
  (hero + footer base). A `--color-primary-*` scale carries the brand green
  so shared ui `Button`/`ButtonLink` primary variants resolve to it. Font:
  **Rubik** (display + body — the reference loads only Rubik) via a Google
  Fonts `<link>` tag in the root layout; `next/font` avoided because its
  bundler-only loader does not run under vitest. The page starts in light
  mode (`useState(false)` in the Navbar, matching the reference) — the
  toggle flips the `.dark` class on `<html>` with unmount cleanup.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/facet-<n>/<w>/<h>`); icons → lucide-react (Menu, X,
  Play, PencilRuler, DraftingCompass, Ruler, MapPin, Phone, Mail); social
  brands → inline SVG BrandIcon (lucide-react dropped brand glyphs); no
  assets copied. The one deliberate delta vs. the React twin: its hero
  eyebrow reads "Square — Free Bootstrap 4 Template", which carries the
  source template's name (and a stack the recreation does not use) — this
  port rewords the eyebrow to "Facet — Free Architecture Template". Layout,
  copy, colours and behaviour are otherwise identical.

Facet lives in `apps/facet` and uses shared components from `packages/ui`
(`ButtonLink`, `cn`).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                                                 |
| --------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#2e9e5b` | live sheet paints it ×55 — `background` on `.ftco-navbar-light .navbar-nav > .nav-item.cta > a`; style.css (76,518 B, sha256 2f9244af9f38) · <https://preview.colorlib.com/theme/square/> |

Recorded so the palette is machine-readable: the prep already states this colour in its design notes, and this row carries the same value with the live-sheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Facet",
anchor links to the page's sections, a quote button, and a dark-mode toggle.

#### Scenario: Navbar content

- **GIVEN** the Facet page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Facet" with a green dot and links to Home, About, Projects, Team, Blog, and Contact
- **AND** the navbar SHALL show a "Request a quote" link to `#contact`

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle label SHALL flip between "Dark mode" and "Light mode"
- **AND** unmounting the navbar SHALL remove the `.dark` class from the root

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the "Open menu" button
- **THEN** a full-screen menu SHALL open containing every nav link plus the quote link
- **AND** choosing a link or the "Close menu" button SHALL close it

### Requirement: Hero section

The system SHALL render a full-width hero with an eyebrow, a headline,
subtext, and action links.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "We have a passion in creating new and unique spaces"
- **AND** it SHALL show a "Request a quote" link to `#contact` and a "Watch Video" link to `#projects`
- **AND** it SHALL show the accent eyebrow "Facet — Free Architecture Template"

#### Scenario: Hero image

- **GIVEN** the hero is displayed
- **WHEN** its background is inspected
- **THEN** it SHALL use a seeded placeholder image (`facet-hero`) as an aria-hidden decorative background

### Requirement: Services section

The system SHALL render a services section with three feature cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the three cards Perfectly Design, Carefully Planned, and Smartly Execute with their blurbs
- **AND** each card SHALL carry an icon, a level-3 heading, and a "Read more" link

### Requirement: Call to action

The system SHALL render a call-to-action band with a "Request A Quote"
button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the call-to-action section is displayed
- **THEN** it SHALL show a level-2 heading "Be Part of our Business"
- **AND** it SHALL show a "Request A Quote" link to `#contact`

### Requirement: Stats section

The system SHALL render a stats section with a heading and four counters.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats section is displayed
- **THEN** it SHALL show a level-2 heading "Since we started work in 1980"
- **AND** it SHALL show the four counters 42 / 740 / 86 / 1200 labelled Years of experience, Project Done, Our Architect, and Happy Customers

### Requirement: Projects section

The system SHALL render a projects section with a heading and a project
gallery.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain a level-2 heading "Our Projects"
- **AND** it SHALL show four project images (`facet-project-1..4`) with category and title captions

### Requirement: Team section

The system SHALL render a team section with a heading and five member cards.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show a level-2 heading "Behind those Beautiful Works"
- **AND** it SHALL show the five members Lloyd Wilson, Rachel Parker, Ian Smith, Alicia Henderson, and Jacob Bolton with their roles

### Requirement: Blog section

The system SHALL render a blog section with a heading and three post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show a level-2 heading "Read Our Stories"
- **AND** it SHALL show the three post titles with date lines and a "Read More" link each

### Requirement: Contact section

The system SHALL render a contact section with a heading and contact
details.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show a level-2 heading "Contact Us"
- **AND** it SHALL show the Address, Contact Number, and Email Address cards with `tel:`/`mailto:` links

### Requirement: Footer

The system SHALL render a footer with a blurb, social links, link columns,
contact details, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the Connect social links (Facebook, X, Instagram, LinkedIn), the Links and Services navigation columns, and the "Have a Questions?" contact block
- **AND** it SHALL show the copyright line "© 2026 Facet. All rights reserved."

#### Scenario: Footer anchors

- **GIVEN** the footer is displayed
- **WHEN** each footer link with an in-page `href` is inspected
- **THEN** its target id SHALL exist in the document

### Requirement: Document metadata

The system SHALL export App Router metadata with the page title and a
description.

#### Scenario: Metadata

- **GIVEN** the app is built
- **WHEN** `src/app/layout.tsx` is inspected
- **THEN** `metadata.title` SHALL be "Facet — Architecture Template"
- **AND** `metadata.description` SHALL name Facet and mention Next.js

### Requirement: Google Fonts

The system SHALL load the reference's Rubik family from Google Fonts via a
`<link>` in the root layout.

#### Scenario: Rubik stylesheet

- **GIVEN** the page is rendered
- **WHEN** the document head is inspected
- **THEN** a `fonts.googleapis.com/css2` stylesheet SHALL be linked with `family=Rubik:wght@300;400;500;600;700;800;900` and `display=swap`
- **AND** the `Rubik` family SHALL back `--font-sans` and `--font-display` in `globals.css`

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main,
and contentinfo landmarks in the reference order, and every in-page anchor
SHALL resolve.

#### Scenario: Landmarks and section order

- **GIVEN** the Facet page is rendered
- **WHEN** the document is inspected
- **THEN** there SHALL be exactly one banner (navbar), one main, and one contentinfo (footer)
- **AND** main's sections, in order, SHALL be `home`, `about`, id-less CTA, id-less stats, `projects`, `team`, `blog`, `contact`

#### Scenario: Anchor sweep

- **GIVEN** the page is rendered
- **WHEN** every `a[href^="#"]` is checked
- **THEN** each fragment SHALL match an element id present in the document

### Requirement: Accessibility

The system SHALL keep the page's landmark and heading structure testable.

#### Scenario: Heading structure

- **GIVEN** the page is rendered
- **WHEN** headings are counted
- **THEN** there SHALL be exactly one level-1 heading (the hero)
- **AND** the level-2 and level-3 counts SHALL match the reference composition (6 level-2, 22 level-3)

#### Scenario: Named controls

- **GIVEN** the navbar is rendered
- **WHEN** its icon buttons are inspected
- **THEN** the menu controls SHALL carry accessible names ("Open menu" / "Close menu") and the toggle SHALL be a button

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/facet/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the
commit/PR text; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead. The
generic words "square" in Tailwind geometry classes (e.g. `aspect-square`)
are styling utilities, not provenance.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/facet/` is inspected
- **THEN** none SHALL contain the source site's name, domain, URL, or the source template's name
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) or the source template's name in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Facet" with green dot, links Home / About / Projects / Team / Blog / Contact, "Request a quote" → `#contact`, dark-mode toggle with unmount cleanup, closable full-screen mobile menu
- [x] Hero section — level-1 "We have a passion in creating new and unique spaces", eyebrow, subtext, "Request a quote" → `#contact`, "Watch Video" → `#projects`, seeded `facet-hero` background
- [x] Services section — Perfectly Design / Carefully Planned / Smartly Execute cards with icons, blurbs, and "Read more"
- [x] Call to action — "Be Part of our Business" and the "Request A Quote" link → `#contact`
- [x] Stats section — "Since we started work in 1980" and counters 42 / 740 / 86 / 1200 with their labels
- [x] Projects section — "Our Projects" and four seeded cards with category + title
- [x] Team section — "Behind those Beautiful Works" and the five named members with roles
- [x] Blog section — "Read Our Stories", three post titles, date lines, "Read More" links
- [x] Contact section — "Contact Us" and the Address / Contact Number / Email Address cards with `tel:`/`mailto:` links
- [x] Footer — Connect socials, Links + Services columns, "Have a Questions?" block, copyright line, every footer anchor resolves
- [x] Document metadata — title "Facet — Architecture Template" and a Next.js description
- [x] Google Fonts — Rubik 300–900 stylesheet with display=swap linked from the root layout
- [x] Page composition — banner/main/contentinfo landmarks, reference section order, every `#`-anchor resolves
- [x] Accessibility — one level-1 heading, 6 level-2 / 22 level-3 headings, named icon controls
- [x] Component Dock attribution — footer link to https://www.componentdock.com/
- [x] No source-site references in any app file or filename (hero eyebrow reworded to "Facet — Free Architecture Template")
