# Template: Persona (Personal Branding Website Template)

## Purpose

Persona is a single-page personal branding website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib "Personal Wordpress Themes" category design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router with static
export + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Personal Wordpress Themes" (category item).
  TEMPLATES.md has **FIVE** copies of this item (Blog line 283, Creative line
  1563, Personal line 2499, Portfolio line 2627, Seo line 2869 — mark all five
  `[x]` when done).
- **Source link behavior:** `https://colorlib.com/wp/template/personal-wordpress-themes/`
  does NOT resolve to a demo — it 301-redirects to the ColorLib roundup
  article `https://colorlib.com/wp/personal-branding-wordpress-theme/`
  ("19 Best Personal Branding WordPress Themes For Personal Websites 2026",
  author Aigars Silkalns, category "Theme Collections", 0 comments).
- **Preview URL:** `https://preview.colorlib.com/theme/personal-wordpress-themes/`
  returns HTTP 404 "Not Found" and the slug is absent from
  `preview.colorlib.com/assets/js/products.js` (preview map). This item is a
  category page, not a demo-hosting template — per the replication fallback
  rule, the **screenshot is the primary visual reference** and the live
  roundup page provides the page structure + tokens.
- **Screenshot:** `personal-website-templates.jpg` (1200×938) shows the
  hero/landing section of a personal WordPress theme demo:
  - transparent fixed navbar: wordmark branding left; uppercase menu right
    separated by bullet dots —
    `HOME • SERVICES • PROJECTS • CLIENTS • EXPERIENCE • CONTACT`;
  - full-bleed, softly blurred bokeh background photo;
  - centered 3-line bold white sans-serif headline:
    "Personal Website / WordPress / Themes";
  - below the headline a small white rounded pill CTA with dark text;
  - a fixed vertical dark (near-black/navy) toolbar on the left edge with
    white icons top→bottom: price tag, home, share, download, plus.
  - Palette: white text over a muted cool-toned photo, dark near-black
    sidebar, white pill CTA.
- **Live page structure (from the roundup article DOM, HTTP 200):** header
  with logo + main menu → breadcrumb → article: h1 title, meta line → intro
  paragraph → h2 "Best Personal Branding WordPress Themes" → **numbered theme
  entries 1–19**, each = number + name + description paragraph + accent
  "Download this template" button → comment form → footer. The 19 entries
  are premium marketplace themes; the recreation does NOT ship them — the
  list is repurposed as the Projects/Showcase section content (see
  Recreation decisions).
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/persona`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** Header (fixed
  transparent nav) → main (Hero + floating ActionBar → Services → Projects →
  Clients → Experience → Contact) → Footer.
- **Design tokens extracted from the twin's `index.css`:**
  - Accent blue **`#1a73e8`** (links, CTA buttons, focus rings, hovers) with
    dark shade `#1557b0` (accent-dark / primary-700).
  - Dark navy **`#1c1e26`** (floating action bar, footer, scrolled header).
  - Ink **`#111827`** (headings) · body **`#374151`** · meta **`#4b5563`**.
  - Light backgrounds **`#f8fafc`** (mist) / **`#f0f4ff`** (frost).
  - Font: **system sans-serif stack** (no webfont import), body lh 1.6;
    nav 12px uppercase, letter-spacing 1px.
  - Hero CTA pill: white bg, dark text, radius 999px, hover → accent.
  - Accent button: solid `#1a73e8`, white text, radius ~4px (shared `Button`
    renders via `--color-primary-600: #1a73e8`).
  - Section rhythm: `py-24 lg:py-28`, container `max-w-6xl`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/persona-<n>/<w>/<h>`), hero photo blurred
  (`scale-110 blur-sm`) for the bokeh look; icons → lucide-react (Menu, X,
  ArrowRight, Tag, Home, Share2, Download, Plus, Palette, PenTool, Sparkles,
  Mail, Phone, MapPin, Heart); no copied assets. Brand name "Persona"
  replaces the demo's source brand. The rounded "Leave a Reply" comment form
  from the article is NOT recreated — the Contact section (name/email/
  message form + info) covers interactivity. The floating action bar is
  decorative but interactive (aria-labels + titles), hidden below `lg`.

Persona lives in `apps/persona` and uses shared components from `packages/ui`
(Button, cn).

## Requirements

### Requirement: Fixed transparent header

The system SHALL render a fixed header over the hero: brand name on the left
and an uppercase dot-separated menu on the right, which gains a translucent
dark background after scrolling.

#### Scenario: Header content

- **GIVEN** the Persona page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the wordmark "Persona" on the left in white
- **AND** it SHALL show the uppercase links Home, Services, Projects,
  Clients, Experience, and Contact on the right, separated by "•" bullet
  dots
- **AND** each link SHALL scroll to its section

#### Scenario: Scroll behavior

- **GIVEN** the page is scrolled past the hero
- **WHEN** the header sticks to the top
- **THEN** it SHALL get a translucent dark background (blur) and keep white
  text

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** the menu SHALL list every nav link
- **AND** the user SHALL be able to close it (link click or the labelled
  toggle button)

### Requirement: Blurred hero with stacked headline

The system SHALL render a full-bleed hero with a blurred background photo, a
centered three-line bold white headline, and a white pill CTA.

#### Scenario: Hero content

- **GIVEN** the hero section is rendered
- **WHEN** it is displayed
- **THEN** it SHALL show a full-bleed blurred background photo
- **AND** it SHALL show a centered three-line bold white headline
  ("Personal Website" / "WordPress" / "Themes", 3 stacked lines)
- **AND** it SHALL show a white pill-shaped CTA with dark text ("Say
  hello")

#### Scenario: Hero CTA

- **GIVEN** the hero CTA is displayed
- **WHEN** the user clicks it
- **THEN** the page SHALL scroll to the contact section
- **AND** hovering the pill SHALL fill it with the accent color `#1a73e8`
  with white text

