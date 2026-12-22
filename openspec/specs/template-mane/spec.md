# Template: Mane (Hair Salon Landing)

## Purpose

Mane is a single-page hair-salon landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the free
"Haircare" design (see TEMPLATES.md, Barber / Beauty / Business
categories), built under the monorepo stack: Next.js App Router +
static export + React 19 + Tailwind CSS 4 + TypeScript. The recreation
carries the NEW name "Mane" (never the source name).

The original is a light, photo-driven hair salon page with tan/gold
accents and a plum footer: a sticky navbar with a "Book now" CTA, a
full-screen photo hero ("We are professional care for your hair") with
For Men / For Women CTAs, a four-card services menu with photos, an
appointment booking form with validation, a five-member team grid, an
eight-tile gallery, a four-tier pricing row, a photo testimonial band
with a five-star rating, and a plum footer with Information / Links /
contact columns and social links. Mane recreates that structure
section-for-section with matching layout, colors, typography, and
content types (no assets copied).

> NAMING NOTE: the source design's name is FORBIDDEN as the app name.
> **Mane** (English "mane" — hair) is the new, original name — single
> lowercase word, no collision with `apps/`, `openspec/specs/` or
> TEMPLATES.md. Source slug + preview URL are recorded below.

## Design reference (replication findings)

- **Original:** "Haircare" — hair salon website template
  (source: https://colorlib.com/wp/template/haircare/). TEMPLATES.md
  lists it under **Barber** (line 201), **Beauty** (line 222) and
  **Business** (line 1101). The recreation brands itself **Mane**.
- **Live preview DOM analyzed:** the React twin
  (`/root/free-react-templates/apps/mane`) implemented this design
  faithfully section-for-section; the TEMPLATES.md screenshot
  (`haircare-free-template.jpg`) confirms the visual design (light
  sections, tan/gold accents, plum footer, photo hero).
- **Section order (1:1):** sticky blurred header → full-screen photo
  hero with For Men / For Women CTAs → services menu (four photo
  cards) → appointment band (form on the right) → team grid (five
  initial-avatar cards) → gallery (eight photo tiles) → pricing (four
  tiers, one featured plum card) → photo testimonial band (five-star
  rating + blockquote) → plum footer (brand blurb, Information / Links
  columns, contact column with socials, copyright bar).
- **Design tokens extracted from the twin's `src/index.css`:**
  - Brand color: **#bf925b** (tan/gold — buttons, accents, links) with
    **#a3773f** hover and **#d4b183** light accent.
  - Plum: **#563b4c** (footer, testimonial overlay, featured pricing
    card) with **#3d2b37** dark variant.
  - Text: ink **#1a1a1a** headings, mist **#999999** body, paper
    **#f8f9fa** section backgrounds.
  - Fonts: **"Barlow Condensed"** (display, headings) + **"Poppins"**
    (body) via Google Fonts with `display=swap`.
  - Buttons: rounded-full CTAs, wide uppercase tracking.
