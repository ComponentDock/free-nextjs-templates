# Template: Mocha (Coffee Shop Template)

## Purpose

Mocha is a single-page coffee shop landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Brewhouse" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router + React
19 + Tailwind CSS 4 + TypeScript, statically exported.

## Design reference (replication findings)

- **Original:** ColorLib "Brewhouse" — coffee shop template
  (source: https://colorlib.com/wp/template/brewhouse/).
- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/mocha`, ported section-for-section (same
  layout, copy, colors, fonts, responsive behaviour); Vite-specific code
  (`index.html` entry with the Google Fonts `<link>` and runtime
  `document.title` effect) → Next App Router conventions
  (`app/layout.tsx` `metadata` export + `<link>` fonts in `<head>`).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`brewhouse-template-1770211139958.jpg`) and the live preview
  https://preview.colorlib.com/theme/brewhouse/.
- **Section order (1:1):** Navbar (sticky: coffee-cup "Mocha" logo →
  `#menu`, Menu → `#menu` / Our Story → `#story` / Process → `#process` /
  Shop → `#shop`, "Order Online" pill button → `#join`, dark-mode toggle)
  → Hero (eyebrow "Specialty Coffee Roasters", level-1 "Crafted with
  Passion & Precision", blurb, "View Our Menu" → `#menu` + "Order Online"
  → `#join`, circular seeded hero image, "Scroll" indicator) → Menu
  (`#menu`: "Our Menu" + 3 category cards — Espresso Drinks, Pour Overs,
  Cold Drinks — 9 priced drinks, "Popular" badges) → Story (`#story`: 4
  stat cards + "From Portland, With Love" + two paragraphs + "Learn More
  About Us" → `#process`) → Process (`#process`: "From Origin to Cup" + 4
  numbered steps Sourcing / Roasting / Cupping / Serving) → Shop
  (`#shop`: dark "Take It Home" band + 3 bean products with prices,
  "Bestseller" badge, "Add to Cart" buttons, "Shop All Coffee" → `#menu`)
  → Testimonials (id-less: "What People Are Saying" + 3 attributed quote
  cards with 5-star rows) → Newsletter (`#join`: "Join the Club" email
  form → confirmation message) → Footer (brand blurb, Menu / Shop /
  Company link columns, Hours / Contact / Flagship Location blocks,
  GitHub / X / LinkedIn socials, copyright bar, Component Dock credit).
- **Design tokens:** warm coffee palette in `@theme` — primary brown
  scale (`#fdf8f6 50 / #f2e8e5 100 / #eaddd7 200 / #e0cec7 300 / #d2bab0
400 / #a18072 500 / #846358 600 / #6f574d 700 / #5c4a41 800 / #4a3b34
900 / #362b26 950`), amber badges/stars (`#facc15`), class-based dark
  mode toggled on `<html>`; fonts **DM Sans** (body/sans) + **Playfair
  Display** (display/serif) via Google Fonts `<link>` in the root layout.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/mocha-hero/640/640`,
  `mocha-shop-1|2|3/400/300`); icons → lucide-react (brand icons GitHub/X/
  LinkedIn → inline SVGs); title via the `metadata` export instead of a
  runtime `document.title` effect; no asset/CSS/font-file copying.

Mocha lives in `apps/mocha` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, cn).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                          |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Brand (stated in this prep) | `#a18072` | live sheet paints it ×9 — `outline-color` on `:focus-visible`; Base.umyEL11O.css (32,739 B, sha256 a44422f20817) · <https://preview.colorlib.com/theme/brewhouse/> |

- `@theme` primary brown scale: `#fdf8f6 50 / #f2e8e5 100 / #eaddd7 200 /
#e0cec7 300 / #d2bab0 400 / #a18072 500 / #846358 600 / #6f574d 700 /
#5c4a41 800 / #4a3b34 900 / #362b26 950`.
- Dark surfaces: gray-950 (`#030712`) shell, gray-900 (`#111827`)
  secondary bands, gray-800 (`#1f2937`) card borders in dark mode.
