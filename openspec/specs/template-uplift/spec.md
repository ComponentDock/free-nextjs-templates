# Template: Uplift (Charity / Nonprofit Landing)

## Purpose

Uplift is a single-page nonprofit fundraising landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib free
"Hopehand" website template design (see TEMPLATES.md — THREE copies:
lines 152, 1352, 3004; mark ALL `[x]` when done), built under a different name
with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript. The React/Vite twin that this app ports
section-for-section lives at `/root/free-react-templates/apps/uplift`.

## Design reference (replication findings)

- **Original:** ColorLib "Hopehand" — nonprofit / charity organization
  website template (source: https://colorlib.com/wp/template/hopehand/). The
  template page describes it as an Astro + Tailwind 4.x charity design with a
  donate CTA, impact stats, programs, stories and a newsletter footer.
- **Preview URL:** `https://preview.colorlib.com/theme/hopehand/` (HTTP 200;
  Astro build, compiled `/_astro/Base.*.css` carrying the emerald/orange
  tokens recorded below, font **Manrope**). The TEMPLATES.md screenshot
  (`hopehand-template-1771943776003.jpg`, 2400×1892) matches the rendered
  demo 1:1: soft mint→white gradient hero, "Together, We Make a Difference"
  pill badge, "Change Lives, One Community at a Time" headline with the
  orange accent word, emerald "Donate Now" pill + white "See Our Impact"
  pill, a 4-stat row, and a large rounded photo beneath.
- **Visual design (from screenshot + live demo):** soft, hopeful nonprofit
  aesthetic — light surfaces, emerald-green brand accents, a warm orange
  accent word in the headline, pill-shaped buttons/badges, rounded cards and
  images, clean sans typography, generous whitespace. Full dark mode
  (`dark:` variants on every band, `.dark` class toggle with
  `aria-label="Toggle dark mode"`).
- **Section order (1:1):**
  1. Header (`header`, fixed, transparent → solid on scroll): brand left —
     emerald round mark with a white `HandHeart` icon + wordmark "Uplift";
     desktop links About, Mission, Programs, Impact, Stories, Get Involved,
     Donate, Blog (dead `#`), Contact; right: dark-mode toggle (icon-only,
     `aria-label="Toggle dark mode"`) + emerald pill "Donate Now" →
     `#donate` (hidden below `sm`); hamburger → drawer `#mobile-menu` with
     the same links stacked + full-width "Donate Now" CTA.
  2. Hero (`section#home`, `bg-gradient-to-b from-primary-50 to-white`):
     emerald pill badge (HeartHandshake icon + "Together, We Make a
     Difference"), H1 "Change Lives, One **Community** at a Time" with the
     orange accent span, sub-paragraph about empowering communities through
     education/healthcare/opportunity, CTA row — "Donate Now" (emerald
     solid, `px-10 py-4 text-lg font-bold`, HeartHandshake) + "See Our
     Impact" (white, shadowed, Play) → `#impact`; 4-stat row (50,000+ Lives
     Changed · 120+ Communities · 15 Countries · $10M+ Raised); large
     rounded photo `picsum seed uplift-1/1200/675` below the stats.
  3. Mission (`section#mission`, white): H2 "Building a Better World
     Together" + sub about giving people the tools to lift themselves out of
     poverty; 3 cause cards with emerald icon tiles — **Education**,
     **Healthcare**, **Sustainability**.
  4. Programs (`section#programs`, `bg-gray-50 dark:bg-gray-900`): H2 "How
     We Help" + sub; 4 cards with round emerald icon tiles — **Education
     for All**, **Health & Wellness**, **Economic Empowerment**,
     **Environmental Action**.
  5. Impact (`section#impact`, white): H2 "Numbers That Matter" + sub; a
     `rounded-3xl bg-primary-50` panel with 4 stats — $2.4M Funds Raised ·
     50,000+ Lives Impacted · 120+ Communities Served · 350K Volunteer
     Hours.
  6. Stories (`section#stories`, `bg-gray-50 dark:bg-gray-900`): H2 "Lives
     Transformed" + sub; 3 testimonial `figure`s with `blockquote` quotes
     and round avatars `picsum seed uplift-2..4/96/96` — Maria Gonzalez
     (Parent · Guatemala), James Otieno (Community Leader · Kenya), Sarah
     Kim (Entrepreneur · Vietnam).
  7. Get Involved (`section#get-involved`, white): H2 "Join Our Mission" +
     sub; 3 cards with solid emerald round icon tiles + ButtonLink CTAs —
     **Volunteer** ("Become a Volunteer" → `#contact`), **Fundraise**
     ("Start Fundraising" → `#donate`), **Partner** ("Become a Partner" →
     `#contact`).
  8. FAQ (`section#faq`, white): H2 "Frequently Asked Questions" + sub; 5
     single-open `h3 > button` accordions (`aria-expanded`,
     `aria-controls="faq-panel-<i>"`, region panel with `block`/`hidden`,
     ChevronDown rotates 180°) — tax-deductibility, fund allocation,
     remote volunteering, recurring donations, international work; the
     first question starts open.
  9. Donate (`section#donate`, `bg-gray-900`): H2 "Every Dollar Makes a
     Difference" + sub; `role="group"` "Donation amount" with 5 pill chips
     `$25 / $50 / $100 / $250 / Custom` (`aria-pressed`, `$50`
     preselected) → emerald "Donate {selected}" mailto
     `donate@uplift.org?subject=Donation` (HeartHandshake); trust badges
     "100% Tax Deductible" (ShieldCheck) and "Charity Navigator 4-Star"
     (Award).
  10. Footer (`footer#contact`, `bg-gray-900`): brand (emerald round mark +
      "Uplift" → `#home`) + blurb about empowering communities; 3 inline-SVG
      socials Facebook / Instagram / Twitter → `#home`; 3 link columns —
      **Programs**, **Organization**, **Support** (all → `#home`); **Stay
      Updated** newsletter (email input + Subscribe → `role="status"`
      "Thanks for subscribing — talk soon!", form replaced); bottom bar
      "© {year} Uplift Foundation. All rights reserved." + cookie notice;
      Component Dock credit line below.
- **Design tokens extracted from the demo stylesheet (Tailwind v4 utilities
  mapped into `@theme`):**
  - Brand primary (Tailwind **emerald** scale in `@theme` as
    `--color-primary-*`): **primary-50 #ecfdf5** (soft fills), **primary-100
    #d1fae5** (tinted icon tiles), **primary-400 #34d399** (dark-mode
    accents), **primary-500 #10b981**, **primary-600 #059669** (CTA fills,
    stats numerals, logo), **primary-700 #047857** (hover), **primary-800
    #065f46**, **primary-900 #064e3b** (dark tints). Colored button shadow
    `shadow-primary-600/25`.
  - Secondary accent (warm **orange**): **accent-400 #fb923c**,
    **accent-500 #f97316** (headline accent word), **accent-600 #ea580c**.
  - Neutrals: Tailwind built-in gray — `bg-gray-50` alternating bands,
    `bg-gray-900` donate + footer, gray-600/500 muted copy, `dark:` variants
    everywhere.
  - Font (Google Fonts `<link>` in the root layout): **Manrope** (300–800)
    — `--font-sans: 'Manrope', …`.
  - Radii: **rounded-full** (pills: buttons, badge, chips), **rounded-2xl**
    (cards), **rounded-xl/round icon tiles**, **rounded-3xl** (hero image,
    impact panel).
  - Section rhythm `py-20 lg:py-28`, container `mx-auto max-w-7xl px-4
    lg:px-8`.
