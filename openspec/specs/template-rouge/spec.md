# Template: Rouge (Beauty Salon Landing)

## Purpose

Rouge is a single-page beauty-salon landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the free
"Diva" design (see TEMPLATES.md, Barber / Beauty / Business / Health
Fitness categories), built under the monorepo stack: Next.js App
Router + static export + React 19 + Tailwind CSS 4 + TypeScript. The
recreation carries the NEW name "Rouge" (never the source name).

The original is a dark, photo-driven beauty salon page with hot-pink
accents: a full-screen photo hero ("Be bold. Be beautiful."), an intro
band with a "Why Choose Us?" heading and four stat counters, a six-card
services grid, a single testimonial figure with a photo avatar, a
text-mark brands row, and a dark footer with contact details, an
appointment form, and social links. Rouge recreates that structure
section-for-section with matching layout, colors, typography, and
content types (no assets copied).

> NAMING NOTE: the source design's name is FORBIDDEN as the app name.
> **Rouge** (French "red" — the hot-pink beauty theme) is the new,
> original name — single lowercase word, no collision with `apps/`,
> `openspec/specs/` or TEMPLATES.md. Source slug + preview URL are
> recorded below.

## Design reference (replication findings)

- **Original:** "Diva" — beauty salon website template
  (source: https://colorlib.com/wp/template/diva/). TEMPLATES.md lists
  it under **Barber** (line 200), **Beauty** (line 218), **Business**
  (line 1040) and **Health Fitness** (line 1919). The recreation brands
  itself **Rouge**.
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/diva/`
  (HTTP 200) + stylesheet `css/style.css`. The rendered DOM is the
  reference below; the TEMPLATES.md screenshot (`diva-free-template.jpg`)
  confirms the visual design (dark photo bands, white text, hot-pink
  accents).
- **Section order (1:1):** transparent header over the hero → full-screen
  photo hero with a solid hot-pink CTA and an outline secondary CTA →
  dark intro band ("Why Choose Us?" + lead paragraph + four stat
  counters) → services grid (six icon cards) → testimonials band
  (blockquote + photo avatar) → brands row (text marks) → dark footer
  (brand blurb + contact rows, Our Services links, contact hours,
  appointment form, copyright bar + socials).
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#e22b63** (hot pink — buttons, accents, links) with
    **#c11c4f** hover and **#f36d99** light accent.
  - Text: white on dark/photo bands; ink **#1e1e1e** where used.
  - Font: **"Futura LT"** (commercial) — substituted with the similar
    free Google Font **Jost**, Montserrat as body fallback.
  - Buttons: rounded-full CTAs, wide uppercase tracking.
- **Recreation decisions (from the React twin, section-for-section):**
  repo-standard Navbar (uppercase "Rouge" wordmark, 4 anchors, dark
  toggle, hamburger → mobile menu) + Footer chrome; full-screen photo
  hero with solid + outline CTAs; dark intro band with a 2×2 stat grid;
  six icon service cards; a single testimonial figure with a seeded
  photo avatar; a text-mark brands row; a dark footer with contact rows,
  Our Services links, hours, an appointment form (email validation →
  confirmation) and inline-SVG brand socials. All images
  picsum-seeded, icons lucide-react / inline-SVG brand icons (no assets
  copied).

Rouge lives in `apps/rouge` and uses shared components from
`packages/ui` (Button, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a transparent top navigation bar over the hero
with the site name "Rouge", four anchor links, a dark-mode toggle
button, and a hamburger that opens a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Rouge page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Rouge" linking to `#home`
- **AND** the primary navigation SHALL contain the links Home, About,
  Services and Contact, each an in-page anchor
- **AND** the mobile navigation SHALL contain the same four links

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
  same four links
- **AND** pressing the close button (labelled "Close menu") SHALL remove it
- **AND** choosing any link inside it SHALL also close it

### Requirement: Hero

The system SHALL render a full-screen photo hero section with a
level-1 headline, a supporting paragraph, and two call-to-action
buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is inspected
- **THEN** the h1 SHALL read "Be bold." / "Be beautiful." on two lines
- **AND** it SHALL show a primary "Make an appointment" button and an
  outline "Our Services" button
- **AND** the supporting paragraph SHALL mention hair dressing, spa
  treatments and beauty rituals

#### Scenario: Hero photo

- **GIVEN** the hero is rendered
- **WHEN** its images are inspected
- **THEN** it SHALL use a seeded picsum placeholder (`rouge-hero`)
  behind a black/55 overlay, with a descriptive alt

### Requirement: Intro section with stats

The system SHALL render an intro section with a heading, a lead
paragraph, and four stat counters.

#### Scenario: Intro content

- **GIVEN** the page is rendered
- **WHEN** the intro section (`#about`) is displayed
- **THEN** it SHALL show the heading "Why Choose Us?" and a lead
  paragraph
- **AND** it SHALL show the four stat counters +3500 Happy Clients,
  12 New Locations, +175 Great Employees and 56K Instagram Followers

### Requirement: Services grid

The system SHALL render a "Our Services" section with exactly six
service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL show the heading "Our Services" with a supporting
  blurb
- **AND** it SHALL render six service cards — Hair Dressing, Zen
  Massage, Manicure & Pedicure, Make Up, Tanning Bed, Spa Treatments —
  each with a lucide icon in a hot-pink circle, a heading and a blurb

### Requirement: Testimonials

The system SHALL render a testimonials section with a heading, a
blockquote, an author, and a photo avatar.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Client Testimonials"
- **AND** it SHALL show a blockquote quote with the author "Maria Parker"

#### Scenario: Testimonial avatar

- **GIVEN** the testimonials section is rendered
- **WHEN** its images are inspected
- **THEN** it SHALL use a seeded picsum placeholder (`rouge-reviewer`)
  as a circular avatar with an accessible name naming Maria Parker

### Requirement: Brands row

The system SHALL render a brands strip listing the five text marks.

#### Scenario: Brand marks

- **GIVEN** the page is rendered
- **WHEN** the brands section (`aria-label="Brands"`) is displayed
- **THEN** it SHALL show the five marks BELLA, VELOUR, LUMIÈRE, CHIC
  and AURA as styled text (no logo assets)

### Requirement: Footer

The system SHALL render a footer with the site name, a brand blurb,
contact rows, a services link list, contact hours, an appointment
form, a copyright bar, and social links.

#### Scenario: Footer content

- **GIVEN** the footer (`#contact`) is displayed
- **WHEN** it renders
- **THEN** it SHALL show the site name "Rouge." linking to `#home` and
  a brand blurb
- **AND** it SHALL show the contact rows (address, phone, e-mail), the
  "Our Services" link list (Hair Dressing, Spa Treatments, Manicure &
  Pedicure → `#services`) and the contact hours (Monday – Saturday,
  Sunday, "Bookings by appointment")

#### Scenario: Appointment form

- **GIVEN** the appointment form is rendered
- **WHEN** the user submits it with an invalid e-mail address
- **THEN** it SHALL show an inline `role="alert"` error "Please enter
  a valid email address."
- **AND** when the user submits it with a valid e-mail it SHALL show
  `role="status"` "Thanks! Your appointment request has been received."
  and clear the fields

#### Scenario: Socials and copyright

- **GIVEN** the footer is displayed
- **WHEN** it renders
- **THEN** it SHALL show the social links GitHub, X and LinkedIn as
  inline-SVG brand icons
- **AND** it SHALL show the copyright bar "Copyright © {year} All
  rights reserved | Rouge"

### Requirement: Page composition

The system SHALL compose all sections in a single page with the
navbar in the banner landmark, all sections in the main landmark, and
the footer in the contentinfo landmark, in the reference section order.

#### Scenario: Landmarks

- **GIVEN** the Rouge app is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be the banner, the sections SHALL be inside
  main, and the footer SHALL be the contentinfo landmark

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the section headings are listed in document order
- **THEN** they SHALL follow the reference order: Be bold. → Why
  Choose Us? → Our Services → Client Testimonials → Make an appointment

### Requirement: Document title

The system SHALL set the document title from the Next.js `metadata`
export (static export has no runtime `document.title` effect).

#### Scenario: Title via metadata

- **GIVEN** the app is built
- **WHEN** the exported page is inspected
- **THEN** the title SHALL be "Rouge — Beauty Salon Template"
- **AND** `src/app/layout.tsx` SHALL export `metadata.title` and a
  `metadata.description` naming Rouge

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
under `apps/rouge/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/rouge/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Rouge" → `#home`, four anchors (Home, About, Services, Contact), dark toggle, mobile menu opening/closing
- [x] Dark mode toggle — `.dark` toggled on `<html>`, toggle reflects ☾/☀ state
- [x] Hero — h1 "Be bold. / Be beautiful." + blurb + solid "Make an appointment" and outline "Our Services" buttons, photo seed `rouge-hero` + black/55 overlay
- [x] Intro — "Why Choose Us?" + lead paragraph + four stat counters (+3500, 12, +175, 56K)
- [x] Services — "Our Services" + six icon cards (Hair Dressing, Zen Massage, Manicure & Pedicure, Make Up, Tanning Bed, Spa Treatments)
- [x] Testimonials — "Client Testimonials" + blockquote + "Maria Parker" + avatar seed `rouge-reviewer`
- [x] Brands — BELLA, VELOUR, LUMIÈRE, CHIC, AURA text marks
- [x] Footer — "Rouge." wordmark + blurb + contact rows + Our Services links + hours + appointment form (invalid e-mail → `role="alert"`, valid → `role="status"` confirmation) + copyright bar + GitHub / X / LinkedIn inline-SVG socials
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] Page composition — banner / main / contentinfo landmarks and reference section order
- [x] Document title — `metadata.title` "Rouge — Beauty Salon Template" + description naming Rouge
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR

## Next.js port deltas (vs the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect →
   `metadata.title` in the layout, and the `index.html` meta
   description → `metadata.description`.
2. Jost + Montserrat load via `<link>` tags in the layout `<head>`
   (same Google Fonts URL as the twin) with `display=swap`.
3. All navigation is same-page anchors (`#home`, `#about`, `#services`,
   `#contact`), so no `next/navigation` / `next/link` — plain `<a>`
   like the twin.
4. `'use client'` on exactly 2 components (Navbar — dark-toggle +
   mobile menu state; Footer — the appointment form `onSubmit`
   handler); the other 6 components (Hero, Intro, Services,
   Testimonials, Brands, BrandIcon) and the page stay server
   components.
5. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`) so shared ui classes
   are kept; the `@custom-variant dark` and `@theme` tokens carry over
   unchanged (rouge-50…900 + primary-50…900 hot pink `#e22b63`, ink
   `#1e1e1e`, Jost for `--font-sans`).
6. The shared ui package is imported as `@free-nextjs-templates/ui`
   (twin: `@free-react-templates/ui`); no zod — the twin's appointment
   form validates the e-mail with a plain regex.
7. Title/description assertions live in `layout.test.tsx` against the
   `metadata` export, and the page-composition test lives in
   `page.test.tsx` (the twin asserted `document.title` inside
   `App.test.tsx`).
8. `src/test/setup.ts` = jest-dom only (the twin's setup is identical).
