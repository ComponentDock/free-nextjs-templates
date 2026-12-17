# Template: Ticker (Trading Education Template)

## Purpose

Ticker is a single-page trading-education landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Financeflow" website template design (see TEMPLATES.md —
THREE copies: lines 147, 1835, 2999; mark ALL `[x]` when done), built under
a different name with the monorepo stack: Next.js App Router with static
export (`output: 'export'`), React 19, Tailwind CSS 4, TypeScript strict.

## Design reference (replication findings)

- **Original:** ColorLib "Financeflow" — finance / trading-education template
  (source: https://colorlib.com/wp/template/financeflow/). The design is an
  Astro + Tailwind page with a live-price ticker bar, market/course/mentor
  sections, pricing, FAQ and dark mode.
- **Primary reference (this port):** the finished React twin
  `/root/free-react-templates/apps/ticker`, ported section-for-section.
- **Secondary reference:** TEMPLATES.md screenshot
  (`financeflow-template-1770211224122.jpg`) — dark-by-default page, amber
  gradient CTAs, live ticker strip, Sora display headings. The twin matches
  it 1:1.
- **Section order (1:1, as implemented by the twin):**
  1. Header (`sticky top-0 z-50`) wrapping two bands: the ticker bar and
     the navigation.
  2. Ticker bar (`border-y`, light `bg-gray-100` / dark `bg-gray-900`): a
     `role="list"` marquee (`aria-label="Live market prices"`) with the six
     symbols BTC, ETH, SPY, EUR/USD, XAU/USD, TSLA rendered TWICE (12
     listitems) so the `ticker-animate` CSS keyframe (`translateX(-50%)`,
     32s linear infinite) loops seamlessly; symbol/price/change per item in
     `font-mono`, positive change `text-success-500 dark:text-success-400`
     with a `+`, negative change `text-danger-500`.
  3. Navbar (`aria-label="Main navigation"`): brand —
     `CandlestickChart` in an amber-gradient tile + "Ticker" → `#home`;
     desktop links Courses `#courses`, Mentors `#mentors`, Markets
     `#markets`, Pricing `#pricing`, About `#faq`; right side — "Sign in"
     → `#pricing`, "Start Trading" gradient (`from-primary-500
to-primary-600`) `ButtonLink` → `#pricing`, dark-mode toggle
     (`aria-label="Toggle dark mode"`, Sun when dark / Moon when light),
     hamburger (`aria-expanded` + `aria-controls="mobile-menu"`) revealing
     `#mobile-menu` with the same links (each closes the menu), "Sign in"
     and a full-width "Start Trading" CTA (both close the menu).
  4. Hero `#home` (`bg-gray-50 dark:bg-gray-950`): live badge (pulsing
     green dot + "1,247 traders online now"), H1 "Learn to Trade from"
     - amber-gradient span "Millionaire Mentors", sub-paragraph ("Learn to
       trade stocks, crypto, forex, and options… 50,000+ students…"),
       gradient "Start Trading" pill with `ArrowRight` → `#pricing` + outline
       "Meet Our Mentors" → `#mentors`; social-proof row — 4 round picsum
       avatars (`ticker-7..10/96/96`), 5 amber stars + "4.9/5" +
       "from 2,847 traders"; right column — glass "Live Portfolio" card
       (`Total Balance $124,723.45`, "+18.2% all time" badge, an inline SVG
       green area chart with gradient `ticker-chart-fill`, a
       "BTC Long +12.4% just now" chip and a 3-cell stats row: 156 Traders /
       73% Win Rate / 2.4 Profit Factor).
  5. StatsStrip (no id, `border-y bg-gray-100/50 dark:bg-gray-900/50`):
     3 centered figures — 156 "Combined profits from our trading
     community", 73% "Across all verified student trades", 2.4 "Learning
     and trading with us daily".
  6. Markets `#markets` (`bg-gray-50 dark:bg-gray-950`): H2 "Choose Your
     Market" + 8 cards (Cryptocurrency, Stock Trading, Forex, Options
     Trading, Prediction Markets, Technical Analysis, Risk Management,
     Algorithmic Trading) each with an amber icon chip, description and
     "Learn more" → `#courses` with an `ArrowRight`.
  7. Courses `#courses`: H2 "Master the Markets" + 5 cards (picsum
     `ticker-1..5/800/450`, level badge with `Play` icon, title, instructor
     · students, 5 amber stars + rating, price, "Enroll" → `#pricing`).
  8. Mentors `#mentors` (`bg-gray-100 dark:bg-gray-900`): H2 "Learn from
     Millionaire Traders" + 4 cards (Alex Krieger, Sarah Chen, Marcus
     Williams, Elena Kowalski) with round picsum `ticker-11..14/200/200`
     avatars, role, bio, green track-record chip, and 3 inline-SVG socials
     (Twitter / LinkedIn / GitHub) → `#mentors` with aria-labels
     "`<name>` … profile".
  9. Testimonials `#testimonials`: H2 "Traders Who Changed Their Lives" +
     3 `figure`s (David Okafor, Priya Sharma, Lucas Meyer) — `Quote` icon,
     5 amber stars, blockquote, round picsum `ticker-15..17/200/200`
     avatar + name/role.
  10. Pricing `#pricing` (`bg-gray-50 dark:bg-gray-950`): H2 "Invest in
      Your Trading Future" + 3 plan cards (Free $0/forever, Trader
      $79/per month with the "Most Popular" gradient badge +
      `border-primary-500 ring-1 ring-primary-500/20`, Elite $149/per
      month) each with feature `Check` lists (featured plan's checks
      `text-primary-600`, others `text-success-500`) and a full-width
      `ButtonLink` → `#pricing`, plus the dashed "Need a Custom Solution?"
      card with "Contact Sales" → `#faq`.
  11. Faq `#faq`: "FAQ" pill, H2 "Common" + amber-gradient span
      "Questions", 8 accordion rows — each question is an `h3` wrapping a
      button with `aria-expanded`; opening rotates the `ChevronDown` chip
      (`rotate-180`) and reveals the answer; a second click collapses it.
  12. CtaBanner `#cta` (`bg-gray-100 dark:bg-gray-900`): H2 "Ready to
      Start Your Trading Journey?" + sub-copy + large gradient "Start
      Trading" (`px-10 py-5`) with `ArrowRight` → `#pricing`.
  13. Footer (`border-t bg-gray-100 dark:bg-gray-900`): brand tile +
      "Ticker" → `#home`, blurb, 3 round inline-SVG socials → `#home`
      ("Ticker on Twitter/LinkedIn/GitHub"), 4 link columns (Markets,
      Popular Courses, Company, Legal — all → `#home`), copyright "© 2026
      Ticker. All rights reserved.", the trading-risk disclaimer
      paragraph, and the Component Dock credit line ("More templates at"
      - `https://www.componentdock.com/` "Component Dock").
