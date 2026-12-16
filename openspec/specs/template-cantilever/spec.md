# Template: Cantilever (Architecture Template)

## Purpose

Cantilever is a single-page architecture landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the free
"Maxitechture" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router (static
export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** "Maxitechture" — architecture template
  (source: https://colorlib.com/wp/template/maxitechture/ — provenance
  recorded here and in TEMPLATES.md only).
- **Live preview analyzed:** https://preview.colorlib.com/theme/maxitechture/
  (design cross-checked against the TEMPLATES.md screenshot).
- **Primary porting reference:** the finished React twin
  `/root/free-react-templates/apps/cantilever` — section-for-section
  source of copy, structure, colours and behaviour.
- **Section order (1:1):** Navbar (sticky bar, "Cantilever." logo to
  `#home`, left links Home / About / Work, right links Services / Blog /
  Contact, lime-outlined dark-mode toggle, full-screen mobile menu) →
  Hero (`#home`: full-bleed seeded cover photo over charcoal, uppercase
  h1 "Precise concept design for stylish living", subtext, lime "Get
  Started" button to `#contact`) → Welcome/About (`#about`: light band,
  split layout — seeded studio photo left, eyebrow "Welcome to
  Cantilever", h2 "Precise concept design for unique stylish living
  alone", two paragraphs, "More About Us" button to `#services`) →
  Services (`#services`: "What we offer to our clients" — three icon
  cards, Architecture / Interior Design / Concept Design, each with a
  blurb and "View Details" link) → Projects (`#projects`: "Our Recent
  Completed Projects" + subtext + six seeded photo cards with captions
  and "View Details" links) → Testimonials (`#testimonials`: "What
  Customer Say About Us" — five-star rating, quote carousel attributed
  to Mark Alviro Wiens, previous/next controls and three dots with
  wrap-around) → Client logos (`aria-label="Trusted by"` strip: Vantage,
  Northline, Arclight, Forma, Kestrel) → Blog (`#blog`: "Recent From Our
  Blog" + subtext + three dated post cards with lime tags) → Footer
  (`id="contact"` on charcoal: About Me blurb, Newsletter email form
  with Send button that clears on submit, Follow Me social circles
  (Facebook, X, Instagram, LinkedIn — inline SVG), © 2026 Cantilever +
  Component Dock credit).
- **Design tokens (from the reference stylesheet `css/style.css`):**
  - **Lime `#a7cb00`** accents (buttons, tags, logo dot, links) +
    **`#8fae00`** hover (`brand-dark`).
  - Headings `#222222`; body text `#777777`; light section background
    `#f9f9ff`; charcoal bands `#1f1f1f`.
  - Fonts: **Roboto** (body) + **Heebo** (display) via Google Fonts
    `<link>` in the root layout.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/cantilever-<n>/<w>/<h>`); icons → lucide-react
  (Menu, X, Building2, Compass, Sofa, ChevronLeft, ChevronRight, Star,
  Send); brand socials → inline SVG (`BrandIcon`); fonts via Google
  Fonts `<link>` tags; no assets copied. The testimonial carousel is a
  client component with prev/next + dot controls; the newsletter form
  preventDefaults and clears (no backend). Class-based dark mode
  (`@custom-variant dark`, `.dark` toggled on `<html>` by the navbar,
  removed again on unmount).

Cantilever lives in `apps/cantilever` and uses shared components from
`packages/ui` (`Button`, `ButtonLink`, `cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Cantilever", anchor links to the page's sections, a dark-mode toggle,
and a mobile menu that opens and closes.

#### Scenario: Navbar content

- **GIVEN** the Cantilever page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Cantilever" linking to `#home`
- **AND** the left navigation SHALL show Home, About, Work and the right navigation Services, Blog, Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle label SHALL reflect the current mode ("Dark mode" / "Light mode")

#### Scenario: Dark mode cleanup on unmount

- **GIVEN** the dark class is active on the document root
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the open-menu button
- **THEN** a full-screen mobile menu with all six section links SHALL appear
- **AND** pressing the close button, or choosing a link, SHALL close it

### Requirement: Hero section

The system SHALL render a full-width hero with a level-1 headline, a
subtext, and a "Get Started" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Precise concept design for stylish living"
- **AND** it SHALL show a subtext paragraph and a "Get Started" link to `#contact`
- **AND** it SHALL show a seeded cover photo behind the copy

### Requirement: Welcome (About) section

The system SHALL render a welcome section with an eyebrow heading, a
headline, two paragraphs, and a "More About Us" button.

#### Scenario: Welcome content

- **GIVEN** the page is rendered
- **WHEN** the welcome section is displayed
- **THEN** it SHALL show the eyebrow "Welcome to Cantilever"
- **AND** it SHALL show the headline "Precise concept design for unique stylish living alone"
- **AND** it SHALL show two blurb paragraphs and a "More About Us" button to `#services`
- **AND** it SHALL show a seeded studio photo

### Requirement: Services section

The system SHALL render a services section with a heading and at least
three service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "What we offer to our clients"
- **AND** it SHALL show three service cards titled Architecture, Interior Design, and Concept Design, each with an icon, a blurb, and a "View Details" link

### Requirement: Projects section

The system SHALL render a projects section with a heading and a project
gallery of at least six cards.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain a heading "Our Recent Completed Projects"
- **AND** it SHALL show at least six project cards with seeded images, captions, and "View Details" links

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading, a star
rating, and a rotating quote carousel.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Customer Say About Us"
- **AND** it SHALL show a five-star rating and a quote with an author name (Mark Alviro Wiens) and role

#### Scenario: Quote navigation

- **GIVEN** the testimonial carousel is displayed
- **WHEN** the user activates the next/previous controls or a dot
- **THEN** the visible quote SHALL change, wrapping around the three quotes in both directions

### Requirement: Client logos section

The system SHALL render a client logos strip between the testimonials
and blog bands.

#### Scenario: Client logos content

- **GIVEN** the page is rendered
- **WHEN** the client logos section is displayed
- **THEN** it SHALL show at least four client logo names in a region labelled "Trusted by"

### Requirement: Blog section

The system SHALL render a blog section with a heading and at least
three post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Recent From Our Blog"
- **AND** it SHALL show at least three post cards, each with a tag, a title, an excerpt, and a date

### Requirement: Footer

The system SHALL render a footer with an About Me column, a Newsletter
form, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show the "About Me", "Newsletter", and "Follow Me" columns
- **AND** it SHALL show social links labelled Facebook, X, Instagram, and LinkedIn
- **AND** it SHALL show the copyright line "© 2026 Cantilever. All rights reserved."

#### Scenario: Newsletter form

- **GIVEN** the footer is displayed
- **WHEN** the user types an email and presses the subscribe button
- **THEN** the form SHALL submit without a page reload and the input SHALL be cleared

### Requirement: Document metadata

The system SHALL set the document title through the App Router
`metadata` export.

#### Scenario: Page title

- **GIVEN** the app is built
- **WHEN** the exported HTML is inspected
- **THEN** the document title SHALL be "Cantilever — Architecture Template"
- **AND** the metadata description SHALL say the template is built with Next.js

### Requirement: Google Fonts

The system SHALL load the Roboto and Heebo typefaces from Google Fonts
in the root layout head.

#### Scenario: Font stylesheet

- **GIVEN** the root layout is rendered
- **WHEN** the document head is inspected
- **THEN** it SHALL contain a `fonts.googleapis.com/css2` stylesheet link requesting `Roboto` weights 300–700 and `Heebo` weights 400–700 with `display=swap`
- **AND** it SHALL preconnect to `fonts.googleapis.com` and `fonts.gstatic.com`

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner,
main, and contentinfo landmarks, and every in-page anchor SHALL
resolve.

#### Scenario: Landmarks and title

- **GIVEN** the Cantilever page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be in the banner landmark, all bands in the main landmark, and the footer in the contentinfo landmark
- **AND** there SHALL be exactly one level-1 heading

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside `main` are listed in document order
- **THEN** their ids SHALL be home, about, services, projects, testimonials, blog — with the id-less "Trusted by" client strip between testimonials and blog

#### Scenario: Anchor sweep

- **GIVEN** the page is rendered
- **WHEN** every `href^="#"` anchor is inspected
- **THEN** each fragment SHALL match the id of an element on the page

### Requirement: Accessibility

The interactive controls SHALL be keyboard-reachable and labelled, form
fields SHALL have programmatic labels, and images SHALL carry
alternatives.

#### Scenario: Control labelling

- **GIVEN** the page is rendered
- **WHEN** the interactive controls are inspected
- **THEN** the menu, toggle and carousel buttons SHALL carry accessible names (Open menu, Close menu, Dark mode / Light mode, Previous/Next quote, Go to quote N, Subscribe to newsletter)
- **AND** the newsletter input SHALL have a label and the navigations SHALL be labelled `navigation` landmarks

#### Scenario: Image alternatives

- **GIVEN** the page is rendered
- **WHEN** images are inspected
- **THEN** content images SHALL carry meaningful `alt` text and decorative icons SHALL be `aria-hidden`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer. The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/cantilever/` may contain the source site's name, a
colorlib.com URL, or the source template's own name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only in
this spec, TEMPLATES.md and the commit text; where the source paints
its own credit line, the recreation SHALL credit Component Dock instead.
Words such as "Architecture", "Architect" and "Interior" in visible copy
are content describing the design, not provenance references.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/cantilever/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Cantilever.", six section links split left/right, dark-mode toggle with unmount cleanup, open/close mobile menu
- [x] Hero section — level-1 heading "Precise concept design for stylish living", subtext, "Get Started" CTA to `#contact`, seeded cover photo
- [x] Welcome (About) section — eyebrow "Welcome to Cantilever", headline "Precise concept design for unique stylish living alone", two blurbs, "More About Us" button, seeded photo
- [x] Services section — heading "What we offer to our clients" and three titled cards (Architecture, Interior Design, Concept Design) with icons, blurbs, "View Details" links
- [x] Projects section — heading "Our Recent Completed Projects", six captioned cards with seeded photos and "View Details" links
- [x] Testimonials section — heading "What Customer Say About Us", five-star rating, Mark Alviro Wiens quote with wrap-around prev/next controls and dots
- [x] Client logos section — "Trusted by" region with five client names between testimonials and blog
- [x] Blog section — heading "Recent From Our Blog", three dated cards with tags and excerpts
- [x] Footer — About Me / Newsletter / Follow Me columns, newsletter submit clears the input, four labelled social links, copyright "© 2026 Cantilever. All rights reserved."
- [x] Metadata — `metadata.title` "Cantilever — Architecture Template", description mentions Next.js
- [x] Google Fonts — Roboto 300–700 + Heebo 400–700 `display=swap` stylesheet and both preconnects in the layout head
- [x] Page composition — banner/main/contentinfo landmarks, one level-1 heading, section order home → about → services → projects → testimonials → (Trusted by) → blog, every in-page anchor resolves
- [x] Accessibility — labelled menu/toggle/carousel/subscribe controls, labelled newsletter input, labelled navigation landmarks, image alternatives
