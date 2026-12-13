# Template: Upleap (App Landing Page)

## Purpose

Upleap is a single-page software landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "GaaS" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router (static export) +
React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "GaaS" — software-as-a-service landing page
  (source: https://colorlib.com/wp/template/gaas/).
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/upleap` (section-for-section port of
  copy, colors, fonts, responsive behaviour).
- **Secondary reference:** live preview https://preview.colorlib.com/theme/gaas/
  and the TEMPLATES.md screenshot (`gaas-free-template.jpg`).
- **Section order (1:1):**
  1. Navbar: logo "Upleap" + Home, Features, Pricing, Contact + "Free Trial"
     button + dark-mode toggle.
  2. Hero (`#home`): "Mass People Oriented Software" + blurb + "Get Started"
     and "watch the video" actions.
  3. Features (`#features`): eyebrow "Exclusive Stunning Features" + "A
     Complete Software Based Website" + blurb + "Start Free Trial Now!"
     button.
  4. Feature tiles: "Stunning Visuals" + three tiles ("Design Trends",
     "Development", "Delivery") each with an icon and blurb.
  5. Splits: three alternating image/text rows, each with eyebrow "Modern
     Daesign Trends", heading "We Believe that Inner beauty Lasts Long",
     blurb and a "Learn More" button.
  6. Features specs: eyebrow "Features Specifications" + "Amazing Features
     That make it Awesome!" + three spec cards ("Pixel Perfect Design",
     "Secure by Default", "Blazing Fast Load").
  7. Pricing (`#pricing`): "Our Pricing Plan" + "Real Basic $19 / Real
     Standard $39 / Real Ultimate $59" plans (4 shared features each) +
     "Purchase Now" buttons.
  8. Brands: "What Our Clients Say About Us" + five logo images.
  9. Impress band: purple full-width band "Got Impressed to our features?"
     - "Start Free Trial" button.
  10. Footer (`#contact`): About Us / Contact Info / Important Link /
      Newsletter columns + social icons + copyright + Component Dock credit.
- **Design tokens (from the reference stylesheet):**
  - Primary **purple `#8252fa`** (buttons, accents, headings) with **pink
    `#eca2f1`** and **yellow `#f8b600`** accents.
  - Dark sections **`#222222`**; light sections **`#f9f9ff`**; muted body
    text **`#777777`**; cyan **`#4cd3e3`** accent.
  - Fonts: **"Rajdhani"** (display/headings) + **"Roboto"** (body), both
    Google Fonts loaded via `<link>` in `layout.tsx`.
  - Rounded purple buttons with white text.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/upleap-<n>/<w>/<h>`); icons → lucide-react + inline
  SVG brand icons; forms prevent default (no backend); no assets copied.

Upleap lives in `apps/upleap` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Design tokens

| Token                       | Value     | Evidence in the reference                                                                                                                                                                                             |
| --------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#8252fa` | live sheet paints it ×95 — `background` on `.price_head, .price_item:hover .price_footer, .news_widget .input-group .sub-btn`; style.css (95,281 B, sha256 761011b89085) · <https://preview.colorlib.com/theme/gaas/> |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
live-sheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Upleap",
anchor links to the page's sections, a "Free Trial" button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Upleap page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Upleap" and links to Home,
  Features, Pricing, and Contact
- **AND** the navbar SHALL show a "Free Trial" button and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Toggle cleanup on unmount

- **GIVEN** the navbar is mounted with the `.dark` class applied to the
  document root
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and two
actions.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Mass People Oriented
  Software"
- **AND** it SHALL show "Get Started" and "watch the video" actions

### Requirement: Features section

The system SHALL render a features section with a heading, a blurb, and a
"Start Free Trial Now!" button.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "A Complete Software Based Website"
- **AND** it SHALL show a blurb and a "Start Free Trial Now!" button

#### Scenario: Features anchor

- **GIVEN** the page is rendered
- **WHEN** the in-page anchors are inspected
- **THEN** an element with id `features` SHALL exist so `#features` links
  (hero "watch the video", split "Learn More") resolve

### Requirement: Feature tiles

The system SHALL render three feature tiles: "Design Trends", "Development",
and "Delivery", each with a blurb.

#### Scenario: Feature tiles content

- **GIVEN** the page is rendered
- **WHEN** the feature tiles are displayed
- **THEN** it SHALL show tiles titled "Design Trends", "Development", and
  "Delivery"

### Requirement: Split sections

The system SHALL render three split sections with the heading "We Believe
that Inner beauty Lasts Long", each with a blurb and a "Learn More" button.

#### Scenario: Split content

- **GIVEN** the page is rendered
- **WHEN** a split section is displayed
- **THEN** it SHALL contain the heading "We Believe that Inner beauty
  Lasts Long"