- Amber accents: `#facc15` (Popular / Bestseller badges, star ratings).
- `@custom-variant dark (&:where(.dark, .dark *))` — class-based dark mode.
- `--font-sans: 'DM Sans'`, `--font-display: 'Playfair Display'` (Google
  Fonts `<link>` in the layout).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Mocha",
anchor links to the page's sections, an "Order Online" button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Mocha page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Mocha"
- **AND** the navbar SHALL show links to Menu, Our Story, Process, and Shop
- **AND** the navbar SHALL show an "Order Online" link and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** unmounting the navbar SHALL remove the `.dark` class again

### Requirement: Hero section

The system SHALL render a full-width hero with an eyebrow, a level-1
headline, a blurb, and two call-to-action links.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the eyebrow "Specialty Coffee Roasters"
- **AND** it SHALL contain a level-1 heading whose text mentions "Crafted
  with Passion" and "Passion & Precision"
- **AND** it SHALL show a blurb paragraph
- **AND** it SHALL show "View Our Menu" and "Order Online" links

### Requirement: Menu section

The system SHALL render a menu section with a heading and at least three
drink categories, each with priced items.

#### Scenario: Menu content

- **GIVEN** the page is rendered
- **WHEN** the menu section is displayed
- **THEN** it SHALL contain a heading "Our Menu"
- **AND** it SHALL show the categories Espresso Drinks, Pour Overs, and
  Cold Drinks
- **AND** it SHALL show at least nine drink items with prices (e.g.
  Espresso $3.50, Cortado $4.50, Cappuccino $5.00, Ethiopian Yirgacheffe
  $6.00, Colombian Huila $5.50, Guatemalan Antigua $5.50, Cold Brew
  $5.00, Iced Latte $5.50, Nitro Cold Brew $6.00)
- **AND** at least one drink SHALL carry a "Popular" badge

### Requirement: Story section

The system SHALL render a story section with a stats row, a heading, a
blurb, and a link.

#### Scenario: Story content

- **GIVEN** the page is rendered
- **WHEN** the story section is displayed
- **THEN** it SHALL contain a heading "From Portland, With Love"
- **AND** it SHALL show a stats row with 15+ Years Roasting, 12 Origin
  Countries, 3 Portland Locations, and 50k+ Happy Customers
- **AND** it SHALL show two blurb paragraphs and a "Learn More About Us"
  link

### Requirement: Process section

The system SHALL render a process section with a heading and four numbered
steps.

#### Scenario: Process content

- **GIVEN** the page is rendered
- **WHEN** the process section is displayed
- **THEN** it SHALL contain a heading "From Origin to Cup"
- **AND** it SHALL show the four steps Step 1 Sourcing, Step 2 Roasting,
  Step 3 Cupping, and Step 4 Serving

### Requirement: Shop section

The system SHALL render a shop section with a heading and three products,
each with a price and an "Add to Cart" button.

#### Scenario: Shop content

- **GIVEN** the page is rendered
- **WHEN** the shop section is displayed
- **THEN** it SHALL contain a heading "Take It Home"
- **AND** it SHALL show the products House Blend ($18.00), Single Origin -
  Ethiopia ($22.00), and Decaf Blend ($19.00)
- **AND** each product SHALL have an "Add to Cart" button and a "/ 12oz
  bag" unit label
- **AND** the House Blend SHALL carry a "Bestseller" badge
- **AND** the section SHALL show a "Shop All Coffee" link

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and three
quotes with attributed names.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What People Are Saying"
- **AND** it SHALL show at least three testimonials with names and roles
  (Michael Chen / Coffee Enthusiast, Sarah Williams / Food Blogger, David
  Park / Home Barista)
- **AND** each testimonial SHALL show a 5-out-of-5 star rating

### Requirement: Newsletter section

The system SHALL render a newsletter section with a heading, an email
input, and a subscribe button that confirms a successful subscription.

#### Scenario: Newsletter content

- **GIVEN** the page is rendered
- **WHEN** the newsletter section is displayed
- **THEN** it SHALL contain a heading "Join the Club"
- **AND** it SHALL show an email input and a "Subscribe" button