- **Recreation decisions:** brand wordmark "Uplift" (lucide `HandHeart` in
  an emerald round mark) instead of the source's own brand; copy keeps the
  same _kind_ of content. Unsplash images → seeded picsum
  (`picsum.photos/seed/uplift-<n>/<w>/<h>`: hero 1200×675, avatars 96×96).
  Icons → lucide-react (HandHeart, HeartHandshake, Menu, Moon, Sun, X,
  Play, GraduationCap, HeartPulse, Leaf, BookOpen, Recycle, TrendingUp,
  Megaphone, Handshake, ChevronDown, Award, ShieldCheck); brand social
  icons (Facebook, Instagram, Twitter) are NOT in lucide-react → inline SVG
  paths. No assets copied.

Uplift lives in `apps/uplift` and uses shared components from `packages/ui`
(Button, ButtonLink, Badge, Card, cn).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                                |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Brand (stated in this prep) | `#059669` | live sheet paints it ×18 — `background-color` on `.btn-primary`; Base.i0ON5Ovl.css (64,542 B, sha256 fd1f2aa6481d) · <https://preview.colorlib.com/theme/hopehand/> |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
live-sheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed header with the brand wordmark, section
links, a dark-mode toggle, a "Donate Now" button and a mobile menu.

#### Scenario: Header content

- **GIVEN** the Uplift page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the brand (emerald round mark with a
  `HandHeart` icon + wordmark "Uplift") on the left