- **AND** it SHALL show a blurb and a "Learn More" button

### Requirement: Features specs

The system SHALL render a features-specs section with the heading "Amazing
Features That make it Awesome!" and a blurb.

#### Scenario: Features specs content

- **GIVEN** the page is rendered
- **WHEN** the features-specs section is displayed
- **THEN** it SHALL contain the heading "Amazing Features That make it
  Awesome!"
- **AND** it SHALL show a blurb and three supporting spec cards

### Requirement: Pricing plans

The system SHALL render three pricing plans named "Real Basic", "Real
Standard", and "Real Ultimate", each with a purchase button.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show plans titled "Real Basic", "Real Standard", and
  "Real Ultimate"
- **AND** each plan SHALL show a purchase button

### Requirement: Client brands

The system SHALL render a brands strip with a "What Our Clients Say About
Us" heading and brand logos.

#### Scenario: Brands content

- **GIVEN** the page is rendered
- **WHEN** the brands section is displayed
- **THEN** it SHALL contain the heading "What Our Clients Say About Us"
- **AND** it SHALL show a row of at least four brand logos

### Requirement: Impress band

The system SHALL render a full-width call-to-action band with the heading
"Got Impressed to our features?" and a call-to-action button.

#### Scenario: Impress band content

- **GIVEN** the page is rendered
- **WHEN** the impress band is displayed
- **THEN** it SHALL contain the heading "Got Impressed to our features?"
- **AND** it SHALL show a call-to-action button

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the About Us / Contact Info / Important Link /
  Newsletter columns and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

#### Scenario: Newsletter submit does not reload

- **GIVEN** the footer is rendered
- **WHEN** the user types an email and presses Subscribe
- **THEN** the form SHALL prevent the default submission and keep the
  typed value

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, one banner, one contentinfo landmark, and a document title.

#### Scenario: Full page render

- **GIVEN** the Upleap app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Upleap — App Landing Template"

#### Scenario: Anchors resolve

- **GIVEN** the page is rendered
- **WHEN** every `#`-prefixed anchor href is inspected
- **THEN** each target id SHALL exist in the document

### Requirement: Document metadata

The system SHALL declare the page title and description through the
Next.js `metadata` export in `src/app/layout.tsx` (static-export
convention; the React reference used a `useEffect` document.title write).

#### Scenario: Metadata title

- **GIVEN** the layout module is imported
- **WHEN** its `metadata` export is read
- **THEN** `metadata.title` SHALL be "Upleap — App Landing Template"
- **AND** `metadata.description` SHALL name the app landing page template

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/upleap/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/upleap/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Recreation decisions (Next.js deltas vs. the React reference)

- **Title:** `metadata` export in `layout.tsx` instead of the React app's
  `useEffect` `document.title` (asserted by `layout.test.tsx`).
- **Fonts:** Rajdhani 500–700 + Roboto 300–700 load from Google Fonts via
  `<link>` tags in `layout.tsx`'s `<head>`; `next/font` is avoided because
  its bundler-only loader does not run under vitest.
- **Client boundaries:** `Navbar` (dark-mode toggle) and `Footer`
  (newsletter form) are `'use client'`; every other section is a server
  component.
- **`#features` anchor:** the React reference's Features section carries
  only `aria-label="Features"` and no id, so its `#features` links dangle;
  this port adds `id="features"` so every in-page anchor resolves (scenario
  above).
- **Build-time year:** `Footer` renders `new Date().getFullYear()` — the
  static export freezes the build year.
- **No zod:** the newsletter keeps the React app's controlled input +
  `preventDefault`-on-submit behaviour verbatim.

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and the
      commit text
- [x] Navigation bar — the navbar SHALL show the site name "Upleap" and
      links to Home, Features, Pricing, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Mass People
      Oriented Software"
- [x] Features section — it SHALL contain a heading "A Complete Software
      Based Website"
- [x] Feature tiles — it SHALL show tiles titled "Design Trends",
      "Development", and "Delivery"
- [x] Split sections — it SHALL contain the heading "We Believe that Inner
      beauty Lasts Long"
- [x] Features specs — it SHALL contain the heading "Amazing Features That
      make it Awesome!"
- [x] Pricing plans — it SHALL show plans titled "Real Basic", "Real
      Standard", and "Real Ultimate"
- [x] Client brands — it SHALL contain the heading "What Our Clients Say
      About Us"
- [x] Impress band — it SHALL contain the heading "Got Impressed to our
      features?"
- [x] Footer — it SHALL show link columns, a newsletter form, social links
      and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner
      landmark, all sections in the main landmark, and the Footer in the
      contentinfo landmark
