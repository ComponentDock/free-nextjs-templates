# Template: Airwave (Podcast)

## Purpose

Airwave is a single-page podcast landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "The Hustle Hour" website template design
(source: https://colorlib.com/wp/template/the-hustle-hour/, slug
`the-hustle-hour`; "Podcast" category), built under a DIFFERENT name
(Airwave — evoking radio/podcast broadcast waves) per the monorepo
naming mandate (never reuse the ColorLib source name), with the monorepo
stack: Next.js App Router + static export (`output: 'export'`) +
React 19 + Tailwind CSS 4 + TypeScript strict.

This spec is the Next.js port of the finished React twin
(`free-react-templates/openspec/specs/template-airwave/spec.md`,
implementation at `/root/free-react-templates/apps/airwave`): same
design, same copy, same sections — the App-Router deltas are documented
in the "Next.js port deltas" section below.

## Design reference (replication findings)

- **Original:** ColorLib "The Hustle Hour" — podcast / interview-show
  landing template (built with Astro + Tailwind CSS). The demo's
  internal brand is "The Hustle Hour"; the recreation brands itself
  **Airwave** instead, keeping the same section structure, content
  kinds, and design tokens. The TEMPLATES.md screenshot
  (`hustlehour-template-1771943880509.jpg`) matches the design: bold
  dark-first podcast landing.
- **Visual design (from the React twin, which was built from the
  preview DOM/CSS):** near-black (`#030712`) hero with a small red pill
  badge ("New Episode Every Tuesday"), huge white headline whose second
  line ("Inspire Action") is a red→purple gradient text
  (`bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text
text-transparent`), red pill CTA + dark outline CTA, platform pills
  (Spotify, Apple Podcasts, Google Podcasts, YouTube with inline-SVG
  brand marks) and a red-number stats row (500+ / 2M+ / Top 50 / 4.8).
  The featured-episode band below is a LIGHT strip for contrast, then
  the page alternates `gray-950` / `gray-900` dark bands with
  `rounded-2xl` bordered cards. Red is used strategically for CTAs,
  play buttons, and accents.
