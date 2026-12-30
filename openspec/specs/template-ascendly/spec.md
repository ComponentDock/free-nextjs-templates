# Template: Ascendly (Business Consulting Landing)

## Purpose

Ascendly is a single-page business/consulting landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Arcwork" design (source: https://colorlib.com/wp/template/arcwork/),
built under a DIFFERENT name (**Ascendly** — business-growth wordplay, single
lowercase word) per the monorepo naming mandate (never reuse the ColorLib
source name), with the monorepo stack: Next.js App Router (static export) +
React 19 + Tailwind CSS 4 + TypeScript.

The original is a clean, professional business-growth page with an indigo
(`#3b4eda`) accent on cream (`#fff6da`) split backgrounds: a split hero with a
typed headline ("Grow Up Your Business."), three cream feature cards
(Financial Analysis / Marketing Plans / Optimize Solutions), an "Our
Solutions" image row on a left-half cream band, a two-slide testimonial, a
bordered blog row, a cream "Let's work together" CTA band, and a white
four-part footer. Ascendly recreates that structure section-for-section with
matching layout, colors, typography, and content types (no ColorLib assets
copied).

> NAMING NOTE: the ColorLib source name "Arcwork" / slug `arcwork` is FORBIDDEN
> as the app name. **Ascendly** is the new name — no collision with `apps/`,
> `openspec/specs/` or TEMPLATES.md. Source slug + preview URL are recorded
> below.

## Design reference (replication findings)

- **Original:** ColorLib "Arcwork" — free business website template
  (source: https://colorlib.com/wp/template/arcwork/). Categories in
  TEMPLATES.md: **Bootstrap (345)**, **Business (954)** and **Portfolio
  (2580)** — THREE `- [ ] **Arcwork**` duplicate rows, all pointing at
  https://colorlib.com/wp/template/arcwork/ (claim flips line 345 `[~]` early;
  all three flip `[x]` together at bookkeeping — same duplicate-row pattern as
  `canvas`/`settle`).
- **Live preview DOM analyzed (verified in the React pipeline):**
  `https://preview.colorlib.com/theme/arcwork/` (HTTP 200, ~32KB) +
  stylesheet `css/style.css` (24KB, loaded after bootstrap + owl.carousel +
  aos + flaticon). The rendered DOM below is the reference; the TEMPLATES.md
  screenshot (`arcwork-free-template.jpg`) and a live browser check confirm
  the visual design (split white/cream hero, cream feature cards, royal-blue
  accents, Roboto sans typography, typed-word headline effect).
- **Section order (1:1):**
  1. Header (site navbar): logo "Ascendly" (uppercase, indigo) + nav links
     Home / About / Services / Blog / Contact. (Repo-standard Navbar chrome:
     dark-mode toggle as well.)
  2. Hero (`site-section-cover half-bg`, id `home-section`): split
     background — right 50% painted `#fff6da`, left white; centered column:
     h1 "Grow Up Your **Business**." (typed-words span cycles words
     Business/Startups/Organization with a blinking cursor; h1 = 4rem/2rem
     mobile, weight 900, brand-blue) + "View Our Services" CTA link.
  3. Features (`site-section` > row of 3 cards, middle card active):
     "Financial Analysis" / "Marketing Plans" / "Optimize Solutions" —
     giant faint indigo icon (`rgba(59,78,218,0.2)` at 7rem, absolute left),
     h2 heading in `#3b4eda` (18px), lorem blurb, "View Our Services" link.
     Card default: bg `#fff6da`, padding 40px; `.active`/hover: border 2px
     solid `#3b4eda`, bg transparent, icon slides right.
  4. Our Solutions (`site-section bg-left-half` + owl carousel): left 50%
     cream band (`:before` `#fff6da`, z-index -1); h2 "Our Solutions";
     row of 6 media cards (3 unique images repeated): image + h3 link
     (18px, weight 900) + 2px `#3b4eda` underline-on-hover.
  5. Testimonial (`site-section` + owl carousel): h2 "Testimonial"; 2 slides
     — image (40% width, cover) + quote text + author "— Craig Stephen".
  6. Blog (`site-section`): h2 "Blog" + "View All" link (float right); 3
     post cards — image, h2 title "Lorem ipsum dolor sit amet", "July 17,
     2019 by Admin", excerpt. Cards: border 2px solid `#3b4eda`, bg white,
     contents padding 20px.
  7. CTA band (`site-section bg-tertiary` = `#fff6da`): centered h2 "Let's
     work together to make your business growth dramatically." + "View Our
     Services" CTA link.
  8. Footer (white): logo "ASCENDLY" (uppercase 2rem weight 900) + row of 3
     link columns — "Contact Us" (Contact Us / hello@mydomain.com /
     +1 829 2293 382 / Support) and TWO identical columns (Home / Blog /
     Services / About Us — keep the duplication). Below: centered row of 5
     social icons (facebook, twitter, linkedin, instagram, skype — inline
     SVG brand icons) + copyright bar (reworded for Ascendly).
