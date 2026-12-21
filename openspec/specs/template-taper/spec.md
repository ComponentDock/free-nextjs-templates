# Template: Taper (Barber Shop Landing)

## Purpose

Taper is a single-page barber-shop landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the free
"Brber" design (see TEMPLATES.md, Barber category), built under the
monorepo stack: Next.js App Router + static export + React 19 + Tailwind
CSS 4 + TypeScript. The recreation carries the NEW name "Taper" (never
the source name).

The original is a light, tan/gold-accented barber landing page: a sticky
white navbar, a full-screen photo hero ("Our Hair Style make your look
elegance"), an about split with a "52 Years" badge tile, a three-card
services row, a four-card barbers team row, a two-column dotted pricing
list, a four-tile image gallery, a photo testimonial band, a two-post
blog row, and a photo footer with Information / Explore / Newsletter
columns. Taper recreates that structure section-for-section with
matching layout, colors, typography, and content types (no assets
copied).

> NAMING NOTE: the source design's name is FORBIDDEN as the app name.
> **Taper** (the barber cut — the barber theme) is the new, original
> name — single lowercase word, no collision with `apps/`,
> `openspec/specs/` or TEMPLATES.md. Source slug + preview URL are
> recorded below.

## Design reference (replication findings)

- **Original:** "Brber" — barber shop website template
  (source: https://colorlib.com/wp/template/brber/). TEMPLATES.md lists
  it under **Barber** (line 199). The recreation brands itself
  **Taper**.
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/brber/`
  (HTTP 200) + stylesheet `css/style.css`. The rendered DOM is the
  reference below; the TEMPLATES.md screenshot (`brber-free-template.jpg`)
  confirms the visual design (light, tan/gold accents, photo hero).
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#d19f68** (tan/gold — primary buttons, accents,
    links) with **#af804d** hover and **#e0bb8f** light accent.
  - Text: dark ink (`#1d2434`) on white / light (`#f9f9ff`) sections,
    muted body text `#999999`.
  - Fonts: **"Oswald"** (condensed display) for headings/buttons +
    **"Poppins"** (sans-serif) for body (Google Fonts).
  - Buttons: square-cornered (`rounded-none`) solid tan CTAs with wide
    letter-spacing, outlined navbar CTA.
- **Recreation decisions (from the React twin, section-for-section):**
  repo-standard Navbar (Taper. wordmark + tan dot, 7 anchors, Appointment
  CTA → `#contact`, dark toggle, hamburger → mobile menu) + Footer
  chrome; full-screen photo hero with a solid tan CTA; about split with
  an offset "52 Years" brand tile; three icon service cards; four barber
  cards with gradient initials; a two-column dotted pricing list (13
  rows); a four-tile gallery; a photo testimonial band with a five-star
  rating; a two-post blog row; a photo footer with Information / Explore
  / Newsletter columns and inline-SVG brand socials. All images
  picsum-seeded, icons lucide-react / inline-SVG brand icons (no assets
  copied).

Taper lives in `apps/taper` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Taper" (tan dot accent), seven anchor links, an Appointment CTA, a
dark-mode toggle button, and a hamburger that opens a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Taper page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Taper" linking to `#home`
- **AND** the primary navigation SHALL contain the links Home, About, Services, Team, Pricing, Gallery and Blog, each an in-page anchor
- **AND** the "Appointment" button SHALL link to `#contact`

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be added to `<html>`
- **AND** pressing it again SHALL remove the class
- **AND** the toggle button SHALL be labelled "Toggle dark mode"

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at any width
- **WHEN** the user presses the hamburger button (labelled "Open menu")
- **THEN** a navigation landmark named "Mobile" SHALL render with the same seven links
- **AND** pressing the close button (labelled "Close menu") SHALL remove it
- **AND** choosing any link inside it SHALL also close it

### Requirement: Hero

The system SHALL render a full-screen photo hero section with an
eyebrow line, a level-1 headline, a supporting paragraph, and a
call-to-action linking to the contact anchor.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is inspected
- **THEN** the h1 SHALL read "Our Hair Style make your look elegance"
- **AND** the eyebrow SHALL read "Welcome to Taper Barber Shop"
- **AND** the CTA link "make an appointment now" SHALL link to `#contact`

#### Scenario: Hero photo

- **GIVEN** the hero is rendered
- **WHEN** its images are inspected
- **THEN** it SHALL use a seeded picsum placeholder (`taper-hero`) behind a black/60 overlay

### Requirement: About

The system SHALL render an about section with a photo tile carrying an
offset "52 Years" badge, a section heading, and two paragraphs.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is inspected
- **THEN** the heading SHALL read "52 Years Of Experience In Hair cut!"
- **AND** the eyebrow SHALL read "About Our Barbershop"
- **AND** it SHALL render at least two paragraphs

#### Scenario: About badge

- **GIVEN** the about section is rendered
- **WHEN** the badge tile is inspected
- **THEN** it SHALL show "52" and "Years" on the brand-colored offset square

### Requirement: Services

The system SHALL render a services section with three icon cards.

#### Scenario: Services cards

- **GIVEN** the page is rendered
- **WHEN** the services section is inspected
- **THEN** the heading SHALL read "Professional Services"
- **AND** exactly three cards SHALL render, named Stylish Hair Cut, Body Massege and Breard Style
- **AND** each card SHALL show a lucide icon in a tan-tinted circle plus a blurb

### Requirement: Team

The system SHALL render a team section with four barber cards carrying
gradient initials avatars and roles.

#### Scenario: Team cards

- **GIVEN** the page is rendered
- **WHEN** the team section is inspected
- **THEN** the heading SHALL read "Professional Teams"
- **AND** four cards SHALL render for Guy C. Pulido, Steve L. Nolan and Edgar P. Mathis (twice)
- **AND** each card SHALL show gradient initials (GP / SN / EM) and the role Master Barber or Color Expart

### Requirement: Pricing

The system SHALL render a pricing section as two columns of dotted
leader rows with a name and a price each.

#### Scenario: Pricing columns

- **GIVEN** the page is rendered
- **WHEN** the pricing section is inspected
- **THEN** the heading SHALL read "Our Best Pricing"
- **AND** two lists SHALL render — a left column of 7 rows starting Styling ($25) and a right column of 6 rows starting Cut ($25)
- **AND** at least 13 priced rows SHALL render in total

### Requirement: Gallery

The system SHALL render a gallery section with four seeded photo tiles.

#### Scenario: Gallery tiles

- **GIVEN** the page is rendered
- **WHEN** the gallery section is inspected
- **THEN** the heading SHALL read "our image gellary"
- **AND** at least four images SHALL render, each a `picsum.photos/seed/taper-*` placeholder

### Requirement: Testimonials

The system SHALL render a photo testimonial band with a five-star
rating, a blockquote and an attribution.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonial band is inspected
- **THEN** the heading SHALL read "What Our Clients Say"
- **AND** a blockquote SHALL carry the client quote
- **AND** the attribution SHALL read "JONT NICOLIN KOOK"

#### Scenario: Star rating

- **GIVEN** the testimonial band is rendered
- **WHEN** the rating row is inspected
- **THEN** it SHALL expose the accessible label "5 out of 5 stars" with five star glyphs

### Requirement: Blog

The system SHALL render a blog section with two post cards, each with a
seeded photo, meta line, title and a read-more link.

#### Scenario: Blog posts

- **GIVEN** the page is rendered
- **WHEN** the blog section is inspected
- **THEN** the heading SHALL read "our recent news"
- **AND** exactly two article cards SHALL render, the first titled "Footprints in Time is perfect House in Kurashiki"
- **AND** each card SHALL have a "became a member »" link back to `#blog`

### Requirement: Footer

The system SHALL render the page footer (the contact anchor) over a
seeded photo with a brand block, Information and Explore link columns,
a newsletter form that confirms submission, inline-SVG social icons and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** it renders
- **THEN** it SHALL show the "Taper." wordmark linking to `#home`, phone `+564 7885 3222` and email `youremail@gmail.com`
- **AND** the Information column SHALL link Home, About, Services, Pricing and Contact
- **AND** the Explore column SHALL link Team, Gallery, Testimonials and Blog

#### Scenario: Newsletter submit

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user types an email and presses "Subscribe"
- **THEN** the form SHALL be replaced by `role="status"` text "Thank you for subscribing!"

#### Scenario: Socials and copyright

- **GIVEN** the footer is displayed
- **WHEN** it renders
- **THEN** it SHALL show the social links GitHub, X and LinkedIn as inline-SVG brand icons
- **AND** it SHALL show the copyright bar "Copyright © {year} All rights reserved | Taper"

### Requirement: Page composition

The system SHALL compose all sections in a single page with the navbar
in the banner landmark, all sections in the main landmark, and the
footer in the contentinfo landmark, in the reference section order.

#### Scenario: Landmarks

- **GIVEN** the Taper app is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be the banner, the sections SHALL be inside main, and the footer SHALL be the contentinfo landmark

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the section headings are listed in document order
- **THEN** they SHALL follow the reference order: Our Hair Style make your look elegance → 52 Years Of Experience In Hair cut! → Professional Services → Professional Teams → Our Best Pricing → our image gellary → What Our Clients Say → our recent news

### Requirement: Document title

The system SHALL set the document title from the Next.js `metadata`
export (static export has no runtime `document.title` effect).

#### Scenario: Title via metadata

- **GIVEN** the app is built
- **WHEN** the exported page is inspected
- **THEN** the title SHALL be "Taper — Barber Shop Template"
- **AND** `src/app/layout.tsx` SHALL export `metadata.title` and a `metadata.description` naming Taper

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
under `apps/taper/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/taper/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Taper" → `#home`, seven anchors (Home, About, Services, Team, Pricing, Gallery, Blog), Appointment CTA → `#contact`, dark toggle, mobile menu opening/closing
- [x] Dark mode toggle — `.dark` toggled on `<html>`, toggle reflects ☾/☀ state
- [x] Hero — h1 "Our Hair Style make your look elegance" + blurb + "make an appointment now" → `#contact`, photo seed `taper-hero` + black/60 overlay
- [x] About — "52 Years Of Experience In Hair cut!" + two paragraphs + "52 Years" offset badge + photo seed `taper-about`
- [x] Services — "Professional Services" + three icon cards (Stylish Hair Cut, Body Massege, Breard Style)
- [x] Team — "Professional Teams" + four cards (Guy C. Pulido, Steve L. Nolan, Edgar P. Mathis ×2) with GP / SN / EM gradient initials
- [x] Pricing — "Our Best Pricing" + two dotted-leader columns (7 + 6 rows, 13 total)
- [x] Gallery — "our image gellary" + four seeded tiles (`taper-gallery-1…4`)
- [x] Testimonials — photo seed `taper-testimonial` + black/70 + five-star "5 out of 5 stars" + blockquote + "JONT NICOLIN KOOK"
- [x] Blog — "our recent news" + two post cards with "became a member »" links
- [x] Footer — Information + Explore + Newsletter (submits → "Thank you for subscribing!") + Follow Us socials (GitHub / X / LinkedIn inline-SVG) + copyright bar "… | Taper"
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] Page composition — banner / main / contentinfo landmarks and reference section order
- [x] Document title — `metadata.title` "Taper — Barber Shop Template" + description naming Taper
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR

## Next.js port deltas (vs the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect →
   `metadata.title` in the layout, and the `index.html` meta
   description → `metadata.description`.
2. Oswald + Poppins load via `<link>` tags in the layout `<head>`
   (same Google Fonts URL as the twin) with `display=swap`.
3. All navigation is same-page anchors (`#home`, `#about`, `#services`,
   `#team`, `#pricing`, `#gallery`, `#blog`, `#contact`,
   `#testimonial`), so no `next/navigation` / `next/link` — plain `<a>`
   like the twin.
4. `'use client'` on exactly 2 components (Navbar — dark-toggle +
   mobile menu state; Footer — the newsletter `onSubmit` handler); the
   other 9 components (Hero, About, Services, Team, Pricing, Gallery,
   Testimonials, BlogSection, BrandIcon) and the page stay server
   components.
5. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`) so shared ui classes
   are kept; the `@custom-variant dark` and `@theme` tokens carry over
   unchanged (brand `#d19f68` / `#af804d` / `#e0bb8f`, paper `#f9f9ff`,
   ink `#1d2434`, mist `#999999`, `primary-50…900`, Poppins for
   `--font-sans` and Oswald for `--font-display`).
6. The shared ui package is imported as `@free-nextjs-templates/ui`
   (twin: `@free-react-templates/ui`); no zod — the twin's newsletter
   form only prevents the default submit.
7. Title/description assertions live in `layout.test.tsx` against the
   `metadata` export, and the page-composition test lives in
   `page.test.tsx` (the twin asserted `document.title` inside
   `App.test.tsx`).
8. `src/test/setup.ts` = jest-dom only (the twin's setup is identical).
