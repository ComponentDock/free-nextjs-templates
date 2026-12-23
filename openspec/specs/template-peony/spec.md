# Template: Peony (Beauty Salon Landing)

## Purpose

Peony is a single-page beauty-salon landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Camille" design (see TEMPLATES.md), built under the monorepo stack:
Next.js App Router + static export (`output: 'export'`) + React 19 +
Tailwind CSS 4 + TypeScript.

The original is a rose-pink beauty salon page: a two-slide photo hero
carousel ("Get Pretty Look" / "Beauty Salon"), an about split ("A World
Class Beauty Salon Company") with four service features (Makeup, Hair
Styling, Nails, Body Treatment), a numbered services row (01 Manicure &
Pedicure, 02 Haircut & Coloring, 03 Professional Makeup, 04 Body Spa), a
booking band ("Make an Appointment"), a stylist team (Danica Lewis, Nicole
Simon, Cloe Meyer, Rachel Clinton, Dave Buff), a "Working on a Salon"
gallery, an "Our Prices" pricing grid (Hair Style, Manicure Pedicure,
Makeup, Body Treatment), a Happy Customer testimony band, and a footer with
Information / Links / "Have a Questions?" contact columns. Peony recreates
that structure section-for-section with matching layout, colors,
typography, and content types (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Camille" — free beauty salon website template
  (source: https://colorlib.com/wp/template/camille/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/camille/`
  - stylesheet `css/style.css` (Bootstrap 4.3.1 base + custom theme). The
    rendered DOM is the reference below; the TEMPLATES.md screenshot
    (`camille-free-template.jpg`) confirms the visual design (light sections,
    rose-pink accents, dark plum text).
- **Primary reference:** the React twin
  `/root/free-react-templates/apps/peony` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour).
- **Section order (1:1):**
  1. Navbar: "Peony." script wordmark + nav (Home, About, Services,
     Gallery, Pricing, Contact) + "Book Now" CTA + dark toggle + hamburger
     mobile menu.
  2. Hero (`#home`): 2-slide photo carousel (autoplay every 6s, prev/next
     with wrap-around, "1 / 2" counter), eyebrow "Peony Salon" / "Natural
     Beauty", h1 "Get Pretty Look" / "Beauty Salon", "Discover Now" CTA →
     `#about`.
  3. About (`#about`): "About Us" kicker / "A World Class Beauty Salon
     Company" h2 + copy + 4 feature cards (Makeup, Hair Styling, Nails,
     Body Treatment).
  4. Services (`#services`): "Services" kicker / "The beauty is not
     luxurious imagination" h2 + 4 numbered cards (01 Manicure & Pedicure,
     02 Haircut & Coloring, 03 Professional Makeup, 04 Body Spa) with
     "Explore" → `#booking`.
  5. Booking (`#booking`): "Booking" kicker / "Make an Appointment" h2 +
     6-field form (Name, Email, Service select, Phone, Date, Time) →
     confirmation.
  6. Team (`#team`): "Makeup Artist" kicker / "Stylist" h2 + 5 member
     cards with gradient initials avatars.
  7. Gallery (`#gallery`): "Gallery" kicker / "Working on a Salon" h2 +
     8 seeded tiles labeled Makeup / Model.
  8. Pricing (`#pricing`): "Pricing" kicker / "Our Prices" h2 + 4 cards
     ($50.00 / $34.50 / $54.50 / $89.50 per session, feature lists,
     "Get Offer" → `#booking`).
  9. Testimony (`#testimony`): "Testimonial" kicker / "Happy Customer"
     h2 + quote figure (Jeff Nucci).
  10. Footer (`#contact`): "Peony." + blurb, Information (FAQs, Privacy,
      Terms Condition), Links (Home, About, Services, Work, Blog, Contact),
      "Have a Questions?" address block, copyright bar with the Component
      Dock credit.
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#f18c8e** (rose pink — buttons, accents) + dark **#563b4c**
    (plum text/headings); light pink **#f7b9bb**, section background
    **#f7f5f6** (`bg-paper`), muted body text **#6c757d** (`bg-mist`).
  - Fonts: **"Pacifico"** (cursive — brand/hero eyebrow), **"Playfair
    Display"** (serif — section headings), **"Work Sans"** (sans — body)
    via Google Fonts.
  - Buttons: rose-pink filled, rounded-full, uppercase tracking; outline
    variant for "Get Offer".