- **Section order (1:1, from the React twin):**
  1. Preloader (fixed inset-0, `bg-white dark:bg-gray-950`, hides on
     load; `role="status"` pulsing red Radio tile).
  2. Sticky navbar (`sticky top-0 z-40 border-b border-gray-800
bg-gray-950/80 backdrop-blur-lg`): Radio tile + "Airwave" →
     `#home`, 8 links (Episodes → `#episodes`, About → `#about`,
     Sponsors → `#sponsors`, Newsletter → `#newsletter`,
     Sponsorships → `#sponsors`, Blog → `#episodes`, Release Notes →
     `#newsletter`, Contact → `#contact`), Sun/Moon dark-mode toggle
     persisting `airwave-dark` (dark is the DEFAULT), red pill "Listen
     Now" → `#episodes`, hamburger → `#mobile-menu` closing on Escape
     / link / CTA.
  3. Hero (`#home`, `relative overflow-hidden bg-gray-950` with two
     decorative `blur-3xl` blobs): pill badge "New Episode Every
     Tuesday", H1 "Stories That Inspire Action" (gradient second
     line), founder-interviews blurb, "Listen Latest Episode" →
     `#episodes` + "Subscribe" → `#newsletter`, "Available on:" 4
     platform pill links, stats `dl` (500+ Episodes Published, 2M+
     Total Downloads, Top 50 Countries Reached, 4.8 Average Rating) in
     `text-primary-500`.
  4. Featured episode band (the one LIGHT band: `border-y
border-gray-200 bg-gray-50 py-16 lg:py-20
dark:border-gray-800 dark:bg-gray-900`): eyebrow "Latest
     Episode", meta "EP. 247 · Feb 18, 2026 · 58 min", title
     "Building a $100M Company with No Funding", guest line "with
     Sarah Chen, Founder of TechFlow", description, tags (Startup,
     Bootstrapping, Growth), round red play button (`aria-label="Play
episode"`).
  5. Recent Episodes (`#episodes`, `bg-gray-950 py-20 lg:py-28`):
     eyebrow "Episodes", H2 "Recent Episodes", subtext, 6 cards
     (`rounded-2xl border border-gray-800`, alternating
     `bg-gray-900/30` / `bg-gray-950`: EP.247 Sarah Chen (TechFlow) ·
     EP.246 James Park (FitSync) · EP.245 Maria Santos (CloudWeave) ·
     EP.244 David Kim (Nomad) · EP.243 Lisa Wang (DeepTech) · EP.242
     Tom Russo (RocketScale), each with EP number, date + duration,
     title, guest line, one-line blurb, round play button) + "View All
     Episodes" button; scroll-reveal via `Reveal`.
  6. Host (`#about`, `bg-gray-900 py-20 lg:py-28`): eyebrow "About
     the Host", H2 "Meet Your Host", picsum `airwave-host` portrait
     (4:5, Mic badge), name Alex Morgan, serial-entrepreneur bio,
     pull quote "Every founder has a story worth sharing."
  7. Sponsors (`#sponsors`, `bg-gray-950 py-20 lg:py-28`): eyebrow
     "Sponsors", H2 "Proudly Supported By", subtext, 4 cards
     (LinearB / Notion / Vercel / Lemon.io, each icon + tagline +
     "Learn More") + "Want to sponsor the show?" with "Get in touch" →
     `#contact`.
  8. Testimonials (`bg-gray-900 py-20 lg:py-28`): eyebrow "Reviews",
     H2 "What Listeners Say", 6 quotes (Rachel Kim, Marcus Thompson,
     Priya Patel, Ryan Mitchell, Dr. Sarah Lin, Jordan Blake — all
     branded Airwave) shown one at a time with 6 dot indicators
     (`aria-current` on the active dot).
  9. Newsletter (`#newsletter`, `py-20 lg:py-28`): big rounded
     gradient card (`rounded-3xl bg-gradient-to-r from-primary-600
to-accent-600` with two decorative `bg-white/10 blur-2xl`
     circles): eyebrow "Newsletter", H2 "Never Miss an Episode",
     blurb, email input + Subscribe button, regex validation →
     `role="alert"` / success → `role="status"` ("You're on the
     list!…"), "Join 50,000+ subscribers. Unsubscribe anytime."
  10. FAQ (`#faq`, `bg-white py-20 dark:bg-gray-950 lg:py-28`): eyebrow
      "FAQ", H2 "Frequently Asked Questions", 5 single-open
      accordions (guest booking, release frequency, where to listen,
      sponsorship, topic suggestions), first open by default,
      `aria-expanded` + `aria-controls="faq-panel-<i>"`.
  11. Contact (`#contact`, `bg-gray-950 py-20 lg:py-28`): eyebrow "Get
      in Touch", H2 "Let's Connect", subtext, form (Name, Email,
      Subject, Message + "Send Message") with per-field required +
      email-format validation → `role="alert"` errors → `role="status"`
      success, then "Or email us directly at hello@airwave.fm".
  12. Footer (`border-t border-gray-800 bg-gray-950 pt-16
text-gray-300 lg:pt-24`: brand blurb "Real stories from
      founders, creators, and innovators building the future. New
      episodes every Tuesday." + "Apple Podcasts" pill; link columns
      Podcast (Guests, Clips) / Follow (RSS Feed) / More (Sponsor,
      Merch); bottom bar "© 2026 Airwave. All rights reserved." +
      Privacy Policy / Terms of Service / Style Guide; Component Dock
      credit line).
  - Extras: skip-to-content link → `#main`, cookie banner
    (`airwave-cookie-consent`, Decline / Accept All), scroll-reveal
    (`Reveal`), back-to-top (> 300 px), dark-mode toggle persisted to
    localStorage.
