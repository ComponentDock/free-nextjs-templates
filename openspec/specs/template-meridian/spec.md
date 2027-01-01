# Template: Meridian (Bootstrap / Business Consulting Template)

## Purpose

Meridian is a single-page business-consulting template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Consulting" design (see TEMPLATES.md — Bootstrap category,
line 368; the slug also repeats at line 1014 under Business and line 1456
under Consulting — one recreation covers all three checklist rows), built
under a different name with the monorepo stack: Next.js (App Router, static
export) + React 19 + Tailwind CSS 4 + TypeScript. The design was first
ported faithfully in the React pipeline
(`/root/free-react-templates/apps/meridian`); that app is the PRIMARY
reference for this port, section for section.

The original is a minimal, typography-driven consulting-agency site: a
**transparent navbar** over a **white hero band** with a huge black headline
("We are consulting agency based in New York City"), followed by a
**full-screen team-photo band** (background image, no content); a **services
section** (green uppercase eyebrow label + three icon cards: Consultation /
Innovative Ideas / 24/7 Support with big light-gray glyphs); a **dark
testimonial carousel** (`#343a40`, 4 slides with a quote blockquote, a
circular 60px avatar and "by <Name> — <Role>"); an **office gallery**
(eyebrow + headline + paragraph + a 3-column edge-to-edge grid of six
photos); and a solid **brand-green footer** (`#1fab89` with white logo +
three link columns) plus a green copyright bar. Signature look: Poppins
headings/nav + Source Serif Pro body text at 300 weight, brand green
`#1fab89` accents, and NO call-to-action buttons anywhere — the design is
purely typographic with plain text links.

## Design reference (replication findings)

- **Original:** ColorLib "Consulting" — free Bootstrap 4 consulting-agency
  website template (source: https://colorlib.com/wp/template/consulting/;
  preview title: "Consulting — Website Template by Colorlib"). New name:
  **meridian** (a line of longitude / a peak point — fits a
  consulting/business brand; single word, no collision with `ls apps/`,
  `openspec/specs/`, or `docs/templates/`; note `apps/vantage` +
  `template-vantage` exist but that spec is for a DIFFERENT template).
- **Live preview REACHABLE (re-probed for this port):** `curl -4
https://preview.colorlib.com/theme/consulting/` → HTTP 200, **17,625 B**
  HTML; title "Consulting | Management Consultants in New York City" (the
  React prep measured ~18.6KB — same page, minor markup drift). Stylesheets
  (from the React prep, unchanged in kind): `css/style.css` (~19.5KB custom
  theme — the authoritative token source) + `css/bootstrap.min.css`
  (themed: `.bg-primary{background-color:#1fab89!important}`),
  `css/owl.carousel.min.css`, `css/owl.theme.default.min.css`,
  `css/jquery.fancybox.min.css`, `css/aos.css`, `css/bootstrap-datepicker.css`,
  `fonts/icomoon/style.css`, `fonts/eticons/style.css`,
  `fonts/flaticon/font/flaticon.css`. Google Fonts: **Poppins** +
  **Source Serif Pro**.
- **Screenshot:** TEMPLATES.md row
  (`consulting-free-template.jpg`): minimalist single page, white
  background, "CONSULTING" wordmark top-left + hamburger top-right, big
  black headline centered on white, full-width team photo below (three
  people against a pale concrete wall), no prominent accent colors in the
  top half. Matches the LIVE RENDER (verified in the React prep with
  computed styles at desktop width).
- **Live render verified (React prep, browser, desktop width):** nav links
  Home / About / Services / Blog / Contact; hero h1 "We are consulting
  agency based in New York City" on a white ~450px band; below it a 100vh /
  min-755px EMPTY band carrying `background-image: url('images/hero_1.jpg')`
  (the team photo); "SERVICES" eyebrow + repeated h2 headline + 3 icon
  cards; dark `#343a40` testimonial carousel (4 slides, owl dots below);
  "OFFICE GALLERY" eyebrow + h2 + paragraph + 6 photos in a `row no-gutters`
  grid; solid green `#1fab89` footer (white "CONSULTING" logo + Contact
  Info / Nav Links / Navigation columns) + green bottom bar with centered
  copyright.
- **Computed tokens (from the rendered page):** hero band white, h1 black
  Poppins 64px/900; eyebrow `.heading-caps` 13px/700 uppercase
  `letter-spacing: .2rem` brand green `rgb(31,171,137)` = `#1fab89`;
  section h2 black Poppins 32px/700; service h3 black Poppins 20px/900;
  body p `"Source Serif Pro", serif` 16px/300 `#6c7b95`; service icons
  4rem `#d1d1d1`; testimonial section bg `rgb(52,58,64)` = `#343a40`;
  blockquote Poppins 20px white, underline 40×3px `rgba(255,255,255,0.5)`;
  avatars 60px `border-radius: 50%`; footer bg `rgb(31,171,137)` = `#1fab89`,
  logo white Poppins uppercase bold, footer headings white 16px uppercase,
  link colors white / `rgba(255,255,255,0.5)`.
- **Placeholder-copy caveats:** the source repeats one lorem block across
  the three service cards and the same quote + author on all four
  testimonial slides — the React twin already wrote DISTINCT service
  paragraphs and four distinct quotes/authors; this port inherits that copy
  unchanged. Footer contact info keeps the placeholder email/phone
  (hello@mydomain.com / +1 829 2293 382). The source's bottom bar credits
  the source site — the twin already paraphrased it and credits Component
  Dock instead. All `href="#"` became real hash anchors in the twin. The
  wordmark is "Meridian". The source has NO buttons anywhere — do not
  invent CTAs; nav + footer are plain text links.
- **Section order (1:1) from the rendered DOM:** 1) Navbar (absolute,
  transparent over the hero; wordmark left; Home / About / Services / Blog /
  Contact right; sticky → white bg + shadow `4px 0 20px -5px
rgba(0,0,0,0.2)`, logo → `#1fab89`; mobile hamburger → slide-in menu); 2) Hero text band (white, ~450px, centered h1 64px/900); 3) Photo band
  (`height: 100vh; min-height: 755px`, `background-image` cover, EMPTY); 4) Services (eyebrow + h2 + three `service-29191` icon-left cards); 5) Testimonials (`bg-dark #343a40`, owl carousel of four
  `media-29191` slides: blockquote + 60px avatar + "by <Name>" + role, 10px
  dots); 6) Office Gallery (eyebrow + h2 + paragraph + six `col-md-4`
  photos edge-to-edge); 7) Footer (`bg-primary #1fab89`: wordmark +
  Contact Info / Nav Links / Navigation columns); 8) Bottom bar (green,
  centered copyright).
- **Icons (source eticons/icomoon → lucide-react):** Wrench
  (Consultation), Lightbulb (Innovative Ideas), MessageCircle (24/7
  Support); mobile Menu/X. Footer icons: none (plain text links).
- **Images (recreation: `https://picsum.photos/seed/meridian-<n>/<w>/<h>`):**
  hero photo band `meridian-team` 1600×900 (full-bleed, cover), gallery 6
  photos `meridian-office-1..6` 800×600, testimonial avatars
  `meridian-client-1..4` 120×120. No source assets copied.

## Design tokens (extracted from the source stylesheet + computed render)

- Fonts (Google Fonts `<link>` in `src/app/layout.tsx`): **Poppins**
  400/600/700/900 — nav, logo, eyebrows, headings (h1 64px/900, h2
  32px/700, h3 20px/900), blockquote (20px), footer; **Source Serif Pro**
  300/400 — body copy only (16px/300). Body line-height 1.7.
- Brand — **`#1fab89`** (teal-green): eyebrow, active/sticky logo, footer
  bg.
- Dark surface: testimonial section **`#343a40`** (only dark section).
- Neutrals: page/hero `#fff`; body text **`#6c7b95`** (slate); headings
  `#000`; nav links `black/70` (hover `#000`); service glyphs **`#d1d1d1`**;
  testimonial underline `white/50`; footer links `white/50` → white hover.
- Sticky nav: transparent → white + shadow `4px 0 20px -5px
rgba(0,0,0,0.2)`; logo black → brand green.
- Eyebrow utility (`.heading-caps` → `@utility eyebrow`): 13px/700,
  uppercase, `letter-spacing: .2rem`, `#1fab89`.
- Buttons: **none used on the page** — never add CTAs.
- Testimonials: blockquote Poppins 20px white, 40×3px white-50% underline;
  avatar 60px circle; dots 10px.
- Photo band `height: 100vh; min-height: 755px`; gallery 3-up
  edge-to-edge (2-up on mobile).
- Footer: bg `#1fab89`; headings white 16px uppercase; copyright bar
  centered, `white/70`.

## Requirements

### Requirement: Navbar

The system SHALL render a transparent navbar over the hero with the brand
and section links, turning solid white when sticky.

#### Scenario: Desktop navbar

- **GIVEN** the Meridian page is rendered on a desktop viewport
- **WHEN** the top of the page is displayed
- **THEN** the navbar SHALL be transparent and fixed at the top of the page
- **AND** the brand "Meridian" SHALL sit on the left in Poppins uppercase
  black
