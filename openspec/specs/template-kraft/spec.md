# Template: Kraft (Creative Agency Portfolio)

## Purpose

Kraft is a single-page creative agency / portfolio template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the React
pipeline's `apps/kraft` app, which itself is an original recreation of the
ColorLib free "CardBoard" design (see TEMPLATES.md — listed under Bootstrap
line 360, Business line 984, and Portfolio line 2589), built under the
monorepo stack: Next.js App Router (static export) + React 19 + Tailwind CSS 4
+ TypeScript.

The original is a bold agency landing page: a dark navbar with a search field
over a full-viewport photo hero with a huge serif headline and a circular play
button, a white 2×2 portfolio grid whose images carry a hover caption overlay,
an "about" split with a dotted-paper background detail, a four-column icon
service row, a light testimonial carousel, an amber full-width CTA band, and a
**signature amber footer** (the footer background is the brand color). Kraft
recreates that structure section-for-section with matching layout, colors,
typography, and content types (no ColorLib assets copied).

## Design reference (replication findings)

Inherited from the React prep (`free-react-templates` spec `template-kraft`) —
the React twin is the PRIMARY reference for this port:

- **Original:** ColorLib "CardBoard" — free Bootstrap 4 creative agency /
  portfolio website template (source: https://colorlib.com/wp/template/cardboard/).
  New name: **kraft** (kraft paper, evoking the cardboard material; single
  word, no collision with `ls apps/` or existing spec folders).
- **Live preview DOM analyzed (React prep):** `https://preview.colorlib.com/theme/cardboard/`
  (HTTP 200, ~20KB) + stylesheet `css/style.css` (~42KB — Bootstrap 4 base
  vars + custom template styles), plus animate.css, owl.carousel,
  jquery.fancybox, ionicons, fontawesome, flaticon, simple-line-icons, aos.
  Fonts: **"DM Serif Display"** (headings: `h1,h2,h3 { font-family: "DM Serif
  Display", sans-serif; font-weight: 900 }`) and **"Roboto Mono"** (body:
  `--font-family-sans-serif` and `body` default — the whole UI is set in a
  monospace-style sans), both served via inline Cloudflare `cf-fonts`
  `@font-face` blocks — in the recreation load them from Google Fonts `<link>`
  instead. The rendered DOM is the reference below; the TEMPLATES.md screenshot
  (`cardboard-free-template.jpg`, 1200×946) confirms the visual design: dark
  full-bleed office-team photo hero with the huge white serif headline "We
  create awesome stuff." over a 30% black overlay, small "A website template
  by Colorlib" kicker, circular white play button; below the fold a white
  "Latest Work" section with a dark serif title, grey lorem, an amber "View All
  Portfolio" link, and the top of the 2×2 image grid (packaging product shot
  left, white bottle shot right).
