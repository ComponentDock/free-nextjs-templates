# Template: Driven (App Landing Page)

## Purpose

Driven is a single-page app / digital-marketing landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Sasu" website template design (see TEMPLATES.md), built under a
**different name** (Driven) with the monorepo stack: Next.js App Router
(static export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Sasu" — app / digital marketing landing page
  (source: https://colorlib.com/wp/template/sasu/).
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/driven`, ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour). The React
  implementation itself analyzed the live preview
  (`https://preview.colorlib.com/theme/sasu/`, HTTP 200 — full rendered
  DOM + `css/style.css` extracted); the TEMPLATES.md screenshot
  (`sasu-free-template.jpg`) is the visual reference.
- **Section order (1:1):** Navbar (Home, Features, Pricing, Contact +
  "Get started" + dark-mode toggle) → Hero (`#home`, "Drive More
  Customers Through Digital" + blurb + Get Started / Sign up for free on
  a blue→skyblue gradient, image right) → Feature tiles (`#features`,
  three "A Volunteer" tiles + "Featured" split with 50k Total Volunteers
  / 100k Successful Missions stats + Learn More) → About split
  ("Right people at the Right time." + Get Started / Sign Up Free,
  image right) → Who can use ("Who can use Driven?" + three "A
  Volunteer" cards) → Mobile split ("Easy to Use Mobile Application" +
  Get Started / Sign Up Free, image left) → Pricing (`#pricing`,
  "Simple Pricing" + three Business plans $50.00 / $60.00 / $80.00 per
  mo, six features each, Choose Plan) → CTA ("Very Useful & Friendly" +
  Get Started / Sign up for free) → Footer (`#contact`, brand + About
  Us + Contact Info + Important Link + Newsletter form + social links +
  copyright + Component Dock credit).
- **Design tokens (from the reference stylesheet):** primary blue
  **`#0ab6ff`** with button gradient `#00b4ff → #57ddff`; light section
  backgrounds `#f9f9ff` (features) / `#f0e9ff` (CTA); muted text
  `#7f7f7f`; ink `#1a1a1a`; **Poppins** (headings) + **Roboto** (body)
  via Google Fonts `<link>` in `layout.tsx` head.
- **Copy fixes (carried over from the React reference):** "100k
  Successed Mission" → "100k Successful Missions"; "Choose Plane" →
  "Choose Plan"; "sing up free" → "Sign Up Free"; "Very useful
  Friendly" → "Very Useful & Friendly"; "Bsngladesh" → "Bangladesh";
  product name in copy ("Who can use Sasu?") → "Who can use Driven?".
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/driven-<n>/<w>/<h>`); icons → lucide-react (social
  icons as inline SVG brand paths); newsletter form prevents default and
  clears (no backend); footer email → `info@driven.dev`; no assets
  copied.
- **Next.js conversions:** the React `document.title` effect is replaced
  by the `metadata` export in `src/app/layout.tsx`; the Navbar
  (dark-mode toggle) and Footer (newsletter form state) are `'use
client'` components; every other section is a server component;
  anchor links stay plain `<a>` (in-page fragments work identically
  under static export); `<img>` is used instead of `next/image` because
  static export serves plain files and the images are remote seeded
  placeholders (no image optimizer).
- **Anchors:** every `#`-anchor in the React reference resolves on the
  composed page (`#home`, `#features`, `#pricing`, `#contact` are all
  carried by sections/the footer) — no anchor delta this time; the page
  test's sweep asserts it anyway.

Driven lives in `apps/driven` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Driven", anchor links to the page's sections, a "Get started" button,
and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Driven page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Driven" and links to
  Home, Features, Pricing, and Contact
- **AND** the navbar SHALL show a "Get started" button and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Toggle cleanup on unmount

- **GIVEN** the Navbar has been mounted and the dark class applied
- **WHEN** the Navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root
  element

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and
two buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Drive More Customers
  Through Digital"
- **AND** it SHALL show "Get Started" and "Sign up for free" buttons

### Requirement: Feature tiles section

The system SHALL render a feature tiles section with three "A
Volunteer" tiles, a featured split with two stats, and a "Learn More"
link.

#### Scenario: Feature tiles content

- **GIVEN** the page is rendered
- **WHEN** the feature tiles section is displayed
- **THEN** it SHALL show three "A Volunteer" tiles with titles and
  blurbs

#### Scenario: Featured split content

- **GIVEN** the page is rendered
- **WHEN** the featured split is displayed
- **THEN** it SHALL show the stats "50k Total Volunteers" and "100k
  Successful Missions"
- **AND** it SHALL show a "Learn More" link

### Requirement: About split section

The system SHALL render a split section with the heading "Right people
at the Right time." and two buttons.

#### Scenario: About split content

- **GIVEN** the page is rendered
- **WHEN** the about split is displayed
- **THEN** it SHALL contain the heading "Right people at the Right
  time."
- **AND** it SHALL show "Get Started" and "Sign Up Free" buttons

### Requirement: Who can use section

The system SHALL render a "Who can use Driven?" section with three
cards.

#### Scenario: Who can use content

- **GIVEN** the page is rendered
- **WHEN** the who-can-use section is displayed
- **THEN** it SHALL contain the heading "Who can use Driven?"
- **AND** it SHALL show three cards with titles and blurbs

### Requirement: Mobile split section

The system SHALL render a split section with the heading "Easy to Use
Mobile Application" and two buttons.

#### Scenario: Mobile split content

- **GIVEN** the page is rendered
- **WHEN** the mobile split is displayed
- **THEN** it SHALL contain the heading "Easy to Use Mobile
  Application"
- **AND** it SHALL show "Get Started" and "Sign Up Free" buttons

### Requirement: Pricing section

The system SHALL render a pricing section with a heading, a blurb, and
three plans with prices and purchase buttons.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show three plans priced $50.00, $60.00, and $80.00
  per month
- **AND** each plan SHALL list its six features and show a "Choose
  Plan" button

### Requirement: CTA section

The system SHALL render a call-to-action section with a heading, a
blurb, and two buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain the heading "Very Useful & Friendly"
- **AND** it SHALL show "Get Started" and "Sign up for free" buttons

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show "About Us", "Contact Info", "Important Link",
  and "Newsletter" columns
- **AND** the newsletter form SHALL accept an email and submit without
  a backend (prevent default, clear the input)
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a
  copyright line
- **AND** the footer SHALL carry `id="contact"` so the contact anchors
  resolve

### Requirement: Document metadata

The system SHALL declare the document title and description through the
`metadata` export in `src/app/layout.tsx` (the Next.js replacement for
the React app's `document.title` effect).

#### Scenario: Metadata title

- **GIVEN** the Driven app is rendered
- **WHEN** the layout metadata is read
- **THEN** the title SHALL be "Driven — App Landing Template"
- **AND** the description SHALL describe the template and name Next.js

### Requirement: Google Fonts

The layout SHALL load Poppins (headings) and Roboto (body) from Google
Fonts via `<link>` tags in the head, with the weights used by the
reference (Poppins 400–700, Roboto 400–700).

#### Scenario: Font stylesheets

- **GIVEN** the root layout is rendered
- **WHEN** the head is inspected
- **THEN** a Google Fonts stylesheet SHALL link Poppins weights
  400;500;600;700 and Roboto weights 400;500;700
- **AND** both Google Fonts hosts SHALL be preconnected

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Driven app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Driven — App Landing Template"
  (via the `metadata` export in `src/app/layout.tsx`)

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** they SHALL match the reference order: home, features,
  About, Who can use, Mobile application, pricing, Call to action

#### Scenario: In-page anchors resolve

- **GIVEN** the page is rendered
- **WHEN** every `href="#…"` anchor is inspected
- **THEN** each fragment SHALL resolve to an element that exists on the
  page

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
under `apps/driven/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/driven/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Driven" and links to Home, Features, Pricing, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Drive More Customers Through Digital"
- [x] Feature tiles section — it SHALL show three "A Volunteer" tiles with titles and blurbs
- [x] About split section — it SHALL contain the heading "Right people at the Right time."
- [x] Who can use section — it SHALL contain the heading "Who can use Driven?"
- [x] Mobile split section — it SHALL contain the heading "Easy to Use Mobile Application"
- [x] Pricing section — it SHALL show three plans priced $50.00, $60.00, and $80.00 per month
- [x] CTA section — it SHALL contain the heading "Very Useful & Friendly"
- [x] Footer — it SHALL show "About Us", "Contact Info", "Important Link", and "Newsletter" columns
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
