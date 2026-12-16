# Template: Lintel (Architecture Template)

## Purpose

Lintel is a single-page architecture / interior landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the free
"Marga" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router (static
export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** "Marga" — architecture template
  (source: https://colorlib.com/wp/template/marga/ — provenance recorded
  here and in TEMPLATES.md only).
- **Live preview analyzed:** https://preview.colorlib.com/theme/marga/
  (design cross-checked against the TEMPLATES.md screenshot).
- **Primary porting reference:** the finished React twin
  `/root/free-react-templates/apps/lintel` — section-for-section source
  of copy, structure, colours and behaviour.
- **Section order (1:1):** Navbar (white bar, centred "Lintel." logo,
  links split left Home / Projects / Services and right About / Blog /
  Contact, dark-mode toggle, full-screen mobile menu) → Hero (`#home`:
  3-slide carousel over full-width cover photos, each slide a white
  centred card with an uppercase h1 — "We Are Specialist In The Field of
  Architect", "Design That Makes You Feel At Home", "Ready To Start Your
  Home" — a subtext and a teal "Contact Us" button → `#contact`, plus
  previous/next controls and slide dots) → About (`#about`: light band,
  split layout — white text box "Welcome To Our Company", two
  paragraphs, founder signature "Bruce Smith — Founder, CEO" + a 3-image
  carousel with controls and dots) → Services (`#services`: "What We Do"
  - six icon cards — Creative Stairs, Kitchen Design, Lamp Decoration,
    Interior Blueprint, Dinning Table, Modern Design — each with an icon,
    title link and blurb) → Projects (`#projects`: "Our Projects" +
    "View All Projects" link + four media cards ("Downside Up House",
    "Melbourne, Australia") in a 2×2 grid with alternating aspect ratios)
    → Testimonials (`#testimonials`: centred quote carousel — quote icon,
    text, "Mike Dorney — CEO and Co-Founder" — with prev/next controls and
    dots, wrap-around) → Blog (`#blog`: "Blog and Updates" + subtext + four
    post cards (date meta, title, "Read More" link)) → Footer
    (`id="contact"`: About Us blurb, Features link list, "Subscribe to
    Newsletter" email form with Subscribe button, "Follow Us" social
    circles, © 2026 Lintel + Component Dock credit).
- **Design tokens (from the reference stylesheet `css/style.css`):**
  - **Teal `#43ab92`** accents (buttons, nav accents, logo) +
    **`#36907b`** hover (`brand-dark`).
  - Headings `#212529`; body text `#666666`; light section background
    `#f8f9fa`; footer band `#c9ccd4`; dark slate accent `#364d59`.
  - Square (rounded-none) buttons, uppercase 12px bold links.
  - Font: **DM Sans** (Google Fonts) for body and display.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/lintel-<n>/<w>/<h>`); icons → lucide-react
  (Layers, ChefHat, Lamp, PencilRuler, UtensilsCrossed, Palette); brand
  socials → inline SVG (`BrandIcon`); DM Sans via Google Fonts (`<link>`
  in the root layout head); no assets copied. The hero, about and
  testimonial carousels are client components with prev/next + dot
  controls; the newsletter form preventDefaults and clears (no backend).
  Class-based dark mode (`@custom-variant dark`, `.dark` toggled on
  `<html>` by the navbar).

Lintel lives in `apps/lintel` and uses shared components from
`packages/ui` (`Button`, `ButtonLink`, `cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Lintel",
anchor links to the page's sections, a dark-mode toggle, and a mobile
menu that opens and closes.

#### Scenario: Navbar content

- **GIVEN** the Lintel page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Lintel." linking to `#home`
- **AND** the left navigation SHALL show Home, Projects, Services and the right navigation About, Blog, Contact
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

### Requirement: Hero carousel

The system SHALL render a full-width hero carousel with three slides,
each with a headline, subtext, and a "Contact Us" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a level-1 heading and a "Contact Us" link to `#contact`
- **AND** it SHALL show previous/next carousel controls and three slide dots

#### Scenario: Slide navigation

- **GIVEN** the hero carousel is displayed
- **WHEN** the user activates the next control
- **THEN** the carousel SHALL advance to the following slide headline
- **AND** activating next from the last slide SHALL wrap to the first, and a dot SHALL jump to its slide

### Requirement: About section

The system SHALL render an about section with a heading, a blurb, a
founder signature block, and a three-image carousel.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain the heading "Welcome To Our Company"
- **AND** it SHALL show two blurb paragraphs and the founder signature "Bruce Smith — Founder, CEO"

#### Scenario: About photo carousel

- **GIVEN** the about section is displayed
- **WHEN** the user activates the next/previous controls or a dot
- **THEN** the visible photo SHALL change, wrapping around the three seeded photos

### Requirement: Services section

The system SHALL render a services section with a heading and six
service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain the heading "What We Do"
- **AND** it SHALL show six service cards titled Creative Stairs, Kitchen Design, Lamp Decoration, Interior Blueprint, Dinning Table, and Modern Design, each with an icon and a blurb

### Requirement: Projects section

The system SHALL render a projects section with a heading, a "View All
Projects" link, and a project gallery.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain the heading "Our Projects" and a "View All Projects" link
- **AND** it SHALL show four project cards, each with a seeded photo, the title "Downside Up House", and the location "Melbourne, Australia"

### Requirement: Testimonials section

The system SHALL render a testimonials section with a quote carousel.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show a quotation and an attribution (name and role)
- **AND** it SHALL show previous/next controls and three quote dots

#### Scenario: Quote navigation

- **GIVEN** the testimonial carousel is displayed
- **WHEN** the user activates the next/previous controls or a dot
- **THEN** the visible quote SHALL change, wrapping around the three quotes

### Requirement: Blog section

The system SHALL render a blog section with a heading, a subtext, and
post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain the heading "Blog and Updates" and the subtext paragraph
- **AND** it SHALL show four post cards, each with the date "September 30, 2019", a title, and a "Read More" link

### Requirement: Footer

The system SHALL render a footer with an about blurb, a features link
list, a newsletter form, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** it SHALL show the "About Us" blurb, the "Features" link list, the "Subscribe to Newsletter" and "Follow Us" columns, and the copyright line "© 2026 Lintel. All rights reserved."
- **AND** it SHALL show social links labelled Facebook, X, Instagram, and LinkedIn

#### Scenario: Newsletter form

- **GIVEN** the footer is displayed
- **WHEN** the user types an email and presses Subscribe
- **THEN** the form SHALL submit without a page reload and the input SHALL be cleared

### Requirement: Document metadata

The system SHALL set the document title through the App Router
`metadata` export.

#### Scenario: Page title

- **GIVEN** the app is built
- **WHEN** the exported HTML is inspected
- **THEN** the document title SHALL be "Lintel — Architecture Template"
- **AND** the metadata description SHALL say the template is built with Next.js

### Requirement: Google Fonts

The system SHALL load the DM Sans typeface from Google Fonts in the
root layout head.

#### Scenario: Font stylesheet

- **GIVEN** the root layout is rendered
- **WHEN** the document head is inspected
- **THEN** it SHALL contain a `fonts.googleapis.com/css2` stylesheet link requesting `DM Sans` weights 300–700 with `display=swap`
- **AND** it SHALL preconnect to `fonts.googleapis.com` and `fonts.gstatic.com`

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner,
main, and contentinfo landmarks, and every in-page anchor SHALL resolve.

#### Scenario: Landmarks and title

- **GIVEN** the Lintel page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be in the banner landmark, all bands in the main landmark, and the footer in the contentinfo landmark
- **AND** there SHALL be exactly one level-1 heading

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside `main` are listed in document order
- **THEN** their ids SHALL be home, about, services, projects, testimonials, blog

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
- **THEN** the menu, toggle and carousel buttons SHALL carry accessible names (Open menu, Close menu, Dark mode / Light mode, Previous/Next slide, Go to slide N, …)
- **AND** the newsletter input SHALL have a label and the primary navigation SHALL be labelled `navigation` landmarks

#### Scenario: Image alternatives

- **GIVEN** the page is rendered
- **WHEN** images are inspected
- **THEN** content images SHALL carry meaningful `alt` text and non-active carousel slides SHALL be `aria-hidden`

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
under `apps/lintel/` may contain the source site's name, a colorlib.com
URL, or the source template's own name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
TEMPLATES.md and the commit text; where the source paints its own credit
line, the recreation SHALL credit Component Dock instead. Words such as
"Architect"/"Architecture" and "Interior" in visible copy are content
describing the design, not provenance references.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/lintel/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Lintel.", six section links split left/right, dark-mode toggle with unmount cleanup, open/close mobile menu
- [x] Hero carousel — level-1 heading per slide, "Contact Us" CTA to `#contact`, prev/next controls, three dots with wrap-around
- [x] About section — heading "Welcome To Our Company", two blurbs, "Bruce Smith — Founder, CEO" signature, three-photo carousel with wrap-around
- [x] Services section — heading "What We Do" and six titled cards with icons and blurbs
- [x] Projects section — heading "Our Projects", "View All Projects" link, four captioned cards with seeded photos
- [x] Testimonials section — quotation with name/role attribution, prev/next controls and three dots with wrap-around
- [x] Blog section — heading "Blog and Updates", subtext, four dated cards with "Read More" links
- [x] Footer — About Us / Features / Subscribe to Newsletter / Follow Us columns, newsletter submit clears the input, four labelled social links, copyright
- [x] Metadata — `metadata.title` "Lintel — Architecture Template", description mentions Next.js
- [x] Google Fonts — DM Sans 300–700 `display=swap` stylesheet + both preconnects in the layout head
- [x] Page composition — banner/main/contentinfo landmarks, one level-1 heading, section order home → about → services → projects → testimonials → blog, every in-page anchor resolves
- [x] Accessibility — labelled menu/toggle/carousel controls, labelled newsletter input, labelled navigation landmarks, image alternatives
