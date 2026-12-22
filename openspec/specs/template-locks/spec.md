# Template: Locks (Hair Salon Landing)

## Purpose

Locks is a single-page hair-salon landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the
ColorLib free "Trim" design (see TEMPLATES.md), built under the
monorepo stack: Next.js App Router + static export + React 19 + Tailwind
CSS 4 + TypeScript.

The original is a dark-banded salon page with tan/gold accents: a photo
hero ("We will make you stylish", play button), an overlapping contact
info bar, a welcome blurb, a four-card services grid, a dark "What We
Do" band, a dashed price list ("Plan & Pricing"), a discount band
("Save up to 25% Off"), a stylist team with initial avatars, a shop grid
("Our Shop", $150 tiles), a gallery grid, a stats band (Counter), a
blog grid, and a dark widget footer (About Us / Recent Blog / Services /
Have a Questions?). Locks recreates that structure section-for-section
with matching layout, colors, typography, and content types (no ColorLib
assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Trim" — free hair salon website template
  (source: https://colorlib.com/wp/template/trim/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/trim/`
  - stylesheet `css/style.css`; the TEMPLATES.md screenshot
    (`trim-free-template.jpg`) confirms the visual design (dark hero /
    bands, tan-gold accents, light content sections).
- **Section order (1:1):**
  1. Header (`header-area`): script logo "Locks." + nav (Home, About,
     Services & Pricing, Gallery, Blog, Contact) + dark toggle.
  2. Hero (`slider_area`): "Premium Hair Salon" kicker + "We will make
     you stylish" + "Book an Appointment" CTA + play button over a photo.
  3. Info bar: phone / address / hours strip + X / Facebook / Instagram
     social block, overlapping the hero (-mt-16).
  4. Welcome: "Welcome to Locks A Hair Salon" + gem icon + blurb.
  5. Services: "Our Services" + 4 icon cards (Haircuts & Styling, Beard
     Treatment, Coloring Services, Beard Waxing).
  6. What We Do: dark band, 4 cards (Hair Style, Trimming, Traditional
     Haircuts Mens, Hair Style for Womens).
  7. Pricing: "Plan & Pricing" + 4 dashed rows (Men's Haircut $20.00,
     Children Haircut $29.00, Beard Cut $20.00, Women's Haircut $49.91).
  8. Discount: photo band "Save up to 25% Off" / "All Services Discount"
     - "Make an Appointment" CTA.
  9. Team: "Our Hair Stylist" + 4 members (Tom Smith, Mark Wilson,
     Patrick Jacobson, Ivan Dorchsner) with initial avatars.
  10. Shop: "Our Shop" + 4 photo tiles (Shaves 01–04, $150, "Add to
      cart").
  11. Gallery: "Our Gallery" + 6 photo tiles.
  12. Counter: photo band with 4 stats (705 Creative Makeup, 1000
      Number of Awards, 3000 Happy Clients, 900 Piercing Done).
  13. Blog: "Recent from blog" + 3 post cards.
  14. Footer (`footer`): Locks. logo + About Us blurb + socials,
      Recent Blog, Services, Have a Questions? + copyright bar.
- **Design tokens extracted from `css/style.css`:**
  - Brand colors: **#ce9c6b** (tan/gold accents + buttons) + **#785028**
    (brown secondary) + pure black **#000000** bands/footer.
  - Light section background **#f8f9fa**; muted text **#999999**.
  - Fonts: **"Cookie"** (script display — logo) + **"Poppins"**
    (body/headings) via Google Fonts.
  - Buttons: tan filled, pill/rounded, uppercase tracking.
- **Recreation decisions:** repo-standard Navbar (site name "Locks",
  Home link, dark-mode toggle, hamburger mobile menu) + section anchors;
  hero = seeded picsum photo with kicker, headline, CTA and play button;
  info bar = 3 contact rows + 3 brand socials; welcome blurb; services
  and what-we-do icon grids; dashed price list; discount photo band;
  team cards with initial avatars (no portraits in the twin); shop tiles
  with price + cart link; gallery grid; stats band; blog cards; footer
  widgets + copyright; all raster images picsum-seeded
  (`picsum.photos/seed/locks-*/w/h`); Google Fonts via `<link>` in the
  layout.

Locks lives in `apps/locks` and uses shared components from
`packages/ui` (Button, ButtonLink, Card, Badge, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Locks",
six section links, a dark-mode toggle button, and a hamburger that opens
a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Locks page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Locks" linking to `#home`
- **AND** it SHALL show the links Home, About, Services & Pricing, Gallery, Blog, Contact
- **AND** it SHALL show a dark-mode toggle button and a hamburger button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport
- **WHEN** the user presses the hamburger button
- **THEN** a mobile navigation SHALL open with the section links
- **AND** choosing a link inside it SHALL close the menu

### Requirement: Hero

The system SHALL render a full-width photo hero with a kicker, a
level-1 headline, a booking CTA, and a play button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the kicker "Premium Hair Salon"
- **AND** it SHALL show the level-1 headline "We will make you stylish"
- **AND** it SHALL show a "Book an Appointment" link to `#contact`
- **AND** it SHALL show a "Play video" button

#### Scenario: Hero photograph

- **GIVEN** the hero is displayed
- **WHEN** its images are inspected
- **THEN** the background SHALL be a seeded picsum.photos image with an accessible name

### Requirement: Info bar

The system SHALL render an overlapping contact info strip with phone,
address and opening hours, plus social links.

#### Scenario: Contact rows

- **GIVEN** the page is rendered
- **WHEN** the info bar is displayed
- **THEN** it SHALL show the phone "000 (123) 456 7890"
- **AND** it SHALL show the address "198 West 21th Street, Suite 721 New York NY 10016"
- **AND** it SHALL show the hours "Open Monday-Friday 8:00am - 9:00pm"

#### Scenario: Info-bar socials

- **GIVEN** the info bar is displayed
- **WHEN** its links are inspected
- **THEN** it SHALL show social links labelled X, Facebook and Instagram

### Requirement: Welcome

The system SHALL render a welcome section with the heading "Welcome to
Locks A Hair Salon" and an introductory blurb.

#### Scenario: Welcome content

- **GIVEN** the page is rendered
- **WHEN** the welcome section is displayed
- **THEN** it SHALL show the level-2 heading "Welcome to Locks A Hair Salon"
- **AND** it SHALL show the blurb containing "Little Blind Text"

### Requirement: Services

The system SHALL render an "Our Services" section with four service
cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL render the cards Haircuts & Styling, Beard Treatment, Coloring Services, Beard Waxing

### Requirement: What We Do

The system SHALL render a dark "What We Do" band with four cards.

#### Scenario: What-we-do cards

- **GIVEN** the page is rendered
- **WHEN** the band is displayed
- **THEN** it SHALL show the heading "What We Do"
- **AND** it SHALL render the cards Hair Style, Trimming, Traditional Haircuts Mens, Hair Style for Womens

### Requirement: Pricing

The system SHALL render a "Plan & Pricing" section with four priced
rows.

#### Scenario: Price rows

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Plan & Pricing"
- **AND** it SHALL show the rows Men's Haircut ($20.00), Children Haircut ($29.00), Beard Cut ($20.00), Women's Haircut ($49.91)

### Requirement: Discount band

The system SHALL render a discount band with a headline, sub-heading,
and appointment CTA.

#### Scenario: Discount content

- **GIVEN** the page is rendered
- **WHEN** the discount band is displayed
- **THEN** it SHALL show the heading "Save up to 25% Off"
- **AND** it SHALL show the sub-heading "All Services Discount"
- **AND** it SHALL show a "Make an Appointment" link to `#contact`

#### Scenario: Discount photograph

- **GIVEN** the discount band is displayed
- **WHEN** its images are inspected
- **THEN** the background SHALL be a seeded picsum.photos image

### Requirement: Team

The system SHALL render an "Our Hair Stylist" section with four member
cards.

#### Scenario: Stylist cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Our Hair Stylist"
- **AND** it SHALL render the members Tom Smith (Hair Specialist), Mark Wilson (Beard Specialist), Patrick Jacobson (Hair Stylist), Ivan Dorchsner (Barber)
- **AND** each card SHALL show the member's initials as an avatar

### Requirement: Shop

The system SHALL render an "Our Shop" section with four product tiles.

#### Scenario: Shop tiles

- **GIVEN** the page is rendered
- **WHEN** the shop section is displayed
- **THEN** it SHALL show the heading "Our Shop"
- **AND** it SHALL render four tiles Shaves 01–04, each with the price $150, an "Add to cart" link to `#contact`, and a seeded picsum.photos image

### Requirement: Gallery

The system SHALL render an "Our Gallery" section with at least four
photo tiles.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the heading "Our Gallery"
- **AND** it SHALL render six photo tiles, each a seeded picsum.photos image

### Requirement: Counter

The system SHALL render a statistics band with four values.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the values 705 (Creative Makeup), 1000 (Number of Awards), 3000 (Happy Clients), 900 (Piercing Done)
- **AND** the band background SHALL be a seeded picsum.photos image

### Requirement: Blog

The system SHALL render a "Recent from blog" section with three post
cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Recent from blog"
- **AND** it SHALL render three cards titled "Men's hairstyle for all face shapes" with the meta "Sept 10, 2018 · Admin · 3" and a seeded picsum.photos image

### Requirement: Footer

The system SHALL render a footer with the site name, four widget
columns, social links, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Locks"
- **AND** it SHALL show the column headings About Us, Recent Blog, Services, Have a Questions?
- **AND** it SHALL show social links labelled GitHub, X and LinkedIn
- **AND** it SHALL list the services Haircut, Hairstyle, Trimming, Shaving, Skin Care as links

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the copyright line is inspected
- **THEN** it SHALL show the current year and "Locks Hair Salon. All rights reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Locks app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark

#### Scenario: Section order

- **GIVEN** the main landmark is rendered
- **WHEN** the section headings are listed in document order
- **THEN** they SHALL appear in the reference order: hero, welcome, services, what we do, pricing, discount, team, shop, gallery, blog

### Requirement: Document title via metadata

The system SHALL set the document title through the Next.js `metadata`
export of `src/app/layout.tsx` (static export has no runtime
`document.title` effect).

#### Scenario: Title and description

- **GIVEN** the app is built
- **WHEN** the exported HTML head is inspected
- **THEN** the `<title>` SHALL be "Locks — Hair Salon Template"
- **AND** the meta description SHALL name Locks and the hair salon template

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
under `apps/locks/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/locks/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

Deltas from the React twin (`/root/free-react-templates/apps/locks`):

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect →
   `metadata.title`, the twin's `<meta name="description">` →
   `metadata.description`.
2. Cookie + Poppins loaded via `<link>` tags in the layout `<head>`
   (twin's exact Google Fonts URL, `display=swap`).
3. All navigation is same-page anchors, so no `next/navigation` /
   `next/link` — plain `<a>` everywhere (hero/discount CTAs, shop "Add
   to cart", info-bar and footer socials, footer widget links).
4. `'use client'` on exactly 1 component (Navbar — dark toggle +
   mobile-menu state); the other 13 are server components.
5. The twin's dark toggle mutates `document.documentElement.classList`
   from a `useEffect` → identical client behaviour in the Navbar; no
   `localStorage` and no pre-hydration script for the static export, so
   light is the default experience.
6. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (app root + `packages/ui/src`) and the same `@theme`
   tokens (brand `#ce9c6b`, brown `#785028`, ink `#101010`/`#000000`,
   paper `#f8f9fa`, mist `#999999`, primary scale, Cookie/Poppins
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
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Locks", a "Home" link, a dark-mode toggle, a hamburger mobile menu, and the six section links
- [x] Hero — it SHALL show the kicker "Premium Hair Salon", the level-1 headline "We will make you stylish", a "Book an Appointment" link, a play button, and a seeded photo
- [x] Info bar — it SHALL show phone, address and hours rows plus X/Facebook/Instagram links
- [x] Welcome — it SHALL show the heading "Welcome to Locks A Hair Salon" and the blurb
- [x] Services — it SHALL show the heading "Our Services" and the four service cards
- [x] What We Do — it SHALL show the heading "What We Do" and the four cards
- [x] Pricing — it SHALL show "Plan & Pricing" and the four priced rows
- [x] Discount band — it SHALL show "Save up to 25% Off", "All Services Discount", the appointment CTA, and a seeded photo
- [x] Team — it SHALL show "Our Hair Stylist", the four members with roles and initial avatars
- [x] Shop — it SHALL show "Our Shop", four $150 tiles with "Add to cart" and seeded photos
- [x] Gallery — it SHALL show "Our Gallery" and six seeded photo tiles
- [x] Counter — it SHALL show the four stats over a seeded photo
- [x] Blog — it SHALL show "Recent from blog" and three post cards
- [x] Footer — it SHALL show the site name, the four widget columns, the service links, social links and the copyright bar
- [x] Page composition — banner/main/contentinfo landmarks with the reference section order
- [x] Document title via `metadata`: "Locks — Hair Salon Template"
- [x] Title/description/fonts verified in the static export (`out/index.html`)
- [x] Clean provenance — no source-site name, domain or URL under `apps/locks/`
