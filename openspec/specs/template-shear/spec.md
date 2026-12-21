# Template: Shear (Barber Shop Landing)

## Purpose

Shear is a single-page barber-shop landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the free
"Barberz" design (see TEMPLATES.md, Barber category), built under the
monorepo stack: Next.js App Router + static export + React 19 + Tailwind
CSS 4 + TypeScript. The recreation carries the NEW name "Shear" (never the
source name).

The original is a clean, light barber landing page with red accents: a
full-screen photo hero ("More Than Just A Haircut"), a welcome split with a
"3 years in excellent service" badge, a services & pricing row, a "More
Hair Styles" photo grid, a photo "More Services" band, testimonials, a blog
row, a "Quality Haircut" CTA band, and a light footer with newsletter. Shear
recreates that structure section-for-section with matching layout, colors,
typography, and content types (no assets copied).

> NAMING NOTE: the source design's name is FORBIDDEN as the app name.
> **Shear** (barber shears — the barber theme) is the new, original name —
> single lowercase word, no collision with `apps/`, `openspec/specs/` or
> TEMPLATES.md. Source slug + preview URL are recorded below.

## Design reference (replication findings)

- **Original:** "Barberz" — barber shop website template
  (source: https://colorlib.com/wp/template/barberz/). TEMPLATES.md lists it
  under **Barber (17)** (line 196) and **Business (387)** (line 965) — both
  rows map to this app. The recreation brands itself **Shear**.
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/barberz/`
  (HTTP 200) + stylesheet `css/style.css`. The rendered DOM is the
  reference below; the TEMPLATES.md screenshot
  (`barberz-free-template.jpg`) confirms the visual design (light, red
  accents, photo hero).
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#dc3545** (red — primary buttons, accents, links).
  - Text: dark gray (`#343a40`) on white / light (`#f8f9fa`) sections.
  - Font: **"DM Sans"** (Google Fonts) — body and headings.
  - Buttons: solid red; pill-shaped CTAs; circular Prev/Next buttons.
- **Recreation decisions (from the React twin, section-for-section):**
  repo-standard Navbar (Shear. wordmark + red dot, 6 anchors, dark toggle,
  hamburger → mobile menu) + Footer chrome; hero uses a seeded picsum photo
  with the headline; welcome split with a years-of-service badge; three
  pricing cards with 5 price rows each; hair-style cards with seeded photos
  and "$50.00 only" tags; six lucide icon service cards over a photo band;
  testimonials with initials avatars; blog cards with seeded photos; CTA
  photo band; newsletter input in the footer. All images picsum-seeded,
  icons lucide-react / inline-SVG brand icons (no assets copied).

Shear lives in `apps/shear` and uses shared components from `packages/ui`
(ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar, absolutely positioned over the
hero, with the site name "Shear" (red dot accent), six anchor links, a
dark-mode toggle button, and a hamburger that opens a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Shear page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Shear" linking to `#home`
- **AND** the primary navigation SHALL contain the links Home, Services, Barber Shop, About, Blog and Contact, each an in-page anchor

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode (☾ light / ☀ dark)

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered at any width
- **WHEN** the user presses the hamburger button
- **THEN** a mobile navigation SHALL open listing all six links
- **AND** pressing a link in it SHALL close the menu

### Requirement: Hero

The system SHALL render a full-screen photo hero with a level-1 headline, a
blurb, and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the level-1 headline "More Than Just A Haircut"
- **AND** it SHALL show a "Learn More" button linking to `#welcome`

#### Scenario: Hero photo

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a background photo (picsum seed `shear-hero`) with a black/50 overlay

### Requirement: Welcome split

The system SHALL render a welcome section with an image, a years-of-service
badge, a heading, and a call-to-action button.

#### Scenario: Welcome content

- **GIVEN** the page is rendered
- **WHEN** the welcome section is displayed
- **THEN** it SHALL show the heading "Welcome To Shear!"
- **AND** it SHALL show a badge with the number "3" and the text "years in excellent service"
- **AND** its "Learn More" button SHALL link to `#services`

### Requirement: Services & Pricing

The system SHALL render a "Services & Pricing" section with three pricing
cards, each with five priced rows.

#### Scenario: Pricing cards

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Services & Pricing"
- **AND** it SHALL render the cards Haircut, Hair Styling and Hair Scalp Care
- **AND** each card SHALL list five items with prices ($29.00 … $54.00), e.g. "Men's Cut" at $29.00

### Requirement: Hair styles

The system SHALL render a "More Hair Styles" section with three photo cards
with price tags.

#### Scenario: Style cards

- **GIVEN** the page is rendered
- **WHEN** the hair styles section is displayed
- **THEN** it SHALL show the heading "More Hair Styles"
- **AND** it SHALL render the cards Beard Shaving, Crew Cut and Beard Trim (seeds `shear-style-1…3`)
- **AND** each card SHALL carry the "$50.00 only" tag

### Requirement: More Services band

The system SHALL render a photo-background "More Services" band with six
icon cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services band is displayed
- **THEN** it SHALL show the heading "More Services" over a photo (seed `shear-services`) with a black/70 overlay
- **AND** it SHALL render six cards: Hair Cut, Facial & Body Care, Massages, Shaving, Shampoo, Hair Styling — each with a lucide icon in a red-tinted circle

### Requirement: Testimonials

The system SHALL render an "Our Top Client Says" section with three quotes.

#### Scenario: Quote cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Our Top Client Says"
- **AND** it SHALL render three quotes authored by Mike Fisher, Jean Stanley and Katie Rose
- **AND** each card SHALL show the author's initials (MF, JS, KR) in a red circle

### Requirement: Blog

The system SHALL render an "Our Blog" section with three post cards.

#### Scenario: Post cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Our Blog"
- **AND** it SHALL render three posts with seeded photos (`shear-blog-1…3`), the meta "July 17, 2019 · Admin", and the titles "7 Best Haircuts for Summer", "4 Grooming Habits Every Man Should Own", "Why You Should Visit the Barbershop Today"

### Requirement: CTA band

The system SHALL render a photo-background "Quality Haircut" CTA band with a
contact button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL show the heading "Quality Haircut" over a photo (seed `shear-cta`) with a black/60 overlay
- **AND** its "Contact Us Now" button SHALL link to `#contact`

### Requirement: Footer

The system SHALL render a light footer with an about column, contact rows,
quick links, a newsletter form, social links, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the headings About Us, Quick Links, Newsletter and Connect
- **AND** the quick links SHALL mirror the six navbar anchors
- **AND** it SHALL show the contact rows (address, phone `+1 242 4942 290`, email)

#### Scenario: Newsletter form

- **GIVEN** the footer is displayed
- **WHEN** the user types an email and presses "Send"
- **THEN** the form SHALL submit without reloading the page and keep the typed value

#### Scenario: Socials and copyright

- **GIVEN** the footer is displayed
- **WHEN** it renders
- **THEN** it SHALL show the social links GitHub, X and LinkedIn as inline-SVG brand icons
- **AND** it SHALL show the copyright bar "Copyright © {year} All rights reserved | Shear"

### Requirement: Page composition

The system SHALL compose all sections in a single page with the navbar in
the banner landmark, all sections in the main landmark, and the footer in
the contentinfo landmark, in the reference section order.

#### Scenario: Landmarks

- **GIVEN** the Shear app is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be the banner, the sections SHALL be inside main, and the footer SHALL be the contentinfo landmark

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the section headings are listed in document order
- **THEN** they SHALL follow the reference order: More Than Just A Haircut → Welcome To Shear! → Services & Pricing → More Hair Styles → More Services → Our Top Client Says → Our Blog → Quality Haircut

### Requirement: Document title

The system SHALL set the document title from the Next.js `metadata` export
(static export has no runtime `document.title` effect).

#### Scenario: Title via metadata

- **GIVEN** the app is built
- **WHEN** the exported page is inspected
- **THEN** the title SHALL be "Shear — Barber Shop Template"
- **AND** `src/app/layout.tsx` SHALL export `metadata.title` and a `metadata.description` naming Shear

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/shear/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/shear/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Shear" → `#home`, six anchors (Home, Services, Barber Shop, About, Blog, Contact), dark toggle, mobile menu opening/closing
- [x] Dark mode toggle — `.dark` toggled on `<html>`, toggle reflects ☾/☀ state
- [x] Hero — h1 "More Than Just A Haircut" + blurb + "Learn More" → `#welcome`, photo seed `shear-hero` + black/50 overlay
- [x] Welcome split — "Welcome To Shear!" + "3 years in excellent service" badge + "Learn More" → `#services`, photo seed `shear-welcome`
- [x] Services & Pricing — heading + Haircut / Hair Styling / Hair Scalp Care cards, five priced rows each
- [x] Hair styles — "More Hair Styles" + Beard Shaving / Crew Cut / Beard Trim cards with "$50.00 only" tags, seeds `shear-style-1…3`
- [x] More Services band — photo seed `shear-services` + black/70 + six icon cards (Hair Cut, Facial & Body Care, Massages, Shaving, Shampoo, Hair Styling)
- [x] Testimonials — "Our Top Client Says" + Mike Fisher / Jean Stanley / Katie Rose quotes with MF / JS / KR initials
- [x] Blog — "Our Blog" + three cards (seeds `shear-blog-1…3`, meta "July 17, 2019 · Admin", the three titles)
- [x] CTA band — "Quality Haircut" over seed `shear-cta` + "Contact Us Now" → `#contact`
- [x] Footer — About Us + contact rows, Quick Links mirroring the navbar, Newsletter form (Send submits without reload), Connect socials (GitHub / X / LinkedIn inline-SVG), copyright bar "… | Shear"
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] Page composition — banner / main / contentinfo landmarks and reference section order
- [x] Document title — `metadata.title` "Shear — Barber Shop Template" + description naming Shear
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR

## Next.js port deltas (vs the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect → `metadata.title`
   in the layout, and the `index.html` meta description →
   `metadata.description`.
2. DM Sans loads via `<link>` tags in the layout `<head>` (same Google Fonts
   URL as the twin) with `display=swap`.
3. All navigation is same-page anchors (`#home`, `#welcome`, `#services`,
   `#styles`, `#about`, `#blog`, `#contact`), so no `next/navigation` /
   `next/link` — plain `<a>` like the twin.
4. `'use client'` on exactly 2 components (Navbar — dark-toggle + mobile
   menu state; Footer — the newsletter `onSubmit` handler); the other 9
   components (Hero, Welcome, Pricing, HairStyles, Services, Testimonials,
   Blog, Cta, BrandIcon) and the page stay server components.
5. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source` lines
   (`../..` + `../../../../packages/ui/src`) so shared ui classes are kept;
   the `@custom-variant dark` and `@theme` tokens carry over unchanged
   (brand `#dc3545` / `#b02a37`, paper `#f8f9fa`, ink `#343a40`,
   mist `#6c757d`, `primary-50…900`, DM Sans for both `--font-sans` and
   `--font-display`).
6. The shared ui package is imported as `@free-nextjs-templates/ui`
   (twin: `@free-react-templates/ui`); no zod — the twin's newsletter form
   only prevents the default submit.
7. Title/description assertions live in `layout.test.tsx` against the
   `metadata` export, and the page-composition test lives in
   `page.test.tsx` (the twin asserted `document.title` inside
   `App.test.tsx`).
8. `src/test/setup.ts` = jest-dom only (the twin's setup is identical).
