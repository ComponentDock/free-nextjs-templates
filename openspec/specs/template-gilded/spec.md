# Template: Gilded (Hair Salon Landing)

## Purpose

Gilded is a single-page hair-salon landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Akame" design (see TEMPLATES.md), built under the monorepo stack:
Next.js App Router + static export (`output: 'export'`) + React 19 +
Tailwind CSS 4 + TypeScript.

The original is a light salon page with gold accents: a welcome hero ("We
Care About Your Hair" / "Beautiful Hair Comes From A Legendary."), an
about split, an "Our Services" row (Coloring, Haircut, Hairstyle), a
"Why Choose Us" band, an "Our Work" portfolio grid, an "Our Experts" team
(Mila Hartley, Teigan Duran, Tanya Ramsay, Donna Carr), a certificate band,
a "Latest News" blog row, a CTA band, and a footer with opening times and
contact details. Gilded recreates that structure section-for-section with
matching layout, colors, typography, and content types (no ColorLib assets
copied).

## Design reference (replication findings)

- **Original:** ColorLib "Akame" — free hair salon website template
  (source: https://colorlib.com/wp/template/akame/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/akame/`
  - stylesheet `style.css`. The rendered DOM is the reference below; the
    TEMPLATES.md screenshot (`akame-free-template.jpg`) confirms the visual
    design (light sections, gold accents).
- **Primary reference:** the React twin
  `/root/free-react-templates/apps/gilded` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour).
- **Section order (1:1):**
  1. Header: "Gilded." wordmark + nav (Home, About Us, Services,
     Portfolio, Blog, Contact) + "Book Now" CTA + dark toggle + hamburger
     mobile menu.
  2. Welcome hero (`#home`): seeded photo band, "We Care About Your Hair"
     kicker, "Beautiful Hair Comes From A Legendary." h1, "Hair Salon"
     line, "Book An Appointment" CTA.
  3. About (`#about`): seeded photo + "About Us" / "The House of Hair
     Salon & Spa" split with two paragraphs.
  4. Services (`#services`): "What we do" / "Our Services" + 3 icon cards
     (Coloring, Haircut, Hairstyle).
  5. Why choose us: "Our promise" / "Why Choose Us" + 4 checklist items +
     seeded photo.
  6. Work (`#portfolio`): "Portfolio" / "Our Work" + 6 seeded tiles with a
     hover caption.
  7. Experts (`#experts`): "Meet the team" / "Our Experts" 4 member cards
     (Mila Hartley, Teigan Duran, Tanya Ramsay, Donna Carr) + dark
     certificate band.
  8. Blog (`#blog`): "From the journal" / "Latest News" + 3 post cards
     (title, "Gilded Salon" author, date).
  9. CTA band: "Make Gilded Your Number One Choice" + "Book Now".
  10. Footer (`#contact`): "Gilded." + blurb, socials, "Opening times",
      "Contact Us", copyright bar with the Component Dock credit.
- **Design tokens extracted from `style.css`:**
  - Brand color: **#bca858** (gold — accents, buttons) + dark **#252525**
    bands/footer; light sections white / **#f6f9f9**.
  - Muted body text **#6e6e6e**.
  - Fonts: **"Playfair Display"** (serif headings + buttons) + **"Open
    Sans"** (sans body) via Google Fonts.
  - Buttons: gold filled, rounded-full, uppercase tracking.
- **Recreation decisions:** repo-standard Navbar (site name, six section
  anchors, "Book Now" CTA, dark-mode toggle, hamburger mobile menu) +
  hero = seeded picsum photo with kicker, headline and CTA; about split;
  services with lucide icons; why-choose-us checklist; portfolio grid
  with seeded photo tiles; expert cards with seeded portraits + dark
  certificate band; blog cards with seeded photos + meta; CTA band;
  footer with opening times, contact rows and social links; all raster
  images picsum-seeded (`picsum.photos/seed/gilded-*/w/h`); Google Fonts
  via `<link>` in the layout.

Gilded lives in `apps/gilded` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Gilded",
six section links, a "Book Now" CTA, a dark-mode toggle button, and a
hamburger that opens a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Gilded page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Gilded" linking to `#home`
- **AND** it SHALL show the links Home, About Us, Services, Portfolio, Blog, Contact
- **AND** it SHALL show a "Book Now" CTA linking to `#contact`

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the hamburger button
- **THEN** a mobile navigation SHALL open with the same six links
- **AND** pressing a link SHALL close the menu

### Requirement: Welcome hero

The system SHALL render a full-width welcome section with a background
photograph, a kicker, a level-1 headline, and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the welcome section is displayed
- **THEN** it SHALL show the kicker "We Care About Your Hair"
- **AND** it SHALL show the level-1 headline "Beautiful Hair Comes From A Legendary."
- **AND** it SHALL show the "Hair Salon" line and a "Book An Appointment" button linking to `#contact`

#### Scenario: Hero photograph

- **GIVEN** the page is rendered
- **WHEN** the welcome section is displayed
- **THEN** it SHALL show a seeded picsum photograph as its background

### Requirement: About

The system SHALL render an about split section with a photograph, a
heading, and introductory copy.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "The House of Hair Salon & Spa"
- **AND** it SHALL show two paragraphs of introductory copy
- **AND** it SHALL show a seeded picsum photograph

### Requirement: Services

The system SHALL render an "Our Services" section with three service
cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL render three service cards (Coloring, Haircut, Hairstyle)

### Requirement: Why Choose Us

The system SHALL render a "Why Choose Us" band with four feature items
and a photograph.

#### Scenario: Why-choose-us content

- **GIVEN** the page is rendered
- **WHEN** the why-choose-us band is displayed
- **THEN** it SHALL show the heading "Why Choose Us"
- **AND** it SHALL render four feature items
- **AND** it SHALL show a seeded picsum photograph

### Requirement: Our Work portfolio

The system SHALL render an "Our Work" section with six portfolio tiles.

#### Scenario: Work content

- **GIVEN** the page is rendered
- **WHEN** the work section is displayed
- **THEN** it SHALL show the heading "Our Work"
- **AND** it SHALL render six seeded portfolio tiles

### Requirement: Experts team

The system SHALL render an "Our Experts" section with four member cards
and a certificate band.

#### Scenario: Expert cards

- **GIVEN** the page is rendered
- **WHEN** the experts section is displayed
- **THEN** it SHALL show the heading "Our Experts"
- **AND** it SHALL render four member cards (Mila Hartley, Teigan Duran, Tanya Ramsay, Donna Carr) with roles and seeded portraits
- **AND** it SHALL show the certificate band copy

### Requirement: Blog

The system SHALL render a "Latest News" section with three post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Latest News"
- **AND** it SHALL render three post cards, each with a title, the author "Gilded Salon", and a date

### Requirement: CTA band

The system SHALL render a call-to-action band with a headline and a
button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL show the headline "Make Gilded Your Number One Choice"
- **AND** it SHALL show a "Book Now" button linking to `#contact`

### Requirement: Footer

The system SHALL render a footer with the site name, blurb, social links,
opening times, contact details, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Gilded" and its blurb
- **AND** it SHALL show the Opening times (Monday: Friday: 10.00 - 23.00, Saturday: 10.00 - 19.00) and Contact Us rows
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

#### Scenario: Copyright bar

- **GIVEN** the page is rendered
- **WHEN** the footer copyright bar is displayed
- **THEN** it SHALL show "© {year} Gilded Hair Salon. All rights reserved."
- **AND** it SHALL show the Component Dock credit line

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main
and contentinfo landmarks in the reference order.

#### Scenario: Full page render

- **GIVEN** the Gilded app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the section headings SHALL appear in the reference order (hero h1 → About → Services → Why Choose Us → Our Work → Our Experts → Latest News → CTA)

### Requirement: Document title

The document title SHALL be provided by the Next.js `metadata` export of
the root layout (static export has no runtime `document.title` effect).

#### Scenario: Title via metadata

- **GIVEN** the root layout of the Gilded app
- **WHEN** it is built
- **THEN** `metadata.title` SHALL be "Gilded — Hair Salon Template"
- **AND** the exported `out/index.html` SHALL carry that title
- **AND** `metadata.description` SHALL describe the template

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer. The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/gilded/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/gilded/` is inspected (excluding build
  output `out/` and `.next/`)
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

Deltas from the React twin (`/root/free-react-templates/apps/gilded`):

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect →
   `metadata.title`, the twin's `<meta name="description">` →
   `metadata.description`.
2. Playfair Display + Open Sans loaded via `<link>` tags in the layout
   `<head>` (twin's exact Google Fonts URL from `index.html`,
   `display=swap`).
3. All navigation is same-page anchors, so no `next/navigation` /
   `next/link` — plain `<a>` everywhere (nav links, hero CTA, CTA band,
   footer widget/social links).
4. `'use client'` on exactly 1 component (Navbar — dark toggle +
   mobile-menu state); the other 9 are server components (the twin has no
   form state anywhere).
5. The twin's dark toggle mutates `document.documentElement.classList`
   from a `useEffect` → identical client behaviour in the Navbar; no
   `localStorage` and no pre-hydration script for the static export, so
   light is the default experience.
6. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (app root + `packages/ui/src`) and the same `@theme`
   tokens (brand `#bca858` / `#a08f3d`, ink `#252525`/`#000000`, paper
   `#f6f9f9`, mist `#6e6e6e`, primary scale, Playfair Display + Open Sans
   font stacks).
