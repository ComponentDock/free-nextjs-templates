# Template: Stylely (Barber Shop Landing)

## Purpose

Stylely is a single-page barber-shop landing template in the
free-nextjs-templates monorepo. It is the Next.js App Router recreation of
the ColorLib free "Hipstyle" design (see TEMPLATES.md), built under the
monorepo stack: Next.js App Router + static export + React 19 + Tailwind
CSS 4 + TypeScript.

The original is a light barber page with red accents: a coral-red hero with
a photo ("Feel Like Home" / "Good Look Guaranteed" + "Book Now" / "Contact
Us" CTAs), an about split ("Connect with your dream style"), a "Service
Expectation" row (Stylish Hair Cut, Wedding Hair, Color & Hair Wash), a
features row (Best Equipment, Best Price, Fitness Equipment, Fitness
Training), an eight-item "Pricing Plan" list, a testimonial slider (Mosan
Cameron, Evelyn Hart), a "Meet Our Artist" team (Adam Billiard, Fred
Macyard, Justin Stuard), a "Make an Appointment" booking form (service +
time selects, date, contact fields), a "Latest Style News" blog row, and a
dark footer with contact details and a newsletter form. Stylely recreates
that structure section-for-section with matching layout, colors,
typography, and content types (no source-site assets copied). The React
pipeline ships the same design as `apps/stylely`; this app ports that twin
section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Hipstyle" — free barber shop website template
  (source: https://colorlib.com/wp/template/hipstyle/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/hipstyle/`
  (HTTP 200) + its stylesheet. The rendered DOM is the reference below; the
  TEMPLATES.md screenshot (`hipstyle-free-template.jpg`) confirms the visual
  design (light sections, red accents, dark footer).
- **Section order (1:1):**
  1. Header: "Stylely." logo + nav (Home, About, Services, Pricing, Team,
     Contact) + dark-mode toggle + hamburger + "Book Now" button.
  2. Hero (`#home`): coral-red background, "Feel Like Home" kicker, "Good
     Look Guaranteed" headline, supporting copy, "Book Now" (white filled) +
     "Contact Us" (outline) CTAs, barber photo with curved corner.
  3. About (`#about`): split with image + "Connect with your dream style"
     copy + "Read More" link.
  4. Service Expectation (`#services`): 3 icon cards (Stylish Hair Cut,
     Wedding Hair, Color & Hair Wash) with Read More links.
  5. What We Offer (`#offers`): 4 photo cards (Best Equipment, Best Price,
     Fitness Equipment, Fitness Training).
  6. Pricing Plan (`#pricing`): 8 priced rows (Hair Cut, Hair Color, Hair
     Straight, Shampoo, Hair Wash, Hair Shave, Men's Facial, Wedding
     Style — $10.00 each).
  7. Testimonials (`#testimonials`): quote slider (Mosan Cameron,
     Executive of FedEx; Evelyn Hart, Regular Client) with prev/next.
  8. Meet Our Artist (`#team`): 3 member cards (Adam Billiard, Fred
     Macyard, Justin Stuard) with portraits + social links.
  9. Make an Appointment (`#appointment`): form (Name, Email address,
     Select service, Phone number, Date, Select time, Your Note) +
     "Make an Appointment" submit.
  10. Latest Style News (`#blog`): 3 blog cards (ART, ILLUSTRATION
      category).
  11. Footer (`#contact`): About Us + Contact us (Los angeles, United
      States · 659, Rocky beach bullevard, santa monica, USA · +44 6532
      986 652 · Mon to Fri 9am to 6 pm) + Newsletter form + social links +
      copyright bar.
- **Design tokens extracted from the source stylesheet:**
  - Brand color: **#f81c1c** (red — buttons, accents) + coral **#f44a40**
    (hover/light accents).
  - Light section backgrounds **#f9f9ff** / lavender **#f0e9ff**; footer
    dark **#30383b**.
  - Font: **"Rufina"** (serif headings) + **"Roboto"** (sans body) via
    Google Fonts.
  - Buttons: red filled, uppercase; hero "Book Now" is white filled.
- **Recreation decisions (from the React twin):** repo-standard Navbar
  (site name "Stylely.", Home / About / Services / Pricing / Team /
  Contact links, "Book Now" CTA → `#appointment`, dark-mode toggle that
  toggles `.dark` on the document root — no persistence —, hamburger →
  mobile menu) + Footer chrome; hero = coral-red section with seeded
  picsum photo and white CTAs; about split with seeded photo; services
  with lucide icons (Scissors / Gem / Palette); offers/blog with seeded
  photos; pricing as priced rows; testimonials with prev/next slider;
  team cards with seeded portraits and BrandIcon social icons;
  appointment + newsletter forms with inline validation and success
  states; all images picsum-seeded (`picsum.photos/seed/stylely-*/w/h`);
  Google Fonts via `<link>`.

Stylely lives in `apps/stylely` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Stylely",
a "Home" link, section links, a "Book Now" button, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Stylely page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Stylely" linking to `#home`
- **AND** it SHALL show the links Home, About, Services, Pricing, Team and Contact pointing at their sections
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

The system SHALL render a coral-red hero with a kicker, a level-1
headline, two call-to-action buttons, and a photograph.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the kicker "Feel Like Home"
- **AND** it SHALL show a level-1 headline "Good Look Guaranteed"
- **AND** it SHALL show a "Book Now" button linking to `#appointment`
- **AND** it SHALL show a "Contact Us" button linking to `#contact`

#### Scenario: Hero photograph

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a seeded photo (`picsum.photos/seed/stylely-hero/...`)

### Requirement: About section

The system SHALL render an about section with a photo, a heading, and
supporting copy.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the kicker "About Us" and the heading "Connect with your dream style"
- **AND** it SHALL show at least two paragraphs of copy, a seeded photo, and a "Read More" link → `#services`

### Requirement: Service expectations

The system SHALL render a "Service Expectation" section with three
service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the service section is displayed
- **THEN** it SHALL show the heading "Service Expectation"
- **AND** it SHALL render three service cards (Stylish Hair Cut, Wedding Hair, Color & Hair Wash) with Read More links → `#appointment`

### Requirement: Offers

The system SHALL render a "What We Offer" section with four photo cards.

#### Scenario: Offer cards

- **GIVEN** the page is rendered
- **WHEN** the offers section is displayed
- **THEN** it SHALL show the heading "What We Offer"
- **AND** it SHALL render four offer cards (Best Equipment, Best Price, Fitness Equipment, Fitness Training) with seeded photos

### Requirement: Pricing plan

The system SHALL render a "Pricing Plan" section with priced rows.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Pricing Plan"
- **AND** it SHALL render eight priced rows (Hair Cut, Hair Color, Hair Straight, Shampoo, Hair Wash, Hair Shave, Men's Facial, Wedding Style — $10.00 each)

### Requirement: Testimonials

The system SHALL render a "What Clients Say" section with a testimonial
slider.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "What Clients Say"
- **AND** it SHALL show a testimonial with an author name and role

#### Scenario: Slider navigation

- **GIVEN** the testimonials section is displayed
- **WHEN** the user presses the next/previous buttons
- **THEN** the visible testimonial SHALL change and wrap around

### Requirement: Artists team

The system SHALL render a "Meet Our Artist" section with three member
cards.

#### Scenario: Team cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Meet Our Artist"
- **AND** it SHALL render three member cards (Adam Billiard, Fred Macyard, Justin Stuard) with portraits
- **AND** each card SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Appointment form

The system SHALL render a "Make an Appointment" section with a validated
booking form.

#### Scenario: Form fields

- **GIVEN** the page is rendered
- **WHEN** the appointment section is displayed
- **THEN** it SHALL show the heading "Make an Appointment"
- **AND** it SHALL show fields for name, email address, service, phone number, date, time slot, and note
- **AND** it SHALL show a "Make an Appointment" submit button

#### Scenario: Invalid submission

- **GIVEN** the appointment form is displayed
- **WHEN** the user submits without valid name, email, service, phone, and time
- **THEN** per-field error messages SHALL be shown
- **AND** no success message SHALL be shown

#### Scenario: Valid submission

- **GIVEN** the appointment form is displayed
- **WHEN** the user fills every required field and submits
- **THEN** the form SHALL show a success message and the fields SHALL be removed

### Requirement: Blog

The system SHALL render a "Latest Style News" section with three news
cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Latest Style News"
- **AND** it SHALL render three cards with a category label and a Read More link

### Requirement: Footer

The system SHALL render a footer with the site name, contact details, a
newsletter form, and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Stylely" and contact details (Los angeles address, +44 6532 986 652)
- **AND** it SHALL show a newsletter form that validates the email and confirms a valid subscription
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

#### Scenario: Copyright bar

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show "Copyright © {year} All rights reserved | Stylely"

### Requirement: Page composition

The system SHALL compose all sections in a single page with the navbar in
the banner landmark, the sections in the main landmark, the footer in the
contentinfo landmark, and the sections in the reference order.

#### Scenario: Full page render

- **GIVEN** the Stylely app is rendered
- **WHEN** the page loads
- **THEN** the banner, main and contentinfo landmarks SHALL all be present
- **AND** main SHALL contain the hero, about, services, offers, pricing, testimonials, team, appointment, and blog sections

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the headings inside `main` are listed in document order
- **THEN** each section heading SHALL appear after the previous one (hero → about → services → offers → pricing → testimonials → team → appointment → blog)

### Requirement: Document title

The system SHALL set the document title via the Next.js `metadata` export
in `src/app/layout.tsx`.

#### Scenario: Title via metadata

- **GIVEN** the layout module is loaded
- **WHEN** its `metadata` export is read
- **THEN** `metadata.title` SHALL be "Stylely — Barber Shop Template"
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
under `apps/stylely/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/stylely/` (src, configs and `out/`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Stylely." → `#home`, links Home / About / Services / Pricing / Team / Contact, "Book Now" → `#appointment`, dark toggle flips `.dark` on the root, mobile menu opens and closes on link
- [x] Hero — "Feel Like Home" kicker, level-1 "Good Look Guaranteed", "Book Now" / "Contact Us" CTAs, seeded photo
- [x] About section — "Connect with your dream style" heading + copy + seeded photo + Read More link
- [x] Service expectations — "Service Expectation" + Stylish Hair Cut / Wedding Hair / Color & Hair Wash cards
- [x] Offers — "What We Offer" + 4 photo cards
- [x] Pricing plan — "Pricing Plan" + eight $10.00 rows
- [x] Testimonials — "What Clients Say" + slider with prev/next and wrap-around
- [x] Artists team — "Meet Our Artist" + Adam Billiard / Fred Macyard / Justin Stuard cards with portraits and social links
- [x] Appointment form — "Make an Appointment" + 7 fields; invalid submit shows per-field errors, valid submit shows the success message
- [x] Blog — "Latest Style News" + 3 cards with category label and Read More link
- [x] Footer — "Stylely" site name, contact details, newsletter validation + confirmation, socials (GitHub / X / LinkedIn), copyright bar + Component Dock credit
- [x] Page composition — banner / main / contentinfo landmarks and the reference section order
- [x] Document title — `metadata.title` = "Stylely — Barber Shop Template"
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text

## Next.js port deltas (vs the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect →
   `metadata.title` in the layout, and the `index.html` meta
   description → `metadata.description`.
2. Rufina + Roboto load via `<link>` tags in the layout `<head>` (same
   Google Fonts URL as the twin's `index.html`) with `display=swap`.
3. All navigation is same-page anchors (`#home`, `#about`, `#services`,
   `#offers`, `#pricing`, `#testimonials`, `#team`, `#appointment`,
   `#contact`), so no `next/navigation` / `next/link` — plain `<a>` like
   the twin.
4. `'use client'` on exactly 4 components (Navbar — dark-toggle +
   mobile-menu state; Testimonials — slider state; Appointment — form
   state; Footer — newsletter state); the other 7 components (Hero,
   About, Services, Offers, Pricing, Team, Blog) and BrandIcon, the page
   and the layout stay server components.
5. The twin's dark toggle has no persistence — no `localStorage`, no
   `typeof window` guard needed; the toggle effect and its unmount
   cleanup are unchanged.
6. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`) so shared ui classes
   are kept; the `@custom-variant dark` and `@theme` tokens carry over
   unchanged (brand `#f81c1c`, brand-dark `#d91414`, brand-light
   `#f44a40`, ink `#30383b`, ink-dark `#242b2e`, paper `#f9f9ff`,
   lavender `#f0e9ff`, mist `#999999`, primary-50…900 `#f81c1c` scale,
   Roboto `--font-sans` and Rufina `--font-display`).
7. The shared ui package is imported as `@free-nextjs-templates/ui`
   (twin: `@free-react-templates/ui`); the twin's forms validate with a
   plain regex, so no zod and no server actions.
8. Title/description assertions live in `layout.test.tsx` against the
   `metadata` export, and the page-composition + section-order tests
   live in `page.test.tsx` (the twin asserted `document.title` inside
   `App.test.tsx`).
9. `src/test/setup.ts` = jest-dom only — the twin's stylely app never
   touches `localStorage`, so no storage polyfill is needed.
