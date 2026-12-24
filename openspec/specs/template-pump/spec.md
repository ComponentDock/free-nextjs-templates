# Template: Pump (Gym & Fitness)

## Purpose

Pump is a single-page gym & fitness template in the free-nextjs-templates
monorepo. It is the Next.js recreation of the ColorLib free "Muscle" design
(see TEMPLATES.md — the first unchecked item at claim time), built under the
monorepo stack: Next.js App Router + React 19 + Tailwind CSS 4 + TypeScript,
statically exported (`output: 'export'`).

The original is a dark pink/orange gym landing: a sticky ink header (Pump
wordmark, 7 links, search, dark-mode toggle, hamburger), a 4-slide photo
hero ("Fuel Your Body Fitness" → "Get Started"), a "What We Do?" services
split, a photo stats band (800 / 350 / 2,500 / 500), a "Welcome To Our
Gym" intro with check-listed highlights, an "Our Coaches" grid (4 coaches
with social buttons), a "Workout Classes" grid (4 class cards), a
"Membership Plans" pricing row (3 plans, the middle featured), a
"Successful Stories" quote band (3 figures with stars), a "Recent Blog"
row (3 posts), a pink→orange "Book a Appointment" form (submit → thank-you
message), an "Instagram" gallery (6 tiles), and an ink footer (About Us /
Recent Blog / Services / contact columns, copyright + Component Dock
credit). Muscle recreates that structure section-for-section with matching
layout, colors, typography, and content types (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Muscle" — free gym website template
  (source: https://colorlib.com/wp/template/muscle/). New name: **pump**
  (React twin name, reused 1:1; single word, no collision with
  `ls apps/` or existing spec folders). React twin: `apps/pump` in
  free-react-templates — the PRIMARY reference for this port.
- **Live preview DOM analyzed (by the React pipeline):**
  `https://preview.colorlib.com/theme/muscle/` + stylesheet `css/style.css`.
  The TEMPLATES.md screenshot (`muscle-free-template.jpg`) confirms the
  visual design (dark chrome, hot-pink/orange gradient accents, condensed
  uppercase display type).
- **Section order (1:1):**
  1. Navbar: sticky ink bar, "Pump" wordmark (gradient "P" tile), nav
     (Home, Program, Coaches, Schedule, About, Blog, Contact), search
     button, dark-mode toggle button, hamburger (mobile menu panel
     closing on link).
  2. Hero (`#home`): ink band, 4-slide seeded photo slider (6s autoplay,
     prev/next + dots), eyebrow + h1 per slide ("Fuel Your Body Fitness" /
     "Challenge Yourself" first), gradient "Get Started" → `#program`.
  3. Services (`#program`): white band, seeded photo left ("Gym member
     training"), "Shape Your Body" eyebrow + "What We Do?" h2, 4 icon
     cards (Analyze Your Goal / Work Hard On It / Improve Your
     Performance / Achieve Your Perfect Body).
  4. Stats: ink/80 photo band, 4 stats — 800 Happy Customers, 350
     Perfect Bodies, 2,500 Working Hours, 500 Success Stories.
  5. About (`#about`): cloud band, "About Pump" eyebrow + "Welcome To Our
     Gym" h2, paragraph, 3 check highlights, seeded photo ("Inside the
     Pump gym").
  6. Coaches (`#coaches`): cloud band, "Shape Your Body" eyebrow + "Our
     Coaches" h2, 4 cards (Mark Brook / Owner / Head Coach, Sarah
     Henderson / Fitness Coach, George Hump / Bodybuilding Coach, Victor
     Hump / Cardio Coach) with facebook / twitter / instagram buttons.
  7. Classes (`#schedule`): white band, "Gym Classes" eyebrow + "Workout
     Classes" h2, 4 cards (Body Building, Aerobic Classes, Weight
     Lifting, Yoga Classes) each with an overlaid gradient icon, copy and
     a "Learn More" link.
  8. Pricing: cloud band, "Pricing Tables" eyebrow + "Membership Plans"
     h2, 3 plans (One Day Training $7 /Day, Pay Every Month $65 /Month —
     featured gradient, 1 Year Membership $125 /Year), check features,
     "Get Started" → `#contact`.
  9. Testimony: ink/85 photo band, "Testimony" eyebrow + "Successful
     Stories" h2, 3 glass figures with 5 stars (Gabby Smith / Customer,
     John Carter / Gym Member, Mia Turner / CrossFit Athlete).
  10. Blog (`#blog`): cloud band, "Articles" eyebrow + "Recent Blog" h2,
      3 post cards (seeded photos, date · Admin · comments meta, "Read
      More").
  11. Appointment (`#contact`): brand→orange gradient band, "Schedule
      Now" eyebrow + "Book a Appointment" h2, First Name / Last Name /
      Date / Time / Phone / Message form → confirmation "Thanks,
      {firstName}! We'll confirm your appointment shortly." (form
      removed).
  12. Gallery: white band, "Gallery Photo" eyebrow + "Instagram" h2, 6
      seeded square tiles with an instagram hover overlay.
  13. Footer (ink `#1a1d21`): "About Us" column (h3 + Pump h2 + blurb +
      3 social buttons), "Recent Blog" column (3 links), "Services"
      column (4 links), "Have a Questions?" contact block (MapPin 203
      Fake St. Mountain View, San Francisco, California, USA / Phone +2
      392 3929 210 / Mail info@pump.example), copyright bar "© 2026 Pump
      — All rights reserved" + Component Dock credit.