- **Section order (1:1):**
  1. `header > nav.navbar.navbar-expand-lg.bg-dark` — dark navbar
     (`background: #343a40`): left brand "Kraft"; right nav links **Home**
     (`.active`), About, **Services** (dropdown: Branding, Web Design, App
     Design, Start Up), Projects, Contact; then a search form (magnifier icon
     + input placeholder "Search...").
  2. `div.slider-item.overlay` — full-viewport hero (`height: calc(100vh)`,
     `min-height: 700px`, cover background photo; `:before` overlay
     `background: #000; opacity: .3`). Centered kicker `p` "A website template
     by Colorlib" (paraphrased in the recreation), `h1` **"We create awesome
     stuff."** (`font-size: 7rem; color: #fff; font-weight: 700`), circular
     60px white play button opening a YouTube modal
     (`https://www.youtube.com/watch?v=_VnYSoMI-9Q`).
  3. `div.section.portfolio-section` — white portfolio section: centered
     `h2` **"Latest Work"** (DM Serif Display), lorem paragraph, link **"View
     Portfolio"** in brand amber; 2×2 grid of work thumbs (image with
     `border: 10px solid #fff` + hover caption overlay `opacity: 0` → 1 with
     white title + `rgba(255,255,255,0.5)` category): **Startup Brand** /
     Business, **Corporate Design** / Design, **Unpacked Branding** /
     Business, **Rebranding Work** / Business; centered square outline "More
     Portfolio" button.
  4. `div.section` — "Who We Are" split: text half with amber eyebrow
     **"Who We Are"**, `h2` **"Do Things That Matters. Plan. Create. Grow."**,
     two lorem paragraphs, square outline "Learn More" button; image half —
     dotted-paper pattern behind the main photo + a smaller overlapping photo
     offset bottom-right.
  5. `div.section` — services row of four cards: 3rem amber icon + heading +
     lorem — **Designing** (magnet), **Branding Identity** (desktop),
     **Mobile Application** (smartphone), **Search Engine** (magnifier).
  6. `div.section.bg-light` — light (`#f8f9fa`) testimonial carousel: centered
     `h2` **"Testimonial"** + card (60px circular avatar `border: 5px solid
     #fff` + name + "Customer Corp." meta + blockquote) — four cards (**Carl
     Smith**, **Craig Darren**, **John Smith** ×2), auto-advancing with
     prev/next arrows + dots.
  7. `div.bg-primary` — amber (`#ffc107`) full-width CTA band: white `h3`
     **"Let's do more together"**, white lorem, square outline-white "Get In
     Touch!" button.
  8. `footer.site-footer` — **amber footer** (`background: #ffc809`, black
     text): four-column row — **About Kraft** blurb + 4 circular social icons
     (twitter / facebook / linkedin / instagram), **Contact Info** (Address
     "34 Street Name, City Name Here, United States", Telephone "+1 242 4942
     290", Email "info@yourdomain.com"), **Quick Links** (About, Terms of
     Use, Disclaimers, Contact); bottom bar copyright + the repo-standard
     Component Dock credit.
  9. `div#loader` — fullscreen loader with circular SVG spinner (stroke
     **#ffc107** amber) — carried in the React twin as a page-level loader
     treatment only where implemented; the recreation's section list above is
     the binding order.
- **Design tokens extracted from `css/style.css` (Bootstrap 4 base + custom):**
  - Fonts: **"DM Serif Display", sans-serif** for `h1,h2,h3` (hero h1 white
    weight 700); **"Roboto Mono"** for body/UI (`body` default, 1rem/1.5,
    `#212529`). Google Fonts `<link>` in the root layout.
  - Brand amber: **#ffc107** — `--primary`; CTA band bg, "Who We Are" kicker,
    "View All Portfolio" link, service icons, loader stroke; hover variant
    **#d39e00**.
  - Signature footer amber: **#ffc809** — `.site-footer` background (black
    text on amber).
  - Dark: **#343a40** — navbar. Light: **#f8f9fa** — testimonial section.
    Body text **#212529**; muted **#6c757d**; hairline **#dee2e6** (`body {
    border-top: 2px solid #dee2e6 }`).
  - Buttons: **square** (`border-radius: 0`), 2px border, uppercase, bold
    13px, letter-spacing .2em, padding 10px 20px; `.btn-outline-white` /
    `.btn-outline-black` hover inverts.
  - Work thumbs: images with **10px solid white border**; hover caption
    overlay centers the white title + `rgba(255,255,255,0.5)` category,
    opacity 0 → 1.
  - Play button: 60px white circle inside a centered wrap.
  - Testimonial avatar: 60px circle, white border; card max-width 700px.
  - Section rhythm: `.section { padding: 7em 0 }` (≈ `py-24 lg:py-28`); hero
    full-viewport (100vh / min-height 700px) with `rgba(0,0,0,0.3)` overlay.
  - Micro-detail: `img-dotted-bg` dotted paper pattern (200×400px) behind the
    about image, offset -50px top-left (CSS radial-gradient dots in the
    recreation).
