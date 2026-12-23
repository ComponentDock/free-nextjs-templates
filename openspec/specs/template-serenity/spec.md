# Template: Serenity (Spa & Beauty)

## Purpose

Serenity is a single-page spa & beauty center website template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Energen" design (see TEMPLATES.md — Beauty category, and the Beauty &
Spa / Health rows), built under the monorepo stack: Next.js App Router +
static export (`output: 'export'`) + React 19 + Tailwind CSS 4 +
TypeScript.

The original is a gold-accented spa page: a full-height hero ("Spa & Beauty
Center"), an intro band ("Benefits of Doing Spa & Massage" with Book Your
Treatment / Great Gift Packages / Special Offer & Deal cards), a services
row (Aromatherapy, Skin Care, Herbal Spa, Body Massage), a Treatments grid
(Salt & Aroma, Hydro, Hot Stone, Aroma), a Spa/Massage Therapies section
(Relaxation, Athlete, Thai, Rose), pricing tables (Year/Monthly/Weekly Cards
— "Enjoy All The Features"), a "Successful Stories" testimony band, a
counter band, a "Recent Posts" blog row, a "See the latest photos" gallery,
and a footer with Popular Links / Quick Links / "Have a Questions?".
Serenity recreates that structure section-for-section with matching layout,
colors, typography, and content types (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Energen" — free spa & beauty website template
  (source: https://colorlib.com/wp/template/energen/).
- **Primary reference:** the React twin
  `/root/free-react-templates/apps/serenity` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour). Its own spec
  recorded the live preview DOM analysis
  (`https://preview.colorlib.com/theme/energen/` + `css/style.css`,
  re-verified there) and the TEMPLATES.md screenshot
  (`energen-free-template.jpg`) confirms the visual design (light
  sections, gold accents).
- **Section order (1:1):**
  1. Navbar (sticky): "Serenity." wordmark → `#home`, 7 anchors (Home,
     About, Treatments, Specialists, Pricing, Blog, Contact), dark-mode
     toggle, hamburger → mobile menu.
  2. Hero (`#home`): full-height photo band with white/70 wash, eyebrow
     "Relax · Rejuvenate · Restore", h1 "Spa & Beauty Center", gold rule,
     blurb, "Get in Touch" → `#contact` / outline "Contact" → `#about`.
  3. Intro (`#about`): "Benefits of Doing Spa & Massage" + 3 icon cards
     (Book Your Treatment — CalendarCheck, Great Gift Packages — Gift,
     Special Offer & Deal — Tag).
  4. Services (`#services`): "Services" label / "Spa & Wellness Services"
     - 4 icon cards (Aromatherapy — Flower2, Skin Care — Droplets, Herbal
       Spa — Leaf, Body Massage — HandHeart).
  5. Treatments (`#treatments`): "Treatments" label / "Signature
     Treatments" + 4 photo tiles (Salt & Aroma, Hydro, Hot Stone, Aroma —
     seeds `serenity-treatment-1…4`).
  6. Therapies (`#therapies`): "Spa Therapies" label / "Massage
     Therapies" + 4 icon cards (Relaxation — Waves, Athlete — Dumbbell,
     Thai — Flame, Rose — Flower).
  7. Pricing (`#pricing`): "Pricing Tables" label / "Pricing Treatments"
     - 3 cards (Year Card $449 / Monthly Card $200 / Weekly Card $85,
       "Enjoy All The Features" + 4 checked features, gold outline "Get
       Started" → `#contact`).
  8. Testimony (`#testimony`): photo band (seed `serenity-testimony`,
     opacity-30) "Testimony" label / "Successful Stories" + 3 blockquotes
     (Gabby Smith, Floyd Weather, James Dee — "Spa Visitor").
  9. Counter (`#counter`): photo band (seed `serenity-counter`,
     opacity-25) with 4 stats — 2560 Happy Customers / 60 Treatments / 50
     Years of Experience / 100 Lesson Conducted.
  10. Blog (`#blog`): "Blog" label / "Recent Posts" + 3 cards (seeds
      `serenity-blog-1…3`, dates Sep 25 / Sep 12 / Aug 30 2019, Calendar
      meta, "Read More" → `#blog`).
  11. Gallery (`#gallery`): "Gallery" label / "See the latest photos" +
      8 tiles (seeds `serenity-gallery-1…8`, lazy, hover opacity).
  12. Footer (`#contact`): "Serenity." wordmark + blurb + 4 brand social
      circles, Popular Links (4), Quick Links (5), "Have a Questions?"
      MapPin/Phone/Mail rows, "© {year} Serenity — Free React Template" +
      "More templates at Component Dock" credit.
- **Design tokens extracted from the twin's `@theme` (measured from the
  original `css/style.css`):**
  - Brand: **#d9bf77** (gold — buttons, accents, labels); body text
    **#212529** (`ink` / `night`), muted **#a6a6a6** (`mist`), light
    section band **#f8f9fa** (`fog`), divider **#e9ecef** (`line`), plus
    a `primary-50…900` gold scale so the shared `ButtonLink` primary
    variant resolves to gold.
  - Fonts: **"Open Sans"** (body, light 300) + **"Prata"** (display —
    wordmark, hero h1, prices, counters) via Google Fonts.
  - Buttons: gold filled (`primary`) / gold outline (`outline`), rounded-
    full uppercase tracking in the hero and pricing cards.
  - Sections: white alternating with `fog` bands; dark `night` testimony /
    counter / footer bands.
