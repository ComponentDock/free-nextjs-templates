# Template: Sentient (AI Platform / ML API Landing Template)

## Purpose

Sentient is a single-page AI platform landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "NeuralFlow" website template design
(source: https://colorlib.com/wp/template/neuralflow/), built under a
DIFFERENT name (Sentient — sentient AI) per the monorepo naming mandate,
with the monorepo stack: Next.js App Router (static export
`output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript (strict), 100%
test coverage. The React/Vite twin that this app ports section-for-section
lives at `/root/free-react-templates/apps/sentient`.

## Design reference (replication findings)

- **Original:** ColorLib "NeuralFlow" — AI platform / ML API landing
  website template (source: https://colorlib.com/wp/template/neuralflow/).
- **Screenshot:** the TEMPLATES.md preview
  (`neuralflow-template-1771943830583.jpg`) — dark AI-platform hero with
  violet glow orbs, violet (`#7c3aed`) primary with cyan (`#06b6d4`)
  gradient accents.
- **Live preview:** `https://preview.colorlib.com/theme/neuralflow/` — the
  React twin is the authoritative structure reference for this port (its
  spec records the live-DOM probe of the source design).
- **Visual design:** dark hero band with animated violet/cyan glow orbs,
  white / gray-50 light bands, dark developers band, violet→cyan gradient
  CTA card, dark footer with gradient top rule; Space Grotesk (display) +
  Inter (body) + JetBrains Mono (code) via Google Fonts; rounded-2xl
  cards, rounded-lg buttons/pills; violet → cyan gradient text on the
  typewriter headline accent; class-based dark mode (`.dark` on `<html>`).
- **Section order (1:1, from the React twin):**
  1. Navbar (fixed) — Sparkles tile + "Sentient" wordmark → `#home`,
     links Capabilities `#capabilities` / How It Works `#how-it-works` /
     Use Cases `#use-cases` / Pricing `#pricing` / Developers
     `#developers` / Contact `#contact`, Moon/Sun dark toggle persisting
     `sentient-dark` (`typeof window`-guarded restore + unmount cleanup),
     "Try Free" pill → `#pricing` (lg+), hamburger → `#mobile-menu`
     closing on link / CTA.
  2. Hero (`#home`, dark) — faint grid overlay + 3 pulsing glow orbs
     (`animate-glow-pulse`), pill badge "Powered by GPT-5 Architecture"
     with a ping dot, H1 "Build Intelligent Apps" + typewriter gradient
     span cycling ["in Half the Time", "at Any Scale", "with Full Control"]
     (2400 ms interval) + caret, subcopy, CTAs "Start Building Free" →
     `#pricing` / "View Documentation" → `#developers` / "Watch Demo" →
     `#how-it-works`, 4-stat row (1M+ API Calls/Day, 99.99% Uptime, 50ms
     Avg Latency, 10,000+ Developers), code window `api_example.py` with
     syntax-highlighted Python.
  3. Stats strip (dark) — IntersectionObserver count-up counters: Active
     Users 128K+, Uptime SLA 99.99%, API Calls Served 2.4M+, User Rating
     4.9 (1600 ms ease-out, `data-counter` spans).
  4. Capabilities (`#capabilities`) — H2 "AI That Actually Works", 6 cards
     (icon tile + title + blurb): Natural Language Processing, Computer
     Vision, Predictive Analytics, Voice AI, Code Generation, Custom
     Models.
  5. How It Works (`#how-it-works`) — H2 "From Data to Intelligence in
     Minutes", 3 numbered steps 01 Connect Your Data / 02 Train &
     Fine-tune / 03 Deploy & Scale.
  6. Use Cases (`#use-cases`) — H2 "AI for Every Industry", 4 cards
     (picsum image + title + blurb + 3 check bullets): Healthcare,
     Finance, E-commerce, Manufacturing.
  7. Pricing (`#pricing`) — H2 "Usage-based pricing that scales",
     Monthly/Yearly `role="switch"` toggle with "Save 20%" badge, 3 tiers:
     Free $0 "Start Free", Pro $49/$39 "Most Popular" badge "Start Pro
     Trial", Enterprise $299/$239 "Contact Sales"; yearly notes
     ($468/year, $2,868/year); CTA → `#contact`.
  8. Developers (`#developers`, dark) — H2 "Built by Developers, for
     Developers", code window `example.py` + 4 feature cards: SDKs in 8
     Languages, OpenAPI Spec, Webhooks & Streaming, 99.99% Uptime SLA.
  9. Testimonials (`#testimonials`) — H2 "Trusted by AI-first teams",
     `aria-live="polite"` carousel (`figure`/`blockquote`/`figcaption`,
     picsum avatar) with 6 quotes (Dr. Sarah Chen, James Rodriguez, Priya
     Patel, Daniel Kim, Elena Vasquez, James O'Brien), prev/next buttons
     wrapping at the ends, 6 slide dots (`aria-current` on the active
     one).
  10. FAQ (`#faq`) — H2 "Frequently Asked Questions", 5-question
      accordion: buttons with `aria-expanded`/`aria-controls`
      (`faq-panel-<i>`) toggling a `role="region"` answer, ChevronDown
      rotating 180° when open.
  11. CTA banner (`#cta`) — violet→cyan gradient card "The Future of AI is
      Here" + "Start Free" (→ `#pricing`, white pill) + "Talk to Sales"
      (→ `#contact`, outline).
  12. Footer (`#contact`) — gradient top rule, Sparkles brand → `#home`
      - blurb, social icons (X, GitHub, LinkedIn, Discord inline SVGs),
        columns Product / Resources / Company, "Stay Updated" newsletter
        form (email input + Subscribe; invalid → `role="alert"` "Please
        enter a valid email address."; valid → success panel "Thanks for
        subscribing! Watch your inbox."), copyright "© 2026 Sentient. All
        rights reserved." + Privacy Policy / Terms of Service / Style
        Guide, Component Dock credit line.
  - Extras: skip-to-content link → `#main`, scroll-reveal fade-in-up via
    the `Reveal` wrapper (IntersectionObserver, instant-visible fallback
    when the API is unavailable).
- **Design tokens (from the React twin's `index.css` `@theme`):**
  - Primary violet scale `#f5f3ff`…`#2e1065` (500 `#8b5cf6`, 600
    `#7c3aed`); accent cyan scale `#ecfeff`…`#083344` (500 `#06b6d4`,
    400 `#22d3ee`).
  - Fonts: `--font-sans` Inter, `--font-display` Space Grotesk,
    `--font-mono` JetBrains Mono (one Google Fonts `<link>`).
  - `--animate-glow-pulse` (6 s breathing keyframes), `.text-gradient`
    (violet→cyan clipped text), `.typewriter-caret` caret keyframes.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/sentient-<n>/<w>/<h>`); icons → lucide-react;
  fonts via Google Fonts; repo-standard Navbar + Footer chrome;
  typewriter + count-up + carousel + accordion + reveal via small client
  components/hooks, no extra dependencies.

Sentient lives in `apps/sentient` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Sentient",
anchor links to the page's sections, a "Try Free" CTA, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Sentient page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Sentient" and links to
  Capabilities, How It Works, Use Cases, Pricing, Developers, and Contact
- **AND** the navbar SHALL show a "Try Free" button and a dark-mode toggle
  button

#### Scenario: Dark mode toggle and persistence

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the preference SHALL persist to `localStorage` under
  `sentient-dark` (`'1'`/`'0'`) and be restored on mount behind a
  `typeof window` guard (static export prerenders in Node)
- **AND** unmounting SHALL remove the `.dark` class from the root

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered at a narrow viewport
- **WHEN** the user presses the hamburger toggle
- **THEN** the `#mobile-menu` panel SHALL open (`aria-expanded` true)
  with the same six links and a "Try Free" CTA
- **AND** following a link or the CTA SHALL close the menu again

### Requirement: Hero section

The system SHALL render a dark hero with a badge, a typewriter headline,
CTAs, a stats row, and a code window.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a pill badge with "Powered by GPT-5
  Architecture" and a level-1 heading "Build Intelligent Apps"
- **AND** it SHALL show buttons "Start Building Free", "View
  Documentation", and "Watch Demo"
- **AND** it SHALL show stats including 1M+ API Calls/Day and 99.99%
  Uptime
- **AND** it SHALL show a code window labelled "api_example.py" with
  code content

#### Scenario: Typewriter effect

- **GIVEN** the hero is displayed
- **WHEN** the page has loaded
- **THEN** the headline accent span SHALL cycle through the phrases "in
  Half the Time", "at Any Scale", and "with Full Control"

### Requirement: Stats counters

The system SHALL render a stats strip with animated count-up counters.

#### Scenario: Counter animation

- **GIVEN** the page is rendered
- **WHEN** the stats strip scrolls into view (IntersectionObserver fires)
- **THEN** counters for Active Users, Uptime SLA, API Calls Served, and
  User Rating SHALL count up to their target values (128K+, 99.99%,
  2.4M+, 4.9)

### Requirement: Capabilities section

The system SHALL render a capabilities section with six feature cards.

#### Scenario: Capabilities content

- **GIVEN** the page is rendered
- **WHEN** the capabilities section is displayed
- **THEN** it SHALL contain a heading "AI That Actually Works"
- **AND** it SHALL show cards for Natural Language Processing, Computer
  Vision, Predictive Analytics, Voice AI, Code Generation, and Custom
  Models
- **AND** each card SHALL show an icon tile, a title, and a blurb

### Requirement: How It Works section

The system SHALL render a three-step "How It Works" section.

#### Scenario: Steps content

- **GIVEN** the page is rendered
- **WHEN** the how-it-works section is displayed
- **THEN** it SHALL contain a heading "From Data to Intelligence in
  Minutes"
- **AND** it SHALL show steps 01 Connect Your Data, 02 Train &
  Fine-tune, and 03 Deploy & Scale

### Requirement: Use Cases section

The system SHALL render a use-cases section with four industry cards.

#### Scenario: Use cases content

- **GIVEN** the page is rendered
- **WHEN** the use-cases section is displayed
- **THEN** it SHALL contain a heading "AI for Every Industry"
- **AND** it SHALL show cards for Healthcare, Finance, E-commerce, and
  Manufacturing
- **AND** each card SHALL show a seeded placeholder image
  (`picsum.photos/seed/sentient-<n>/…`), a title, a blurb, and at least
  three bullet points

### Requirement: Pricing section

The system SHALL render a pricing section with a billing toggle and three
tiers.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Usage-based pricing that scales"
- **AND** it SHALL show a Monthly/Yearly billing toggle with a "Save 20%"
  hint
- **AND** it SHALL show Free, Pro (with a "Most Popular" badge), and
  Enterprise tiers, each with a price and a CTA

#### Scenario: Billing toggle

- **GIVEN** the pricing section is displayed
- **WHEN** the user switches the billing toggle to Yearly
- **THEN** the displayed prices SHALL update to the annual amounts
  ($0 / $39 / $239) with their yearly billing notes

### Requirement: Developers section

The system SHALL render a developers section with a code example and four
feature cards.

#### Scenario: Developers content

- **GIVEN** the page is rendered
- **WHEN** the developers section is displayed
- **THEN** it SHALL contain a heading "Built by Developers, for
  Developers"
- **AND** it SHALL show a code window labelled "example.py"
- **AND** it SHALL show cards for SDKs in 8 Languages, OpenAPI Spec,
  Webhooks & Streaming, and 99.99% Uptime SLA

### Requirement: Testimonials carousel

The system SHALL render a testimonials section as a carousel.

#### Scenario: Carousel content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Trusted by AI-first teams"
- **AND** it SHALL show at least one testimonial with a quote, name, and
  role
- **AND** it SHALL show previous/next controls and six slide indicators

#### Scenario: Carousel navigation

- **GIVEN** the testimonials carousel is displayed
- **WHEN** the user presses the next control
- **THEN** the carousel SHALL advance to the following testimonial, and
  the previous control SHALL wrap from the first to the last

### Requirement: FAQ accordion

The system SHALL render an FAQ section with an accordion.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show questions including "How does the free trial
  work?" and "Is my data secure?"

#### Scenario: Accordion toggle

- **GIVEN** the FAQ section is displayed
- **WHEN** the user clicks a question
- **THEN** its answer SHALL expand (`aria-expanded` true, `role="region"`
  panel `faq-panel-<i>`), and clicking again SHALL collapse it

### Requirement: Call to action

The system SHALL render a closing CTA banner.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA banner is displayed
- **THEN** it SHALL contain a heading "The Future of AI is Here"
- **AND** it SHALL show "Start Free" and "Talk to Sales" buttons

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form,
legal links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns Product, Resources, and Company
  plus the four social icon links (X, GitHub, LinkedIn, Discord)
- **AND** it SHALL show a "Stay Updated" newsletter form with an email
  input and a "Subscribe" button
- **AND** it SHALL show a copyright line with Privacy Policy, Terms of
  Service, and Style Guide links

#### Scenario: Newsletter validation

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an invalid email
- **THEN** the form SHALL show `role="alert"` "Please enter a valid email
  address." and keep the form visible
- **AND** when the user submits a valid email, the form SHALL be replaced
  by a success panel "Thanks for subscribing! Watch your inbox."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a skip link,
a main landmark, section ids, and document metadata; the build SHALL be a
valid static export.

#### Scenario: Full page render

- **GIVEN** the Sentient page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, a
  skip link to `#main`, all sections inside the main landmark (`id="main"`),
  and the Footer in the contentinfo landmark
- **AND** the sections inside main SHALL appear in the reference order
  with ids `home`, (stats strip, id-less), `capabilities`,
  `how-it-works`, `use-cases`, `pricing`, `developers`, `testimonials`,
  `faq`, `cta`, and the footer SHALL carry `id="contact"`

#### Scenario: Document metadata

- **GIVEN** the app is built
- **WHEN** the static export is generated
- **THEN** the page title SHALL be "Sentient — AI Platform Template"
  via the `metadata` export of `src/app/layout.tsx` (no runtime
  `document.title` effect)
- **AND** `npm run build` SHALL produce `apps/sentient/out/index.html`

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
`apps/sentient/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/sentient/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `scripts/verify-app.sh sentient` green (typecheck + lint + 100%
      coverage tests + static-export build)
- [x] Section order matches the React twin 1:1 (navbar → hero → stats
      strip → capabilities → how-it-works → use-cases → pricing →
      developers → testimonials → faq → cta → footer)
- [x] Design tokens in `@theme`: violet `#7c3aed` scale + cyan `#06b6d4`
      scale, glow-pulse animation, gradient/caret helpers; Space Grotesk +
      Inter + JetBrains Mono linked in the root layout
- [x] Interactive behaviors: typewriter headline, count-up stats,
      testimonial carousel, FAQ accordion, billing toggle, scroll-reveal
      fade-in-up — no extra dependencies
- [x] Placeholder images seeded (`picsum.photos/seed/sentient-<n>/<w>/<h>`);
      no copied assets
- [x] Dark-mode toggle (`sentient-dark`, `typeof window`-guarded restore + unmount cleanup) with `dark:` variants on light bands
- [x] Document title via `metadata` export; static export produces
      `out/index.html`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