7. ui package import `@free-react-templates/ui` →
   `@free-nextjs-templates/ui`.
8. `App.test.tsx` → `page.test.tsx` (composition + section order) +
   `layout.test.tsx` (title/description asserted via `metadata`);
   component tests ported 1:1 beside their components.
9. `src/test/setup.ts` = `@testing-library/jest-dom/vitest` only (the
   twin never touches `localStorage`, so no storage polyfill).

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Gilded", the six section links, a "Book Now" CTA, a dark-mode toggle, and a hamburger mobile menu
- [x] Welcome hero — the kicker "We Care About Your Hair", the level-1 headline "Beautiful Hair Comes From A Legendary.", the "Hair Salon" line, the "Book An Appointment" CTA and a seeded background photograph
- [x] About — the heading "The House of Hair Salon & Spa", two paragraphs and a seeded photograph
- [x] Services — the heading "Our Services" and the three service cards (Coloring, Haircut, Hairstyle)
- [x] Why Choose Us — the heading "Why Choose Us", the four feature items and a seeded photograph
- [x] Our Work portfolio — the heading "Our Work" and six seeded tiles
- [x] Experts team — the heading "Our Experts", four members with roles and seeded portraits, and the certificate band
- [x] Blog — the heading "Latest News" and three post cards with title, author and date
- [x] CTA band — the headline "Make Gilded Your Number One Choice" and the "Book Now" CTA
- [x] Footer — the site name, blurb, opening times, contact details, social links and the copyright bar
- [x] Page composition — banner/main/contentinfo landmarks with the reference section order
- [x] Document title via `metadata`: "Gilded — Hair Salon Template"
- [x] Title/description/fonts verified in the static export (`out/index.html`)
- [x] Clean provenance — no source-site name, domain or URL under `apps/gilded/`