#### Scenario: Newsletter submit

- **GIVEN** the newsletter section is displayed
- **WHEN** the user types an email and presses Subscribe
- **THEN** the form SHALL show a confirmation message in a `role="status"`
  element
- **AND** the email input SHALL no longer be present

#### Scenario: Newsletter empty submit

- **GIVEN** the newsletter section is displayed
- **WHEN** the user submits the form with an empty email
- **THEN** the form SHALL stay in place with the input visible

### Requirement: Footer

The system SHALL render a footer with link columns, hours, contact
details, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Menu, Shop, Company)
- **AND** it SHALL show Hours, Contact, and Flagship Location details
- **AND** it SHALL show social links (GitHub, X, LinkedIn)
- **AND** it SHALL show a copyright line mentioning "Mocha" and a "More
  templates at Component Dock" credit

### Requirement: Document metadata

The system SHALL declare the document metadata in the App Router root
layout: the title "Mocha — Astro Template" and the DM Sans + Playfair
Display stylesheets loaded from Google Fonts via `<link>` elements.

#### Scenario: Title and fonts

- **GIVEN** the Mocha app is rendered
- **WHEN** the root layout is evaluated
- **THEN** `metadata.title` SHALL be "Mocha — Astro Template"
- **AND** the layout SHALL render Google Fonts `<link>` elements for DM
  Sans and Playfair Display with `display=swap`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, section ids in the reference order, and a document title.

#### Scenario: Full page render

- **GIVEN** the Mocha app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the section ids in `main` SHALL be in reference order: `null`
  (hero), `menu`, `story`, `process`, `shop`, `null` (testimonials),
  `join`

#### Scenario: Heading levels

- **GIVEN** the Mocha page is rendered
- **WHEN** the headings are collected
- **THEN** there SHALL be exactly one level-1 heading (the hero
  headline), six level-2 headings (Menu, Story, Process, Shop,
  Testimonials, Newsletter), thirteen level-3 headings (3 menu categories
  - 4 process steps + 3 shop products + 3 footer columns) and twelve
    level-4 headings (9 drink names + Hours / Contact / Flagship Location)

#### Scenario: Anchor sweep

- **GIVEN** the Mocha page is rendered
- **WHEN** every `href^="#"` anchor on the page is inspected
- **THEN** each anchor SHALL resolve to an element id on the page
- **AND** the dangling-anchor set SHALL be empty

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
`apps/mocha/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/mocha/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `bash scripts/verify-app.sh mocha` passes (typecheck, lint, 100%
      coverage, build)
- [x] `npx openspec validate --specs` passes
- [x] Navigation bar — site name "Mocha", section links (Menu, Our Story,
      Process, Shop), "Order Online" button, dark toggle (both directions + unmount cleanup)
- [x] Hero — eyebrow "Specialty Coffee Roasters", level-1 "Crafted with
      Passion & Precision", blurb, "View Our Menu" + "Order Online" links
- [x] Menu section — heading "Our Menu" + 3 categories + 9 priced drinks + "Popular" badge
- [x] Story section — heading "From Portland, With Love" + 4 stats + 2
      paragraphs + "Learn More About Us" link
- [x] Process section — heading "From Origin to Cup" + 4 numbered steps
- [x] Shop section — heading "Take It Home" + 3 products with prices +
      "Add to Cart" buttons + "Bestseller" badge + "Shop All Coffee" link
- [x] Testimonials section — heading "What People Are Saying" + 3
      attributed quotes with star ratings
- [x] Newsletter section — heading "Join the Club" + email input +
      Subscribe button + confirmation on submit + form kept on empty
      submit
- [x] Footer — 3 link columns (Menu, Shop, Company), Hours / Contact /
      Flagship Location, socials, copyright line
- [x] Document metadata — title "Mocha — Astro Template" + DM Sans /
      Playfair Display `<link>` fonts
- [x] Page composition — landmarks, section ids in reference order
      (`null` hero, `menu`, `story`, `process`, `shop`, `null`
      testimonials, `join`), heading counts 1/6/13/12, anchor sweep with
      an empty dangling set
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
