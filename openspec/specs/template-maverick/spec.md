# Template: Maverick (Personal Portfolio / CV)

## Purpose

Maverick is a single-page personal portfolio / CV website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
React pipeline's `apps/maverick` app, which itself is an original recreation
of the ColorLib free "Clark" design (see TEMPLATES.md — the source is listed
FOUR times: Bootstrap line 363, Business line 2384, One Page line 2471 and
Portfolio line 2797 — ALL FOUR rows flip `[x]` at bookkeeping), built under
the monorepo stack: Next.js 16 App Router with static export
(`output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript.

The original is a dark freelance-web-designer portfolio: a transparent
navbar over a black hero (two stacked slides — cutout portraits right,
"I'm Alex Maverick" headline with an amber highlighted name, "A Freelance
Web Designer" subline, amber "Hire me" + white-ghost "My works" pill
buttons), an About section (portrait left; "About Me" heading, lorem,
personal-info list, "120 Project complete" counter, amber "Download CV"
button), a Resume section (six dark cards in a 2-column grid — three
education entries and three job roles, each with an amber date, white
title and uppercase institution), a Services section (six cards with large
amber icons that flip to an amber background on hover), a Skills section
(six amber progress bars), a Projects masonry grid (six photo tiles with a
black hover overlay), a Blog section (three image + meta + title cards), a
photo-backed counter band (Awards / Complete Projects / Happy Customers /
Cups of coffee), an amber "I'm Available for freelancing" hire-me band, a
Contact section (four icon info boxes + name/email/subject/message form +
photo), and a black four-column footer. The brand accent is **amber
`#ffbd39`** on a **black `#000000`** background, the **Poppins** font
family, **pill (40px radius)** buttons, and a `7em`/`py-24` vertical section
rhythm with oversized faint watermark headings. Maverick recreates that
structure section-for-section with matching layout, colors, typography, and
content types (no ColorLib assets copied).

## Design reference (replication findings)

Inherited from the React prep (`free-react-templates` spec
`template-maverick`) — the React twin is the PRIMARY reference for this
port:

- **Original:** ColorLib "Clark" — `https://colorlib.com/wp/template/clark/`
  (personal portfolio / CV style, listed in FOUR TEMPLATES.md categories —
  all four flip `[x]` at bookkeeping; no other spec targets this source).
- **Preview URL:** `https://preview.colorlib.com/theme/clark/` — **HTTP 200**
  (39.9 KB), structure + tokens taken from that live DOM and its
  `css/style.css` (72.8 KB).
- **Screenshot:** `clark-free-template.jpg` — hero is **solid black** with a
  cutout portrait top-right and a second portrait bottom-left; "HELLO!"
  amber uppercase; headline white with the highlighted word in amber; "HIRE
  ME" solid amber pill + "MY WORKS" white-outline ghost pill; navbar brand
  white with the active link amber-underlined. All interior sections stay on
  black with amber accents.
- **Section structure (1:1, from the live DOM, in order):** transparent
  navbar (brand white, links Home / About / Resume / Services / Skills /
  Projects / My Blog / Contact — 16px white, amber underline on active +
  hover; scrolled → fixed `#000000` with a soft shadow; mobile black bar +
  hamburger → slide-in menu) → black 750px hero (amber uppercase
  "Hello!" subheading, 60px weight-800 white `h1` with amber span, 30px
  `h2`, lorem, amber "Hire me" + white-ghost "My works" pills, cutout
  portrait right; the original is a 2-slide owl carousel — the recreation
  stacks both slides) → About (portrait left, "About"/"About Me" heading +
  lorem, personal-info list Name / Date of birth / Address / Zip code /
  Email / Phone, amber "120 Project complete" counter, amber pill
  "Download CV") → Resume (faint 7vw "Resume" watermark, 2-column grid of
  6 cards `rgba(255,255,255,0.1)` — education Master Degree of Design /
  Bachelor's Degree of C.A / Diploma in Computer, experience Art & Creative
  Director / Wordpress Developer / UI/UX Designer, each amber 26px date +
  white 26px title + amber uppercase institution + lorem; centered amber
  "Download CV" pill below) → Services (watermark heading, 6 cards 3-col —
  Web Design, Photography, Web Developer, App Developing, Branding,
  Product Strategy; 60px amber lucide icons; hover flips card bg to
  `#ffbd39`, icon white, title black) → Skills (6 progress bars: track
  10px `#1a1a1a`, fill amber — Photoshop 90%, jQuery 85%, HTML5 95%,
  CSS3 90%, WordPress 70%, SEO 80%) → Projects (4/8 masonry of 6 photo
  tiles, black overlay opacity 0 → 0.9 with centered title + category on
  hover) → Blog (3 cards: 350px image, meta June 21, 2019 · Admin · 3,
  20px title link white → amber hover, lorem excerpt) → counter band
  (photo bg + `bg-black/70`, four `#191919` boxes: Awards 15 / Complete
  Projects 2500 / Happy Customers 980 / Cups of coffee 250, amber numbers
  count up 0 → target on scroll-into-view via `requestAnimationFrame`,
  instant final value when `IntersectionObserver` is unavailable) →
  hire-me band (amber `#ffbd39` over the same photo with `bg-brand/80`,
  white 40px weight-900 "I'm Available for freelancing" + lorem + black
  pill "Hire me", `-mt-[70px]` overlap of the counter section) → Contact
  (4 info boxes — Address 198 West 21th Street, Suite 721 New York NY
  10016 / Contact Number + 1235 2355 98 / Email Address info@yoursite.com /
  Website yoursite.com — 100px circular `rgba(255,255,255,0.1)` icons; then
  photo left + white form panel right: Your Name / Your Email / Subject /
  Message textarea rows=7, 52px radius-5 inputs, amber pill "Send Message",
  zod validation with per-field `role="alert"` errors and a
  `role="status"` success swap) → black 4-column footer (About lorem +
  3 circular inline-SVG socials Twitter/Facebook/Instagram; Links Home /
  About / Services / Projects / Contact; Services Web Design / Web
  Development / Business Strategy / Data Analysis / Graphic Design; Have a
  Questions? with map-pin/phone/envelope rows — 203 Fake St. Mountain View,
  San Francisco, California, USA / +2 392 3929 210 / info@yourdomain.com;
  centered copyright bar + Component Dock credit).
- **Behavior notes:** navbar transparent over the hero and fixed black on
  scroll; the hero is a static two-slide stack (owl carousel acceptable as
  a stack); counters animate from 0; the contact form validates
  client-side + success state (no backend); all links are in-page anchors
  (single-page original).

## Design tokens (extracted from `css/style.css` in the React prep)

- Brand primary: **#ffbd39** (golden amber — button bg, hero headline span,
  resume dates, progress fills, service icons, hire-me band, counter
  numbers, nav active underline).