- **Design tokens extracted from `css/style.css` (via the React twin):**
  - Brand colors: hot pink **#fd0054** + orange **#fd6b00** (accent
    gradient, buttons, heading accents); dark text **#212529**; gray body
    copy **#999999**; light band **#f8f9fa**; footer night **#1a1d21**.
  - Font: **"Barlow Semi Condensed"** (theme body rule) via Google Fonts.
  - Class-based dark mode (`.dark` on `<html>`) with `dark:` variants over
    the white/cloud bands.
- **Recreation decisions:** repo-standard page chrome; hero = 4 seeded
  picsum slides with autoplay; coach/class/blog/gallery grids from seeded
  photos; appointment form with submit state; dark-mode toggle in the
  Navbar; all images picsum-seeded (`picsum.photos/seed/pump-*/w/h`);
  Google Fonts via `<link>` in the root layout.

### Next.js port deltas (vs the React twin)

1. `index.html`/`main.tsx`/`App.tsx` → `src/app/layout.tsx`/`page.tsx`;
   the twin's `document.title = 'Pump — Gym & Fitness'` effect →
   `metadata.title` (the twin's `<meta name="description">` copy →
   `metadata.description`, copy kept verbatim).
2. Barlow Semi Condensed via `<link>` tags in the layout `<head>` (the
   twin's exact Google Fonts URL:
   `Barlow+Semi+Condensed:wght@400;500;600;700;800;900&display=swap`)
   with `display=swap`.
3. All navigation is same-page anchors so no `next/navigation`/`next/link`
   (plain `<a>`).
4. `'use client'` on exactly 3 components (Navbar — persisted dark
   toggle + mobile-menu state; Hero — slide index + autoplay interval;
   Appointment — form state), 11 server (Services, Stats, About, Coaches,
   Classes, Pricing, Testimony, Blog, Gallery, Footer, BrandIcon);
   `page.tsx` is a server component composing Navbar → `main` (Hero …
   Gallery) → Footer.
5. The twin's Navbar reads `window.localStorage` in the `useState`
   initializer → guarded with `typeof window !== 'undefined'` because
   static-export prerender runs it on the server (toggle behaviour,
   persistence key `pump-dark` and cleanup identical, no pre-hydration
   script).
6. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (app root + `packages/ui/src`).
7. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (Navbar, Hero and Pricing use `cn`).
8. `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
   via `metadata`), component tests ported 1:1; `src/test/setup.ts` =
   jest-dom + the twin's in-memory `localStorage` polyfill (the Navbar
   persists the dark preference).
9. Static export: no server-only APIs, no dynamic routes; the footer's
   copyright year is fixed copy ("© 2026 Pump") exactly as the twin's.

Pump lives in `apps/pump` and uses shared helpers from `packages/ui`
(`cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Pump", the original nav links, a search button, a dark-mode toggle, and
a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Pump page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the "Pump" wordmark (gradient "P" tile)
  linking to `#home`
