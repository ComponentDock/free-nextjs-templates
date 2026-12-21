# Template: Clipper (Barber Shop Landing)

## Purpose

Clipper is a single-page barber-shop landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Alotan" design (see TEMPLATES.md), built under the monorepo stack:
Next.js App Router + static export + React 19 + Tailwind CSS 4 + TypeScript.
The recreation carries the NEW name "Clipper" (never the source name).

The original is a clean, light barber shop landing page with an orange
accent: a full-screen photo hero with the barbershop wordmark, an orange
quick-info strip (phone/location/hours), a services section with photo
cards, a "Barber Features" grid, a photo CTA band ("Appoint a Haircut
Today … 25% discount"), a video + "Good Looking Style" split, and a light
footer. Clipper recreates that structure section-for-section with matching
layout, colors, typography, and content types (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Alotan" — barber shop website template
  (source: https://colorlib.com/wp/template/alotan/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/alotan/`
  (HTTP 200, 32.1KB) + stylesheet `css/style.css` (13.9KB). The rendered DOM
  is the reference below; the TEMPLATES.md screenshot
  (`alotan-free-template.jpg`) confirms the visual design (light, orange
  accents, photo hero, script wordmark).
- **Section order (1:1):**
  1. Header/navbar (absolute over hero): logo + nav (Home, Haircut, About,
     Contact) + dark-mode toggle.
  2. Hero (`site-hero overlay`, dark photo background, centered): barbershop
     wordmark (script "Clipper" + "Barber Shop" caption, recreated as styled
     text), no headline copy.
  3. Quick info strip (`quick-info`, orange `bgcolor`): 3 media items —
     phone "+1 234 5633 342" ("Call us 24/7…"), location "249 Division Rad"
     (Fake st. New York), hours "Daily: 8 am - 10 pm" (Mon-Fri, Sunday;
     Saturday closed).
  4. Services (`site-section`): "Services" heading + blurb + Previous/Next
     buttons; photo cards (Haircuting · Beard Shaving · Cream & Shampoo)
     each with an icon, title, and "Read More".
  5. Barber Features (`site-section`): centered "Barber Features" heading +
     blurb + 6 icon feature cards: Shave & Haircut · Cream & Shampoo ·
     Mustache Expert · Haircut Styler · Razor For Beards · Haircomb.
  6. CTA band (`section-cover cta`, photo background): "Appoint a Haircut
     Today and Get 25% discount" + black "Make an Appointment" button.
  7. Good Looking Style (`site-section`): video image with play button +
     "Good Looking Style" heading, "Start with us today" lead, two
     paragraphs.
  8. Footer (`site-footer`, light gray `#f9f9f9`): About column (blurb,
     address, phone, email) + Links column + Latest Blog column (post meta +
     titles) + Connect column (social icons) + copyright bar.
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#ff6d24** (orange — quick-info strip, accents, hover).
  - Text: dark gray on white; black buttons (`btn-black`).
  - Font: **"Roboto"** (Google Fonts) — body and headings; script wordmark
    recreated with "Dancing Script" (Google Fonts).
  - Buttons: solid black "Make an Appointment"; small prev/next square
    buttons; play button overlay on the video image.
  - Section rhythm: white sections, photo backdrops for hero and CTA band.
- **Recreation decisions:** repo-standard Navbar (site name, section links,
  dark-mode toggle) + Footer chrome; hero uses a seeded picsum photo with the
  "Clipper" wordmark; quick-info strip with lucide icons (phone, map pin,
  clock); service cards with seeded photos and titles; feature cards with
  lucide icons; CTA band with the 25% discount message and an appointment
  button; video block with a play icon. All images picsum-seeded, icons
  lucide-react (no assets copied).

Clipper lives in `apps/clipper` and uses shared components from `packages/ui`
(Button, ButtonLink, Card, Badge, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Clipper",
links Home / Haircut / About / Contact, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Clipper page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Clipper" linking to `#home`
- **AND** it SHALL show a primary navigation with Home (`#home`), Haircut
  (`#services`), About (`#about`) and Contact (`#contact`) links

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the hamburger button
- **THEN** a mobile navigation SHALL open with the same four links
- **AND** pressing a link or the close button SHALL close it

### Requirement: Hero

The system SHALL render a full-width hero with a background image and the
barbershop wordmark.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a background image (seeded placeholder) and the
  site wordmark "Clipper" as the page's `h1`
- **AND** it SHALL show the "Barber Shop" caption beneath it

### Requirement: Quick info strip

The system SHALL render a quick-info strip with phone, location, and
opening hours items.

#### Scenario: Info items

- **GIVEN** the page is rendered
- **WHEN** the quick-info strip is displayed
- **THEN** it SHALL show a phone number item, a location item, and an hours
  item with the reference copy ("+1 234 5633 342", "249 Division Rad",
  "Daily: 8 am - 10 pm")

### Requirement: Services

The system SHALL render a "Services" section with at least three service
cards, each with a title.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Services" with its blurb
- **AND** it SHALL render at least three service cards (Haircuting, Beard
  Shaving, Cream & Shampoo), each with a "Read More" link
- **AND** it SHALL show Previous/Next carousel buttons

### Requirement: Barber features

The system SHALL render a "Barber Features" section with six feature cards.

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show the heading "Barber Features"
- **AND** it SHALL render six feature cards (Shave & Haircut, Cream &
  Shampoo, Mustache Expert, Haircut Styler, Razor For Beards, Haircomb)

### Requirement: CTA band

The system SHALL render a call-to-action band with a discount message and an
appointment button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL show the discount message "Appoint a Haircut Today and
  Get 25% discount" over a photo background
- **AND** it SHALL show a "Make an Appointment" button linking to
  `#contact`

### Requirement: Good Looking Style

The system SHALL render a split section with a video block and a "Good
Looking Style" heading.

#### Scenario: Split content

- **GIVEN** the page is rendered
- **WHEN** the style section is displayed
- **THEN** it SHALL show the heading "Good Looking Style" with the "Start
  with us today" lead and two paragraphs
- **AND** it SHALL show a play button over a video image

### Requirement: Footer

The system SHALL render a footer with the site name, a short tagline,
contact details, quick links, blog posts, and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Clipper", the tagline, address /
  phone / email rows, the Links column (About, Hairstyle, Contact), the
  Latest Blog column (3 posts), and the Connect column
- **AND** it SHALL show social links (GitHub, X, LinkedIn)
- **AND** it SHALL show the copyright line "Copyright © {year} All rights
  reserved | Clipper"

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title delivered by the layout `metadata` export.

#### Scenario: Full page render

- **GIVEN** the Clipper app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the sections SHALL appear in the reference order (Hero, Quick
  info, Services, Features, CTA, Good Looking Style)

#### Scenario: Document title

- **GIVEN** the app is built with static export
- **WHEN** the exported HTML is inspected
- **THEN** the `<title>` SHALL be "Clipper — Barber Shop Template"
- **AND** the metadata description SHALL name Clipper and the barber shop
  landing

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (AGENTS.md rule 5). The credit is chrome, not source content:
it SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/clipper/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/clipper/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — site name "Clipper", Home / Haircut / About / Contact links, dark-mode toggle, hamburger mobile menu
- [x] Hero — seeded background image, "Clipper" `h1`, "Barber Shop" caption
- [x] Quick info strip — phone, location, and hours items with the reference copy
- [x] Services — heading "Services" + blurb, Previous/Next buttons, 3 cards with "Read More"
- [x] Barber features — heading "Barber Features" and six feature cards
- [x] CTA band — "Appoint a Haircut Today and Get 25% discount" + "Make an Appointment" button
- [x] Good Looking Style — heading, "Start with us today" lead, two paragraphs, play button over the video image
- [x] Footer — "Clipper" brand, tagline, contact rows, Links / Latest Blog / Connect columns, socials, copyright line
- [x] Page composition — banner / main / contentinfo landmarks, reference section order
- [x] Document title — `<title>` "Clipper — Barber Shop Template" from `metadata`
- [x] Component Dock attribution link present in the footer
- [x] Clean provenance — no source-site strings anywhere under `apps/clipper/`

## Next.js port deltas (vs the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect → `metadata.title`
   in the layout, and the `index.html` meta description →
   `metadata.description`.
2. Roboto + Dancing Script load via `<link>` tags in the layout `<head>`
   (same Google Fonts URL as the twin) with `display=swap`.
3. All navigation is same-page anchors (`#home`, `#services`, `#about`,
   `#contact`), so no `next/navigation` / `next/link` — plain `<a>` like
   the twin.
4. `'use client'` on exactly 1 component (Navbar — it owns dark-toggle and
   mobile-menu state); the other 8 components and the page stay server
   components.
5. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source` lines
   (`../..` + `../../../../packages/ui/src`) so shared ui classes are kept;
   the `@custom-variant dark` and `@theme` tokens carry over unchanged
   (orange `#ff6d24`, ink `#343a40`, mist `#6c757d`, paper `#f9f9f9`,
   `primary-50…900`, Roboto / Dancing Script).
6. The shared ui package is imported as `@free-nextjs-templates/ui`
   (twin: `@free-react-templates/ui`).
7. Title/description assertions live in `layout.test.tsx` against the
   `metadata` export, and the page-composition test lives in
   `page.test.tsx` (the twin asserted `document.title` inside
   `App.test.tsx`).
