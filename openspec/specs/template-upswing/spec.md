# Template: Upswing (App Landing Page)

## Purpose

Upswing is a single-page SaaS/business landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Favison" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router (static export) +
React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Favison" — SAAS / software landing page
  (source: https://colorlib.com/wp/template/favison/).
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/upswing` (section-for-section port of
  copy, colors, fonts, responsive behaviour).
- **Secondary reference:** live preview https://preview.colorlib.com/theme/favison/
  and the TEMPLATES.md screenshot (`favison-free-template.jpg`).
- **Section order (1:1):**
  1. Navbar: logo "Upswing" + Home, Features, Pricing, Contact + "Sign Up"
     button + dark-mode toggle.
  2. Hero (`#home`): "Build a better business & faster" + blurb + "Begin Free
     Trial" button.
  3. Services: "Unique Design", "Business Solution", "Customer Support"
     (icon + blurb + "Read More" link).
  4. About/features (`#features`): "Form Female From Cattle Evening." + blurb
     - six tiles: "Cloud Compatibility", "On Time Delivery", "Easy to Use",
       "Mobile Application", "Add New Project", "Generating Leads".
  5. Feature band: dark band, right-aligned "Easy to Use Mobile Application"
     heading + two rows: "Add New Project", "Generating Leads".
  6. Pricing (`#pricing`): "Our Pricing Plan" + "Standard $25 / month" (2GB
     Bandwidth, Two Account, 15GB Storage, Sale After Service, 3 Host Domain,
     24/7 Support) + Business $35, Premium $45, Ultimate $55 + "Purchase Now"
     buttons.
  7. Stats split: image + "Form Female From Cattle Evening." + blurb + three
     icon rows ("Set dry signs spirit a kind First shall them.", "He two face
     one moved dominion man you're likeness", "Sea forth fill have divide be
     dominion from life").
  8. Blog: "Read Our Latest News" + three post cards (category, date, title,
     comments count).
  9. Brands: client logo strip (Hexlab, Vantage, Northwind, Pixelcraft,
     Orbital).
  10. Footer (`#contact`): About Us / Contact Info / Important Link /
      Newsletter columns + social icons + copyright.
- **Design tokens (from the reference stylesheet):**
  - Primary **pink/rose `#f84b67`** (buttons, accents, headings) with
    **yellow `#f8b600`** accent.
  - Dark sections **`#1d1d1d`** / **`#2a2a2a`**; light sections
    **`#f9f9ff`** / **`#f0e9ff`**; muted text **`#888888`**.
  - Secondary accent: cyan **`#4cd3e3`**.
  - Font: **"Poppins"** (Google Fonts, `<link>` in `layout.tsx`).
  - Rounded pink buttons with white text.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/upswing-<n>/<w>/<h>`); icons → lucide-react; forms
  prevent default (no backend); no assets copied.

Upswing lives in `apps/upswing` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, Card, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Upswing",
anchor links to the page's sections, a "Sign Up" button, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Upswing page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Upswing" and links to Home, Features, Pricing, and Contact
- **AND** the navbar SHALL show a "Sign Up" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Toggle cleanup on unmount

- **GIVEN** the Navbar is mounted with the `.dark` class applied to the root
- **WHEN** the Navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root element

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and a
"Begin Free Trial" button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Build a better business & faster"
- **AND** it SHALL show a supporting blurb and a "Begin Free Trial" button

### Requirement: Services section

The system SHALL render a services section with three cards: "Unique
Design", "Business Solution", and "Customer Support", each with a blurb and
a "Read More" link.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show cards titled "Unique Design", "Business Solution", and "Customer Support" each with a "Read More" link

### Requirement: About/features section

The system SHALL render a features section with six tiles: "Cloud
Compatibility", "On Time Delivery", "Easy to Use", "Mobile Application",
"Add New Project", and "Generating Leads".

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show tiles titled "Cloud Compatibility", "On Time Delivery", "Easy to Use", "Mobile Application", "Add New Project", and "Generating Leads"

### Requirement: Pricing section

The system SHALL render a pricing section with a heading and four plans
with prices and purchase buttons.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Our Pricing Plan"
- **AND** it SHALL show a "Standard" plan at $25/month with a feature list and a purchase button
- **AND** it SHALL show Business $35, Premium $45, and Ultimate $55 plans with the same six features

### Requirement: Feature band

The system SHALL render a dark feature band with a heading, a blurb, and
two feature rows.

#### Scenario: Feature band content

- **GIVEN** the page is rendered
- **WHEN** the feature band is displayed
- **THEN** it SHALL contain a heading "Easy to Use Mobile Application"
- **AND** it SHALL show "Add New Project" and "Generating Leads" rows with blurbs

### Requirement: Stats split

The system SHALL render a stats split section with an image, a heading, a
blurb, and three icon rows.

#### Scenario: Stats split content

- **GIVEN** the page is rendered
- **WHEN** the stats split is displayed
- **THEN** it SHALL contain the heading "Form Female From Cattle Evening."
- **AND** it SHALL show three icon rows with labels

### Requirement: Blog section

The system SHALL render a blog section with a heading and at least three
post cards, each with a category, a date, and a title.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Read Our Latest News"
- **AND** it SHALL show at least three post cards with category, date, and title

### Requirement: Brands strip

The system SHALL render a strip of client logo tiles between the blog and
the footer.

#### Scenario: Brands content

- **GIVEN** the page is rendered
- **WHEN** the brands strip is displayed
- **THEN** it SHALL show at least four client logo tiles

### Requirement: Footer

The system SHALL render a footer with link columns, contact info, a
newsletter form, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the columns "About Us", "Contact Info", "Important Link", and "Newsletter"
- **AND** it SHALL show social links (GitHub, X, LinkedIn) and a copyright line

#### Scenario: Newsletter submit

- **GIVEN** the footer is rendered
- **WHEN** the user types an email address and presses "Subscribe"
- **THEN** the form SHALL NOT reload the page and the typed value SHALL be kept

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Upswing app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Upswing — App Landing Template"
- **AND** the page SHALL show the "Easy to Use Mobile Application" feature band and the "Read Our Latest News" blog heading

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** they SHALL be Hero (`#home`), Services, About (`#features`), Feature band, Pricing (`#pricing`), Stats, Blog, Brands

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (docs rule: footer MUST link componentdock.com branded "Component
Dock"). The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/upswing/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/upswing/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Recreation decisions (deviations from the React reference)

- **Title:** the React app sets `document.title` in a `useEffect`; here the
  title and description live in the `metadata` export of
  `src/app/layout.tsx` (Next.js convention, static-export safe).
- **Client boundaries:** `Navbar` (dark-mode toggle) and `Footer`
  (newsletter form state) are `'use client'`; every other component is a
  server component. `Footer` renders `new Date().getFullYear()` — evaluated
  at build time under static export.
- **Fonts:** Poppins 300–700 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>` (React 19 hoists them — verified in
  `out/index.html`); `next/font` avoided because its bundler-only loader
  does not run under vitest.
- **No zod** — the newsletter keeps the React app's controlled input +
  preventDefault-on-submit behaviour verbatim.
- **Dark mode:** class-based (`@custom-variant dark` in `globals.css`,
  `.dark` toggled on `<html>` by the client Navbar); the static export ships
  the light state and hydration agrees (initial state `false`).

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Upswing" and links to Home, Features, Pricing, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Build a better business & faster"
- [x] Services section — it SHALL show cards titled "Unique Design", "Business Solution", and "Customer Support" each with a "Read More" link
- [x] About/features section — it SHALL show tiles titled "Cloud Compatibility", "On Time Delivery", "Easy to Use", "Mobile Application", "Add New Project", and "Generating Leads"
- [x] Pricing section — it SHALL contain a heading "Our Pricing Plan"
- [x] Feature band — it SHALL contain a heading "Easy to Use Mobile Application"
- [x] Stats split — it SHALL contain the heading "Form Female From Cattle Evening."
- [x] Blog section — it SHALL contain a heading "Read Our Latest News"
- [x] Brands strip — it SHALL show at least four client logo tiles
- [x] Footer — it SHALL show link columns and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