- **Recreation decisions:** port the twin's structure verbatim; all raster
  images picsum-seeded (`picsum.photos/seed/serenity-*/w/h`); Google
  Fonts via `<link>` in the layout; brand social icons as inline SVGs
  (lucide-react dropped brand icons).

Serenity lives in `apps/serenity` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Serenity", seven section links, a dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Serenity page is rendered
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the site name "Serenity" as a link to `#home`
  (accessible name "Serenity home")
- **AND** it SHALL show the links Home, About, Treatments, Specialists,
  Pricing, Blog, and Contact pointing at their section anchors
- **AND** it SHALL show a dark-mode toggle button and a mobile-menu
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the choice SHALL be persisted in `localStorage` under
  `serenity-theme` (`dark` / `light`)
- **AND** a persisted dark preference SHALL be restored on mount and the
  toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered at any width
- **WHEN** the mobile-menu toggle is pressed
- **THEN** the mobile nav SHALL open (`aria-expanded` flips to `true`)
- **AND** pressing it again, or activating any mobile link, SHALL close
  it again

### Requirement: Welcome hero

The system SHALL render a full-height hero section with an eyebrow, a
level-1 headline, and two call-to-action links.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show a level-1 headline "Spa & Beauty Center"
- **AND** it SHALL show the eyebrow "Relax · Rejuvenate · Restore" and
  the intro blurb
- **AND** it SHALL show "Get in Touch" → `#contact` and outline
  "Contact" → `#about`
- **AND** its background SHALL be a picsum-seeded photo with a white/70
  wash

### Requirement: Intro cards

The system SHALL render an intro section with a heading and three cards.

#### Scenario: Intro content

- **GIVEN** the page is rendered
- **WHEN** the intro section (`#about`) is displayed
- **THEN** it SHALL show the heading "Benefits of Doing Spa & Massage"
- **AND** it SHALL render three cards (Book Your Treatment, Great Gift
  Packages, Special Offer & Deal) with icon, title, and copy

### Requirement: Services

The system SHALL render a "Services" section with four icon cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL show the label "Services" and the heading "Spa &
  Wellness Services"
- **AND** it SHALL render four icon cards (Aromatherapy, Skin Care,
  Herbal Spa, Body Massage)

### Requirement: Treatments

