# Template: Slick (Barber Shop Landing)

## Purpose

Slick is a single-page barber-shop landing template in the
free-nextjs-templates monorepo. It is the Next.js App Router recreation of
the ColorLib free "Narosundar" design (see TEMPLATES.md), built under the
monorepo stack: Next.js App Router + static export + React 19 + Tailwind
CSS 4 + TypeScript.

The original is a red-accented barber page: a dark hero with a photo
("Welcome to Slick" / "WE'RE THE LAST OF BREED." + "Book Now" / "Free
Quote" CTAs), an about split ("ABOUT Our STORY"), a dark "OUR TOP PRICES"
band (Special Beard Treatment $15.00, Color your Beard $18.00, Wax your
Beard $12.00), two category panels ("For Hair" / "For Beard", each with
four "From $10.00" services), a "Our Services" row (Stylish hair cut, Cut
& hair style, Color & hair wash), an "Instagram" strip of six photos, a
"Customers Say About Us" pair of testimonials, and a dark footer with
contact info, opening hours, and social links. Slick recreates that
structure section-for-section with matching layout, colors, typography,
and content types (no source-site assets copied). The React pipeline
ships the same design as `apps/slick`; this app ports that twin
section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Narosundar" — free barber shop website template
  (source: https://colorlib.com/wp/template/narosundar/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/narosundar/`
  - its stylesheet. The rendered DOM is the reference below; the
    TEMPLATES.md screenshot (`narosundar-colorlib-template.jpg`) confirms
    the visual design (dark hero/bands, red accents, light sections).
- **Section order (1:1):**
  1. Header: "Slick." logo + nav (Home, About, Services, Prices, Contact)
     - dark-mode toggle + hamburger + "Free Quote" button.
  2. Hero (`#home`): dark coal background, "Welcome to Slick" kicker,
     "WE'RE THE LAST OF BREED." headline, supporting copy, "Book Now"
     (red) + "Free Quote" (outline) CTAs, barber photo.
  3. About (`#about`): split with image + "ABOUT Our STORY" copy +
     "View Prices" link.
  4. Prices (`#prices`): dark band, "OUR TOP PRICES" + 3 priced rows
     (Special Beard Treatment $15.00, Color your Beard $18.00, Wax your
     Beard $12.00).
  5. Categories: "All We Do for You" + 2 photo panels — For Hair (Trim
     your Hair, Special Hair Cut, Color your Hair, Style your Hair) and
     For Beard (Trim your Hair, Special Beard Treatment, Color your
     Beard, Wax your Beard), each row "From $10.00".
  6. Services (`#services`): "Our Services" + 3 icon cards (Stylish hair
     cut, Cut & hair style, Color & hair wash).
  7. Instagram: "Instagram" + 6 photo tiles.
  8. Testimonials: "Customers Say About Us" + 2 quotes (Wilma Mumduya,
     Jimmy Changa) with initials avatars.
  9. Footer (`#contact`): Slick. wordmark + blurb + social links (GitHub,
     X, LinkedIn), Contact Info (659, Rocky beach bullevard, santa monica,
     USA · Los Angeles, United States · 913-473-7000 ·
     contact@slickbarber.com), Opening Hours (Monday — Friday 9am — 6pm /
     Saturday 9am — 4pm / Sunday Closed), copyright bar.
- **Design tokens extracted from the source stylesheet:**
  - Brand color: **#fb0000** (red — accents) + CTA blue **#2845ba**
    (Free Quote / Book Now buttons).
  - Dark bands/footer **#150303**; light section backgrounds **#f9f9ff**
    / lavender **#f0e9ff**; muted text **#999999**.
  - Fonts: **"Chivo"** (sans headings) + **"Open Sans"** (body) via
    Google Fonts.
  - Buttons: uppercase, letter-spaced; hero "Book Now" red filled.
- **Recreation decisions (from the React twin):** repo-standard Navbar
  (site name "Slick.", Home / About / Services / Prices / Contact links,
  "Free Quote" CTA → `#contact`, dark-mode toggle that toggles `.dark`
  on the document root — no persistence —, hamburger → mobile menu) +
  Footer chrome; hero = coal section with seeded photo; about split with
  seeded photo; prices as priced rows on a coal band; categories as two
  photo panels; services with lucide icons (Scissors / Sparkles /
  Palette); Instagram strip with six seeded tiles; testimonials as static
  quote figures with initials; all images picsum-seeded
  (`picsum.photos/seed/slick-*/w/h`); Google Fonts via `<link>`.

Slick lives in `apps/slick` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Slick",
a "Home" link, section links, a "Free Quote" button, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Slick page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Slick" linking to `#home`
- **AND** it SHALL show the links Home, About, Services, Prices and Contact pointing at their sections
- **AND** it SHALL show a "Free Quote" button linking to `#contact`

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode (☾ light / ☀ dark)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user opens the mobile menu
- **THEN** the section links SHALL be shown in a mobile navigation
- **AND** the menu SHALL close when a link is chosen

### Requirement: Hero

The system SHALL render a dark coal hero with a kicker, a level-1
headline, two call-to-action buttons, and a photograph.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the kicker "Welcome to Slick"
- **AND** it SHALL show a level-1 headline "WE'RE THE LAST OF BREED."
- **AND** it SHALL show a "Book Now" button linking to `#prices`
- **AND** it SHALL show a "Free Quote" button linking to `#about`

#### Scenario: Hero photograph

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a seeded photo (`picsum.photos/seed/slick-hero/...`)

### Requirement: About section

The system SHALL render an about section with a photo, a heading, and
supporting copy.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the kicker "About Our Story" and the heading "ABOUT Our STORY"
- **AND** it SHALL show at least two paragraphs of copy, a seeded photo, and a "View Prices" link → `#prices`

### Requirement: Prices band

The system SHALL render a "OUR TOP PRICES" section with priced rows.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the prices section is displayed
- **THEN** it SHALL show the heading "OUR TOP PRICES"
- **AND** it SHALL render three priced rows (Special Beard Treatment $15.00, Color your Beard $18.00, Wax your Beard $12.00)

### Requirement: Category panels

The system SHALL render an "All We Do for You" section with two photo
panels listing services and prices.

#### Scenario: Category panels

- **GIVEN** the page is rendered
- **WHEN** the categories section is displayed
- **THEN** it SHALL show the heading "All We Do for You"
- **AND** it SHALL render two panels headed "For Hair" and "For Beard", each with four services
- **AND** every service row SHALL show the price note "From $10.00"
- **AND** each panel SHALL show a seeded photo

### Requirement: Services

The system SHALL render a "Our Services" section with three service
cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL render three service cards (Stylish hair cut, Cut & hair style, Color & hair wash) each with an icon and a paragraph of copy

### Requirement: Instagram strip

The system SHALL render an "Instagram" section with six photo tiles.

#### Scenario: Instagram tiles

- **GIVEN** the page is rendered
- **WHEN** the Instagram section is displayed
- **THEN** it SHALL show the heading "Instagram"
- **AND** it SHALL render exactly six seeded photo tiles

### Requirement: Testimonials

The system SHALL render a "Customers Say About Us" section with two
quote figures.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Customers Say About Us"
- **AND** it SHALL show two blockquotes authored by "Wilma Mumduya" and "Jimmy Changa" with initials avatars

### Requirement: Footer

The system SHALL render a footer with the site name, contact details,
opening hours, and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Slick" and the contact details (913-473-7000, contact@slickbarber.com, the Los Angeles address)
- **AND** it SHALL show the opening hours (Monday — Friday 9am — 6pm, Saturday 9am — 4pm, Sunday Closed)
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

#### Scenario: Copyright bar

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show "Copyright © {year} All rights reserved | Slick"

### Requirement: Page composition

The system SHALL compose all sections in a single page with the navbar in
the banner landmark, the sections in the main landmark, the footer in the
contentinfo landmark, and the sections in the reference order.

#### Scenario: Full page render

- **GIVEN** the Slick app is rendered
- **WHEN** the page loads
- **THEN** the banner, main and contentinfo landmarks SHALL all be present
- **AND** main SHALL contain the hero, about, prices, categories, services, Instagram, and testimonials sections

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the headings inside `main` are listed in document order
- **THEN** each section heading SHALL appear after the previous one (hero → about → prices → categories → services → Instagram → testimonials)

### Requirement: Document title

The system SHALL set the document title via the Next.js `metadata` export
in `src/app/layout.tsx`.

#### Scenario: Title via metadata

- **GIVEN** the layout module is loaded
- **WHEN** its `metadata` export is read
- **THEN** `metadata.title` SHALL be "Slick — Barber Shop Template"
- **AND** `metadata.description` SHALL describe the template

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
under `apps/slick/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/slick/` (src, configs and `out/`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Slick." → `#home`, links Home / About / Services / Prices / Contact, "Free Quote" → `#contact`, dark toggle flips `.dark` on the root, mobile menu opens and closes on link
- [x] Hero — "Welcome to Slick" kicker, level-1 "WE'RE THE LAST OF BREED.", "Book Now" / "Free Quote" CTAs, seeded photo
- [x] About section — "ABOUT Our STORY" heading + copy + seeded photo + "View Prices" link
- [x] Prices band — "OUR TOP PRICES" + 3 priced rows ($15.00 / $18.00 / $12.00)
- [x] Category panels — "All We Do for You" + For Hair / For Beard panels with 4 services each, "From $10.00", seeded photos
- [x] Services — "Our Services" + Stylish hair cut / Cut & hair style / Color & hair wash cards
- [x] Instagram strip — "Instagram" + exactly 6 seeded tiles
- [x] Testimonials — "Customers Say About Us" + Wilma Mumduya / Jimmy Changa quotes with initials avatars
- [x] Footer — "Slick" site name, contact info, opening hours, socials (GitHub / X / LinkedIn), copyright bar + Component Dock credit
- [x] Page composition — banner / main / contentinfo landmarks and the reference section order
- [x] Document title — `metadata.title` = "Slick — Barber Shop Template"
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text

## Next.js port deltas (vs the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect →
   `metadata.title` in the layout, and the `index.html` meta
   description → `metadata.description`.
2. Chivo + Open Sans load via `<link>` tags in the layout `<head>` (same
   Google Fonts URL as the twin's `index.html`) with `display=swap`.
3. All navigation is same-page anchors (`#home`, `#about`, `#services`,
   `#prices`, `#contact`), so no `next/navigation` / `next/link` — plain
   `<a>` like the twin.
4. `'use client'` on exactly 1 component (Navbar — dark-toggle +
   mobile-menu state); the other 8 components (Hero, About, Prices,
   Categories, Services, Instagram, Testimonials, Footer) and BrandIcon,
   the page and the layout stay server components (the footer's
   `new Date().getFullYear()` runs at build time in the static export,
   same value the twin renders at runtime).
5. The twin's dark toggle has no persistence — no `localStorage`, no
   `typeof window` guard needed; the toggle effect and its unmount
   cleanup are unchanged.
6. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`) so shared ui classes
   are kept; the `@custom-variant dark` and `@theme` tokens carry over
   unchanged (brand `#fb0000`, brand-dark `#d40000`, cta `#2845ba`,
   cta-dark `#1f3694`, coal `#150303`, coal-dark `#0c0202`,
   paper `#f9f9ff`, lavender `#f0e9ff`, mist `#999999`, primary-50…900
   `#fb0000` scale, Open Sans `--font-sans` and Chivo `--font-display`).
7. The shared ui package is imported as `@free-nextjs-templates/ui`
   (twin: `@free-react-templates/ui`); the twin has no forms, so no zod
   and no server actions.
8. Title/description assertions live in `layout.test.tsx` against the
   `metadata` export, and the page-composition + section-order tests
   live in `page.test.tsx` (the twin asserted `document.title` inside
   `App.test.tsx`).
9. `src/test/setup.ts` = jest-dom only — the twin's slick app never
   touches `localStorage`, so no storage polyfill is needed.
