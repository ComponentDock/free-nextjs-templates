# Template: Hush (Travel Template / Spiritual Retreat)

## Purpose

Hush is a single-page contemplative retreat center landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
free "Serenity" website template design
(source: https://colorlib.com/wp/template/serenity/), built under a
DIFFERENT name (Hush — the quiet stillness a retreat offers) per the
monorepo naming mandate, with the monorepo stack: Next.js App Router +
static export (`output: 'export'`) + React 19 + Tailwind CSS 4 +
TypeScript. The React/Vite pipeline's `apps/hush` is the primary
implementation reference: this port follows it section-for-section, with
the App Router deltas documented below and in `PIPELINE.md`.

## Design reference (replication findings)

- **Original:** ColorLib "Serenity" — spiritual retreat center / monastic
  sanctuary landing template (category "Travel" per the preview portal
  products.js; TEMPLATES.md item "Serenity").
- **Preview DOM analyzed:** the official preview
  (`https://preview.colorlib.com/theme/serenity/`) returned 404 at prep
  time; the ColorLib preview portal hosts the demo at
  `https://serenity-colorlib.pages.dev/` (HTTP 200 at prep time, ~67 KB
  HTML + `/_astro/Base.DWVOSce0.css` ~49 KB parsed for tokens). The
  TEMPLATES.md screenshot (`serenity-template-1770211390595.jpg`) was also
  fetched (HTTP 200) and matches the live demo. Same Cloudflare-Pages
  hosting pattern as Logitrans→Freightly / Neuralflow→Sentient /
  Serenite→Sooth.
- **Pointer status (React prep, re-probed 2026-10-13):** the demo is
  served by the ColorLib preview host — `https://preview.colorlib.com/
theme/serenity/` answered HTTP 200, its stylesheet
  `Base.BWpAgyUm.css` (49,291 B) carries all 13 recorded hex tokens
  (Inter, Cormorant Garamond). ⚠️ The React `apps/hush` was built from
  the earlier mirror's tokens, so this port follows the React twin 1:1
  (that is the binding rule for this pipeline).
- **Visual design (screenshot + live render):** full-bleed hero of misty
  snow-capped mountains at dusk, white serif headline "Find Rest for Your
  Soul" over the image, Psalm 46:10 quote above the H1, sage-green
  (#4d5b4a) pill buttons + ghost outline secondary, scroll cue "ENTER THE
  STILLNESS" at the hero bottom; dark forest-green Daily Office band,
  alternating white / warm stone (#f3f1ec) section backgrounds, dark
  umber-brown (#594d44) footer — serene, contemplative, premium
  monastic aesthetic.
- **Section order (1:1, from the React twin):**
  1. Header (`header`, fixed, transparent over the hero until scrolled
     past 24px, then `bg-white/95` + shadow): round `bg-primary-600`
     Mountain-icon mark + serif wordmark "Hush" + tagline "A Sanctuary
     for the Soul" (hidden below sm); links Retreats, Spiritual
     Direction, Sacred Spaces, Resources, Connect; Moon/Sun dark-mode
     toggle; "Book a Retreat" primary pill; hamburger → mobile menu
     (closes on link / CTA).
  2. Hero (`section#home`, min-h-screen): full-bleed
     `picsum.photos/seed/hush-hero/1920/1080` under a black gradient
     wash, Psalm 46:10 quote ("Be still, and know that I am God.") +
     attribution, H1 "Find Rest for Your Soul", subtext, CTAs "Explore
     Retreats" (primary pill + ArrowRight) and "Begin Spiritual
     Direction" (border-2 ghost), scroll indicator "Enter the Stillness"
     → `#rhythm`.
  3. Daily Office (`section#rhythm`, `bg-primary-900`): eyebrow "Daily
     Office", H2 "A Rhythm of Prayer", intro, 4 glass cards (Lauds
     6:30 AM, Midday Prayer 12:00 PM, Vespers 5:30 PM, Compline 8:30 PM)
     with icon + blurb.
  4. About (`section#about`, white): 4 stat cards (35+ Years of
     Ministry, 12,000+ Retreat Guests, 80 Acres of Silence, 4 Daily
     Prayer Offices) + eyebrow "Our Story" + H2 "A Place Set Apart" +
     two founding paragraphs + picsum `hush-about` image.
  5. Practices (`section#practices`, `bg-stone-100 dark:bg-stone-900`):
     eyebrow "Contemplative Practices", H2 "Ancient Paths to the
     Present", intro; 6 cards (Centering Prayer, Lectio Divina, Walking
     Meditation, Labyrinth Walk, Examen, Silent Sitting) each with icon,
     title, blurb.
  6. Retreats (`section#retreats`, white): eyebrow "Upcoming Retreats",
     H2 "Step Away. Go Deeper.", intro; 3 cards — featured "Spring
     Silence Retreat" (`bg-primary-900`, "Featured" + "4 spots left"
     badges, April 14–19, 2025 · 5 nights, Sr. Margaret Anne, OSB,
     $795), "Introduction to Contemplative Prayer" (March 7–9, 2025 · 2
     nights, $495), "Day of Rest" (Saturdays · one day, $95); each with
     dates, duration, blurb, leader, price "/ person" and "Book This
     Retreat" → `#connect`.
  7. Sacred Spaces (`section#spaces`, white): eyebrow "Sacred Spaces",
     H2 "80 Acres of Sanctuary", intro; 4 cards (The Chapel, The
     Labyrinth, Prayer Garden, Forest Trails) with icon + blurb.
  8. Spiritual Direction (`section#directors`, `bg-stone-100
dark:bg-stone-900`): eyebrow "Spiritual Direction", H2 "Companions
     for the Journey", intro; 4 director cards with picsum portrait
     (`hush-director-1..4`), name, role, specialties, availability —
     Sr. Margaret Anne OSB, Fr. David Brennan, Dr. Sarah Chen, Brother
     Thomas.
  9. Testimonials (id-less, `bg-stone-100 dark:bg-stone-900`): eyebrow
     "Stories", H2 "Transformed by Stillness"; 3 quote cards (Michael
     Torres, Jennifer Walsh, Ruth Alvarado) each with Quote icon,
     blockquote, name, context line.
  10. Closing CTA (id-less, `relative overflow-hidden`): picsum
      `hush-cta/1920/800` under `bg-primary-950/70`, H2 "Begin Your
      Journey Inward", subtext, "Book a Retreat" (primary) + "Contact
      Us" (ghost) → `#retreats` / `#connect`.
  11. Footer (`footer.bg-stone-900.text-stone-300`): "Join Us in
      Prayer" strip (Lauds · 6:30 AM, Midday Prayer · 12:00 PM, Vespers
      · 5:30 PM, Compline · 8:30 PM); brand block (mark + "Hush" +
      tagline, blurb, welcome@hushretreat.org, (555) 234-5678, 1247
      Monastery Road, Cedar Valley, OR 97330); columns EXPERIENCE
      (Retreats, Spiritual Direction, Day Visits, Group Bookings →
      `#retreats`), EXPLORE (Sacred Spaces, Daily Office, Our Story,
      Resources → `#spaces`), CONNECT (Contact Us, Newsletter, Donate,
      Volunteer → `#connect`); "Daily Office" recap column; bottom bar
      with the scripture quote "Come to me…" + © year Hush Retreat; then
      the Component Dock credit line.
  - Extras: sticky header with scroll transition, mobile menu panel,
    class-based dark-mode toggle persisted to `hush-theme`, scroll-reveal
    animations (`Reveal`), skip link.
- **Design tokens (from the twin's `index.css`):**
  - Brand color: **#4d5b4a** (sage/forest green; scale primary-100
    #e3e7e2, primary-200 #c6cfc4, primary-300 #a2b09f, primary-400
    #7d8f79, primary-500 #63735f, primary-600 #4d5b4a, primary-700
    #3f4a3d, primary-800 #363f34, primary-900 #2d332c, primary-950
    #1d211c) — primary buttons, logo mark, dark bands, eyebrows.
  - Warm stone neutrals: stone-50 #faf9f7, stone-100 #f3f1ec, stone-200
    #e6e1d8, stone-300 #d6cfc3, stone-400 #b3a99a, stone-500 #94887a,
    stone-600 #7a6d60, stone-700 #6c5d51, stone-800 #5c4f45, stone-900
    #594d44 (footer / dark bands), stone-950 #3a322b.
  - Fonts: **"Cormorant Garamond"** (`--font-heading`, 300–700) + Inter
    (`--font-sans`, 300–700) via one Google Fonts stylesheet link.
  - Shapes: buttons **rounded-full** pills; primary = `bg-primary-600`
    white text + `shadow-soft` (0 10px 15px -3px rgb(77 91 74 / 0.2)),
    hover `bg-primary-700`; ghost-on-dark = `border-2 border-white/40`;
    cards rounded-2xl + `shadow-soft` / hover `shadow-soft-lg`.
  - Section rhythm: `py-20 lg:py-28`; alternating white / stone-100;
    dark bands `bg-primary-900`; footer `bg-stone-900`.
  - Headings serif, `font-light` in section titles; eyebrows uppercase
    `text-sm tracking-wider` (`text-primary-300` on dark,
    `text-primary-600 dark:text-primary-400` on light).
  - Dark mode: class-based `.dark` on `<html>` (light bands →
    stone-900/950, text inverts), toggle in navbar, persisted to
    `hush-theme`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/hush-<n>/<w>/<h>`); icons → lucide-react; fonts
  via Google Fonts; the twin's single-page section anchors and copy are
  ported 1:1 (including the two dangling anchors `#resources` and
  `#connect`, which the twin never defines — ported as-is, not "fixed").

Hush lives in `apps/hush` and uses shared components from
`@free-nextjs-templates/ui` (`cn`; the package also ships Button,
ButtonLink, Badge and Card for other templates).

### Next.js port deltas (vs the React/Vite twin)

- `document.title` effect (`'Hush — Retreat Template'`) → `metadata`
  export in `src/app/layout.tsx` (static export has no runtime title
  effect); meta description copied from the twin's `index.html`.
- The twin's unguarded `window.localStorage.getItem('hush-theme')`
  `useState` initializer → a `typeof window === 'undefined'` guard:
  static-export prerender runs in Node where `window` does not exist
  (browser behaviour identical).
- `src/App.tsx` + `src/main.tsx` → `src/app/page.tsx` +
  `src/app/layout.tsx` (skip link + `id="main"` moved onto `<main>`,
  Google Fonts `<link>`s in the layout head).
- `src/index.css` → `src/app/globals.css`, plus `@source` lines pointing
  at the app root and `packages/ui/src` (Tailwind 4 only auto-scans
  within the app folder).
- ui package renamed `@free-react-templates/ui` →
  `@free-nextjs-templates/ui`.
- `'use client'` on exactly two components: `Navbar` (state + effects)
  and `Reveal` (ref callback + state). Every other section component
  (Hero, DailyOffice, About, Practices, Retreats, SacredSpaces,
  Directors, Testimonials, ClosingCta, Footer) stays a server component —
  they render `Reveal` (already a client boundary) but hold no hooks of
  their own; `Footer`'s `new Date().getFullYear()` is evaluated once at
  build time inside the static export.
- No router: all navigation is plain `#section` anchors — neither
  `react-router` nor `next/link`/`next/navigation` is needed.
- Test-only: `Reveal`'s delay is asserted on the inline
  `style.transitionDelay` (jsdom's computed style normalizes ms → s), and
  the page/layout tests assert the `metadata` title instead of
  `document.title`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Hush", anchor links to the page's sections, a "Book a Retreat" CTA, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Hush page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Hush" and links to
  Retreats, Spiritual Direction, Sacred Spaces, Resources, and Connect
- **AND** the navbar SHALL show a "Book a Retreat" button and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the preference SHALL be persisted to `hush-theme` in
  `localStorage`

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the mobile navigation menu SHALL expand and the button SHALL
  reflect the expanded state via `aria-expanded`
- **AND** following a link or the CTA inside the menu SHALL close it

#### Scenario: Solid header on scroll

- **GIVEN** the page is rendered at the top of the document
- **WHEN** the user scrolls past 24px
- **THEN** the header SHALL switch to the solid translucent style
  (`bg-white/95` + shadow)
- **AND** the scroll listener SHALL be removed on unmount

### Requirement: Hero section

The system SHALL render a full-bleed hero with a scripture quote, a
headline, subtext, two CTAs, and a scroll indicator.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Find Rest for Your Soul"
- **AND** it SHALL show a quote from Psalm 46:10 above the heading
- **AND** it SHALL show buttons "Explore Retreats" and "Begin Spiritual
  Direction"
- **AND** it SHALL show an "Enter the Stillness" scroll indicator at the
  bottom of the hero linking to `#rhythm`

### Requirement: Daily Office section

The system SHALL render a dark band with four daily prayer office cards.

#### Scenario: Daily Office content

- **GIVEN** the page is rendered
- **WHEN** the Daily Office section is displayed
- **THEN** it SHALL contain a heading "A Rhythm of Prayer"
- **AND** it SHALL show cards for Lauds (6:30 AM), Midday Prayer
  (12:00 PM), Vespers (5:30 PM), and Compline (8:30 PM)

### Requirement: About section

The system SHALL render an about section with four stats and a narrative.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "A Place Set Apart"
- **AND** it SHALL show stats including 35+ Years of Ministry, 12,000+
  Retreat Guests, and 80 Acres of Silence
- **AND** it SHALL include a founding story paragraph and an image

### Requirement: Practices section

The system SHALL render a practices section with six contemplative practice
cards.

#### Scenario: Practices content

- **GIVEN** the page is rendered
- **WHEN** the practices section is displayed
- **THEN** it SHALL contain a heading "Ancient Paths to the Present"
- **AND** it SHALL show cards for Centering Prayer, Lectio Divina,
  Walking Meditation, and Labyrinth Walk
- **AND** each card SHALL show an icon, a title, and a description

### Requirement: Retreats section

The system SHALL render a retreats section with three retreat cards, one
featured.

#### Scenario: Retreats content

- **GIVEN** the page is rendered
- **WHEN** the retreats section is displayed
- **THEN** it SHALL contain a heading "Step Away. Go Deeper."
- **AND** it SHALL show a featured Spring Silence Retreat card (with a
  "Featured" badge, dates, duration, leader, and price $795)
- **AND** it SHALL show cards for Introduction to Contemplative Prayer and
  Day of Rest
- **AND** each card SHALL show dates, a description, and a price

### Requirement: Sacred Spaces section

The system SHALL render a sacred spaces section with four space cards.

#### Scenario: Sacred Spaces content

- **GIVEN** the page is rendered
- **WHEN** the sacred spaces section is displayed
- **THEN** it SHALL contain a heading "80 Acres of Sanctuary"
- **AND** it SHALL show cards for The Chapel, The Labyrinth, Prayer
  Garden, and Forest Trails

### Requirement: Spiritual Direction section

The system SHALL render a spiritual direction section with four director
cards.

#### Scenario: Directors content

- **GIVEN** the page is rendered
- **WHEN** the spiritual direction section is displayed
- **THEN** it SHALL contain a heading "Companions for the Journey"
- **AND** it SHALL show cards for Sr. Margaret Anne, Fr. David Brennan,
  Dr. Sarah Chen, and Brother Thomas
- **AND** each card SHALL show a portrait, name, role, specialties, and
  availability

### Requirement: Testimonials section

The system SHALL render a testimonials section with at least three quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Transformed by Stillness"
- **AND** it SHALL show at least three testimonials, each with a quote, a
  name, and a context line

### Requirement: Closing CTA

The system SHALL render a closing CTA band with a headline and two buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the closing CTA band is displayed
- **THEN** it SHALL contain a heading "Begin Your Journey Inward"
- **AND** it SHALL show "Book a Retreat" and "Contact Us" buttons

### Requirement: Footer

The system SHALL render a footer with prayer times, link columns, and a
bottom bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a "Join Us in Prayer" strip with the four office
  times
- **AND** it SHALL show columns EXPERIENCE, EXPLORE, and CONNECT
- **AND** it SHALL show contact details and a bottom bar with a scripture
  quote and copyright

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Hush app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the sections SHALL appear in the reference order (home, rhythm,
  about, practices, retreats, spaces, directors, testimonials, cta)
- **AND** the document title SHALL be "Hush — Retreat Template" via the
  `metadata` export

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
`apps/hush/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/hush/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-hush`
- [x] `scripts/verify-app.sh hush` passes: typecheck + lint + vitest
      with 100% coverage + static-export build
- [x] Section order matches the React twin 1:1 (header, hero, daily
      office, about, practices, retreats, spaces, directors,
      testimonials, cta, footer)
- [x] Design tokens in `@theme`: brand sage `#4d5b4a` (+ scale #e3e7e2,
      #c6cfc4, #a2b09f, #7d8f79, #63735f, #3f4a3d, #363f34, #2d332c,
      #1d211c), stone neutrals (#faf9f7, #f3f1ec, #e6e1d8, …, #594d44)
- [x] Fonts: Cormorant Garamond (headings) + Inter (body) via Google Fonts
- [x] Buttons: rounded-full pills, sage primary with white text + soft
      shadow, outlined secondary (2px border); dark bands bg-primary-900;
      footer bg-stone-900
- [x] Hero: full-bleed mountain image, quote above serif H1, two CTAs,
      "Enter the Stillness" scroll cue
- [x] Dark mode: class-based `.dark` (light bands → stone-900), toggle in
      navbar, persisted to localStorage under `hush-theme` with a
      `typeof window`-guarded initial read
- [x] Interactive behaviors: mobile menu (aria-expanded), scroll header,
      dark-mode toggle — no extra dependencies
- [x] Placeholder images seeded (`picsum.photos/seed/hush-<n>/<w>/<h>`);
      no copied assets
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] `TEMPLATES.md` updated by the implementer (`[~]` → `[x]`)
