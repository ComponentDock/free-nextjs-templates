# Template: Wagly (Dog Breed Landing — Hero Slider, Team, Breed Collections, Blog)

## Purpose

Wagly is a single-page dog-breed landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
free "Breed" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router (static export) +
React 19 + Tailwind CSS 4 + TypeScript.

The original is a clean, warm dog-care landing: a full-height hero slider
("We Love Pets" / "Care for dogs"), an about block ("It's a Dog Life"), a team
row ("Every Dog Needs A Good Owner"), a dog-breed collection grid, a blog
section, and a dark footer. Wagly recreates that structure section-for-section
with matching layout, colors, typography, and content types (no source assets
copied).

## Design reference (replication findings)

- **Original:** free "Breed" — dog website template
  (source: https://colorlib.com/wp/template/breed/).
- **Live demo DOM analyzed:** `https://preview.colorlib.com/theme/breed/`
  (HTTP 200; full rendered DOM + `css/style.css` extracted). The TEMPLATES.md
  screenshot (`breed-free-template.jpg`) is the visual reference; the design
  below is reconstructed from the DOM structure and CSS tokens.
- **Section order (1:1):**
  1. Dark navbar (`navbar-dark bg-dark`): brand "wagly" (uppercase,
     letter-spacing .2em, amber `<span>` accent) + links Home, About, Breed,
     Blog, Contact (recreated as in-page anchors About / Breeds / Blog /
     Contact).
  2. Hero slider (2 slides, full-height, min 700px, bg image +
     `rgba(0,0,0,.2)` overlay):
     - Slide 1: h1 "We Love Pets" + paragraph + "Get Started"
       (`.btn-outline-white`) + "Download" (`.btn-link`, white).
     - Slide 2: h1 "Care for dogs" + paragraph + same buttons.
  3. About: "It's a Dog Life" (h2) + small sub heading "Curious story of
     Dogs" (amber) + two paragraphs; image column + text column.
  4. Team (`bg-light`): h2 "Every Dog Needs A Good Owner" + lead paragraph +
     4 member cards (photo + name): Mellisa Howard, Mike Richardson, Charles
     White, Laura Smith.
  5. Breed collections (`border-t`): h2 "Dog Breed Collections" + lead
     paragraph + 6 cards (photo + name): German Shepherd, Labrador, Bulldog,
     Rottweiler, Beagle, Golden Retriever.
  6. Blog: h2 "Recent Blog Post" + lead + 3 post cards (date
     "Feb 26th, 2018", h3 title, excerpt, "Read more" `.btn-primary .btn-sm`):
     "How to Train Your Dog", "Find The Right Food For Your Dogs",
     "Dog's Affections To Owner".
  7. Footer (bg `#262626`): "About The Breed" blurb column (recreated as
     "About Wagly" — the app must not carry the source name), "Contact Info"
     (Address: 34 Street Name, City Name Here, United States; Telephone:
     +1 242 4942 290; Email: info@yourdomain.com), "Quick Links" (About, Terms
     of Use, Disclaimers, Contact), copyright line + social icons.
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#ffc107** (amber) — `.section-heading
    .small-sub-heading`, footer links, navbar brand span; hover **#ffce3a**.
  - Light section background: **#f8f9fa** (`bg-light`).
  - Footer: **#262626** dark background, white/50 body text, white bold h3.
  - Text: headings dark, body gray; section heading h2 large (50px).
  - Font: **"Open Sans"** (`font-family: "Open Sans", Arial, sans-serif`).
  - Buttons: `.btn-primary` — white text, 2px border, amber bg, hover →
    solid `#ffce3a`; `.btn-outline-white` — 2px white border, white text,
    transparent bg; `.btn-link` white; `.btn-sm` 12px.
  - Section padding: `7em 0`; post-meta: 14px, `letter-spacing: .2em`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/wagly-<n>/<w>/<h>`); icons → lucide-react
  (ChevronLeft, ChevronRight, Mail, MapPin, Phone); brand social icons →
  inline SVG; Open Sans via a Google Fonts `<link>` in the App Router
  `layout.tsx`; repo-standard Navbar (dark-mode toggle) + Footer chrome.
  Hero slider recreated as a lightweight two-slide carousel with prev/next
  controls and dots. The document title is exported as App Router `metadata`
  (no `document.title` effect under static export). Footer credit line
  paraphrased ("All rights reserved", no source attribution copied verbatim).

Wagly lives in `apps/wagly` and uses shared components from `packages/ui`
(Button). The page composes Navbar + all sections + Footer in
`src/app/page.tsx`, statically exported via `output: 'export'`.

## Design tokens

| Token | Value | Where it is used |
| --- | --- | --- |
| `--color-brand` | `#ffc107` | Brand span, sub headings, link hovers, blog button, carousel dots/arrows hover |
| `--color-brand-hover` | `#ffce3a` | Blog "Read more" hover fill |
| `--color-paper` | `#f8f9fa` | Team section background |
| `--color-night` | `#262626` | Navbar and footer backgrounds |
| `--font-sans` | Open Sans (300/400/600/700) | Whole page, via Google Fonts `<link>` in `layout.tsx` |

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "wagly",
links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Wagly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "wagly" and links to About,
  Breeds, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero slider

The system SHALL render a full-height hero slider with two slides, each with
a headline, a short subheading, and two call-to-action buttons, plus
prev/next controls and slide dots.

#### Scenario: First slide content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** the first slide SHALL contain a level-1 heading "We Love Pets"
- **AND** it SHALL show "Get Started" and "Download" buttons

#### Scenario: Slide navigation

- **GIVEN** the first slide is displayed
- **WHEN** the user activates the next control
- **THEN** the second slide SHALL be displayed with the heading "Care for dogs"

#### Scenario: Slider bounds

- **GIVEN** the first slide is displayed
- **WHEN** the user activates the previous control
- **THEN** the slider SHALL stay on the first slide

### Requirement: About section

The system SHALL render an about section with a heading, a small sub heading,
and two paragraphs of copy.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "It's a Dog Life" and a sub heading
  "Curious story of Dogs"
- **AND** it SHALL show an image beside the text

### Requirement: Team section

The system SHALL render a team section with a heading and four member cards.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL contain a heading "Every Dog Needs A Good Owner"
- **AND** it SHALL show the members "Mellisa Howard" and "Mike Richardson"

### Requirement: Breed collections section

The system SHALL render a breed collections section with a heading and six
breed cards.

#### Scenario: Breed collections content

- **GIVEN** the page is rendered
- **WHEN** the breed collections section is displayed
- **THEN** it SHALL contain a heading "Dog Breed Collections"
- **AND** it SHALL show the breeds "German Shepherd", "Labrador", and
  "Bulldog"

### Requirement: Blog section

The system SHALL render a blog section with a heading and three post cards,
each with a date, title, excerpt, and a "Read more" button.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Recent Blog Post"
- **AND** it SHALL show the post "How to Train Your Dog" with a "Read more"
  button

### Requirement: Footer

The system SHALL render a footer with an about blurb, contact info, quick
links, social icons, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "About Wagly" blurb, "Contact Info" with a
  telephone number, and a "Quick Links" column
- **AND** it SHALL show a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single App Router page with a
main landmark and a page title exported as `metadata`.

#### Scenario: Full page render

- **GIVEN** the Wagly page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the exported `metadata.title` SHALL be "Wagly — Dog Breed Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/wagly/` may contain the source site's name, a source domain URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the
commit/PR text; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/wagly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "wagly" and links to About, Breeds, Blog, Contact
- [x] Hero slider — the first slide SHALL contain a level-1 heading "We Love Pets"
- [x] About section — heading "It's a Dog Life" + sub heading "Curious story of Dogs"
- [x] Team section — heading "Every Dog Needs A Good Owner" + four members
- [x] Breed collections section — heading "Dog Breed Collections" + six breeds
- [x] Blog section — heading "Recent Blog Post" + three posts with "Read more"
- [x] Footer — "About Wagly" blurb, "Contact Info" with telephone, "Quick Links", copyright
- [x] Page composition — Navbar in banner, sections in main, Footer in contentinfo, `metadata.title` = "Wagly — Dog Breed Template"