- **AND** it SHALL show the nav links Home, Program, Coaches, Schedule,
  About, Blog, and Contact (Home active in the brand pink)
- **AND** it SHALL show a search button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the preference SHALL be persisted to `localStorage` under
  `pump-dark` (`'1'` / `'0'`) and restored on load
- **AND** unmounting the navbar SHALL remove the `.dark` class

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user presses the mobile menu button
- **THEN** a panel SHALL open (`aria-expanded` flips to `true`) with the
  same nav links
- **AND** pressing a menu link SHALL close the panel

### Requirement: Hero

The system SHALL render a 4-slide photo hero with autoplay, slide
navigation, and the gradient call-to-action.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section (`#home`) is displayed
- **THEN** it SHALL show the level-1 headline "Fuel Your Body Fitness"
  with the eyebrow "Challenge Yourself" and a "Get Started" link to
  `#program`
- **AND** it SHALL render the four seeded background slides
  (`pump-hero-1` … `pump-hero-4`)

#### Scenario: Slide navigation

- **GIVEN** the hero is displayed
- **WHEN** the user presses the next / previous buttons or an indicator
  dot
- **THEN** the headline SHALL change to the corresponding slide
  ("Be One Of Us", "Challenge Yourself", "Get Your Body Fit") with
  wrap-around
- **AND** the slider SHALL auto-advance every 6000 ms and clear the
  timer on unmount

### Requirement: Services

The system SHALL render a "What We Do?" split section with a photo and
four icon cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section (`#program`) is displayed
- **THEN** it SHALL show the eyebrow "Shape Your Body" and the heading
  "What We Do?"
- **AND** it SHALL render the cards Analyze Your Goal, Work Hard On It,
  Improve Your Performance, and Achieve Your Perfect Body with their
  icons and copy
- **AND** it SHALL show a seeded photo with alt text "Gym member
  training"

### Requirement: Stats

The system SHALL render a photo stats band with four values.

#### Scenario: Stat values

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show 800 Happy Customers, 350 Perfect Bodies, 2,500
  Working Hours, and 500 Success Stories with icons

### Requirement: About

The system SHALL render an intro band with the heading, copy, and
highlight list.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section (`#about`) is displayed
- **THEN** it SHALL show the eyebrow "About Pump" and the heading
  "Welcome To Our Gym"
- **AND** it SHALL show the paragraph beginning "On her way she met a
  copy" and the three highlights (Certified personal trainers, Modern
  strength & cardio equipment, Flexible membership options)
- **AND** it SHALL show a seeded photo with alt text "Inside the Pump
  gym"

### Requirement: Coaches

The system SHALL render an "Our Coaches" grid of four coach cards with
social buttons.

#### Scenario: Coach cards

- **GIVEN** the page is rendered
- **WHEN** the coaches section (`#coaches`) is displayed
- **THEN** it SHALL show the heading "Our Coaches"
- **AND** it SHALL render the four coaches Mark Brook (Owner / Head
  Coach), Sarah Henderson (Fitness Coach), George Hump (Bodybuilding
  Coach), and Victor Hump (Cardio Coach) with seeded photos
- **AND** each card SHALL offer facebook, twitter, and instagram links
  labelled "<name> on <social>"

### Requirement: Workout classes

The system SHALL render a "Workout Classes" grid of four class cards.

#### Scenario: Class cards

- **GIVEN** the page is rendered
- **WHEN** the classes section (`#schedule`) is displayed
- **THEN** it SHALL show the heading "Workout Classes"
- **AND** it SHALL render the four cards Body Building, Aerobic Classes,
  Weight Lifting, and Yoga Classes, each with a seeded photo, an
  overlaid icon, copy, and a "Learn More" link (4 total)

### Requirement: Membership plans

The system SHALL render a pricing row of three plans with a featured
middle plan.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Membership Plans"
- **AND** it SHALL render One Day Training ($7 /Day), Pay Every Month
  ($65 /Month, featured gradient), and 1 Year Membership ($125 /Year)
- **AND** each plan SHALL list its features with checks and a "Get
  Started" link to `#contact` (3 total)

### Requirement: Testimony

The system SHALL render a quote band with three starred testimonials.

#### Scenario: Testimony content

- **GIVEN** the page is rendered
- **WHEN** the testimony band is displayed
- **THEN** it SHALL show the eyebrow "Testimony" and the heading
  "Successful Stories"
