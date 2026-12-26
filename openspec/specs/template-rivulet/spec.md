# Template: Rivulet (Photography Blog Template)

## Purpose

Rivulet is a single-page photography-blog template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
"Droppler" entry in TEMPLATES.md (Blog + Photography categories), built
under a different name with the monorepo stack: Next.js App Router +
static export, React 19, Tailwind CSS 4 + TypeScript.

The reference is a dark, minimalist photography blog: a fixed header with
a droplet logo (left) and a hamburger toggle (right) that opens a
full-screen menu (Home, About, About 2, About 3, Gallery, Contact); a
full-height hero on a deep-navy `#2b3344` background with an animated
particle dust effect, the centered uppercase headline "DESIGNER.
PHOTOGRAPHER. BLOGGER." (Montserrat 700, 56px), a lighter quote sub-line
(26px), and a thin white pill scroll indicator; then five full-screen
blog posts, each with a fixed background photo under a `#343451` overlay
and centered content (20px uppercase date "November 19, 2017", uppercase
category links, a big 56px uppercase quote-title, a 36px serif excerpt,
and icon links "READ MORE" and — for video posts — "WATCH VIDEO"); a
white testimonials slider with a giant 270px quote glyph (`#3b455b`) and
three design quotes from named authors; and a near-black `#191919`
footer with a droplet logo in a white-bordered circle, Twitter/Linkedin/
Dribbble/Instagram social icons, and a copyright bar whose heart pulses
in coral `#e76f7d`. Typography is Montserrat (headings/UI, uppercase) +
PT Serif (quotes/excerpts). Rivulet recreates that structure
section-for-section with matching layout, colors, typography and content
(no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Droppler" — Photography Blog HTML Template
  (source: https://colorlib.com/wp/template/droppler/). Listed in
  TEMPLATES.md under **Blog (60)** (row 258) and **Photography (49)**
  (row 2529) — one design listed twice (`ROW-MULTI`), one app standing
  for both rows.
- **Live preview REACHABLE:** `https://preview.colorlib.com/theme/droppler/`
  (HTTP 200, re-checked this run, `curl -4`). The design tokens and
  section order below come from the verified reference the React twin
  was built from; the React twin
  (`/root/free-react-templates/apps/rivulet`) is the PRIMARY source for
  this port.
- **Section order (1:1 as implemented by the React twin):**
  1. Header — fixed, `inset-x-0 top-0`: droplet logo link left (labelled
     "Rivulet home"), hamburger toggle right (`aria-expanded`, Menu/X
     icons) opening a full-screen `nav` (label "Menu") on the navy
     background listing Home, About, About 2, About 3, Gallery, Contact;
     activating a link closes the menu.
  2. Hero (`section` label "Hero"): `min-h-screen` navy band with a
     deterministic 22-dot particle overlay (`animate-particle-drift`,
     per-dot left/top/size/delay), centered h1 "DESIGNER. PHOTOGRAPHER.
     BLOGGER." (4xl → 56px/60px `md`), quote sub-line (20px → 26px/35px
     `md`, `text-white/70`, max-w 870px), and a 35×60 white pill scroll
     indicator (`role="img"`, label "Scroll down", bouncing dot).
  3. Blog posts ×5 — full-screen `section` per post (label = the post
     title), `bg-cover bg-fixed bg-center` seeded photo with an
     `absolute inset-0 bg-overlay/70` wash; centered content: 20px bold
     uppercase date, 20px `text-white/80` categories ("Photography / 5
     Comments" etc.), 56px uppercase h2 quote-title, 36px serif excerpt
     (`font-serif`, `text-white/90`), then the action row — "READ MORE"
     with ArrowRight, plus "WATCH VIDEO" (Play in a 40px white ring)
     only when `hasVideo` (posts 2 and 4). Hover → coral accent.
  4. Testimonials (`section` label "Testimonials"): white band with a
     270px bold `text-quote` opening glyph, `role="group"`
     carousel of one quote (serif 2xl → 36px/50px `md`, navy) + uppercase
     bold author, round prev/next buttons and three dot buttons
     (`aria-current` on the active dot, `bg-accent` active /
     `bg-navy/20` inactive) with wrap-around in both directions.
  5. Footer (`bg-footer` `#191919`): flex row (stacked centered on
     mobile) — droplet logo in a white 10px-bordered circle, copyright
     line "© {year} All rights reserved | This template is made with
     ♥(pulsing coral heart) by Component Dock" linking
     `https://www.componentdock.com/`, four social links (Twitter,
     Linkedin, Dribbble, Instagram, inline-SVG `BrandIcon`) — plus a
     fixed round "Back to top" control bottom-right.
- **Design tokens (extracted from the reference stylesheet, ported by
  the React twin):**
  - `--color-navy: #2b3344` (hero + body background, testimonials text)
  - `--color-overlay: #343451` (post image overlay, 70 %)
  - `--color-footer: #191919` (footer canvas)
  - `--color-quote: #3b455b` (giant quote glyph)
  - `--color-muted: #757b88` (footer copy)
  - `--color-accent: #e76f7d` (coral — the only accent: heart, hovers,
    active dot)
- **Fonts:** Montserrat (400/700) + PT Serif (400/700 + 400 italic) —
  the twin's exact Google Fonts `css2` URL, loaded from the root layout
  `<link>`; original font files are NOT copied.
- **Placeholder imagery:** seeded `picsum.photos` only
  (`rivulet-post-1…5`, 1600×900 post backgrounds); the logo is an
  inline SVG droplet in a circle, not a copied image.
- **Animations:** three `@theme` keyframe utilities —
  `particle-drift` (5s, hero dots), `heart-pulse` (1s, footer heart),
  `scroll-bounce` (1.6s, scroll pill) — no JS animation dependency.

## Requirements

### Feature: Header and navigation

The template SHALL render a fixed header with the droplet logo and a
hamburger toggle that opens a full-screen navigation menu.

#### Scenario: Header content

- **GIVEN** the page is loaded
- **WHEN** the header renders
- **THEN** it SHALL show the droplet logo link with the accessible name
  "Rivulet home"
- **AND** it SHALL show a toggle button whose accessible name is
  "Open menu" with `aria-expanded="false"`

#### Scenario: Menu opens and closes

- **GIVEN** the header is rendered
- **WHEN** the user presses the toggle
- **THEN** the button SHALL become "Close menu" with
  `aria-expanded="true"` and a full-screen `nav` (label "Menu") SHALL
  open listing Home, About, About 2, About 3, Gallery, Contact
- **AND** activating any menu link SHALL close the menu
- **AND** pressing the toggle again SHALL also close the menu and reset
  `aria-expanded` to `false`

### Feature: Hero section

The template SHALL render a full-height navy hero with a particle
overlay, a level-1 headline, a quote sub-line and a scroll indicator.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero displays
- **THEN** it SHALL contain a level-1 heading "DESIGNER. PHOTOGRAPHER.
  BLOGGER." and the quote sub-line below it
- **AND** it SHALL show a scroll indicator (`role="img"`, label
  "Scroll down") at the bottom

#### Scenario: Hero background and particles

- **GIVEN** the hero is rendered
- **WHEN** its styles are inspected
- **THEN** its background SHALL be the `bg-navy` token (`#2b3344`)
- **AND** it SHALL render more than one absolutely-positioned dot with
  the `animate-particle-drift` class (deterministic, `aria-hidden`)

### Feature: Blog post sections

The template SHALL render five full-screen post sections, each with a
background photo, dark overlay, date, categories, uppercase title,
serif excerpt and a READ MORE action (plus WATCH VIDEO for video posts).

#### Scenario: Post content

- **GIVEN** the page is rendered
- **WHEN** a post section displays
- **THEN** its region label SHALL be the post title
- **AND** it SHALL show the uppercase date, the categories, an h2
  title and the excerpt from `data.ts`
- **AND** it SHALL show a "READ MORE" link with a trailing arrow icon

#### Scenario: Post background

- **GIVEN** a post section renders
- **WHEN** its markup is inspected
- **THEN** it SHALL set a seeded picsum `background-image`
  (`rivulet-post-<n>`, 1600×900) with `bg-cover bg-fixed bg-center`
- **AND** an `aria-hidden` overlay SHALL cover it with `bg-overlay/70`
  (`#343451`)

#### Scenario: Watch video only on video posts

- **GIVEN** the five posts render
- **WHEN** their action rows display
- **THEN** posts with `hasVideo: true` SHALL show a "WATCH VIDEO" link
  with a play glyph in a white ring
- **AND** posts without a video SHALL not render that link

### Feature: Testimonials slider

The template SHALL render a testimonial carousel with a giant quote
glyph, three rotating quotes and pagination controls.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section displays
- **THEN** it SHALL show a decorative 270px `“` glyph (`text-quote`)
  and the first quote with its author (CHRISTIAN LINDHOLM)
- **AND** it SHALL be a `role="group"` carousel labelled "Testimonial
  quotes"

#### Scenario: Navigation wraps around

- **GIVEN** the carousel shows quote 1
- **WHEN** the user presses "Next quote" three times
- **THEN** it SHALL step 1 → 2 → 3 → 1 (wrap-around)
- **AND** "Previous quote" from quote 1 SHALL land on quote 3
- **AND** the three dots SHALL expose "Go to quote N" names with
  `aria-current` on the active one; pressing a dot SHALL jump to that
  quote, and the active dot SHALL use `bg-accent`

### Feature: Footer

The template SHALL render the near-black footer with the bordered logo,
the pulsing-heart copyright line crediting Component Dock, the social
links and the back-to-top control.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer renders
- **THEN** it SHALL show the droplet logo link "Rivulet footer logo"
  in a white-bordered circle
- **AND** the copyright line SHALL read "© {year} All rights reserved |
  This template is made with ♥ by Component Dock", the heart pulsing
  with `animate-heart-pulse` in coral
- **AND** the Component Dock anchor SHALL link to
  `https://www.componentdock.com/`

#### Scenario: Socials and back-to-top

- **GIVEN** the footer renders
- **WHEN** its links are inspected
- **THEN** it SHALL show four social links (Twitter, Linkedin,
  Dribbble, Instagram) as inline-SVG `BrandIcon`s with accessible
  names
- **AND** it SHALL show a fixed "Back to top" link bottom-right

### Feature: Page composition

The template SHALL compose all sections in one page with the standard
landmarks and the document title via `metadata`.

#### Scenario: Full page render

- **GIVEN** the app is rendered
- **WHEN** the page loads
- **THEN** the header SHALL sit in the banner landmark, all sections in
  main, and the footer in contentinfo
- **AND** `metadata.title` SHALL be "Rivulet — Photography Blog"
- **AND** `metadata.description` SHALL describe the template and name
  Next.js

#### Scenario: Static export validity

- **GIVEN** `next.config.mjs` and the app source
- **WHEN** the build runs
- **THEN** `output: 'export'` SHALL produce `out/index.html`
- **AND** the export SHALL contain the title, the Montserrat + PT
  Serif stylesheet, `componentdock.com` and every `rivulet-*` picsum
  seed
- **AND** no server-only API or dynamic route SHALL be used

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/rivulet/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/rivulet/` is inspected
- **THEN** none SHALL contain the source site's name, domain, source
  template name or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] The page composes header → main (hero, 5 posts, testimonials) →
      footer in that DOM order, in banner/main/contentinfo landmarks.
- [x] Header shows the droplet logo ("Rivulet home"), the toggle
      ("Open menu"/"Close menu" with `aria-expanded`) and the
      full-screen Menu nav with all six entries; link click and second
      toggle press both close it.
- [x] Hero is `min-h-screen bg-navy` with >1 `animate-particle-drift`
      dot, the uppercase h1, the quote sub-line and the "Scroll down"
      pill indicator.
- [x] Five post sections render (region label = title) with seeded
      `rivulet-post-<n>` backgrounds, `bg-overlay/70`, uppercase
      date/categories, h2 title, serif excerpt and READ MORE; WATCH
      VIDEO appears only on `hasVideo` posts (2 and 4).
- [x] Testimonials show the 270px `“` glyph, the first quote + author,
      prev/next with wrap-around, and three dots with `aria-current` /
      `bg-accent` on the active one.
- [x] Footer is `#191919` with the white-bordered droplet logo, the
      pulsing coral heart copyright line, four inline-SVG socials and
      the fixed Back-to-top link.
- [x] Design tokens live in `@theme` (navy `#2b3344`, overlay
      `#343451`, footer `#191919`, quote `#3b455b`, muted `#757b88`,
      accent `#e76f7d`) plus the three animation utilities; Montserrat
      + PT Serif load via Google Fonts `<link>` in the root layout.
- [x] All images are seeded picsum placeholders
      (`rivulet-post-1…5`); the logo is inline SVG; no assets copied
      from the original.
- [x] Static export configured: `next.config.mjs` has
      `output: 'export'`, `postcss.config.mjs` uses
      `@tailwindcss/postcss`, `globals.css` has explicit `@source`
      lines for the app root and `packages/ui/src`.
- [x] 100% Vitest coverage on `apps/rivulet`
      (lines/functions/branches/statements).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in
      this spec, TEMPLATES.md and the commit text
- [x] `npx openspec validate --specs` passes and
      `scripts/verify-app.sh rivulet` is green (typecheck + lint +
      100 % coverage + static-export build)

## Port deltas (Next.js vs. the React twin)

- `document.title` effect in `App.tsx` → the root layout's `metadata`
  export (`title: 'Rivulet — Photography Blog'`), which the static
  export writes into `out/index.html`; the twin's `index.html` meta
  description moves to `metadata.description` verbatim, with "React" →
  "Next.js".
- `index.html` Google Fonts `<link>` (Montserrat 400/700 + PT Serif
  400/700 + 400 italic) → the same `<link>` in
  `src/app/layout.tsx`'s `<head>` (`next/font` not used — its loader
  does not run under vitest).
- `src/main.tsx` entry + `App` wrapper → `src/app/page.tsx`. `App`
  holds only the title effect, so `page.tsx` stays a server component;
  no shared state crosses component boundaries.
- Hash anchors `href="#"` stay plain anchors (no router involved), so
  no `next/link` conversion is needed; there is no react-router usage
  to convert.
- `'use client'` on exactly 2 files with state (`Header` — menu
  toggle, `Testimonials` — carousel index); `layout.tsx`, `page.tsx`
  and the static components (`Hero`, `PostSection`, `Footer`,
  `BrandIcon`, `DropletLogo`) stay server components (the footer's
  `new Date().getFullYear()` runs at build time under static export).
- Vite `src/index.css` → `src/app/globals.css` with the Tailwind v4
  `@source` lines (app root + `packages/ui/src`), `@theme` (tokens +
  keyframes) and the `@layer base` body rule ported unchanged;
  `injectUiSource()` plugin dropped (the `@source` lines replace it).
- `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
  `Testimonials`, `DropletLogo`).
- `App.test.tsx` → `page.test.tsx` (composition + landmarks +
  Component Dock credit) + `layout.test.tsx` (title via `metadata`,
  description, fonts `<link>`, children in body); the seven component
  tests ported 1:1. `src/test/setup.ts` = the twin's (jest-dom +
  in-memory `localStorage` polyfill).