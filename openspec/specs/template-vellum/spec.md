# Template: Vellum (Blog Template)

## Purpose

Vellum is a single-page blog/magazine website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib "Readit" starter blog template (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router with static
export + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Readit" — hot-pink-to-amber gradient magazine
  landing page: floating navbar over a full-viewport photograph washed in a
  45° magenta→amber gradient, nine magazine rows (8/12 photo + 4/12 text
  with share chips), a five-page circular pagination, and a four-column
  dark footer (source: https://colorlib.com/wp/template/readit/).
  TEMPLATES.md has **ONE copy** of this item (Blog line 286 — mark it
  `[x]` when done).
- **Preview URL:** https://preview.colorlib.com/theme/readit/
  (the live DOM is the primary reference and matches the screenshot: white
  wordmark with a gold accent, four white nav links, the pink→orange wash
  over the straw-hat photograph, the huge white headline, magazine rows
  with a photo beside a bold black headline).
- **Screenshot:** `readit-free-template.jpg` (1200×946): hero + first
  magazine row — white wordmark with gold accent letters, white nav links,
  pink→orange gradient over the photograph, 96px-class white headline, and
  the photo beside "Build a website in minutes with Adobe Templates".
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/vellum`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** skip link → fixed
  navbar (dark `#343a40` bar from the first pixel, turning white with a
  shadow past 80px of scroll; wordmark "Vellum." + Home/Articles/Team/
  Contact + mobile menu) → main: hero (`#top`, full-viewport photo under a
  `45deg #f200ff → #ffba42` gradient at 80% opacity, eyebrow "Hello!
  Welcome to" + 10vw-class white h1 "Vellum blog" + blurb + circular
  scroll cue to `#blog`) → white blog section (`#blog`, nine rows: 8/12
  photo link + 4/12 text column with uppercase category, 40px/700 headline
  link, three hover-revealed share chips, `date | read time` meta) →
  pagination (‹ 1 2 3 4 5 ›, page 1 active gold) → footer (`bg-cocoa`
  `#3c312e`: wordmark + blurb + three socials, "latest News" ×2,
  "Information" ×4, "Have a Questions?" address/phone/e-mail, then the
  copyright line with the Component Dock credit).
- **Design tokens extracted from the twin's `index.css`:**
  - Brand gold **`#ffd369`** (nav-link hover, active pagination, selection).
  - Hero gradient stops **`#f200ff`** (flare) → **`#ffba42`** (ember),
    45deg at `opacity: .8`.
  - Ink black **`#000`** (headings/links, body color) · navbar dark
    **`#343a40`** (coal) · footer **`#3c312e`** (cocoa).
  - Font: **Poppins** (400/500/700), Google Fonts via `<link>`.

## Requirements

### Requirement: Navbar

The system SHALL render a banner navbar with the site wordmark and four
links, switching to a white ground with dark links once the page is
scrolled past 80px, plus a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Vellum page is rendered
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the wordmark "Vellum." linking to `#top`
- **AND** it SHALL show the links "Home", "Articles", "Team" and "Contact"
  on the desktop bar
- **AND** the ground SHALL be the dark `#343a40` bar at the top of the page

#### Scenario: Scrolled navbar

- **GIVEN** the page is at the top
- **WHEN** the visitor scrolls past 80px
- **THEN** the navbar SHALL paint a white ground with dark links and a
  soft shadow (`bg-white shadow-md`)
- **AND** scrolling back to the top SHALL restore the dark ground with
  light links

#### Scenario: Mobile menu

- **GIVEN** the viewport is narrower than the `md` breakpoint
- **WHEN** the visitor activates the menu control
- **THEN** the control SHALL toggle between "Open menu" and "Close menu"
  labels with `aria-expanded` following the state
- **AND** the four links SHALL be revealed in a dropdown panel
- **AND** activating the control again or a link inside the panel SHALL
  close it

### Requirement: Hero

The system SHALL render a full-viewport hero over a photograph, washed in
the brand gradient, with an eyebrow, a headline, a blurb and a scroll cue.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the eyebrow "Hello! Welcome to"
- **AND** it SHALL show the headline "Vellum blog" as the page's only `h1`
- **AND** it SHALL show a blurb of at least one sentence
- **AND** it SHALL show a scroll cue whose accessible name names the blog
  section and links to `#blog`

#### Scenario: Hero ground

- **GIVEN** the hero is painted
- **WHEN** its layers are inspected
- **THEN** it SHALL show a photograph covered by a `45deg` linear gradient
  from `#f200ff` to `#ffba42`
- **AND** the gradient layer SHALL be `aria-hidden` with `opacity-80`
- **AND** the hero SHALL be at least one viewport tall (`min-h-screen`)

### Requirement: Magazine list

The system SHALL render nine magazine rows, each an image link beside a
text column with a category, a linked headline, three share links and a
date/read-time meta line.

#### Scenario: Row count and structure

- **GIVEN** the blog section is displayed
- **WHEN** its rows are counted
- **THEN** there SHALL be nine rows
- **AND** each row SHALL contain exactly one image (400px tall, seeded
  `vellum-*` placeholder), one category label, one headline link (plus the
  image link sharing its accessible name), three share links and one meta
  line

#### Scenario: Row categories

- **GIVEN** the nine rows are rendered
- **WHEN** their categories are read
- **THEN** the set SHALL include "Illustration", "Application" and "Design"

#### Scenario: Meta format

- **GIVEN** a row's meta line is read
- **WHEN** it is displayed
- **THEN** it SHALL read as `<date> | <n> min read`
- **AND** the three share links SHALL be always visible on mobile and
  reveal on desktop row hover (`lg:opacity-0 lg:group-hover:opacity-100`)

### Requirement: Pagination

The system SHALL render a five-page pagination control with previous and
next entries.

#### Scenario: Pagination content

- **GIVEN** the blog list is displayed
- **WHEN** the pagination is read
- **THEN** it SHALL expose the pages 1 through 5
- **AND** it SHALL expose a previous and a next control, each with an
  accessible name, and every control SHALL link back to `#blog`

#### Scenario: Current page

- **GIVEN** the pagination is displayed
- **WHEN** it is inspected
- **THEN** exactly one page entry SHALL be marked `aria-current="page"`
- **AND** that entry SHALL be painted gold (`bg-brand text-white`)

### Requirement: Footer

The system SHALL render a dark four-column footer with the wordmark, a
blurb, three social links, a two-item latest-news column, four information
links and a three-row contact column, closed by a copyright line.

#### Scenario: Footer columns

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the column headings "latest News", "Information"
  and "Have a Questions?"
- **AND** it SHALL show the wordmark "Vellum." with a blurb and three
  social links
- **AND** "latest News" SHALL list exactly two items, each with a headline
  and a meta line
- **AND** "Information" SHALL list Home, About, Articles and Contact
- **AND** "Have a Questions?" SHALL show an address, a telephone number
  and an e-mail address

#### Scenario: Contact actions

- **GIVEN** the footer contact column is displayed
- **WHEN** the telephone and e-mail rows are inspected
- **THEN** the telephone row SHALL be a `tel:` link
- **AND** the e-mail row SHALL be a `mailto:` link

### Requirement: Page composition

The system SHALL compose the bands in reference order inside one page with
a banner, a main and a contentinfo landmark, and set the document
metadata.

#### Scenario: Full page render

- **GIVEN** the Vellum app is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be in the banner landmark, the hero, list and
  pagination SHALL be in the main landmark, and the footer SHALL be in the
  contentinfo landmark
- **AND** the bands SHALL appear in the order navbar, hero, list,
  pagination, footer
- **AND** the first tab stop SHALL be a skip link to the main landmark
- **AND** the exported metadata title SHALL be "Vellum — Blog Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer. The credit replaces the source's own credit line and
SHALL NOT change the footer's layout otherwise.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer bottom bar is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/vellum/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/vellum/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Vellum — Blog Template", description from
   the twin's `index.html` with "React" → "Next.js"); asserted by
   `layout.test.tsx` instead of `App.test.tsx`'s `document.title`.
2. The twin's Google Fonts `<link>` (Poppins 400/500/700) moves into the
   root layout's `<head>`; `layout.test.tsx` asserts the hoisted
   stylesheet. `next/font` is avoided because its bundler-only loader does
   not run under vitest.
3. Vite `src/index.css` → `src/app/globals.css` with `@import
'tailwindcss'` + `@source` for the app root and `packages/ui/src`, the
   twin's `@custom-variant dark`, `@theme` tokens 1:1 (brand `#ffd369`,
   flare `#f200ff`, ember `#ffba42`, ink `#000000`, coal `#343a40`,
   cocoa `#3c312e`, `--font-sans` Poppins) and the `@layer base` rules
   (smooth scroll, white/`#000` body, brand-gold `::selection`).
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → skip link → `Navbar` → `main` (Hero →
   BlogList → Pagination) → `Footer`. All `href="#..."` anchors stay
   plain `<a>` (no router; static export has no client-side navigation).
