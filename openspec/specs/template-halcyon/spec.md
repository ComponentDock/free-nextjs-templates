# Template: Halcyon (Spa & Wellness)

## Purpose

Halcyon is a single-page spa & wellness template in the
`free-nextjs-templates` monorepo. It is the Next.js recreation of the
free-react-templates app of the same name (itself an original recreation of
the ColorLib "Wellspa" free website template), built with the monorepo
stack: Next.js App Router + static export + React 19 + Tailwind CSS 4 +
TypeScript.

- **Source design:** ColorLib "Wellspa" — https://colorlib.com/wp/template/wellspa/
- **Primary reference implementation:** `/root/free-react-templates/apps/halcyon`
  (React/Vite twin — ported section-for-section)

The source appears FOUR times in `TEMPLATES.md` (Beauty line 238, Bootstrap
line 535, Business line 1306, Health Fitness line 1967). One implementation
covers all four rows; every row is flipped `[x]` at bookkeeping time.

## Design reference (replication findings)

- **Original:** ColorLib "Wellspa" — a light spa & wellness single-page
  template: dark slate navbar over a full-height photo hero ("Spa Which You
  Love"), a light About split with two overlapping photos and social
  circles, a four-card services grid on white, a light-peach discount CTA
  band, a photo-backed features band with four bordered icon cards, a
  testimonial carousel on `#f8f9fa`, a big serif quote split, and a
  photo-backed footer with wordmark, links, social circles and a copyright
  bar. Peach/coral `#ffa188` accent throughout; Muli (sans) + Playfair
  Display (serif) typography; pill buttons.
- **Primary reference (React twin):** `/root/free-react-templates/apps/halcyon`
  — section order, copy, tokens, picsum seeds and tests all taken from it.
- **Live preview (secondary):** https://preview.colorlib.com/theme/wellspa/
- **Screenshot:** `wellspa-free-template.jpg` in `TEMPLATES.md`.

### Tokens (from the twin's `src/index.css`)

| token          | value       | used for                                         |
| -------------- | ----------- | ------------------------------------------------ |
| brand          | `#ffa188`   | buttons, active nav link, underline bars, icons  |
| brand-dark     | `#ff8362`   | button hover                                     |
| slate          | `#364d59`   | navbar / hero / features / footer backgrounds    |
| ink            | `#212529`   | headings and body text                           |
| paper          | `#f8f9fa`   | light section backgrounds (about, testimonials)  |
| line           | `#ced4da`   | borders and dividers                             |
| mist           | `#6c757d`   | secondary body copy                              |
| primary-50…900 | peach scale | shared `ui` Button/ButtonLink `primary` variants |

Fonts: `Muli` (400/600/700 — body and nav) + `Playfair Display`
(400/700/900 — serif headings and wordmark), loaded via the twin's exact
Google Fonts `<link>` with `display=swap`.

### Section order (1:1, from the React twin `App.tsx`)

1. `header` — fixed, dark slate (`bg-slate/95 backdrop-blur`): serif
   "Halcyon**.**" wordmark (peach dot) → `#home`, 6 links Home / About /
   Services / Gallery / Blog / Contact (Home active in peach, `aria-current`),
   "Dark mode"/"Light mode" toggle flipping `.dark` on `<html>`, hamburger →
   full-screen mobile overlay closing on link or close button.
2. `#home` — full-height photo hero (seed `halcyon-hero`, `bg-black/30`
   wash): `h1` "Spa Which You Love" (serif, white), supporting copy
   ("Relax, restore, and renew…"), peach pill "Learn More" → `#about`.
3. `#about` — `bg-paper` split: serif `h2` "Halcyon Spa & Wellness", bold
   sub-paragraph, plain paragraph, 4 circular social icons; right column
   two overlapping photos (seeds `halcyon-about-1`, `halcyon-about-2`).
4. `#services` — white band: centered "Our Services" + peach underline bar,
   4 cards (seed `halcyon-service-1…4`): Body Shrub / Relax Massage /
   Facial Spa / Body Shrub — image + serif `h3` + blurb.
5. Discount — `bg-brand/10` band: peach serif "Get 20% discount", lead
   paragraph, peach pill "Contact us" → `#footer`.
6. Features — photo band (seed `halcyon-features`, `bg-black/60`): white
   "Spa Features" + peach bar, 4 bordered cards (Relaxing Massage / Candle /
   Bathrobe / Hot Stones) with peach lucide icons, hover → `bg-white/10`.
7. `#testimonials` — `bg-paper` band: "Testimonials" + peach bar, carousel
   (photo `halcyon-testimonial-1…3`, quote, name: Mike Fisher / Sarah
   Miles / Amelia Clarke) with round "Prev" / "Next" wrap-around buttons.
8. Big quote — white split: large serif quote with peach quote marks,
   attribution "— Jean Doe, Spa Customer"; right column the same two
   overlapping photos as About.
9. `footer` — photo band (seed `halcyon-footer`, `bg-black/70`): serif
   "Halcyon**.**" wordmark → `#home`, 4 footer links (Home / About /
   Services / Contact), dark-variant social circles, copyright bar
   "© 2026 All rights reserved | Made with ♥ by Free React Templates",
   then "More templates at Component Dock" → `https://www.componentdock.com/`.

### Recreation decisions

Same kind of spa page as the twin — `https://picsum.photos/seed/halcyon-<n>/<w>/<h>`
placeholder imagery (12 distinct seeds in source; 10 land in the static
export — `halcyon-testimonial-2` / `-3` render only after a carousel
click), lucide icons for the feature cards, Muli + Playfair Display via the
twin's exact Google Fonts `<link>`, peach `#ffa188` primary in `@theme`
(hover `#ff8362`), pill buttons, repo-standard Navbar (dark-mode toggle) +
Footer chrome; no assets copied. The copyright line is kept verbatim from
the twin (the repo keeps twin copy as-is — the `apps/allure` /
`apps/serenity` precedent).

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the serif site name
"Halcyon", the page navigation, and a dark-mode toggle.

#### Scenario: Navbar content

- **GIVEN** the Halcyon page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Halcyon" in a serif font
- **AND** the navbar SHALL show navigation links for Home, About, Services,
  Gallery, Blog and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Navbar active link

- **GIVEN** the page is rendered
- **WHEN** the user inspects the navigation
- **THEN** the current page link (Home) SHALL be highlighted in the brand
  peach color and carry `aria-current="page"`

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode ("Dark mode" ⇄
  "Light mode")

### Requirement: Mobile menu

The system SHALL show a hamburger menu on small screens that opens a
full-screen overlay with the same navigation links.

#### Scenario: Open mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user clicks the hamburger icon
- **THEN** a menu overlay SHALL open listing Home, About, Services,
  Gallery, Blog and Contact

#### Scenario: Close mobile menu

- **GIVEN** the mobile menu overlay is open
- **WHEN** the user clicks a navigation link or the close button
- **THEN** the overlay SHALL close

### Requirement: Hero section

The system SHALL render a full-height hero with a background image, a dark
overlay, a headline, supporting copy and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a level-1 heading "Spa Which You Love" in a serif
  font
- **AND** it SHALL show a paragraph of supporting copy
- **AND** it SHALL show a "Learn More" pill button in the brand peach color
- **AND** it SHALL show the background photo with a dark overlay

### Requirement: About section

The system SHALL render an about section with a serif heading, paragraphs,
social icons and two overlapping photos.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the serif heading "Halcyon Spa & Wellness"
- **AND** it SHALL show a bold sub-paragraph and a plain paragraph
- **AND** it SHALL show circular social icons (twitter, instagram,
  facebook, linkedin)
- **AND** it SHALL show two overlapping photos on the right

### Requirement: Services section

The system SHALL render a services section with a heading and four service
cards, each with an image, a title and a description.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services" with a peach underline
  bar
- **AND** it SHALL list service cards for Body Shrub, Relax Massage,
  Facial Spa and Body Shrub
- **AND** each card SHALL show an image, a serif title and a description

### Requirement: Discount call-to-action

The system SHALL render a discount section on a light peach background with
a heading, copy and a contact button.

#### Scenario: Discount content

- **GIVEN** the page is rendered
- **WHEN** the discount section is displayed
- **THEN** it SHALL show the heading "Get 20% discount" in the brand peach
  color
- **AND** it SHALL show a lead paragraph
- **AND** it SHALL show a "Contact us" pill button linking to `#footer`

### Requirement: Features section

The system SHALL render a features section over a background image with four
bordered cards, each with an icon, a title and a description.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show the heading "Spa Features" in white
- **AND** it SHALL list feature cards for Relaxing Massage, Candle,
  Bathrobe and Hot Stones
- **AND** each card SHALL show a peach icon, a white title and a muted
  description

#### Scenario: Feature card hover state

- **GIVEN** a feature card is displayed
- **WHEN** the user hovers over it
- **THEN** the card SHALL lighten its background

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading, a carousel of
testimonial cards (photo, name, quote) and prev/next controls.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Testimonials"
- **AND** it SHALL show at least one testimonial card with a circular
  author photo, a name and a quote
- **AND** it SHALL show "Prev" and "Next" buttons

#### Scenario: Testimonial carousel navigation

- **GIVEN** the testimonials section shows a testimonial
- **WHEN** the user presses Next or Prev
- **THEN** the carousel SHALL cycle through the three testimonials with
  wrap-around in both directions

### Requirement: Big quote section

The system SHALL render a section with a large serif quote, attribution and
two overlapping photos.

#### Scenario: Big quote content

- **GIVEN** the page is rendered
- **WHEN** the big quote section is displayed
- **THEN** it SHALL show a large serif quote with the opening and closing
  quote marks in the brand peach color
- **AND** it SHALL show the attribution "— Jean Doe, Spa Customer"
- **AND** it SHALL show two overlapping photos on the right

### Requirement: Footer

The system SHALL render a footer with a wordmark, navigation links, social
icons and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the serif wordmark "Halcyon"
- **AND** it SHALL show footer links for Home, About, Services and Contact
- **AND** it SHALL show circular social icons (twitter, instagram,
  facebook, linkedin) in the dark variant
- **AND** it SHALL show the copyright line "© 2026 All rights reserved" in
  the bottom bar

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and expose the document title through the App Router `metadata` export.

#### Scenario: Full page render

- **GIVEN** the Halcyon app is rendered
- **WHEN** the landmarks are inspected
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the hero SHALL contain the only level-1 heading "Spa Which You
  Love"
- **AND** the title SHALL be "Halcyon — Spa & Wellness Template" via
  `metadata`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer. The credit is chrome, not source content: it SHALL NOT change
the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer attribution line is inspected
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/halcyon/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/halcyon/` (source, configs and static
  export) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it (case-insensitive)
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

1. `index.html` / `main.tsx` / `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx` (App Router, static export).
2. The twin's `<title>` + `<meta name="description">` → the `metadata`
   export ("Halcyon — Spa & Wellness Template"; description copy kept
   verbatim from the twin's `index.html`).
3. Muli + Playfair Display via `<link>` tags in the layout `<head>` (the
   twin's exact Google Fonts URL, `display=swap`).
4. All navigation is same-page anchors → plain `<a href="#...">` (no
   `next/navigation` / `next/link` needed).
5. `App.tsx` holds no shared state (its only effect was the document
   title), so `page.tsx` stays a plain server component; `'use client'` on
   exactly 2 files (Navbar — dark + menu state, Testimonials — carousel
   index), 8 plain server modules (Hero, About, Services, Discount,
   Features, BigQuote, Footer, SocialLinks).
6. The twin's `document.title` effect in `App` is dropped — the title
   lives in `metadata` (static export has no runtime effect).
7. The twin's Navbar dark toggle (`useState` + `useEffect` toggling
   `.dark` on `document.documentElement`, no storage) ports unchanged — no
   `localStorage`, no prerender guard needed; `src/test/setup.ts` =
   jest-dom only.
8. `index.css` → `globals.css` with the Tailwind v4 `@source` lines (app
   root + `packages/ui/src`) and the twin's `@custom-variant dark`.
9. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   Navbar and SocialLinks, `ButtonLink` in Hero and Discount).
10. `App.test.tsx` → `page.test.tsx` (composition + attribution) +
    `layout.test.tsx` (title asserted via `metadata`); component tests
    ported 1:1.

## Verification checklist

- [ ] React twin ported section-for-section (sections, copy, tokens, seeds)
- [ ] Tests written before implementation (one `describe` per component)
- [ ] 100% lines/functions/branches/statements for `apps/halcyon`
- [ ] `bash scripts/verify-app.sh halcyon` green
- [ ] Footer links Component Dock, no source-site strings in the app
- [ ] `npx openspec validate --specs` passes
