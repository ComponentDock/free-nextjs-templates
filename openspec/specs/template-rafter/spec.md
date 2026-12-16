# Template: Rafter (Architecture Template)

## Purpose

Rafter is a single-page architecture & furniture landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
free "Woodrox" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** "Woodrox" — architecture & furniture template (source link in
  TEMPLATES.md).
- **Primary reference:** the React twin `/root/free-react-templates/apps/rafter`
  — this port is section-for-section from it (layout, copy, colours, fonts,
  responsive behaviour), converting `document.title` → the App Router
  `metadata` export, the Vite entry (`index.html`/`main.tsx`) → App Router
  `layout.tsx`/`page.tsx`, and keeping the static export valid (no
  server-only APIs, no dynamic routes).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/woodrox/ and the screenshot linked in
  TEMPLATES.md.
- **Section order (1:1):** Navbar (yellow "R" tile + "Rafter" wordmark →
  `#home`, links Home / About / Projects / Blog / Contact, dark-mode toggle
  starting light with unmount cleanup, hamburger → mobile menu) → Hero
  (`#home`, full-width photo with dark gradient: "Architecture & Interiors"
  eyebrow, level-1 "Precise concept design for stylish living", body copy,
  yellow square "Get Started" ButtonLink → `#projects`) → Furniture
  (`#about` — "Our furniture" eyebrow, "Most Popular Furnitures" heading,
  three `rafter-1..3` cards "Green Butter Sofa" with blurb) → Projects
  (`#projects` — "Our projects" eyebrow, "Alex Complex for esidence"
  heading, blurb, four `rafter-4..7` photo cards titled "Alex Complex for
  residence" → `#contact` with gradient caption overlay) → Features
  (id-less paper band — "Why choose us" eyebrow, "Some Features that Made
  us Unique" heading, six `rafter-8`-style icon cards: Expert Technicians /
  Professional Service / Great Support / Technical Skills / Highly
  Recommended / Positive Reviews with lucide icons Wrench, BadgeCheck,
  Headphones, GraduationCap, Star, ThumbsUp) → Blog (`#blog` — "Our blog"
  eyebrow, "Recent Posts from our blog" heading, blurb, three `rafter-8..10`
  post cards (Travel · 31st January, 2018 · "Low Cost Advertising") each
  with outline "Read Details" ButtonLink → `#blog`) → Footer
  (`id="contact"` charcoal footer: yellow "R" + "Rafter" → `#home`, blurb,
  social links X / Facebook / LinkedIn / Instagram (inline-SVG BrandIcon),
  "Newsletter" + `mailto:hello@rafter.studio`, "Quick Links" nav → page
  anchors, © current year Rafter + Component Dock credit line).
- **Design tokens (from the React twin's `globals.css`, measured from the
  reference stylesheet):** brand yellow `#faba00` (buttons, eyebrows, icon
  tiles, accents), brand-dark (hover) `#d89f00`; accent brighter yellow
  `#ffc93c`; ink `#222222` (headings, charcoal); mist `#777777`; paper
  `#f9f9ff`; charcoal `#222222` (navbar/hero overlay/footer base). A
  `--color-primary-*` scale carries the brand yellow so shared ui
  `Button`/`ButtonLink` primary variants resolve to it. Fonts:
  **Heebo** (display) 400/500/700/800 + **Roboto** (body) 300/400/500/700
  via a Google Fonts `<link>` tag in the root layout; `next/font` avoided
  because its bundler-only loader does not run under vitest. The page starts
  in light mode (`useState(false)` in the Navbar, matching the reference) —
  the toggle flips the `.dark` class on `<html>` with unmount cleanup.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/rafter-<n>/<w>/<h>` — hero, furniture 1..3, projects
  4..7, blog 8..10); icons → lucide-react (Menu, X, Moon, Sun, Mail, Wrench,
  BadgeCheck, Headphones, GraduationCap, Star, ThumbsUp); social brands →
  inline SVG BrandIcon (lucide-react dropped brand glyphs); no assets
  copied. Layout, copy, colours and behaviour are otherwise identical to the
  React twin.

Rafter lives in `apps/rafter` and uses shared components from
`packages/ui` (`ButtonLink`, `cn`).

## Design tokens

| Token                       | Value     | Evidence in the reference                                                                                                                                                                                        |
| --------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#faba00` | live sheet paints it ×50 — `background` on `.header_area .navbar .nav .nav-item.submenu ul .nav-item:hover .nav-link`; style.css (66,690 B, sha256 6066da362eac) · <https://preview.colorlib.com/theme/woodrox/> |
| Surface (measured)          | `#f8b600` | paints it ×19 — `background` on `.genric-btn.primary`; style.css (66,690 B, sha256 6066da362eac) · <https://preview.colorlib.com/theme/woodrox/>                                                                 |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
live-sheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Rafter", anchor links to the page's sections, a dark-mode toggle button,
and a hamburger that opens a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Rafter page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Rafter" with a yellow "R" tile linking to `#home`
- **AND** the main navigation SHALL contain links to Home, About, Projects, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered (starting light, matching the reference)
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode (Sun in dark mode, Moon in light mode)

#### Scenario: Dark-mode unmount cleanup

- **GIVEN** the navbar was toggled into dark mode
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root element

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the hamburger button
- **THEN** a "Mobile navigation" menu SHALL appear with the same section links
- **AND** choosing a link SHALL close the menu
- **AND** the toggle SHALL expose `aria-expanded`

### Requirement: Hero section

The system SHALL render a full-width hero with an eyebrow, a level-1
headline, supporting copy, and a "Get Started" call to action.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the eyebrow "Architecture & Interiors"
- **AND** it SHALL contain a level-1 heading matching "Precise concept design"
- **AND** it SHALL show a "Get Started" link with `href="#projects"`

### Requirement: Furniture section

The system SHALL render a furniture section with a heading and product
cards.

#### Scenario: Furniture content

- **GIVEN** the page is rendered
- **WHEN** the furniture section (`#about`) is displayed
- **THEN** it SHALL contain the heading "Most Popular Furnitures"
- **AND** it SHALL show three "Green Butter Sofa" cards with images

### Requirement: Projects section

The system SHALL render a projects section with a photo gallery whose
cards link to the contact anchor.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section (`#projects`) is displayed
- **THEN** it SHALL contain the heading "Alex Complex for esidence"
- **AND** it SHALL show four project images with caption headings
- **AND** each project card SHALL link to `#contact`

### Requirement: Features section

The system SHALL render a features section with a heading and six feature
cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain the heading "Some Features that Made us Unique"
- **AND** it SHALL show six feature cards with titles and descriptions

### Requirement: Blog section

The system SHALL render a blog section with post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section (`#blog`) is displayed
- **THEN** it SHALL contain the heading "Recent Posts from our blog"
- **AND** it SHALL show three post cards with category, date, and title "Low Cost Advertising"
- **AND** each post card SHALL show a "Read Details" link with `href="#blog"`

### Requirement: Footer

The system SHALL render a footer with a newsletter block, quick links,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer (`id="contact"`) is displayed
- **THEN** it SHALL contain the heading "Newsletter" and a `mailto:hello@rafter.studio` link
- **AND** it SHALL contain a "Quick links" navigation to the page's anchors
- **AND** it SHALL show social links labelled X, Facebook, LinkedIn, and Instagram
- **AND** it SHALL show a copyright line "© <year> Rafter. All rights reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main,
and contentinfo landmarks, a fixed section order, resolved in-page anchors,
and documented heading counts.

#### Scenario: Landmarks and title

- **GIVEN** the Rafter app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in exactly one banner landmark, all sections in exactly one main landmark, and the Footer in exactly one contentinfo landmark
- **AND** the document metadata title SHALL be "Rafter — Architecture Template"

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** their ids SHALL be `home`, `about`, `projects`, `null` (the id-less features band), `blog`

#### Scenario: Heading counts

- **GIVEN** the page is rendered
- **WHEN** headings are counted by level
- **THEN** there SHALL be exactly 1 level-1 heading (the hero headline)
- **AND** exactly 5 level-2 headings (Furniture, Projects, Features, Blog, Newsletter)
- **AND** exactly 17 level-3 headings (3 furniture + 4 project captions + 6 features + 3 blog posts + Quick Links)

#### Scenario: Anchor sweep

- **GIVEN** the page is rendered
- **WHEN** every `href="#…"` anchor on the page is inspected
- **THEN** each anchor's target id SHALL exist in the document

### Requirement: Document metadata and fonts

The system SHALL export App Router metadata (title + description) and load
the Heebo and Roboto Google Fonts stylesheets in the root layout.

#### Scenario: Metadata export

- **GIVEN** the app's root layout
- **WHEN** it is inspected
- **THEN** `metadata.title` SHALL be "Rafter — Architecture Template"
- **AND** `metadata.description` SHALL mention Rafter and Next.js

#### Scenario: Google Fonts

- **GIVEN** the root layout is rendered
- **WHEN** the document head is inspected
- **THEN** a stylesheet link to `fonts.googleapis.com/css2` SHALL request `Heebo:wght@400;500;700;800` and `Roboto:wght@300;400;500;700` with `display=swap`
- **AND** preconnect links to `fonts.googleapis.com` and `fonts.gstatic.com` SHALL be present

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer. The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/rafter/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/rafter/` is inspected
- **THEN** none SHALL contain the source site's name, domain, a URL pointing at it, or the source template's name
- **AND** no filename under `apps/rafter/` SHALL reference the source site or template

## Verification checklist

- [x] Navigation bar — site name "Rafter", links Home/About/Projects/Blog/Contact, dark-mode toggle with unmount cleanup, mobile menu with `aria-expanded`
- [x] Hero section — level-1 heading matching "Precise concept design" and a "Get Started" link → `#projects`
- [x] Furniture section — heading "Most Popular Furnitures" with three "Green Butter Sofa" cards
- [x] Projects section — heading "Alex Complex for esidence", four captioned project images → `#contact`
- [x] Features section — heading "Some Features that Made us Unique" with six feature cards
- [x] Blog section — heading "Recent Posts from our blog" with three post cards and "Read Details" → `#blog`
- [x] Footer — Newsletter + mailto, Quick links navigation, X/Facebook/LinkedIn/Instagram socials, copyright line
- [x] Page composition — exactly one banner/main/contentinfo landmark, section ids `home, about, projects, null, blog`, heading counts 1/5/17, every in-page anchor resolves
- [x] Document metadata and fonts — `metadata.title` "Rafter — Architecture Template", Heebo + Roboto stylesheet with `display=swap` and preconnects
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source template's name in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
