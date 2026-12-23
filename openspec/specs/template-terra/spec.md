# Template: Terra (Beauty & Spa Wellness Landing)

## Purpose

Terra is a single-page beauty & spa wellness template in the
free-nextjs-templates monorepo. It is the Next.js recreation of the ColorLib
free "Kayelux" design (see TEMPLATES.md — the first unchecked item at claim
time), built under the monorepo stack: Next.js App Router + React 19 +
Tailwind CSS 4 + TypeScript, statically exported (`output: 'export'`).

The original is a terracotta-accented spa page: a hero ("Beauty & Spa
Wellness" + "Make An Appointment"), a "Beauty Anywhere Anytime" intro, a
services grid (Beauty Massage, Facial Therapy, Skin Care, Parlor & Beauty,
Eye Shadow, Relaxation Room, MakeUp, Aroma Therapy), a dark featured-services
band ("Discover the Best Beauty Salon Center": Massage, Tea Therapy, Hand &
Foot Spa, Body Treatments, Facials, Waxing), a terracotta stats band (60,
9200, 5800, 100), an expert team (Kaye Bruce, Lanie William, Catherine
Smith, Sonya Lopez), a photo gallery ("Beauty & Massage"), a pricing section
("Get Our Package Pricing": Basic $49 / Standard $79 / Premium $109), an
appointment form band ("Make An Appointment"), a testimony band ("What
Customers Saying"), a blog row ("Recent From Blog": Tips for Perfect
Makeup), and a dark footer with Services / Recent Posts / "Have a
Questions?". Kayelux recreates that structure section-for-section with
matching layout, colors, typography, and content types (no ColorLib assets
copied).

## Design reference (replication findings)

- **Original:** ColorLib "Kayelux" — free beauty & spa website template
  (source: https://colorlib.com/wp/template/kayelux/). New name: **terra**
  (React twin name, reused 1:1; single word, no collision with `ls apps/`
  or existing spec folders). React twin: `apps/terra` in
  free-react-templates — the PRIMARY reference for this port.
- **Live preview DOM analyzed (by the React pipeline):**
  `https://preview.colorlib.com/theme/kayelux/` + stylesheet `css/style.css`
  (Bootstrap 5 base + custom theme). The TEMPLATES.md screenshot
  (`kayelux-colorlib-template.jpg`) confirms the visual design (light
  sections, terracotta accents).
- **Section order (1:1):**
  1. Navbar: logo "Terra" (terracotta initial `T`) + nav (Home, About,
     Gallery, Services, Pricing, Blog, Contact) + social icons (Twitter,
     Facebook, Instagram) + dark-mode toggle + hamburger (mobile menu).
  2. Hero (`#home`): blush background, "Welcome to Terra" eyebrow, h1
     "Beauty & Spa Wellness", blind-text paragraph, rounded "Make An
     Appointment" pill → `#contact`, seeded photo right.
  3. Intro (`#about`): "Welcome" eyebrow, "Beauty Anywhere Anytime" h2,
     paragraph, "Our Services" → `#services` + outlined "Make An
     Appointment" → `#contact` pills.
  4. Services (`#services`): "Services" eyebrow, "Our Beauty & Spa
     Services" h2, 8 icon cards on white (Beauty Massage, Facial Therapy,
     Skin Care, Parlor & Beauty, Eye Shadow, Relaxation Room, MakeUp, Aroma
     Therapy).
  5. Featured (`#featured`): dark `#111111` band, "Discover the Best
     Beauty Salon Center" h2, 6 glass cards (Massage, Tea Therapy, Hand &
     Foot Spa, Body Treatments, Facials, Waxing).
  6. Stats band: terracotta `#e95b3a` — 60 Beauticians, 9,200 Happy
     Customers, 5,800 Treatments Done, 100 Awards Won.
  7. Team (`#team`): "Our Expert Makeup & Beautician Artist" h2, 4 member
     cards (seeded 4/5 photos, role "Beautician", 3 social icons each).
  8. Gallery (`#gallery`): "Beauty & Massage" h2, 4 square seeded photo
     tiles with gradient figcaption.
  9. Pricing (`#pricing`): "Get Our Package Pricing" h2, 3 blush cards
     (Basic $49 / Standard $79 / Premium $109 with 4/5/6 checked features,
     rounded "Get Started" → `#contact`).
  10. Appointment (`#contact`): blush band, "Beauty Appointment" eyebrow,
      "Make An Appointment" h2, copy left; white form card right (name,
      email, subject select, message, "Send Message" → thank-you
      `role="status"`).
  11. Testimony: terracotta band, "Testimonials" eyebrow, "What Customers
      Saying" h2, one quote at a time (Elizabeth Anderson / Nathan Harris /
      Sophia Miller) with round prev/next wrap-around arrows.
  12. Blog (`#blog`): "Blog" eyebrow, "Recent From Blog" h2, 3 post cards
      (seeded photos, "Mar. 31, 2021 · 3 Comments", "Tips for Perfect
      Makeup" titles, excerpts).
  13. Footer (dark `#111111`): brand column (Terra wordmark + blurb + 3
      inline-SVG socials), "Services" 2-column list of the 8 services,
      "Recent Posts" ×2 (Tips For Perfect Makeup, Mar. 31, 2021),
      "Have a Questions?" (MapPin / Phone / Mail rows — 203 Fake St.
      Mountain View, San Francisco, California, USA / +2 392 3929 210 /
      info@yourdomain.com), copyright bar + Component Dock credit.
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#e95b3a** (terracotta — accents, buttons, headings,
    hovers) + deep **#d14a2c**; dark text **#111111**; light blush
    backgrounds **#f8ebe6**; muted body **#6c757d**.
  - Font: **"Prata"** (serif — headings) + **"Poppins"** (sans — body) via
    Google Fonts.
  - Buttons: terracotta filled pill + white/outline variants.
