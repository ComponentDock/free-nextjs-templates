# Template: Trestle (Architecture Template)

## Purpose

Trestle is a single-page architecture landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
same free "Arcade" website template design that the React pipeline
(`/root/free-react-templates`) already recreated faithfully (see
TEMPLATES.md), built under a **different name** with the monorepo stack:
Next.js App Router + React 19 + Tailwind CSS 4 + TypeScript + static export.

## Design reference (replication findings)

- **Original:** free "Arcade" website template (source link in TEMPLATES.md).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/trestle` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), converting Vite
  conventions to Next App Router conventions (`metadata` instead of a
  `document.title` effect, `'use client'` only where state lives, static
  export valid).
- **Secondary reference:** the live preview
  (`https://preview.colorlib.com/theme/arcade/`) and the TEMPLATES.md
  screenshot (`arcade-free-template.jpg`): dark top bar with phone, bold
  black navbar with lime accents, light-gray hero, lime kicker blocks.
- **Section order (1:1):** Header (top bar phone + navbar with Home, About
  us, Services, Portfolio, Contact, dark toggle, mobile menu) → Hero
  ("Minimalistic Architecture and more" + See Project, `#ededed` band) →
  Studio ("We are a creative Architecture Studio" + blurb + See Project) →
  Services ("Services": 6 cards each with READ MORE) → CTA ("Dare to dream
  of a modern home", dark band) → Milestones (14 / 237 / 11k / 12) →
  Projects ("Projects" + filter nav All/Restaurations/Buildings/Apartments
  - 6 cards each with See Project) → Clients (5 wordmark placeholders) →
    Footer (wordmark + blurb + phone, Company/Support/Site Map columns,
    Newsletter form, 5 social circles, copyright, Component Dock credit).
- **Design tokens:** brand lime `#baff00` (hover `#a8e600`); near-black ink
  `#222222`; charcoal `#121212`; light band `#ededed`; muted text `#727272`;
  borders `#e6e6e6`. Font: **Roboto** (Google Fonts) via `<link>` tags in
  the root layout. Buttons: 4px solid ink border, bold uppercase, lime fill
  for the hero CTA, transparent fill that hovers to lime elsewhere.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/trestle-<n>/<w>/<h>`); icons → lucide-react + inline
  SVG brand icons; the newsletter form validates the email client-side (no
  backend); the project filter hides cards client-side; no assets copied.

Trestle lives in `apps/trestle` and uses shared components from
`packages/ui` (ButtonLink, cn). It is a single static page
(`output: 'export'`), so there are no dynamic routes or server-only APIs.

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                      |
| --------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#baff00` | live sheet paints it ×40 — `background` on `h1 span`; style.css (36,021 B, sha256 d5b5eb0da80b) · <https://preview.colorlib.com/theme/arcade/> |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
live-sheet evidence. The React recreation measured the same value from its
stylesheet and this port inherits it (`--color-brand: #baff00`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top bar with a phone number and a navigation bar
with the site name "Trestle", anchor links to the page's sections, a
dark-mode toggle button, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Trestle page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Trestle" and links to Home, About us, Services, Portfolio, and Contact
- **AND** the top bar SHALL show the phone number "+675 334 567 223"

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** unmounting SHALL remove the `.dark` class from the document root

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the open-menu button
- **THEN** the mobile menu navigation SHALL appear
- **AND** pressing the close button or a menu link SHALL close it

### Requirement: Hero section

The system SHALL render a full-width hero with a headline and a "See
Project" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Minimalistic Architecture and more"
- **AND** it SHALL show a "See Project" button

### Requirement: Studio section

The system SHALL render a studio section with a heading "We are a creative
Architecture Studio", a blurb, and a "See Project" button.

#### Scenario: Studio content

- **GIVEN** the page is rendered
- **WHEN** the studio section is displayed
- **THEN** it SHALL contain the heading "We are a creative Architecture Studio"
- **AND** it SHALL show a blurb and a "See Project" button

### Requirement: Services section

The system SHALL render a services section with a heading and six service
cards, each with a "Read More" link.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show cards titled "Plans and Projects", "Conceptual Architecture", "Apartment Buildings", "Skyscrapers Buildings", "Documentation", and "Restauration Projects" with "Read More" links

### Requirement: CTA banner

The system SHALL render a dark call-to-action banner with a heading and a
blurb.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain the heading "Dare to dream of a modern home"
- **AND** it SHALL show a blurb paragraph

### Requirement: Milestones

The system SHALL render four milestone statistics with numbers and labels.

#### Scenario: Milestone stats

- **GIVEN** the page is rendered
- **WHEN** the milestones section is displayed
- **THEN** it SHALL show "14" Years of Experience, "237" Projects Taken, "11k" Twitter Followers, and "12" Awards Won

### Requirement: Projects section

The system SHALL render a projects section with a heading, a category
filter, and project cards each with a "See Project" link.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain the heading "Projects" and filter buttons "All", "Restaurations", "Buildings", and "Apartments"
- **AND** it SHALL show project cards with titles and "See Project" links

#### Scenario: Filter behaviour

- **GIVEN** the projects section is displayed
- **WHEN** the user presses a category filter
- **THEN** cards outside that category SHALL be hidden and cards inside it SHALL stay visible

### Requirement: Clients strip

The system SHALL render a client logo strip with five brand placeholders.

#### Scenario: Clients content

- **GIVEN** the page is rendered
- **WHEN** the clients section is displayed
- **THEN** it SHALL show five client brand placeholders

### Requirement: Footer

The system SHALL render a footer with social links, link columns, a
newsletter form, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show social links (Pinterest, LinkedIn, Instagram, Facebook, Twitter)
- **AND** it SHALL show link columns (Company, Support, Site Map) and a newsletter input with a subscribe button
- **AND** it SHALL show a copyright line "© 2026 Trestle. All rights reserved."

#### Scenario: Newsletter invalid email

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user types an invalid email and presses subscribe
- **THEN** the form SHALL show an error alert and NOT clear the input

#### Scenario: Newsletter valid email

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user types a valid email and presses subscribe
- **THEN** the form SHALL show a success message and clear the input

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and document metadata carrying the title.

#### Scenario: Full page render

- **GIVEN** the Trestle page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** `metadata.title` SHALL be "Trestle — Architecture Template"

#### Scenario: Anchors resolve

- **GIVEN** the page is rendered
- **WHEN** every in-page anchor (`href^="#"`) is inspected
- **THEN** each target id SHALL exist in the document

### Requirement: Fonts

The system SHALL load the original design's Roboto typeface from Google
Fonts via `<link>` tags in the root layout.

#### Scenario: Roboto stylesheet

- **GIVEN** the root layout is rendered
- **WHEN** the document head is inspected
- **THEN** a Google Fonts stylesheet link for Roboto SHALL be present

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer. The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/trestle/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/trestle/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar shows the site name "Trestle" and links to Home, About us, Services, Portfolio, and Contact; the top bar shows +675 334 567 223
- [x] Hero section — it contains a level-1 heading "Minimalistic Architecture and more"
- [x] Studio section — it contains the heading "We are a creative Architecture Studio"
- [x] Services section — it shows cards titled "Plans and Projects", "Conceptual Architecture", "Apartment Buildings", "Skyscrapers Buildings", "Documentation", and "Restauration Projects" with "Read More" links
- [x] CTA banner — it contains the heading "Dare to dream of a modern home"
- [x] Milestones — it shows "14" Years of Experience, "237" Projects Taken, "11k" Twitter Followers, and "12" Awards Won
- [x] Projects section — it contains the heading "Projects", filter buttons "All", "Restaurations", "Buildings", "Apartments", and project cards with "See Project" links
- [x] Clients strip — it shows five client brand placeholders
- [x] Footer — it shows social links (Pinterest, LinkedIn, Instagram, Facebook, Twitter), the Company/Support/Site Map columns, a newsletter form, and the copyright line
- [x] Page composition — banner/main/contentinfo landmarks, `metadata.title` = "Trestle — Architecture Template", every in-page anchor resolves
- [x] Fonts — the Roboto stylesheet loads from the root layout
