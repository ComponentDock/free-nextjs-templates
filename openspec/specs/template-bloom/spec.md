# Template: Bloom (Beauty Salon Landing)

## Purpose

Bloom is a single-page beauty-salon landing template in the
free-nextjs-templates monorepo. It is the Next.js App Router recreation of
the ColorLib free "Pretty" design (see TEMPLATES.md), built under the
monorepo stack: Next.js App Router + static export + React 19 + Tailwind
CSS 4 + TypeScript.

The original is a pink-and-blue beauty page: a gradient hero ("Skin &
Beauty Care" / "Beauty Salon" + "View Our Services" / "Book Now" CTAs),
an about split ("Welcome to Bloom"), a team grid ("Our Beauty Experts",
4 members), a hot-pink→sky discount band ("Save up to 25% Off"), a
portfolio ("Our Work", 3 tiles), a 4-tier "Beauty Pricing" grid, a
gradient stats band (1200 / 850 / 3400 / 2100), a "Recent From Blog"
row (3 posts), a full appointment form, and an ink footer with contact
details, hours and spa-service links. Bloom recreates that structure
section-for-section with matching layout, colors, typography, and content
types (no source-site assets copied). The React pipeline ships the same
design as `apps/bloom`; this app ports that twin section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Pretty" — free beauty salon website template
  (source: https://colorlib.com/wp/template/pretty/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/pretty/`
  plus its stylesheet. The TEMPLATES.md screenshot
  (`pretty-free-template.jpg`) confirms the visual design (pink accents,
  sky-blue highlights, light sections).
- **Section order (1:1):**
  1. Header: "Bloom." logo + nav (Home, About, Experts, Work, Contact)
     - dark-mode toggle + hamburger + "Book Now" button.
  2. Hero (`#home`): brand/sky gradient wash, "Skin & Beauty Care"
     kicker, "Beauty Salon" headline, supporting copy, "View Our
     Services" (pink) + "Book Now" (sky outline) CTAs, salon photo.
  3. About (`#about`): split with photo + "Welcome to Bloom" kicker +
     "Skin & Beauty Care" copy + "Make an Appointment" link.
  4. Experts (`#experts`): "Our Beauty Experts" + 4 member cards
     (Mellisa Smith / Marie Mush / Ana Jacobson / Ivan Dorchsner with
     roles Stylist / Fashionist / Makeup Stylist / Nail Specialist).
  5. Discount band: "Save up to 25% Off" + student note + "Book Now".
  6. Work (`#work`): "Our Work" + 3 photo tiles (Lips Makeover, Hair
     Style, Makeup) with gradient captions.
  7. Pricing (`#pricing`): "Beauty Pricing" + 4 tiers (Basic $24.50,
     Standard $39.50, Premium $54.50, Platinum $89.50) with feature
     lists and "Order Now" links.
  8. Counters band: 1200 Makeup Over Done / 850 Happy Client / 3400
     Procedures / 2100 Skin Treatments.
  9. Blog (`#blog`): "Recent From Blog" + 3 cards (Skin Care for Teen
     Skin, Daily Skincare Routine, Winter Skin Survival — "BEAUTY,
     TIPS", "Sept 10, 2026 · Admin", "Read More").
  10. Appointment (`#appointment`): "Make an Appointment" + 7-field form
      (Name, Email, Service select, Phone, Date, Time select, Note) with
      per-field validation and a success state.
  11. Footer (`#contact`): Flower2 tile + "Bloom." wordmark + blurb +
      social links (GitHub, X, LinkedIn), "Have A Questions?" contact
      rows, "Spa Center" service list, copyright bar.
- **Design tokens extracted from the source stylesheet:**
  - Brand color: **#fa5bdd** (hot pink — accents/buttons) + sky blue
    **#78d5ef** highlights.
  - Light bands **#f8f9fa**; ink text **#212529**; muted **#6c757d**.
  - Fonts: **"Montserrat"** (headings) + **"Work Sans"** (body) via
    Google Fonts.
  - Buttons: uppercase, letter-spaced, pill-shaped.
- **Recreation decisions (from the React twin):** repo-standard Navbar
  (site name "Bloom.", Home / About / Experts / Work / Contact links,
  "Book Now" CTA → `#appointment`, dark-mode toggle that toggles `.dark`
  on the document root — no persistence —, hamburger → mobile menu) +
  Footer chrome; hero = gradient section with seeded photo; about split
  with seeded photo; team as 4 photo cards; discount band as
  brand→sky gradient; work as 3 captioned photo tiles; pricing as 4
  cards; counters on a sky→brand gradient band; blog as 3 cards;
  appointment as a client component form; all images picsum-seeded
  (`picsum.photos/seed/bloom-*/w/h`); Google Fonts via `<link>`.

Bloom lives in `apps/bloom` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Bloom",
a "Home" link, section links, a "Book Now" button, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Bloom page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Bloom" linking to `#home`
- **AND** it SHALL show the links Home, About, Experts, Work and Contact pointing at their sections
- **AND** it SHALL show a "Book Now" button linking to `#appointment`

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

The system SHALL render a gradient hero with a kicker, a level-1
headline, two call-to-action buttons, and a photograph.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the kicker "Skin & Beauty Care"
- **AND** it SHALL show a level-1 headline "Beauty Salon"
- **AND** it SHALL show a "View Our Services" button linking to `#services`
- **AND** it SHALL show a "Book Now" button linking to `#appointment`

#### Scenario: Hero photograph

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a seeded photo (`picsum.photos/seed/bloom-hero/...`)

### Requirement: About section

The system SHALL render an about section with a photo, a heading, and
supporting copy.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the kicker "Welcome to Bloom" and the heading "Skin & Beauty Care"
- **AND** it SHALL show at least two paragraphs of copy, a seeded photo, and a "Make an Appointment" link → `#appointment`

### Requirement: Team section

The system SHALL render an "Our Beauty Experts" section with four
member cards.

#### Scenario: Expert cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Our Beauty Experts"
- **AND** it SHALL render four members (Mellisa Smith, Marie Mush, Ana Jacobson, Ivan Dorchsner) each with a role (Stylist, Fashionist, Makeup Stylist, Nail Specialist)
- **AND** each member card SHALL show a seeded portrait photo

### Requirement: Discount band

The system SHALL render a hot-pink→sky gradient discount band with a
headline, a student note, and a "Book Now" CTA.

#### Scenario: Discount content

- **GIVEN** the page is rendered
- **WHEN** the discount band is displayed
- **THEN** it SHALL show the heading "Save up to 25% Off" and the "Limited Time" badge
- **AND** it SHALL show the student-discount note and a "Book Now" link → `#appointment`

### Requirement: Work portfolio

The system SHALL render an "Our Work" section with three captioned
photo tiles.

#### Scenario: Work tiles

- **GIVEN** the page is rendered
- **WHEN** the work section is displayed
- **THEN** it SHALL show the heading "Our Work"
- **AND** it SHALL render three tiles (Lips Makeover, Hair Style, Makeup) each with a seeded photo and a gradient caption

### Requirement: Pricing

The system SHALL render a "Beauty Pricing" section with four priced
tiers.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Beauty Pricing"
- **AND** it SHALL render four tiers (Basic $24.50, Standard $39.50, Premium $54.50, Platinum $89.50) each with a feature list and an "Order Now" link → `#appointment`

### Requirement: Counters band

The system SHALL render a sky→brand gradient statistics band with four
counters.

#### Scenario: Counter values

- **GIVEN** the page is rendered
- **WHEN** the counters band is displayed
- **THEN** it SHALL show 1200 Makeup Over Done, 850 Happy Client, 3400 Procedures and 2100 Skin Treatments

### Requirement: Blog

The system SHALL render a "Recent From Blog" section with three post
cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Recent From Blog"
- **AND** it SHALL render three posts (Skin Care for Teen Skin, Daily Skincare Routine, Winter Skin Survival) each with a seeded photo, the category "BEAUTY, TIPS", the meta line "Sept 10, 2026 · Admin", and a "Read More" link

### Requirement: Appointment form

The system SHALL render an appointment section with a seven-field form
that validates required fields and shows a success state.

#### Scenario: Form fields

- **GIVEN** the page is rendered
- **WHEN** the appointment section is displayed
- **THEN** it SHALL show the heading "Make an Appointment"
- **AND** it SHALL render labelled fields Name, Email address, Select service, Phone number, Date, Select time and Your Note plus a "Make an Appointment" submit button

#### Scenario: Invalid submission

- **GIVEN** the form is submitted empty
- **WHEN** the submit button is pressed
- **THEN** per-field errors SHALL be shown ("Name is required.", "A valid email address is required.", "Please choose a service.", "A phone number is required.", "Please choose a time slot.")
- **AND** no success message SHALL appear

#### Scenario: Valid submission

- **GIVEN** all required fields are filled with valid values
- **WHEN** the form is submitted
- **THEN** the form SHALL be replaced by the "Appointment requested!" confirmation addressing the entered name

### Requirement: Footer

The system SHALL render a footer with the site name, contact details,
opening hours, spa-service links, and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Bloom" and the contact details (203 Fake St. Mountain View, +2 392 3929 210, info@bloombeauty.com, Mon to Sun: 08:00am — 09:00pm)
- **AND** it SHALL show the "Spa Center" service list (Body Care, Massage, Hydrotherapy, Yoga, Sauna, Aquazone)
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

#### Scenario: Copyright bar

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show "Copyright © {year} All rights reserved | Bloom"

### Requirement: Page composition

The system SHALL compose all sections in a single page with the navbar
in the banner landmark, the sections in the main landmark, the footer
in the contentinfo landmark, and the sections in the reference order.

#### Scenario: Full page render

- **GIVEN** the Bloom app is rendered
- **WHEN** the page loads
- **THEN** the banner, main and contentinfo landmarks SHALL all be present
- **AND** main SHALL contain the hero, about, team, discount, work, pricing, counters, blog and appointment sections

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the headings inside `main` are listed in document order
- **THEN** each section heading SHALL appear after the previous one (hero → about → team → discount → work → pricing → blog → appointment)

### Requirement: Document title

The system SHALL set the document title via the Next.js `metadata`
export in `src/app/layout.tsx`.

#### Scenario: Title via metadata

- **GIVEN** the layout module is loaded
- **WHEN** its `metadata` export is read
- **THEN** `metadata.title` SHALL be "Bloom — Beauty Salon Template"
- **AND** `metadata.description` SHALL describe the template

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/bloom/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/bloom/` (src, configs and `out/`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Bloom." → `#home`, links Home / About / Experts / Work / Contact, "Book Now" → `#appointment`, dark toggle flips `.dark` on the root, mobile menu opens and closes on link
- [x] Hero — "Skin & Beauty Care" kicker, level-1 "Beauty Salon", "View Our Services" / "Book Now" CTAs, seeded photo
- [x] About section — "Welcome to Bloom" kicker + "Skin & Beauty Care" heading + copy + seeded photo + "Make an Appointment" link
- [x] Team — "Our Beauty Experts" + 4 members with roles and seeded portraits
- [x] Discount band — "Save up to 25% Off" + "Limited Time" badge + student note + "Book Now"
- [x] Work portfolio — "Our Work" + Lips Makeover / Hair Style / Makeup tiles with seeded photos
- [x] Pricing — "Beauty Pricing" + 4 tiers ($24.50 / $39.50 / $54.50 / $89.50) + "Order Now" links
- [x] Counters band — 1200 / 850 / 3400 / 2100 with labels
- [x] Blog — "Recent From Blog" + 3 posts with category, meta line and "Read More"
- [x] Appointment form — 7 fields, invalid-submit errors, valid-submit confirmation
- [x] Footer — "Bloom" site name, contact details, hours, spa services, socials (GitHub / X / LinkedIn), copyright bar + Component Dock credit
- [x] Page composition — banner / main / contentinfo landmarks and the reference section order
- [x] Document title — `metadata.title` = "Bloom — Beauty Salon Template"
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text

## Next.js port deltas (vs the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect →
   `metadata.title` in the layout, and the `index.html` meta
   description → `metadata.description`.
2. Montserrat + Work Sans load via `<link>` tags in the layout `<head>`
   (same Google Fonts URL as the twin's `index.html`) with
   `display=swap`.
3. All navigation is same-page anchors (`#home`, `#about`, `#experts`,
   `#work`, `#contact`, `#appointment`), so no `next/navigation` /
   `next/link` — plain `<a>` like the twin. (The hero's "View Our
   Services" targets `#services`, which the twin also does even though
   no section carries that id — kept identical.)
4. `'use client'` on exactly 2 components (Navbar — dark-toggle +
   mobile-menu state; Appointment — form state); the other 9
   components (Hero, About, Team, Discount, Work, Pricing, Counters,
   Blog, Footer) and BrandIcon, the page and the layout stay server
   components (the footer's `new Date().getFullYear()` runs at build
   time in the static export, same value the twin renders at runtime).
5. The twin's dark toggle has no persistence — no `localStorage`, no
   `typeof window` guard needed; the toggle effect and its unmount
   cleanup are unchanged.
6. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`) so shared ui classes
   are kept; the `@custom-variant dark` and `@theme` tokens carry over
   unchanged (brand `#fa5bdd`, brand-dark `#e03cc4`, sky `#78d5ef`,
   sky-dark `#4db8d8`, ink `#212529`, ink-dark `#16191c`, paper
   `#f8f9fa`, mist `#6c757d`, primary-50…900 `#fa5bdd` scale, Work Sans
   `--font-sans` and Montserrat `--font-display`).
7. The shared ui package is imported as `@free-nextjs-templates/ui`
   (twin: `@free-react-templates/ui`); the appointment form validates
   with a plain regex (no zod) and no server actions.
8. Title/description assertions live in `layout.test.tsx` against the
   `metadata` export, and the page-composition + section-order tests
   live in `page.test.tsx` (the twin asserted `document.title` inside
   `App.test.tsx`).
9. `src/test/setup.ts` = jest-dom only — the twin's bloom app never
   touches `localStorage`, so no storage polyfill is needed.
