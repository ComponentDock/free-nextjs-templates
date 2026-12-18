# Template: Vows (Wedding Planner Template)

## Purpose

Vows is a single-page wedding planner landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Forever Always" website template design (see TEMPLATES.md — THREE
copies: lines 149, 3001, 3183; mark ALL `[x]` when done), built under a
different name with the monorepo stack: Next.js App Router + static export +
React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Forever & Always" — wedding planner / wedding
  website template (source: https://colorlib.com/wp/template/forever-always/).
- **Preview URL:** `https://preview.colorlib.com/theme/forever-always/`
  answers HTTP 200 (re-probed 2026-10-13 in the React twin's prep; full
  probe history is recorded in the React twin's spec
  (`/root/free-react-templates/openspec/specs/template-vows/spec.md`),
  which is the PRIMARY replication reference for this port). The
  TEMPLATES.md screenshot (`foreveralways-template-1771943944925.jpg`,
  2400×1892) shows the design: soft blush-pink hero gradient, centered
  serif headline "Your Dream Wedding Begins Here", rose pill buttons
  ("Start Planning" solid rose / "View Our Work" outlined), stats row
  (500+ Weddings · 12 Years · 5-Star Rated), large rounded moody bride
  photo below. The demo's brand is "Forever & Always"; the recreation
  renames the studio to "Vows".
- **Visual design (from screenshot + live demo):** elegant, romantic
  wedding planner landing page. **Light theme with a dark-mode toggle**
  (a full Tailwind `dark:` variant site — every section has
  `dark:bg-gray-950` / `dark:bg-gray-900` counterparts and the header
  carries a theme toggle; light is the DEFAULT). Signature look: **rose
  brand scale** (`primary-600 #e11d48` buttons, links, highlights;
  `primary-50 #fff1f2` soft hero gradient + secondary pills), **Playfair
  Display serif headings** vs **Lora body**, **pill (rounded-full)
  buttons and newsletter input**, `rounded-xl`/`rounded-2xl` cards,
  uppercase tracking-widest eyebrow labels, soft blurred floating circles
  (`animate-hero-float`) behind the hero, count-up stats band (targets
  rendered directly), and a gradient rose CTA band
  (`from-primary-600 to-primary-800`).
- **Section order (1:1, mirrors the React twin `apps/vows`):**
  1. Navbar (`header.sticky.top-0.z-50`): brand left — `Heart` icon in a
     rose round badge + wordmark "Vows" in serif → `#home`; center links
     `text-sm font-medium text-gray-600 hover:text-primary-600` —
     Services, Portfolio, About, Packages, Testimonials, Blog, Gallery,
     Contact (Blog and Gallery are decorative dead links `href="#"`,
     kept as in the twin); right: dark-mode toggle (`aria-label "Toggle
dark mode"`, Sun/Moon) + "Start Planning" rose pill `ButtonLink` →
     `#contact` (`sm:inline-flex`); mobile hamburger
     (`aria-expanded`/`aria-controls="mobile-menu"`) opening a drawer
     with the same 8 links + full-width CTA, closing on link / CTA click.
  2. Hero (`section#home`, blush gradient `from-primary-50 to-white`):
     3 decorative blurred circles (`animate-hero-float` /
     `animate-hero-float-reverse`, `pointer-events-none`); centered
     line-ampersand-line mark (`&` serif `text-primary-400`); H1
     `font-serif` "Your Dream Wedding Begins Here"; sub-paragraph ("We
     craft unforgettable celebrations…"); CTAs "Start Planning" (solid
     rose pill → `#contact`) and "View Our Work" (outline pill →
     `#portfolio`); stats row (3 cols): **500+ Weddings**, **12 Years**,
     **5-Star Rated**; rounded-2xl picsum venue photo
     (`seed/vows-venue/1200/600`, `aspect-[2/1]`, `loading="eager"`);
     wave divider SVG into the stats band (`aria-hidden`).
  3. Stats band (id-less `section.border-y.bg-gray-50`): 4 stats —
     500+ Weddings Planned, 12+ Years Experience, 99% Happy Couples, 50+
     Venue Partners (rose `text-primary-600` numbers, values rendered
     directly).
  4. Services (`section#services`, `bg-white`): eyebrow "What We Do" +
     H2 "Our Services" + sub; 6 cards (`sm:grid-cols-2 lg:grid-cols-3`,
     `rounded-2xl`) — Full Planning (`ClipboardList`), Day-of
     Coordination (`CalendarCheck`), Design & Decor (`Palette`), Venue
     Selection (`MapPin`), Catering & Cake (`Cake`), Entertainment
     (`Music`) — icon in rose round badge + serif `h3` + description.
  5. Portfolio (`section#portfolio`, `bg-gray-50`): eyebrow "Our Work" +
     H2 "Our Portfolio" + sub; 6 couple cards (`rounded-xl`, picsum
     `seed/vows-portfolio-1..6/600/600`, `aspect-square`,
     `group-hover:scale-105`) — Sarah & Michael (The Grand Estate, Napa
     Valley), Emma & James (Seaside Chapel, Malibu), Olivia & William
     (Botanical Gardens, Charleston), Grace & Thomas (Historic Mansion,
     Savannah), Isabella & Alexander (Vineyard Estate, Sonoma), Charlotte
     & Benjamin (Lakeside Resort, Lake Como).
  6. Venue Transformations (`section#results`, `bg-white`): rose pill
     eyebrow "Venue Styling" + H2 "Venue Transformations" + sub; 2
     before/after cards (Ceremony Setup, Reception Design) — after image
     full-width with the before image clipped to `width: 50%` on top,
     `rounded-full bg-black/60 px-3 py-1 text-xs` "Before" / "After"
     badges at the top corners; picsum `seed/vows-before-1..2/800/600`
     - `seed/vows-after-1..2/800/600`.
  7. Meet Your Planner (`section#about`, `bg-white`): eyebrow "About Us"
     - H2 "Meet Your Planner"; 2-col grid — portrait picsum
       `seed/vows-planner/600/750` with offset `border-2
border-primary-200` frame + name `h3` "Isabella Sterling" + bio
       ("With over twelve years of experience…") + credentials line
       ("Featured in Vogue Weddings, Martha Stewart Weddings, and Brides
       Magazine") + italic philosophy quote with rose left border.
  8. Wedding Packages (`section#packages`, `bg-gray-50`): eyebrow
     "Investment" + H2 "Wedding Packages" + sub; 3 pricing cards
     (`lg:grid-cols-3`, `rounded-2xl`): **Intimate** $3,500 "Up to 50
     guests" (5 features), **Classic** $7,500 "Up to 150 guests"
     (`popular`: `border-primary-600 ring-2 ring-primary-600` + absolute
     "Most Popular" pill + primary "Inquire" button), **Grand** $15,000
     "Unlimited guests" (5 features) — every card lists 5 features with
     rose `Check` badges and a full-width pill "Inquire" `ButtonLink` →
     `#contact`.
  9. Testimonials (`section#testimonials`, `bg-white`): eyebrow "Love
     Letters" + H2 "What Our Couples Say" + sub; 3 `figure` cards
     (`lg:grid-cols-3`) — 5-star row (`role="img"` aria-label "Rated 5
     out of 5 stars"), `blockquote` quote, `figcaption` author + date:
     Sarah & Michael — June 2025 Wedding, Emma & James — September 2024
     Wedding, Isabella & Alexander — May 2025 Wedding.
  10. FAQ (`section#faq`, `bg-white`): rose pill eyebrow "FAQ" + H2
      "Frequently Asked Questions" + sub; accordion of 5 questions
      (`h3 > button` with `aria-expanded`, chevron in rose round badge
      rotating `rotate-180` when open; answer revealed only while open):
      booking advance (12–18 months / 3 months), pricing structure
      (tiered packages + proposal), destination weddings (nationwide +
      international, travel fees), involvement level (hands-on or
      hands-off), rain plan (backup indoor options, tenting, vendor
      coordination).
  11. Contact CTA (`section#contact`, rose gradient
      `from-primary-600 to-primary-800`, 2 decorative `white/10 blur-3xl`
      circles): white serif H2 "Let's Create Your Perfect Day" + sub
      (`text-primary-100`); buttons — "Schedule Consultation" (white
      pill → `mailto:hello@vows.example.com`) and "Call Us" (outline
      white pill → `tel:+155****4567`).
  12. Footer (`footer.bg-gray-900.text-gray-400`): brand block (rose
      `Heart` badge + serif "Vows" → `#home`, blurb "Crafting
      unforgettable wedding experiences…"); 3 link columns — **Services**
      (Full Planning, Day-of Coordination, Design & Decor, Venue
      Selection), **Information** (FAQ, Testimonials, Press, Blog),
      **Connect** (Instagram, Pinterest, Contact), all → `#home`;
      **Mailing List** "Stay Inspired" newsletter (email input +
      round rose `Send` submit button, `required`; submit → `subscribed`
      replaces the form with "Thanks for subscribing — wedding inspiration
      is on its way!"); bottom bar "© 2026 Vows. All rights reserved." +
      Privacy Policy / Terms of Service / Style Guide → `#home`; Component
      Dock credit line.
- **Design tokens (React twin `apps/vows/src/index.css`):** brand rose
  scale in `@theme` (`#fff1f2`…`#82181a`, 500 `#f43f5e`, 600 `#e11d48`,
  700 `#be123c`, 800 `#9f1239`); `--font-sans: 'Lora'…`,
  `--font-serif: 'Playfair Display'…` (Google Fonts `<link>` in the root
  layout, same as the twin's `index.html`); grays are Tailwind defaults;
  `@source` lines point at the app root and `packages/ui/src`;
  `@custom-variant dark (&:where(.dark, .dark *))` for the class-based
  dark mode; `hero-float` / `hero-float-reverse` keyframes animating the
  `translate` property (so Tailwind layout transforms are kept); base
  `scroll-behavior: smooth`.
- **Recreation decisions:** brand "Vows" (lucide `Heart`); photos →
  seeded picsum (`vows-venue`, `vows-portfolio-1..6`, `vows-before-1..2`,
  `vows-after-1..2`, `vows-planner` — 12 unique seeds); icons →
  lucide-react; the demo's multi-page routes collapse to single-page
  anchors. No assets copied.
- **Next.js deltas vs the React twin:**
  - `document.title` effect in `App.tsx` → the `metadata` export in
    `src/app/layout.tsx` (title "Vows — Wedding Planner Template").
  - `App.tsx` composition → `src/app/page.tsx` (the sticky `<header>`
    banner wraps Navbar, `<main>` holds the twelve sections, then the
    footer).
  - `'use client'` on the interactive components only: Navbar, Faq,
    Footer.
  - The twin reads `window.localStorage` unguarded in the Navbar
    `useState` initializer — static-export prerender runs in Node where
    `window` is undefined, so the read is guarded (`typeof window !==
'undefined' && …`); browser behaviour is identical (light default, a
    persisted "dark" choice restores on load).
  - The twin's `main.tsx` pre-render theme bootstrap → a small inline
    `<script>` in the layout `<head>` that adds `.dark` when
    `localStorage['vows-theme'] === 'dark'` (no flash for returning
    dark-mode visitors).
  - The twin has no `id="home"` target although the navbar and footer
    link to `#home` — the port adds `id="home"` on the hero section so
    every in-page anchor resolves (documented, behaviour-improving delta).
  - `src/test/setup.ts` is jest-dom + the in-memory `Storage` polyfill
    (jsdom 30+ removed `localStorage`; the Navbar persists the theme).

Vows lives in `apps/vows` and uses shared components from `packages/ui`
(Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the brand
wordmark, section links, a "Start Planning" button, a dark-mode toggle and
a mobile drawer menu.

#### Scenario: Navbar content

- **GIVEN** the Vows page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the wordmark "Vows" with a heart icon on
  the left
- **AND** SHALL show links for Services, Portfolio, About, Packages,
  Testimonials, Blog, Gallery and Contact
- **AND** SHALL show a rose pill "Start Planning" button on the right

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered (light default)
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the choice SHALL be persisted to `localStorage['vows-theme']`
  and restored on the next load
- **AND** the toggle SHALL reflect the current mode (Sun in dark, Moon in
  light) and remove the `.dark` class on unmount

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** a collapsible drawer (`#mobile-menu`) SHALL show the same nav
  links and the CTA
- **AND** the toggle SHALL expose the menu state via `aria-expanded`
- **AND** clicking a drawer link or the drawer CTA SHALL close the drawer

### Requirement: Hero section

The system SHALL render a centered hero on a blush gradient background
with floating decorative circles, a serif headline, a sub-paragraph, two
CTAs, a stats row and a venue photo.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the serif headline "Your Dream Wedding Begins
  Here" and the decorative ampersand mark
- **AND** SHALL show the sub-paragraph about crafting unforgettable
  celebrations
- **AND** SHALL show a solid rose "Start Planning" button (`#contact`)
  and an outlined "View Our Work" button (`#portfolio`)
- **AND** SHALL show the stats row: "500+ Weddings", "12 Years" and
  "5-Star Rated"
- **AND** SHALL show the rounded venue photo (picsum `vows-venue`)

### Requirement: Stats band

The system SHALL render a bordered gray stats band with four statistics.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the statistics "Weddings Planned", "Years
  Experience", "Happy Couples" and "Venue Partners" with numeric values
  (500+, 12+, 99%, 50+)

### Requirement: Services section

The system SHALL render an "Our Services" section with six service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the eyebrow "What We Do" and the heading "Our
  Services"
- **AND** SHALL show six cards: Full Planning, Day-of Coordination,
  Design & Decor, Venue Selection, Catering & Cake and Entertainment

### Requirement: Portfolio section

The system SHALL render an "Our Portfolio" section with six couple cards.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL show the eyebrow "Our Work" and the heading "Our
  Portfolio"
- **AND** SHALL show six couple cards (e.g. "Sarah & Michael" — The
  Grand Estate, Napa Valley) each with names, a venue line and a picsum
  image

### Requirement: Venue Transformations section

The system SHALL render a "Venue Transformations" section with before/after
image cards.

#### Scenario: Transformations content

- **GIVEN** the page is rendered
- **WHEN** the venue transformations section is displayed
- **THEN** it SHALL show the eyebrow "Venue Styling" and the heading
  "Venue Transformations"
- **AND** SHALL show two before/after card pairs (Ceremony Setup,
  Reception Design) with "Before" and "After" badges

### Requirement: Meet Your Planner section

The system SHALL render a "Meet Your Planner" section with a planner
profile.

#### Scenario: Planner content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the eyebrow "About Us" and the heading "Meet
  Your Planner"
- **AND** SHALL show the planner's portrait, name (Isabella Sterling),
  bio and credentials line

### Requirement: Wedding Packages section

The system SHALL render a "Wedding Packages" section with three pricing
cards.

#### Scenario: Packages content

- **GIVEN** the page is rendered
- **WHEN** the packages section is displayed
- **THEN** it SHALL show the eyebrow "Investment" and the heading
  "Wedding Packages"
- **AND** SHALL show three packages: Intimate ($3,500), Classic ($7,500)
  and Grand ($15,000)
- **AND** the Classic card SHALL show a "Most Popular" badge and the
  primary "Inquire" button
- **AND** each card SHALL list its five features and an "Inquire" button

### Requirement: Testimonials section

The system SHALL render a "What Our Couples Say" section with three
testimonial cards.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the eyebrow "Love Letters" and the heading
  "What Our Couples Say"
- **AND** SHALL show three testimonials with 5-star rows (`role="img"`
  "Rated 5 out of 5 stars"), quotes, author names and wedding dates

### Requirement: FAQ section

The system SHALL render a "Frequently Asked Questions" accordion with
five questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL show the heading "Frequently Asked Questions"
- **AND** SHALL show five question buttons (booking advance, pricing
  structure, destination weddings, involvement level, rain plan) with
  `aria-expanded="false"`
- **AND** clicking a question SHALL expand its answer and set
  `aria-expanded="true"`; clicking it again SHALL collapse it

### Requirement: Contact CTA section

The system SHALL render a rose gradient call-to-action band with two
buttons.

#### Scenario: Contact CTA content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show the heading "Let's Create Your Perfect Day" in
  white serif on the rose gradient background
- **AND** SHALL show a white "Schedule Consultation" button (mailto) and
  an outlined "Call Us" button (tel)

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, three link
columns and a newsletter signup.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand blurb and the Services, Information
  and Connect link columns
- **AND** SHALL show a "Stay Inspired" newsletter input with a round
  rose "Subscribe" submit button; submitting SHALL replace the form with
  "Thanks for subscribing — wedding inspiration is on its way!"
- **AND** SHALL show a copyright bar with Privacy Policy, Terms of
  Service and Style Guide links

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner, a
main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Vows app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the section ids inside main SHALL be `home, null (stats band),
services, portfolio, results, about, packages, testimonials, faq,
contact` in that order
- **AND** the document metadata title SHALL be "Vows — Wedding Planner
  Template"

#### Scenario: Heading structure and anchors

- **GIVEN** the page is rendered
- **WHEN** the headings are counted
- **THEN** there SHALL be 1 `h1`, 8 `h2` and 19 `h3` elements
- **AND** every `href` starting with `#` SHALL resolve to an element id
  on the page (empty dangling set; bare `#` decorative links excluded)

#### Scenario: Images

- **GIVEN** the page is rendered
- **WHEN** the images are collected
- **THEN** there SHALL be 12 images, all seeded picsum placeholders
  (`picsum.photos/seed/vows-…`) with 12 unique seeds

### Requirement: Theme bootstrap

The system SHALL apply a persisted dark-mode preference before hydration.

#### Scenario: Pre-hydration script

- **GIVEN** a visitor previously chose dark mode
- **WHEN** the static HTML loads
- **THEN** an inline script in the document head SHALL read
  `localStorage['vows-theme']` and add the `.dark` class to the document
  root when the stored value is "dark"
- **AND** with no stored value the page SHALL stay light

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/vows/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/vows/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx tsc --noEmit` passes (repo-wide, exit 0)
- [x] `npx eslint .` passes (repo-wide, 0 errors)
- [x] `npx vitest run` passes with 100% lines/functions/branches/statements
      coverage for `apps/vows/src/**`
- [x] `npm run build` succeeds and `apps/vows/out/index.html` exists
      (static export)
- [x] `bash scripts/verify-app.sh vows` passes end to end
- [x] Navbar: wordmark + heart badge, 8 links, rose "Start Planning"
      pill, dark-mode toggle (light default, `vows-theme` persistence,
      unmount cleanup), mobile drawer with aria-expanded closing on
      link/CTA
- [x] Hero: blush gradient (primary-50 → white), floating blur circles,
      serif "Your Dream Wedding Begins Here", sub, 2 CTAs (solid rose +
      outline), stats row (500+/12/5-Star), venue photo, wave divider
- [x] Stats band: bg-gray-50 + border-y, 4 stats (Weddings Planned,
      Years Experience, Happy Couples, Venue Partners)
- [x] Services: "What We Do" / "Our Services" — 6 cards (Full Planning,
      Day-of, Design & Decor, Venue Selection, Catering & Cake,
      Entertainment)
- [x] Portfolio: "Our Work" / "Our Portfolio" — 6 couple cards with venue
      lines and picsum images
- [x] Transformations: "Venue Styling" / "Venue Transformations" — 2
      before/after pairs with badges
- [x] Planner: "About Us" / "Meet Your Planner" — portrait, name, bio,
      credentials
- [x] Packages: "Investment" / "Wedding Packages" — Intimate $3,500,
      Classic $7,500 (Most Popular badge), Grand $15,000, each with 5
      features + "Inquire"
- [x] Testimonials: "Love Letters" / "What Our Couples Say" — 3 cards
      with stars/quotes/authors/dates
- [x] FAQ: "Frequently Asked Questions" — 5-question accordion with
      aria-expanded expand/collapse
- [x] Contact CTA: rose gradient band, "Let's Create Your Perfect Day",
      white + outline buttons
- [x] Footer: dark, blurb + 3 link columns, "Stay Inspired" newsletter +
      Subscribe behaviour, copyright bar
- [x] DARK MODE INCLUDED (class-based `dark:` variants everywhere —
      `@custom-variant dark`, toggle in navbar, light default)
- [x] Placeholder images via seeded picsum (12 unique `vows-*` seeds)
- [x] Page: banner/main/contentinfo, section ids `home, null, services,
portfolio, results, about, packages, testimonials, faq, contact`,
      headings 1/8/19, anchor sweep with an empty dangling set
- [x] `metadata` title "Vows — Wedding Planner Template" + description;
      Playfair Display + Lora via Google Fonts `<link>` in the layout;
      pre-hydration `vows-theme` script
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit
