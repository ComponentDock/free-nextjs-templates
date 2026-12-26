# Template: Feast (Food Catering Service)

## Purpose

Feast is a single-page catering-service landing page in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
"Flatter" entry in TEMPLATES.md (Business category row 1085 + Food Drinks
category row 1864 — two rows, one design, one app) and of the `Foodblog`
row 265, which the React checklist also marks against the same `feast`
app (see "Design reference" below), built under a different name with the
monorepo stack: Next.js App Router + static export, React 19, Tailwind
CSS 4 + TypeScript.

The reference is a food catering service landing page (demo brand in the
preview: "Flatter"): a sticky white navbar (Feast wordmark, About ·
Services · Menu · Gallery links, a "Blog" dropdown with Blog + Single
Post, a "Pages" dropdown with Elements, a Contact link and a navy
"Custom Order" outline CTA, collapsing to a hamburger menu below `lg`);
a full-bleed hero with a dark navy background photo, the white headline
"Food Catering Service.", a description paragraph and a white zigzag
bottom edge; a six-card services grid with circular pastel icon badges;
a navy video banner ("Watch Video") with a white play button between two
zigzag borders; a six-card popular-orders grid (food photo, price badge,
meal name, ingredient list, full-width "Order Now!" button); a navy
testimonials section with three avatar cards; a grayscale brand-logo
grid; and a navy footer with four link columns, a newsletter subscribe
form, four labelled social icons and a copyright bar crediting Component
Dock. The design uses warm red-orange tones on white with a deep navy
dark background and a zigzag/wave aesthetic on section borders.

Brand colors: primary scale `#fef3f0 → #722414` with `#e8511b`
(`--color-primary-500`, buttons, price badges, hover states) and
`#d13e12` (`--color-primary-600`); deep navy `#020c26`
(`--color-navy`, hero/video/testimonial/footer backgrounds) and
`#0a1a3a` (`--color-navy-light`, testimonial cards); page background
white; body text Tailwind gray-900/gray-500/gray-400 as painted by the
React twin. Font: Josefin Sans (`--font-sans`) — one Google Fonts
`<link>`.

## Design reference (replication findings)