- **AND** SHALL show links for About, Mission, Programs, Impact, Stories,
  Get Involved, Donate, Blog and Contact
- **AND** SHALL show a dark-mode toggle and an emerald "Donate Now" button
  on the right
- **AND** SHALL switch from the transparent variant to the solid variant
  once the page is scrolled (`data-variant` on the header landmark)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** a collapsible drawer (`#mobile-menu`) SHALL show the same nav
  links and the "Donate Now" CTA
- **AND** the toggle SHALL expose the menu state via aria-expanded
- **AND** clicking a drawer link or the drawer CTA SHALL close the menu

### Requirement: Hero section

The system SHALL render a gradient hero with a badge, a headline with an
accent word, a sub-paragraph, two CTAs, a stats row and a photo.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the pill badge "Together, We Make a Difference"
- **AND** SHALL show the level-1 headline "Change Lives, One Community at a
  Time" with the orange accent on "Community"
- **AND** SHALL show the sub-paragraph about empowering communities
- **AND** SHALL show a solid emerald "Donate Now" button and a white "See
  Our Impact" button
- **AND** SHALL show the four stats 50,000+ Lives Changed, 120+
  Communities, 15 Countries and $10M+ Raised

#### Scenario: Hero image

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** a large rounded photo SHALL be rendered below the stats from the
  seeded placeholder service with seed `uplift-1`

### Requirement: Mission section

The system SHALL render a mission section with three cause cards.

#### Scenario: Mission content

- **GIVEN** the page is rendered
- **WHEN** the mission section is displayed
- **THEN** it SHALL show the heading "Building a Better World Together"
- **AND** SHALL show cards for Education, Healthcare and Sustainability
  with their blurbs

### Requirement: Programs section

The system SHALL render a programs section with four program cards on an
alternating gray band.

#### Scenario: Programs content

- **GIVEN** the page is rendered
- **WHEN** the programs section is displayed
- **THEN** it SHALL show the heading "How We Help"
- **AND** SHALL show cards for Education for All, Health & Wellness,
  Economic Empowerment and Environmental Action

### Requirement: Impact section

The system SHALL render an impact section with a four-stat panel.

#### Scenario: Impact content

- **GIVEN** the page is rendered
- **WHEN** the impact section is displayed
- **THEN** it SHALL show the heading "Numbers That Matter"
- **AND** SHALL show the stats $2.4M Funds Raised, 50,000+ Lives Impacted,
  120+ Communities Served and 350K Volunteer Hours

### Requirement: Stories section

The system SHALL render a stories section with three testimonial figures.

#### Scenario: Stories content

- **GIVEN** the page is rendered
- **WHEN** the stories section is displayed
- **THEN** it SHALL show the heading "Lives Transformed"
- **AND** SHALL show three testimonial quotes with author names and round
  avatars from the seeded placeholder service

### Requirement: Get involved section

The system SHALL render a "Join Our Mission" section with three
involvement cards.

#### Scenario: Get involved content

- **GIVEN** the page is rendered
- **WHEN** the get-involved section is displayed
- **THEN** it SHALL show the heading "Join Our Mission"
- **AND** SHALL show cards for Volunteer, Fundraise and Partner, each with
  a CTA link (Become a Volunteer → `#contact`, Start Fundraising →
  `#donate`, Become a Partner → `#contact`)

### Requirement: FAQ section

The system SHALL render an FAQ accordion with five questions, single-open.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL show the heading "Frequently Asked Questions"
- **AND** SHALL show five question buttons whose answers are revealed when
  expanded
- **AND** the first question SHALL start expanded and expanding another
  question SHALL collapse the previously open one

### Requirement: Donate section

The system SHALL render a donate section on a dark band with donation
amount options and trust badges.

#### Scenario: Donate content

- **GIVEN** the page is rendered
- **WHEN** the donate section is displayed
- **THEN** it SHALL show the heading "Every Dollar Makes a Difference"
- **AND** SHALL show the amount chips $25, $50, $100, $250 and Custom in a
  group labelled "Donation amount"
- **AND** $50 SHALL be preselected and selecting another chip SHALL move
  the pressed state and update the "Donate {amount}" mailto CTA
- **AND** it SHALL show the trust badges "100% Tax Deductible" and
  "Charity Navigator 4-Star"

### Requirement: Footer

The system SHALL render a footer with a brand blurb, social icons, three
link columns, a newsletter signup and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand wordmark "Uplift", a blurb and the
  social icon links Facebook, Instagram and Twitter