- **AND** text links SHALL read: Home (active), About, Services, Blog,
  Contact — Poppins, `black/70`, hover `#000`
- **AND** there SHALL be NO call-to-action button in the navbar

#### Scenario: Sticky navbar

- **GIVEN** the page is scrolled past the hero
- **WHEN** the navbar becomes sticky
- **THEN** it SHALL get a solid white background with a soft shadow
  (`4px 0 20px -5px rgba(0,0,0,0.2)`)
- **AND** the brand SHALL turn brand green `#1fab89`

#### Scenario: Mobile navbar

- **GIVEN** a narrow viewport (≤1024px)
- **WHEN** the page is rendered
- **THEN** the navbar SHALL show the brand plus a hamburger toggler that
  opens a slide-in mobile menu (backdrop + close button + the same links),
  exposing an `aria-expanded` state

### Requirement: Hero text band

The system SHALL render a white hero band with a large black headline.

#### Scenario: Hero headline

- **GIVEN** the hero area is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show a white band (min-height 420px on desktop) with
  the headline "We are consulting agency based in New York City" centered
  (Poppins 64px/900, black)
- **AND** the band SHALL contain no image and no button — text only

### Requirement: Photo band

The system SHALL render a full-screen photo band directly below the hero
text.

#### Scenario: Full-bleed photo

- **GIVEN** the section below the hero headline is displayed
- **WHEN** it is inspected
- **THEN** it SHALL be an empty band filling the viewport
  (`height: 100vh; min-height: 755px`)
- **AND** it SHALL show a single full-bleed cover background image (the
  team photo, picsum placeholder) with no text content

### Requirement: Services

The system SHALL render a services section with an eyebrow label, a
headline and three icon cards.

#### Scenario: Service cards

- **GIVEN** the "Services" section is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show the green uppercase eyebrow "Services" (13px,
  letter-spacing .2rem) with a black Poppins 32px/700 headline beside it
- **AND** a responsive 3-column row of THREE cards, each with a large
  light-gray icon (`#d1d1d1`, 4rem), a Poppins 20px/900 heading and a
  Source Serif Pro 300 slate `#6c7b95` paragraph
- **AND** the three items SHALL be: Consultation, Innovative Ideas, 24/7
  Support — with DISTINCT paragraphs (the source repeats the same lorem on
  all three)

### Requirement: Testimonials carousel

The system SHALL render a dark section with a carousel of review slides.

#### Scenario: Testimonial slides

- **GIVEN** the testimonials section is displayed
- **WHEN** it is inspected
- **THEN** it SHALL sit on a dark `#343a40` background
- **AND** a carousel SHALL cycle FOUR slides, each with a Poppins 20px
  white quote blockquote (underline accent 40×3px `white/50` below), a
  circular 60px avatar, and an attribution line ("by <Name>" + role)
- **AND** quotes AND author names SHALL be distinct per slide
- **AND** the carousel SHALL show 10px dots (with `aria-current` on the
  active dot) and advance automatically every five seconds

### Requirement: Office Gallery

The system SHALL render a gallery section with an eyebrow label, headline,
paragraph and a six-photo grid.

#### Scenario: Gallery grid

- **GIVEN** the "Office Gallery" section is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show the green uppercase eyebrow "Office Gallery" with
  a black Poppins 32px/700 headline and a slate paragraph
- **AND** an edge-to-edge 3-column grid (no gutters) of SIX photos SHALL
  sit below, each filling its column
- **AND** on mobile the grid SHALL collapse to 2 columns responsively

### Requirement: Footer

The system SHALL render a brand-green footer with the logo, three link
columns and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** it is inspected
- **THEN** it SHALL sit on a solid brand-green `#1fab89` background
- **AND** the left column SHALL show the "Meridian" wordmark (Poppins
  uppercase bold, white)
- **AND** three link columns SHALL show white 16px uppercase headings:
  (1) Contact Info — Contact Us / hello@mydomain.com / +1 829 2293 382 /
  Support; (2) Nav Links — Home / Blog / Services / About Us;
  (3) Navigation — Home / Blog / Services / About Us (links white/50,
  hover white)
- **AND** a centered copyright line SHALL sit in the green bottom bar —
  "Copyright © <year> All rights reserved | made with ♥ by Component Dock"
  with the credit linking to `https://www.componentdock.com/` — no source
  attribution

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
under `apps/meridian/` may contain the source site's name, a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the PR; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/meridian/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (React twin → this app)

1. `index.html` entry + `document.title` effect collapse into
   `src/app/layout.tsx` (`metadata` export: title "Meridian — Business
   Consulting", description from the twin's `<meta name="description">`;
   Google Fonts `<link>`s for Poppins + Source Serif Pro live in the
   layout `<head>`) and `src/app/page.tsx` (the twin's `App` body, minus
   the title effect).
2. `src/index.css` → `src/app/globals.css`, gaining the
   conventions-required `@source '../..'` and
   `@source '../../../../packages/ui/src'` lines; `@theme` tokens, the
   class-based `@custom-variant dark` and the `@utility eyebrow` rule
   KEPT 1:1 from the twin.
3. `App.tsx` → `src/app/page.tsx` (server component; section order
   Navbar → HeroText → PhotoBand → Services → Testimonials → Gallery →
   Footer unchanged).
4. Client boundary: `'use client'` on exactly 2 files — `Navbar` (scroll
   listener + mobile menu state) and `Testimonials` (slide index +
   autoplay interval). `HeroText`, `PhotoBand`, `Services`, `Gallery`,
   `Footer`, `data.ts`, `page` and `layout` stay server components
   (footer year renders once at build).
5. `cn` ui import swap: `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (Navbar, Testimonials — the twin's only ui
   imports).
6. React-router/Vite APIs: none present in the twin (plain `<a>` hash
   anchors, no `import.meta`, no `injectUiSource`) — nothing to convert
   beyond dropping `main.tsx`/`vite.config.ts`/`vitest.config.ts`'s Vite
   bits; `vitest.config.ts` keeps the app-level `oxc: { jsx: { runtime:
'automatic' } }` override (the tsconfig `jsx: preserve`).
7. `App.test.tsx` → `page.test.tsx` (the `document.title` assertion moves
   out; main landmark, "Meridian home" links, h1, "Office team" region,
   both h2s, "Consultation" h3, "by John Freeman" and the heading-order
   check keep) + `layout.test.tsx` (title / description / Poppins +
   Source Serif Pro stylesheet / `lang`).
8. `test/setup.ts` is the Next-minimal jest-dom line (no storage polyfill
   needed — no `localStorage` in this app).
9. Plain `<img>` and CSS `background-image` (no `next/image`, static
   export keeps `images: { unoptimized: true }`).
10. No deploy config (open decision carried in PIPELINE.md); package name
    `@free-nextjs-templates/meridian`, workspace registered in
    `package-lock.json`.

## Verification checklist

- [x] `apps/meridian` scaffolded from the Next reference app; package
      renamed `@free-nextjs-templates/meridian`; workspace registered in
      `package-lock.json` via `npm install` (npm-managed repo)
- [x] `src/app/layout.tsx` loads Poppins + Source Serif Pro via Google
      Fonts `<link>`; metadata title "Meridian — Business Consulting"
- [x] `src/app/globals.css` `@theme` tokens: `--color-brand: #1fab89`,
      `--color-ink: #6c7b95`, `--color-charcoal: #343a40`,
      `--color-icon: #d1d1d1`; `--font-sans: 'Poppins'`,
      `--font-serif: 'Source Serif Pro'`; `@utility eyebrow` (13px,
      uppercase, ls .2rem, brand green); conventions `@source` lines +
      the twin's `@custom-variant dark` KEPT
- [x] Components (one per section, colocated Vitest tests, 100%
      coverage): Navbar (transparent → sticky white, brand, 5 links,
      mobile hamburger + slide-in menu, aria-expanded), HeroText (white
      band, h1 64px/900), PhotoBand (100vh cover image, no content),
      Services (eyebrow + h2 + 3 icon cards), Testimonials (dark
      carousel, 4 distinct slides, dots, 5s autoplay), Gallery (eyebrow +
      h2 + paragraph + 6-photo grid), Footer (logo + 3 columns + bottom
      bar)
- [x] `src/app/page.tsx` composes sections in the DOM order above
      (Navbar → HeroText → PhotoBand → Services → Testimonials → Gallery
      → Footer)
- [x] All images `https://picsum.photos/seed/meridian-<n>/<w>/<h>` (photo
      band `meridian-team` 1600×900, gallery `meridian-office-1..6`
      800×600, avatars `meridian-client-1..4` 120×120); no source assets
      copied; service icons from lucide-react (Wrench, Lightbulb,
      MessageCircle)
- [x] NO buttons/CTAs anywhere except the navbar hamburger and the
      testimonial dots (matches source: no call-to-action buttons); nav +
      footer are plain text links
- [x] `bash scripts/verify-app.sh meridian` passes (typecheck + lint +
      vitest 100% + static-export build)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
