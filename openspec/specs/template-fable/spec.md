# Template: Fable (Food & Lifestyle Blog Template)

## Purpose

Fable is a single-page food & lifestyle blog template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib "Stories" website template (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router with static export

- React 19

* Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Stories" — food & lifestyle blog template
  (source: https://colorlib.com/wp/template/stories/). TEMPLATES.md has
  **TWO copies** of this item (Blog line 292 and Bootstrap line 508 — mark
  both `[x]` when done).
- **Preview URL:** https://preview.colorlib.com/theme/stories/ (the live DOM
  and stylesheet were analyzed in the React twin's prep; the screenshot
  `stories-free-template.jpg` matches: clean white minimalist blog, split
  hero — left food flat-lay photo, right solid **yellow** text panel —
  "Recent Stories" row of three photo thumbnails below, serif headlines).
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/fable`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** skip link → Navbar
  (sticky top bar: serif "Fable." wordmark with the yellow accent dot, five
  uppercase links Home / About / Foods / Lifestyle / Contact with Home
  `aria-current="page"` in orange, a dark-mode Moon/Sun toggle, and a
  hamburger that opens a full-screen mobile menu) → main: hero slider
  (`aria-label="Featured posts slider"`, a `min-h-[560px]` grid split 1fr /
  34% — left a full-bleed seeded food photo, right a solid `#ffd615` yellow
  panel with the uppercase "Featured Posts" sub-line, a serif h1 from the
  active slide, the lorem paragraph and a black "Read More" link with an
  ArrowRight — plus labelled ‹ › prev/next round buttons pinned bottom-left
  on mobile / bottom-right on desktop, wrapping at both ends of the
  two-slide list) → recent stories (`aria-label="Recent Stories"`, serif h2
  with the 10px yellow square dot after the last word, three large photo
  cards each with a bottom black gradient, uppercase yellow category label,
  serif title link and an uppercase "Read More" link with arrow) → blog list
  - sidebar (`aria-label="Blog"`, h2 "Holiday Seasons Recipes" over a
    2-column grid of two dated entries — seeded thumb, orange category, grey
    date meta, serif title link, excerpt, Read More — beside a 320px sidebar:
    "About Me" box with round avatar and "Hi! My name is Cathy Deon, …" bio,
    a `role="search"` box with the sr-only "Search the blog" label and an
    icon submit button, and a "Categories" box of three MapPin square links
    Foods / Lifestyle / Others) → about (`aria-label="About Stories"`, dark
    `#1f1f1f` band: "Watch Video" link with a Play circle, serif h1 "Roger
    Bosch", paragraph, italic underlined serif signature "Roger.Bosch", and a
    900×600 food photo on the right) → counter (`aria-label="Stats"`, a
    full-bleed seeded photo under `bg-black/70`, h2 "About Stories" + paragraph
    and four `bg-white/10` stat blocks — each with a 70px blue-gradient
    (`#6b75ff → #59b7ff`) icon circle, bold white number and uppercase label)
    → subscribe (`aria-label="Newsletter"`, centered h2 "Subscribe to our
    Newsletter" + paragraph + a 64px email input with an orange Subscribe
    button; invalid input shows `role="alert"` + `aria-invalid` and blocks
    submission, a valid submit replaces the form with a `role="status"`
    "Thank you for subscribing!") → footer (`contentinfo`, dark `#1f1f1f`,
    four columns — brand "Fable." + blurb + three social links, "Information"
    ×5, "Categories" ×5, "Have a Questions?" with MapPin/Phone/Mail accent
    icons — then the centered copyright bar "Copyright © <year> All rights
    reserved | This template is made with Fable" plus the
    https://www.componentdock.com/ "Component Dock" credit link).
- **Design tokens extracted from the twin's `index.css`:**
  - Brand **orange `#fd5f00`** (`--color-brand`, plus a full
    `--color-primary-50…900` scale so shared `Button`/`ButtonLink` `primary`
    variants resolve to `#fd5f00` at 500 with `#e35600`/`#bd4800` hover
    shades): active nav item, link hover, category/search/Subscribe buttons,
    focus borders.
  - Accent **yellow `#ffd615`** (`--color-accent`): the logo dot span, the
    hero text panel, the 10px heading square dot, recent-story category
    labels, Watch Video play icon, footer social hover, `::selection`.
  - Counter gradient `--color-counter-from #6b75ff` → `--color-counter-to
#59b7ff`.
  - Surfaces/text: ink **`#333333`** body, coal **`#1f1f1f`** dark bands
    (about + footer, `dark:bg-black`), paper **`#f8f9fa`** subscribe/sidebar
    boxes, meta **`#999999`** date text.
  - Fonts: **Poppins** (`--font-sans`, 300–700 body) + **Playfair Display**
    (`--font-serif`, 400/700 headings) — Google Fonts via `<link>` (the
    original bundles its own font files; DO NOT copy them).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/fable-<n>/<w>/<h>`); icons → lucide-react (`Menu`,
  `X`, `Moon`, `Sun`, `ChevronLeft`, `ChevronRight`, `ArrowRight`, `Play`,
  `Award`, `Utensils`, `Sparkles`, `Smile`, `Search`, `MapPin`, `Mail`,
  `Phone`) with the three brand socials hand-inlined as SVG paths (never
  copied assets); no assets copied.

Fable lives in `apps/fable` and uses shared components from `packages/ui`
(`cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the serif site name
"Fable" and a yellow accent dot, anchor links to the page's sections, a
dark-mode toggle, and a hamburger that opens a full-screen mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Fable page is rendered
- **WHEN** the navbar is displayed
- **THEN** it SHALL be the banner landmark containing a link "Fable"
  (serif, with an aria-hidden yellow "." accent span) pointing to `#home`
- **AND** it SHALL contain a navigation landmark labelled "Primary
  navigation" with the links Home, About, Foods, Lifestyle and Contact
- **AND** Home SHALL carry `aria-current="page"` and the brand orange color

#### Scenario: Dark-mode toggle

- **GIVEN** the navbar is rendered
- **WHEN** the user activates the toggle button
- **THEN** the button SHALL be labelled "Switch to dark mode" initially,
  flipping the `dark` class on `document.documentElement` and switching its
  label to "Switch to light mode" (Moon icon ↔ Sun icon)
- **AND** activating it again SHALL remove the `dark` class, and unmounting
  the navbar SHALL also remove it

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered at mobile width
- **WHEN** the user activates the "Open menu" hamburger
- **THEN** a full-screen overlay SHALL appear with the "Fable." wordmark, a
  labelled "Close menu" X button, and a navigation landmark labelled
  "Mobile" listing the five links
- **AND** clicking the X button or any mobile link SHALL close the overlay
  (the overlay renders nothing while closed)

### Requirement: Hero slider

The system SHALL render a full-width split hero slider: a food photograph on
the left and a solid yellow text panel on the right, with labelled prev/next
controls.

#### Scenario: Slide content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL be a region labelled "Featured posts slider" whose right
  panel has the `#ffd615` accent background, the uppercase sub-heading
  "Featured Posts", the active slide's serif h1, the lorem paragraph, and a
  black "Read More" link with an arrow icon
- **AND** the h1 SHALL start as "Love the Delicious & Tasty Foods" and the
  left side SHALL render the active slide's seeded photo with its alt text

#### Scenario: Slide navigation

- **GIVEN** the hero slider shows the first of two slides
- **WHEN** the user activates "Next slide"
- **THEN** the h1 SHALL change to "I Am A Blogger & I Love Foods"
- **AND** activating "Previous slide" from the first slide SHALL wrap to the
  second slide, and "Previous slide" from the second SHALL return to the
  first (both controls wrap at the ends of the list)

### Requirement: Recent stories section

The system SHALL render a "Recent Stories" section with a serif heading
followed by a yellow square dot and three large photo cards with category
overlays.

#### Scenario: Recent stories content

- **GIVEN** the page is rendered
- **WHEN** the recent stories section is displayed
- **THEN** it SHALL be a region labelled "Recent Stories" with the h2
  "Recent Stories" plus an aria-hidden yellow square dot
- **AND** it SHALL render exactly three photo cards, each with a bottom
  gradient overlay, an uppercase category label (Food / Dessert / Food), a
  serif title link, and an uppercase "Read More" link with an arrow

### Requirement: Blog list with sidebar

The system SHALL render a blog list of dated entries beside a sidebar with
an "About Me" box, a search box and a "Categories" box.

#### Scenario: Blog entries

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL be a region labelled "Blog" with the h2 "Holiday Seasons
  Recipes"
- **AND** it SHALL render the two seeded entries, each with a thumbnail, the
  orange category, the date "March 01, 2018", a serif title link, an excerpt
  and a "Read More" link with an arrow

#### Scenario: Sidebar boxes

- **GIVEN** the blog sidebar is displayed
- **WHEN** the user inspects it
- **THEN** the "About Me" box SHALL show a round avatar, the name "Cathy
  Deon" inside the bio sentence "Hi! My name is Cathy Deon, …"
- **AND** the search box SHALL be a `role="search"` form with the sr-only
  label "Search the blog", an input placeholder "Search" (id `fable-search`)
  and an icon submit button carrying the same accessible name
- **AND** the "Categories" box SHALL list the links Foods, Lifestyle and
  Others, each with a MapPin square that turns yellow on hover

### Requirement: About section

The system SHALL render a dark "About Stories" band with a Watch Video link,
a serif heading, a paragraph and an italic signature.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL be a region labelled "About Stories" with the dark coal
  background (`dark:bg-black`)
- **AND** it SHALL contain the "Watch Video" link with its Play circle, the
  level-1 heading "Roger Bosch", the paragraph, the italic underlined
  signature "Roger.Bosch", and exactly one seeded photo

### Requirement: Counter section

The system SHALL render a stats section over a darkened background photo with
four stat blocks in blue-gradient icon circles.

#### Scenario: Counter stats

- **GIVEN** the page is rendered
- **WHEN** the counter section is displayed
- **THEN** it SHALL be a region labelled "Stats" with the h2 "About Stories"
  and the paragraph, over a seeded background photo covered by a `bg-black/70`
  overlay
- **AND** it SHALL render exactly four stat blocks — 10 Years of Experienced,
  200 Foods, 300 Lifestyle, 40 Happy Customers — each with an icon in a
  70px `from-counter-from to-counter-to` gradient circle, a bold number and
  an uppercase label

### Requirement: Newsletter subscribe

The system SHALL render a subscribe section with a heading, an email input
and an orange submit button, validating the address before submission.

#### Scenario: Form content and invalid email

- **GIVEN** the page is rendered
- **WHEN** the subscribe section is displayed
- **THEN** it SHALL be a region labelled "Newsletter" with the h2 "Subscribe
  to our Newsletter", the paragraph, an email input (sr-only label "Email
  address", placeholder "Enter email address") and the orange "Subscribe"
  button
- **AND** submitting an invalid address SHALL set `aria-invalid`, show
  `role="alert"` "Please enter a valid email address." and NOT show the
  success message

#### Scenario: Valid email success

- **GIVEN** the subscribe form is displayed
- **WHEN** the user submits a valid address
- **THEN** the form SHALL be replaced by a `role="status"` line "Thank you
  for subscribing!" with no error message

### Requirement: Footer

The system SHALL render a dark four-column footer with the brand, social
links, link columns, contact details, and a centered copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL be the contentinfo landmark with the brand "Fable."
  (serif + yellow dot) + blurb + three social links, the "Information"
  column (Terms of Uses, About Stories, Privacy Policy, Accessibility Help,
  Advertise with us), the "Categories" column (Food, Restaurant, Dessert,
  Lifestyle, Recipes) and the "Have a Questions?" column with the address,
  phone "+2 392 3929 210" and email "info@yourdomain.com" (accent MapPin /
  Phone / Mail icons)
- **AND** the bottom bar SHALL show "Copyright © <year> All rights reserved |
  This template is made with Fable" and the Component Dock credit link

### Requirement: Page composition

The system SHALL compose all sections in a single page with a skip link, the
banner/main/contentinfo landmarks, the reference section order, and the
exported metadata.

#### Scenario: Full page render

- **GIVEN** the Fable app is rendered
- **WHEN** the page loads
- **THEN** the first tab stop SHALL be a "Skip to main content" link to
  `#main`
- **AND** the navbar SHALL be in the banner landmark, the hero / recent /
  blog / about / counter / subscribe sections SHALL be in the main landmark,
  and the footer SHALL be in the contentinfo landmark
- **AND** the main sections SHALL appear in the order "Featured posts
  slider", "Recent Stories", "Blog", "About Stories", "Stats", "Newsletter",
  with the footer last
- **AND** the exported metadata title SHALL be "Fable — Food & Lifestyle Blog
  Template"
- **AND** the shell SHALL carry `min-h-screen bg-white font-sans text-ink`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer. The credit replaces the source's own credit line and SHALL NOT
change the footer's layout otherwise.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer bottom bar is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/fable/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name as a brand/folder/package identifier — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead. The twin's section copy that
happens to reuse the source word ("Recent Stories", "About Stories",
"Information → About Stories") is design copy carried over 1:1, not
provenance.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/fable/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` (`documentTitle = 'Fable — Food &
Lifestyle Blog Template'`) → `metadata` export in `src/app/layout.tsx`
   (title "Fable — Food & Lifestyle Blog Template", description from the
   twin's `index.html` with "React" → "Next.js"); asserted by
   `layout.test.tsx` instead of `App.test.tsx`'s `document.title`.
2. The twin's Google Fonts `<link>` (Poppins 300/400/500/600/700 + Playfair
   Display 400/700) moves into the root layout's `<head>`;
   `layout.test.tsx` asserts the hoisted stylesheet. `next/font` is avoided
   because its bundler-only loader does not run under vitest.
3. Vite `src/index.css` → `src/app/globals.css` with `@import
'tailwindcss'` + `@source` for the app root and `packages/ui/src`, the
   twin's `@theme` tokens 1:1 (primary scale 50–900 with 500 = `#fd5f00`,
   brand `#fd5f00`, accent `#ffd615`, ink `#333333`, coal `#1f1f1f`, paper
   `#f8f9fa`, counter-from `#6b75ff`, counter-to `#59b7ff`, meta `#999999`,
   Poppins `--font-sans`, Playfair Display `--font-serif`), the
   `@custom-variant dark` rule, and the `@layer base` rules (smooth scroll,
   white/`#333` body, yellow `::selection`).
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → skip link → `Navbar` → `main` (HeroSlider
   → RecentStories → BlogSection → About → Counter → Subscribe) → `Footer`.
   All `href="#"` anchors stay plain `<a>` (no router; static export has no
   client-side navigation).
5. `'use client'` on exactly 3 files — `Navbar` (dark + mobile-menu state and
   the `document.documentElement` effect), `HeroSlider` (slide index) and
   `Subscribe` (form state); `page`, `layout`, `RecentStories`,
   `BlogSection`, `About`, `Counter`, `Footer` and `SocialIcons` stay server
   components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `Navbar` and `SocialIcons`; no `Button`/`ButtonLink` usage in this app).
7. Vite entry (`main.tsx`, `index.html`, `vite.config.ts`, the
   `injectUiSource` plugin) is dropped: the App Router route segment provides
   the entry and `globals.css` carries explicit `@source` directives; static
   export via `next.config.mjs` `output: 'export'` +
   `images.unoptimized: true` (all images are plain `<img>` with seeded
   picsum URLs).
8. `App.test.tsx` splits into `layout.test.tsx` (metadata + font stylesheets
   - `lang`) and `page.test.tsx` (skip link, landmark composition, exact
     six-section order, banner-before-footer order, shell classes); the nine
     component test files port 1:1 with no assertion deltas.
9. Provenance scrub: no file under `apps/fable/` may name the source design
   or its domain (the twin's neutral "reference design" wording is kept; the
   fixed-copy note in `data.ts` is reworded to avoid PR-specific language).
10. `package-lock.json` is committed (npm workspaces), unlike the React
    repo's bun lockfile rule.

## Recreation decisions (inherited from the twin)

- Brand name "Stories" → "Fable"; section anchors (`#home`, `#about`,
  `#foods`, `#lifestyle`, `#contact`) and every `href="#"` link are
  decorative — static export has no router.
- Photos → seeded picsum placeholders: hero 1–2 (1200×680), recent 1–3
  (600×500), blog 1–2 (600×420), author 200×200, categories 1–3, about
  (900×600), counter (1920×700); no assets copied.
- Icons → lucide-react; the Twitter/Facebook/Instagram brand marks are
  hand-inlined SVG paths (never copied icon fonts).
- The dark-mode toggle flips a `dark` class on `<html>` with an unmount
  cleanup (class-based `@custom-variant dark`); the mobile menu mounts a
  full-screen overlay while open.
- The hero "slider" is a `useState` index swap (the source uses
  slick-slider); prev/next wrap at both ends; there is no autoplay in the
  twin.
- The counter numbers are static values (the source animates them on
  scroll); `Counter` stays a server component.
- Copy quirks of the twin are kept, including "Terms of Uses", "Have a
  Questions?" and the lorem excerpts.
- Skip link "Skip to main content" (existing convention).

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx tsc --noEmit`)
- [x] Lint clean (`npx eslint .` → 0 errors)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for the
      app
- [x] Build succeeds (`npm run build -w @free-nextjs-templates/fable`,
      static export produces `out/index.html` with the metadata title
      "Fable — Food & Lifestyle Blog Template", the Poppins + Playfair
      Display stylesheet, the componentdock.com credit and the `fable-*`
      picsum seeds)
- [x] Section order matches the React twin 1:1 (skip link → Navbar →
      HeroSlider → RecentStories → BlogSection → About → Counter → Subscribe
      → Footer)
- [x] Design tokens from the twin used in `@theme` (brand #fd5f00 + primary
      scale, accent #ffd615, ink #333333, coal #1f1f1f, paper #f8f9fa,
      counter gradient #6b75ff → #59b7ff, Poppins sans, Playfair Display
      serif)
- [x] Navbar: serif "Fable." wordmark + yellow dot, five links with Home
      `aria-current` in orange, dark-mode toggle (label swap + `<html>` class
      with unmount cleanup), hamburger opening the full-screen "Mobile" menu
      and closing again via X or a link
- [x] Hero slider: yellow `#ffd615` panel with sub-heading, active-slide h1,
      paragraph and black Read More; labelled prev/next that wrap at both
      ends
- [x] Recent stories: heading with the yellow square dot + exactly three
      overlay cards (category, serif title, Read More)
- [x] Blog list: h2 "Holiday Seasons Recipes" + two dated entries; sidebar
      About Me box, `role="search"` box, Categories box ×3
- [x] About: dark band with Watch Video link, h1, paragraph, italic
      signature, one photo
- [x] Stats: darkened background photo + exactly four stat blocks with
      blue-gradient icon circles
- [x] Newsletter: invalid → `aria-invalid` + `role="alert"` (no status),
      valid → `role="status"` replacing the form
- [x] Footer: four columns (brand + 3 socials, Information ×5, Categories
      ×5, contact ×3), copyright bar + Component Dock credit link
- [x] `'use client'` on exactly 3 files (`Navbar`, `HeroSlider`,
      `Subscribe`); `page`/`layout`/`RecentStories`/`BlogSection`/`About`/
      `Counter`/`Footer`/`SocialIcons` are server components
- [x] No ColorLib/source-slug strings anywhere under `apps/fable/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [x] TEMPLATES.md: BOTH Stories rows (Blog line 292, Bootstrap line 508)
      flipped `[~]` early and `[x]` at bookkeeping
