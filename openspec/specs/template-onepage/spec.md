# Template: OnePage (WordPress Themes Collection)

## Purpose

OnePage is a single-page app landing template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib "One Page
Wordpress Themes" entry in TEMPLATES.md, built under a different name
with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "One Page Wordpress Themes" — a one-page website
  template from the free catalog
  (source: https://colorlib.com/wp/template/one-page-wordpress-themes/).
- **Live preview UNREACHABLE:** `https://preview.colorlib.com/theme/one-page-wordpress-themes/`
  returned HTTP 404 (variants also 404). Per `docs/replication.md`, the
  design is reconstructed from the TEMPLATES.md screenshot
  (`one-page-wordpress-themes-2.jpg`) as the sole visual reference.
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/onepage`, ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour).
- **Section order (1:1):** Navbar (Home, Features, About, Contact +
  dark-mode toggle) → Hero (`#home`, "One Page, Infinite Possibilities" +
  "Get Started") → Features (`#features`, "Everything You Need, One Page"
  - Lightning Fast / Fully Responsive / Easy to Customize cards) → About
    split (`#about`, "Designed to Convert" + "Learn More" + seeded image) →
    Footer (brand blurb, socials, Product/Company/Support columns,
    copyright + Component Dock credit).
- **Design tokens:** indigo/blue primary ramp `#eef2ff → #1e1b4b`
  (primary `#4f46e5`, hover `#4338ca`) as approximated by the React
  recreation from the screenshot's dominant chromatic (`#1088d5`) — the
  published screenshot is the only visual source; ink `#1f2937`;
  **Poppins** 400–800 (display + body) via Google Fonts `<link>` in
  `layout.tsx` head.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/onepage-1/640/480`); icons → lucide-react; social
  icons → inline SVG brand paths; no assets copied.
- **Next.js conversions:** the React `document.title` effect is replaced
  by the `metadata` export in `src/app/layout.tsx`; the Navbar keeps its
  class-based dark-mode toggle and is a `'use client'` component; all
  other sections are server components; anchor links stay plain `<a>`
  (in-page fragments work identically under static export); `<img>` is
  used instead of `next/image` because static export serves plain files
  and the image is a remote seeded placeholder (no image optimizer).
- **Documented deviation (dangling anchors):** the reference's Navbar
  "Contact" link and the About "Learn More" button point at `#contact`,
  but no section carried that id (the page has no contact section). The
  labels and hrefs are kept verbatim; the footer element now carries
  `id="contact"` so every fragment resolves — the page test's
  anchor-resolution sweep enforces this.

OnePage lives in `apps/onepage` and uses shared components from
`packages/ui` (ButtonLink, Card, cn).

## Design tokens

<!-- design-tokens-backfill:2026-10-23 -->

No machine-readable reference: the demo path
`https://preview.colorlib.com/theme/one-page-wordpress-themes/` and the source bundle
`https://preview.colorlib.com/downloads/free/one-page-wordpress-themes.zip` both return HTTP 404
(checked 2026-10-23 — this ColorLib entry publishes no free demo under that slug).
Per `docs/replication.md` the published screenshot is the sole reference, so the
values below are **sampled from the screenshot** (quantised, 12-colour median cut),
not read from CSS. Treat them as approximate: match the hue, not the byte.

![reference screenshot](https://colorlib.com/wp/wp-content/uploads/sites/2/one-page-wordpress-themes-2.jpg) — 1200×916, 46,602 B.

| Token                       | Value                             | Evidence in the screenshot                                                              |
| --------------------------- | --------------------------------- | --------------------------------------------------------------------------------------- |
| Accent (dominant chromatic) | `#1088d5`                         | 31.7% of sampled pixels                                                                 |
| Other chromatic values      | `#4656ed`                         | secondary hues in the same screenshot                                                   |
| Surface                     | `#f8f8f9`                         | dominant light ground                                                                   |
| Ink / dark surface          | `#111111`                         | no dark neutral sampled — keep the app's existing text token                            |
| Header band                 | `#f9f8f8`                         | most common colour in the top 12%                                                       |
| Typeface                    | not recoverable from a screenshot | Poppins (already used by neighbouring templates) keeps the screenshot's weight contrast |

Palette sampled in order of area: `#1088d5` ×31.7%, `#f8f8f9` ×19.1%, `#4656ed` ×11.2%.

- The ported app keeps the React recreation's indigo primary ramp
  (`--color-primary-*`, `#4f46e5`) and `--color-ink: #1f2937` in
  `src/app/globals.css` — identical rendering to the reference
  implementation of this design.
- Spacing/radii come from the shared `packages/ui` button and card
  radii, not from the thumbnail.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "OnePage",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the OnePage page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "OnePage" and links to Home,
  Features, About, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Toggle cleanup on unmount

- **GIVEN** the Navbar has been mounted and the dark class applied
- **WHEN** the Navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root
  element

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and a
call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading
- **AND** it SHALL show a supporting blurb and a call-to-action button

### Requirement: Features section

The system SHALL render a features section with a heading and at least three
feature cards, each with an icon, a title, and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading
- **AND** it SHALL show at least three feature cards with titles and blurbs

### Requirement: About split section

The system SHALL render an about split section with a heading, a blurb, and
a call-to-action button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading and a blurb
- **AND** it SHALL show a call-to-action button
- **AND** it SHALL show the seeded preview image

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

#### Scenario: Contact anchor target

- **GIVEN** the page is rendered
- **WHEN** the footer element is inspected
- **THEN** it SHALL carry `id="contact"` so the reference's `#contact`
  anchors (Navbar "Contact", About "Learn More") resolve

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the OnePage app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "OnePage — App Landing Template"
  (via the `metadata` export in `src/app/layout.tsx`)

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** they SHALL match the reference order: home, features, about

#### Scenario: In-page anchors resolve

- **GIVEN** the page is rendered
- **WHEN** every `href="#…"` anchor is inspected
- **THEN** each fragment SHALL resolve to an element that exists on the
  page

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/onepage/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/onepage/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "OnePage" and links to Home, Features, About, and Contact
- [x] Hero section — it SHALL contain a level-1 heading
- [x] Features section — it SHALL contain a heading
- [x] About split section — it SHALL contain a heading and a blurb
- [x] Footer — it SHALL show link columns and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
