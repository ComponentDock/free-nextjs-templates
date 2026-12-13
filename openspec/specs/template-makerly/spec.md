# Template: Makerly (Creative agency landing page)

## Purpose

Makerly is a single-page **creative agency** landing in the
free-nextjs-templates monorepo: a Next.js App Router recreation of the ColorLib
free "Crafted" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js 16 (App Router,
`output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript. The app ships as
**Makerly** (`apps/makerly`) — the assigned name from the React pipeline; the
source design's own name is never reused as the app folder, package or brand.

The page is a classic agency one-pager: a sticky navbar with a light/dark
toggle, a photographic hero with a two-line headline and two calls to action, a
six-name client strip, three service tiles, an about band with a four-figure
stats panel, a three-card portfolio grid, a four-person team grid with social
tiles, a two-quote testimonial carousel on a near-black ground, a gradient CTA
band, a three-card blog grid, and a three-block dark footer with a newsletter
form, navigation links, inverted social tiles and the Component Dock credit.

This app is ported section-for-section from the React pipeline's finished app
at `/root/free-react-templates/apps/makerly` (layout, copy, colors, fonts,
responsive behaviour, dark-mode behaviour), converting its Vite idioms to Next.js
App Router conventions: the Vite `index.html` entry (meta description, title,
Google Fonts `<link>`) → `app/layout.tsx` (`metadata` export + `<head>` font
links); the `App` component's `document.title` effect → the same `metadata`
export; `main.tsx`/`App` → `app/page.tsx`; plain anchor links (`#section`) stay
`<a>` tags (static export, no router navigation needed). The stateful
components (`Navbar`, `Testimonials`, `Footer`) are `'use client'`; `Hero`,
`Brands`, `Services`, `About`, `Portfolio`, `Team`, `CtaBand` and `Blog` stay
server components.

### Naming

The source design is called "Crafted"; this recreation ships as **Makerly**
(`apps/makerly`, `@free-nextjs-templates/makerly`) so the app folder, package
and brand never reuse the source name. Provenance (the source name and its
domain) appears only here, in `TEMPLATES.md` and in the commit/PR text. The
brand, the copyright line, the document title and every identity string say
**Makerly**.

## Design reference (replication findings)

- **Original:** ColorLib "Crafted" — creative agency website template
  (source: https://colorlib.com/wp/template/crafted/).
- **Live preview:** `https://preview.colorlib.com/theme/crafted/` is the
  secondary reference; the React pipeline analyzed it first, so this port
  follows the React app as primary reference.
- **Structure (1:1, section order):** sticky Navbar → Hero → Brands →
  Services → About (with stats) → Portfolio → Team → Testimonials → CtaBand →
  Blog → Footer (`#contact`).
- **Design tokens (from the React app's stylesheet, which follows the
  original):**
  - Brand **blue** ramp — `--color-primary-400/500: #4ba0f9` (wordmark,
    headings' accent, icon glyphs, stat figures, outlined buttons, gradient
    start), `primary-300: #85c6ff` (hero sub-line, gradient end, hover text),
    `primary-600 #2b7fd9` → `primary-900 #163a63` for the darker steps,
    `primary-50 #eff8ff` / `primary-100 #dbeeff` / `primary-200 #b6dcff`
    tints.
  - Accents: `--color-sun: #f8b600` (yellow) and `--color-aqua: #4cd3e3`
    (cyan) tokens for the reference's decorative accents.
  - Grounds: `--color-ink: #222222` (hero overlay, testimonials, footer,
    CTA-band button), `--color-paper: #f9f9ff` (alternating light bands),
    `--color-counter: #f4f8ff` (stats panel), `--color-body: #777777`
    (body text).
  - Gradient: `linear-gradient(90deg, #4ba0f9 0%, #85f3f9 100%)` — used as
    `bg-gradient-to-r from-primary-500 to-primary-300` on hover states, the
    play disc, the CTA band and the newsletter button.
  - Type: **Playfair Display** (display, `--font-display`) + **Roboto**
    (body, `--font-sans`), loaded from Google Fonts via `<link>` in
    `layout.tsx`. Class-based dark mode (`@custom-variant dark`), toggled by
    the navbar button flipping `.dark` on `<html>`.
- **Placeholder imagery (unchanged from the React port):** seeded
  `picsum.photos` photographs — `makerly-hero/1920/1080`,
  `makerly-about/720/520`, `makerly-project-1..3/640/480`,
  `makerly-team-1..4/480/480`, `makerly-blog-1..3/640/420`. Icons are
  `lucide-react` glyphs plus the inline-SVG social paths in `SocialLinks`.

## Requirements

### Requirement 1: Root layout, metadata and fonts

The app SHALL render a root layout with `<html lang="en">`, the `metadata`
export carrying the document title **"Makerly — Creative Agency Landing
Template"** and a description, and the Google Fonts stylesheet for **Playfair
Display (500;600;700)** and **Roboto (300;400;500;700)** linked in `<head>`
together with the two preconnects.

#### Scenario: Visitor loads the page

- **GIVEN** the static export has loaded
- **WHEN** the document is inspected
- **THEN** `<html lang="en">` wraps the body and the title reads
  "Makerly — Creative Agency Landing Template"
- **AND** the head carries the `fonts.googleapis.com` stylesheet whose URL
  contains `Playfair+Display:wght@500;600;700` and
  `Roboto:wght@300;400;500;700`
- **AND** the head carries both preconnect hints (`fonts.googleapis.com` and
  `fonts.gstatic.com` with `crossorigin`)

#### Scenario: Layout composes its children

- **GIVEN** any content is passed to the root layout
- **WHEN** the layout renders
- **THEN** the content appears inside `<body>` and nowhere else

### Requirement 2: Sticky navbar and dark-mode toggle

The app SHALL render a sticky `<header>` (landmark `banner`) containing the
**Makerly** wordmark link to `#home`, seven in-page navigation links
(Home, About, Services, Projects, Team, Blog, Contact) visible from `lg`, and
a light/dark toggle button that flips the `dark` class on
`document.documentElement`. The toggle SHALL clean up the class on unmount.

#### Scenario: Visitor inspects the navbar

- **GIVEN** the page is rendered
- **WHEN** the header is inspected
- **THEN** the `Makerly` wordmark link targets `#home`
- **AND** all seven nav links resolve to in-page fragments
- **AND** the toggle button's accessible name is "Switch to dark mode" while
  light mode is active

#### Scenario: Visitor toggles dark mode

- **GIVEN** the page is in light mode
- **WHEN** the toggle is activated
- **THEN** `<html>` carries the `dark` class and the button's accessible name
  becomes "Switch to light mode"
- **AND** activating it again removes the class and restores the original
  name
- **AND** unmounting the navbar removes the class (cleanup effect)

### Requirement 3: Hero

The app SHALL render the hero section (`id="home"`) on the `ink` ground: the
seeded 1920×1080 photograph at 30 % opacity under a left-to-right `ink`
gradient, the two-line `h1` ("We Are Makerly." + the "Design & Development
Service Provider." sub-line in `primary-300`), the lorem lede, the outlined
"More About Us" link to `#about`, and the "Watch Live Demo" link with a
gradient play disc pointing at the external Vimeo URL in a new tab.

#### Scenario: Visitor lands on the hero

- **GIVEN** the page is rendered
- **WHEN** the hero is inspected
- **THEN** exactly one `h1` exists and matches /We Are Makerly/ and
  /Design & Development Service Provider/
- **AND** the `More About Us` link targets `#about`
- **AND** the `Watch Live Demo` link opens `https://vimeo.com/317571768` in a
  new tab with `rel="noreferrer"` and contains the play glyph
- **AND** the background image is the seeded `makerly-hero` picsum URL with
  empty alt text and `aria-hidden`

### Requirement 4: Client brands strip

The app SHALL render a `region` labelled "Client brands" on the `paper`
ground with the six names Hexlab, Vantage, Northwind, Pixelcraft, Orbital and
Summit Co in a 2/3/6-column responsive grid, each in `font-display`, muted
until hover.

#### Scenario: Visitor scans the strip

- **GIVEN** the page is rendered
- **WHEN** the region labelled "Client brands" is inspected
- **THEN** all six brand names are present as text

### Requirement 5: Services

The app SHALL render the services section (`id="services"`) with the heading
"We Are Makerly. We Provide These Services to Our Customers", the lede, and
three centered tiles (Story Boarding / Creative Design / Web Development), each
a 80 px `paper` disc holding a `lucide-react` glyph in `primary-500` above a
bold title and body copy.

#### Scenario: Visitor reads the services

- **GIVEN** the page is rendered
- **WHEN** the services band is inspected
- **THEN** the `h2` matches /We Provide These Services to Our Customers/
- **AND** the three `h3` titles are Story Boarding, Creative Design and Web
  Development, each with its description paragraph and glyph

### Requirement 6: About and stats

The app SHALL render the about section (`id="about"`) on the `paper` ground
with the two-column photo/copy layout (seeded `makerly-about` image with a
descriptive alt), the "We Are Makerly. Some Info About Us" heading, two lorem
paragraphs, and the `counter`-ground stats panel with the four figures:
500+ Qualified Lawyer, 20,650+ Solved Cases, 2.5k+ Trusted Clients, 50+
Achievements.

#### Scenario: Visitor reads the about band

- **GIVEN** the page is rendered
- **WHEN** the about section is inspected
- **THEN** the `h2` matches /Some Info About Us/
- **AND** all four stat value/label pairs are present
- **AND** the photograph carries the alt "The Makerly studio at work"

### Requirement 7: Portfolio

The app SHALL render the portfolio section (`id="projects"`) with the "Recent
Portfolio Showcase" heading, the lede, three cards (Santorini Island Dream —
Holiday & Fun Package, Proper Guided Tour — Travel & Experience, Holiday and
Fun Package — Tour & Adventure) each with a seeded 4:3 image, an uppercase
category line and a bold title, plus the "View all Works" outlined link.

#### Scenario: Visitor browses the portfolio

- **GIVEN** the page is rendered
- **WHEN** the projects section is inspected
- **THEN** the three project titles appear as `h3` headings in order
- **AND** the `View all Works` link is present and targets `#projects`
- **AND** each card's image alt equals its title

### Requirement 8: Team and social tiles

The app SHALL render the team section (`id="team"`) on the `paper` ground with
the "Our Interactive Team Mates" heading, the lede, and four member cards
(Randy Weaver — Senior Barrister at law, Marvel Maison — Chief Executive,
Diana Cole — Art Director, Ethan Marsh — Lead Developer), each with a seeded
square photo and a row of four social tiles (Facebook, X, Instagram, LinkedIn)
as inline-SVG links opening in a new tab.

#### Scenario: Visitor meets the team

- **GIVEN** the page is rendered
- **WHEN** the team section is inspected
- **THEN** the four member names appear as `h3` headings with their roles
- **AND** each card renders the four social links with accessible names

### Requirement 9: Testimonials carousel

The app SHALL render the testimonials section (`id="testimonials"`,
`aria-label="Testimonials"`) on the `ink` ground: a quote glyph, one visible
`figure` per index (attribution `aria-label` "Marvel Maison"), prev/next arrow
buttons and one dot per quote with `aria-current` on the active dot. The
carousel SHALL cycle modulo the quote count.

#### Scenario: Visitor reads the first quote

- **GIVEN** the page is rendered
- **WHEN** the testimonials are inspected
- **THEN** exactly one figure is rendered, its text matches
  /Lorem ipsum dolor sit amet/ and carries /Chief Executive, Amazon/
- **AND** the second quote's text is not in the document

#### Scenario: Visitor pages through the quotes

- **GIVEN** the first quote is shown
- **WHEN** `Next testimonial` is activated
- **THEN** the figure now matches /delivered beyond our expectations/
- **AND** `Previous testimonial` returns to the first quote
- **AND** activating the dot `Go to testimonial 2` shows the second quote
- **AND** the active dot carries `aria-current="true"`

### Requirement 10: CTA band

The app SHALL render the estimate band (`aria-label="Project estimate"`) as a
`primary-500 → primary-300` horizontal gradient with the "Get to Know Project
Estimate?" heading and the `ink`-ground "Get Estimate for Free" link to
`#contact`, heading and button swapping to a row at `lg`.

#### Scenario: Visitor reaches the CTA band

- **GIVEN** the page is rendered
- **WHEN** the band is inspected
- **THEN** the `h2` reads "Get to Know Project Estimate?"
- **AND** the link reads "Get Estimate for Free" and targets `#contact`

### Requirement 11: Blog

The app SHALL render the blog section (`id="blog"`) on the `paper` ground with
the "Latest Posts From Our Blog" heading, the lede, and three article cards,
each a seeded 3:2 image, a `date | By author` line (25 June, 2018 | By Mark
Wiens), a bold `h3` title, an excerpt and a "Read more →" link to `#blog`.

#### Scenario: Visitor scans the posts

- **GIVEN** the page is rendered
- **WHEN** the blog section is inspected
- **THEN** the `h2` reads "Latest Posts From Our Blog"
- **AND** three `h3` titles are present (the first being "Addiction When
  Gambling Becomes A Problem")
- **AND** all three cards carry the byline, the date and a `Read more` link

### Requirement 12: Footer

The app SHALL render the footer (`id="contact"`, landmark `contentinfo`) on
the `ink` ground with three blocks — "About Makerly" (blurb + inverted social
tiles), "Navigation Links" (six fragment links in a two-column list) and
"Newsletter" (labelled email input + `Subscribe` submit button that
`preventDefault`s) — over a bottom bar with the copyright line, the
"made with ♥ by Makerly" line, and the **Component Dock** credit linking
`https://www.componentdock.com/`.

#### Scenario: Visitor reads the footer

- **GIVEN** the page is rendered
- **WHEN** the footer is inspected
- **THEN** the three block headings (About Makerly / Navigation Links /
  Newsletter) are present with six nav links and the four inverted social
  tiles
- **AND** the copyright line contains `Copyright ©` and the current year
- **AND** a link to `https://www.componentdock.com/` branded "Component Dock"
  is present

#### Scenario: Visitor subscribes

- **GIVEN** the newsletter form is rendered
- **WHEN** an address is typed and `Subscribe` is activated
- **THEN** the input keeps the typed value and the page does not navigate
  (the submit handler calls `preventDefault`)

### Requirement 13: Page composition, anchors and provenance

The page SHALL compose the sections in the reference order inside a `<main>`
landmark, with exactly one `banner`, one `main` and one `contentinfo`, and one
`h1`. Every in-page `#fragment` link SHALL resolve to an element that exists.
No source-site or source-design-name string SHALL appear anywhere under
`apps/makerly` (sources, configs, tests and the static export included).

#### Scenario: Visitor uses the navigation

- **GIVEN** the page is rendered
- **WHEN** every `a[href^="#"]` is checked
- **THEN** each fragment resolves to an existing element and no `href="#"`
  exists
- **AND** the section ids are home, about, services, projects, team,
  testimonials, blog and contact

#### Scenario: Provenance audit

- **GIVEN** the repository is inspected
- **WHEN** `apps/makerly` is grepped (excluding `out/`, `.next/`,
  `node_modules/`) for the source-site domain and the source design's name
- **THEN** zero matches are found
- **AND** the footer credit and the `Makerly` brand are present in the
  exported `out/index.html`

## Deliberate deviations from the reference

1. **Title effect → `metadata` export.** The React app sets
   `document.title` from an `App` effect; the Next.js port exports `metadata`
   from `layout.tsx` (static export renders it into the HTML head).
2. **`index.html` → App Router.** The Vite entry's meta description and font
   `<link>` tags move into `layout.tsx` (`metadata.description` + `<head>`
   links); `main.tsx`/`App` become `page.tsx`. Fonts load from Google Fonts
   via `<link>` rather than `next/font` because its bundler-only loader does
   not run under vitest.
3. **Dark mode is kept.** Unlike some ports that drop it, the reference's
   class-based dark mode survives: `@custom-variant dark` in `globals.css`
   plus the client `Navbar` toggle. The static export ships the light state
   (`<html>` has no class server-side) and hydration agrees, since the
   component's initial state is `false`.
4. **Copyright year.** The footer renders `new Date().getFullYear()`; under
   static export the year is computed at build time (the same treatment as
   the React pipeline's other ports).
5. **Placeholder imagery.** All photographs are the seeded `picsum.photos`
   URLs listed above; no asset is copied from the source site.
6. **Icons.** `lucide-react` supplies Play, Moon, Sun, PenTool, Palette, Code
   and the carousel chevrons/quote; the four social marks remain the inline
   SVG paths from the React port.
7. **No invented behaviour.** The newsletter form stays a
   `preventDefault`-on-submit controlled input with no validation layer (no
   zod) — the reference has none, and inventing one would diverge from the
   design.
8. **Provenance strings.** The source-site domain and the source design's
   name are absent from `apps/makerly` entirely (grep-enforced); provenance
   lives in this spec, `TEMPLATES.md` and the commit text.

## Verification checklist

- [x] Spec validates: `npx openspec validate --specs` prints
      `✓ spec/template-makerly`
- [x] `apps/makerly` scaffolded with the monorepo stack, package
      `@free-nextjs-templates/makerly`, `next.config.mjs` with
      `output: 'export'`, no deploy/CNAME config (deploy target undecided —
      recorded in PIPELINE.md)
- [x] Tokens: `primary` blue `#eff8ff` → `#163a63` with `#4ba0f9` as the
      brand, `sun #f8b600`, `aqua #4cd3e3`, `ink #222222`, `paper #f9f9ff`,
      `counter #f4f8ff`, `body #777777`; gradient
      `from-primary-500 to-primary-300`
- [x] Fonts: **Playfair Display 500–700** (`font-display`) + **Roboto
      300–700** (`font-sans`) via `<link>` in `layout.tsx`, preconnects
      present
- [x] Dark mode: `@custom-variant dark`, `.dark` toggled on
      `document.documentElement` by the client `Navbar`, cleanup on unmount
- [x] Navbar: sticky, wordmark → `#home`, seven links from `lg`, toggle
      with swapping accessible name
- [x] Hero: `ink` ground, seeded 1920×1080 photo at 30 % under a left
      gradient, two-line `h1`, lede, outlined `#about` link, gradient play
      disc → external Vimeo URL (`target="_blank" rel="noreferrer"`)
- [x] Brands: region "Client brands", six names, 2/3/6 grid
- [x] Services: three tiles with lucide glyphs on `paper` discs
- [x] About: photo/copy two-column + `counter` stats panel (four figures)
- [x] Portfolio: three cards (category, title, seeded image) + `View all Works` link
- [x] Team: four member cards, seeded square photos, four social tiles each
- [x] Testimonials: two quotes, arrows + dots with `aria-current`, modulo
      cycling, one figure visible at a time
- [x] CTA band: gradient ground, `ink` button → `#contact`
- [x] Blog: three cards with byline/date/title/excerpt/`Read more →`
- [x] Footer: three blocks, six nav links, inverted social tiles, labelled
      newsletter form with `preventDefault`, `Component Dock` link to
      `https://www.componentdock.com/`
- [x] Composition: one `banner`/`main`/`contentinfo`/`h1`, all `#fragments`
      resolve, no `href="#"`
- [x] No source-site or source-design-name string under `apps/makerly`
      (sources, configs and `out/index.html` grep-checked)
- [x] `TEMPLATES.md` `Crafted` rows flipped to `[x]` with the bookkeeping
      commit
- [x] `npx openspec validate --specs`, `bash scripts/verify-app.sh makerly`
      and the full repo gates are green