### Requirement: Floating action bar

The system SHALL render a fixed vertical dark action bar on the left edge
with icon buttons.

#### Scenario: Action bar content

- **GIVEN** the page is rendered on a desktop screen
- **WHEN** the left edge is displayed
- **THEN** it SHALL show a vertical dark-navy bar with white icon buttons
  (price tag, home, share, download, plus)
- **AND** each button SHALL have an accessible name (aria-label/tooltip)
- **AND** the bar SHALL be hidden on small screens

### Requirement: Services section

The system SHALL render a services section with three cards describing the
personal-branding offer.

#### Scenario: Services cards

- **GIVEN** the services section is displayed
- **WHEN** the cards are rendered
- **THEN** they SHALL appear in a three-column grid
- **AND** each card SHALL show an icon, a title (Brand Identity, Web
  Design, Personal Branding), and a short description
- **AND** the section SHALL carry the heading "Services"

### Requirement: Projects showcase

The system SHALL render a numbered showcase grid of six project cards, each
with a number, name, description, and an accent CTA button.

#### Scenario: Showcase grid

- **GIVEN** the projects section is displayed
- **WHEN** the cards are rendered
- **THEN** they SHALL appear in a two-column grid numbered 01–06
- **AND** each card SHALL show its number, a project name ("Branding for
  Creatives", "Freelancer Portfolio", "Photography Site", "Agency Website",
  "Consultant Resume", "Artist Showcase"), a one-line description, and a
  "Download template" accent button
- **AND** the section SHALL carry the heading "Projects"

#### Scenario: Card CTA hover

- **GIVEN** a showcase card is displayed
- **WHEN** the user hovers its CTA button
- **THEN** the button SHALL darken to a darker accent shade

### Requirement: Clients strip

The system SHALL render a client logo strip.

#### Scenario: Logo strip

- **GIVEN** the clients section is displayed
- **WHEN** the logos are rendered
- **THEN** they SHALL appear as a row of six grayscale seeded placeholder
  logos that un-grayscale on hover
- **AND** the section SHALL carry the heading "Clients"

### Requirement: Experience timeline

The system SHALL render a vertical experience timeline.

#### Scenario: Timeline entries

- **GIVEN** the experience section is displayed
- **WHEN** the timeline is rendered
- **THEN** it SHALL show four entries, each with a period ("2022 —
  Present"), a role, and a company
- **AND** entries SHALL be ordered newest first with a connecting accent
  line and dot markers

### Requirement: Contact section

The system SHALL render a contact section with a validated form and contact
details.

#### Scenario: Contact form

- **GIVEN** the contact section is displayed
- **WHEN** the user submits the form with a valid name, email, and message
- **THEN** the form SHALL be replaced by a `role="status"` success state
- **AND** submitting with an invalid email or empty fields SHALL show a
  `role="alert"` validation error and block submission

#### Scenario: Contact details

- **GIVEN** the contact section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Contact" and contact details (email,
  phone, location) next to the form

### Requirement: Footer

