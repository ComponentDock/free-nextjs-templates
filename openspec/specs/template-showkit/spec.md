# Template: Showkit (App Landing Page)

## Purpose

Showkit is a single-page app landing template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib free "SuSan" website
template design (see TEMPLATES.md), built under a **different name** with the
monorepo stack: Next.js App Router (static export) + React 19 + Tailwind CSS 4

- TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "SuSan" — app landing page template with demo
  showcase (source: https://colorlib.com/wp/template/susan/).
- **Demo DOM analyzed:** https://preview.colorlib.com/theme/susan/
  (HTTP 200, full rendered DOM + `css/style.css` extracted, live preview
  visually verified in-browser). The TEMPLATES.md screenshot
  (`susan-free-app-showcase-website-template.jpg`) confirms the design.
- **Section order (1:1):** Hero ("Showkit" headline + tagline + blurb + View
  Demos / Buy buttons) → Home onepage Demos (2 cards: OnePage - 01, OnePage - 02) → Blog Page Demos (4 cards: Blog List - 01/02, Blog Details - 01/02) →
  Footer. The repo-standard Navbar (site name + dark-mode toggle) is added as
  shared chrome on top.
- **Design tokens extracted from `style.css` + visual check:**
  - Hero: full-width background image covered by a 150° gradient overlay
    **purple `#a640d0` → pink `#f8395d`** at ~70% opacity.
  - Accent **pink `#f8395d`** (button hover text, card caption hover bg).
  - White pill buttons: `#fff` bg, `#191919` text, `border-radius: 50px`,
    uppercase Montserrat 13px; hover text `#f8395d`.
  - Section headings: Open Sans 30px, uppercase, `#000`/`#191919`, centered.
  - Card captions: 15px `#4f4f4f`, centered; hover → `#f8395d` bg, white
    text, full card radius.
  - Light section `#f7f7f7`; footer `#161716` with centered copyright.
  - Fonts: **"Montserrat"** (body, buttons, hero h1) + **"Open Sans"**
    (subheadings, section titles) via Google Fonts `<link>`.
- **Recreation decisions:** demo mockup images → seeded picsum placeholders
  (`picsum.photos/seed/showkit-<n>/<w>/<h>`); icons → lucide-react; the hero's
  "rotating tagline" → a static hero tagline (no typing library); no assets
  copied.
- **Next.js conversion:** the reference's `index.html` `<title>` +
  `document.title` side effect becomes the `metadata` export in
  `src/app/layout.tsx`; the Google Fonts `<link>`/preconnects move into the
  layout `<head>`; `main.tsx`/`App.tsx` become `src/app/page.tsx`; the Navbar
  is the only `'use client'` component (dark-mode toggle), everything else is
  a server component.
- **Copy adaptation:** the footer credit line says "made with ❤ in Next.js"
  (the React twin says "in React") — documented here as the single intentional
  copy delta.

Showkit lives in `apps/showkit` and uses shared components from
`packages/ui` (Button, cn).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                           |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#f8395d` | live sheet paints it ×4 — `background` on `.item-imag:hover .product-title`; style.css (6,644 B, sha256 cc590156d539) · <https://preview.colorlib.com/theme/susan/> |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
live-sheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Showkit"
and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Showkit page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Showkit"
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Dark mode cleanup on unmount

- **GIVEN** the navbar has been toggled into dark mode
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root element

### Requirement: Hero section

The system SHALL render a full-width gradient hero with a headline, a
tagline, a blurb, and two buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Showkit"
- **AND** it SHALL show the tagline "Showkit App Landing Page Template"
- **AND** it SHALL show the blurb "A Complete Landing Page and Multipurpose
  Package"
- **AND** it SHALL show "View Demos" and "Buy Showkit" buttons

### Requirement: Home onepage demos section

The system SHALL render a home onepage demo showcase with two demo cards.

#### Scenario: Home demo variants

- **GIVEN** the page is rendered
- **WHEN** the home demos section is displayed
- **THEN** it SHALL show a heading "Home onepage Demos"
- **AND** it SHALL list demo cards titled "OnePage - 01" and "OnePage - 02"

### Requirement: Blog page demos section

The system SHALL render a blog demo showcase with four demo cards.

#### Scenario: Blog demo variants

- **GIVEN** the page is rendered
- **WHEN** the blog demos section is displayed
- **THEN** it SHALL show a heading "Showkit Blog Page Demos"
- **AND** it SHALL list demo cards titled "Blog List - 01", "Blog List - 02",
  "Blog Details - 01", and "Blog Details - 02"

### Requirement: Demo cards

Each demo card SHALL be an anchor with `target="_blank"` and
`rel="noopener noreferrer"` pointing at the demo URL, with a lazy-loaded
preview image and the demo title as its caption.

#### Scenario: Demo card anatomy

- **GIVEN** a demo card is rendered
- **WHEN** it is inspected
- **THEN** it SHALL link to its `href` in a new tab
- **AND** its image SHALL carry an alt text naming the demo
- **AND** its caption text SHALL equal the demo title

### Requirement: Footer

The system SHALL render a footer with a copyright line and the Component
Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a copyright line naming the template year and rights
- **AND** the credit line SHALL say the template is made with a heart "in
  Next.js"

### Requirement: Document metadata

The page SHALL declare its title and description through the App Router
`metadata` export so the static export carries them in `out/index.html`.

#### Scenario: Metadata title

- **GIVEN** the app builds
- **WHEN** `out/index.html` is inspected
- **THEN** it SHALL contain the title "Showkit — App Landing Template"
- **AND** it SHALL contain a meta description for the template

### Requirement: Google Fonts

The layout SHALL load Montserrat (300, 400, 600, 700) and Open Sans
(400, 600, 700) from Google Fonts with preconnects to both Google Fonts
hosts.

#### Scenario: Font loading

- **GIVEN** the layout renders
- **WHEN** the document head is inspected
- **THEN** a stylesheet link SHALL request `Montserrat` and `Open Sans` with
  the listed weights
- **AND** preconnect links SHALL target `fonts.googleapis.com` and
  `fonts.gstatic.com`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark,
sections in the reference order, and every in-page anchor resolving to an
element that exists.

#### Scenario: Full page render

- **GIVEN** the Showkit app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** exactly one level-1 heading SHALL be rendered

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside `main` are listed in document order
- **THEN** the first SHALL be the hero with id `home`
- **AND** the second SHALL be the home demos section with id `demos`
- **AND** the third SHALL be the blog demos section, rendering directly after
  the home demos section

#### Scenario: Anchor sweep

- **GIVEN** the page is rendered
- **WHEN** every anchor with a `#`-fragment href is collected
- **THEN** each fragment SHALL resolve to an element with that id
- **AND** no anchor SHALL have an empty `href="#"`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer. The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/showkit/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/showkit/` (excluding `out/`, `.next/`) is
  inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing
  at it
- **AND** no filename under `apps/showkit/` SHALL carry those tokens
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — the navbar SHALL show the site name "Showkit"
- [x] Dark mode toggle — toggles `.dark` on the document root and reflects
      the current mode
- [x] Dark mode cleanup — the `.dark` class is removed on unmount
- [x] Hero section — it SHALL contain a level-1 heading "Showkit"
- [x] Home onepage demos section — it SHALL show a heading "Home onepage
      Demos"
- [x] Blog page demos section — it SHALL show a heading "Showkit Blog Page
      Demos"
- [x] Demo cards — new-tab anchors with lazy preview images and titled
      captions
- [x] Footer — copyright line + "in Next.js" credit
- [x] Document metadata — title "Showkit — App Landing Template" in the
      static export
- [x] Google Fonts — Montserrat + Open Sans stylesheet with both preconnects
- [x] Page composition — banner/main/contentinfo landmarks, one h1, section
      order, anchor sweep
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and the commit
