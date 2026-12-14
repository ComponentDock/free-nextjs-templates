# Template: Atrium (Architecture Template)

## Purpose

Atrium is a single-page architecture & interior design agency landing
template in the free-nextjs-templates monorepo. It is a Next.js App Router
recreation of the same free "Ararat" website template design that the React
pipeline (`/root/free-react-templates`) already recreated faithfully (see
TEMPLATES.md), built under a **different name** with the monorepo stack:
Next.js App Router + React 19 + Tailwind CSS 4 + TypeScript + static export.

## Design reference (replication findings)

- **Original:** free "Ararat" website template (source link in TEMPLATES.md).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/atrium` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), converting Vite/React
  Router conventions to Next App Router conventions (`metadata` instead of a
  `document.title` effect, `'use client'` only where state lives, static
  export valid).
- **Secondary reference:** the live preview
  (`https://preview.colorlib.com/theme/ararat/`) and the TEMPLATES.md
  screenshot (`ararat-free-template.jpg`): white fixed header, serif
  wordmark, ghost buttons, skyscraper hero photo, white about section.
- **Section order (1:1):** Header (logo + centered nav + GET IN TOUCH
  button + dark toggle) → Hero ("We Design Your Space" + See Our Projects,
  over photo) → About ("About Us — Architectural plan design and build" +
  list + "25 Years of Experience" badge on the image) → Services ("Make
  Your Dream with Us": Interior, Exterior, Bridge) → Projects ("Project
  view — Our Latest Projects": 4 alternating rows with location, name,
  blurb, View More) → Testimonials (3 quotes + authors on photo background)
  → Contact ("Contact Us — Send your message" + email/subject/message form)
  → Footer (dark: "Do You Have Any Project or Query?" CTA + logo, social
  circles, Navigation/Services link columns, copyright).