- **Recreation decisions:** repo-standard Navbar (site name, six section
  anchors, "Book Now" CTA → `#booking`, dark toggle, hamburger mobile
  menu) + 2-slide hero carousel with seeded photos + about split with lucide
  feature cards + numbered service cards + booking form band + team cards
  with initials avatars + seeded gallery grid + pricing cards with feature
  lists + testimony figure + footer columns; all raster images
  picsum-seeded (`picsum.photos/seed/peony-*/w/h`); Google Fonts via
  `<link>` in the layout.

Peony lives in `apps/peony` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Peony",
six section links, a "Book Now" CTA, a dark-mode toggle button, and a
hamburger that opens a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Peony page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Peony" linking to `#home`
- **AND** it SHALL show the links Home, About, Services, Gallery, Pricing, Contact
- **AND** it SHALL show a "Book Now" CTA linking to `#booking`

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

### Requirement: Hero carousel

The system SHALL render a full-width hero section with a two-slide photo
carousel, a level-1 headline per slide, and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show the first slide's eyebrow "Peony Salon" and the
  level-1 headline "Get Pretty Look"
- **AND** it SHALL show a "Discover Now" button linking to `#about`
- **AND** each slide SHALL use a seeded background photograph

#### Scenario: Slide navigation

- **GIVEN** the hero is displayed
- **WHEN** the user presses the next (or previous) slide button
- **THEN** the carousel SHALL advance to the other slide ("Natural
  Beauty" / "Beauty Salon") and wrap around at the ends
- **AND** it SHALL show the position counter "n / 2"
- **AND** the carousel SHALL auto-advance on a timer and stop when
  unmounted

### Requirement: About section

The system SHALL render an about section with a heading and four service
features.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "A World Class Beauty Salon Company"
- **AND** it SHALL render four service features (Makeup, Hair Styling, Nails, Body Treatment)

### Requirement: Services section

The system SHALL render a services section with a heading and four
numbered service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "The beauty is not luxurious imagination"
- **AND** it SHALL render four numbered service cards (Manicure & Pedicure, Haircut & Coloring, Professional Makeup, Body Spa)
- **AND** each card SHALL show an "Explore" link to `#booking`

### Requirement: Booking band

The system SHALL render a booking band with the heading "Make an
Appointment", a service selector, and a submit confirmation.

#### Scenario: Booking content

- **GIVEN** the page is rendered
- **WHEN** the booking band is displayed
- **THEN** it SHALL show the heading "Make an Appointment"
- **AND** it SHALL offer four selectable services (Professional Makeup, Manicure Pedicure, Body Treatment, Haircut Coloring)
- **AND** it SHALL collect name, email, phone, date and time

#### Scenario: Booking confirmation

- **GIVEN** the booking form is filled in
- **WHEN** the form is submitted
- **THEN** a `role="status"` confirmation SHALL state that the appointment
  request has been received
- **AND** the form SHALL be replaced by the confirmation

### Requirement: Stylist team

The system SHALL render a "Stylist" section with five member cards.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the stylist section is displayed
- **THEN** it SHALL show the heading "Stylist"
- **AND** it SHALL render five member cards (Danica Lewis, Nicole Simon, Cloe Meyer, Rachel Clinton, Dave Buff) with roles and initials avatars

### Requirement: Gallery

The system SHALL render a gallery section with the heading "Working on a
Salon" and eight photo tiles.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the heading "Working on a Salon"
- **AND** it SHALL render eight seeded photo tiles labeled Makeup / Model

### Requirement: Pricing

The system SHALL render an "Our Prices" section with four pricing cards,
each with a price and a feature list.

#### Scenario: Pricing cards

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Our Prices"
- **AND** it SHALL render four pricing cards (Hair Style $50.00, Manicure Pedicure $34.50, Makeup $54.50, Body Treatment $89.50)
- **AND** each card SHALL show a price, a feature list and a "Get Offer" button linking to `#booking`

### Requirement: Testimony band

The system SHALL render a "Happy Customer" testimony band.

#### Scenario: Testimony content

- **GIVEN** the page is rendered
- **WHEN** the testimony band is displayed
- **THEN** it SHALL show the heading "Happy Customer"
- **AND** it SHALL show a blockquote with the attribution "Jeff Nucci"

### Requirement: Footer

The system SHALL render a footer with the site name, link columns, and
contact details.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Peony" and a blurb
- **AND** it SHALL show link columns (Information, Links)
- **AND** it SHALL show contact details (203 Fake St. Mountain View,
  San Francisco, California, USA / +2 392 3929 210 / info@yourdomain.com)
- **AND** it SHALL show a copyright bar

### Requirement: Page composition

The system SHALL compose the page so that assistive technology sees a
banner, one main landmark containing the sections in the reference order,
and a contentinfo footer.

#### Scenario: Landmarks and section order

- **GIVEN** the page is rendered
- **WHEN** the document structure is inspected
- **THEN** the navbar SHALL be inside `banner`, all sections inside `main`,
  and the footer SHALL be `contentinfo`
- **AND** the sections SHALL appear in the order Hero, About, Services,
  Booking, Team, Gallery, Pricing, Testimony

### Requirement: Document title via metadata

The system SHALL set the document title through the Next.js `metadata`
export (static export has no runtime `document.title` effect).

#### Scenario: Title

- **GIVEN** the app is built
- **WHEN** the export is inspected
- **THEN** the title SHALL be "Peony — Beauty Salon Template"
- **AND** the meta description SHALL describe the template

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
`apps/peony/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/peony/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

Deltas from the React twin (`/root/free-react-templates/apps/peony`):

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect →
   `metadata.title`, the twin's `<meta name="description">` →
   `metadata.description` (copy kept verbatim from the twin's
   `index.html`).
2. Pacifico + Playfair Display + Work Sans loaded via `<link>` tags in
   the layout `<head>` (twin's exact Google Fonts URL from `index.html`,
   `display=swap`).
3. All navigation is same-page anchors, so no `next/navigation` /
   `next/link` — plain `<a>` everywhere (nav links, hero CTAs, service
   "Explore", pricing "Get Offer", footer widget links).
4. `'use client'` on exactly 3 components (Navbar — dark toggle +
   mobile-menu state; Hero — slide index + autoplay interval; Booking —
   submitted state); the other 7 are server components.
5. The twin's dark toggle mutates `document.documentElement.classList`
   from a `useEffect` → identical client behaviour in the Navbar; no
   `localStorage` and no pre-hydration script for the static export, so
   light is the default experience.
6. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (app root + `packages/ui/src`) and the same `@theme`
   tokens (brand `#f18c8e` / `#d96a6c`, plum `#563b4c`, blush `#f7b9bb`,
   paper `#f7f5f6`, mist `#6c757d`, primary scale, Work Sans / Playfair
   Display / Pacifico font stacks).