- **Recreation decisions:** repo-standard Navbar (site name, original nav
  links, social icons, mobile menu, dark-mode toggle) + Footer chrome;
  hero = seeded picsum photo + headline + CTA; services with lucide icons;
  dark featured band; terracotta stats band; team cards with seeded photos;
  gallery grid; pricing cards; appointment form with submit state; testimony
  carousel; blog cards with seeded photos; footer with link columns; all
  images picsum-seeded (`picsum.photos/seed/terra-N/w/h`); Google Fonts via
  `<link>` in the root layout.

### Next.js port deltas (vs the React twin)

1. `index.html`/`main.tsx`/`App.tsx` → `src/app/layout.tsx`/`page.tsx`;
   the twin's `document.title = 'Terra — Beauty & Spa Wellness'` effect →
   `metadata.title` (the twin's `<meta name="description">` copy →
   `metadata.description`, copy kept verbatim).
2. Poppins + Prata via `<link>` tags in the layout `<head>` (the twin's
   exact Google Fonts URL:
   `Poppins:wght@300;400;500;600;700&family=Prata&display=swap`) with
   `display=swap`.
3. All navigation is same-page anchors so no `next/navigation`/`next/link`
   (plain `<a>`).
4. `'use client'` on exactly 3 components (Navbar — dark toggle + mobile-
   menu state; Appointment — form submitted state; Testimony — carousel
   index), 10 server (Hero, Intro, Services, Featured, Stats, Team,
   Gallery, Pricing, Blog, Footer, BrandIcon); `page.tsx` is a server
   component composing Navbar → `main` (Hero … Blog) → Footer.
5. The twin's dark toggle mutates `document.documentElement.classList` from
   a `useEffect` → identical client behaviour, no `localStorage`, no
   pre-hydration script.
6. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (app root + `packages/ui/src`).
7. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (Hero, Intro, Pricing use `ButtonLink`;
   Appointment uses `Button`).
8. `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted via
   `metadata`), component tests ported 1:1; `src/test/setup.ts` = jest-dom
   only (the twin never touches `localStorage`).
9. Static export: no server-only APIs, no dynamic routes; the footer's
   `new Date().getFullYear()` runs at build time in the export.

Terra lives in `apps/terra` and uses shared components from `packages/ui`
(Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Terra", the
original nav links, social icons, a dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Terra page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Terra" with the terracotta
  initial "T"
- **AND** it SHALL show the nav links Home, About, Gallery, Services,
  Pricing, Blog, and Contact (uppercase, terracotta hover)
- **AND** it SHALL show social icon links (Twitter, Facebook, Instagram)
  and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode ("Dark mode" /
  "Light mode")

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user presses the mobile menu button
- **THEN** a mobile navigation panel SHALL open below the bar with the
  same nav links
- **AND** pressing a nav link in the panel SHALL close it

### Requirement: Welcome hero

The system SHALL render a full-width hero section with a headline, an
appointment call to action, and a photograph.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section (`#home`) is displayed
- **THEN** it SHALL show the eyebrow "Welcome to Terra" and the level-1
  headline "Beauty & Spa Wellness"
- **AND** it SHALL show a "Make An Appointment" link to `#contact`
- **AND** it SHALL show a seeded photo with the alt text "Spa wellness
  treatment"

### Requirement: Intro

The system SHALL render an intro section with the "Beauty Anywhere Anytime"
heading and two call-to-action links.

#### Scenario: Intro content

- **GIVEN** the page is rendered
- **WHEN** the intro section (`#about`) is displayed
- **THEN** it SHALL show the heading "Beauty Anywhere Anytime"
- **AND** it SHALL show "Our Services" → `#services` and "Make An
  Appointment" → `#contact`

### Requirement: Services

The system SHALL render an "Our Beauty & Spa Services" section with eight
icon cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Beauty & Spa Services"
- **AND** it SHALL render eight icon cards (Beauty Massage, Facial Therapy,
  Skin Care, Parlor & Beauty, Eye Shadow, Relaxation Room, MakeUp, Aroma
  Therapy)

### Requirement: Featured services

The system SHALL render a dark featured-services band with six items.

#### Scenario: Featured band

- **GIVEN** the page is rendered
- **WHEN** the featured services band is displayed
- **THEN** it SHALL show the heading "Discover the Best Beauty Salon
  Center"
- **AND** it SHALL render six featured services (Massage, Tea Therapy,
  Hand & Foot Spa, Body Treatments, Facials, Waxing)

### Requirement: Stats band

The system SHALL render a terracotta stats band with four statistics.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the values 60, 9,200, 5,800, and 100
- **AND** it SHALL show their labels (Beauticians, Happy Customers,
  Treatments Done, Awards Won)

### Requirement: Expert team

The system SHALL render an "Our Expert Makeup & Beautician Artist" section
with four member cards.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Our Expert Makeup & Beautician Artist"
- **AND** it SHALL render four member cards (Kaye Bruce, Lanie William,
  Catherine Smith, Sonya Lopez), each with a seeded photo, the role
  "Beautician", and three social icon links

### Requirement: Gallery

The system SHALL render a "Beauty & Massage" gallery with four photo tiles.

#### Scenario: Gallery tiles

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the heading "Beauty & Massage"
- **AND** it SHALL render four seeded photo tiles with the caption "Beauty
  & Massage"

### Requirement: Pricing

The system SHALL render a "Get Our Package Pricing" section with pricing
cards.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Get Our Package Pricing"
- **AND** it SHALL render three cards (Basic $49, Standard $79, Premium
  $109) with checked feature lists and "Get Started" links to `#contact`

### Requirement: Appointment band

The system SHALL render a "Make An Appointment" band with an appointment
form.

#### Scenario: Appointment content

- **GIVEN** the page is rendered
- **WHEN** the appointment band is displayed
- **THEN** it SHALL show the heading "Make An Appointment"
- **AND** the form SHALL expose name, email, subject, and message fields
  with a "Send Message" submit button

#### Scenario: Form submission

- **GIVEN** the appointment form is filled in
- **WHEN** the user presses "Send Message"
- **THEN** the form SHALL be prevented from navigating and a `role="status"`
  message SHALL thank the user ("Thank you! Your appointment request has
  been sent.")

### Requirement: Testimony band

The system SHALL render a "What Customers Saying" testimony band with a
one-at-a-time carousel.

#### Scenario: Testimony content

- **GIVEN** the page is rendered
- **WHEN** the testimony band is displayed
- **THEN** it SHALL show the heading "What Customers Saying"
- **AND** it SHALL show the first testimonial (Elizabeth Anderson)

#### Scenario: Testimony carousel

- **GIVEN** the testimony band is rendered
- **WHEN** the user presses the next/previous arrow buttons
- **THEN** the visible testimonial SHALL cycle (Elizabeth Anderson →
  Nathan Harris → Sophia Miller → wrap) with wrap-around in both
  directions

### Requirement: Blog posts

The system SHALL render a "Recent From Blog" section with three post cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Recent From Blog"
- **AND** it SHALL render three post cards, each with a seeded photo, the
  meta line "Mar. 31, 2021 · 3 Comments", the title "Tips for Perfect
  Makeup", and an excerpt

### Requirement: Footer

The system SHALL render a dark footer with the site name, social links,
link columns, and contact information.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Terra" with a blurb and three
  social icon links (Twitter, Facebook, Instagram)
- **AND** it SHALL show a "Services" column listing the eight services, a
  "Recent Posts" column (Tips For Perfect Makeup — Mar. 31, 2021), and a
  "Have a Questions?" column with address, phone, and email rows
- **AND** the bottom bar SHALL carry the copyright line and the repo-standard
  footer credit

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Terra app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar (banner landmark), the
  sections (Hero, Intro, Services, Featured, Stats, Team, Gallery,
  Pricing, Appointment, Testimony, Blog) inside the main landmark, and the
  footer (contentinfo) in the original's order
- **AND** the document title SHALL be "Terra — Beauty & Spa Wellness" (via
  the `metadata` export of the root layout)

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
`apps/terra/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/terra/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `bash scripts/verify-app.sh terra` passes: typecheck → lint → vitest
      (100% coverage) → static-export build.
- [x] Navigation bar — site name "Terra", the seven nav links, three social
      icons, dark-mode toggle, mobile menu.
- [x] Welcome hero — "Welcome to Terra" eyebrow, "Beauty & Spa Wellness"
      h1, "Make An Appointment" → `#contact`, seeded photo.
- [x] Intro — "Beauty Anywhere Anytime" + both CTA links.
- [x] Services — "Our Beauty & Spa Services" + eight named icon cards.
- [x] Featured services — "Discover the Best Beauty Salon Center" + six
      named items.
- [x] Stats band — 60 / 9,200 / 5,800 / 100 with labels.
- [x] Expert team — heading + four named member cards with socials.
- [x] Gallery — "Beauty & Massage" + four captioned photo tiles.
- [x] Pricing — heading + Basic/Standard/Premium prices + Get Started.
- [x] Appointment — heading, four form fields, thank-you status on submit.
- [x] Testimony — heading, first testimonial, wrap-around arrows.
- [x] Blog posts — "Recent From Blog" + three post cards.
- [x] Footer — site name, Services / Recent Posts / "Have a Questions?"
      columns, copyright + Component Dock credit.
- [x] Page composition — banner / main / contentinfo landmarks, section
      order, title via `metadata`.
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
