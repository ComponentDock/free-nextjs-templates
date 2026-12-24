# Template: Catwalk (Model Agency Landing)

## Purpose

Catwalk is a single-page model-agency landing template in the
`free-nextjs-templates` monorepo. It is a Next.js recreation of the
free-react-templates app of the same name (itself an original recreation of
the ColorLib "Topmodel" free website template), built under a DIFFERENT name
(Catwalk — the runway walk), per the monorepo naming mandate (never reuse
the ColorLib source name), with the monorepo stack: Next.js App Router +
static export + React 19 + Tailwind CSS 4 + TypeScript.

- **Source design:** ColorLib "Topmodel" — https://colorlib.com/wp/template/topmodel/
- **Primary reference implementation:** `/root/free-react-templates/apps/catwalk`
  (React/Vite twin — ported section-for-section)

The source appears FOUR times in `TEMPLATES.md` (rows 236 — Beauty,
520 — Bootstrap, 1285 — Business, 1820 — Fashion — all rows of the same
template). ONE implementation covers all four rows; they are flipped `[x]`
at bookkeeping time.

## Design reference (replication findings)

- **Original:** ColorLib "Topmodel" — a model-agency landing page: white
  navbar with a dusty-rose wordmark, full-bleed photo hero with a dark
  wash, a dusty-rose (#daa592) model-search bar, circular-icon services,
  a photo-backed counter strip, an about split, tall photo model cards
  with a dusty-rose hover overlay revealing stats, a testimonial
  carousel, a split image+text events band, blog case-study cards, and a
  peach (#cd866c) footer. All-Poppins typography (300–700).
- **Primary reference (React twin):** `/root/free-react-templates/apps/catwalk`
  — section order, copy, tokens, picsum seeds and tests all taken from it.
- **Live preview (secondary):** https://preview.colorlib.com/theme/topmodel/
- **Screenshot:** `topmodel-free-template.jpg` in `TEMPLATES.md`.

### Tokens (from the reference `css/style.css`, via the twin's `index.css`)

| token       | value     | used for                                      |
| ----------- | --------- | --------------------------------------------- |
| brand       | `#daa592` | search bar, buttons, eyebrows, hover overlays |
| peach       | `#cd866c` | footer background, custom CTA text            |
| peach-deep  | `#d59883` | custom CTA arrow accent bar                   |
| peach-light | `#dfb2a1` | custom CTA bottom border                      |
| mist        | `#6c757d` | body copy                                     |
| ink         | `#212529` | headings, search button background            |
| paper       | `#f8f9fa` | light section backgrounds                     |

Fonts: `Poppins` (300–700) — single family, loaded via the twin's exact
Google Fonts `<link>` with `display=swap`.

### Section order (1:1, from the React twin `App.tsx`)

1. `header` — white/blur navbar: "Cat**walk**" wordmark (brand `walk`)
   → `#home`, 4 links Home / About / Models / Blog, "Contact Us" brand
   button → `#contact`, "Dark mode / Light mode" toggle.
2. `#home` — full-height photo hero (`catwalk-hero`, `bg-black/30` wash):
   "Top Model" eyebrow, `h1` "Your Career of A Model", "We Are
   Professional Model Agency Based in London", custom CTA "Contact Us"
   → `#contact` (peach-light underline + peach-deep arrow block).
3. brand search band — "Search A Model" + 5 selects (Height 5.5–6, Bust
   85–110cm, Weist 65–90, Hips 90–115, Eye Amber/Blue/Brown/Gray/Green/
   Black) + ink "Search" button; submit applies the filters to the model
   grid below.
4. Services — "Our Services" / "What we do": 4 circular-icon cards
   (Finding Agency, Types of Modeling, Freelance, Search Models).
5. Stats strip — photo band (`catwalk-stats`, `opacity-40` + `bg-black/50`
   wash): Models 1,200 / Agency 60 / Awards 45 / Events 32.
6. `#about` — `bg-paper` split (`catwalk-about` photo): "Welcome to
   Catwalk" eyebrow, "We Are Model Agency" h2, lorem paragraph, 3
   feature rows (Fashion Shows, Photosessions, Model Video).
7. `#models` — "Model" / "Popular Model" grid: 6 photo cards (Patricia
   Becket, Emily Stewart, Sofia Scott, Chloe Johnson, Victoria
   Henderson, Ella Turner; seeds `catwalk-model-1…6`) with a
   `bg-brand/90` hover overlay listing Age / Height / Bust / Waist /
   Hips / Shoes / Eyes; empty state "No models match your search." when
   no card matches the submitted filters.
8. Testimonials — "My satisfied customer says": index-based carousel of
   3 quotes (Garreth Smith/Agent, Garreth Smith/Model, Victoria Adams/
   Creative Director) with round prev/next wrap-around.
9. Events — `bg-paper` split (`catwalk-events` photo): "Events" eyebrow,
   "Latest Fashion Shows" h2, 2 paragraphs, brand "Join us" → `#contact`.
10. `#blog` — "Our latest update" / "Case Study": 3 cards (seeds
    `catwalk-blog-1…3`, "sept. 17 / 12 / 05, 2019 · Admin · 3 / 2 / 5
    comments", Read more → `#blog`).
11. `footer#contact` — `bg-peach`: About Me blurb, Popular Links (4),
    Quick Links (5), "Have a Questions?" (203 Fake St. Mountain View,
    San Francisco, California, USA / +2 392 3929 210 /
    info@yourdomain.com), copyright line + 4 inline-SVG socials
    (Facebook, Twitter, Dribbble, Behance), "More templates at
    Component Dock" → `https://www.componentdock.com/`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Catwalk",
anchor links to the page's sections, a "Contact Us" button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Catwalk page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Catwalk" (the "walk" part
  in the brand color) linking to `#home`, and links to About, Models, and
  Blog
- **AND** the navbar SHALL show a "Contact Us" button linking to
  `#contact` and a "Dark mode" toggle button

#### Scenario: Dark-mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `dark` class SHALL be applied to the document root element
- **AND** the toggle label SHALL switch to "Light mode"; pressing it
  again SHALL remove the class and restore the "Dark mode" label
- **AND** unmounting the navbar SHALL remove the `dark` class from the
  document root

### Requirement: Hero section

The system SHALL render a full-width photo hero with an eyebrow label, a
headline, a subheadline, and a custom call-to-action link.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain an eyebrow "Top Model", a level-1 heading
  "Your Career of A Model", and the subheadline "We Are Professional
  Model Agency Based in London"
- **AND** it SHALL show a "Contact Us" link pointing to the contact
  section with the peach underline + arrow treatment

#### Scenario: Hero background

- **GIVEN** the hero is rendered
- **WHEN** its layers are inspected
- **THEN** the background image SHALL use the seeded URL
  `https://picsum.photos/seed/catwalk-hero/1600/1000` with an empty alt
- **AND** a `bg-black/30` wash SHALL sit above it

### Requirement: Model search bar

The system SHALL render a search bar with five attribute selects and a
search button; submitting the form SHALL filter the model grid.

#### Scenario: Search bar content

- **GIVEN** the page is rendered
- **WHEN** the search bar is displayed
- **THEN** it SHALL contain a "Search A Model" heading and selects for
  Height, Bust, Weist, Hips, and Eye
- **AND** it SHALL show a "Search" button

#### Scenario: Search filters models

- **GIVEN** the search bar is rendered with the model grid below
- **WHEN** the user selects a Height of "5.8" and presses Search
- **THEN** the model grid SHALL show only models matching the selected
  Height (Emily Stewart)
- **AND** non-matching models SHALL disappear from the page

### Requirement: Services section

The system SHALL render a services section with four icon cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show cards for Finding Agency, Types of Modeling,
  Freelance, and Search Models
- **AND** each card SHALL have a circular icon container and a short
  description

### Requirement: Stats strip

The system SHALL render a photo-backed stats strip with four counters.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats strip is displayed
- **THEN** it SHALL show counts for Models (1,200), Agency (60), Awards
  (45), and Events (32) over the seeded `catwalk-stats` photo

### Requirement: About section

The system SHALL render an about section with an eyebrow, a heading, a
paragraph, and three feature items.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain "Welcome to Catwalk" and a heading "We Are
  Model Agency"
- **AND** it SHALL show features for Fashion Shows, Photosessions, and
  Model Video, each with an icon

### Requirement: Model cards

The system SHALL render a popular models section with six model cards,
each with a hover overlay of stats, and an empty state when filters match
nothing.

#### Scenario: Model card content

- **GIVEN** the page is rendered
- **WHEN** the popular models section is displayed
- **THEN** it SHALL contain a heading "Popular Model"
- **AND** it SHALL show cards for Patricia Becket, Emily Stewart, Sofia
  Scott, Chloe Johnson, Victoria Henderson, and Ella Turner
- **AND** each card SHALL show stats including Age, Height, Bust, Waist,
  Hips, Shoes, and Eyes in a hover overlay
- **AND** every photo SHALL come from
  `https://picsum.photos/seed/catwalk-model-…`

#### Scenario: Empty state

- **GIVEN** the model grid is displayed with submitted filters that no
  model matches
- **WHEN** the grid re-renders
- **THEN** it SHALL show a `role="status"` message "No models match your
  search." and no model cards

### Requirement: Testimonials section

The system SHALL render a testimonials section with at least one quote
and wrap-around navigation controls.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "My satisfied customer says"
- **AND** it SHALL show the first testimonial quote with author "Garreth
  Smith" and role "Agent"

#### Scenario: Testimonial navigation

- **GIVEN** the testimonials section is displayed
- **WHEN** the user activates the next control
- **THEN** the displayed quote SHALL change to the next testimonial
- **AND** activating previous from the first testimonial SHALL wrap
  around to the last one

### Requirement: Events section

The system SHALL render an events section with an image, an eyebrow, a
heading, descriptive paragraphs, and a call to action.

#### Scenario: Events content

- **GIVEN** the page is rendered
- **WHEN** the events section is displayed
- **THEN** it SHALL contain an eyebrow "Events" and a heading "Latest
  Fashion Shows"
- **AND** it SHALL show at least one descriptive paragraph and a "Join
  us" link pointing to `#contact`
- **AND** its photo SHALL use the seeded URL
  `https://picsum.photos/seed/catwalk-events/800/600`

### Requirement: Blog section

The system SHALL render a blog section with three post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Case Study" and the eyebrow "Our
  latest update"
- **AND** it SHALL show three post cards each with a date, author,
  comment count, and a "Read more" link

### Requirement: Footer

The system SHALL render a footer with link columns, contact details, and
a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns About Me, Popular Links, and Quick
  Links
- **AND** it SHALL show a "Have a Questions?" block with address, phone,
  and email
- **AND** it SHALL show a copyright line and the four social links
  (Facebook, Twitter, Dribbble, Behance)

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main
and contentinfo landmarks, and a document title.

#### Scenario: Full page render

- **GIVEN** the Catwalk app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Catwalk — Model Agency Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/catwalk/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/catwalk/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

1. `index.html` / `main.tsx` / `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx` (App Router, static export).
2. The twin's `<title>` + `<meta name="description">` → the `metadata`
   export ("Catwalk — Model Agency Template"; description copy kept
   verbatim from the twin's `index.html`).
3. Poppins via `<link>` tags in the layout `<head>` (the twin's exact
   Google Fonts URL, `display=swap`).
4. All navigation is same-page anchors → plain `<a href="#...">` (no
   `next/navigation` / `next/link` needed).
5. `App.tsx`'s `filters` state (shared by `SearchBar` and `Models`) moves
   into `page.tsx`, which is therefore `'use client'` (the established
   precedent — `apps/embark`); `'use client'` on exactly 4 files
   (page, Navbar, SearchBar, Testimonials), the other 8 components are
   plain modules rendered under the client page.
6. The twin's `document.title` effect in `App` is dropped — the title
   lives in `metadata` (static export has no runtime effect).
7. The twin's Navbar dark toggle (`useState` + `useEffect` toggling
   `.dark` on `document.documentElement`, no storage) ports unchanged —
   no `localStorage`, no prerender guard needed.
8. `index.css` → `globals.css` with the Tailwind v4 `@source` lines and
   the twin's `@custom-variant dark`.
9. ui package import `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (`Button` in the Navbar).
10. `App.test.tsx` → `page.test.tsx` (composition + filter behaviour) +
    `layout.test.tsx` (title asserted via `metadata`); component tests
    ported 1:1; `src/test/setup.ts` = jest-dom only (no storage polyfill
    — the twin's dark mode persists nothing).

## Verification checklist

- [x] React twin ported section-for-section (sections, copy, tokens, seeds)
- [x] Tests written before implementation (one `describe` per component)
- [x] 100% lines/functions/branches/statements for `apps/catwalk`
- [x] `bash scripts/verify-app.sh catwalk` green
- [x] Footer links Component Dock, no source-site strings in the app
- [x] `npx openspec validate --specs` passes