7. ui package import `@free-react-templates/ui` →
   `@free-nextjs-templates/ui`.
8. `App.test.tsx` → `page.test.tsx` (composition + section order +
   Component Dock credit) + `layout.test.tsx` (title/description asserted
   via `metadata`); component tests ported 1:1 beside their components.
9. `src/test/setup.ts` = `@testing-library/jest-dom/vitest` only (the
   twin never touches `localStorage`, so no storage polyfill).

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the site name "Peony", six section links, a "Book Now" CTA, a dark-mode toggle and a hamburger mobile menu
- [x] Hero carousel — two seeded slides with eyebrow/level-1 headline/CTA, prev/next with wrap-around, position counter and autoplay
- [x] About — the heading "A World Class Beauty Salon Company" and four service features
- [x] Services — the heading "The beauty is not luxurious imagination" and four numbered service cards with "Explore" links
- [x] Booking band — the heading "Make an Appointment", the service selector, the field set and the submit confirmation
- [x] Stylist team — the heading "Stylist" and five members with roles and initials avatars
- [x] Gallery — the heading "Working on a Salon" and eight seeded tiles
- [x] Pricing — the heading "Our Prices", four cards with prices/features/"Get Offer"
- [x] Testimony — the heading "Happy Customer" and the quote with attribution
- [x] Footer — the site name, Information / Links columns, contact details and copyright bar
- [x] Page composition — banner/main/contentinfo landmarks with the reference section order
- [x] Document title via `metadata`: "Peony — Beauty Salon Template"
- [x] Title/description/fonts verified in the static export (`out/index.html`)
- [x] Clean provenance — no source-site name, domain or URL under `apps/peony/`