- **Recreation decisions (from the React twin, section-for-section):**
  repo-standard Navbar (uppercase "Mane." wordmark, 6 anchors + "Book
  now" CTA, dark toggle, hamburger → mobile menu) + Footer chrome;
  full-screen photo hero with For Men / For Women CTAs; four photo
  service cards with "Read more" links; appointment form with
  per-field validation → confirmation; five-member team grid with
  gradient initial avatars; eight-tile gallery; four-tier pricing with
  a featured plum card; photo testimonial band with a five-star
  rating; plum footer with Information / Links / contact columns,
  inline-SVG brand socials and copyright bar. All images
  picsum-seeded, icons lucide-react / inline-SVG brand icons (no
  assets copied).

Mane lives in `apps/mane` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Mane", six anchor links, a "Book now" call-to-action, a dark-mode
toggle button, and a hamburger that opens a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Mane page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Mane" linking to `#home`
- **AND** the primary navigation SHALL contain the links Home,
  Services, Team, Gallery, Pricing and Contact, each an in-page anchor
- **AND** a "Book now" button SHALL link to `#booking`
- **AND** the mobile navigation SHALL contain the same six links

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on `<html>`
- **AND** the toggle button SHALL be labelled "Toggle dark mode" and
  reflect the current mode (☾ / ☀)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at any width
- **WHEN** the user presses the hamburger button (labelled "Open menu")
- **THEN** a navigation landmark named "Mobile" SHALL render with the
  same six links
- **AND** pressing the close button (labelled "Close menu") SHALL remove it
- **AND** choosing any link inside it SHALL also close it

### Requirement: Hero

The system SHALL render a full-screen photo hero section with an
eyebrow, a level-1 headline, a supporting paragraph, and two
call-to-action buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is inspected
- **THEN** it SHALL show the eyebrow "Welcome to our Salon"
- **AND** the h1 SHALL read "We are professional care for your hair"
- **AND** the supporting paragraph SHALL mention precision cuts and
  luxurious treatments
- **AND** it SHALL show the "For Men" and "For Women" buttons, both
  linking to `#booking`

#### Scenario: Hero photo

- **GIVEN** the hero is rendered
- **WHEN** its images are inspected
- **THEN** it SHALL use a seeded picsum placeholder (`mane-hero`)
  behind a black/60 overlay, with a descriptive alt

### Requirement: Services menu

The system SHALL render a "Services Menu" section with exactly four
photo service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL show the heading "Services Menu" with a supporting
  blurb
- **AND** it SHALL render four service cards — Haircut & Styling,
  Beard, Makeup, Body Treatment — each with a seeded picsum photo
  (`mane-service-1` … `mane-service-4`), a heading, a blurb and a
  "Read more" link to `#booking`

### Requirement: Appointment booking form

The system SHALL render an appointment section with an intro, a phone
line, and a booking form that validates name, e-mail and phone and
confirms a valid submission.

#### Scenario: Booking form content

- **GIVEN** the page is rendered
- **WHEN** the booking section (`#booking`) is displayed
- **THEN** it SHALL show the heading "Make an Appointment", an intro
  paragraph and the line "Call Us: 012-3456-7890"
- **AND** the form SHALL have the labelled fields Name, Email and
  Phone and a submit button "Book Appointment"

#### Scenario: Invalid submission

- **GIVEN** the booking form is rendered
- **WHEN** the user submits it empty or with an invalid e-mail
- **THEN** it SHALL show inline `role="alert"` errors "Name is
  required.", "A valid email address is required." and "A phone
  number is required."
- **AND** the confirmation SHALL NOT be shown

#### Scenario: Valid submission

- **GIVEN** the booking form is rendered
- **WHEN** the user fills all three fields and submits
- **THEN** the form SHALL be replaced by "Appointment requested!" and
  "Thanks, {name}! Our team will call you back shortly to confirm
  your visit."

### Requirement: Team

The system SHALL render a team section with exactly five member cards.

#### Scenario: Team members

- **GIVEN** the page is rendered
- **WHEN** the team section (`#team`) is displayed
- **THEN** it SHALL show the heading "Makeup Artist" with a supporting
  blurb
- **AND** it SHALL render five cards — Danica Lewis (Hair Stylist),
  Nicole Simon (Makeup Artist), Cloe Meyer (Color Specialist), Rachel
  Clinton (Hair Stylist), Dave Buff (Makeup Artist) — each with a
  gradient initial avatar, a heading and a role

### Requirement: Gallery

The system SHALL render a gallery section with exactly eight photo
tiles.

#### Scenario: Gallery tiles

- **GIVEN** the page is rendered
- **WHEN** the gallery section (`#gallery`) is displayed
- **THEN** it SHALL show the heading "Our gallery" with a supporting
  blurb
- **AND** it SHALL render eight seeded picsum images (`mane-gallery-1`
  … `mane-gallery-8`), each with a descriptive alt text

### Requirement: Pricing

The system SHALL render a pricing section with exactly four tiers.

#### Scenario: Pricing tiers

- **GIVEN** the page is rendered
- **WHEN** the pricing section (`#pricing`) is displayed
- **THEN** it SHALL show the heading "Our Prices" with a supporting
  blurb
- **AND** it SHALL render four tiers — Hair Style $50.00, Manicure
  Pedicure $34.50, Makeup $54.50, Body Treatment $89.50 — each with a
  "/ session" label, a feature list with check marks and a "Get
  Offer" link to `#booking`
- **AND** the "Makeup" tier SHALL be the featured plum card

### Requirement: Testimonials

The system SHALL render a testimonial band with a photo background, a
heading, a five-star rating, a blockquote and an author.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonial section (`#testimonial`) is displayed
- **THEN** it SHALL show the heading "Happy Customer" over a seeded
  picsum photo (`mane-testimonial`) with a plum/90 overlay
- **AND** it SHALL show the blockquote quote and the author "JONT
  NICOLIN KOOK"

#### Scenario: Five-star rating

- **GIVEN** the testimonial section is rendered
- **WHEN** its rating is inspected
- **THEN** there SHALL be an element labelled "5 out of 5 stars"
  containing exactly five star icons

### Requirement: Footer

The system SHALL render a footer with the site name, a brand blurb, an
Information link list, a Links list, a contact column with address,
phone and e-mail, social links, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the footer (`#contact`) is displayed
- **WHEN** it renders
- **THEN** it SHALL show the site name "Mane." linking to `#home` with
  a Scissors tile and a brand blurb
- **AND** it SHALL show the "Information" list (FAQs, Privacy, Terms
  Condition), the "Links" list (Home, Services, Gallery, Pricing,
  Contact) and the "Have a Questions?" column (address 203 Fake St.
  Mountain View…, phone +2 392 3929 210, e-mail info@mane.example)

#### Scenario: Socials and copyright

- **GIVEN** the footer is displayed
- **WHEN** it renders
- **THEN** it SHALL show the social links GitHub, X and LinkedIn as
  inline-SVG brand icons
- **AND** it SHALL show the copyright bar "Copyright © {year} All
  rights reserved | Mane"

### Requirement: Page composition

The system SHALL compose all sections in a single page with the
navbar in the banner landmark, all sections in the main landmark, and
the footer in the contentinfo landmark, in the reference section order.

#### Scenario: Landmarks

- **GIVEN** the Mane app is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be the banner, the sections SHALL be inside
  main, and the footer SHALL be the contentinfo landmark

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the section headings are listed in document order
- **THEN** they SHALL follow the reference order: We are professional
  care for your hair → Services Menu → Make an Appointment → Makeup
  Artist → Our gallery → Our Prices → Happy Customer

### Requirement: Document title

The system SHALL set the document title from the Next.js `metadata`
export (static export has no runtime `document.title` effect).

#### Scenario: Title via metadata

- **GIVEN** the app is built
- **WHEN** the exported page is inspected
- **THEN** the title SHALL be "Mane — Hair Salon Template"
- **AND** `src/app/layout.tsx` SHALL export `metadata.title` and a
  `metadata.description` naming Mane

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
under `apps/mane/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/mane/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Mane" → `#home`, six anchors (Home, Services, Team, Gallery, Pricing, Contact), "Book now" → `#booking`, dark toggle, mobile menu opening/closing
- [x] Dark mode toggle — `.dark` toggled on `<html>`, toggle reflects ☾/☀ state
- [x] Hero — eyebrow "Welcome to our Salon" + h1 "We are professional care for your hair" + blurb + For Men / For Women → `#booking`, photo seed `mane-hero` + black/60 overlay
- [x] Services — "Services Menu" + four photo cards (Haircut & Styling, Beard, Makeup, Body Treatment; seeds `mane-service-1…4`) with "Read more" → `#booking`
- [x] Booking — "Make an Appointment" + intro + "Call Us: 012-3456-7890" + Name/Email/Phone fields; empty submit → three `role="alert"` errors; valid submit → "Appointment requested!" + "Thanks, {name}!…"
- [x] Team — "Makeup Artist" + five member cards (Danica Lewis, Nicole Simon, Cloe Meyer, Rachel Clinton, Dave Buff) with gradient initials and roles
- [x] Gallery — "Our gallery" + eight seeded tiles (`mane-gallery-1…8`) with descriptive alts
- [x] Pricing — "Our Prices" + four tiers ($50.00 / $34.50 / $54.50 / $89.50, "/ session", "Get Offer"), Makeup featured plum card
- [x] Testimonials — "Happy Customer" over photo seed `mane-testimonial` (plum/90), 5-star rating labelled "5 out of 5 stars", blockquote + "JONT NICOLIN KOOK"
- [x] Footer — "Mane." wordmark + blurb + Information / Links / Have a Questions? columns + GitHub / X / LinkedIn inline-SVG socials + copyright bar "Copyright © {year} All rights reserved | Mane"
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] Page composition — banner / main / contentinfo landmarks and reference section order
- [x] Document title — `metadata.title` "Mane — Hair Salon Template" + description naming Mane
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR

## Next.js port deltas (vs the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect →
   `metadata.title` in the layout, and the `index.html` meta
   description → `metadata.description`.
2. Barlow Condensed + Poppins load via `<link>` tags in the layout
   `<head>` (same Google Fonts URL as the twin) with `display=swap`.
3. All navigation is same-page anchors (`#home`, `#services`,
   `#booking`, `#team`, `#gallery`, `#pricing`, `#contact`), so no
   `next/navigation` / `next/link` — plain `<a>` like the twin.
4. `'use client'` on exactly 2 components (Navbar — dark-toggle +
   mobile menu state; Booking — the form state + `onSubmit` handler);
   the other 8 components (Hero, Services, Team, Gallery, Pricing,
   Testimonials, Footer, BrandIcon) and the page stay server
   components.
5. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`) so shared ui
   classes are kept; the `@custom-variant dark` and `@theme` tokens
   carry over unchanged (brand `#bf925b` / plum `#563b4c` / paper /
   ink / mist + primary-50…900, Barlow Condensed for
   `--font-display` and Poppins for `--font-sans`).
6. The shared ui package is imported as `@free-nextjs-templates/ui`
   (twin: `@free-react-templates/ui`); no zod — the twin's booking
   form validates with a plain regex and `required` checks.
7. Title/description assertions live in `layout.test.tsx` against the
   `metadata` export, and the page-composition + section-order tests
   live in `page.test.tsx` (the twin asserted `document.title` inside
   `App.test.tsx`).
8. `src/test/setup.ts` = jest-dom only (the twin's setup is identical).
