# Template: Landing (WordPress Themes Collection)

## Purpose

Landing is a single-page app landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
"Landing Page Wordpress Themes" entry in TEMPLATES.md (App Landing Page
category), built under a different name with the monorepo stack: Next.js
App Router (static export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Landing Page Wordpress Themes" — a landing-page
  website template from the free catalog
  (source: https://colorlib.com/wp/template/landing-page-wordpress-themes/).
  NOTE: the URL 301-redirects to a roundup article ("42 Best Landing Page
  WordPress Themes (Free & Premium)"), so the item is treated as a single
  landing-page design; the TEMPLATES.md screenshot is the reference.
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/landing` (section-for-section port of
  copy, colors, fonts, responsive behaviour).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`landing-page-themes.jpg`); the live preview
  `https://preview.colorlib.com/theme/landing-page-wordpress-themes/`
  returns HTTP 404 (all slug variants 404), so per `docs/replication.md`
  the published screenshot is the sole visual reference.
- **Section order (1:1):**
  1. Navbar: logo "Landing" + Home, Features, About, Contact + dark-mode
     toggle.
  2. Hero (`#home`): "Landing pages that convert" + blurb + "Get Started"
     button + seeded preview image.
  3. Features (`#features`): "Everything you need to launch" + three cards
     ("Lightning Fast", "Team Ready", "Grows With You").
  4. About (`#about`): "Built for modern teams" + blurb + "Learn More"
     button + seeded image.
  5. Footer (`#contact`): About Us / Explore / Contact Info columns +
     social links + copyright + Component Dock credit.
- **Design tokens (sampled from the screenshot, programmatic color
  analysis — violet brand on white/very light-gray):**
  - Mid violet **`#7c44d6`** (primary-500, average of sampled violet
    pixels), deep violet **`#6d22bd`** / **`#5a1b9c`** (buttons/CTAs),
    light violet ramp **`#f7f3fc` → `#a37cdd`** (gradients/accents).
  - Ink **`#1d1d1d`**; paper **`#f4f4f4`**; white section backgrounds.
  - Font: **"Poppins"** (Google Fonts loaded via `<link>` in
    `layout.tsx`) — approximation, the original font is not extractable
    from a screenshot.
  - Rounded-full violet buttons with white text; class-based dark mode.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/landing-<n>/<w>/<h>`); icons → lucide-react +
  inline SVG brand icons; no assets copied.

Landing lives in `apps/landing` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, Card, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Landing",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Landing page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Landing" and links to Home,
  Features, About, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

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

The system SHALL render a full-width hero with a headline, a blurb, and a
call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Landing pages that convert"
- **AND** it SHALL show a supporting blurb and a "Get Started"
  call-to-action button

### Requirement: Features section

The system SHALL render a features section with a heading and at least
three feature cards, each with an icon, a title, and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything you need to launch"
- **AND** it SHALL show at least three feature cards titled "Lightning
  Fast", "Team Ready", and "Grows With You", each with a blurb

### Requirement: About split section

The system SHALL render an about split section with a heading, a blurb,
and a call-to-action button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain the heading "Built for modern teams" and a
  blurb
- **AND** it SHALL show a "Learn More" call-to-action button

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the About Us / Explore / Contact Info columns
  and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, one banner, one contentinfo landmark, and a document title.

#### Scenario: Full page render

- **GIVEN** the Landing app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Landing — App Landing Template"

#### Scenario: Sections in reference order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** they SHALL be hero (`home`), features (`features`), and about
  (`about`)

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
- **THEN** `metadata.title` SHALL be "Landing — App Landing Template"
- **AND** `metadata.description` SHALL name the app landing template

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
under `apps/landing/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/landing/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Recreation decisions (Next.js deltas vs. the React reference)

- **Title:** `metadata` export in `layout.tsx` instead of the React app's
  `useEffect` `document.title` (asserted by `layout.test.tsx`).
- **Fonts:** Poppins 400–700 loads from Google Fonts via `<link>` tags in
  `layout.tsx`'s `<head>`; `next/font` is avoided because its
  bundler-only loader does not run under vitest.
- **Client boundaries:** only `Navbar` (dark-mode toggle) is
  `'use client'`; every other section — including `Footer`, which has no
  form — is a server component.
- **Build-time year:** `Footer` renders `new Date().getFullYear()` — the
  static export freezes the build year.
- **Anchors:** every `#`-anchor here (`#home`, `#features`, `#about`,
  `#contact`) resolves in the reference; the page test asserts it so it
  stays true.

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and the
      commit text
- [x] Navigation bar — the navbar SHALL show the site name "Landing" and
      links to Home, Features, About, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Landing pages
      that convert"
- [x] Features section — it SHALL contain a heading and three feature
      cards with titles and blurbs
- [x] About split section — it SHALL contain the heading "Built for
      modern teams" and a blurb
- [x] Footer — it SHALL show link columns, social links and a copyright
      line
- [x] Page composition — the page SHALL compose the Navbar in the banner
      landmark, all sections in the main landmark, and the Footer in the
      contentinfo landmark
- [x] Document metadata — `metadata.title` SHALL be "Landing — App
      Landing Template"