- **AND** it SHALL render three figures with 5 stars each — Gabby Smith
  (Customer), John Carter (Gym Member), Mia Turner (CrossFit Athlete)

### Requirement: Blog

The system SHALL render a "Recent Blog" row of three post cards with
meta.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section (`#blog`) is displayed
- **THEN** it SHALL show the heading "Recent Blog"
- **AND** it SHALL render three cards — Young Women Doing Abdominal
  (December 23, 2018 · 3 Comments), 5 Exercises To Fix Your Posture
  (December 19, 2018 · 5 Comments), Meal Prep For A Lean Week (December
  12, 2018 · 2 Comments) — each with "Admin" meta and a "Read More"
  link

### Requirement: Appointment form

The system SHALL render an appointment form that confirms a successful
booking.

#### Scenario: Appointment form

- **GIVEN** the page is rendered
- **WHEN** the appointment section (`#contact`) is displayed
- **THEN** it SHALL show the heading "Book a Appointment" and the fields
  First Name, Last Name, Date, Time, Phone, and Message with an
  "Appointment" submit button

#### Scenario: Successful booking

- **GIVEN** the form is filled with First Name "Alex", Last Name
  "Morgan", and Phone "555-0100"
- **WHEN** the user presses "Appointment"
- **THEN** the form SHALL be replaced by the confirmation "Thanks,
  Alex! We'll confirm your appointment shortly."

### Requirement: Instagram gallery

The system SHALL render a gallery of six seeded tiles.

#### Scenario: Gallery tiles

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the heading "Instagram"
- **AND** it SHALL render six images (seeds `pump-gallery-1` …
  `pump-gallery-6`) each linked with an aria-label "View <label> on
  Instagram" and an instagram hover overlay

### Requirement: Footer

The system SHALL render a footer with four columns, contact details, and
a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "About Us" column with the Pump wordmark,
  blurb, and 3 social buttons, the "Recent Blog" column (3 links), and
  the "Services" column (4 links)
- **AND** it SHALL show the "Have a Questions?" contact block (203 Fake
  St. Mountain View, San Francisco, California, USA / +2 392 3929 210 /
  info@pump.example)
- **AND** it SHALL show the copyright line "© 2026 Pump — All rights
  reserved"

### Requirement: Page composition

The system SHALL compose the page from the navbar, the sections in the
original order inside the main landmark, and the footer, and SHALL set a
document title.

#### Scenario: Full page render

- **GIVEN** the Pump app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar (banner landmark), the
  sections (Hero, Services, Stats, About, Coaches, Classes, Pricing,
  Testimony, Blog, Appointment, Gallery) inside the main landmark, and
  the footer (contentinfo) in the original's order
- **AND** the document title SHALL be "Pump — Gym & Fitness" (via the
  `metadata` export of the root layout)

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
under `apps/pump/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the PR; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/pump/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `bash scripts/verify-app.sh pump` passes: typecheck → lint →
      vitest (100% coverage) → static-export build.
- [x] Navigation bar — Pump wordmark, seven nav links, search button,
      dark-mode toggle with persistence, mobile menu.
- [x] Hero — 4 seeded slides, "Fuel Your Body Fitness" h1, prev/next +
      dots, 6s autoplay with wrap-around, Get Started CTA.
- [x] Services — "What We Do?" + four named cards + seeded photo.
- [x] Stats — 800 / 350 / 2,500 / 500 with labels and icons.
- [x] About — "Welcome To Our Gym" + paragraph + three highlights +
      seeded photo.
- [x] Coaches — four coaches with roles, photos, and social buttons.
- [x] Workout classes — four cards with photos, icons, Learn More.
- [x] Membership plans — three priced plans, featured middle, Get
      Started links.
- [x] Testimony — three starred quotes with names and roles.
- [x] Blog — three post cards with dates, Admin meta, comments, Read
      More.
- [x] Appointment — six fields + submit → "Thanks, {firstName}!"
      confirmation.
- [x] Instagram gallery — six seeded tiles with hover overlay.
- [x] Footer — four columns, contact block, copyright, Component Dock
      credit.
- [x] Page composition — banner / main / contentinfo landmarks, section
      order, title via `metadata`.
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