- Brand dark: **#e6a91f** (amber hover).
- Backgrounds: page/hero/footer **#000000**; card surfaces
  **rgba(255,255,255,0.1)**; counter boxes **#191919**; progress track
  **#1a1a1a**; watermark text **rgba(255,255,255,0.1)**; body copy
  **rgba(255,255,255,0.7)**, faint copy **rgba(255,255,255,0.6)**.
- Fonts: **Poppins** (weights 300–900) for everything; headings weight
  800/900. Served via the Google Fonts `<link>` in the root layout
  (same approach as every app here — `next/font`'s bundler-only loader
  does not run under vitest).
- Buttons: **border-radius 40px** (pill), `px-6 py-3` 16px semibold;
  amber primary (black text) + white-outline ghost.
- Navbar: transparent → fixed `#000000` + `0 0 10px 0 rgba(0,0,0,0.1)`
  shadow once scrolled; 16px white links, amber 2px underline active/hover.
- Hero: 750px; subheading 14px weight 600 uppercase `tracking-[3px]`
  amber; `h1` 60px weight 800 white (amber span); `h2` 30px weight 400.
- Heading rows: 13px uppercase `tracking-[3px]` amber subheading + 50px
  weight-700 white `h2` + centered lorem; 7vw watermark behind.
- Section rhythm: `py-24 lg:py-28` (≈96–112px, the twin's port of `7em`).
- Imagery: all photos are picsum-seeded placeholders —
  `https://picsum.photos/seed/maverick-<n>/<w>/<h>` (portraits maverick-1
  / -2, projects maverick-3..8, blog maverick-9..11, counter/hire-me bg
  maverick-12, contact maverick-13); icons from `lucide-react` (pen-tool,
  camera, code-2, smartphone, flask-conical, presentation, download,
  message-square, map-pin, phone, mail, globe, menu, x; brand social icons
  via inline SVG in `icons.tsx`); no ColorLib assets.

## Requirements

### Requirement: Header

The system SHALL render a fixed header with a logo and the full navigation
menu.

#### Scenario: Header renders on desktop

- **GIVEN** the Maverick app is rendered at a desktop viewport
- **WHEN** the page is displayed
- **THEN** a transparent header SHALL render at the top with the logo
  ("MAVERICK", white text) on the left
- **AND** the menu SHALL list Home, About, Resume, Services, Skills,
  Projects, My Blog and Contact
- **AND** the active link and link hover SHALL use the amber `#ffbd39`
  underline accent
- **AND** the header SHALL turn black with a soft shadow once the page is
  scrolled

#### Scenario: Mobile menu

- **GIVEN** the Maverick app is rendered at a mobile viewport
- **WHEN** the hamburger toggle is activated
- **THEN** a slide-in menu SHALL open with the same links
- **AND** the toggle SHALL expose `aria-expanded` and the menu SHALL be
  keyboard-operable (close via toggle / Escape / link click)

### Requirement: Hero slider

The system SHALL render a black hero with the intro headline and two CTA
buttons.

#### Scenario: Hero renders

- **GIVEN** the Maverick app is rendered
- **WHEN** the hero section is displayed
- **THEN** a 750px black hero SHALL render with the amber uppercase
  subheading "Hello!"
- **AND** an `h1` SHALL render with white text and an amber highlighted
  span ("I'm **Alex Maverick**")
- **AND** a 30px `h2` SHALL render below ("A Freelance Web Designer")
- **AND** a portrait image SHALL render on the right side (picsum seed
  maverick-1)
- **AND** an amber pill "Hire me" button and a white-outline ghost "My
  works" button SHALL render

#### Scenario: Second hero slide

- **GIVEN** the hero is displayed
- **WHEN** the second (stacked) slide is rendered
- **THEN** an `h1` "I'm a web designer" + "based in London" `h2` SHALL
  render with the same subheading and buttons
- **AND** the section SHALL be labelled `aria-label="Introduction"`

### Requirement: About section

The system SHALL render a two-column About section with a portrait, personal
details, a stat counter and a download button.

#### Scenario: About renders

- **GIVEN** the Maverick app is rendered
- **WHEN** the About section is displayed
- **THEN** a portrait image SHALL render in the left column
- **AND** the right column SHALL render the subheading "About" and the
  heading "About Me" with a lorem paragraph
- **AND** a personal-info list SHALL render with the labels Name, Date of
  birth, Address, Zip code, Email and Phone (labels white, values light)
- **AND** the counter "120 Project complete" SHALL render with the number
  in amber
- **AND** an amber pill "Download CV" button SHALL render

### Requirement: Resume grid

The system SHALL render a Resume section with six education/experience
cards and a download button.

#### Scenario: Resume cards render

- **GIVEN** the Maverick app is rendered
- **WHEN** the Resume section is displayed
- **THEN** the subheading "Resume" and heading "Resume" with a lorem
  paragraph SHALL render, with a large faint "Resume" watermark behind
- **AND** six cards SHALL render in a two-column grid, each with an amber
  date, a white 26px title, an amber uppercase institution and a lorem
  paragraph
- **AND** the education cards SHALL be Master Degree of Design
  (2014-2015), Bachelor's Degree of C.A (2014-2015) and Diploma in
  Computer (2008-2009)
- **AND** the experience cards SHALL be Art & Creative Director
  (2014-2015), Wordpress Developer (2014-2015) and UI/UX Designer
  (2008-2009)
- **AND** a centered amber pill "Download CV" button SHALL render below
  the grid

### Requirement: Services cards

The system SHALL render a Services section with six icon cards that flip to
an amber background on hover.

#### Scenario: Services render

- **GIVEN** the Maverick app is rendered
- **WHEN** the Services section is displayed
- **THEN** the subheading "Services" and heading "Services" with a lorem
  paragraph SHALL render, with a large faint "Services" watermark behind
- **AND** six cards SHALL render in a three-column grid, each with a large
  amber icon and an uppercase letter-spaced title
- **AND** the cards SHALL be titled Web Design, Photography, Web Developer,
  App Developing, Branding and Product Strategy (the twin corrects the
  original's "Phtography" typo — recorded in the React prep)
- **AND** hovering a card SHALL turn its background amber `#ffbd39`, its
  icon white and its title black

### Requirement: Skills progress bars

The system SHALL render a Skills section with six amber progress bars.

#### Scenario: Skills render

- **GIVEN** the Maverick app is rendered
- **WHEN** the Skills section is displayed
- **THEN** the subheading "My Skills" and heading "My Skills" SHALL render
- **AND** six progress bars SHALL render with amber `#ffbd39` fills on a
  `#1a1a1a` 10px track, each exposing `role="progressbar"` with
  aria-valuenow/min/max and a label
- **AND** the bars SHALL show Photoshop 90%, jQuery 85%, HTML5 95%, CSS3
  90%, WordPress 70% and SEO 80%

### Requirement: Projects grid

The system SHALL render a Projects section with a masonry grid of photo
tiles and a hover overlay.

#### Scenario: Projects render

- **GIVEN** the Maverick app is rendered
- **WHEN** the Projects section is displayed
- **THEN** the subheading "Our Projects" and heading "Our Projects" with a
  lorem paragraph SHALL render
- **AND** six photo tiles SHALL render in the 4/8 masonry layout (one
  4-col tile, one 8-col tile, two stacked in an 8-col, two stacked in a
  4-col)
- **AND** each tile SHALL reveal a black overlay (opacity 0.9) with a
  centered title and category on hover

### Requirement: Blog cards

The system SHALL render a Blog section with three article cards.

#### Scenario: Blog renders

- **GIVEN** the Maverick app is rendered
- **WHEN** the Blog section is displayed
- **THEN** the subheading "Our Blog" and heading "Our Blog" with a lorem
  paragraph SHALL render
- **AND** three cards SHALL render, each with a 350px image, a meta row
  (June 21, 2019 · Admin · 3 comments), a 20px title link (white, amber on
  hover) and a lorem excerpt

### Requirement: Counter band

The system SHALL render a photo-backed stats band with four animated
counters.

#### Scenario: Counters render

- **GIVEN** the Maverick app is rendered
- **WHEN** the counter section is displayed
- **THEN** a photo background with a dark overlay SHALL render
- **AND** four `#191919` stat boxes SHALL render with an amber number and
  a label: Awards, Complete Projects, Happy Customers and Cups of coffee
- **AND** the numbers SHALL animate from 0 to their target when scrolled
  into view, and SHALL render the final value immediately when
  `IntersectionObserver` is unavailable

### Requirement: Hire-me band

The system SHALL render an amber full-width freelancing call-to-action.

#### Scenario: Hire-me band renders

- **GIVEN** the Maverick app is rendered
- **WHEN** the hire-me band is displayed
- **THEN** an amber `#ffbd39` band SHALL render with the white 40px
  heading "I'm Available for freelancing" and a lorem paragraph
- **AND** the band SHALL overlap the preceding section's bottom edge
  (`-mt-[70px]`) and carry a black pill "Hire me" button

### Requirement: Contact section

The system SHALL render a Contact section with four info boxes and a
contact form.

#### Scenario: Contact info boxes render

- **GIVEN** the Maverick app is rendered
- **WHEN** the Contact section is displayed
- **THEN** the subheading "Contact Me" and heading "Contact Me" with a
  lorem paragraph SHALL render
- **AND** four info boxes SHALL render in a row, each with a circular
  icon, a title and a value: Address (198 West 21th Street, Suite 721 New
  York NY 10016), Contact Number (+ 1235 2355 98), Email Address
  (info@yoursite.com) and Website (yoursite.com)

#### Scenario: Contact form validates

- **GIVEN** the contact form is displayed
- **WHEN** the user submits empty fields or an invalid email
- **THEN** per-field `role="alert"` errors SHALL show and the form SHALL
  NOT submit
- **AND** submitting valid data SHALL swap the panel to a `role="status"`
  success message without a page reload

### Requirement: Footer

The system SHALL render a black four-column footer.

#### Scenario: Footer renders

- **GIVEN** the Maverick app is rendered
- **WHEN** the page is scrolled to the bottom
- **THEN** a black footer SHALL render with four columns: About (lorem +
  three circular social icons: twitter, facebook, instagram), Links
  (Home, About, Services, Projects, Contact), Services (Web Design, Web
  Development, Business Strategy, Data Analysis, Graphic Design) and Have
  a Questions? (address, phone +2 392 3929 210, email
  info@yourdomain.com)
- **AND** a centered copyright bar SHALL render ("Copyright © <year> All
  rights reserved | This template is made with ❤ by Maverick")
- **AND** the repo-standard Component Dock credit SHALL render below it

### Requirement: Page composition

The system SHALL compose all sections in the original's order in a single
page.

#### Scenario: Full page render

- **GIVEN** the Maverick app is rendered
- **WHEN** the page loads
- **THEN** the sections SHALL appear in order: header → hero → About →
  Resume → Services → Skills → Projects → Blog → counter band → hire-me
  band → Contact → footer
- **AND** the document title SHALL be "Maverick — Freelance Web Designer"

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
`apps/maverick/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/maverick/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

1. `index.html` `<title>`/`<meta name="description">` → the `metadata`
   export of `src/app/layout.tsx` (title "Maverick — Freelance Web
   Designer"; description ported with "built with React" → "built with
   Next.js").
2. `index.html` Poppins `300;400;500;600;700;800;900` `css2?family=`
   `<link>` + both preconnects → the root layout `<head>` (verbatim).
3. Vite `src/index.css` → `src/app/globals.css`: `@import 'tailwindcss'` +
   the conventions-required `@source` lines (`../..` and
   `../../../../packages/ui/src`); the twin's class-based
   `@custom-variant dark` KEPT 1:1 (dark-only template, kept for
   shared-ui parity); `@theme` tokens ported 1:1 (brand #ffbd39,
   brand-dark #e6a91f, ink #000000, card rgba(255,255,255,0.1), counter
   #191919, track #1a1a1a, watermark rgba(255,255,255,0.1), muted
   rgba(255,255,255,0.7), faint rgba(255,255,255,0.6), Poppins
   `--font-sans`, `html { scroll-behavior: smooth }`); the font comment
   reworded for the root layout.
4. `main.tsx` / `App.tsx` → `src/app/page.tsx` (server component; the
   twin's `useEffect(document.title)` is dropped — the title lives in
   `metadata` — everything else, including the `flex min-h-screen
flex-col bg-black font-sans text-body` wrapper and the `main flex-1`
   landmark holding all 10 sections in the exact order, is kept 1:1).
5. **`'use client'` on exactly 3 files** — every file that itself uses a
   hook or an event handler: `Header` (scroll listener + mobile menu +
   Escape), `CounterBand` (IntersectionObserver + counter animation),
   `Contact` (form state). The other 9 components, `icons`, `data`,
   `lib/forms`, `page` and `layout` stay server components (the footer's
   `new Date().getFullYear()` renders once at build time under static
   export).
6. ui-import swap: `@free-react-templates/ui` → `@free-nextjs-templates/ui`
   (`cn` in Header — the twin's only ui import).
7. ZERO copy deltas: the twin's footer already credits Component Dock and
   carries no React-monorepo wording; every shared file is byte-identical
   to the twin apart from the directive and the import swap.
8. `App.test.tsx` → `page.test.tsx` (the `document.title` assertion moves
   out; the 9-id section order + the headings + the landmarks stay) +
   `layout.test.tsx` (title / description / Poppins stylesheet / `lang`).
9. App-level `vitest.config.ts` carries the `oxc: { jsx: { runtime:
'automatic' } }` override (the tsconfig's `jsx": "preserve"` would emit
   raw JSX in the test pipeline) — same as every other app here.
10. Plain `<img>` tags (no `next/image`), hash anchors via plain `<a>` (no
    `next/link` needed for same-page anchors), `next.config.mjs` with
    `output: 'export'` + `images.unoptimized`.
11. No react-router, no `import.meta.env`, no Vite plugin, no
    `document.title` effect, no deploy config (Next demo deploy target is
    an open decision — see PIPELINE.md).

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `bash scripts/verify-app.sh maverick` passes: typecheck → lint →
      vitest (100% coverage) → build.
- [x] Section order matches the original 1:1 (header → hero → About →
      Resume → Services → Skills → Projects → Blog → counter band →
      hire-me band → Contact → footer).
- [x] Design tokens applied: brand `#ffbd39` / brand-dark `#e6a91f`, ink
      `#000000`, card `rgba(255,255,255,0.1)`, counter `#191919`, track
      `#1a1a1a`, watermark `rgba(255,255,255,0.1)`, Poppins headings
      weight 800/900, 7vw watermark headings, `py-24 lg:py-28` rhythm.
- [x] Buttons are pill-shaped (40px radius): amber primary (black text) + white-outline ghost.
- [x] Header transparent → fixed black on scroll with the amber underline
      active/hover; mobile menu keyboard-operable (toggle / Escape / link
      click).
- [x] Hero: 750px black, two stacked slides, amber-highlighted h1s, both
      CTA pills per slide, picsum portraits.
- [x] Resume: 6 cards in 2 columns with amber dates; Services hover flips
      card to amber bg / white icon / black title; Skills bars expose
      `role="progressbar"` with correct aria values.
- [x] Projects 4/8 masonry with the 0.9 hover overlay; Blog 3 cards with
      the meta row; counters animate 0 → target in view (instant when
      IntersectionObserver is missing).
- [x] Contact form: name/email/subject/message, zod validation with
      per-field errors, `role="status"` success swap, no page reload.
- [x] All images are picsum-seeded placeholders (no ColorLib assets); icons
      from lucide-react / inline SVG.
- [x] Footer is black with the four columns, the copyright bar, and the
      repo-standard Component Dock credit.
- [x] `metadata` title and description ported from the twin's index.html
      (React → Next.js in the description) and asserted in
      `layout.test.tsx`.
- [x] `'use client'` on exactly the 3 hook/handler files listed above; all
      other components, `page` and `layout` stay directive-free.
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in this
      spec, TEMPLATES.md and the PR.