- **Recreation decisions (carried 1:1 from the React twin):** navbar = dark
  #343a40 bar (Roboto Mono uppercase logo "Kraft" + Home/About/Services
  dropdown/Projects/Contact links + search input with Search icon; mobile:
  collapse toggle with aria-expanded); hero = full-viewport cover photo
  (picsum `kraft-hero`) + rgba(0,0,0,0.3) overlay, kicker "A free template by
  Kraft", huge DM Serif Display headline "We create awesome stuff.", 60px
  white circle play link (lucide Play, `target="_blank"` YouTube link);
  portfolio = 2×2 grid of picsum work images with 10px white border and hover
  caption overlay, amber "View All Portfolio" link, "More Portfolio" outline
  button; about = split with dotted bg detail (CSS radial-gradient dots) +
  two stacked picsum images; services = 4 columns (lucide Magnet,
  MonitorSmartphone, Smartphone, Search, 3rem amber); testimonial = bg-light
  carousel of 4 cards (60px round avatar + name + "Customer Corp." + quote,
  auto-advancing every 5s with arrows + dots, accessible); CTA band = amber
  bg, white heading + "Get In Touch!" outline button; footer = **amber
  #ffc809** with 3 columns (About + 4 social circles, Contact Info rows,
  Quick Links) + bottom bar with the repo-standard credit; images
  `picsum.photos/seed/kraft-N/w/h`; fonts DM Serif Display + Roboto Mono via
  Google Fonts `<link>`; icons via lucide-react + inline-SVG brand icons.

Kraft lives in `apps/kraft` and uses shared components from `packages/ui`
(cn).

## Requirements

### Requirement: Dark navigation bar

The system SHALL render a dark navbar with the site brand, primary links, a
Services dropdown, and a search field.

#### Scenario: Navbar content

