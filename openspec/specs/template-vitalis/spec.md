# Template: Vitalis (Medical & Cosmetic Surgery Landing)

## Purpose

Vitalis is a single-page medical / cosmetic-surgery landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the
ColorLib free "Aesthetic" design (see TEMPLATES.md), built under the
monorepo stack: Next.js App Router + static export + React 19 + Tailwind
CSS 4 + TypeScript.

The original is a teal-accented clinic page on near-black bands: a photo
hero ("Take the world's best quality Treatment"), a consultation split
with an appointment form and play button, a four-card "why choose us"
grid, a dark photo-band procedures grid, an expert-doctors team, a blog
grid, and a dark widget footer (Subscribe / Company / Quick links /
Contact Us). Vitalis recreates that structure section-for-section with
matching layout, colors, typography, and content types (no ColorLib
assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Aesthetic" — free medical & cosmetic surgery
  website template (source: https://colorlib.com/wp/template/aesthetic/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/aesthetic/`
  - stylesheet `css/style.css`; the TEMPLATES.md screenshot
    (`aesthetic-free-template.jpg`) confirms the visual design (dark hero
    / bands, teal accents, light content sections).
- **Section order (1:1):**
  1. Header: "Vitalis." wordmark + nav (Home, About, Services, Doctors,
     Blog, Contact) + "Appointment" CTA + dark toggle.
  2. Hero: photo band with "Medical & Cosmetic Surgery" kicker + "Take
     the world's best quality Treatment" + "Contact us" CTA.
  3. Consultation: "Welcome to Vitalis" / "Consultation" split with
     "Find Best Doctors With VITALIS", blurb, play button, and a "Book an
     Appointment" form (Name / Phone / Email / Service).
  4. Choose us: "Why choose us" / "Offer for you" 4 icon cards
     (Advanced equipment, Qualified doctors, Certified services,
     Emergency care).
  5. Services: dark photo band "Our services" / "Offer for you" with 4
     procedure photo cards (Body procedures, Facial Procedures, Breast
     procedures, Skin care & Beauty).
  6. Team: "Our Team" / "Our Expert Doctors" 3 doctor cards (Caroline
     Grant, Dr. Maria Angel, Nathan Mullins — Plastic surgeon).
  7. Blog: "From the blog" / "Skin care tips" 3 post cards + "View all
     news".
  8. Footer: "Vitalis." + Subscribe newsletter, Company, Quick links,
     Contact Us + socials + copyright bar.
- **Design tokens extracted from `css/style.css`:**
  - Brand colors: **#13a2b7** (teal accents + buttons) + **#0d7f91**
    (dark teal hover) + near-black **#111111** bands/footer.
  - Light section background **#f8f9fa**; muted text **#666666**.
  - Fonts: **"Poppins"** (body + headings) via Google Fonts.
  - Buttons: teal filled, rounded, uppercase tracking.
- **Recreation decisions:** repo-standard Navbar (site name "Vitalis",
  Home link, dark-mode toggle, hamburger mobile menu) + section anchors;
  hero = seeded picsum photo with kicker, headline and CTA; consultation
  split with a native-HTML validated appointment form; choose-us icon
  grid; procedures photo cards over a seeded photo band; doctor cards
  with seeded portraits; blog cards with seeded photos + meta; footer
  widgets + newsletter form; all raster images picsum-seeded
  (`picsum.photos/seed/vitalis-*/w/h`); Google Fonts via `<link>` in the
  layout.

Vitalis lives in `apps/vitalis` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Vitalis",
six section links, an Appointment CTA, a dark-mode toggle button, and a
hamburger that opens a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Vitalis page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Vitalis" linking to `#home`
- **AND** it SHALL show the links Home, About, Services, Doctors, Blog, Contact
- **AND** it SHALL show an "Appointment" link to `#contact`, a dark-mode toggle button, and a hamburger button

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
level-1 headline, and a contact CTA.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the kicker "Medical & Cosmetic Surgery"
- **AND** it SHALL show the level-1 headline "Take the world's best quality Treatment"
- **AND** it SHALL show a "Contact us" link to `#contact`

#### Scenario: Hero photograph

- **GIVEN** the hero is displayed
- **WHEN** its images are inspected
- **THEN** the background SHALL be a seeded picsum.photos image with an accessible name

### Requirement: Consultation

The system SHALL render a consultation split section with a heading, a
brand blurb, a play button, and an appointment form that swaps to a
success message on submit.

#### Scenario: Consultation content

- **GIVEN** the page is rendered
- **WHEN** the consultation section is displayed
- **THEN** it SHALL show the heading "Consultation"
- **AND** it SHALL show the sub-heading "Find Best Doctors With" followed by "VITALIS"
- **AND** it SHALL show the blurb containing "30 Years of experience in Cosmetic Surgery"
- **AND** it SHALL show a "Play video" button

#### Scenario: Appointment form fields

- **GIVEN** the consultation section is displayed
- **WHEN** the form is inspected
- **THEN** it SHALL be labelled "Appointment form"
- **AND** it SHALL contain the labelled fields Name, Phone, Email and Service (a select with Body procedures, Facial Procedures, Breast procedures, Skin care & Beauty)
- **AND** it SHALL show a "Book appointment" submit button

#### Scenario: Successful submit

- **GIVEN** the appointment form is filled in and submitted
- **WHEN** the submit is processed
- **THEN** the form SHALL be replaced by a `role="status"` confirmation containing "Thank you!"
- **AND** the confirmation SHALL say the appointment request has been received

### Requirement: Choose us

The system SHALL render a "Why choose us" section with four feature
cards.

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the choose-us section is displayed
- **THEN** it SHALL show the heading "Offer for you"
- **AND** it SHALL render the cards Advanced equipment, Qualified doctors, Certified services, Emergency care

### Requirement: Services

The system SHALL render an "Our services" section over a photo band
with four procedure cards.

#### Scenario: Procedure cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Offer for you"
- **AND** it SHALL render the cards Body procedures, Facial Procedures, Breast procedures, Skin care & Beauty
- **AND** each card SHALL show a seeded picsum.photos image
- **AND** the band background SHALL be a seeded picsum.photos image

### Requirement: Team

The system SHALL render an "Our Expert Doctors" section with three
doctor cards.

#### Scenario: Doctor cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Our Expert Doctors"
- **AND** it SHALL render the members Caroline Grant, Dr. Maria Angel and Nathan Mullins
- **AND** each card SHALL show the role "Plastic surgeon" and a seeded picsum.photos portrait

### Requirement: Blog

The system SHALL render a "Skin care tips" section with three post
cards and a view-all link.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Skin care tips"
- **AND** it SHALL render three posts with author "John Doe" and date "Dec 06, 2030" and a seeded picsum.photos image
- **AND** it SHALL show a "View all news" link to `#blog`

### Requirement: Footer

The system SHALL render a footer with the site name, a subscribe form,
widget columns, contact details, social links, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Vitalis"
- **AND** it SHALL show the column headings Subscribe, Company, Quick links and Contact Us
- **AND** it SHALL list the company links About Us, Departments, Find a Doctor, FAQ, News
- **AND** it SHALL list the quick links Facial Fillers, Breast Surgery, Body Lifts, Face & Neck, Fat Reduction
- **AND** it SHALL show the contact rows "Los Angeles Gournadi, 1230 Bariasl", "1-677-124-44227", "Support@gmail.com"
- **AND** it SHALL show social links labelled GitHub, X and LinkedIn

#### Scenario: Newsletter subscribe

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user submits it with an e-mail address
- **THEN** the form SHALL be replaced by a `role="status"` message "Thank you for subscribing!"

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the copyright line is inspected
- **THEN** it SHALL show the current year and "Vitalis Clinic. All rights reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Vitalis app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark

#### Scenario: Section order

- **GIVEN** the main landmark is rendered
- **WHEN** the section headings are listed in document order
- **THEN** they SHALL appear in the reference order: hero, consultation, choose us, services, doctors, blog

### Requirement: Document title via metadata

The system SHALL set the document title through the Next.js `metadata`
export of `src/app/layout.tsx` (static export has no runtime
`document.title` effect).

#### Scenario: Title and description

- **GIVEN** the app is built
- **WHEN** the exported HTML head is inspected
- **THEN** the `<title>` SHALL be "Vitalis — Medical & Cosmetic Surgery Template"
- **AND** the meta description SHALL name Vitalis and the medical & cosmetic surgery template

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
under `apps/vitalis/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/vitalis/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

Deltas from the React twin (`/root/free-react-templates/apps/vitalis`):

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect →
   `metadata.title`, the twin's `<meta name="description">` →
   `metadata.description`.
2. Poppins loaded via `<link>` tags in the layout `<head>` (twin's
   exact Google Fonts URL, `display=swap`).
3. All navigation is same-page anchors, so no `next/navigation` /
   `next/link` — plain `<a>` everywhere (nav links, hero CTA, blog
   "View all news", footer widget/social links).
4. `'use client'` on exactly 3 components (Navbar — dark toggle +
   mobile-menu state; Consultation — appointment form state; Footer —
   newsletter state); the other 5 are server components.
5. The twin's dark toggle mutates `document.documentElement.classList`
   from a `useEffect` → identical client behaviour in the Navbar; no
   `localStorage` and no pre-hydration script for the static export, so
   light is the default experience.
6. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (app root + `packages/ui/src`) and the same `@theme`
   tokens (brand `#13a2b7` / `#0d7f91`, ink `#111111`/`#000000`, paper
   `#f8f9fa`, mist `#666666`, primary scale, Poppins font stacks).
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
- [x] Navigation bar — the navbar SHALL show the site name "Vitalis", a "Home" link, an "Appointment" CTA, a dark-mode toggle, a hamburger mobile menu, and the six section links
- [x] Hero — it SHALL show the kicker "Medical & Cosmetic Surgery", the level-1 headline "Take the world's best quality Treatment", the "Contact us" CTA, and a seeded photo
- [x] Consultation — it SHALL show the "Consultation" heading, the VITALIS blurb, the play button, the 4-field appointment form and the submit confirmation
- [x] Choose us — it SHALL show the heading "Offer for you" and the four feature cards
- [x] Services — it SHALL show the heading "Offer for you", the four procedure cards with seeded photos over a seeded band photo
- [x] Team — it SHALL show "Our Expert Doctors", the three doctors with roles and seeded portraits
- [x] Blog — it SHALL show "Skin care tips", three post cards with author/date and the "View all news" link
- [x] Footer — it SHALL show the site name, Subscribe/Company/Quick links/Contact Us columns, contact rows, social links, newsletter confirmation and the copyright bar
- [x] Page composition — banner/main/contentinfo landmarks with the reference section order
- [x] Document title via `metadata`: "Vitalis — Medical & Cosmetic Surgery Template"
- [x] Title/description/fonts verified in the static export (`out/index.html`)
- [x] Clean provenance — no source-site name, domain or URL under `apps/vitalis/`