- **Design tokens (from the twin's `globals.css`):** brand **primary =
  red** (Tailwind red scale 50 `#fef2f2` … 950 `#450a0a`; 600
  `#dc2626` buttons/CTAs, 500 `#ef4444` hover + gradient start, 900
  `#7f1d1d` hero blobs); **accent = purple** (500 `#a855f7`
  gradient-text end, 600 `#9333ea` newsletter gradient end);
  neutrals gray-950 `#030712` … gray-50 `#f9fafb`; font **Outfit**
  (300–800, Google Fonts) via one `<link>`; pill buttons
  (`rounded-full`); `rounded-2xl`/`rounded-3xl` bordered cards;
  section rhythm `py-20 lg:py-28` (featured band `py-16 lg:py-20`);
  dark-first (`.dark` class on root, default dark).
- **Recreation decisions:** photos/avatars → seeded picsum
  placeholders (`picsum.photos/seed/airwave-<n>/<w>/<h>` — one seed,
  `airwave-host`); icons → lucide-react (Play, Mic, Radio, Star,
  ChevronDown, Mail, Send, ArrowUp, Menu, X, Sun, Moon, BarChart3,
  Blocks, Cloud, Handshake, Users); platform brand marks MUST be
  inline SVG (`BrandIcon`); fonts via Google Fonts `<link>`; no
  `next/link` (all plain anchors), no server-only APIs.

Airwave lives in `apps/airwave` and uses shared components from
`packages/ui` (`cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Airwave", anchor links to the page's sections, a "Listen Now" CTA, a
dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Airwave page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Airwave" and links to
  Episodes, About, Sponsors, Newsletter, Sponsorships, Blog, Release
  Notes, and Contact
- **AND** the navbar SHALL show a red pill "Listen Now" button and a
  dark-mode toggle button
- **AND** the navbar SHALL be sticky with a dark translucent blurred
  background

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode
- **AND** the choice SHALL persist across reloads (key `airwave-dark`,
  dark by default, stored `0` opts into light)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the mobile navigation menu SHALL expand and the button SHALL
  reflect the expanded state via `aria-expanded`
- **AND** pressing Escape, a menu link, or the CTA SHALL close it

### Requirement: Hero section

The system SHALL render a dark hero with a release badge, a
gradient-accented headline, a blurb, two CTA buttons, platform links,
and a stats row.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a pill badge "New Episode Every Tuesday"
- **AND** a level-1 heading "Stories That Inspire Action" whose second
  line uses the red-to-purple gradient text treatment
- **AND** the founder-interviews blurb text

#### Scenario: Hero CTAs

- **GIVEN** the hero is displayed
- **WHEN** the user inspects the hero actions
- **THEN** it SHALL show a red pill "Listen Latest Episode" button and
  an outline "Subscribe" button

#### Scenario: Platform links

- **GIVEN** the hero is displayed
- **WHEN** the user inspects the platform row
- **THEN** it SHALL show pill links for Spotify, Apple Podcasts,
  Google Podcasts, and YouTube with inline-SVG brand icons

#### Scenario: Stats row

- **GIVEN** the hero is displayed
- **WHEN** the stats row is visible
- **THEN** it SHALL show the metrics 500+ Episodes Published, 2M+
  Total Downloads, Top 50 Countries Reached, and 4.8 Average Rating
  with red values

### Requirement: Featured episode band

The system SHALL render a light contrast band featuring the latest
episode with metadata, tags, and a play button.

#### Scenario: Featured episode content

- **GIVEN** the page is rendered
- **WHEN** the featured band is displayed
- **THEN** it SHALL show the eyebrow "Latest Episode" and the meta
  line "EP. 247 · Feb 18, 2026 · 58 min"
- **AND** the title "Building a $100M Company with No Funding" with the
  guest line "with Sarah Chen, Founder of TechFlow"
- **AND** a description paragraph and the tags Startup, Bootstrapping,
  and Growth
- **AND** a round red play button with an accessible name

### Requirement: Recent Episodes section

The system SHALL render a recent-episodes section with six episode
cards and a "View All Episodes" button.

#### Scenario: Episode cards

- **GIVEN** the page is rendered
- **WHEN** the episodes section is displayed
- **THEN** it SHALL contain a heading "Recent Episodes"
- **AND** it SHALL show six cards, including EP.247 Sarah Chen
  (TechFlow), EP.246 James Park (FitSync), and EP.242 Tom Russo
  (RocketScale)
- **AND** each card SHALL show the EP number, date and duration,
  episode title, guest line, a one-line blurb, and a round play button

#### Scenario: View all

- **GIVEN** the episodes section is displayed
- **WHEN** the user inspects the section footer
- **THEN** a "View All Episodes" button SHALL be present

### Requirement: Host section

The system SHALL render an "About the Host" section with a bio and a
pull quote.

#### Scenario: Host content

- **GIVEN** the page is rendered
- **WHEN** the host section is displayed
- **THEN** it SHALL contain a heading "Meet Your Host"
- **AND** it SHALL show the host name Alex Morgan, a
  serial-entrepreneur bio, and the quote "Every founder has a story
  worth sharing."

### Requirement: Sponsors section

The system SHALL render a sponsors section with four sponsor cards and
a sponsorship CTA.

#### Scenario: Sponsor cards

- **GIVEN** the page is rendered
- **WHEN** the sponsors section is displayed
- **THEN** it SHALL contain a heading "Proudly Supported By"
- **AND** it SHALL show cards for LinearB, Notion, Vercel, and
  Lemon.io, each with a tagline and a "Learn More" link

#### Scenario: Sponsorship CTA

- **GIVEN** the sponsors section is displayed
- **WHEN** the user inspects the section footer
- **THEN** it SHALL show "Want to sponsor the show?" with a "Get in
  touch" link

### Requirement: Testimonials section

The system SHALL render a testimonials section with six listener
quotes.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Listeners Say"
- **AND** it SHALL show six quote cards, each with a quote, a name,
  and a tag (e.g. Rachel Kim — Founder, LaunchPad; Jordan Blake —
  Listener since Season 1)
- **AND** all quotes SHALL reference the Airwave brand consistently

#### Scenario: Carousel navigation

- **GIVEN** the testimonials carousel is displayed
- **WHEN** the user activates a dot indicator
- **THEN** the visible testimonial SHALL change to match the selected
  dot and the active dot SHALL carry `aria-current`

### Requirement: Newsletter section

The system SHALL render a red-to-purple gradient newsletter card with
an email form.

#### Scenario: Newsletter content

- **GIVEN** the page is rendered
- **WHEN** the newsletter section is displayed
- **THEN** it SHALL contain a heading "Never Miss an Episode" on a
  red-to-purple gradient card
- **AND** an email input and a Subscribe button
- **AND** the line "Join 50,000+ subscribers. Unsubscribe anytime."

#### Scenario: Newsletter submission

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits a valid email address
- **THEN** the form SHALL show a success confirmation
- **WHEN** the user submits an invalid address
- **THEN** the form SHALL show a `role="alert"` error instead

### Requirement: FAQ section

The system SHALL render an FAQ section with five accordion items.

#### Scenario: FAQ accordion

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show five questions covering guest booking, release
  frequency, listening platforms, sponsorship opportunities, and topic
  suggestions, the first one open by default
- **WHEN** the user activates a question button
- **THEN** its answer SHALL expand and the button SHALL reflect the
  expanded state via `aria-expanded`

### Requirement: Contact section

The system SHALL render a contact section with a message form and an
email address.

#### Scenario: Contact form

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Let's Connect"
- **AND** it SHALL show Name, Email, Subject, and Message fields with
  a "Send Message" button
- **AND** it SHALL show an email address for direct contact
  (hello@airwave.fm)

#### Scenario: Form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits with an invalid or missing email
- **THEN** the form SHALL show a per-field error and SHALL NOT submit
- **WHEN** the user submits all fields validly
- **THEN** the form SHALL show a `role="status"` success message

### Requirement: Footer

The system SHALL render a dark footer with brand info, link columns,
and a bottom bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name, a blurb about real founder
  stories, and the tagline "New episodes every Tuesday."
- **AND** it SHALL show link columns Podcast (Guests, Clips), Follow
  (RSS Feed), and More (Sponsor, Merch)
- **AND** the bottom bar SHALL show the copyright line plus Privacy
  Policy, Terms of Service, and Style Guide links

### Requirement: Accessibility and extras

The system SHALL include a skip-to-content link, a back-to-top button,
a preloader, and a cookie banner.

#### Scenario: Skip link

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** a "Skip to content" link SHALL be the first focusable
  element and SHALL target `#main`

#### Scenario: Back to top

- **GIVEN** the page is scrolled down
- **WHEN** the user presses the back-to-top button
- **THEN** the page SHALL scroll to the top and the button SHALL be
  hidden at the top and visible past 300 px

#### Scenario: Preloader

- **GIVEN** the page starts loading
- **WHEN** the page finishes loading
- **THEN** the preloader SHALL be hidden and the page content SHALL
  be visible

#### Scenario: Cookie banner

- **GIVEN** the page is rendered without a stored consent choice
- **WHEN** the user presses "Accept All" or "Decline"
- **THEN** the banner SHALL dismiss and the choice SHALL persist
  (key `airwave-cookie-consent`)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer. The credit is
chrome, not source content: it SHALL NOT change the footer's own
layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/airwave/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit text; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/airwave/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Next.js port deltas

Documented deltas of this App-Router port vs the React twin
(`/root/free-react-templates/apps/airwave`):

1. `document.title = 'Airwave — Podcast'` effect → the `metadata`
   export in `src/app/layout.tsx` (static export has no runtime title
   effect); asserted in `layout.test.tsx`.
2. The twin's unguarded `window.localStorage` `useState` reads
   (Navbar `airwave-dark` — dark is the DEFAULT, so the guard reads
   `typeof window === 'undefined' || getItem(...) !== '0'`, matching
   the repo's dark-first `apps/ticker` pattern; CookieConsent
   `airwave-cookie-consent` — `typeof window !== 'undefined' && …`)
   → guarded reads (static-export prerender runs in Node where
   `window` does not exist).
3. `App.tsx` / `main.tsx` / `index.html` → `src/app/page.tsx` +
   `src/app/layout.tsx` (the twin HAS a skip link and `main#main` —
   both kept 1:1); the title/description/font `<link>`s and the
   pre-hydration dark-mode `<script>` move into the layout `<head>`.
4. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (app root + `packages/ui/src`).
5. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui`.
6. The twin's `Preloader` (reads `document.readyState` during render
   plus a `load`-listener state) → `useSyncExternalStore` over the
   document `readyState` with `getServerSnapshot() === true` (the
   export ships no overlay; the test sets `readyState` to `complete`
   before dispatching `load` because the store re-reads on change).
7. The twin's `index.html` pre-hydration `<script>` → the same inline
   script via `dangerouslySetInnerHTML` in the layout `<head>` (repo
   pattern): dark is the default, so it adds `.dark` unless
   `airwave-dark` is `'0'`.
8. `'use client'` on exactly 9 components (Navbar, Preloader, Reveal,
   Testimonials, Newsletter, Faq, Contact, CookieConsent, BackToTop) —
   Hero, FeaturedEpisode, Episodes, Host, Sponsors, Footer and
   BrandIcon stay server components (the section components import the
   client `Reveal`, a legal server→client boundary).
9. No `next/navigation` / `next/link` — all navigation is plain
   anchors (`#episodes`, `#newsletter`, `#contact`, …), matching the
   twin.
10. `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title
    asserted via `metadata`); test-only — `Reveal`'s delay asserted on
    the inline `style.transitionDelay` (`'200ms'`, jsdom normalizes
    `200ms` → `0.2s`), the `MockIntersectionObserver` methods take no
    unused parameters (repo eslint rule), and `page.test.tsx` clears
    `localStorage` + the root `.dark` class per render for
    determinism; `src/test/setup.ts` = jest-dom + the twin's
    in-memory Storage polyfill.

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-airwave`
- [x] TDD: tests written before components, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [x] `bash scripts/verify-app.sh airwave` passes (typecheck + lint +
      100% coverage tests + static-export build)
- [x] Fidelity: section order 1:1 with the twin; brand tokens from
      this spec (`primary` red scale, `accent` purple scale, Outfit
      font, `rounded-full` pill buttons, red→purple gradients) in
      `@theme`
- [x] Dark-first: `.dark` default experience matches the twin
      (gray-950 / gray-900 bands, light bands for featured episode +
      FAQ), persisted via `airwave-dark`
- [x] Images are picsum placeholders (never copied assets); platform
      brand icons (Spotify, Apple, Google, YouTube) are inline SVG
- [x] Testimonial quotes branded Airwave consistently
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and
      the commit
- [x] Navigation bar — the navbar SHALL show the site name "Airwave"
      and links to Episodes, About, Sponsors, Newsletter,
      Sponsorships, Blog, Release Notes, and Contact
- [x] Hero section — it SHALL contain a pill badge "New Episode Every
      Tuesday" and a level-1 heading "Stories That Inspire Action"
- [x] Featured episode band — it SHALL show the eyebrow "Latest
      Episode" and the meta line "EP. 247 · Feb 18, 2026 · 58 min"
- [x] Recent Episodes section — it SHALL contain a heading "Recent
      Episodes" and six episode cards
- [x] Host section — it SHALL contain a heading "Meet Your Host"
- [x] Sponsors section — it SHALL contain a heading "Proudly
      Supported By" and four sponsor cards
- [x] Testimonials section — it SHALL contain a heading "What
      Listeners Say" and six quotes with dot navigation
- [x] Newsletter section — it SHALL contain a heading "Never Miss an
      Episode" on a gradient card
- [x] FAQ section — it SHALL contain a heading "Frequently Asked
      Questions" and five accordions
- [x] Contact section — it SHALL contain a heading "Let's Connect"
      with a validated form
- [x] Footer — it SHALL show the site name, link columns, and the
      copyright bar
- [x] Accessibility and extras — a "Skip to content" link SHALL be
      the first focusable element, plus preloader, cookie banner, and
      back-to-top
- [x] Component Dock attribution — the footer SHALL link
      https://www.componentdock.com/
- [x] No source-site references anywhere under `apps/airwave/`