- **Design tokens (from the twin's `index.css`, measured from the
  reference):** amber/orange primary scale — 300 `#ebb25f`, 400 `#dc932e`,
  500 `#cc7800` (brand + gradient start), 600 `#ab5900` (gradient end),
  700 `#8f4700` (gradient end), 800 `#713408`; success green — 400
  `#2ecb84`, 500 `#1c985a` (badge/win-rate), 600 `#1e7f4e`; danger red —
  500 `#de3b3d` (negative changes); neutrals `--color-paper: #f6f9fc`,
  `--color-ink: #08090a`, `--color-night: #030304` (tokens carried as in
  the twin). Fonts via ONE Google Fonts `<link>`: **Sora**
  (`--font-display`), **Inter** (`--font-sans`), **JetBrains Mono**
  (`--font-mono`, ticker prices/numbers). Class-based dark variant
  (`@custom-variant dark`), `html { scroll-behavior: smooth }`, and the
  `.ticker-animate` marquee keyframes in `globals.css`.
- **Recreation decisions:** brand wordmark "Ticker" with a lucide
  `CandlestickChart` icon; copy kept 1:1 from the twin (course/mentor/
  testimonial/FAQ content); photos → seeded picsum; brand social icons
  are inline SVGs (lucide-react dropped brand icons). The source demo's
  multi-page routes collapse to single-page anchors (as in the twin). No
  assets copied.

Ticker lives in `apps/ticker` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Next.js deltas from the React twin

- The twin sets `document.title` in an `App` effect → the `metadata`
  export in `src/app/layout.tsx` (`title: 'Ticker — Trading Education
Template'`).
- The twin applies the dark-by-default theme in `main.tsx` with a
  pre-render `localStorage` read (`ticker-theme === 'light'` → strip the
  class, otherwise add it) → an equivalent inline `<script>` in the root
  layout's `<head>` runs before hydration, so the default-dark first paint
  matches the twin without a flash. Static export embeds it as-is.
- The twin's `useState(() => window.localStorage.getItem('ticker-theme') !== 'light')`
  initializer is unguarded `window` access, which would throw during
  static-export prerender → guarded with `typeof window !== 'undefined'`
  (behaviour in the browser is identical: dark by default, persisted
  "light" restores on load).
- `src/test/setup.ts` carries jest-dom plus the twin's in-memory
  `Storage` polyfill (jsdom 30 removed `localStorage`; the persistence
  tests exercise it).

## Requirements

### Requirement: Live ticker bar

The system SHALL render a scrolling live-price ticker bar above the
navigation with six market symbols, prices and signed percentage changes,
duplicated once for a seamless CSS marquee loop.

#### Scenario: Ticker content

- **GIVEN** the Ticker page is rendered
- **WHEN** the ticker bar is displayed
- **THEN** it SHALL expose a `role="list"` labelled "Live market prices"
  containing exactly 12 `listitem`s (the six items rendered twice)
- **AND** the symbols BTC, ETH, SPY, EUR/USD, XAU/USD and TSLA SHALL each
  be present with their price and change
- **AND** the items SHALL animate with the `.ticker-animate` class
  (`translateX(-50%)` keyframe, 32s linear infinite)

#### Scenario: Change colouring

- **GIVEN** the ticker bar is rendered
- **WHEN** an item's change is read
- **THEN** positive changes SHALL render with a `+` prefix in
  `text-success-500 dark:text-success-400`
- **AND** negative changes SHALL render in `text-danger-500`
- **AND** symbols, prices and changes SHALL use `font-mono`

### Requirement: Navigation bar

The system SHALL render the sticky header's navigation with the brand
wordmark, five section links, a "Sign in" link, a gradient "Start Trading"
CTA, a dark-mode toggle and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Ticker page is rendered
- **WHEN** the page loads
- **THEN** the navigation (`aria-label="Main navigation"`) SHALL show the
  "Ticker" wordmark with the `CandlestickChart` gradient tile pointing at
  `#home`
- **AND** SHALL show links Courses, Mentors, Markets, Pricing and About
  pointing at `#courses`, `#mentors`, `#markets`, `#pricing` and `#faq`
- **AND** SHALL show a "Sign in" link and a "Start Trading" `ButtonLink`
  with `from-primary-500 to-primary-600`, both → `#pricing`

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** the drawer (`#mobile-menu`) SHALL show the same links plus
  "Sign in" and a full-width "Start Trading" CTA
- **AND** the toggle SHALL expose state via `aria-expanded` and
  `aria-controls="mobile-menu"`
- **AND** clicking a drawer link, the drawer "Sign in" or the drawer CTA
  SHALL close the drawer

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the toggle (`aria-label="Toggle dark mode"`)
- **THEN** the `.dark` class SHALL be toggled on `document.documentElement`
- **AND** the choice SHALL be persisted as `ticker-theme` in `localStorage`
  (`'dark'` / `'light'`)
- **AND** a previously persisted preference SHALL restore on load
- **AND** unmounting SHALL remove the `.dark` class

### Requirement: Hero section

The system SHALL render the hero with the live badge, the gradient
headline, sub-copy, two CTAs, the social-proof row and the Live Portfolio
card.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero (`#home`) is displayed
- **THEN** it SHALL show the live badge "1,247 traders online now" with a
  pulsing green dot
- **AND** the H1 SHALL read "Learn to Trade from Millionaire Mentors"
  with the second half in an amber gradient span (`bg-clip-text
text-transparent from-primary-500 to-primary-700`)
- **AND** SHALL show the sub-paragraph about stocks, crypto, forex and
  options and the gradient "Start Trading" → `#pricing` plus outline
  "Meet Our Mentors" → `#mentors`
- **AND** the social-proof row SHALL show 4 round picsum avatars
  (`ticker-7..10/96/96`), 5 amber stars, "4.9/5" and "from 2,847 traders"

#### Scenario: Live Portfolio card

- **GIVEN** the hero is displayed
- **WHEN** the portfolio card is visible
- **THEN** it SHALL show "Live Portfolio", "Total Balance $124,723.45"
  and the "+18.2% all time" badge
- **AND** SHALL render an inline SVG area chart with the
  `ticker-chart-fill` green gradient
- **AND** SHALL show the "BTC Long +12.4% just now" chip and the stats row
  156 Traders / 73% Win Rate / 2.4 Profit Factor

### Requirement: Stats strip

The system SHALL render a three-figure statistics strip between the hero
and the markets section.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the strip is displayed
- **THEN** it SHALL show 156, 73% and 2.4 with their captions ("Combined
  profits…", "Across all verified student trades", "Learning and trading
  with us daily")

### Requirement: Markets section

The system SHALL render the "Choose Your Market" section with eight market
cards, each with an icon chip, description and a "Learn more" link.

#### Scenario: Markets content

- **GIVEN** the page is rendered
- **WHEN** the `#markets` section is displayed
- **THEN** it SHALL show the H2 "Choose Your Market" and eight H3 cards:
  Cryptocurrency, Stock Trading, Forex, Options Trading, Prediction
  Markets, Technical Analysis, Risk Management, Algorithmic Trading
- **AND** there SHALL be exactly 8 "Learn more" links → `#courses`

### Requirement: Courses section

The system SHALL render the "Master the Markets" section with five course
cards carrying image, level, instructor, rating, price and an enroll link.

#### Scenario: Courses content

- **GIVEN** the page is rendered
- **WHEN** the `#courses` section is displayed
- **THEN** it SHALL show the five course H3 titles (Crypto Trading
  Masterclass, Day Trading Stocks, The Wheel Strategy, Algorithmic Trading
  with Python, Complete Price Action)
- **AND** each card SHALL have a seeded picsum thumbnail
  (`ticker-1..5/800/450`), a level badge with a `Play` icon, the
  instructor · students line, 5 amber stars with the rating and the price
- **AND** there SHALL be exactly 5 "Enroll" links → `#pricing`
  (prices: $67 ×2, $79 ×2, $99 ×1)

### Requirement: Mentors section

The system SHALL render the "Learn from Millionaire Traders" section with
four mentor cards, each with a round portrait, role, bio, track-record
chip and three social links.

#### Scenario: Mentors content

- **GIVEN** the page is rendered
- **WHEN** the `#mentors` section is displayed
- **THEN** it SHALL show the four mentors (Alex Krieger, Sarah Chen,
  Marcus Williams, Elena Kowalski) with picsum portraits
  (`ticker-11..14/200/200`)
- **AND** each card SHALL carry its role, bio and green record chip
- **AND** there SHALL be 12 social links (3 per mentor) with
  "`<name>` … profile" aria-labels → `#mentors`

### Requirement: Testimonials section

The system SHALL render the "Traders Who Changed Their Lives" section with
three testimonial figures.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the `#testimonials` section is displayed
- **THEN** it SHALL show David Okafor, Priya Sharma and Lucas Meyer with
  round picsum portraits (`ticker-15..17/200/200`)
- **AND** each figure SHALL have a `Quote` icon, 5 amber stars and a
  blockquote (3 blockquotes total)

### Requirement: Pricing section

The system SHALL render the "Invest in Your Trading Future" section with
three plans plus the custom-solution card.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the `#pricing` section is displayed
- **THEN** it SHALL show the H3 plans Free ($0 / forever), Trader ($79 /
  per month) and Elite ($149 / per month)
- **AND** the Trader plan SHALL be featured with the "Most Popular"
  gradient badge and the primary ring/border treatment
- **AND** each plan SHALL list its `Check` features and a full-width CTA →
  `#pricing`
- **AND** the "Need a Custom Solution?" card SHALL offer "Contact Sales"
  → `#faq`

### Requirement: FAQ section

The system SHALL render the FAQ section as an eight-row accordion.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the `#faq` section is displayed
- **THEN** it SHALL show the "FAQ" pill, the H2 "Common Questions" with
  the amber-gradient "Questions" span and 8 question buttons
- **AND** every question SHALL be an `h3` wrapping a button with
  `aria-expanded="false"` initially

#### Scenario: Accordion behaviour

- **GIVEN** the FAQ is displayed
- **WHEN** a question button is clicked
- **THEN** `aria-expanded` SHALL become `true` and the answer SHALL
  appear
- **AND** the `ChevronDown` chip SHALL gain `rotate-180`
- **AND** a second click SHALL collapse the answer again

### Requirement: CTA banner

The system SHALL render the closing CTA banner with a headline, sub-copy
and the large gradient "Start Trading" button.

#### Scenario: CTA banner content

- **GIVEN** the page is rendered
- **WHEN** the `#cta` banner is displayed
- **THEN** it SHALL show the H2 "Ready to Start Your Trading Journey?"
  and the sub-copy "Join 50,000+ students…"
- **AND** the "Start Trading" link SHALL carry
  `from-primary-500 to-primary-600 px-10 py-5` → `#pricing`

### Requirement: Footer

The system SHALL render the footer with the brand block, four link
columns, copyright, trading-risk disclaimer and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Ticker" brand → `#home`, the blurb
  "Trading education from millionaire mentors…" and 3 socials ("Ticker on
  Twitter/LinkedIn/GitHub") → `#home`
- **AND** the four columns Markets, Popular Courses, Company and Legal
  SHALL link to `#home`
- **AND** it SHALL show "© 2026 Ticker. All rights reserved." and the
  "Trading involves significant risk of loss…" disclaimer

### Requirement: Dark mode

The system SHALL support a class-based dark mode that is dark by default,
toggles `.dark` on the document root, persists the choice and cleans up on
unmount.

#### Scenario: Dark mode behaviour

- **GIVEN** the page is rendered with no saved preference
- **WHEN** the page loads
- **THEN** the document root SHALL carry `.dark` (dark is the default,
  matching the reference) and `localStorage['ticker-theme']` SHALL be
  `'dark'`
- **WHEN** the toggle is pressed
- **THEN** `.dark` SHALL be removed, `localStorage['ticker-theme']` SHALL
  be `'light'`, and a reload SHALL restore the light theme
- **AND** unmounting the navigation SHALL remove the `.dark` class

### Requirement: Page composition

The system SHALL compose all bands in a single page with a banner, a main
landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Ticker page is rendered
- **WHEN** the page loads
- **THEN** the banner SHALL hold the ticker bar and the "Main navigation"
  navigation, main SHALL hold all sections, and the footer SHALL be the
  contentinfo landmark
- **AND** the section ids inside main SHALL be, in order: `home`, `null`
  (stats strip), `markets`, `courses`, `mentors`, `testimonials`,
  `pricing`, `faq`, `cta`
- **AND** every in-page anchor SHALL resolve to an element id (empty
  dangling set)
- **AND** the document title SHALL be "Ticker — Trading Education
  Template" via the `metadata` export

#### Scenario: Heading structure

- **GIVEN** the Ticker page is rendered
- **WHEN** the headings are collected
- **THEN** there SHALL be exactly 1 level-1 heading (the hero headline)
- **AND** there SHALL be exactly 7 level-2 headings (Choose Your Market,
  Master the Markets, Learn from Millionaire Traders, Traders Who Changed
  Their Lives, Invest in Your Trading Future, Common Questions, Ready to
  Start Your Trading Journey?)
- **AND** there SHALL be exactly 33 level-3 headings (8 markets + 5
  courses + 4 mentors + 4 pricing + 8 FAQ questions + 4 footer columns),
  pinned in `src/app/page.test.tsx`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/ticker/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/ticker/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx tsc --noEmit` passes for `apps/ticker`
- [x] `npx eslint .` passes
- [x] `bash scripts/verify-app.sh ticker` passes (typecheck + lint + 100%
      coverage tests + static-export build)
- [x] Ticker bar: 6 symbols × 2 = 12 listitems, mono type, green/red
      changes, `.ticker-animate` marquee
- [x] Navbar: brand tile → `#home`, 5 links, Sign in + gradient Start
      Trading CTA, dark-mode toggle (dark default, persist + unmount
      cleanup), mobile drawer closing on link / Sign in / CTA
- [x] Hero: live badge, gradient H1, sub-copy, 2 CTAs, 4 avatars + 4.9/5
      social proof; Live Portfolio card with SVG chart and stats row
- [x] Stats strip: 156 / 73% / 2.4 with captions
- [x] Markets: H2 + 8 cards + 8 "Learn more" → `#courses`
- [x] Courses: 5 cards, `ticker-1..5` thumbnails, prices $67/$79/$99, 5
      "Enroll" links
- [x] Mentors: 4 cards, `ticker-11..14` portraits, 12 social links
- [x] Testimonials: 3 figures, `ticker-15..17` portraits, 3 blockquotes
- [x] Pricing: 3 plans + featured Trader + custom-solution card
- [x] FAQ: 8 accordion rows with `aria-expanded` + rotate behaviour
- [x] CTA banner: headline + `px-10 py-5` gradient button
- [x] Footer: brand, blurb, 3 socials, 4 columns, copyright, disclaimer,
      Component Dock credit
- [x] Dark mode: default dark, `ticker-theme` persistence, unmount
      cleanup, pre-hydration inline script
- [x] Placeholder images via seeded picsum (16 unique seeds: `ticker-1..5`
      and `ticker-7..17`)
- [x] Amber primary scale + success/danger tokens in `@theme`; Sora +
      Inter + JetBrains Mono via one Google Fonts `<link>`
- [x] Footer credits Component Dock with a link to
      `https://www.componentdock.com/`
- [x] No source-site strings anywhere under `apps/ticker/`
