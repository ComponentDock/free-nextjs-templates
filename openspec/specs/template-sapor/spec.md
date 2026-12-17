# Template: Sapor (Restaurant Template)

## Purpose

Sapor is a single-page restaurant landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Flavor 6" website template design (see TEMPLATES.md — THREE copies:
lines 148, 1865, 3000; mark ALL `[x]` when done), built under a different
name with the monorepo stack: Next.js App Router + static export + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Flavor 6" — restaurant template
  (source: https://colorlib.com/wp/template/flavor-6/).
- **Preview URL:** `https://preview.colorlib.com/theme/flavor-6/` returned
  HTTP 404 at prep time; the live rendered demo was hosted on Cloudflare
  Pages (`https://flavor-colorlib.pages.dev/`, later NXDOMAIN) and the
  preview host later answered 200 at `https://preview.colorlib.com/theme/flavor/`
  — full probe history is recorded in the React twin's spec
  (`/root/free-react-templates/openspec/specs/template-sapor/spec.md`),
  which is the PRIMARY replication reference for this port. The TEMPLATES.md
  screenshot (`flavor-template-1770211372273.jpg`, 2400×1892) shows the same
  design: white fixed nav with fork-and-knife logo, dark dining-table photo
  hero, red "Reserve a Table" buttons, serif headings, "Welcome to…"
  uppercase tagline. The demo's brand is "La Tavola — Authentic Italian
  Cuisine"; the recreation renames the restaurant to "Sapor".
- **Visual design (from screenshot + live demo):** elegant, high-contrast
  Italian restaurant landing page. **Light theme** (no dark mode; only the
  reservation section and footer use a dark `bg-gray-900` band). White fixed
  header (`header.fixed.left-0.right-0.top-0.z-50.transition-all.duration-300`,
  `data-variant` — transparent over the hero, solid on scroll) →
  full-viewport dark hero (`relative.min-h-[90vh].flex.items-center
.justify-center.overflow-hidden`) with a darkened dining-table photo
  (`object-cover opacity-60` + `bg-black/50` overlay), centered white serif
  headline. Signature look: **red primary** (Tailwind red scale — `#dc2626`
  red-600 buttons, `#f87171` red-400 tagline, `#b91c1c` red-700 hover),
  **Playfair Display serif headings** (`font-serif`) vs **Inter** body,
  `rounded-lg` buttons, `rounded-xl`/`rounded-2xl` cards, uppercase
  tracking-widest eyebrow labels.
- **Section order (1:1, mirrors the React twin `apps/sapor`):**
  1. Navbar (`header.fixed...`, `data-variant`): brand left —
     `UtensilsCrossed` icon in a red round badge + wordmark "Sapor" in
     serif; center links `text-sm font-medium` — Home, Menu, About,
     Gallery, Contact (on-page anchors); right: "Reserve a Table"
     `ButtonLink` → `#reservations`; mobile hamburger (`aria-expanded` /
     `aria-controls="mobile-menu"`) opening a drawer with the same links +
     CTA, closing on link / CTA click.
  2. Hero (`section#home`, `min-h-[90vh]`): full-bleed picsum background
     (`seed/sapor-1/1920/1080`, `opacity-60`) + `bg-black/50` overlay;
     centered: eyebrow `text-primary-400 uppercase tracking-widest`
     "Welcome to Sapor"; H1 `font-serif text-5xl…text-7xl text-white`
     "Authentic Italian Cuisine"; sub "…served with passion since 1985.";
     CTAs "Reserve a Table" (primary → `#reservations`) and "View Our
     Menu" (outline, `border-2 border-white/60 text-white` → `#menu`);
     `ArrowDown` scroll link → `#about` labelled "Scroll down".
  3. About (`section#about`, `bg-white py-20 lg:py-28`): H2 "A Family
     Tradition of Excellence" + two history paragraphs (founded 1985,
     Rossi family; hand-rolled pasta…time-honored recipes) + 3-stat grid
     (`grid-cols-3`): "40+ Years of Excellence", "50K+ Happy Guests",
     "4.9 Star Rating" (big `font-serif text-primary-600` numbers).
  4. Menu (`section#menu`, `bg-gray-50`): eyebrow "Our Menu" + H2 "Chef's
     Selections" + sub; 4 dish cards (`grid sm:grid-cols-2 lg:grid-cols-4`,
     `rounded-2xl bg-white`) — Burrata $18 (picsum `seed/sapor-2`,
     "Chef's Pick" `Badge`), Spaghetti alla Carbonara $24 (`sapor-3`),
     Branzino al Forno $38 (`sapor-4`), Tiramisu $12 (`sapor-5`) — each
     `h3` name `font-serif`, description, price `text-primary-600`.
  5. Testimonials (id-less `section.bg-white`): H2 "Reviews &
     Testimonials" + sub; 2 `figure` cards (`md:grid-cols-2`,
     `rounded-2xl bg-gray-50`) — 5-star row (`role="img"` aria-label "5
     out of 5 stars"), `blockquote` quote, `figcaption` with round
     picsum avatar (`seed/sapor-6/100/100`, `sapor-7`) + name + role:
     Sarah M. / Regular Guest, Michael R. / Anniversary Dinner.
  6. Reservation (`section#reservations`, `bg-gray-900`): H2 "Make a
     Reservation" (white serif) + sub; zod-validated form (`noValidate`,
     `grid gap-6 rounded-2xl bg-gray-800 p-8 sm:grid-cols-2`): name,
     email, date, time (select: 5:00–9:00 PM), guests (select: 1–8+),
     phone, notes (`sm:col-span-2` textarea); field errors
     (`text-primary-400`) clear on change; invalid submit shows all
     messages, valid submit shows a `role="status"` confirmation ("Thank
     you, <name>. Your reservation request has been received — we will
     confirm shortly.") and resets the form; submit `Button size="lg"`
     "Request Reservation".
  7. Gallery (`section#gallery`, `bg-gray-50`): H2 "A Glimpse of Sapor" +
     sub; responsive grid (`sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`)
     of 8 alt-tagged picsum tiles (`seed/sapor-10..17/800/600`,
     `h-56 rounded-xl object-cover`).
  8. Footer (`footer.bg-gray-900.text-white`): brand block (badge +
     "Sapor" → `#home`, blurb, phone `(555) 123-4567` `tel:` link, email
     `reservations@sapor.com` `mailto:`, address, 3 inline-SVG socials →
     `#home`); **Quick Links** column (5 anchors); **Hours** column
     (7 rows, weekday `text-gray-400` / times `text-white`); **Newsletter**
     column (input + `Button` "Subscribe" with `Send` icon; empty submit
     does nothing, valid submit shows `role="status"` "Thanks for
     subscribing!"); bottom bar "© 2026 Sapor. All rights reserved." +
     Privacy Policy / Terms of Service → `#home`; Component Dock credit
     line.
- **Design tokens (React twin `apps/sapor/src/index.css`):** primary red
  scale in `@theme` (`#fef2f2`…`#7f1d1d`, 500 `#ef4444`, 600 `#dc2626`,
  700 `#b91c1c`); `--font-serif: 'Playfair Display'…`, `--font-sans:
  'Inter'…` (Google Fonts `<link>` in the root layout, same as the twin's
  `index.html`); grays are Tailwind defaults; `@source` lines point at the
  app root and `packages/ui/src`. NO dark mode: no `.dark` variant, no
  theme toggle, `<html lang="en">` carries `scroll-smooth` via a base
  `scroll-behavior: smooth` rule.
- **Recreation decisions:** brand "Sapor" (lucide `UtensilsCrossed`);
  photos → seeded picsum; icons → lucide-react; socials → inline SVG;
  the demo's multi-page routes collapse to single-page anchors. No assets
  copied.
- **Next.js deltas vs the React twin:**
  - `document.title` effect → `metadata` export in `src/app/layout.tsx`
    (title "Sapor — Restaurant Template" + description).
  - `App.tsx` composition → `src/app/page.tsx` (Navbar renders the
    `<header>` banner itself, then `<main>` with the six sections, then
    the footer).
  - `'use client'` on the interactive components only: Navbar, Reservation,
    Footer.
  - Vite `index.html` head (fonts/description) → layout `<head>` links.

Sapor lives in `apps/sapor` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the brand wordmark,
section links, a "Reserve a Table" button and a mobile menu, switching from
transparent to solid on scroll.

#### Scenario: Navbar content

- **GIVEN** the Sapor page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the wordmark "Sapor" with a utensils icon
  on the left
- **AND** SHALL show links for Home, Menu, About, Gallery and Contact
- **AND** SHALL show a red "Reserve a Table" button on the right

#### Scenario: Scroll state

- **GIVEN** the page is at the top
- **WHEN** the user scrolls down
- **THEN** the header SHALL transition from transparent to a solid
  background (`data-variant` transparent → solid) and SHALL clean up its
  scroll listener on unmount

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** a collapsible drawer (`#mobile-menu`) SHALL show the same nav
  links and the CTA
- **AND** the toggle SHALL expose the menu state via `aria-expanded`
- **AND** clicking a drawer link or the drawer CTA SHALL close the drawer

### Requirement: Hero section

The system SHALL render a full-viewport dark hero with a photo background, a
serif headline, a tagline, a sub-paragraph, two CTAs and a scroll arrow.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the uppercase red tagline "Welcome to Sapor"
- **AND** SHALL show the headline "Authentic Italian Cuisine" in white
  serif text over the dark photo background
- **AND** SHALL show the sub-paragraph about Italian traditions since 1985
- **AND** SHALL show a red "Reserve a Table" button (`#reservations`) and
  an outlined "View Our Menu" button (`#menu`)
- **AND** SHALL show a scroll-down arrow link (`#about`, aria-label
  "Scroll down") at the bottom

### Requirement: About section

The system SHALL render an "A Family Tradition of Excellence" section with
history paragraphs and three statistics.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "A Family Tradition of Excellence"
- **AND** SHALL show the history paragraphs (founded 1985, Rossi family;
  hand-rolled pasta / time-honored recipes)
- **AND** SHALL show three stats: "40+ Years of Excellence", "50K+ Happy
  Guests" and "4.9 Star Rating"

### Requirement: Menu section

The system SHALL render a "Chef's Selections" section with four dish cards,
each showing a name, description, price and one featured badge.

#### Scenario: Menu content

- **GIVEN** the page is rendered
- **WHEN** the menu section is displayed
- **THEN** it SHALL show the eyebrow "Our Menu" and the heading "Chef's
  Selections"
- **AND** SHALL show four dishes: Burrata ($18), Spaghetti alla Carbonara
  ($24), Branzino al Forno ($38) and Tiramisu ($12)
- **AND** each card SHALL show a description and the price in the red
  accent
- **AND** the Burrata card SHALL show a "Chef's Pick" badge and no other
  card SHALL

### Requirement: Testimonials section

The system SHALL render a "Reviews & Testimonials" section with two
testimonial cards.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Reviews & Testimonials"
- **AND** SHALL show two testimonials with 5-star ratings, quotes and
  authors (Sarah M. — Regular Guest, Michael R. — Anniversary Dinner)

### Requirement: Reservation section

The system SHALL render a dark "Make a Reservation" section with a
zod-validated reservation form.

#### Scenario: Reservation content

- **GIVEN** the page is rendered
- **WHEN** the reservation section is displayed
- **THEN** it SHALL show the heading "Make a Reservation" in white serif
  on the gray-900 background
- **AND** SHALL show a form with name, email, date, time, guests, phone and
  notes fields
- **AND** SHALL show a "Request Reservation" submit button

#### Scenario: Validation and confirmation

- **GIVEN** the reservation form is submitted empty
- **WHEN** the submit handler runs
- **THEN** SHALL show the six field errors (name, email, date, time,
  guests, phone) and no confirmation
- **GIVEN** a field shows an error
- **WHEN** the user types into that field
- **THEN** the error SHALL clear
- **GIVEN** the form is valid
- **WHEN** it is submitted
- **THEN** SHALL show a `role="status"` confirmation thanking the guest by
  name and reset the form

### Requirement: Gallery section

The system SHALL render an "A Glimpse of Sapor" image gallery grid.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the heading "A Glimpse of Sapor"
- **AND** SHALL show a responsive grid (2/3/4 columns) of eight alt-tagged
  image tiles

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, contact details,
Quick Links, opening Hours and a Newsletter signup.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand blurb, phone, email and address
- **AND** SHALL show a Quick Links column (Home, Menu, About, Gallery,
  Reservations)
- **AND** SHALL show an Hours column with the 7-day weekly schedule
  (weekday labels gray, times white)
- **AND** SHALL show a Newsletter form where an empty submit does nothing
  and a non-empty submit shows `role="status"` "Thanks for subscribing!"
- **AND** SHALL show a copyright bar with Privacy Policy and Terms of
  Service links

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner, a
main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Sapor app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the section ids inside main SHALL be `home, about, menu, null
  (testimonials), reservations, gallery` in that order
- **AND** the document metadata title SHALL be "Sapor — Restaurant
  Template"

#### Scenario: Heading structure and anchors

- **GIVEN** the page is rendered
- **WHEN** the headings are counted
- **THEN** there SHALL be 1 `h1`, 5 `h2` and 7 `h3` elements
- **AND** every `href` starting with `#` SHALL resolve to an element id on
  the page (empty dangling set)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (AGENTS.md rule 5). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/sapor/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/sapor/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npx tsc --noEmit` passes (repo-wide, exit 0)
- [ ] `npx eslint .` passes (repo-wide, 0 errors)
- [ ] `npx vitest run` passes with 100% lines/functions/branches/statements
      coverage for `apps/sapor/src/**`
- [ ] `npm run build` succeeds and `apps/sapor/out/index.html` exists
      (static export)
- [ ] `bash scripts/verify-app.sh sapor` passes end to end
- [ ] Navbar: wordmark + icon, 5 links, red "Reserve a Table" button,
      transparent→solid on scroll + listener cleanup, mobile drawer with
      aria-expanded closing on link/CTA
- [ ] Hero: min-h-90vh, photo bg + dark overlay, red uppercase tagline,
      serif "Authentic Italian Cuisine" headline, sub, 2 CTAs, scroll arrow
- [ ] About: "A Family Tradition of Excellence" + history + 3 stats
      (40+/50K+/4.9)
- [ ] Menu: "Chef's Selections" — 4 dish cards with prices + exactly one
      "Chef's Pick" badge (Burrata)
- [ ] Testimonials: "Reviews & Testimonials" — 2 figures with 5-star rows,
      quotes, authors
- [ ] Reservation: bg-gray-900, "Make a Reservation", full 7-field form +
      6 validation errors + error clearing + confirmation reset
- [ ] Gallery: responsive 2/3/4-col grid with 8 alt-tagged tiles
- [ ] Footer: bg-gray-900, blurb + contact + 3 socials, Quick Links,
      Hours (7 days), Newsletter subscribe behaviour, copyright bar
- [ ] NO dark mode (light theme only; only reservation/footer are dark
      sections) — no theme toggle anywhere
- [ ] Placeholder images via seeded picsum (`seed/sapor-<n>/<w>/<h>`,
      14 unique seeds: hero 1, dishes 2–5, avatars 6–7, gallery 10–17)
- [ ] Page: banner/main/contentinfo, section ids `home, about, menu, null,
      reservations, gallery`, headings 1/5/7, anchor sweep empty dangling
      set
- [ ] `metadata` title "Sapor — Restaurant Template" + description;
      Playfair Display + Inter via Google Fonts `<link>` in the layout
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