5. `'use client'` on exactly 1 file — `Navbar` (scroll state + mobile
   menu); `page`, `layout`, `Hero`, `BlogList`, `Pagination`,
   `SocialIcons`, `Footer` stay server components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `Navbar`, `Pagination`, `SocialIcons`); no `zod` — this template has no
   form.
7. Vite entry (`main.tsx`, `index.html`, `vite.config.ts`) is dropped: the
   App Router route segment provides the entry; static export via
   `next.config.mjs` `output: 'export'` + `images.unoptimized: true` (all
   images are plain `<img>` with seeded picsum URLs).
8. `App.test.tsx` splits into `layout.test.tsx` (metadata + font
   stylesheet + `lang`) and `page.test.tsx` (skip link, landmark
   composition, section order, shell classes); the five component test
   files port 1:1.
9. Provenance is scrubbed: no file under `apps/vellum/` may name the
   source design or its domain (the twin's neutral "reference design"
   wording is kept).
10. `package-lock.json` is committed (npm workspaces), unlike the React
    repo's bun lockfile rule.

## Known inherited fidelity delta

The twin ships with a recorded skin-parity debt table against the source
measured stylesheet (opaque dark navbar instead of a transparent bar
floating 20px over the hero, plain wordmark without gold accent letters,
square pagination instead of 50%-radius circles, footer ground `#3c312e`
instead of the sheet's winning `#222831`, bare share/social glyphs instead
of 50px chips, no preloader). This port inherits that delta unchanged —
closing it is an implementer change (tests + per-app gate), not this
spec's scope.

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx tsc --noEmit`)
- [x] Lint clean (`npx eslint .` → 0 errors)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for
      the app
- [x] Build succeeds (`npm run build -w @free-nextjs-templates/vellum`,
      static export produces `out/index.html` with the metadata title, the
      Poppins stylesheet, the componentdock.com credit and the rendered
      `vellum-*` picsum seeds)
- [x] Section order matches the React twin 1:1 (skip link → Navbar →
      Hero → Blog list → Pagination → Footer)
- [x] Design tokens from the twin used in `@theme` (brand #ffd369, flare
      #f200ff, ember #ffba42, ink #000000, coal #343a40, cocoa #3c312e,
      Poppins)
- [x] Navbar: dark `#343a40` bar, wordmark "Vellum.", links Home/
      Articles/Team/Contact, white `bg-white shadow-md` state past 80px,
      mobile menu opening/closing on toggle and link
- [x] Hero: full-viewport photo + 45deg `#f200ff → #ffba42` overlay at
      `opacity-80`, eyebrow + h1 "Vellum blog" + blurb, scroll cue →
      `#blog`
- [x] Blog list: nine rows with 400px seeded images, categories
      Illustration/Application/Design, hover-revealed share links,
      `date | read time` meta
- [x] Pagination: prev + 1–5 + next, page 1 `aria-current` gold, all
      links → `#blog`
- [x] Footer `#3c312e`: four columns (wordmark/blurb/socials, latest
      News ×2, Information ×4, contact tel:/mailto:), copyright +
      Component Dock credit link
- [x] `'use client'` on exactly 1 file (`Navbar`); `page`/`layout` are
      server components
- [x] No ColorLib/source-slug strings anywhere under `apps/vellum/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [x] TEMPLATES.md: the single Readit row (Blog line 286) marked `[x]`