- **Original:** ColorLib "Flatter" — food catering service template
  (source: https://colorlib.com/wp/template/flatter/). Listed in
  TEMPLATES.md under **Business (387)** (row 1085) and **Food Drinks
  (28)** (row 1864) — one design listed twice (`ROW-MULTI`), one app
  standing for both rows. The **Blog (60)** row 265 (`Foodblog`) was
  likewise implemented by the React twin as `apps/feast` and is marked
  against it there, so all three rows belong to this one app here too;
  the React twin rebuilt `apps/feast` in place from the Foodblog design
  to this one, and this repo ports the current source.
- **Live preview:** `https://preview.colorlib.com/theme/flatter/` — the
  TEMPLATES.md screenshot and preview agree (white catering landing
  page, red-orange accents, navy hero, zigzag section edges). The React
  twin (`/root/free-react-templates/apps/feast`) is the PRIMARY source
  for this port; the preview DOM is authoritative for section order.
- **Section order (1:1 as implemented by the React twin):**
  1. `header` banner — `Navbar` (sticky, white, `shadow-sm`): the
     `Feast` wordmark link (`aria-label` "Feast home"); desktop `nav`
     "Main navigation" with About · Services · Menu · Gallery uppercase
     links, a "Blog" button (`aria-expanded`) whose dropdown lists Blog
     and Single Post, a "Pages" button (`aria-expanded`) whose dropdown
     lists Elements, and Contact; the navy outline `Button` "Custom
     Order" on the right; below `lg` a hamburger toggle (`aria-label`
     "Open menu"/"Close menu", `aria-expanded`, Menu/X swap) opening a
     `nav` "Mobile navigation" with the same links (each closes the
     menu) plus a full-width "Custom Order" button.
  2. `Hero` (`section` `id="home"`): `feast-hero-1` background photo at
     50% opacity over `bg-navy`, white h1 "Food Catering Service."
     (line break preserved), the description paragraph, and the white
     zigzag SVG along the bottom edge.
  3. `Services` (`section` `id="services"`): "Our Services" heading +
     intro paragraph, then a 3-column grid (`sm:grid-cols-2
lg:grid-cols-3`) of six centered cards — circular `bg-primary-100`
     badge with a `text-primary-500` lucide icon (Gift, Cake,
     PartyPopper, Calendar, Briefcase, Truck), title and lorem
     description: Birthday Catering, Wedding Service, Party Catering,
     Event Catering, Corporate Service, Catering On Demand.
  4. `VideoBanner` (`section`, `bg-navy`): rotated zigzag SVG on top,
     the white "Watch Video" h2 + "You will love our execution"
     subtitle, a 80px circular outlined play button (`aria-label` "Play
     video", lucide `Play`), zigzag SVG on the bottom.
  5. `PopularOrders` (`section` `id="menu"`): "Popular Orders" heading
     - intro, then a 3-column grid of six cards — `feast-meal-*` photo
       with a `bg-primary-500` price badge (Western Set Meal 01–03 ·
       Eastern Set Meal 01–03, $10.00–$15.00), meal name, five-item
       ingredient list, full-width `bg-primary-500` "Order Now!" `Button`.
  6. `Testimonials` (`section`, `bg-navy`): "Feedback from Customers"
     heading + intro, three `bg-navy-light` cards each with a
     `feast-avatar-*` round photo, name (Adame Nesane · Adam Nahan ·
     Sarah Mitchell), role and quote.
  7. `Brands` (`section` `id="gallery"`): "Brands love to take Our
     Services" heading + intro, then eight `feast-brand-*` grayscale
     placeholder logos (`Brand 1`…`Brand 8`) in a 3/4/6-column grid.
  8. `Footer` (`footer`, `bg-navy`): five columns — Top Products ·
     Quick Links · Features · Resources (four links each) and
     `Newsletter` (intro copy, labelled email input placeholder "Your
     email address", `Send` icon submit `Button` `aria-label`
     "Subscribe"; on non-empty submit a `role="status"` "Thanks for
     subscribing!" replaces the form) — then the `border-t` bottom bar
     with "© {year} Feast. All rights reserved. More templates at
     Component Dock" → `https://www.componentdock.com/` and four
     labelled inline-SVG socials (Facebook · Twitter · Dribbble ·
     Behance).
- **Design tokens (extracted from the reference stylesheet, ported by
  the React twin):**
  - `--color-primary-50…900` warm red-orange scale (`500: #e8511b`,
    `600: #d13e12`)
  - `--color-navy: #020c26` · `--color-navy-light: #0a1a3a`
  - `--font-sans: 'Josefin Sans', ui-sans-serif, system-ui, sans-serif`
- **Fonts:** Josefin Sans 300/400/600/700 via the twin's exact Google
  Fonts `css2` URL, loaded from the root layout `<head>`; original font
  files are NOT copied.
- **Placeholder imagery:** seeded `picsum.photos` only (`feast-*`
  seeds: 3 hero slides defined (slide 1 rendered), meals 6, avatars 3,
  brands 8); the footer brand icons are inline SVGs, not copied images.

## Requirements

### Feature: Navbar

The template SHALL render the sticky navbar with the wordmark, the
navigation links, the two dropdowns, the CTA and the mobile menu.

#### Scenario: Desktop navigation renders all links

- **GIVEN** the page is loaded
- **WHEN** the header renders
- **THEN** it SHALL show the `Feast` logo link (`aria-label` "Feast
  home"), the About, Services, Menu, Gallery and Contact links, and a
  "Custom Order" button

#### Scenario: Blog dropdown opens on click

- **GIVEN** the desktop nav renders
- **WHEN** the user clicks the "Blog" button
- **THEN** `aria-expanded` SHALL become true and a dropdown listing
  Blog and Single Post SHALL appear

#### Scenario: Pages dropdown opens on click

- **GIVEN** the desktop nav renders
- **WHEN** the user clicks the "Pages" button
- **THEN** a dropdown listing Elements SHALL appear and the Blog
  dropdown SHALL be closed

#### Scenario: Mobile menu toggle

- **GIVEN** the header renders below `lg`
- **WHEN** the user clicks the toggle button
- **THEN** a `nav` labelled "Mobile navigation" SHALL appear with all
  nav links and a full-width "Custom Order" button, the toggle SHALL
  swap to "Close menu" with `aria-expanded` true, and choosing any link
  SHALL close the menu

### Feature: Hero section

The template SHALL render the full-width hero with heading,
description, background photo and zigzag bottom edge.

#### Scenario: Hero renders heading and description

- **GIVEN** the page loads
- **THEN** the hero SHALL display the "Food Catering Service." h1
  (line break preserved), the description about catering services, the
  `feast-hero-1` background image at 50% opacity over `bg-navy`, and
  the white zigzag SVG along the bottom edge

### Feature: Services section

The template SHALL render the services section with a heading and 6
service cards in a grid layout.

#### Scenario: All services are displayed

- **GIVEN** the page loads
- **THEN** 6 service cards SHALL render — Birthday Catering, Wedding
  Service, Party Catering, Event Catering, Corporate Service, Catering
  On Demand — each with a circular `bg-primary-100` badge, a
  `text-primary-500` lucide icon, a title and a description

### Feature: Video banner

The template SHALL render the dark video banner section with a heading
and play button between zigzag borders.

#### Scenario: Video banner renders

- **GIVEN** the page loads
- **THEN** the "Watch Video" heading, the "You will love our
  execution" subtitle and a play button (`aria-label` "Play video")
  SHALL render between the top and bottom zigzag SVG borders

### Feature: Popular Orders section

The template SHALL render the popular orders section with 6 meal cards,
each showing a food image, price, name, ingredients, and "Order Now!"
button.

#### Scenario: All meals are displayed

- **GIVEN** the page loads
- **THEN** 6 meal cards SHALL render (Western Set Meal 01–03, Eastern
  Set Meal 01–03) with their `feast-meal-*` images, price badges,
  ingredient lists and 6 "Order Now!" buttons

### Feature: Testimonials section

The template SHALL render the testimonials section with customer cards
showing avatar, name, role, and quote.

#### Scenario: Testimonials render

- **GIVEN** the page loads
- **THEN** 3 testimonial cards SHALL render on `bg-navy` with the
  `feast-avatar-*` photos, the names Adame Nesane, Adam Nahan and Sarah
  Mitchell, their roles and their quotes

### Feature: Brands section

The template SHALL render the brands section with 8 placeholder brand
logos.

#### Scenario: Brand logos render

- **GIVEN** the page loads
- **THEN** 8 `feast-brand-*` grayscale placeholder logo images (`Brand
1`…`Brand 8`) SHALL render in the responsive grid

### Feature: Footer with newsletter

The template SHALL render the footer with link columns, newsletter
form, social icons, and a link to https://www.componentdock.com/.

#### Scenario: Newsletter form works

- **GIVEN** the footer renders
- **WHEN** the user enters an email and submits the newsletter form
- **THEN** a `role="status"` "Thanks for subscribing!" message SHALL
  replace the form
- **AND** submitting an empty input SHALL NOT subscribe

#### Scenario: Component Dock link is present

- **GIVEN** the page loads
- **THEN** the footer SHALL contain a link to
  `https://www.componentdock.com/` with text "Component Dock"

### Feature: Page composition

The template SHALL compose all sections in one page with the standard
landmarks, a coherent heading order and the document title via
`metadata`.

#### Scenario: Full page render

- **GIVEN** the app is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL sit in the banner landmark, the sections in
  main and the footer in contentinfo
- **AND** `metadata.title` SHALL be "Feast — Catering Service Template"
  and `metadata.description` SHALL describe the template and name
  Next.js

#### Scenario: Static export validity

- **GIVEN** `next.config.mjs` and the app source
- **WHEN** the build runs
- **THEN** `output: 'export'` SHALL produce `out/index.html`
- **AND** the export SHALL contain the title, the Josefin Sans
  stylesheet, `componentdock.com` and the initial `feast-*` picsum
  seeds in the initial HTML
- **AND** no server-only API or dynamic route SHALL be used

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/feast/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/feast/` is inspected
- **THEN** none SHALL contain the source site's name, domain, source
  template name or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] The page composes Navbar → main (Hero, Services, VideoBanner,
      PopularOrders, Testimonials, Brands) → Footer in that DOM order,
      in banner/main/contentinfo landmarks.
- [x] Navbar renders the `Feast` wordmark, the five desktop links, the
      Blog dropdown (Blog + Single Post), the Pages dropdown (Elements),
      the "Custom Order" CTA and the mobile menu with `aria-expanded` +
      close-on-link.
- [x] Hero renders the `feast-hero-1` background at 50% opacity over
      `bg-navy`, the "Food Catering Service." h1 with line break, the
      description and the white zigzag bottom edge.
- [x] Services renders the 6 cards (Birthday Catering, Wedding
      Service, Party Catering, Event Catering, Corporate Service,
      Catering On Demand) with circular badges and lucide icons.
- [x] VideoBanner renders "Watch Video", the subtitle, the play button
      and both zigzag borders.
- [x] PopularOrders renders the 6 meal cards with price badges,
      ingredient lists and 6 "Order Now!" buttons.
- [x] Testimonials renders the 3 `bg-navy-light` avatar cards with
      names, roles and quotes.
- [x] Brands renders the 8 `feast-brand-*` grayscale placeholders.
- [x] Footer renders the four link columns, the newsletter form with
      status-on-submit, the four labelled social icons, the copyright
      bar and the Component Dock credit.
- [x] Design tokens live in `@theme` (primary-50…900 scale with
      `#e8511b`/`#d13e12`, navy `#020c26`, navy-light `#0a1a3a`,
      `--font-sans` Josefin Sans) and Josefin Sans loads via Google
      Fonts `<link>` in the root layout.
- [x] All images are seeded picsum placeholders (`feast-*`); footer
      socials are inline SVGs; no assets copied from the original.
- [x] Static export configured: `next.config.mjs` has
      `output: 'export'`, `postcss.config.mjs` uses
      `@tailwindcss/postcss`, `globals.css` has explicit `@source`
      lines for the app root and `packages/ui/src`.
- [x] 100% Vitest coverage on `apps/feast`
      (lines/functions/branches/statements).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in
      this spec, TEMPLATES.md and the commit text
- [x] `npx openspec validate --specs` passes and
      `scripts/verify-app.sh feast` is green (typecheck + lint + 100 %
      coverage + static-export build)

## Port deltas (Next.js vs. the React twin)

- `document.title = 'Feast — Catering Service Template'` effect in
  `App.tsx` → the root layout's `metadata` export, which the static
  export writes into `out/index.html`; the twin's `index.html` meta
  description moves to `metadata.description` verbatim, with "React" →
  "Next.js" appended so the description names the stack.
- `index.html` Google Fonts `<link>` (Josefin Sans 300/400/600/700) →
  the same `<link>` in `src/app/layout.tsx`'s `<head>` (`next/font` not
  used — its loader does not run under vitest).
- `src/main.tsx` entry + `App` wrapper (title effect only) →
  `src/app/page.tsx`, a server component holding the twin's wrapper
  div (`min-h-screen bg-white font-sans text-gray-900`).
- Hash anchors (`#`) stay plain anchors (no router involved), so no
  `next/link` conversion is needed; there is no react-router usage to
  convert.
- `'use client'` on exactly 2 files with state (`Navbar` — dropdown and
  mobile-menu state, `Footer` — newsletter form state); `layout.tsx`,
  `page.tsx`, `Hero`, `Services`, `VideoBanner`, `PopularOrders`,
  `Testimonials` and `Brands` stay server components.
- Vite `src/index.css` → `src/app/globals.css` with the Tailwind v4
  `@source` lines (app root + `packages/ui/src`), the `@theme` tokens
  ported unchanged.
- `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button`
  in `Navbar` and `PopularOrders` and `Footer`).
- `App.test.tsx` → `page.test.tsx` (landmark composition + section
  assertions + Component Dock credit; the document-title assertion
  moves to `layout.test.tsx` against `metadata`) + `layout.test.tsx`
  (title, description, fonts `<link>`, children in body, `lang`); the
  eight component tests ported 1:1. `src/test/setup.ts` = the twin's
  (jest-dom + Storage polyfill).