- **AND** SHALL show the columns Programs, Organization and Support with
  their links
- **AND** SHALL show a "Stay Updated" newsletter whose valid submit
  replaces the form with a thank-you message
- **AND** SHALL show the copyright line and the cookie notice

### Requirement: Dark mode

The system SHALL support a class-based dark mode that toggles `.dark` on
the document root and persists the choice.

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the choice SHALL be persisted in `localStorage` under
  `uplift-dark` (`'1'` / `'0'`)
- **AND** a persisted preference of `'1'` SHALL be restored on load
- **AND** the `.dark` class SHALL be removed from the root element when the
  navbar unmounts

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner, a
main landmark and a contentinfo landmark, and SHALL declare the document
title through the Next.js `metadata` export (static export — no runtime
`document.title` writes).

#### Scenario: Full page render

- **GIVEN** the Uplift page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header in the banner landmark, all
  sections in the main landmark, and the footer in the contentinfo landmark
- **AND** the exported metadata title SHALL be "Uplift — Nonprofit
  Template"

#### Scenario: Static export

- **GIVEN** `next build` runs with `output: 'export'`
- **WHEN** the build completes
- **THEN** it SHALL emit `apps/uplift/out/index.html`
- **AND** the page SHALL use no server-only APIs and no dynamic routes

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (AGENTS.md rule 5). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/uplift/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/uplift/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Port deltas (React twin → Next.js)

- `document.title` effect in `App.tsx` → `metadata` export in
  `src/app/layout.tsx`.
- `src/App.tsx` + `src/main.tsx` → `src/app/page.tsx` (composition) +
  `src/app/layout.tsx` (html/head/body, Manrope `<link>`, language).
- `src/index.css` → `src/app/globals.css`, keeping the `@theme` tokens and
  `@custom-variant dark`, and adding `@source` lines for the app root and
  `packages/ui/src` (Tailwind v4 only auto-scans within the app folder).
- Unguarded `useState(() => window.localStorage…)` read in `Navbar` →
  `typeof window` guard so static-export prerender does not touch `window`;
  the client hydration pass still restores the persisted preference.
- `@free-react-templates/ui` → `@free-nextjs-templates/ui`.
- Plain `<a>` anchors stay plain anchors (no in-page `next/link` needed);
  no `next/navigation` usage in this app — every link is an in-page hash or
  an external mailto/tel/URL.

## Verification checklist

- [x] `npx tsc --noEmit` passes for the repo
- [x] `npx eslint .` passes for the repo
- [x] `bash scripts/verify-app.sh uplift` passes (typecheck + lint + 100%
      coverage tests + static-export build)
- [x] Full `npx vitest run --coverage` passes with 100% thresholds
- [x] Full `npm run build` produces `apps/uplift/out/index.html`
- [x] Header: emerald HandHeart mark + "Uplift" wordmark, 9 links,
      dark-mode toggle, emerald "Donate Now" button, mobile drawer with
      CTA, transparent → solid scroll variant
- [x] Hero: gradient bg, "Together, We Make a Difference" badge, H1 with
      orange accent word, sub-paragraph, Donate Now / See Our Impact pills,
      4 stats, rounded `uplift-1` photo
- [x] Mission: "Building a Better World Together" + 3 cause cards
      (Education, Healthcare, Sustainability)
- [x] Programs: gray band "How We Help" + 4 program cards (Education for
      All, Health & Wellness, Economic Empowerment, Environmental Action)
- [x] Impact: "Numbers That Matter" + 4-stat panel ($2.4M / 50,000+ / 120+
      / 350K)
- [x] Stories: "Lives Transformed" + 3 testimonial figures with round
      `uplift-2..4` avatars
- [x] Get Involved: "Join Our Mission" + 3 cards (Volunteer, Fundraise,
      Partner) with their CTA hrefs
- [x] FAQ: "Frequently Asked Questions" + 5 single-open accordions, first
      open
- [x] Donate: dark band, 5 amount chips with `$50` preselected, dynamic
      mailto CTA, 2 trust badges
- [x] Footer: brand + blurb, 3 socials, 3 link columns, newsletter
      subscribe → thank-you, copyright + cookie notice
- [x] Dark mode toggles `.dark`, persists under `uplift-dark`, restores a
      persisted `'1'`, cleans up on unmount
- [x] Placeholder images via seeded picsum (`seed/uplift-<n>/<w>/<h>`);
      icons from lucide-react (brand socials as inline SVG)
- [x] Manrope loaded via Google Fonts `<link>` in the root layout
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR