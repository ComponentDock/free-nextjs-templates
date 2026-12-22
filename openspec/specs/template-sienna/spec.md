# Template: Sienna (Barber Shop Landing)

## Purpose

Sienna is a single-page barber-shop landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Remake" design (see TEMPLATES.md), built under the monorepo
stack: Next.js App Router with static export (`output: 'export'`) + React 19 +
Tailwind CSS 4 + TypeScript.

The original is a light, warm barber page with rust-brown accents: a hero
("We Specialize In All Phase Of Hair"), an about split ("We Are Artist, Hair
Is My Canvas"), an advance-feature row (Best Place, Best Equipment, Modern
Style, Expert Staff), a video band ("View Our Work"), an "Our Services" row
(Stylish Hair Cut, Cut & Hair Style, Color & Hair Wash), an "Our Team"
(Daniel Mateno, Julian Parsian), a three-tier "Pricing Plan" (Basic $79.00 /
Standard $89.00 / Ultimate $99.00), a testimonial pair (Nihare Edersen, Marco
Bentley), an "Our Blog" row, and a footer with links and a newsletter form.
Remake recreates that structure section-for-section with matching layout,
colors, typography, and content types (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Remake" — free barber shop website template
  (source: https://colorlib.com/wp/template/remake/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/remake/`
  (HTTP 200) + stylesheet `css/style.css`. The rendered DOM is the reference
  below; the TEMPLATES.md screenshot (`remake-free-template.jpg`) confirms the
  visual design (light warm sections, rust-brown accents).
- **Section order (1:1):**
  1. Header: logo + nav (Home, About, Services, Pricing, Team, Contact) +
     "Book Now" CTA + dark-mode toggle + hamburger mobile menu.
  2. Hero: "We Specialize In All Phase Of Hair" + CTAs + photo.
  3. About: "About Us" / "We Are Artist, Hair Is My Canvas" + copy + photo.
  4. Advance Feature: "Our Strength Is Your Smart Beauty" + 4 icon cards
     (Best Place, Best Equipment, Modern Style, Expert Staff).
  5. Video band: "View Our Work" + play button.
  6. Services: "Our Services" + 3 icon cards (Stylish Hair Cut, Cut & Hair
     Style, Color & Hair Wash).
  7. Team: "Our Team" / "Experience Staff Change Your Look" + 2 member cards
     (Daniel Mateno, Julian Parsian).
  8. Pricing: "Pricing Plan" / "Choose Your Favorite Package" + 3 tiers
     (Basic Hair Cut $79.00, Standard Hair Cut $89.00, Ultimate Hair Cut
     $99.00).
  9. Testimonials: 2 quote figures (Nihare Edersen, Marco Bentley).
  10. Blog: "Our Blog" / "Read The Latest Hair Style News" + 3 post cards
      (Make The Most Of Your Locks, Chic They Work Any Occassion, Easy
      Hairstyles For GirlHair).
  11. Footer: wordmark + blurb + socials, Quick Links, Contact Us, Newsletter
      form, copyright bar, Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Brand color: **#99513a** (rust brown — accents, buttons) + dark slate
    **#3a414e** (headings, footer background).
  - Light warm background **#fff9f7** (paper sections), muted **#999999**.
  - Font: **"Josefin Sans"** (display) + **"Roboto Condensed"** (body) via
    Google Fonts.
  - Buttons: rust-brown filled, uppercase, wide tracking.
- **Recreation decisions:** repo-standard Navbar (site name "Sienna", Home
  link + 6 anchors, dark-mode toggle, hamburger mobile menu) + Footer
  chrome; hero = seeded picsum photo with the headline; about split with a
  seeded photo; feature cards with lucide icons; video band with a play
  button; services with lucide icons; team cards with seeded portraits;
  pricing tiers with a highlighted middle card; testimonial figures with
  initials avatars; blog cards with seeded photos; footer with newsletter
  form (plain-regex validation); all images picsum-seeded
  (`picsum.photos/seed/sienna-…/w/h`); Google Fonts via `<link>` in the
  layout.

Sienna lives in `apps/sienna` and uses shared components from `packages/ui`
(Button, ButtonLink, Card, Badge, cn).

## Design tokens

| Token      | Value     | Evidence in the reference                        |
| ---------- | --------- | ------------------------------------------------ |
| Brand      | `#99513a` | rust-brown accents/buttons in the rendered theme |
| Brand dark | `#7e4230` | hover state of the rust-brown buttons            |
| Ink        | `#3a414e` | headings + footer background (dark slate)        |
| Paper      | `#fff9f7` | light warm alternating section background        |
| Mist       | `#999999` | muted body text                                  |

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Sienna", section anchors, a "Book Now" call-to-action, a dark-mode toggle
button, and a hamburger that opens a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Sienna page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Sienna" linking to `#home`
- **AND** it SHALL show the section links Home, About, Services, Pricing,
  Team and Contact pointing at `#home`, `#about`, `#services`, `#pricing`,
  `#team` and `#contact`
- **AND** it SHALL show a "Book Now" link pointing at `#pricing`
- **AND** it SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode (☾ light / ☀ dark)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the hamburger button is pressed
- **THEN** a mobile navigation SHALL open showing the section links
- **AND** pressing the close button SHALL close it
- **AND** choosing a link inside it SHALL close it

### Requirement: Hero

The system SHALL render a hero section with a level-1 headline, supporting
copy, two call-to-action links, and a photograph.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the kicker "Welcome to Sienna"
- **AND** a level-1 headline "We Specialize In All Phase Of Hair"
- **AND** a "Book Now" link to `#pricing` and a "Learn More" link to `#about`

#### Scenario: Hero photograph

- **GIVEN** the hero is displayed
- **WHEN** its image is inspected
- **THEN** it SHALL be a seeded picsum.photos photograph with a descriptive
  alt text

### Requirement: About section

The system SHALL render an about split with a photograph, a heading, and
supporting copy.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the kicker "About Us"
- **AND** the heading "We Are Artist, Hair Is My Canvas"
- **AND** at least two lead paragraphs
- **AND** a "Learn More" link to `#services`
- **AND** a seeded picsum photograph

### Requirement: Advance features

The system SHALL render an "Advance Feature" section with exactly four icon
cards.

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show the heading "Our Strength Is Your Smart Beauty"
- **AND** it SHALL render four feature cards titled Best Place, Best
  Equipment, Modern Style and Expert Staff, each with a copy paragraph

### Requirement: Video band

The system SHALL render a dark video band with a heading and a play link.

#### Scenario: Video band content

- **GIVEN** the page is rendered
- **WHEN** the video band is displayed
- **THEN** it SHALL show the kicker "Intro Video" and the heading "View Our
  Work"
- **AND** it SHALL show a play link labelled "Play the shop tour video"
  pointing at `#video`

### Requirement: Services grid

The system SHALL render an "Our Services" section with exactly three service
cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL render three cards titled Stylish Hair Cut, Cut & Hair
  Style and Color & Hair Wash, each with copy and a "Book Now" link to
  `#pricing`

### Requirement: Team

The system SHALL render an "Our Team" section with exactly two member cards.

#### Scenario: Team cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Experience Staff Change Your Look"
- **AND** it SHALL render two members — Daniel Mateno (Master Barber) and
  Julian Parsian (Style Artist) — each with a seeded portrait

### Requirement: Pricing plan

The system SHALL render a "Pricing Plan" section with three priced tiers and
a highlighted middle tier.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Pricing Plan"
- **AND** three tiers — Basic Hair Cut $79.00, Standard Hair Cut $89.00 and
  Ultimate Hair Cut $99.00 — each with a feature list and an "Order Now"
  link to `#contact`

### Requirement: Testimonials

The system SHALL render a testimonials section with two quote figures.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Testimonials"
- **AND** two blockquotes attributed to Nihare Edersen and Marco Bentley,
  each with an initials avatar

### Requirement: Blog

The system SHALL render an "Our Blog" section with exactly three post cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Our Blog"
- **AND** three cards titled Make The Most Of Your Locks, Chic They Work Any
  Occassion and Easy Hairstyles For GirlHair
- **AND** each card SHALL carry the category label "STYLE, TIPS" and a "Read
  More" link, and use a seeded picsum photograph

### Requirement: Footer

The system SHALL render a footer with the site name, blurb, social links,
quick links, contact details, a newsletter form, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Sienna", a blurb, and GitHub / X /
  LinkedIn social links
- **AND** Quick Links (About, Services, Pricing, Team, Blog) pointing at
  their section anchors
- **AND** Contact Us rows with an address, phone +44 6532 986 652 and e-mail
  contact@siennabarber.com

#### Scenario: Newsletter invalid submit

- **GIVEN** the footer newsletter form is shown
- **WHEN** it is submitted without a valid e-mail address
- **THEN** it SHALL show the error "A valid email address is required."

#### Scenario: Newsletter valid submit

- **GIVEN** the footer newsletter form is shown
- **WHEN** it is submitted with a valid e-mail address
- **THEN** it SHALL show "Thanks for subscribing!" and remove the form

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the copyright bar is inspected
- **THEN** it SHALL read "Copyright © {year} All rights reserved | Sienna"

### Requirement: Page composition

The system SHALL compose all sections into a single statically exported page
with banner/main/contentinfo landmarks, the sections in the reference order,
and the document title from the Next.js `metadata` export.

#### Scenario: Full page render

- **GIVEN** the Sienna app is rendered
- **WHEN** the page loads
- **THEN** the Navbar SHALL be in the banner landmark, all sections in the
  main landmark, and the Footer in the contentinfo landmark
- **AND** the section order SHALL be Hero, About, Features, Video, Services,
  Team, Pricing, Testimonials, Blog
- **AND** the document title SHALL be "Sienna — Barber Shop Template"

#### Scenario: Title via metadata

- **GIVEN** the app's root layout is inspected
- **WHEN** the `metadata` export is read
- **THEN** `metadata.title` SHALL be "Sienna — Barber Shop Template"
- **AND** `metadata.description` SHALL describe the template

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
`apps/sienna/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/sienna/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect → `metadata.title`
   (+ the twin's meta description → `metadata.description`).
2. Josefin Sans + Roboto Condensed via `<link>` tags in the layout `<head>`
   with `display=swap` — the twin's exact Google Fonts URL.
3. All navigation is same-page anchors, so no `next/navigation` /
   `next/link`: plain `<a>` everywhere (identical to the twin).
4. `'use client'` on exactly 2 components (Navbar — dark toggle + mobile
   menu state; Footer — newsletter form state), 9 server components (the
   footer's `new Date().getFullYear()` runs at build time in the static
   export).
5. The twin's dark toggle is in-memory only (no `localStorage`) → no
   `typeof window` guard and no pre-hydration script.
6. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source` lines
   pointing at the app root and `packages/ui/src`.
7. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (newsletter form validates with a plain
   regex — no zod, no server actions).
8. `App.test.tsx` → `src/app/page.test.tsx` + `src/app/layout.test.tsx`
   (title asserted via `metadata`); component tests port 1:1.
9. `src/test/setup.ts` = jest-dom only (the twin's sienna never touches
   `localStorage`, so no storage polyfill).

## Verification checklist

- [x] Navigation bar — site name, 6 section anchors, "Book Now" → `#pricing`, dark-mode toggle, hamburger mobile menu closing on close/link
- [x] Dark mode toggle — `.dark` toggled on the document root, toggle reflects mode
- [x] Hero — kicker, level-1 headline, two CTAs, seeded photograph
- [x] About — kicker, heading, two paragraphs, "Learn More" → `#services`, seeded photograph
- [x] Advance features — heading + 4 cards (Best Place, Best Equipment, Modern Style, Expert Staff)
- [x] Video band — "Intro Video" / "View Our Work" + play link → `#video`
- [x] Services grid — heading + 3 cards with "Book Now" → `#pricing`
- [x] Team — heading + Daniel Mateno / Julian Parsian with roles and seeded portraits
- [x] Pricing plan — heading + 3 tiers ($79.00 / $89.00 / $99.00) + "Order Now" → `#contact`
- [x] Testimonials — heading + 2 quotes (Nihare Edersen, Marco Bentley) with initials avatars
- [x] Blog — heading + 3 cards with "STYLE, TIPS" category and "Read More"
- [x] Footer — site name, blurb, socials, Quick Links, Contact Us rows, newsletter invalid/valid submit, copyright bar
- [x] Page composition — banner / main / contentinfo landmarks, reference section order, title via `metadata`
- [x] Component Dock attribution — footer links to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