- **Design tokens:** primary accent orange `#ff5e13` (hover `#e04e0a`);
  dark ink `#131313`; light tint `#f9f9ff`; grays `#808080` (mist),
  `#9e9e9e` (fog), `#c9c9c9` (line); green list bullets `#02c856`.
  Fonts: **Roboto** (headings, nav, buttons) + **Playfair Display**
  (serif wordmark, quotes, body) via Google Fonts `<link>` tags in the root
  layout. Buttons: white bg, 1px `#131313` border, uppercase, letter-spacing
  ~0.2em, hover fills black; over photos transparent with white border.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/atrium-<n>/<w>/<h>`); icons → lucide-react + inline
  SVG brand icons; the contact form prevents default (no backend); the
  original typo "Architechtural" corrected to "Architectural"; "Do youn"
  corrected to "Do you"; no assets copied.

Atrium lives in `apps/atrium` and uses shared components from `packages/ui`
(ButtonLink, cn). It is a single static page (`output: 'export'`), so there
are no dynamic routes or server-only APIs.

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                  |
| --------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#ff5e13` | live sheet paints it ×20 — `background` on `.genric-btn.primary`; style.css (55,197 B, sha256 b69ce363fdd6) · <https://preview.colorlib.com/theme/ararat/> |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
live-sheet evidence. The React recreation measured the same value from its
stylesheet and this port inherits it (`--color-brand: #ff5e13`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Atrium", anchor links to the page's sections, a "Get in touch" button, a
dark-mode toggle button, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Atrium page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Atrium" and links to Home, About, Services, Projects, and Contact
- **AND** the navbar SHALL show a "Get in touch" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the `.dark` class SHALL be removed again when the navbar unmounts

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the "Open menu" button
- **THEN** a mobile menu SHALL open with the section links and a "Get in touch" button
- **AND** choosing a link or pressing "Close menu" SHALL close it again

### Requirement: Hero section

The system SHALL render a full-width hero over a photo with a headline, a
blurb, and a "See Our Projects" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "We Design Your Space"
- **AND** it SHALL show a blurb and a "See Our Projects" button linking to `#projects`

### Requirement: About section

The system SHALL render an about section with a heading "Architectural Plan
Design and Build", a blurb, a bulleted list, an "About Us" button, and a
"25 Years of Experience" badge over the section image.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "Architectural Plan Design and Build"
- **AND** it SHALL show a blurb, a bulleted list, an "About Us" button, and a "25 Years of Experience" badge

### Requirement: Services section

The system SHALL render a services section with a heading "Make Your Dream
with Us" and three service cards (Interior, Exterior, Bridge).

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Make Your Dream with Us"
- **AND** it SHALL show three service cards titled "Interior", "Exterior", and "Bridge", each with an image and a blurb

### Requirement: Projects section

The system SHALL render a projects section with a heading "Our Latest
Projects" and four project rows (location, name, blurb, "View More" link).

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain a heading "Our Latest Projects"
- **AND** it SHALL show four projects: "Abahoni Building" (Dubai, UAE), "MR Kholifa Tower" (Dhaka, Bangladesh), "Galoni Plan & Design" (Dubai, UAE), and "Hiclick Mirror Design" (Dhaka, Bangladesh)
- **AND** each project SHALL show a "View More" link

### Requirement: Testimonials section

The system SHALL render a testimonials section with three quotes, each with
an author name and the author's role.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show three blockquotes, each with an author name and a role

### Requirement: Contact section

The system SHALL render a contact section with a heading "Send Your
Message" and a form with email, subject, and message fields and a
"Send Us" button.

#### Scenario: Contact form

- **GIVEN** the contact section is displayed
- **WHEN** the user fills the email, subject, and message fields and submits the form
- **THEN** the form SHALL prevent default submission (no backend)
- **AND** a success message SHALL be shown

### Requirement: Footer

The system SHALL render a footer with a "Do You Have Any Project or
Query?" call-to-action, social links, link columns, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a "Do You Have Any Project or Query?" heading and a "Contact Us" button
- **AND** it SHALL show social links (Twitter, Instagram, Facebook, LinkedIn)
- **AND** it SHALL show link columns (Navigation, Services) and a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner,
main, and contentinfo landmark, a document title delivered through the Next
metadata API, and no unresolvable in-page anchor.

#### Scenario: Full page render

- **GIVEN** the Atrium page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** exactly one banner, one main, one contentinfo, and one level-1 heading SHALL be present

#### Scenario: Document title

- **GIVEN** the root layout is rendered
- **WHEN** it exports its metadata
- **THEN** `metadata.title` SHALL be "Atrium — Architecture Template"

#### Scenario: Anchor sweep

- **GIVEN** the page is rendered
- **WHEN** every `href^="#"` anchor on the page is inspected
- **THEN** each anchor's target id SHALL exist as an element id on the page

### Requirement: Fonts

The system SHALL load the Roboto and Playfair Display Google Fonts
stylesheets from the root layout's `<head>`.

#### Scenario: Stylesheets

- **GIVEN** the root layout is rendered
- **WHEN** the document head is inspected
- **THEN** a `fonts.googleapis.com/css2` stylesheet SHALL be present requesting Roboto and Playfair Display

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/atrium/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/atrium/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar shows the site name "Atrium" and links to Home, About, Services, Projects, and Contact
- [x] Hero section — it contains a level-1 heading "We Design Your Space"
- [x] About section — it contains a heading "Architectural Plan Design and Build"
- [x] Services section — it contains a heading "Make Your Dream with Us"
- [x] Projects section — it contains a heading "Our Latest Projects"
- [x] Testimonials section — three blockquotes with author names and roles
- [x] Contact section — the form prevents default submission (no backend) and shows a success message
- [x] Footer — it shows a "Do You Have Any Project or Query?" heading and a "Contact Us" button
- [x] Page composition — banner/main/contentinfo landmarks, one level-1 heading, `metadata.title` = "Atrium — Architecture Template", every in-page anchor resolves
- [x] Fonts — Roboto and Playfair Display stylesheets load from the root layout
