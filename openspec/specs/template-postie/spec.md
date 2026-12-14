# Template: Postie (App Landing Page)

## Purpose

Postie is a single-page app-landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the
ColorLib free **"Standout"** website template design (see TEMPLATES.md),
built under a **different name** ("Postie" — the mandatory naming rule
forbids reusing the ColorLib source name) with the monorepo stack:
Next.js App Router (static export) + React 19 + Tailwind CSS 4 +
TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Standout" — app / mail landing template
  (source: https://colorlib.com/wp/template/standout/).
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/postie`, ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour). The React
  implementation itself analyzed the live preview
  (`https://preview.colorlib.com/theme/standout/`); the TEMPLATES.md
  screenshot (`standout-free-template.jpg`) is the visual reference.
- **Section order (1:1):** Navbar (sticky, `#home` brand "Postie" +
  Intro/About/Features/Pricing links + dark-mode toggle) → Hero
  (`#home`, "An Amazing App That Does It All." + Get The App →
  `#pricing` + Scroll Down → `#about`, green gradient, phone
  screenshot on the right) → About (`#about`, "The Most Popular And
  Number 1 Mail App." + 4 points Smart./User-Friendly./Powerful./Secure.)
  → How It Works (`#process`, "How The App Works?" + 4 steps Sign
  Up/Create/Compose/Send) → Features (`#features`, "Loaded With
  Features You Would Surely Love." + 5 cards Cloud Based / Voice &
  Video / Always Secure / Play Games / Group Chat) → Testimonials
  ("1 Million+ Users Can't Be Wrong." + 3 attributed quotes) → Pricing
  (`#pricing`, "Simple, transparent pricing" + Basic/Pro Plan/Ultimate
  Plan cards with Get Started links) → Footer (brand + blurb +
  Product/Company/Support columns + GitHub/X/LinkedIn socials +
  copyright + Component Dock credit).
- **Design tokens (from the reference stylesheet):** mail-app green
  primary **`#00a650`** (scale `#e9f9f0 → #006933`), near-black ink
  **`#121619`**, muted copy **`#6b747b`**; **IBM Plex Sans** (body) +
  **IBM Plex Serif** (headings) via Google Fonts `<link>` in
  `layout.tsx` (weights 400;500;600;700 — exactly as the React
  `index.html`).
- **Recreation decisions:** the hero phone screenshot → seeded picsum
  placeholder (`picsum.photos/seed/postie-hero/560/640`); icons →
  lucide-react (social icons as inline SVG brand paths); forms/links
  have no backend; no assets copied.
- **Next.js conversions:** the React `document.title` effect is
  replaced by the `metadata` export in `src/app/layout.tsx`; the
  Navbar (dark-mode toggle) is a `'use client'` component, every other
  section is a server component; anchor links stay plain `<a>`
  (in-page fragments work identically under static export); `<img>` is
  used instead of `next/image` because static export serves plain
  files and the images are remote seeded placeholders (no image
  optimizer). Copy note: the footer's framework mention reads
  "crafted with Next.js and Tailwind CSS" (the React twin says React).
- **Anchors:** every `#`-anchor in the React reference resolves on the
  composed page (`#home`, `#about`, `#process`, `#features`,
  `#pricing` are all carried by sections) — no anchor delta; the page
  test's sweep asserts it.

Postie lives in `apps/postie` and uses no shared package components
(the React reference used none either).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Postie", anchor links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Postie page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Postie" and links to
  Intro, About, Features, and Pricing
- **AND** the navbar SHALL show a dark-mode toggle button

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

The system SHALL render a full-width gradient hero with a headline, a
blurb, a "Get The App" call to action, and a "Scroll Down" link.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "An Amazing App That
  Does It All."
- **AND** it SHALL show a "Get The App" link pointing to the pricing
  section and a "Scroll Down" link pointing to the about section

### Requirement: About section

The system SHALL render an about section with a heading, a paragraph,
and four labelled points.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "The Most Popular And Number 1
  Mail App."
- **AND** it SHALL show the points "Smart.", "User-Friendly.",
  "Powerful.", and "Secure."

### Requirement: How it works section

The system SHALL render a process section with a heading and four
steps, each with a title and a blurb.

#### Scenario: How-it-works content

- **GIVEN** the page is rendered
- **WHEN** the process section is displayed
- **THEN** it SHALL contain a heading "How The App Works?"
- **AND** it SHALL show the steps "Sign Up", "Create", "Compose", and
  "Send"

### Requirement: Features section

The system SHALL render a features section with a heading and five
feature cards, each with a title and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Loaded With Features You Would
  Surely Love."
- **AND** it SHALL show cards titled "Cloud Based", "Voice & Video",
  "Always Secure", "Play Games", and "Group Chat"

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and
three attributed quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "1 Million+ Users Can't Be
  Wrong."
- **AND** it SHALL show three quotes attributed to "Jordan Lee",
  "Sam Rivera", and "Taylor Kim"

### Requirement: Pricing section

The system SHALL render a pricing section with a heading and three
plan cards, each with a name, a price, feature lines, and a "Get
Started" link.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Simple, transparent pricing"
- **AND** it SHALL show the plans "Basic" (Free), "Pro Plan" ($10),
  and "Ultimate Plan" ($20) each with a "Get Started" link

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Product, Company, Support) and
  a copyright line "© <year> Postie. All rights reserved."
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Document metadata

The system SHALL declare the document title and description through
the `metadata` export in `src/app/layout.tsx` (the Next.js
replacement for the React app's `document.title` effect).

#### Scenario: Metadata title

- **GIVEN** the Postie app is rendered
- **WHEN** the layout metadata is read
- **THEN** the title SHALL be "Postie — App Landing Template"
- **AND** the description SHALL describe the template and name Next.js

### Requirement: Google Fonts

The layout SHALL load IBM Plex Sans (body) and IBM Plex Serif
(headings) from Google Fonts via `<link>` tags in the head, with the
weights used by the reference (400;500;600;700 for both families).

#### Scenario: Font stylesheets

- **GIVEN** the root layout is rendered
- **WHEN** the head is inspected
- **THEN** a Google Fonts stylesheet SHALL link IBM Plex Sans and IBM
  Plex Serif weights 400;500;600;700
- **AND** both Google Fonts hosts SHALL be preconnected

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Postie app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Postie — App Landing Template"
  (via the `metadata` export in `src/app/layout.tsx`)

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** they SHALL match the reference order: home, about, process,
  features, Testimonials (the only section without an `id`, identified
  by its `aria-label`), pricing

#### Scenario: In-page anchors resolve

- **GIVEN** the page is rendered
- **WHEN** every `href="#…"` anchor is inspected
- **THEN** each fragment SHALL resolve to an element that exists on
  the page

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer. The credit is
chrome, not source content: it SHALL NOT change the footer's own
layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/postie/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only
in this spec, `TEMPLATES.md` and the PR; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/postie/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Postie" and links to Intro, About, Features, and Pricing
- [x] Hero section — it SHALL contain a level-1 heading "An Amazing App That Does It All." with Get The App + Scroll Down links
- [x] About section — it SHALL contain a heading "The Most Popular And Number 1 Mail App." with the four points
- [x] How-it-works section — it SHALL contain a heading "How The App Works?" with the four steps
- [x] Features section — it SHALL contain a heading "Loaded With Features You Would Surely Love." with five cards
- [x] Testimonials section — it SHALL contain a heading "1 Million+ Users Can't Be Wrong." with three attributed quotes
- [x] Pricing section — it SHALL contain a heading "Simple, transparent pricing" with three plans and Get Started links
- [x] Footer — it SHALL show link columns, social links, and the copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- [x] Document metadata — the title SHALL be "Postie — App Landing Template"
- [x] Google Fonts — IBM Plex Sans + IBM Plex Serif 400;500;600;700 via `<link>` with both hosts preconnected
- [x] In-page anchors resolve — every `#`-fragment has a target element
