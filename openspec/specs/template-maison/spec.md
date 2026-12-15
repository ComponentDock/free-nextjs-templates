# Template: Maison (Architecture Template)

## Purpose

Maison is a single-page architecture / interior landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the free
"Loaft" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router (static
export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** "Loaft" — architecture / interior template
  (source: https://colorlib.com/wp/template/loaft/ — provenance recorded
  here and in TEMPLATES.md only).
- **Live preview analyzed:** https://preview.colorlib.com/theme/loaft/
  (design cross-checked against the TEMPLATES.md screenshot).
- **Primary porting reference:** the finished React twin
  `/root/free-react-templates/apps/maison` — section-for-section source
  of copy, structure, colours and behaviour.
- **Section order (1:1):** Navbar (Home, Projects, Services, Blog,
  Contact) → Hero (`#home`: "Precise Concept design" eyebrow, "Precise
  Concept design for Posh living" h1 with the highlighted phrase, intro
  paragraph, "Learn More About Precise Design" CTA → `#projects`,
  seeded feature photo) → gold divider band (aria-hidden) → Projects
  (`#projects`: "Here are some of Our Latest Works" + three cards with
  seeded photos, blurbs and "View Details" links) → Services
  (`#services`: "Top Services That We Offers" + three cards — Smart
  Kitchen Setup, Space Planning, Lighting Design — each with a lucide
  glyph and a "View Details" link) → Testimonials (`#testimonials`:
  "What Our Priority Client's Say" + a single quoted figure attributed
  to Olivia Carter) → Counters (aria-label "Project counters": 1990 /
  50+ / 25+ stat tiles) → Blog (`#blog`: "A Glimpse from Our Latest
  Blog" + three cards with date/likes/comments meta, seeded photos) →
  CTA (`#contact`: gold band "Join us today without any hesitation" +
  "Learn More" → `#home`) → Footer (dark band: About Me + four social
  circles, Newsletter with a labelled email form, Follow Me with four
  labelled social links, © 2026 Maison + Component Dock credit).
- **Design tokens (from the reference stylesheet `css/style.css`):**
  - **Gold `#f5ca56`** accents + **`#f8b600`** hover (`brand-dark`).
  - Headings `#222222`; body text `#777777`; light section background
    `#f9f9ff`; dark footer band `#000410`.
  - Square (rounded-none) buttons, uppercase labels.
  - Fonts: **Roboto** (body) + **Rajdhani** (display) via Google Fonts.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/maison-<n>/<w>/<h>`); icons → lucide-react +
  inline SVG brand icons in the footer; Roboto/Rajdhani via Google
  Fonts (`<link>` in the root layout head); no assets copied; the
  newsletter form preventDefaults and clears (no backend). Class-based
  dark mode (`@custom-variant dark`, `.dark` toggled on `<html>` by the
  navbar).

Maison lives in `apps/maison` and uses shared components from
`packages/ui` (`Button`, `ButtonLink`, `cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Maison",
anchor links to the page's sections, a dark-mode toggle, and a mobile
menu that opens and closes.

#### Scenario: Navbar content

- **GIVEN** the Maison page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Maison." linking to `#home`
- **AND** it SHALL show a primary navigation with Home, Projects, Services, Blog, and Contact links
- **AND** it SHALL show a dark-mode toggle button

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
- **THEN** a full-screen mobile menu with the five section links SHALL appear
- **AND** pressing the close button, or choosing a link, SHALL close it

### Requirement: Hero section

The system SHALL render a hero with an eyebrow label, a headline with a
highlighted phrase, an intro paragraph, a CTA, and a feature photo.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Precise Concept design for Posh living" with "Posh living" highlighted in the brand colour
- **AND** it SHALL show the "Precise Concept design" eyebrow, the intro paragraph, and a "Learn More About Precise Design" link to `#projects`

#### Scenario: Hero photo

- **GIVEN** the hero is displayed
- **WHEN** the user views the hero
- **THEN** it SHALL show one seeded placeholder image with the accessible name "Maison featured design"

### Requirement: Divider band

The system SHALL render a solid gold divider band between the hero and
the projects section.

#### Scenario: Divider band

- **GIVEN** the page is rendered
- **WHEN** the band between hero and projects is inspected
- **THEN** it SHALL be a `aria-hidden` decorative element with the brand background class

### Requirement: Projects section

The system SHALL render a projects section with a heading and a
three-card gallery.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section (`#projects`) is displayed
- **THEN** it SHALL contain a heading "Here are some of Our Latest Works"
- **AND** it SHALL show three cards, each with a seeded image whose accessible name is the card title, a blurb, and a "View Details" link

### Requirement: Services section

The system SHALL render a services section with a heading and three
service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL contain a heading "Top Services That We Offers"
- **AND** it SHALL show three cards titled "Smart Kitchen Setup", "Space Planning", and "Lighting Design", each with a decorative icon, a blurb, and a "View Details" link

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and a
single attributed quote.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section (`#testimonials`) is displayed
- **THEN** it SHALL contain a heading "What Our Priority Client's Say"
- **AND** it SHALL show a blockquote containing "beautifully balanced" with the figcaption "Olivia Carter — Homeowner"

### Requirement: Counters section

The system SHALL render a counters band with three statistic tiles.

#### Scenario: Counters content

- **GIVEN** the page is rendered
- **WHEN** the counters band is displayed
- **THEN** it SHALL show the values 1990, 50+, and 25+ with the labels "Projects done", "Expert Members", and "Achievements"
- **AND** the band SHALL be labelled "Project counters" as a region

### Requirement: Blog section

The system SHALL render a blog section with a heading and three post
cards carrying meta information.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section (`#blog`) is displayed
- **THEN** it SHALL contain a heading "A Glimpse from Our Latest Blog"
- **AND** it SHALL show three cards, each with a seeded image, the meta line "Maison Studio on 29th Oct, 2018", "121 Likes", "05 Comments", a title, and a blurb

### Requirement: CTA section

The system SHALL render a gold call-to-action band with a headline and
a button linking back to the hero.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section (`#contact`) is displayed
- **THEN** it SHALL contain a heading "Join us today without any hesitation"
- **AND** it SHALL show a "Learn More" link to `#home`

### Requirement: Footer

The system SHALL render a dark footer with an about column, a
newsletter form, a follow column, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the columns "About Me", "Newsletter", and "Follow Me"
- **AND** it SHALL show four labelled social links (Facebook, X, LinkedIn, Instagram) in each social group
- **AND** it SHALL show the copyright line "© 2026 Maison. All rights reserved."

#### Scenario: Newsletter submit

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user types an email and presses Subscribe
- **THEN** the form SHALL submit without a page reload
- **AND** the email input SHALL be cleared

### Requirement: Metadata and Google Fonts

The system SHALL set the document title through the App Router
`metadata` export (not runtime `document.title`) and load Roboto and
Rajdhani from Google Fonts via stylesheet links in the root layout.

#### Scenario: Metadata export

- **GIVEN** the app is built
- **WHEN** the root layout module is evaluated
- **THEN** `metadata.title` SHALL be "Maison — Architecture Template"
- **AND** `metadata.description` SHALL describe the template and name Next.js

#### Scenario: Font stylesheet

- **GIVEN** the root layout is rendered
- **WHEN** the head is inspected
- **THEN** it SHALL contain a `fonts.googleapis.com/css2` stylesheet link for Roboto (`Roboto:wght@300;400;500;700`) and Rajdhani (`Rajdhani:wght@500;600;700`) with `display=swap`, preceded by preconnect hints

### Requirement: Page composition

The system SHALL compose all sections on one statically exported page
with correct landmarks, section order, and resolvable in-page anchors.

#### Scenario: Landmarks and order

- **GIVEN** the Maison page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL sit in the banner landmark, all bands in a single main landmark, and the footer in the contentinfo landmark
- **AND** the sections inside main SHALL appear in the order `home`, `projects`, `services`, `testimonials`, unlabelled counters, `blog`, `contact`

#### Scenario: Anchor sweep

- **GIVEN** the rendered page
- **WHEN** every `href^="#"` anchor is collected
- **THEN** each anchor's target id SHALL exist as an element on the page

### Requirement: Accessibility

The interactive controls SHALL be keyboard-reachable and labelled, form
fields SHALL have programmatic labels, and decorative images SHALL be
hidden from assistive technology.

#### Scenario: Control labelling

- **GIVEN** the page is rendered
- **WHEN** the interactive controls are inspected
- **THEN** the menu and toggle buttons SHALL carry accessible names (Open menu, Close menu, Dark mode / Light mode)
- **AND** the newsletter input SHALL have a label and the primary navigation SHALL be a labelled `navigation` landmark

#### Scenario: Image alternatives

- **GIVEN** the page is rendered
- **WHEN** images are inspected
- **THEN** content images SHALL carry meaningful `alt` text and decorative images SHALL use an empty `alt` or `aria-hidden`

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
under `apps/maison/` may contain the source site's name, a colorlib.com
URL, or the source template's own name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
TEMPLATES.md and the commit text; where the source paints its own credit
line, the recreation SHALL credit Component Dock instead. Words such as
"Architecture"/"Interior Design" and the card title "Loft Renovation for
Posh Living" in visible copy are content describing the design, not
provenance references.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/maison/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Maison.", five section links, dark-mode toggle with unmount cleanup, open/close mobile menu
- [x] Hero section — level-1 heading "Precise Concept design for Posh living", eyebrow, intro paragraph, "Learn More About Precise Design" CTA to `#projects`, seeded photo with accessible name
- [x] Divider band — decorative aria-hidden gold band between hero and projects
- [x] Projects section — heading "Here are some of Our Latest Works" and three captioned cards with seeded photos and View Details links
- [x] Services section — heading "Top Services That We Offers" and three cards with icons and View Details links
- [x] Testimonials section — heading and attributed "beautifully balanced" quote
- [x] Counters section — labelled region with 1990 / 50+ / 25+ stat tiles
- [x] Blog section — heading and three cards with meta, seeded photos, titles, blurbs
- [x] CTA section — heading and "Learn More" link to `#home`
- [x] Footer — About Me / Newsletter / Follow Me columns, newsletter submit clears the input, social links, copyright
- [x] Metadata — `metadata.title` "Maison — Architecture Template"; Roboto + Rajdhani stylesheet + preconnects in the layout head
- [x] Page composition — banner/main/contentinfo landmarks, section order home → projects → services → testimonials → counters → blog → contact, every in-page anchor resolves
- [x] Accessibility — labelled controls and input, labelled primary navigation, content/decorative alt handling