- **Design tokens extracted from `css/style.css` + live render:**
  - Brand color: **#3b4eda** (indigo/royal blue — headlines, logo, link
    hovers, active borders, carousel dots, underline bars).
  - Secondary: **#fff6da** (cream — hero right half, feature-card bg,
    left-half band, CTA band).
  - Neutrals: `#fff` page bg; `#f8f9fa` light section tint; `#6c7b95`
    muted blue-gray; dark text `#212529`/`#000`.
  - Font: **Roboto** (sans-serif) everywhere; headings weight 900 (h1 4rem,
    h2 18px, h3 18px weight 900). Google Fonts 400/500/700/900 via
    `<link>` in the root layout.
  - CTA link style: uppercase, 14px, weight 900, with a 2px solid `#3b4eda`
    bar under the full text width — the signature "View Our Services"
    treatment in hero, features and CTA band.
  - Feature card: bg `#fff6da`, padding 40px, border 2px transparent;
    active/hover → border `#3b4eda`, bg transparent; icon
    `rgba(59,78,218,0.2)`, 7rem, absolute left of card.
  - Blog card: border 2px solid `#3b4eda`, bg `#fff`, contents padding 20px.
  - Sections: vertical rhythm 7rem (py-28).
  - Hero h1 4rem → 2rem below 992px; centered content over the split bg.
- **Recreation decisions:** repo-standard Navbar (site name "Ascendly", nav
  links, dark-mode toggle) + Footer chrome; hero = split white/cream section
  (cream band on the right half via an absolutely-positioned div), centered
  h1 "Grow Up Your Business." with a word-cycling effect + "View Our
  Services" CTA (uppercase link with 2px indigo underline bar); 3 feature
  cards with big faint lucide icons (BarChart3 / TrendingUp / Briefcase) and
  middle card active; Our Solutions = 6-card grid with 3 seeded picsum
  images repeated; testimonial = image + quote + author (2 stacked); blog =
  3 bordered cards with picsum images; CTA band on `#fff6da`; footer =
  logo + Contact Us column + 2 duplicate link columns + 5 inline SVG brand
  icons + copyright + Component Dock credit. All images picsum-seeded
  (`picsum.photos/seed/ascendly-N/w/h`); Google Fonts Roboto via `<link>`.
- **TEMPLATES.md rows to mark at ship:** lines **345, 954, 2580** (THREE
  `Arcwork` duplicates — Bootstrap, Business and Portfolio categories; mark
  ALL of them).

