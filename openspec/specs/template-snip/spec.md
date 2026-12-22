# Template: Snip (Barber Shop Landing)

## Purpose

Snip is a single-page barber-shop landing template in the
free-nextjs-templates monorepo. It is the Next.js App Router recreation of
the ColorLib free "Hairsalone" design (see TEMPLATES.md), built under the
monorepo stack: Next.js App Router + static export + React 19 + Tailwind
CSS 4 + TypeScript.

The original is a light barber page with hot-pink accents and navy
headings: a photo slider hero ("Good Look Guaranteed" / "Experienced and
traditional stylish barber shop"), an about split with a framed photo, a
services row (Stylish hair cut, Cut & hair style, Color & hair wash), a
pricing list (Stylish hair cut, Hair color, Wedding style, Hair
straight), a two-member expert team, and a dark navy footer with useful
links and contact details. Snip recreates that structure section-for-
section with matching layout, colors, typography, and content types (no
ColorLib assets copied). The React pipeline ships the same design as
`apps/snip`; this app ports that twin section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Hairsalone" — free barber shop website template
  (source: https://colorlib.com/wp/template/hairsalone/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/hairsalone/`
  (HTTP 200, 27.6KB) + stylesheet `assets/css/style.css` (70.4KB). The
  rendered DOM is the reference below; the TEMPLATES.md screenshot
  (`hairsalone-free-template.jpg`) confirms the visual design (light
  sections, pink accents, navy headings, dark navy footer).
- **Section order (1:1):**
  1. Header: "Snip." logo + nav (Home, About, Services, Pricing, Team,
     Contact) + dark-mode toggle + hamburger + "Book now" button.
  2. Hero slider (`#home`): "Good Look Guaranteed" + "Experienced and
     traditional stylish barber shop" + "Book An Appointment" / "About Us"
     buttons; second slide "Connect with your dream style"; prev/next
     arrows.
  3. About (`#about`): framed photo + "About Us" + copy.
  4. Services (`#services`): "Our Services" + 3 icon cards (Stylish hair
     cut, Cut & hair style, Color & hair wash).
  5. Pricing (`#pricing`): "Pricing List" + priced rows (Stylish hair cut
     $40, Hair color $55, Wedding style $70, Hair straight $45).
  6. Team (`#team`): "Expert Team" + member cards (Marvin Gardens, Tara
     Zona — Cutting Master) with social icons.
  7. Footer (`#contact`): logo + blurb, "Useful Links" (Design &
     creatives, Telecommunication, Restaurant, Programing, Architecture),
     "Contact us" (78/A, Green lane, Kings road, NYC-1989 ·
     finlone@gmail.com · +10 (87) 728 2870), social icons, copyright.
- **Design tokens extracted from `assets/css/style.css`:**
  - Brand color: **#FF4495** (hot pink — accents, buttons, hover).
  - Headings/nav: **#00044A** / **#140C40** (dark navy).
  - Light section backgrounds **#f9f9ff**, lavender **#f0e9ff**; footer
    dark navy.
  - Font: **"Rufina"** (serif headings) + **"Karla"** (sans body) via
    Google Fonts.
  - Buttons: pink filled, uppercase, small radius.
- **Recreation decisions (from the React twin):** repo-standard Navbar
  (site name "Snip.", Home / About / Services / Pricing / Team / Contact
  links, dark-mode toggle that toggles `.dark` on the document root — no
  persistence —, hamburger → mobile menu, "Book now" CTA) + Footer
  chrome; hero = 2-slide seeded picsum photo slider with headline + dual
  CTAs + prev/next arrows; about split with seeded photo; services with
  lucide icons (Scissors / SprayCan / Palette); pricing as priced rows;
  team cards with seeded portraits and BrandIcon socials; footer with
  contact details and social links; all images picsum-seeded
  (`picsum.photos/seed/snip-*/w/h`); Google Fonts via `<link>`.

Snip lives in `apps/snip` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Snip",
section links (Home / About / Services / Pricing / Team / Contact), a
dark-mode toggle, a "Book now" button, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Snip page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Snip." linking to `#home`
- **AND** it SHALL show the links Home, About, Services, Pricing, Team and Contact pointing at their sections
- **AND** it SHALL show a "Book now" button linking to `#contact`

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode (☾ light / ☀ dark)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the hamburger button is pressed
- **THEN** the mobile menu SHALL open (`aria-expanded` becomes `true`)
- **AND** pressing a mobile link SHALL close the menu again

### Requirement: Hero slider

The system SHALL render a full-width hero with two photo slides, a
level-1 headline per slide, call-to-action buttons, and arrow controls.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the level-1 headline "Experienced and traditional stylish barber shop" on the first slide
- **AND** it SHALL show call-to-action buttons ("Book An Appointment" → `#contact`, "About Us" → `#about`)

#### Scenario: Slide navigation

- **GIVEN** the hero is displayed
- **WHEN** the previous / next arrow buttons are pressed
- **THEN** the active slide SHALL change accordingly
- **AND** navigating past the last slide SHALL wrap back to the first

### Requirement: About section

The system SHALL render an about section with a photo, a heading, and
supporting copy.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "About Us"
- **AND** it SHALL show at least one paragraph of copy and a seeded photo

### Requirement: Services

The system SHALL render a services section with three icon cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL render the three service cards (Stylish hair cut, Cut & hair style, Color & hair wash) with their blurbs

### Requirement: Pricing

The system SHALL render a pricing list with four priced rows.

#### Scenario: Pricing rows

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Pricing List"
- **AND** it SHALL render the priced rows (Stylish hair cut $40, Hair color $55, Wedding style $70, Hair straight $45)

### Requirement: Expert team

The system SHALL render an expert team section with member cards.

#### Scenario: Team cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Expert Team"
- **AND** it SHALL render the two member cards (Marvin Gardens, Tara Zona — Cutting Master) with social icons

### Requirement: Footer

The system SHALL render a footer with the site name, useful links,
contact details, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Snip" and the Useful Links list
- **AND** it SHALL show contact details (address, email, phone)
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with the navbar in
the banner landmark, the sections in the main landmark, the footer in the
contentinfo landmark, and the sections in the reference order.

#### Scenario: Full page render

- **GIVEN** the Snip app is rendered
- **WHEN** the page loads
- **THEN** the banner, main and contentinfo landmarks SHALL all be present
- **AND** main SHALL contain, in order: hero h1 "Experienced and traditional stylish barber shop", "About Us", "Our Services", "Pricing List", "Expert Team"

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the headings inside `main` are listed in document order
- **THEN** each section heading SHALL appear after the previous one (hero → about → services → pricing → team)

### Requirement: Document title

The system SHALL set the document title via the Next.js `metadata` export
in `src/app/layout.tsx`.

#### Scenario: Title via metadata

- **GIVEN** the layout module is loaded
- **WHEN** its `metadata` export is read
- **THEN** `metadata.title` SHALL be "Snip — Barber Shop Template"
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
under `apps/snip/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/snip/` (src, configs and `out/`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Snip." → `#home`, links Home / About / Services / Pricing / Team / Contact, "Book now" → `#contact`, dark toggle flips `.dark` on the root, mobile menu opens and closes
- [x] Hero slider — level-1 "Experienced and traditional stylish barber shop" + "Book An Appointment" / "About Us" CTAs; arrow navigation wraps
- [x] About section — "About Us" heading + copy + seeded photo
- [x] Services — "Our Services" + Stylish hair cut / Cut & hair style / Color & hair wash cards
- [x] Pricing — "Pricing List" + $40 / $55 / $70 / $45 rows
- [x] Expert team — "Expert Team" + Marvin Gardens / Tara Zona cards with social icons
- [x] Footer — "Snip" site name, Useful Links, contact details, socials (GitHub / X / LinkedIn), copyright + Component Dock credit
- [x] Page composition — banner / main / contentinfo landmarks and the reference section order
- [x] Document title — `metadata.title` = "Snip — Barber Shop Template"
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text

## Next.js port deltas (vs the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect →
   `metadata.title` in the layout, and the `index.html` meta
   description → `metadata.description`.
2. Rufina + Karla load via `<link>` tags in the layout `<head>` (same
   Google Fonts URL as the twin's `index.html`) with `display=swap`.
3. All navigation is same-page anchors (`#home`, `#about`, `#services`,
   `#pricing`, `#team`, `#contact`), so no `next/navigation` /
   `next/link` — plain `<a>` like the twin.
4. `'use client'` on exactly 2 components (Navbar — dark-toggle +
   mobile-menu state; Hero — slider state); the other 5 components
   (About, Services, Pricing, Team, Footer) and BrandIcon, the page and
   the layout stay server components.
5. The twin's dark toggle has no persistence — no `localStorage`, no
   `typeof window` guard needed; the toggle effect and its unmount
   cleanup are unchanged.
6. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`) so shared ui classes
   are kept; the `@custom-variant dark` and `@theme` tokens carry over
   unchanged (brand `#ff4495`, brand-dark `#d92d7d`, brand-light
   `#ff7cb3`, navy `#140c40`, navy-dark `#0a0630`, paper `#f9f9ff`,
   lavender `#f0e9ff`, mist `#999999`, primary-50…900 `#ff4495` scale,
   Karla `--font-sans` and Rufina `--font-display`).
7. The shared ui package is imported as `@free-nextjs-templates/ui`
   (twin: `@free-react-templates/ui`); the twin has no forms beyond
   anchors, so no server actions and no zod.
8. Title/description assertions live in `layout.test.tsx` against the
   `metadata` export, and the page-composition + section-order tests
   live in `page.test.tsx` (the twin asserted `document.title` inside
   `App.test.tsx`).
9. `src/test/setup.ts` = jest-dom only — the twin's snip app never
   touches `localStorage`, so no storage polyfill is needed.
