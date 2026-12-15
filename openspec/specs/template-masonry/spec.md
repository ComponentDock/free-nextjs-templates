# Template: Masonry (Architecture Template)

## Purpose

Masonry is a single-page architecture landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "Astral" website template design (see TEMPLATES.md),
built under a different name with the monorepo stack: Next.js (static
export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Astral" — architecture template
  (source: https://colorlib.com/wp/template/astral/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/masonry` (port section-for-section:
  layout, copy, colors, fonts, responsive behaviour).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`astral-free-template.jpg`) and the live preview
  https://preview.colorlib.com/theme/astral/.
- **Section order (1:1):**
  1. Navbar: wordmark "Masonry." + Home, About, Services, Portfolio,
     Contact (anchor links + dark-mode toggle + mobile menu).
  2. Hero (`#home`): eyebrow "Building for Society" + level-1 "Precise
     Created Only For You" blurb + square "Get Started" button, plus two
     seeded architecture photos.
  3. About (`#about`): four fact boxes ("1990 / Projects done") +
     "About Us" / "We Are Creating Since 1990" blurb + "View More"
     outline button.
  4. Services (`#services`): "What We Do" / "Our Service Offerings" +
     three cards (Total Architecture, Interior Solution, Construction
     Guideline, lucide icons) + "View All Services" button.
  5. Portfolio (`#portfolio`): "Recent Work" / "Our Portfolio Museum" +
     "Featured Projects" + six project cards (Skyline House, Harbor
     Office, Atrium Museum, Riverside Loft, Pavilion Pavilion,
     Courtyard Villa) with tags + "View All Projects" button.
  6. Testimonials (`#testimonials`): "Client Love" / "Testimonials" +
     quote slider (three "Falcon Astle" quotes) with prev/next controls
     and an `aria-live` position counter.
  7. Contact (`#contact`): "Get In Touch" / "Send Us Messages" +
     contact info list (address, phone, email) + "View Contact Info"
     button + message form (name/email/message with email validation,
     error alert, clear-on-submit).
  8. Footer: wordmark + blurb + Recent Blog Posts + Company/Support/Legal
     link columns + newsletter form (clears on submit) + Facebook / X /
     LinkedIn social circles + copyright + Component Dock credit.
