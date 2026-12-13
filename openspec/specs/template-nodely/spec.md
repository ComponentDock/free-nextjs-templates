# Template: Nodely (App landing page)

## Purpose

Nodely is a single-page **app / networking landing** in the
free-nextjs-templates monorepo: a Next.js App Router recreation of the ColorLib
free "Ecobit" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js 16 (App Router,
`output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript. The app ships as
**Nodely** (`apps/nodely`) — the assigned name from the React pipeline; the
source design's own name is never reused as the app folder, package or brand.

The page is a classic product one-pager: a sticky navbar with a light/dark
toggle and a "Sign up" pill, a two-column hero ("Building Networks For
People" + seeded dashboard photo), three feature tiles, two alternating
split sections, a four-plan pricing grid, a three-quote review carousel, a
subscribe band with an email form, a five-name client strip, and a
three-column footer with inverted social tiles and the Component Dock credit.

This app is ported section-for-section from the React pipeline's finished app
at `/root/free-react-templates/apps/nodely` (layout, copy, colors, fonts,
responsive behaviour, dark-mode behaviour), converting its Vite idioms to
Next.js App Router conventions: the Vite `index.html` entry (Google Fonts
`<link>`) → `app/layout.tsx` (`metadata` export + `<head>` font links); the
`App` component's `document.title` effect → the same `metadata` export;
`main.tsx`/`App` → `app/page.tsx`; plain anchor links (`#section`) stay
`<a>` tags (static export, no router navigation needed). The stateful
components (`Navbar`, `Reviews`, `Subscribe`) are `'use client'`; `Hero`,
`Features`, `About`, `Opportunity`, `Pricing`, `Clients`, `Footer` and
`SocialLinks` stay server components.

### Naming

The source design is called "Ecobit"; this recreation ships as **Nodely**
(`apps/nodely`, `@free-nextjs-templates/nodely`) so the app folder, package
and brand never reuse the source name. Provenance (the source name and its
domain) appears only here, in `TEMPLATES.md` and in the commit/PR text. The
brand, the copyright line, the document title and every identity string say
**Nodely**.

## Design reference (replication findings)

- **Original:** ColorLib "Ecobit" — app / networking landing page
  (source: https://colorlib.com/wp/template/ecobit/).
- **Live preview:** `https://preview.colorlib.com/theme/ecobit/` is the
  secondary reference; the React pipeline analyzed it first (full rendered
  DOM + its stylesheet), so this port follows the React app as primary
  reference. The TEMPLATES.md screenshot (`ecobit-free-template.jpg`) matches
  that reconstruction.
- **Structure (1:1, section order):** Navbar (`main_menu`) → Hero
  (`banner_part`) → Feature tiles (`use_sasu`) → Split (`about_us`) →
  Split (`about_us right_time`) → Pricing (`pricing_part`) → Reviews
  (`review_part`) → Subscribe (`subscribe_part`) → Clients (`client_logo`)
  → Footer (`footer_part`).
- **Design tokens (from the React app's stylesheet, which follows the
  original):**
  - Brand **orange** ramp — `--color-primary-600: #ff4800` (buttons,
    accents, the hero's "For People" span, prices, icons) down to
    `primary-700/800/900` (`#d63c00` / `#a82f00` / `#7a2200`) and up to the
    `primary-50…400` tints.
  - Grounds: `--color-paper: #f9f9ff` (hero, feature tiles, pricing),
    `--color-mist: #f0e9ff` (about, subscribe), `--color-fog: #f7f7f7`
    (footer), `--color-ink: #182028` (headings), `--color-body: #888888`
    (body text).
  - Accents (defined for parity with the reference): `aqua #4cd3e3`,
    `skyblue #38a4ff`, `violet #7c32ff`, `sun #f4e700`.
  - Type: **Barlow Semi Condensed** (body + headings, `--font-sans`) +
    **Rajdhani** (blurbs, subtext, buttons, `--font-accent`), loaded from
    Google Fonts via `<link>` in `layout.tsx`. Class-based dark mode
    (`@custom-variant dark`), toggled by the navbar button flipping `.dark`
    on `<html>`.
- **Placeholder imagery (unchanged from the React port):** seeded
  `picsum.photos` photographs — `nodely-hero/640/720`,
  `nodely-about/640/480`, `nodely-opportunity/640/480`. Icons are
  `lucide-react` glyphs plus the inline-SVG social paths in `SocialLinks`.

## Requirements

### Requirement 1: Root layout, metadata and fonts

The app SHALL render a root layout with `<html lang="en">`, the `metadata`
export carrying the document title **"Nodely — App Landing Template"** and a
description, and the Google Fonts stylesheet for **Barlow Semi Condensed
(400;500;600;700)** and **Rajdhani (500;600;700)** linked in `<head>`
together with the two preconnects.

#### Scenario: Visitor loads the page

- **GIVEN** the static export has loaded
- **WHEN** the document is inspected
- **THEN** `<html lang="en">` wraps the body and the title reads
  "Nodely — App Landing Template"
- **AND** the head carries the `fonts.googleapis.com` stylesheet whose URL
  contains `Barlow+Semi+Condensed:wght@400;500;600;700` and
  `Rajdhani:wght@500;600;700`
- **AND** the head carries both preconnect hints (`fonts.googleapis.com` and
  `fonts.gstatic.com` with `crossorigin`)

#### Scenario: Layout composes its children

- **GIVEN** any content is passed to the root layout
- **WHEN** the layout renders
- **THEN** the content appears inside `<body>` and nowhere else

### Requirement 2: Navbar and dark-mode toggle

The app SHALL render a `<header>` (landmark `banner`) containing the
**Nodely** wordmark link to `#home`, four in-page navigation links (Home,
Features, Pricing, Contact) visible from `lg`, a "Sign up" pill link to
`#contact`, and a light/dark toggle button that flips the `dark` class on
`document.documentElement`. The toggle SHALL clean up the class on unmount.

#### Scenario: Visitor inspects the navbar

- **GIVEN** the page is rendered
- **WHEN** the header is inspected
- **THEN** the `Nodely` wordmark link targets `#home`
- **AND** the four nav links (Home, Features, Pricing, Contact) are present
- **AND** a `Sign up` link targets `#contact` and the toggle button's
  accessible name is "Switch to dark mode" while light mode is active

#### Scenario: Visitor toggles dark mode

- **GIVEN** the page is in light mode
- **WHEN** the toggle is activated
- **THEN** `<html>` carries the `dark` class and the button's accessible name
  becomes "Switch to light mode"
- **AND** activating it again removes the class and restores the original
  name
- **AND** unmounting the navbar removes the class (cleanup effect)

### Requirement 3: Hero

The app SHALL render the hero section (`id="home"`) on the `paper` ground:
the level-1 heading "Building Networks For People" with "For People" in
`primary-600`, the lorem lede in `font-accent`, the "Try for free" pill
link to `#features`, and the seeded 640×720 dashboard photograph with a
descriptive alt.

#### Scenario: Visitor lands on the hero

- **GIVEN** the page is rendered
- **WHEN** the hero is inspected
- **THEN** exactly one `h1` exists and matches /Building Networks For People/
- **AND** the "Try for free" link targets `#features`
- **AND** the image carries the alt "Nodely app dashboard preview" and the
  seeded `nodely-hero` picsum URL

### Requirement 4: Feature tiles

The app SHALL render the feature tiles section (`id="features"`,
`aria-label="Features"`) with three tiles — "Fully Secured" (ShieldCheck),
"Unique Design" (PenTool) and "A Volunteer" (HeartHandshake) — each a
`lucide-react` glyph in `primary-600` above a bold title and a `font-accent`
blurb on a `paper` card.

#### Scenario: Visitor reads the features

- **GIVEN** the page is rendered
- **WHEN** the feature tiles are inspected
- **THEN** the three `h3` titles are Fully Secured, Unique Design and A
  Volunteer
- **AND** each tile shows its blurb (bank-grade encryption / distinctive
  interface / community that gives back)

### Requirement 5: Split sections

The app SHALL render two split sections: `id="about"` ("Easy To Access
Social Media", seeded `nodely-about` photo on the left) and
`id="opportunity"` ("With efficiency to unlock more opportunities", seeded
`nodely-opportunity` photo ordered last at `lg`), each with a lorem blurb
and an outlined "Learn More" pill (→ `#features` and `#pricing`
respectively) on alternating `mist`/white grounds.

#### Scenario: Visitor reads the about split

- **GIVEN** the page is rendered
- **WHEN** the about section is inspected
- **THEN** the `h2` reads "Easy To Access Social Media"
- **AND** a "Learn More" link targets `#features`
- **AND** the image carries the alt "The Nodely social dashboard on a laptop"

#### Scenario: Visitor reads the opportunity split

- **GIVEN** the page is rendered
- **WHEN** the opportunity section is inspected
- **THEN** the `h2` reads "With efficiency to unlock more opportunities"
- **AND** a "Learn More" link targets `#pricing`
- **AND** the image carries the alt "Nodely analytics showing unlocked
  opportunities"

### Requirement 6: Pricing

The app SHALL render the pricing section (`id="pricing"`) with the "Simple
Pricing" heading, the lede, and four plan cards — Standard $50.00, Business
$50.00, Premium $60.00, Ultimate $80.00 — each listing the six shared
features (2GB Bandwidth, Two Account, 15GB Storage, Sale After Service, 3
Host Domain, 24/7 Support) with a Check glyph and a "Purchase Now" button.

#### Scenario: Visitor reads the pricing

- **GIVEN** the page is rendered
- **WHEN** the pricing section is inspected
- **THEN** the `h2` reads "Simple Pricing" and the four plan `h3` headings
  are Standard, Business, Premium and Ultimate
- **AND** the prices $50.00 (twice), $60.00 and $80.00 are present
- **AND** each of the six features appears once per plan and four
  "Purchase Now" buttons render

### Requirement 7: Reviews carousel

The app SHALL render the reviews section (`id="reviews"`,
`aria-label="Reviews"`) with one visible `figure` per index (attribution as
the figure's `aria-label`), prev/next arrow buttons and one dot per review
with `aria-current` on the active dot. The carousel SHALL cycle modulo the
review count.

#### Scenario: Visitor reads the first review

- **GIVEN** the page is rendered
- **WHEN** the reviews are inspected
- **THEN** exactly one figure is rendered, attributed to "Mitchel Jeferson"
  (CEO of softking) with the first quote
- **AND** the second review's text is not in the document

#### Scenario: Visitor pages through the reviews

- **GIVEN** the first review is shown
- **WHEN** `Next review` is activated
- **THEN** the figure now shows Olivia Bennett's quote
- **AND** `Previous review` returns to the first review
- **AND** activating the dot `Go to review 3` shows Daniel Reyes' quote

### Requirement 8: Subscribe band

The app SHALL render the subscribe band (`id="subscribe"`,
`aria-label="Subscribe"`) on the `mist` ground with the heading "Experience
the most simple way to manage business", the free-trial blurb, a labelled
(required, controlled) email input and a "Subscribe" submit button whose
handler `preventDefault`s.

#### Scenario: Visitor subscribes

- **GIVEN** the subscribe band is rendered
- **WHEN** an address is typed and `Subscribe` is activated
- **THEN** the input keeps the typed value and the page does not navigate
  (the submit handler calls `preventDefault`)

### Requirement 9: Clients strip

The app SHALL render a strip of client logo tiles (`aria-label="Client
logos"`) between the subscribe band and the footer with the five names
Hexlab, Vantage, Northwind, Pixelcraft and Orbital in a responsive
2/3/5-column grid, muted until hover.

#### Scenario: Visitor scans the strip

- **GIVEN** the page is rendered
- **WHEN** the clients strip is inspected
- **THEN** all five client names are present as text

### Requirement 10: Footer

The app SHALL render the footer (`id="contact"`, landmark `contentinfo`) on
the `fog` ground with three columns — "About Nodely" (blurb + inverted
social tiles), "Quick Links" (Home, Features, Pricing, Contact) and "My
Account" (Sign up, My Account, Login, Support, all → `#contact`) — over a
bottom bar with the copyright line and the "Made with ♥ by Nodely" line, and
the **Component Dock** credit linking `https://www.componentdock.com/`.

#### Scenario: Visitor reads the footer

- **GIVEN** the page is rendered
- **WHEN** the footer is inspected
- **THEN** the three column headings (About Nodely / Quick Links / My
  Account) are present with their links
- **AND** the social links GitHub, X and LinkedIn render as inverted tiles
- **AND** the copyright line matches /Copyright © \d{4} Nodely/
- **AND** a link to `https://www.componentdock.com/` branded "Component
  Dock" is present

### Requirement 11: Page composition, anchors and provenance

The page SHALL compose the sections in the reference order inside a `<main>`
landmark, with exactly one `banner`, one `main`, one `contentinfo` and one
`h1`, and the document title carried by the layout's `metadata` export. Every
in-page `#fragment` link SHALL resolve to an element that exists. No
source-site or source-design-name string SHALL appear anywhere under
`apps/nodely` (sources, configs, tests and the static export included).

#### Scenario: Visitor uses the navigation

- **GIVEN** the page is rendered
- **WHEN** every `a[href^="#"]` is checked
- **THEN** each fragment resolves to an existing element and no `href="#"`
  exists
- **AND** the section ids are home, features, about, opportunity, pricing,
  reviews and subscribe (plus the `#contact` footer)

#### Scenario: Provenance audit

- **GIVEN** the repository is inspected
- **WHEN** `apps/nodely` is grepped (excluding `out/`, `.next/`,
  `node_modules/`) for the source-site domain and the source design's name
- **THEN** zero matches are found
- **AND** the footer credit and the `Nodely` brand are present in the
  exported `out/index.html`

## Deliberate deviations from the reference

1. **Title effect → `metadata` export.** The React app sets
   `document.title` from an `App` effect; the Next.js port exports `metadata`
   from `layout.tsx` (static export renders it into the HTML head).
2. **`index.html` → App Router.** The Vite entry's font `<link>` tags move
   into `layout.tsx`'s `<head>`; `main.tsx`/`App` become `page.tsx`. Fonts
   load from Google Fonts via `<link>` rather than `next/font` because its
   bundler-only loader does not run under vitest.
3. **Dark mode is kept.** The reference's class-based dark mode survives:
   `@custom-variant dark` in `globals.css` plus the client `Navbar` toggle.
   The static export ships the light state (`<html>` has no class
   server-side) and hydration agrees, since the component's initial state is
   `false`.
4. **Copyright year.** The footer renders `new Date().getFullYear()`; under
   static export the year is computed at build time (the same treatment as
   the React pipeline's other ports).
5. **Placeholder imagery.** All photographs are the seeded `picsum.photos`
   URLs listed above; no asset is copied from the source site.
6. **Icons.** `lucide-react` supplies Moon, Sun, ShieldCheck, PenTool,
   HeartHandshake, Check and the carousel chevrons/quote; the three social
   marks remain the inline SVG paths from the React port.
7. **No invented behaviour.** The subscribe form stays a
   `preventDefault`-on-submit controlled input with no validation layer (no
   zod) — the reference has none, and inventing one would diverge from the
   design. The `tel:`-style or external links are not applicable here: the
   React port's anchors are all in-page fragments.
8. **Provenance strings.** The source-site domain and the source design's
   name are absent from `apps/nodely` entirely (grep-enforced); provenance
   lives in this spec, `TEMPLATES.md` and the commit text.

## Verification checklist

- [x] Spec validates: `npx openspec validate --specs` prints
      `✓ spec/template-nodely`
- [x] `apps/nodely` scaffolded with the monorepo stack, package
      `@free-nextjs-templates/nodely`, `next.config.mjs` with
      `output: 'export'`, no deploy/CNAME config (deploy target undecided —
      recorded in PIPELINE.md)
- [x] Tokens: `primary` orange ramp with `#ff4800` as the brand,
      `paper #f9f9ff`, `mist #f0e9ff`, `fog #f7f7f7`, `ink #182028`,
      `body #888888`, plus `aqua`/`skyblue`/`violet`/`sun` accents
- [x] Fonts: **Barlow Semi Condensed 400–700** (`font-sans`) + **Rajdhani
      500–700** (`font-accent`) via `<link>` in `layout.tsx`, preconnects
      present
- [x] Dark mode: `@custom-variant dark`, `.dark` toggled on
      `document.documentElement` by the client `Navbar`, cleanup on unmount
- [x] Navbar: wordmark → `#home`, four links from `lg`, `Sign up` pill →
      `#contact`, toggle with swapping accessible name
- [x] Hero: `paper` ground, one `h1` "Building Networks For People", lede,
      "Try for free" → `#features`, seeded 640×720 photo with descriptive
      alt
- [x] Features: three tiles (Fully Secured / Unique Design / A Volunteer)
      with lucide glyphs and blurbs
- [x] Splits: `#about` and `#opportunity` with headings, blurbs, outlined
      "Learn More" pills and seeded photos with descriptive alts
- [x] Pricing: four plans with prices, six shared features each, four
      "Purchase Now" buttons
- [x] Reviews: three quotes, one figure visible at a time, arrows + dots
      with `aria-current`, modulo cycling
- [x] Subscribe: heading, blurb, labelled required email input, controlled
      value, `preventDefault` on submit
- [x] Clients: five names in the responsive strip
- [x] Footer: three columns, inverted social tiles, copyright line,
      `Component Dock` link to `https://www.componentdock.com/`
- [x] Composition: one `banner`/`main`/`contentinfo`/`h1`, all `#fragments`
      resolve, no `href="#"`
- [x] No source-site or source-design-name string under `apps/nodely`
      (sources, configs and `out/index.html` grep-checked)
- [x] `TEMPLATES.md` `Ecobit` rows flipped to `[x]` with the bookkeeping
      commit
- [x] `npx openspec validate --specs`, `bash scripts/verify-app.sh nodely`
      and the full repo gates are green
