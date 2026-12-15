# Template: Villa (Interior Design Template)

## Purpose

Villa is a single-page interior design / architecture landing template in
the free-nextjs-templates monorepo. It is a Next.js recreation of the free
"Layal" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router (static
export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** "Layal" — interior design / architecture template
  (source: https://colorlib.com/wp/template/layal/ — provenance recorded
  here and in TEMPLATES.md only).
- **Live preview analyzed:** https://preview.colorlib.com/theme/layal/
  (full rendered DOM + `css/main.css` extracted). The TEMPLATES.md
  screenshot is the visual reference; the design below is reconstructed
  from the DOM structure and CSS tokens.
- **Primary porting reference:** the finished React twin
  `/root/free-react-templates/apps/villa` — section-for-section source
  of copy, structure, colours and behaviour.
- **Section order (1:1):** Navbar (Home, About, Services, Projects,
  Contact) → Hero (`#home`: "Villa Interior Studio" eyebrow, "Design with
  love" h1, intro paragraph, `Get Started` pill CTA, rounded feature
  photo) → Features (`#about`: black band, numbered steps 01/02/03
  "Becoming A Dvd Repair Expert Online" with lorem blurbs + a
  gradient panel with a `Lightbulb` glyph) → Services (`#services`: "Our
  Offred Services" + two "Reasons To Choose Notebook" cards, each with a
  `Learn More` link → `#contact`) → Projects (`#projects`: "Our latest
  Projects" gallery on a photo band under a `black/80` overlay, three
  "Download Free Song For Ipod" cards) → Newsletter (`#contact`:
  "Subscribe Us" email band with validation) → Footer (Top Products,
  Company, Support, Quick Contact columns + four social circles +
  copyright).
- **Design tokens (from `css/main.css`):**
  - **Sky blue `#77d5f7`** accents + **indigo `#3c50ca`** for buttons /
    hover (`brand-dark`).
  - Light backgrounds `#f9f9ff`; body text `#777777`; headings
    `#222222`; feature band black `#000`; project band photo with a
    `rgba(0,0,0,0.8)` overlay.
  - Pill radius on buttons, uppercase labels.
  - Font: **Poppins** (Google Fonts) for both body and display.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/villa-<n>/<w>/<h>`); icons → lucide-react +
  inline SVG brand icons in the footer; Poppins via Google Fonts
  (`<link>` in the root layout head); no assets copied; forms prevent
  default (no backend). Class-based dark mode (`@custom-variant dark`,
  `.dark` toggled on `<html>` by the navbar).

Villa lives in `apps/villa` and uses shared components from
`packages/ui` (`Button`, `ButtonLink`, `cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Villa",
anchor links to the page's sections, a dark-mode toggle, and a mobile
menu that opens and closes.

#### Scenario: Navbar content

- **GIVEN** the Villa page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Villa." linking to `#home`
- **AND** it SHALL show a primary navigation with Home, About, Services, Projects, and Contact links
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
highlighted word, an intro paragraph, a CTA, and a rounded feature photo.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Design with love" with "love" highlighted in the brand colour
- **AND** it SHALL show the "Villa Interior Studio" eyebrow, the intro paragraph, and a `Get Started` button CTA

#### Scenario: Hero photo

- **GIVEN** the hero is displayed
- **WHEN** the user views the hero
- **THEN** it SHALL show one seeded placeholder image with the accessible name "Villa featured design"

### Requirement: Features section

The system SHALL render a features section on a dark band with numbered
steps and a gradient icon panel.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section (`#about`) is displayed
- **THEN** it SHALL show three numbered steps (01, 02, 03) titled "Becoming A Dvd Repair Expert Online" each with a blurb
- **AND** it SHALL show a gradient panel containing a decorative lightbulb icon

### Requirement: Services section

The system SHALL render a services section with a heading and two
service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL contain a heading "Our Offred Services"
- **AND** it SHALL show two cards titled "Reasons To Choose Notebook", each with a blurb and a `Learn More` link to `#contact`

### Requirement: Projects section

The system SHALL render a projects section with a heading and a
three-card gallery over a photo band.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section (`#projects`) is displayed
- **THEN** it SHALL contain a heading "Our latest Projects"
- **AND** it SHALL show three cards titled "Download Free Song For Ipod", each with a seeded image, a blurb, and a dark overlay over a seeded background photo

### Requirement: Newsletter section

The system SHALL render a newsletter band with an email input, client-side
validation, and a success state that replaces the form.

#### Scenario: Newsletter content

- **GIVEN** the page is rendered
- **WHEN** the newsletter section (`#contact`) is displayed
- **THEN** it SHALL show the heading "Subscribe Us", the blurb "We won't send any kind of spam", a labelled email input, and a `Get Started` submit button

#### Scenario: Invalid email error

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an empty or malformed email
- **THEN** an error message SHALL appear in a `alert` role naming the valid-email requirement
- **AND** the success state SHALL NOT be shown

#### Scenario: Successful subscription

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits a valid email address
- **THEN** a `status` message thanking the subscriber SHALL replace the form
- **AND** the email input SHALL no longer be present

### Requirement: Footer

The system SHALL render a footer with three link columns, a quick-contact
column, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the columns Top Products, Company, Support, and Quick Contact (phone `+00 012 6325 98 6542`, email `hello@componentdock.com`)
- **AND** it SHALL show four social circle links (Facebook, X, LinkedIn, Instagram)
- **AND** it SHALL show the copyright line "© 2026 Villa. All rights reserved."

### Requirement: Metadata and Google Fonts

The system SHALL set the document title through the App Router
`metadata` export (not runtime `document.title`) and load Poppins from
Google Fonts via stylesheet links in the root layout.

#### Scenario: Metadata export

- **GIVEN** the app is built
- **WHEN** the root layout module is evaluated
- **THEN** `metadata.title` SHALL be "Villa — Interior Design Template"
- **AND** `metadata.description` SHALL describe the template and name Next.js

#### Scenario: Font stylesheet

- **GIVEN** the root layout is rendered
- **WHEN** the head is inspected
- **THEN** it SHALL contain a `fonts.googleapis.com/css2` stylesheet link for Poppins (`Poppins:wght@300;400;500;600;700`) with `display=swap`, preceded by preconnect hints

### Requirement: Page composition

The system SHALL compose all sections on one statically exported page
with correct landmarks, section order, and resolvable in-page anchors.

#### Scenario: Landmarks and order

- **GIVEN** the Villa page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL sit in the banner landmark, all bands in a single main landmark, and the footer in the contentinfo landmark
- **AND** the sections inside main SHALL appear in the order `home`, `about`, `services`, `projects`, `contact`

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
under `apps/villa/` may contain the source site's name, a colorlib.com
URL, or the source template's own name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
TEMPLATES.md and the commit text; where the source paints its own credit
line, the recreation SHALL credit Component Dock instead. Words such as
"Interior Design"/"Architecture" in visible copy are content describing
the design, not provenance references.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/villa/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Villa.", five section links, dark-mode toggle with unmount cleanup, open/close mobile menu
- [x] Hero section — level-1 heading "Design with love", eyebrow, intro paragraph, `Get Started` CTA, seeded photo with accessible name
- [x] Features section — three numbered steps 01/02/03 with titles and blurbs plus the gradient lightbulb panel
- [x] Services section — heading "Our Offred Services" and two cards with `Learn More` links to `#contact`
- [x] Projects section — heading "Our latest Projects" and three captioned cards over the photo band
- [x] Newsletter section — labelled email input, error on invalid/empty submit, success status replacing the form
- [x] Footer — Top Products / Company / Support / Quick Contact columns, four social links, copyright
- [x] Metadata — `metadata.title` "Villa — Interior Design Template"; Poppins stylesheet + preconnects in the layout head
- [x] Page composition — banner/main/contentinfo landmarks, section order home → about → services → projects → contact, every in-page anchor resolves
- [x] Accessibility — labelled controls and input, labelled primary navigation, content/decorative alt handling