- **Design tokens (from the React twin's `src/index.css`, extracted
  from the reference `css/style.css`):**
  - Primary **yellow `#f9cc41`**; hover `#f8b600`.
  - Ink `#222222`; muted `#777777`; light section background `#f9f9ff`;
    footer near-black navy `#000410`; accents `#4cd3e3` (cyan) and
    `#38a4ff` (blue) used sparingly.
  - Primary scale `#fef9e8`…`#663714` so any shared ui `primary`
    variants resolve to the brand yellow.
  - Fonts: **"Oswald"** (display) + **"Roboto"** (body), Google Fonts,
    weights exactly as the React twin's `index.html`
    (`Oswald:wght@400;500;600;700`, `Roboto:wght@300;400;500;700`).
  - Square (border-radius 0) yellow buttons with white text.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/masonry-<n>/<w>/<h>` — the seed family is
  renamed to the app's own name; the React twin still uses the source
  slug here); icons → lucide-react + inline SVG brand icons; forms
  prevent default and validate/clear client-side (no backend); no
  assets copied.

Masonry lives in `apps/masonry` and uses shared components from
`packages/ui` (Button, Card, cn) — the React twin imports the same set
from `@free-react-templates/ui`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Masonry", anchor links to the page's sections, a dark-mode toggle
button, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Masonry page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Masonry" and links to Home, About, Services, Portfolio, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Dark toggle unmount cleanup

- **GIVEN** the navbar has been rendered and dark mode enabled
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the open-menu button
- **THEN** a mobile menu with the same links SHALL open
- **AND** pressing a link or the close button SHALL close it

### Requirement: Hero section

The system SHALL render a full-width hero with an eyebrow, a level-1
headline, a blurb, a "Get Started" button, and two architecture photos.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the eyebrow "Building for Society"
- **AND** it SHALL contain a level-1 heading "Precise Created Only For You"
- **AND** it SHALL show a "Get Started" button

#### Scenario: Hero images

- **GIVEN** the hero is displayed
- **WHEN** the hero media is inspected
- **THEN** it SHALL show two seeded placeholder photos with descriptive alt text

### Requirement: About section

The system SHALL render an about section with fact boxes and a heading
"We Are Creating Since 1990".

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain the heading "We Are Creating Since 1990"
- **AND** it SHALL show at least two fact boxes with a number and a label
- **AND** it SHALL show a "View More" button

### Requirement: Services section

The system SHALL render a services section with a heading and three
service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain the heading "Our Service Offerings"
- **AND** it SHALL show service cards titled "Total Architecture", "Interior Solution", and "Construction Guideline", each with a blurb
- **AND** it SHALL show a "View All Services" button

### Requirement: Portfolio section

The system SHALL render a portfolio section with a heading and a project
gallery.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL contain the heading "Our Portfolio Museum" and the subheading "Featured Projects"
- **AND** it SHALL show at least three project cards with seeded images and captions
- **AND** it SHALL show a "View All Projects" button

### Requirement: Testimonials section

The system SHALL render a testimonials section with a quote slider.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show at least one quote with an author name ("Falcon Astle")
- **AND** it SHALL show previous/next controls and a position counter

#### Scenario: Slider navigation

- **GIVEN** the testimonials section is displayed
- **WHEN** the user presses the next (or previous) control
- **THEN** the displayed quote SHALL change
- **AND** the position counter SHALL update

### Requirement: Contact section

The system SHALL render a contact section with contact info and a
message form with email validation.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain the heading "Send Us Messages"
- **AND** it SHALL show contact details (address, phone, email) and a "View Contact Info" button

#### Scenario: Message form submit

- **GIVEN** the message form is displayed
- **WHEN** the user fills in name, a valid email, and message and presses "Send Message"
- **THEN** the form SHALL NOT navigate or reload the page
- **AND** all three fields SHALL be cleared

#### Scenario: Invalid email error

- **GIVEN** the message form is displayed
- **WHEN** the user submits with an email that fails the address pattern
- **THEN** an error alert SHALL appear asking for a valid email address
- **AND** the fields SHALL NOT be cleared

### Requirement: Footer

The system SHALL render a footer with link columns, recent blog posts,
a newsletter signup, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Recent Blog Posts" list and link columns "Company", "Support", and "Legal"
- **AND** it SHALL show social links Facebook, X, and LinkedIn
- **AND** it SHALL show the copyright line "© 2026 Masonry. All rights reserved."

#### Scenario: Newsletter submit

- **GIVEN** the newsletter form is displayed
- **WHEN** the user types an address and presses "Subscribe"
- **THEN** the form SHALL NOT navigate or reload the page
- **AND** the input SHALL be cleared

### Requirement: Document metadata

The system SHALL export App Router `metadata` with the page title
"Masonry — Architecture Template" and a description naming the template
and its framework.

#### Scenario: Metadata export

- **GIVEN** the app is built
- **WHEN** `layout.tsx` is inspected
- **THEN** `metadata.title` SHALL be "Masonry — Architecture Template"
- **AND** `metadata.description` SHALL mention the architecture landing template and Next.js

### Requirement: Google Fonts

The system SHALL load Oswald (400/500/600/700) and Roboto
(300/400/500/700) from Google Fonts via `<link>` tags in the root
layout.

#### Scenario: Font stylesheets

- **GIVEN** the page is rendered
- **WHEN** the document head is inspected
- **THEN** a `fonts.googleapis.com/css2` stylesheet SHALL request `Oswald:wght@400;500;600;700` and `Roboto:wght@300;400;500;700`
- **AND** the theme SHALL map `--font-sans` to Roboto and `--font-display` to Oswald

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, the reference section order, and every in-page anchor
resolving.

#### Scenario: Landmarks

- **GIVEN** the Masonry page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL sit in the banner landmark, all sections in the main landmark, and the footer in the contentinfo landmark
- **AND** exactly one level-1 heading SHALL exist

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** their ids SHALL be `home`, `about`, `services`, `portfolio`, `testimonials`, `contact`

#### Scenario: In-page anchors

- **GIVEN** the page is rendered
- **WHEN** every anchor whose href starts with `#` is swept
- **THEN** each fragment SHALL resolve to an element that exists on the page
- **NOTE** no anchor deltas — the React reference's fragments
  (`#home`, `#about`, `#services`, `#portfolio`, `#contact`) all
  resolve against the composed page.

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
under `apps/masonry/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/masonry/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source template name in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Masonry", links to Home, About, Services, Portfolio, Contact, dark toggle with unmount cleanup, mobile menu
- [x] Hero section — eyebrow "Building for Society", level-1 "Precise Created Only For You", "Get Started" button, two seeded photos
- [x] About section — heading "We Are Creating Since 1990", at least two fact boxes, "View More" button
- [x] Services section — heading "Our Service Offerings", three named cards with blurbs, "View All Services" button
- [x] Portfolio section — heading "Our Portfolio Museum", "Featured Projects", at least three project cards, "View All Projects" button
- [x] Testimonials section — quote with author, prev/next controls, position counter, navigation behaviour
- [x] Contact section — heading "Send Us Messages", contact details, "View Contact Info", form submit clears fields, invalid-email error alert
- [x] Footer — recent posts, three link columns, newsletter (clears on submit), Facebook/X/LinkedIn, copyright line
- [x] Document metadata — title "Masonry — Architecture Template" via the `metadata` export
- [x] Google Fonts — Oswald + Roboto via `<link>` in the root layout
- [x] Page composition — banner/main/contentinfo landmarks, section order home → about → services → portfolio → testimonials → contact, every `#`-anchor resolves
- [x] Per-app gate `bash scripts/verify-app.sh masonry` passes (tsc, eslint, 100% coverage vitest, static export)
