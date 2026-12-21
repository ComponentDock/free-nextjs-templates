# Template: Gearly (ColorLib Dreams)

## Purpose

Gearly is a single-page driving-school landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Dreams" design (see TEMPLATES.md), built under the monorepo
stack: Next.js 16 (App Router, static export) + React 19 + Tailwind CSS 4 +
TypeScript.

The original is a bold yellow-and-navy driving school landing page: a photo
hero ("drive safe & get license"), a feature grid, an about/video strip, an
application inquiry form, three pricing plans, an instructors team grid, and
a dark multi-column footer. Gearly recreates that structure section-for-section
with matching layout, colors, typography, and content types (no source-design
assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Dreams" — driving school website template
  (source: https://colorlib.com/wp/template/dreams/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/dreams/`
  (HTTP 200) + its stylesheet `css/style.css`. The rendered DOM is the
  reference below; the TEMPLATES.md screenshot (`dreams-free-template.jpg`)
  confirms the visual design (gold/navy, hero photo, pricing cards).
- **Section order (1:1):**
  1. Header: logo (GraduationCap tile + "Gearly." wordmark with gold dot +
     "Driving School" tagline) + nav (Home, About, Courses, Pricing, Contact)
     - dark-mode toggle + hamburger (mobile).
  2. Hero (`hero set-bg`, background photo, centered text): `<h5>Best options
for you</h5>`, `<h2>drive safe & get license</h2>`, "Contact us"
     (primary gold) + "See Courses" (outline) buttons.
  3. Feature section (`feature spad`): left column "Why choose us?" /
     "Our feature" + blurb + "See Courses" button; right grid of 3 feature
     items with icon images: Unlimited Car Support · Driving School Insures ·
     Any Time Any Location.
  4. About video strip (`about-video`): left video background with play
     button; right "Welcome to Gearly" / "Looking for lessons?" + blurb +
     "Learn more" button.
  5. Application form (`application-form spad`): centered "Giving Best Options
     For You" / "Application Form"; 6 fields (Your name · Your Email · Your
     Phone · Date & time · Courses type select · Car type select) + gold
     "Send inquiry" button.
  6. Pricing (`pricing spad set-bg`, photo background): "Get Special Offer" /
     "Our Pricing"; 3 cards each with a "20% off" ribbon, price (`$199`,
     `$379`, `$259`), plan name (Personal Driving · Power Booster · Freight
     Driving), 5 bullet features, "Get started" button.
  7. Team (`team spad`): "Our Great Team" / "Our Instructors" + "View all"
     button; instructor cards (photo, name, role Instructor, blurb, social
     icons).
  8. Footer (`footer`, dark navy): brand + blurb + 3 socials, 3 link columns
     (Company · Courses · Useful Links) with address / phone / email in the
     last, copyright bar + Component Dock credit.
- **Design tokens extracted from `css/style.css`:**
  - Brand colors: **#f3bd00** (gold — primary buttons, accents) and
    **#0c2b4b** (dark navy — footer, secondary buttons, headings); text
    **#111111** / **#444444** on white.
  - Font: **"Open Sans"** (Google Fonts) — body and headings.
  - Buttons: solid gold primary and solid navy secondary variants,
    uppercase, white text.
  - Section rhythm: white sections with generous padding (`spad`), photo
    backdrops for hero/pricing.
- **Recreation decisions:** repo-standard Navbar (site name, Home link,
  dark-mode toggle, mobile menu) + Footer chrome; hero uses a seeded picsum
  photo with the "drive safe & get license" headline and two CTA buttons;
  feature items use lucide icons; the application form is client-side (no
  reload) with zod validation; pricing cards with gold ribbon and navy
  accents; instructor cards with initials avatars and social links. All
  images picsum-seeded, icons lucide-react (no assets copied).

Gearly lives in `apps/gearly` and uses shared components from `packages/ui`
(Button, ButtonLink, Badge, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Gearly", a
"Home" link, a dark-mode toggle button, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Gearly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Gearly" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered on a narrow viewport
- **WHEN** the user presses the open-menu button
- **THEN** the mobile navigation menu SHALL open and expose the same links
- **WHEN** the user presses the close button or follows a link in it
- **THEN** the mobile menu SHALL close

### Requirement: Hero

The system SHALL render a full-width hero with a background image, an overline,
a level-1 headline, and two call-to-action buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show an overline ("Best options for you") and a level-1 headline ("Drive safe & get license")
- **AND** it SHALL show a "Contact us" button and a "See Courses" button

### Requirement: Feature section

The system SHALL render a feature section with a heading column and three
feature items.

#### Scenario: Feature items

- **GIVEN** the page is rendered
- **WHEN** the feature section is displayed
- **THEN** it SHALL show the heading "Our feature"
- **AND** it SHALL render three feature items (Unlimited Car Support, Driving School Insures, Any Time Any Location)

### Requirement: About strip

The system SHALL render an about section with a "Looking for lessons?" heading
and a "Learn more" button.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "Looking for lessons?"
- **AND** it SHALL show a "Learn more" button

### Requirement: Application form

The system SHALL render an "Application Form" section with name, email, phone,
date, course type, and car type fields plus a submit button.

#### Scenario: Form fields

- **GIVEN** the page is rendered
- **WHEN** the application form is displayed
- **THEN** the form SHALL contain labeled inputs for name, email, phone, and date/time
- **AND** the form SHALL contain selects for course type and car type
- **AND** the form SHALL show a "Send inquiry" submit button
- **AND** submitting the form SHALL NOT reload the page (client-side only)

#### Scenario: Validation errors on empty submit

- **GIVEN** the application form is rendered and untouched
- **WHEN** the user presses "Send inquiry"
- **THEN** per-field validation errors SHALL be displayed for the empty fields
- **AND** no confirmation message SHALL be shown

#### Scenario: Error clears while typing

- **GIVEN** a field shows a validation error
- **WHEN** the user starts typing in that field
- **THEN** that field's error message SHALL disappear immediately

#### Scenario: Valid submit confirmation

- **GIVEN** all form fields hold valid values
- **WHEN** the user presses "Send inquiry"
- **THEN** a confirmation naming the user, the course type and the car type SHALL be shown
- **AND** the form fields SHALL reset to empty

### Requirement: Pricing

The system SHALL render an "Our Pricing" section with three pricing cards, each
with a price, a plan name, a feature list, and a call-to-action button.

#### Scenario: Pricing cards

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Our Pricing"
- **AND** it SHALL render three pricing cards (Personal Driving, Power Booster, Freight Driving), each with a price and five features
- **AND** each card SHALL show a "20% off" badge and a "Get started" button

### Requirement: Team

The system SHALL render an "Our Instructors" section with instructor cards.

#### Scenario: Instructor cards

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Our Instructors"
- **AND** it SHALL render four instructor cards with names, the "Instructor" role, and social links

### Requirement: Footer

The system SHALL render a footer with the site name, a short tagline, quick
link columns, contact details, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Gearly", the Company / Courses / Useful Links columns, the address and email
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

#### Scenario: Copyright

- **GIVEN** the footer is displayed
- **WHEN** the copyright line is read
- **THEN** it SHALL read "Copyright © <year> All rights reserved | Gearly" with the current year

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark,
a section order matching the reference, and the document title via the Next.js
`metadata` export.

#### Scenario: Full page render

- **GIVEN** the Gearly page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Gearly — Driving School Template"

#### Scenario: Section order

- **GIVEN** the page's main landmark is inspected
- **WHEN** the section headings are listed in document order
- **THEN** they SHALL appear in the order Hero, Features, About, Application Form, Pricing, Team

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
`apps/gearly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/gearly/` (src + configs + `out/`, excluding
  node_modules/.next) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the site name "Gearly", the "Home" link to the page root, a dark-mode toggle that flips `.dark` on the document root, and a mobile menu that closes on close/link
- [x] Hero — overline "Best options for you", level-1 headline "Drive safe & get license", "Contact us" and "See Courses" CTAs
- [x] Feature section — heading "Our feature" and the three feature items
- [x] About strip — heading "Looking for lessons?" and a "Learn more" link to `#courses`
- [x] Application form — six labelled fields, per-field errors on empty submit, error clears while typing, confirmation + reset on valid submit
- [x] Pricing — heading "Our Pricing", three cards with prices, five features, "20% off" badge and "Get started" link
- [x] Team — heading "Our Instructors" and four instructor cards with names, roles and social links
- [x] Footer — site name, Company / Courses / Useful Links columns, address + email, three social links, and the "Copyright © <year> All rights reserved | Gearly" line
- [x] Page composition — banner/main/contentinfo landmarks, section order Hero → Features → About → Application Form → Pricing → Team, title "Gearly — Driving School Template" via the `metadata` export
- [x] Component Dock attribution — the footer links https://www.componentdock.com/ with the text "Component Dock"
- [x] Clean provenance — no file under `apps/gearly/` contains the source site's name, domain or URL

## Next.js port deltas

Differences from the React twin (`/root/free-react-templates/apps/gearly`),
documented per the AGENTS.md porting rule:

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (static export has no runtime title effect); the
   twin's `index.html` meta description → `metadata.description`.
2. The twin's Navbar dark preference is component state only (no
   `localStorage`, no pre-hydration script) → ported as-is: no
   `typeof window` guard, no bootstrap script; light is the default.
3. `App.tsx` / `main.tsx` / `index.html` → `page.tsx` / `layout.tsx`. The
   twin has no skip link and no `main` id — neither is added.
4. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source` lines
   (`../..` + `../../../../packages/ui/src`).
5. ui package renamed `@free-react-templates/ui` → `@free-nextjs-templates/ui`.
6. zod: `result.error.flatten().fieldErrors` → `z.flattenError(result.error)`
   (zod v4 repo pattern) with `zod ^4.6.5` in the app's dependencies.
7. `'use client'` on exactly 2 components (Navbar — dark + menu state,
   ApplicationForm — form state); Hero, Features, About, Pricing, Team,
   Footer and BrandIcon stay server components.
8. No `next/navigation` / `next/link` — all links are plain anchors
   (`/`, `#about`, `#courses`, `#pricing`, `#contact`, `#instructors`), as
   in the twin.
9. `App.test.tsx` → `src/app/page.test.tsx` + `src/app/layout.test.tsx`
   (title asserted via `metadata`, section order walks `h1,h2,h3` because
   card headings interleave with section headings); component tests ported
   1:1; `src/test/setup.ts` = jest-dom only.
10. Google Fonts `Open Sans` `<link>`s (preconnect ×2 + stylesheet with
    `display=swap`) live in the layout `<head>`.
