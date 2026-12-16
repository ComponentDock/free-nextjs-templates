# Template: Bastion (Architecture Template)

## Purpose

Bastion is a single-page architecture landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
free "Tough" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** "Tough" — architecture template (source link in
  TEMPLATES.md).
- **Primary reference:** the React twin `/root/free-react-templates/apps/bastion`
  — this port is section-for-section from it (layout, copy, colours, fonts,
  responsive behaviour), converting `document.title` → the App Router
  `metadata` export, the Vite entry (`index.html`/`main.tsx`) → App Router
  `layout.tsx`/`page.tsx`, and keeping the static export valid (no
  server-only APIs, no dynamic routes).
- **Secondary reference:** the live preview and the screenshot linked in
  TEMPLATES.md (the screenshot shows the older slider layout; the React
  twin's implemented design is authoritative for this port).
- **Section order (1:1):** Navbar (mint "B" tile + "Bastion" wordmark →
  `#home`, numbered links 01 Home / 02 About / 03 Services / 04 Pricing /
  05 Portfolio / 06 Blog → `#testimonials` / 07 Contact, dark-mode toggle
  starting light with unmount cleanup, hamburger → full-screen mobile menu)
  → Hero (`#home`, full-height charcoal photo carousel: "Featured
  Projects" eyebrow, level-1 `#01 Exterior Building` etc., four slides
  `#01 Exterior Building` / `#02 American Building` / `#03 Louie's
Residences` / `#04 Business Building` with prev/next wrap-around and
  jump dots, mint "Request a quote" ButtonLink → `#contact`, outline
  "View our work" → `#portfolio`) → Counter band (`#about` — photo band
  over charcoal, 4 stats: 250 Finished Projects / 1,200 Happy Customers /
  9,500 Working Hours / 750 Cups of Coffee, outline "Explore Further" →
  `#portfolio`) → Services (`#services` — "What we do" eyebrow, "Services"
  heading, four icon cards: Interior Design (DraftingCompass), Concept
  Design (Lightbulb), Residential Design (Home), Hospitality Design
  (Building2), each with blurb + "Learn More" → `#contact`) → Quote CTA
  (id-less charcoal band — "Let's talk" eyebrow, "Get started" heading,
  copy, mint "Request a quote" ButtonLink → `#contact`) → Portfolio
  (`#portfolio` — "Our work" eyebrow, "Portfolio" heading, blurb, eight
  cards `bastion-6..13` titled Residence Work 01–08 → `#contact`) →
  Testimonials (`#testimonials` — "Testimonials" eyebrow, "Clients Says",
  three quote cards: Dennis Green / Architect, Sarah Mitchell / Interior
  Designer, James Carter / Retail Owner) → Pricing (`#pricing` — "Pricing"
  eyebrow, "Choose your plan", three plans Basic / Standard (featured,
  "Free 30 Day Trial") / Premium, each `$29 per month` + feature list +
  CTA → `#contact`) → Footer (`id="contact"` charcoal footer: mint "B" +
  "Bastion" → `#home`, blurb, social circles X / Facebook / LinkedIn /
  Instagram (inline-SVG BrandIcon), "Contact Us" + `mailto:hello@bastion.studio`,
  "Quick Links" nav → page anchors, © current year Bastion + Component
  Dock credit line).
- **Design tokens (from the React twin's `globals.css`, measured from the
  reference stylesheet):** brand mint `#53d397` (buttons, eyebrows, icon
  tiles, accents), brand-dark (hover) `#3fbf82`; accent lighter mint
  `#79efb4`; ink `#1b212c` (headings); mist `#6c757d`; paper `#f8f9fa`;
  charcoal `#1b212c` (hero/counter/quote/testimonials/footer base). A
  `--color-primary-*` scale carries the brand mint so shared ui
  `Button`/`ButtonLink` primary variants resolve to it. Font:
  **Montserrat** 300–900 (display + body — the reference loads only
  Montserrat) via a Google Fonts `<link>` tag in the root layout;
  `next/font` avoided because its bundler-only loader does not run under
  vitest. The page starts in light mode (`useState(false)` in the Navbar,
  matching the reference) — the toggle flips the `.dark` class on `<html>`
  with unmount cleanup.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/bastion-<n>/<w>/<h>` — hero 1..4, counter band 5,
  portfolio 6..13); icons → lucide-react (Menu, X, Moon, Sun, ArrowRight,
  ChevronLeft, ChevronRight, DraftingCompass, Lightbulb, Home, Building2,
  Check, Quote, Mail); social brands → inline SVG BrandIcon (lucide-react
  dropped brand glyphs); no assets copied. Layout, copy, colours and
  behaviour are otherwise identical to the React twin.

Bastion lives in `apps/bastion` and uses shared components from
`packages/ui` (`ButtonLink`, `Card`, `cn`).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                             |
| --------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#53d397` | primary mint painted across the reference stylesheet — buttons, accents and hover states (17 refs in `css/style.css`) |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Bastion",
numbered anchor links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Bastion page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Bastion" and links to Home, About, Services, Pricing, Portfolio, Blog, and Contact
- **AND** the navbar SHALL show the numbered labels `01` through `07` and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle's accessible label SHALL reflect the current mode
- **AND** unmounting the navbar SHALL remove the `.dark` class from the root

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the menu button
- **THEN** a mobile navigation SHALL open with the same section links
- **AND** the user SHALL be able to close it via the close button or by choosing a link

### Requirement: Hero slider

The system SHALL render a hero carousel with four slides and keyboard-accessible navigation controls.

#### Scenario: Hero slides

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show slide 1 with the label `#01 Exterior Building`
- **AND** the slides SHALL advance to `#02 American Building`, `#03 Louie's Residences`, and `#04 Business Building` via next/dot controls

#### Scenario: Hero controls

- **GIVEN** the hero slider is displayed
- **WHEN** the user presses the next, previous, or dot controls
- **THEN** the visible slide SHALL change to the selected one
- **AND** next SHALL wrap from the last slide to the first and previous SHALL wrap from the first to the last

#### Scenario: Hero calls to action

- **GIVEN** the hero slider is displayed
- **WHEN** its call-to-action links are inspected
- **THEN** "Request a quote" SHALL link to `#contact` and "View our work" SHALL link to `#portfolio`

### Requirement: Counter band

The system SHALL render a stats band with four counters and an "Explore
Further" call to action.

#### Scenario: Counter content

- **GIVEN** the page is rendered
- **WHEN** the counter section is displayed
- **THEN** it SHALL show the labels Finished Projects, Happy Customers, Working Hours, and Cups of Coffee
- **AND** it SHALL show an "Explore Further" button linking to `#portfolio`

### Requirement: Services section

The system SHALL render a services section with a heading and four service
cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Services"
- **AND** it SHALL show four service cards titled Interior Design, Concept Design, Residential Design, and Hospitality Design
- **AND** each card SHALL have a "Learn More" link to `#contact`

### Requirement: Quote call to action

The system SHALL render a quote band with a heading and a "Request a
quote" button.

#### Scenario: Quote content

- **GIVEN** the page is rendered
- **WHEN** the quote section is displayed
- **THEN** it SHALL show the heading "Get started"
- **AND** it SHALL show a "Request a quote" button linking to `#contact`

### Requirement: Portfolio section

The system SHALL render a portfolio section with a heading and eight work
items.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL contain a heading "Portfolio"
- **AND** it SHALL show eight work items (Residence Work 01–08) as seeded images linking to `#contact`

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and client
quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Clients Says"
- **AND** it SHALL show three testimonials with author names and roles (Dennis Green / Architect, Sarah Mitchell / Interior Designer, James Carter / Retail Owner)

### Requirement: Pricing section

The system SHALL render a pricing section with three plans.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show three plans: Basic Plan, Standard Plan, and Premium Plan
- **AND** each plan SHALL show a `$29` monthly price, a feature list, and a call-to-action link to `#contact`
- **AND** the featured Standard plan SHALL carry the note "Free 30 Day Trial"

### Requirement: Footer

The system SHALL render a footer with contact info, quick links, social
links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a "Contact Us" heading, a `mailto:hello@bastion.studio` link, a "Quick Links" navigation, and a copyright line naming Bastion
- **AND** it SHALL show social links labelled X, Facebook, LinkedIn, and Instagram

### Requirement: Document metadata

The system SHALL export page metadata with the title "Bastion —
Architecture Template" from the App Router root layout, replacing the
reference's runtime `document.title` assignment.

#### Scenario: Metadata title

- **GIVEN** the root layout is loaded
- **WHEN** its exported metadata is inspected
- **THEN** `title` SHALL be "Bastion — Architecture Template"
- **AND** `description` SHALL mention Bastion and Next.js

### Requirement: Google Fonts

The root layout SHALL load Montserrat (weights 300–900, `display=swap`)
from Google Fonts with preconnect hints, as a `<link>` tag in `<head>`.

#### Scenario: Font stylesheet

- **GIVEN** the root layout is rendered
- **WHEN** the document head is inspected
- **THEN** a stylesheet link to `fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900` with `display=swap` SHALL be present

### Requirement: Page composition

The system SHALL compose all sections on one page with the reference's
section order, a main landmark, and resolvable in-page anchors.

#### Scenario: Full page render

- **GIVEN** the Bastion page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be the banner landmark, all sections SHALL be inside the single main landmark, and the footer SHALL be the contentinfo landmark
- **AND** main's sections SHALL appear in the order: `home` (hero), `about` (counter band), `services`, id-less quote band, `portfolio`, `testimonials`, `pricing`

#### Scenario: Anchor sweep

- **GIVEN** the rendered page
- **WHEN** every `#`-prefixed anchor href is resolved
- **THEN** each referenced id SHALL exist in the document (`#home`, `#about`, `#services`, `#pricing`, `#portfolio`, `#testimonials`, `#contact`)

### Requirement: Accessibility

The page SHALL expose a sane heading structure and named icon controls.

#### Scenario: Heading structure

- **GIVEN** the page is rendered
- **WHEN** headings are counted
- **THEN** there SHALL be exactly one level-1 heading (the hero slide title), six level-2 headings (Services, Get started, Portfolio, Clients Says, Choose your plan, Contact Us), and sixteen level-3 headings (4 services + 8 portfolio cards + 3 plan names + Quick Links)

#### Scenario: Named controls

- **GIVEN** the interactive controls are rendered
- **WHEN** their accessible names are inspected
- **THEN** the slide dots, prev/next buttons, dark-mode toggle, and menu toggle SHALL all expose non-empty accessible names

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/bastion/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/bastion/` is inspected (excluding `node_modules/`, `.next/`, `out/`)
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it, nor the source template's name
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site or the source template's name in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Bastion", links Home, About, Services, Pricing, Portfolio, Blog, Contact, numbered `01`–`07`, dark-mode toggle with unmount cleanup, mobile menu
- [x] Hero slider — slide 1 labelled `#01 Exterior Building`, four slides, next/prev wrap-around, dots, CTA links `#contact` / `#portfolio`
- [x] Counter band — Finished Projects, Happy Customers, Working Hours, Cups of Coffee + "Explore Further" → `#portfolio`
- [x] Services section — heading "Services" + four cards with "Learn More" → `#contact`
- [x] Quote call to action — heading "Get started" + "Request a quote" → `#contact`
- [x] Portfolio section — heading "Portfolio" + eight Residence Work items → `#contact`
- [x] Testimonials section — heading "Clients Says" + three authors with roles
- [x] Pricing section — Basic / Standard / Premium, `$29 per month`, "Free 30 Day Trial" note, CTAs → `#contact`
- [x] Footer — "Contact Us", `mailto:` link, Quick Links, social labels X / Facebook / LinkedIn / Instagram, copyright line
- [x] Document metadata — title "Bastion — Architecture Template", description mentions Bastion and Next.js
- [x] Google Fonts — Montserrat 300–900 `display=swap` `<link>` in the layout head
- [x] Page composition — banner/main/contentinfo landmarks, section order home, about, services, id-less quote band, portfolio, testimonials, pricing
- [x] Anchor sweep — every `#`-anchor resolves to an existing id
- [x] Accessibility — 1 level-1, 6 level-2, 16 level-3 headings; named icon controls
- [x] Component Dock attribution — footer link to https://www.componentdock.com/
- [x] No source-site references in any app file or filename