Ascendly lives in `apps/ascendly` and uses shared components from
`packages/ui` (`cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Ascendly",
the primary nav links, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Ascendly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Ascendly" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a split-background hero with a level-1 headline, a
call-to-action link, and a cream band covering the right half of the section.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a level-1 headline (e.g. "Grow Up Your Business.")
- **AND** it SHALL show a "View Our Services" call-to-action link
- **AND** the right half of the hero SHALL have the cream background (`#fff6da`) while the left half stays white

#### Scenario: Typed headline effect

- **GIVEN** the hero headline is displayed
- **WHEN** the page loads
- **THEN** the headline word after "Grow Up Your" SHALL cycle through a word set ("Business", "Startups", "Organization")

### Requirement: Feature cards

The system SHALL render three feature cards (Financial Analysis, Marketing
Plans, Optimize Solutions), each with a large icon, a heading, a blurb, and a
link, with the middle card in the active state.

#### Scenario: Feature card content

- **GIVEN** the page is rendered
- **WHEN** the feature section is displayed
- **THEN** it SHALL render three cards titled "Financial Analysis", "Marketing Plans", and "Optimize Solutions"
- **AND** each card SHALL show an icon, a short blurb, and a "View Our Services" link

#### Scenario: Active feature card

- **GIVEN** the feature section is rendered
- **WHEN** the section is displayed
- **THEN** the middle card SHALL have the active treatment (2px indigo border on a white background) while the outer cards keep the cream background

### Requirement: Solutions section

The system SHALL render an "Our Solutions" section with a heading on a
left-half cream band and a row of six image cards with titles.

#### Scenario: Solutions content

- **GIVEN** the page is rendered
- **WHEN** the solutions section is displayed
- **THEN** it SHALL show the heading "Our Solutions" on the cream left-half band
- **AND** it SHALL render six solution cards, each with an image and a title link (e.g. "Consectetur Adipisicing Elit", "Beatae Doloribu", "Accusantium Eius Soluta")

### Requirement: Testimonial

The system SHALL render a "Testimonial" section with two stacked slides
showing a portrait image, a quote, and an author name.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonial section is displayed
- **THEN** it SHALL show the heading "Testimonial"
- **AND** it SHALL show a quote with an author attribution ("— Craig Stephen") and a portrait image

### Requirement: Blog section

The system SHALL render a "Blog" section with a "View All" link and three
bordered post cards showing an image, a title, a date/author line, and an
excerpt.

#### Scenario: Blog posts

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Blog" and a "View All" link
- **AND** it SHALL render three post cards, each with an image, a title, a "July 17, 2019 by Admin" line, and an excerpt
- **AND** each post card SHALL have a 2px indigo border

### Requirement: CTA band

The system SHALL render a cream call-to-action band with a headline and a
"View Our Services" link.

#### Scenario: CTA band content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL show the headline "Let's work together to make your business growth dramatically."
- **AND** it SHALL show a "View Our Services" call-to-action link
- **AND** the band SHALL have the cream background (`#fff6da`)

### Requirement: Footer

The system SHALL render a footer with the site logo, a Contact Us column,
two link columns, social icons, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Ascendly" (uppercase logo)
- **AND** it SHALL show a "Contact Us" column (e.g. "Contact Us", "hello@mydomain.com", "+1 829 2293 382", "Support")
- **AND** it SHALL show two link columns (Home, Blog, Services, About Us)
- **AND** it SHALL show social icons (Facebook, X, LinkedIn, Instagram, Skype)
- **AND** it SHALL show a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Ascendly app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Ascendly — Business Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/ascendly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/ascendly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

The React twin (`/root/free-react-templates/apps/ascendly`) is the primary
reference; the port converts its Vite/react-router conventions to Next.js
App Router conventions and nothing else:

- [x] `index.html` `<title>`/description → `metadata` export in
      `src/app/layout.tsx` ("Ascendly — Business Template", description with
      "React" → "Next.js") — static export has no runtime `document.title`
- [x] `index.html` Roboto `400;500;700;900` Google Fonts `<link>` → root
      layout `<head>` (preconnect ×2 + stylesheet)
- [x] Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` + the conventions-required `@source` lines + the class-based
      `@custom-variant dark` + the `@theme` tokens ported 1:1)
- [x] `main.tsx`/`App.tsx` → `src/app/page.tsx` (server component:
      Navbar + main (Hero → Features → Solutions → Testimonial → Blog →
      CtaBand) + Footer)
- [x] `'use client'` on exactly 2 files (Navbar — dark-mode state +
      document-root effect; Hero — typed-word interval); the other 7
      components, `page` and `layout` stay server components
- [x] ui import swap `@free-react-templates/ui` →
      `@free-nextjs-templates/ui` (only `cn` in Features)
- [x] `App.test.tsx` → `page.test.tsx` (section assertions) +
      `layout.test.tsx` (title/font/lang); 10 component test files port 1:1
- [x] app-level `vitest.config.ts` carries the vitest `oxc` jsx
      automatic-runtime override (the tsconfig sets `"jsx": "preserve"`)
- [x] plain `<img>` tags + hash anchors (no next/image, no next/link
      requirements beyond what static export allows); no react-router or
      Vite APIs (`import.meta.env`, plugins) anywhere
- [x] NO deploy config (next-demo deploy target is an open decision)

## Verification checklist

- [x] `bash scripts/verify-app.sh ascendly` passes (typecheck + lint + 100% coverage + build)
- [x] `npx tsc --noEmit` exit 0, 0 errors
- [x] `npx eslint .` exit 0, 0 errors
- [x] `npx vitest run apps/ascendly` all pass, coverage 100% lines/functions/branches/statements
- [x] `npm run build` static export produces `apps/ascendly/out/index.html` (title, Roboto stylesheet, componentdock.com credit, 0 provenance strings, all picsum seeds)
- [x] TEMPLATES.md rows 345, 954, 2580 marked `[x]` at bookkeeping; README status counts regenerated
- [x] `'use client'` on exactly 2 non-test files (Navbar, Hero)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Ascendly" and a "Home" link pointing to the page root
- [x] Hero section — it SHALL show a level-1 headline ("Grow Up Your Business.") with the cream right-half band
- [x] Feature cards — it SHALL render three cards titled "Financial Analysis", "Marketing Plans", "Optimize Solutions" with the middle card active
- [x] Solutions section — it SHALL show the heading "Our Solutions" on the cream left-half band with six cards
- [x] Testimonial — it SHALL show the heading "Testimonial" with quote + author + portrait
- [x] Blog section — it SHALL show the heading "Blog" and a "View All" link with three bordered cards
- [x] CTA band — it SHALL show the headline "Let's work together to make your business growth dramatically."
- [x] Footer — it SHALL show the site name "Ascendly" (uppercase logo), Contact Us column, two duplicate link columns, five social icons, copyright
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark, title "Ascendly — Business Template"