- **GIVEN** the Kraft page is rendered
- **WHEN** the navbar is displayed at the top of the page
- **THEN** it SHALL have a dark (#343a40) background on mobile and overlay the
  hero transparently on desktop
- **AND** it SHALL show the site name "Kraft" on the left
- **AND** it SHALL show the links Home (active), About, Projects, and Contact
- **AND** it SHALL show a search input with the placeholder "Search..." and a
  search icon

#### Scenario: Services dropdown

- **GIVEN** the navbar is displayed
- **WHEN** the user activates the Services item
- **THEN** a dropdown SHALL open listing Branding, Web Design, App Design,
  and Start Up

#### Scenario: Mobile navigation

- **GIVEN** the navbar is displayed on a narrow viewport
- **WHEN** the user activates the toggler
- **THEN** the navigation links SHALL be revealed/collapsed with the
  appropriate aria-expanded state

### Requirement: Full-viewport hero

The system SHALL render a full-height hero with a photographic background,
dark overlay, headline, kicker, and a circular play button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL be full-viewport height with a cover background image and
  a dark overlay
- **AND** it SHALL show a small kicker line above the headline
- **AND** it SHALL show the headline "We create awesome stuff." in a large
  white serif (DM Serif Display) typeface
- **AND** it SHALL show a circular white play button centered below the
  headline

#### Scenario: Play button

- **GIVEN** the hero is displayed
- **WHEN** the user activates the play button
- **THEN** the button SHALL be an accessible link opening the video URL in a
  new tab

### Requirement: Portfolio grid

The system SHALL render a "Latest Work" section with a 2×2 grid of image
items that reveal a caption overlay on hover.

#### Scenario: Section header

- **GIVEN** the portfolio section is displayed
- **WHEN** its heading area renders
- **THEN** it SHALL show the heading "Latest Work" and a "View All Portfolio"
  link in the brand amber color

#### Scenario: Work items

- **GIVEN** the portfolio grid is displayed
- **WHEN** the four work items render
- **THEN** each item SHALL be an image with a 10px white border, a title, and
  a category label ("Startup Brand" / "Business", "Corporate Design" /
  "Design", "Unpacked Branding" / "Business", "Rebranding Work" / "Business")

#### Scenario: Hover caption

- **GIVEN** a work item is displayed
- **WHEN** the user hovers or focuses the item
- **THEN** a centered caption overlay SHALL fade in showing the title in
  white and the category in semi-transparent white

#### Scenario: More Portfolio button

- **GIVEN** the portfolio section is displayed
- **WHEN** the user reaches the end of the grid
- **THEN** a square outline "More Portfolio" button SHALL be shown

### Requirement: About section

The system SHALL render a split "Who We Are" section with an amber eyebrow,
serif heading, outline button, and a dotted-background image composition.

#### Scenario: About content

- **GIVEN** the about section is displayed
- **WHEN** the section renders
- **THEN** it SHALL show the uppercase amber label "Who We Are"
- **AND** it SHALL show the serif heading "Do Things That Matters. Plan.
  Create. Grow."
- **AND** it SHALL show supporting paragraphs and a square outline "Learn
  More" button
- **AND** the image side SHALL show a main image with a dotted background
  detail and a smaller overlapping image

### Requirement: Services row

The system SHALL render a four-column services row with amber icons.

#### Scenario: Service cards

- **GIVEN** the services section is displayed
- **WHEN** the four cards render
- **THEN** each card SHALL show an amber icon, a heading, and a short
  description
- **AND** the headings SHALL be Designing, Branding Identity, Mobile
  Application, and Search Engine

### Requirement: Testimonial carousel

The system SHALL render a light-background testimonial carousel with avatar,
name, and quote cards.

#### Scenario: Testimonial content

- **GIVEN** the testimonial section is displayed
- **WHEN** the carousel renders
- **THEN** it SHALL have a light (#f8f9fa) background and the heading
  "Testimonial"
- **AND** it SHALL show a card with a circular avatar photo, a name, a
  "Customer Corp." label, and a quote
- **AND** the carousel SHALL advance between cards (auto or via controls)
  with accessible navigation

### Requirement: Call-to-action band

The system SHALL render an amber full-width CTA band with a heading and an
outline button.

#### Scenario: CTA content

- **GIVEN** the CTA band is displayed
- **WHEN** the band renders
- **THEN** it SHALL have the brand amber (#ffc107) background
- **AND** it SHALL show the white heading "Let's do more together" and a
  supporting white paragraph
- **AND** it SHALL show a square outline "Get In Touch!" button

### Requirement: Amber footer

The system SHALL render the signature amber footer with about text, social
links, contact info, quick links, and the bottom credit bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL have the amber (#ffc809) background with black text
- **AND** it SHALL show an "About Kraft" column with a description and four
  social icon links (Twitter, Facebook, LinkedIn, Instagram)
- **AND** it SHALL show a "Contact Info" column with Address, Telephone, and
  Email rows
- **AND** it SHALL show a "Quick Links" column with About, Terms of Use,
  Disclaimers, and Contact
- **AND** the bottom bar SHALL carry the repo-standard footer credit

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and page metadata carrying the document title.

#### Scenario: Full page render

- **GIVEN** the Kraft app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose navbar, hero, portfolio, about, services,
  testimonial, CTA band, and footer in the original's order
- **AND** the `metadata` export of the root layout SHALL carry the title
  "Kraft — Creative Agency" (static export has no runtime `document.title`)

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
`apps/kraft/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/kraft/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

1. `index.html` `<title>`/`<meta name="description">` → the `metadata` export
   of `src/app/layout.tsx` (title "Kraft — Creative Agency"; description
   ported with "built with React" → "built with Next.js").
2. `index.html` DM Serif Display + Roboto Mono `300;400;500;700`
   `css2?family=` `<link>` + both preconnects → the root layout `<head>`
   (verbatim).
3. Vite `src/index.css` → `src/app/globals.css`: `@import 'tailwindcss'` +
   the conventions-required `@source` lines (`../..` and
   `../../../../packages/ui/src`); the twin's class-based
   `@custom-variant dark` KEPT 1:1 (light-only template, kept for
   shared-ui parity); `@theme` tokens ported 1:1 (brand #ffc107, brand-dark
   #d39e00, footer #ffc809, night #343a40, fog #f8f9fa, ink #212529, mist
   #6c757d, line #dee2e6, Roboto Mono `--font-sans` + DM Serif Display
   `--font-display`, body `border-top: 2px solid #dee2e6`); the font comment
   reworded for the root layout.
4. `main.tsx` / `App.tsx` → `src/app/page.tsx` (server component; the twin's
   `useEffect(document.title)` is dropped — the title lives in `metadata` —
   everything else, including the `flex min-h-screen flex-col bg-white
font-sans text-ink` wrapper, the skip link, the `main flex-1` landmark and
   the exact section order, is kept 1:1).
5. **`'use client'` on exactly 2 files** — every file that itself uses a hook
   or an event handler: `Navbar` (menu + Services-dropdown state, search
   submit), `Testimonials` (index state + 5s autoplay interval). `Hero`,
   `Portfolio`, `About`, `Services`, `CtaBand`, `Footer`, `social-icons`,
   `buttons`, `page` and `layout` stay server components (the footer's
   `new Date().getFullYear()` renders once at build time under static
   export).
6. ui-import swap: `@free-react-templates/ui` → `@free-nextjs-templates/ui`
   (`cn` in Navbar, Portfolio, Testimonials — the twin's only ui imports).
7. ONE recorded copy delta: the footer copyright line `© <year> Kraft — Free
   React Template` → `© <year> Kraft — Free Next.js Template`, with the
   matching `Footer.test.tsx` assertion updated to the same literal (same
   guarantee, no assertion weakened).
8. `App.test.tsx` → `page.test.tsx` (the `document.title` assertion moves
   out; skip link + landmark + the full within(main) heading-order assertion
   stay) + `layout.test.tsx` (title / description / DM Serif Display + Roboto
   Mono stylesheet / `lang`).
9. App-level `vitest.config.ts` carries the `oxc: { jsx: { runtime:
   'automatic' } }` override (the tsconfig's `jsx: "preserve"` would emit
   raw JSX in the test pipeline) — same as every other app here.
10. Plain `<img>` tags (no `next/image`), hash anchors via plain `<a>` (no
    `next/link` needed for same-page anchors), `next.config.mjs` with
    `output: 'export'` + `images.unoptimized`.
11. No react-router, no `import.meta.env`, no Vite plugin, no
    `document.title` effect, no deploy config (Next demo deploy target is
    an open decision — see PIPELINE.md).

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `bash scripts/verify-app.sh kraft` passes: typecheck → lint →
      vitest (100% coverage) → build.
- [x] Section order matches the original 1:1 (navbar → hero → portfolio →
      about → services → testimonial → CTA band → footer).
- [x] Design tokens applied: brand amber #ffc107 (CTA band, "Who We Are"
      kicker, "View All Portfolio" link, service icons), footer amber
      #ffc809, dark navbar #343a40, light #f8f9fa (testimonials), DM Serif
      Display (headings) + Roboto Mono (body), square outline buttons
      (2px, uppercase, bold, 10px 20px).
- [x] Navbar has brand, Home/About/Services dropdown/Projects/Contact links,
      and a search input with icon; mobile toggler works with aria-expanded.
- [x] Hero is full-viewport with cover photo, dark overlay, kicker, huge white
      serif headline "We create awesome stuff.", and a circular white play
      button linking out.
- [x] Portfolio renders a 2×2 grid of 10px-white-bordered images with hover
      caption overlays (title + category), an amber "View All Portfolio" link,
      and a "More Portfolio" outline button.
- [x] About split shows the amber uppercase eyebrow, serif heading, outline
      "Learn More" button, and the dotted-bg image composition with an
      overlapping second image.
- [x] Services row renders four cards with 3rem amber icons (Designing,
      Branding Identity, Mobile Application, Search Engine).
- [x] Testimonial carousel renders on light bg with round avatars, names,
      "Customer Corp." labels, and quotes, with accessible navigation
      (auto-advance + arrows + dots).
- [x] CTA band is amber with white "Let's do more together" heading and an
      outline "Get In Touch!" button.
- [x] Footer is amber #ffc809 with About + 4 social icons, Contact Info rows,
      Quick Links, and the repo-standard bottom credit.
- [x] `metadata` title and description ported from the twin's index.html
      (React → Next.js in the description) and asserted in
      `layout.test.tsx`.
- [x] `'use client'` on exactly the 2 hook/handler files listed above; all
      other components, `page` and `layout` stay directive-free.
- [x] All images are picsum-seeded placeholders (no ColorLib assets).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in this
      spec, TEMPLATES.md and the PR.