The system SHALL render a dark footer with a copyright line and a Component
Dock credit link.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Persona" wordmark, the six nav links, and a
  copyright line with a heart and the Component Dock credit
- **AND** the footer background SHALL be the dark navy `#1c1e26`

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/persona/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
the source template's slug, or the source demo's brand name — code,
comments, CSS, markup, metadata and filenames included. Provenance lives
only in this spec, `TEMPLATES.md` and the commit text; where the source
paints its own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/persona/` is inspected
- **THEN** none SHALL contain the source site's name, domain, slug or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Persona — Personal Branding Website
   Template", description from the twin's `index.html` with "React" →
   "Next.js"); asserted by `layout.test.tsx` instead of `App.test.tsx`'s
   `document.title`.
2. No Google Fonts: the twin imports no webfont, so the root layout carries
   no font `<link>` — `layout.test.tsx` asserts `metadata` + `lang="en"`
   only; the system sans stack comes from `@theme --font-sans`.
3. Vite `src/index.css` → `src/app/globals.css` with `@import
'tailwindcss'` + `@source` for the app root and `packages/ui/src`, the
   twin's `@custom-variant dark`, `@theme` tokens 1:1 (accent `#1a73e8`,
   accent-dark `#1557b0`, navy `#1c1e26`, ink `#111827`, body `#374151`,
   meta `#4b5563`, mist `#f8fafc`, frost `#f0f4ff`, the full primary scale,
   system `--font-sans`) and the `@layer base` rules (smooth scroll, white
   bg, `#374151`, lh 1.6).
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → `Header` → `main` (Hero [+ ActionBar] →
   Services → Projects → Clients → Experience → Contact) → `Footer`. All
   `href="#..."` anchors stay plain `<a>` (no router).
5. `'use client'` on exactly 2 files — `Header` (scroll + mobile menu
   state) and `Contact` (form state + `useId`); `page`, `layout`, `Hero`,
   `ActionBar`, `Services`, `Projects`, `Clients`, `Experience`, `Footer`
   stay server components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button` in
   `Projects`/`Contact`, `cn` in `Header`).
7. Tests: `App.test.tsx` splits into `layout.test.tsx` (metadata + lang)
   and `page.test.tsx` (composition/landmark/order assertions, action-bar
   inside the hero region, plus a shell-class check); the 9 component test
   files port 1:1.
8. Build gate: `npm run build` runs `next build` with static export
   (`output: 'export'`), verified by `scripts/verify-app.sh persona`.
9. Package name `@free-react-templates/persona` →
   `@free-nextjs-templates/persona`; no react-router anywhere; no
   `injectUiSource` plugin (the `@source` lines replace it).
10. Static export constraints: no server-only APIs, no dynamic routes;
    images are plain `<img>` with `images.unoptimized: true`.

## Verification checklist

- [ ] `npx openspec validate --specs` passes for this spec
- [ ] App typechecks (`npx tsc --noEmit`)
- [ ] Lint clean (`npx eslint .` → 0 errors)
- [ ] Tests at 100% coverage (lines/functions/branches/statements) for the
      app
- [ ] Build succeeds (`npm run build -w @free-nextjs-templates/persona`,
      static export produces `out/index.html`)
- [ ] Section order matches the React twin 1:1 (Header → Hero + ActionBar →
      Services → Projects → Clients → Experience → Contact → Footer)
- [ ] Design tokens from the twin used in `@theme` (accent #1a73e8, navy
      #1c1e26, ink #111827, body #374151, meta #4b5563, mist #f8fafc,
      frost #f0f4ff, primary scale, system sans)
- [ ] Header: fixed transparent, dot-separated uppercase menu, blurred
      navy scroll state, mobile dialog listing all six links
- [ ] Hero: blurred full-bleed photo, 3-line bold white headline, white
      pill CTA → #contact; left action bar desktop-only with 5 labelled
      buttons
- [ ] Services 3-col grid, Projects numbered 01–06 grid with accent CTAs,
      Clients grayscale strip, Experience timeline, Contact validated form
      with `role="status"` success / `role="alert"` error
- [ ] Footer dark navy `#1c1e26` with wordmark, 6 links, heart copyright +
      Component Dock link
- [ ] `'use client'` on exactly 2 files; `page`/`layout` are server
      components
- [ ] No ColorLib/source-slug strings anywhere under `apps/persona/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [ ] TEMPLATES.md: all five Personal Wordpress Themes rows (Blog 283,
      Creative 1563, Personal 2499, Portfolio 2627, Seo 2869) marked `[x]`