The system SHALL render a "Treatments" section with four photo tiles.

#### Scenario: Treatments grid

- **GIVEN** the page is rendered
- **WHEN** the treatments section (`#treatments`) is displayed
- **THEN** it SHALL show the label "Treatments" and the heading
  "Signature Treatments"
- **AND** it SHALL render four seeded photo tiles (Salt & Aroma, Hydro,
  Hot Stone, Aroma) with gradient captions

### Requirement: Therapies

The system SHALL render a therapies section with four icon cards.

#### Scenario: Therapy cards

- **GIVEN** the page is rendered
- **WHEN** the therapies section (`#therapies`) is displayed
- **THEN** it SHALL show the label "Spa Therapies" and the heading
  "Massage Therapies"
- **AND** it SHALL render four icon cards (Relaxation, Athlete, Thai,
  Rose)

### Requirement: Pricing tables

The system SHALL render a "Pricing Treatments" section with three pricing
cards.

#### Scenario: Pricing cards

- **GIVEN** the page is rendered
- **WHEN** the pricing section (`#pricing`) is displayed
- **THEN** it SHALL show the label "Pricing Tables" and the heading
  "Pricing Treatments"
- **AND** it SHALL render three cards — Year Card 449, Monthly Card 200,
  Weekly Card 85 — each with "For 1 Year/Month/Week", "Enjoy All The
  Features", the four checked features, and a "Get Started" link →
  `#contact`

### Requirement: Testimony band

The system SHALL render a "Successful Stories" testimony band over a
seeded photo.

#### Scenario: Testimony content

- **GIVEN** the page is rendered
- **WHEN** the testimony band (`#testimony`) is displayed
- **THEN** it SHALL show the label "Testimony" and the heading
  "Successful Stories"
- **AND** it SHALL render three blockquotes attributed to Gabby Smith,
  Floyd Weather, and James Dee

### Requirement: Counter band

The system SHALL render a stats band with four values and labels.

#### Scenario: Counter stats

- **GIVEN** the page is rendered
- **WHEN** the counter band (`#counter`) is displayed
- **THEN** it SHALL show 2560 Happy Customers, 60 Treatments, 50 Years
  of Experience, and 100 Lesson Conducted

### Requirement: Blog posts

The system SHALL render a "Recent Posts" section with three post cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section (`#blog`) is displayed
- **THEN** it SHALL show the label "Blog" and the heading "Recent Posts"
- **AND** it SHALL render three seeded post cards ("Is wellness the new
  luxury" Sep 25, 2019; "Spa rituals for a calmer mind" Sep 12, 2019;
  "Why regular massage matters" Aug 30, 2019) each with a "Read More"
  link → `#blog`

### Requirement: Gallery

The system SHALL render a gallery section with the heading "See the
latest photos" and eight photo tiles.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section (`#gallery`) is displayed
- **THEN** it SHALL show the label "Gallery" and the heading "See the
  latest photos"
- **AND** it SHALL render eight lazy-loaded seeded tiles with alt text
  "Serenity spa photo 1"…"Serenity spa photo 8"

### Requirement: Footer

The system SHALL render a footer with the site name, two link columns,
contact details, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer (`#contact`) is displayed
- **THEN** it SHALL show the site name "Serenity" with a gold dot and a
  blurb
- **AND** it SHALL show "Popular Links" (Aromatherapy, Skin Care, Herbal
  Spa, Body Massage) and "Quick Links" (About, Our Spa, Treatments,
  Specialists, Contact) columns
- **AND** it SHALL show "Have a Questions?" contact rows (203 Fake St.
  Mountain View, San Francisco, California, USA / +2 392 3929 210 /
  info@yourdomain.com) and four social links (Instagram, Twitter,
  Facebook, YouTube)
- **AND** it SHALL show "© {year} Serenity — Free React Template" with
  the build-time year

### Requirement: Full page composition

The system SHALL compose all sections inside the main landmark in the
original's order, with a skip link.

#### Scenario: Full page render

- **GIVEN** the Serenity app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL render a "Skip to main content" link → `#main`
- **AND** it SHALL compose navbar, hero, intro, services, treatments,
  therapies, pricing, testimony, counter, blog, gallery, and footer, with
  the sections inside `main` in exactly that order (ids `home`, `about`,
  `services`, `treatments`, `therapies`, `pricing`, `testimony`,
  `counter`, `blog`, `gallery`)
- **AND** the document title SHALL be "Serenity — Spa & Beauty"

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
under `apps/serenity/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/serenity/` (src, configs, `out/`) is
  inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

Deltas from the React twin (`/root/free-react-templates/apps/serenity`):

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect →
   `metadata.title`, the twin's `<meta name="description">` →
   `metadata.description` (copy kept verbatim from the twin's
   `index.html`).
2. Open Sans + Prata loaded via `<link>` tags in the layout `<head>`
   (twin's exact Google Fonts URL from `index.html`, `display=swap`).
3. All navigation is same-page anchors, so no `next/navigation` /
   `next/link` — plain `<a>` everywhere (wordmark, nav links, hero CTAs,
   card actions, footer links).
4. `'use client'` on exactly 1 component (Navbar — mobile-menu state +
   persisted dark-mode state); the other 11 components (Hero, Intro,
   Services, Treatments, Therapies, Pricing, Testimony, Counter, Blog,
   Gallery, Footer) plus social-icons are server components.
5. The twin's Navbar initializes
   `useState(() => window.localStorage.getItem('serenity-theme') ===
'dark')` — static-export prerender runs the initializer on the server,
   so the port guards it with `typeof window !== 'undefined'` (same
   pattern as the twin's `apps/blastoff`); the toggle effect, persistence
   key, and `.dark` class behaviour are identical. No pre-hydration
   script (the twin has none).
6. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (app root + `packages/ui/src`) and the same `@theme`
   tokens (brand `#d9bf77`, ink/night `#212529`, mist `#a6a6a6`, fog
   `#f8f9fa`, line `#e9ecef`, primary gold scale, Open Sans / Prata font
   stacks) plus the `@custom-variant dark` for the class-based toggle.
7. ui package import `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (Hero + Pricing use `ButtonLink`).
8. `App.test.tsx` → `page.test.tsx` (skip link + section order +
   landmarks + Component Dock credit) + `layout.test.tsx`
   (title/description asserted via `metadata`, fonts + `lang`); component
   tests ported 1:1 beside their components.
9. `src/test/setup.ts` = `@testing-library/jest-dom/vitest` + the twin's
   in-memory `localStorage` polyfill (the dark toggle persists; jsdom 30
   removed storage).

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `bash scripts/verify-app.sh serenity` passes: typecheck → lint →
      vitest (100% coverage) → static-export build.
- [x] Section order matches the original 1:1 (navbar → hero → intro →
      services → treatments → therapies → pricing → testimony → counter →
      blog → gallery → footer).
- [x] Design tokens applied: brand gold #d9bf77 (buttons, labels,
      accents), dark text #212529, muted body #a6a6a6, light #f8f9fa
      `fog` bands, Open Sans body + Prata display (wordmark, hero h1,
      prices, counters).
- [x] Hero is full-height with a seeded picsum background photo and the
      "Spa & Beauty Center" h1.
- [x] Intro/Services/Treatments/Therapies/Pricing/Blog/Gallery sections
      render their full card sets (3 intro, 4 services, 4 treatments,
      4 therapies, 3 pricing, 3 blog posts, 8 gallery tiles).
- [x] Navbar dark toggle persists to `localStorage` (`serenity-theme`)
      and the mobile menu opens/closes.
- [x] All images are picsum-seeded placeholders (no source assets).
- [x] Title/description/fonts verified in the static export
      (`out/index.html`).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit
