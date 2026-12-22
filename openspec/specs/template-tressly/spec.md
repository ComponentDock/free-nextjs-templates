# Template: Tressly (Hair Salon Landing)

## Purpose

Tressly is a single-page hair-salon landing template in the
free-nextjs-templates monorepo. It is the Next.js App Router recreation of
the ColorLib free "HairSal" design (see TEMPLATES.md), built under the
monorepo stack: Next.js App Router + static export + React 19 + Tailwind
CSS 4 + TypeScript.

The original is a clean salon page with green accents: a hero slider
("Welcome to Tressly" / "Hair Salon Expert" / "Beautiful Hair, Healthy
You!"), an about split with opening hours, a featured-services row (Barber
Razor, Location Pin, Barber Shave), a second about block with stats, an
image experience band, and a dark footer with quick links and a newsletter
form. Tressly recreates that structure section-for-section with matching
layout, colors, typography, and content types (no ColorLib assets copied).
The React pipeline ships the same design as `apps/tressly`; this app ports
that twin section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "HairSal" — free hair salon website template
  (source: https://colorlib.com/wp/template/hairsal/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/hairsal/`
  (HTTP 200, 15.6KB) + stylesheet `css/style.css` (18.2KB). The rendered DOM
  is the reference below; the TEMPLATES.md screenshot
  (`hairsal-free-template.jpg`) confirms the visual design (light sections,
  green accents, dark footer).
- **Section order (1:1):**
  1. Header: "Tressly" logo + nav (Home, About, Services, Contact) +
     dark-mode toggle.
  2. Hero slider (`#home`): "Welcome to Tressly" / "Hair Salon Expert" /
     "Beautiful Hair, Healthy You!" headlines + CTA + prev/next arrows +
     dots.
  3. About (`#about`): "Welcome to Hair Salon" + copy + "Opening Hours"
     panel (Mon–Fri / Saturday / Sunday).
  4. Featured services (`#services`): "Featured Services" + icon cards
     (Barber Razor, Location Pin, Barber Shave).
  5. Second about block (`#story`): "About Tressly" photo split + 3 stat
     cards (15+ / 4,800+ / 25+).
  6. Experience band (`#experience`): "Experience Our Outstanding Services"
     image band with a Play link.
  7. Footer (`#contact`): brand blurb + socials + "Quick Menu" links +
     "Subscribe Newsletter" form + copyright + Component Dock credit.
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#8bc34a** (light green — accents, buttons).
  - Dark text: **#25262a**; light section backgrounds `#edf0f5`/`#f4f5f9`;
    footer dark `#25262a`.
  - Font: **"Display Playfair"** for display headings (recreated with Google
    Font **Playfair Display**) + Poppins sans body.
  - Buttons: green filled, uppercase.
- **Recreation decisions (from the React twin):** repo-standard Navbar
  (site name, Home link, dark-mode toggle persisted in `localStorage`,
  mobile menu) + Footer chrome; hero = 3-slide seeded picsum photo slider
  with headline + CTA + arrows + dots; about split with opening hours;
  featured services with lucide icons; second about block with stats +
  seeded photo; experience band with seeded photo; footer with newsletter
  form (regex validation → error / success states); all images
  picsum-seeded (`picsum.photos/seed/tressly-*/w/h`); Google Fonts via
  `<link>` tags in the layout.

Tressly lives in `apps/tressly` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Tressly", section links (Home / About / Services / Contact), a dark-mode
toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Tressly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Tressly" linking to `#home`
- **AND** it SHALL show the links Home, About, Services and Contact pointing at their sections

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the choice SHALL be persisted to `localStorage` under `tressly-dark`
- **AND** a saved dark preference SHALL be applied on mount

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the hamburger button is pressed
- **THEN** the mobile menu SHALL open (`aria-expanded` becomes `true`)
- **AND** pressing a mobile link SHALL close the menu again

### Requirement: Hero slider

The system SHALL render a full-width hero with three photo slides, a
level-1 headline per slide, a call-to-action button, arrow controls and
dot controls.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the level-1 headline "Welcome to Tressly" on the first slide
- **AND** it SHALL show a call-to-action button ("Book Online" → `#contact`)

#### Scenario: Slide navigation

- **GIVEN** the hero is displayed
- **WHEN** the previous / next arrow buttons or the dot buttons are pressed
- **THEN** the active slide SHALL change accordingly
- **AND** navigating past the last slide SHALL wrap back to the first

### Requirement: About section with opening hours

The system SHALL render an about section with a heading, supporting copy,
and an opening-hours panel.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "Welcome to Hair Salon"
- **AND** it SHALL show the opening hours (Monday – Friday 9:00 am – 6:00 pm, Saturday 9:00 am – 2:00 pm, Sunday Closed)

### Requirement: Featured services

The system SHALL render a featured-services section with three icon cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the featured services section is displayed
- **THEN** it SHALL show the heading "Featured Services"
- **AND** it SHALL render the three service cards (Barber Razor, Location Pin, Barber Shave) with their blurbs

### Requirement: About Tressly section

The system SHALL render an "About Tressly" split with a photo, heading,
supporting copy, and a row of three stat cards.

#### Scenario: About Tressly content

- **GIVEN** the page is rendered
- **WHEN** the About Tressly section is displayed
- **THEN** it SHALL show the heading "About Tressly"
- **AND** it SHALL show the stats 15+ Years Experience, 4,800+ Happy Clients and 25+ Expert Stylists

### Requirement: Experience band

The system SHALL render a full-width "Experience Our Outstanding Services"
band with a background image and a play link.

#### Scenario: Experience band content

- **GIVEN** the page is rendered
- **WHEN** the experience band is displayed
- **THEN** it SHALL show the heading "Experience Our Outstanding Services"
- **AND** it SHALL show a play link labelled "Play salon video"

### Requirement: Footer

The system SHALL render a footer with the site name, quick links, a
newsletter form with validation and success states, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Tressly", the blurb and the Quick Menu links (Home / About / Services / Contact)
- **AND** it SHALL show social links (GitHub, X, LinkedIn) opening in a new tab

#### Scenario: Newsletter invalid submit

- **GIVEN** the footer newsletter form is filled with a non-email value
- **WHEN** the Subscribe button is pressed
- **THEN** an error `role="alert"` SHALL appear with "Please enter a valid email address."

#### Scenario: Newsletter valid submit

- **GIVEN** the footer newsletter form is filled with a valid address
- **WHEN** the Subscribe button is pressed
- **THEN** a `role="status"` confirmation ("Thanks for subscribing — see you in your inbox!") SHALL replace the form

### Requirement: Page composition

The system SHALL compose all sections in a single page with the navbar in
the banner landmark, the sections in the main landmark, the footer in the
contentinfo landmark, and the sections in the reference order.

#### Scenario: Full page render

- **GIVEN** the Tressly app is rendered
- **WHEN** the page loads
- **THEN** the banner, main and contentinfo landmarks SHALL all be present
- **AND** main SHALL contain, in order: hero h1 "Welcome to Tressly", "Welcome to Hair Salon", "Featured Services", "About Tressly", "Experience Our Outstanding Services"

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the headings inside `main` are listed in document order
- **THEN** each section heading SHALL appear after the previous one (hero → about → services → about-tressly → experience)

### Requirement: Document title

The system SHALL set the document title via the Next.js `metadata` export
in `src/app/layout.tsx`.

#### Scenario: Title via metadata

- **GIVEN** the layout module is loaded
- **WHEN** its `metadata` export is read
- **THEN** `metadata.title` SHALL be "Tressly — Hair Salon Template"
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
under `apps/tressly/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/tressly/` (src, configs and `out/`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Tressly" → `#home`, links Home / About / Services / Contact, dark toggle persisted to `tressly-dark`, mobile menu opens and closes
- [x] Hero slider — level-1 "Welcome to Tressly" + "Book Online" CTA; arrow + dot navigation wraps
- [x] About section with opening hours — "Welcome to Hair Salon" + Mon–Fri / Saturday / Sunday rows
- [x] Featured services — "Featured Services" + Barber Razor / Location Pin / Barber Shave cards
- [x] About Tressly — heading + 15+ / 4,800+ / 25+ stat cards
- [x] Experience band — "Experience Our Outstanding Services" + "Play salon video" link
- [x] Footer — site name, Quick Menu links, socials (GitHub / X / LinkedIn, new tab), newsletter error + success states, copyright
- [x] Page composition — banner / main / contentinfo landmarks and the reference section order
- [x] Document title — `metadata.title` = "Tressly — Hair Salon Template"
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text

## Next.js port deltas (vs the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect →
   `metadata.title` in the layout, and the `index.html` meta
   description → `metadata.description`.
2. Playfair Display + Poppins load via `<link>` tags in the layout
   `<head>` (same Google Fonts URL as the twin) with `display=swap`.
3. All navigation is same-page anchors (`#home`, `#about`, `#services`,
   `#story`, `#experience`, `#contact`), so no `next/navigation` /
   `next/link` — plain `<a>` like the twin.
4. `'use client'` on exactly 3 components (Navbar — dark-toggle +
   mobile-menu state + the persisted-theme read; Hero — slider state;
   Footer — newsletter form state); the other 4 components (About,
   Services, AboutTressly, Experience) and BrandIcon, the page and the
   layout stay server components.
5. The twin's `useState(() => window.localStorage.getItem(...))` runs
   during the static-export prerender on the server, where `window` does
   not exist — the initializer is guarded with
   `typeof window !== 'undefined'` (same repo pattern as `apps/blastoff`);
   the toggle/persist/cleanup effect is unchanged.
6. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`) so shared ui classes
   are kept; the `@custom-variant dark` and `@theme` tokens carry over
   unchanged (leaf-50…900 + primary-50…900 `#8bc34a`, mist-100 `#f4f5f9`,
   mist-200 `#edf0f5`, ink-900 `#25262a`, Poppins `--font-sans` and
   Playfair Display `--font-display`).
7. The shared ui package is imported as `@free-nextjs-templates/ui`
   (twin: `@free-react-templates/ui`); no zod — the twin's newsletter
   form validates with a plain regex.
8. Title/description assertions live in `layout.test.tsx` against the
   `metadata` export, and the page-composition + section-order tests
   live in `page.test.tsx` (the twin asserted `document.title` inside
   `App.test.tsx`).
9. `src/test/setup.ts` = jest-dom only, plus the same in-memory
   `localStorage` polyfill the twin uses (jsdom 30 dropped storage).
