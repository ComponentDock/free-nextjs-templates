# Template: Keynote (Event Template)

## Purpose

Keynote is a single-page AI conference landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Ai Summit" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router with
static export + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Ai Summit" — AI conference template
  (source: https://colorlib.com/wp/template/ai-summit/).
- **Primary reference:** the React twin `/root/free-react-templates/apps/keynote`
  (already implemented this design faithfully); the live preview
  https://preview.colorlib.com/theme/ai-summit/ and the TEMPLATES.md screenshot
  (`aisummit-template-1770211095695.jpg`) are secondary.
- **Section order (1:1 with the React twin):**
  1. Navbar: site name "Keynote", links Speakers / Tracks / Schedule /
     Tickets / Venue, "Get Your Ticket" CTA, dark-mode toggle, hamburger →
     mobile menu.
  2. Hero (`#home`): date badge, H1 "The Future of AI is Here", blurb,
     "Get Your Ticket" + "View Schedule" CTAs, live countdown
     (Days/Hours/Mins/Secs), stats (5,000+ Attendees, 80+ Speakers,
     3 Days, 30+ Workshops).
  3. Speakers: "Learn from the Best" + eight speaker cards with seeded
     portraits, roles and talk chips.
  4. Tracks: "Three Distinct Paths" — Research, Industry, Hands-on Labs.
  5. Schedule: "Three Days of Innovation" — three day cards, 7 sessions each.
  6. Tickets: "Secure Your Spot" — Early Access (sold out), Builder
     (popular), Researcher, Enterprise tiers.
  7. Sponsors: "Backed by Leaders" — Diamond / Platinum / Gold / Silver
     partner chips + "Become a Sponsor" card.
  8. Venue: "The Armory" — description, address, "Get Directions" (external
     map link), six venue features, four nearby hotels.
  9. FAQ: "Got Questions?" — six-question accordion, first open.
  10. Footer: "Keynote" blurb, socials (GitHub / X / LinkedIn), Event /
      Resources / Connect columns, copyright + legal links, Component Dock
      credit.
- **Recreation decisions (carried from the twin):** speaker photos → seeded
  picsum placeholders (`picsum.photos/seed/keynote-<lastname>/200/200`);
  icons → lucide-react; sponsor/attendee names rendered as styled text chips
  (no assets copied); countdown implemented as a live ticking timer; fonts
  (Space Grotesk display + Outfit body) via Google Fonts `<link>` tags;
  light-default + class-based dark mode (`@custom-variant dark`).
- **Next.js deltas vs. the React twin:** the twin's `document.title`
  `useEffect` becomes the App Router `metadata` export; hash anchors stay
  plain `<a>`/`ButtonLink` (static export, single page); no react-router.

Keynote lives in `apps/keynote` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Design tokens

- Surface `#ffffff`; ink/dark surface `#030712e6` (from the reference's
  stylesheet, measured by the React twin's backfill).
- Palette: green primary scale `--color-primary-50 … 900`
  (`#f0fdf4`, `#dcfce7`, `#bbf7d0`, `#86efac`, `#4ade80`, `#22c55e`,
  `#16a34a`, `#15803d`, `#166534`, `#14532d`) — accents green-300/400/500;
  gray neutrals (`gray-50/100/200/300/400/500/600/700/800/900/950`).
- Type: `--font-sans: Outfit`, `--font-display: Space Grotesk` (Google
  Fonts via `<link>` in the root layout).
- Radii: pill buttons (`rounded-full`), `rounded-2xl` cards, `rounded-xl`
  hotel rows, `rounded-full` dots/avatars — matching the twin.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Keynote" linking to `#home`, anchor links to Speakers, Tracks, Schedule,
Tickets and Venue, a "Get Your Ticket" call-to-action linking to `#tickets`,
a dark-mode toggle, and a hamburger that opens a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Keynote page is rendered
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the site name "Keynote" linking to `#home`
- **AND** it SHALL show the links Speakers, Tracks, Schedule, Tickets and Venue
- **AND** it SHALL show a "Get Your Ticket" CTA link to `#tickets`
- **AND** it SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered in light mode (the default, matching the reference)
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be added to the document root element
- **AND** the toggle's accessible name SHALL switch between "Switch to dark mode" and "Switch to light mode"
- **AND** pressing it again SHALL remove the class
- **AND** unmounting the navbar SHALL remove the `.dark` class

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered
- **WHEN** the user activates the hamburger button
- **THEN** a "Mobile navigation" navigation landmark SHALL appear
- **AND** the hamburger's `aria-expanded` SHALL be `true` and its label "Close menu"
- **WHEN** the user activates the hamburger again, a section link, or the mobile CTA
- **THEN** the mobile menu SHALL close (`aria-expanded` back to `false`, label "Open menu")

### Requirement: Hero section

The system SHALL render a hero with a date badge, a level-1 headline, a
blurb, two CTA buttons, a countdown timer, and a statistics row.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "The Future of AI is Here"
- **AND** it SHALL show the badge "September 18–20, 2026 · San Francisco, CA"
- **AND** it SHALL show "Get Your Ticket" (→ `#tickets`) and "View Schedule" (→ `#schedule`) links
- **AND** it SHALL show the "Event starts in" label with countdown units
- **AND** it SHALL show statistics for attendees (5,000+), speakers (80+), days (3) and workshops (30+)

### Requirement: Countdown timer

The system SHALL render a live countdown to the fixed event date
(September 18, 2026, 9:00 AM PT) with Days, Hours, Mins and Secs units,
zero-padded to two digits.

#### Scenario: Computed values

- **GIVEN** the countdown is rendered with the system clock set to 2026-08-08T09:00:00-07:00
- **WHEN** the component renders
- **THEN** it SHALL show 41 days and 00 for hours, minutes and seconds
- **AND** it SHALL label the four units Days, Hours, Mins and Secs

#### Scenario: Ticking and cleanup

- **GIVEN** the countdown is mounted
- **WHEN** one second elapses
- **THEN** the values SHALL decrement (40 days, 23:59:59)
- **AND** unmounting the component SHALL clear the interval

### Requirement: Speakers section

The system SHALL render a speakers section with a heading and eight speaker
cards, each with a seeded portrait, name, role and talk chip.

#### Scenario: Speakers content

- **GIVEN** the page is rendered
- **WHEN** the speakers section (`#speakers`) is displayed
- **THEN** it SHALL contain a heading "Learn from the Best"
- **AND** it SHALL show eight speaker cards with names and roles
- **AND** it SHALL render one portrait image per speaker

### Requirement: Tracks section

The system SHALL render a tracks section with a heading and three track
cards.

#### Scenario: Tracks content

- **GIVEN** the page is rendered
- **WHEN** the tracks section (`#tracks`) is displayed
- **THEN** it SHALL contain a heading "Three Distinct Paths"
- **AND** it SHALL show the Research, Industry and Hands-on Labs tracks with their blurbs

### Requirement: Schedule section

The system SHALL render a schedule section with a heading and three day
cards of seven sessions each.

#### Scenario: Schedule content

- **GIVEN** the page is rendered
- **WHEN** the schedule section (`#schedule`) is displayed
- **THEN** it SHALL contain a heading "Three Days of Innovation"
- **AND** it SHALL show Day 1, Day 2 and Day 3 with their dates
- **AND** it SHALL show 21 session time labels in total

### Requirement: Tickets section

The system SHALL render a tickets section with a heading and four pricing
tiers, including a sold-out tier and a popular tier.

#### Scenario: Tickets content

- **GIVEN** the page is rendered
- **WHEN** the tickets section (`#tickets`) is displayed
- **THEN** it SHALL contain a heading "Secure Your Spot"
- **AND** it SHALL show the Early Access, Builder, Researcher and Enterprise tiers with prices and notes
- **AND** the Early Access tier SHALL show "Sold Out" and the Builder tier a "Popular" badge
- **AND** exactly three tiers SHALL offer a "Get Tickets" link (to `#faq`)

### Requirement: Sponsors section

The system SHALL render a sponsors section with a heading, four partner
tiers, and a sponsor CTA card.

#### Scenario: Sponsors content

- **GIVEN** the page is rendered
- **WHEN** the sponsors section (`#sponsors`) is displayed
- **THEN** it SHALL contain a heading "Backed by Leaders"
- **AND** it SHALL show the Diamond, Platinum, Gold and Silver tiers with twelve partner names
- **AND** it SHALL show a "Become a Sponsor" card with a "View Sponsorship Packages" link to `#tickets`

### Requirement: Venue section

The system SHALL render a venue section with a heading, description,
address, external directions link, feature list and nearby-hotel list.

#### Scenario: Venue content

- **GIVEN** the page is rendered
- **WHEN** the venue section (`#venue`) is displayed
- **THEN** it SHALL contain a heading "The Armory" and a "Nearby Hotels" card
- **AND** it SHALL show the address "1800 Mission Street, San Francisco, CA 94103"
- **AND** "Get Directions" SHALL link to the external map URL with `target="_blank"` and `rel="noopener noreferrer"`
- **AND** it SHALL show six venue features and four nearby hotels

### Requirement: FAQ section

The system SHALL render an FAQ section with a heading and a six-question
accordion whose first question starts open.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section (`#faq`) is displayed
- **THEN** it SHALL contain a heading "Got Questions?"
- **AND** it SHALL show six question buttons, the first with `aria-expanded="true"`

#### Scenario: Expand and collapse

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question
- **THEN** its `aria-expanded` SHALL become `true` and its `aria-controls` panel SHALL be visible
- **AND** activating it again SHALL collapse it
- **WHEN** another question is activated
- **THEN** the previously open question SHALL collapse (single-open accordion)

### Requirement: Footer

The system SHALL render a footer with a brand block, three link columns,
social links, a copyright line, legal links, and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the Event, Resources and Connect navigation columns (all links → `#home`)
- **AND** it SHALL show GitHub, X and LinkedIn social links (external, `target="_blank"`)
- **AND** it SHALL show "© 2026 Keynote Conference. All rights reserved." plus Privacy Policy / Terms of Service / Code of Conduct links

### Requirement: Document metadata

The system SHALL export App Router metadata with the page title and a
description, and SHALL load the reference's two Google Fonts.

#### Scenario: Metadata and fonts

- **GIVEN** the app is built
- **WHEN** the root layout renders
- **THEN** `metadata.title` SHALL be "Keynote — AI Conference Template"
- **AND** `metadata.description` SHALL name Keynote and mention Next.js
- **AND** the layout SHALL load `Outfit:wght@300;400;500;600;700` and `Space+Grotesk:wght@400;500;600;700` with `display=swap`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, the reference's section-id order, and no dangling in-page anchor.

#### Scenario: Full page render

- **GIVEN** the Keynote page is rendered
- **WHEN** the page loads
- **THEN** the Navbar SHALL occupy the banner landmark, all sections the main landmark, and the Footer the contentinfo landmark
- **AND** the section ids in main SHALL be `home, speakers, tracks, schedule, tickets, sponsors, venue, faq`

#### Scenario: Heading counts

- **GIVEN** the page is rendered
- **WHEN** the headings are counted
- **THEN** there SHALL be exactly 1 level-1 heading, 7 level-2 headings and 33 level-3 headings

#### Scenario: Anchor sweep

- **GIVEN** the page is rendered
- **WHEN** every `href^="#"` anchor is checked against the rendered ids
- **THEN** the dangling set SHALL be empty

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/keynote/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/keynote/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — site name "Keynote" → `#home`, five section links, "Get Your Ticket" → `#tickets`, dark-mode toggle with unmount cleanup, mobile menu with `aria-expanded`
- [x] Hero section — level-1 heading "The Future of AI is Here", badge, two CTAs, countdown label, four stats
- [x] Countdown timer — four units computed from the fixed event date, ticks every second, interval cleared on unmount
- [x] Speakers section — heading "Learn from the Best", eight cards with portraits
- [x] Tracks section — heading "Three Distinct Paths", three tracks
- [x] Schedule section — heading "Three Days of Innovation", three days, 21 session times
- [x] Tickets section — heading "Secure Your Spot", four tiers, Sold Out + Popular states, three "Get Tickets" links
- [x] Sponsors section — heading "Backed by Leaders", four tiers / twelve names, "Become a Sponsor" card
- [x] Venue section — heading "The Armory", address, external "Get Directions", six features, four hotels
- [x] FAQ section — heading "Got Questions?", six questions, first open, single-open expand/collapse with `aria-expanded`/`aria-controls`
- [x] Footer — Event / Resources / Connect columns, socials, copyright, legal links
- [x] Document metadata — title "Keynote — AI Conference Template", description, Outfit + Space Grotesk stylesheets
- [x] Page composition — landmarks, section ids `home, speakers, tracks, schedule, tickets, sponsors, venue, faq`, heading counts 1/7/33, empty anchor-dangling set
