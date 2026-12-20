# Template: Ignite (Youth Ministry Landing)

## Purpose

Ignite is a single-page youth-ministry landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Youthconnect" website template design
(source: https://colorlib.com/wp/template/youthconnect/, slug `youthconnect`;
categories: Astro, Business, Tailwind Css), built under a DIFFERENT name
(Ignite — a "flame" youth brand) per the monorepo naming mandate (never reuse
the ColorLib source name), with the monorepo stack: Next.js App Router +
static export (`output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript
strict. The source demo's in-page brand ("Elevate Youth") is kept as-is from
the React twin's recreation, which brands itself **Ignite Youth**.

This spec is the Next.js port of the finished React twin
(implementation at `/root/free-react-templates/apps/ignite`): same design,
same copy, same sections — the App-Router deltas are documented in the
"Next.js port deltas" section below.

## Design reference (replication findings)

- **Original:** ColorLib "Youthconnect" — youth ministry / church youth-group
  landing template. The TEMPLATES.md screenshot
  (`youthconnect-template-1770211452999.jpg`) matches the React twin's
  render: dark-navy hero, cyan + orange accents, gradient display headline,
  hero stats band — see the React twin's spec and source for the full token
  provenance (the live preview was probed there: HTTP 200, stylesheet
  carries all recorded hex tokens).
- **Visual design (from the React twin):** modern, high-contrast,
  community-focused youth-ministry aesthetic. Full-viewport dark hero: moody
  photo under a deep navy gradient overlay; badge line "Wednesdays at
  6:30 PM" with an orange dot; massive display H1 **"Rise Higher"** with a
  cyan → orange gradient text effect; two pill buttons (solid cyan + white
  outline); a semi-transparent stats band at the bottom of the hero.
  Alternating light (white / gray-50) and dark navy (`bg-navy-950` /
  `bg-navy-900`) sections with `py-20 lg:py-28` rhythm, rounded cards
  (`rounded-2xl`), cyan primary buttons, orange accent buttons/badges,
  category badges in orange/green/purple, dark navy footer. Full class-based
  dark mode (`.dark` toggle in the navbar).
- **Section order (1:1 from the React twin):**
  1. **Navbar** (fixed, transparent over the hero; `bg-white/80
backdrop-blur-lg` once scrolled > 8px): Flame tile + **"Ignite
     Youth"** wordmark; links **Events (`#events`), Groups (`#groups`),
     Watch (`#media`), About (`#about`), Parents (`#parents`)**; phone icon
     (`tel:`); dark-mode toggle (Moon when light, Sun when dark); orange
     **"I'm New"** pill → `#about`; mobile hamburger opening `#mobile-menu`
     (links + "I'm New", closing on Escape / link / CTA).
  2. **Hero** (`min-h-screen`, navy-950 + seeded photo + gradient overlay):
     pill badge "Wednesdays at 6:30 PM" (orange dot); H1 **"Rise Higher"**
     (cyan→orange `bg-clip-text` gradient); blurb ("You weren't made to do
     life alone…"); CTAs **"Join Us Wednesday"** (cyan pill → `#events`) +
     **"Watch Latest Message"** (outline → `#media`); stats `dl` (3):
     **300+ Students Weekly, 25 Small Groups, 12 Leaders**.
  3. **Events** (`#events`, gray-50 / dark navy-900): eyebrow "What's
     Happening" + heading **"Upcoming Events"** + "View All Events" link;
     2 featured cards (Elevate Night — "Every Wednesday · 6:30 PM - 8:30
     PM", Learn More; Summer Camp 2025 — "July 14-19, 2025 · All Week",
     Register Now) with photo, orange/emerald "Featured" badge and overlay;
     3 small cards (City Serve Day — Service; Spring Retreat — Retreat;
     Worship Night — Worship) with date, time, badge and a cyan "Register
     Now" button.
  4. **Small Groups** (`#groups`, white): eyebrow "Find Your Crew" +
     heading **"Small Groups"** + blurb ("Life change happens in circles,
     not rows…"); 3 filter chips (**Guys Groups / Girls Groups / Co-ed
     Groups**, `aria-pressed`, toggling the visible cards); 4 cards (The
     Forge — 3 spots; Bloom — 5 spots; Foundation — Open; Band of Brothers —
     2 spots) with seeded photo, spots chip, blurb, schedule; orange **"Find
     Your Group"** button → `#events`.
  5. **Content** (`#media`, navy-950): eyebrow "Watch & Listen" + heading
     **"Latest Content"** + "View All" link; featured-message article
     (seeded photo, "Featured Message" badge, **"Who You Really Are"**,
     play circle + "Pastor Tyler · 32:15"); 4 media cards — Video 28:42
     "Anxious for Nothing", Podcast 45:00 "Dating, Relationships & Red
     Flags", Devotional 5-Day "Morning Devotional", Video 35:20 "Made for
     More" — each with a type chip (icon + label) and a duration chip.
  6. **Leaders** (`#leaders`, white): eyebrow "Meet the Team" + heading
     **"Our Leaders"** + blurb; 4 profile cards (rounded photo, name, role,
     blurb, Instagram handle with an inline-SVG glyph): Tyler Reed /
     Jessica Reed / Marcus Johnson / Sofia Martinez; navy volunteer CTA
     card **"Want to Make a Difference?"** + orange **"Become a
     Volunteer"** → `#about`.
  7. **Testimonials** (gray-50 / navy-900): eyebrow "Real Stories" +
     heading **"What Students Say"**; 3 figure cards (Quote icon, 5-star
     row `aria-label="5 out of 5 stars"`, blockquote, name + grade: Emma
     T. 11th Grade, Jordan M. 10th Grade, Chris L. 12th Grade).
  8. **CTA** (navy-950 + cyan/orange gradient wash): heading **"Don't Miss
     Out"** + blurb ("…there's a place for you here. Come as you are.") +
     **"Plan Your Visit"** (cyan → `#events`) / **"Contact Us"** (outline
     → `#about`) buttons.
  9. **Footer** (`bg-navy-950`): Flame brand + "Ignite Youth" + blurb;
     service-times card (Wednesdays Elevate Night 6:30 PM / Sundays MS
     Hangout 9:00 AM / Sundays HS Connect 11:00 AM); link columns **Get
     Involved, Resources, Connect**; **Location** (`address`: 2500 Faith
     Avenue, Riverside, CA 92501 / youth@igniteyouth.church `mailto:` /
     (555) 789-0123 `tel:`); copyright "© <year> Ignite Youth. All rights
     reserved." + Component Dock credit line.
- **Design tokens (from the React twin's `@theme`):** cyan primary scale
  `#ecfeff`…`#083344` (500 `#06b6d4` buttons/gradient, 600 `#0891b2`
  hover, 700 `#0e7490`); navy dark backgrounds 950 `#080716`, 900
  `#0f0d24`, 800 `#1e1b4b`, 700 `#312e81` (dark borders); orange accent
  400 `#fb923c`, 500 `#f97316`, 600 `#ea580c`; **Bebas Neue** as
  `--font-display` + **Plus Jakarta Sans** as `--font-sans` via one Google
  Fonts link; `@custom-variant dark` (class-based `.dark` on `<html>`).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/ignite-<n>/<w>/<h>` — 16 unique seeds, `ignite-1`
  … `ignite-16`); icons → lucide-react (Flame, Menu, Moon, Sun, Phone, X,
  ArrowRight, CalendarDays, Clock, Users, Play, Mic, BookOpen, Quote,
  Star, MapPin, Mail) + one inline-SVG Instagram glyph; pill buttons
  (`rounded-full`), rounded cards, alternating light/dark sections.

Ignite lives in `apps/ignite` and uses shared components from
`packages/ui` (ButtonLink, Badge, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Ignite Youth", anchor links to the page's sections, an "I'm New" button, a
phone link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Ignite page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Ignite Youth" with a Flame
  icon tile
- **AND** the navbar SHALL show links labeled Events, Groups, Watch, About,
  and Parents (desktop and mobile navs)
- **AND** the navbar SHALL show an "I'm New" button and a phone (`tel:`)
  link

#### Scenario: Scrolled header state

- **GIVEN** the navbar is rendered at the top of the page
- **WHEN** the page is scrolled past 8px
- **THEN** the header SHALL switch from transparent to the
  `bg-white/80 backdrop-blur-lg` solid state (dark: `bg-navy-950/80`)

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the preference SHALL be persisted under the `theme` key with the
  values "dark"/"light"
- **AND** unmounting SHALL clean up the `.dark` class

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered on a narrow viewport
- **WHEN** the user presses the hamburger button
- **THEN** the `#mobile-menu` panel SHALL open (`aria-expanded` flips to
  `true`)
- **AND** pressing Escape, a section link, or the "I'm New" button SHALL
  close it again

### Requirement: Hero section

The system SHALL render a full-viewport hero with a photo backdrop, badge,
gradient display headline, blurb, two call-to-action buttons, and a stats
band.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the badge "Wednesdays at 6:30 PM" with an
  orange dot
- **AND** it SHALL contain a level-1 heading "Rise Higher" with the
  cyan→orange gradient text effect
- **AND** it SHALL show the blurb about not being made to do life alone

#### Scenario: Hero call-to-action buttons

- **GIVEN** the hero is displayed
- **WHEN** the user views the hero actions
- **THEN** it SHALL show a "Join Us Wednesday" button → `#events`
- **AND** it SHALL show a "Watch Latest Message" button → `#media`

#### Scenario: Hero stats band

- **GIVEN** the hero is displayed
- **WHEN** the user views the bottom of the hero
- **THEN** it SHALL show the stats "300+ Students Weekly", "25 Small
  Groups", and "12 Leaders"

### Requirement: Events section

The system SHALL render an upcoming events section with two featured event
cards and three smaller event cards.

#### Scenario: Events content

- **GIVEN** the page is rendered
- **WHEN** the events section is displayed
- **THEN** it SHALL contain a heading "Upcoming Events" and a "View All
  Events" link
- **AND** it SHALL show five event cards (Elevate Night, Summer Camp 2025,
  City Serve Day, Spring Retreat, Worship Night)

#### Scenario: Featured event details

- **GIVEN** the events section is displayed
- **WHEN** the featured cards are viewed
- **THEN** both SHALL carry a "Featured" badge over a seeded photo
- **AND** Elevate Night SHALL show its schedule "Every Wednesday · 6:30 PM
  - 8:30 PM" and a "Learn More" link

### Requirement: Small groups section

The system SHALL render a small groups section with filter chips and four
group cards.

#### Scenario: Groups content

- **GIVEN** the page is rendered
- **WHEN** the groups section is displayed
- **THEN** it SHALL contain a heading "Small Groups" and the "Life change
  happens in circles" blurb
- **AND** it SHALL show cards for The Forge, Bloom, Foundation, and Band of
  Brothers, each with a schedule and spots chip
- **AND** it SHALL show a "Find Your Group" button → `#events`

#### Scenario: Filter chips

- **GIVEN** the groups section is displayed
- **WHEN** the user presses a chip (Guys Groups / Girls Groups / Co-ed
  Groups, `aria-pressed`)
- **THEN** only the cards of that category SHALL remain visible
- **AND** pressing the active chip again SHALL restore all four cards

### Requirement: Content section

The system SHALL render a latest-content section with a featured message
and four media cards showing a media type and duration.

#### Scenario: Content display

- **GIVEN** the page is rendered
- **WHEN** the content section is displayed
- **THEN** it SHALL contain a heading "Latest Content" and a "View All"
  link
- **AND** it SHALL show the featured message "Who You Really Are" (Pastor
  Tyler · 32:15) on a seeded photo
- **AND** the four media cards SHALL show type + duration (Video 28:42,
  Podcast 45:00, Devotional 5-Day, Video 35:20)

### Requirement: Leaders section

The system SHALL render a leaders section with four profile cards and a
volunteer call-to-action.

#### Scenario: Leaders content

- **GIVEN** the page is rendered
- **WHEN** the leaders section is displayed
- **THEN** it SHALL contain a heading "Our Leaders"
- **AND** it SHALL show four leader cards (Tyler Reed, Jessica Reed,
  Marcus Johnson, Sofia Martinez) each with a photo, role, blurb, and
  Instagram handle

#### Scenario: Volunteer call-to-action

- **GIVEN** the leaders section is displayed
- **WHEN** the user views the end of the section
- **THEN** it SHALL show a "Want to Make a Difference?" card
- **AND** it SHALL show a "Become a Volunteer" button → `#about`

### Requirement: Testimonials section

The system SHALL render a testimonials section with three student quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Students Say"
- **AND** it SHALL show three quote cards (Emma T., Jordan M., Chris L.)
  each with a 5-star row, blockquote, name, and grade

### Requirement: Final call-to-action

The system SHALL render a closing call-to-action band with two buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain the heading "Don't Miss Out"
- **AND** it SHALL show a "Plan Your Visit" button → `#events` and a
  "Contact Us" button → `#about`

### Requirement: Footer

The system SHALL render a footer with service times, a ministry blurb, link
columns, and contact details.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the service times (Elevate Night 6:30 PM
  Wednesdays, MS Hangout 9:00 AM Sundays, HS Connect 11:00 AM Sundays)
- **AND** it SHALL show columns for Get Involved, Resources, and Connect
- **AND** it SHALL show the address, email, and phone number, plus the
  copyright line "© <year> Ignite Youth. All rights reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Ignite app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark, in the order Navbar → Hero → Events → Groups → Content →
  Leaders → Testimonials → CTA → Footer
- **AND** a "Skip to content" link SHALL be the first focusable element
  pointing at `#main`
- **AND** the document title SHALL be "Ignite — Youth Ministry Template"
  (via the `metadata` export)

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
`apps/ignite/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/ignite/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

Documented deltas of this App-Router port vs the React twin
(`/root/free-react-templates/apps/ignite`):

1. `document.title = 'Ignite — Youth Ministry Template'` effect → the
   `metadata` export in `src/app/layout.tsx` (static export has no runtime
   title effect); asserted in `layout.test.tsx`.
2. The twin's unguarded `window.localStorage` `useState` read (Navbar
   `DARK_KEY = 'theme'` — light is the DEFAULT, so the guard reads
   `typeof window !== 'undefined' && getItem(DARK_KEY) === 'dark'`) → a
   guarded read (static-export prerender runs in Node where `window` does
   not exist). The twin's `useEffect` already writes the stored value on
   mount, so first paint keeps the light default exactly; a pre-hydration
   bootstrap `<script>` in the layout `<head>` applies a stored `dark`
   preference before first paint (repo pattern — the twin's `index.html`
   has the same script).
3. `App.tsx` / `main.tsx` / `index.html` → `src/app/page.tsx` +
   `src/app/layout.tsx` (the twin HAS a skip link and `main#main` — both
   kept 1:1); the Google Fonts `<link>`s (Bebas Neue + Plus Jakarta Sans
   400–800, one css2 URL) move to the layout `<head>`.
4. `src/index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`) and the same `@theme`
   tokens (cyan primary scale, navy scale, orange accent scale,
   `--font-sans` = Plus Jakarta Sans, `--font-display` = Bebas Neue) +
   `@custom-variant dark`.
5. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (ButtonLink, Badge, cn — same API).
6. `'use client'` on exactly 2 components (Navbar, Groups — the only files
   with hooks/state); Hero, Events, Content, Leaders, Testimonials,
   CtaSection and Footer stay server components.
7. No `next/navigation` / `next/link` — all navigation is plain anchors
   (`#events`, `#media`, `#about`, `tel:`, `mailto:`, …), matching the
   twin.
8. `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
   via `metadata` instead of `document.title`); `src/test/setup.ts` =
   jest-dom + the twin's in-memory Storage polyfill (jsdom 30 has no
   localStorage).
9. Test-only: `page.test.tsx` clears `localStorage` + the root `.dark`
   class per render for determinism (the Navbar effect writes `theme` on
   mount).

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-ignite`
- [x] Tests ported 1:1 from the TDD'd React twin: one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [x] `bash scripts/verify-app.sh ignite` passes (typecheck + lint +
      100% coverage tests + static-export build)
- [x] Fidelity: section order 1:1 with the twin (navbar → hero → events →
      groups → content → leaders → testimonials → CTA → footer); brand
      tokens from this spec (cyan `#06b6d4` primary, navy `#080716`
      sections, orange `#f97316` accent, Bebas Neue display + Plus Jakarta
      Sans body, `rounded-full` CTAs, `py-20 lg:py-28` rhythm) in
      `@theme`
- [x] Light-first dark mode: `.dark` off by default, persisted via `theme`
      ("dark"/"light") with a pre-hydration bootstrap script and a guarded
      `window.localStorage` read; scrolled-header state works
- [x] Groups filter chips toggle the visible cards (`aria-pressed`);
      icons from lucide-react + one inline-SVG Instagram glyph; no new
      dependencies; 16 unique picsum seeds (`ignite-1` … `ignite-16`)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and
      the commit
