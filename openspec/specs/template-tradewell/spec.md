# Template: Tradewell (Fintech / SaaS Landing)

## Purpose

Tradewell is a single-page investing/trading platform landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib free
"Investpro" website template design, built under a NEW name (Tradewell — the
ColorLib source name is never reused) with the monorepo stack: Next.js App
Router (static export `output: 'export'`) + React 19 + Tailwind CSS 4 +
TypeScript (strict), 100% test coverage. The React/Vite twin that this app
ports section-for-section lives at
`/root/free-react-templates/apps/tradewell`.

## Design reference (replication findings)

- **Original:** ColorLib "Investpro" — fintech / investing platform website
  template (source: https://colorlib.com/wp/template/investpro/). TEMPLATES.md
  lists THREE copies (Astro line 153, Finance line 1840, Tailwind Css line
  3005 — mark ALL `[x]` when done).
- **Screenshot:** https://colorlib.com/wp/wp-content/uploads/sites/2/investpro-template-1770211264537.jpg
- **Live preview:** `https://preview.colorlib.com/theme/investpro/` (the React
  twin was built from the preview host's tokens; per its spec the design tokens
  below were extracted from the real render of the demo stylesheet).
- **Visual design (from screenshot + demo DOM):** light SaaS/fintech aesthetic
  — near-white background with a faint grid overlay in the hero, vibrant blue
  primary, green for positive financial indicators, red for losses, mono
  numerals. Hero is a split layout: left = green pill badge ("$0 Commission
  Trading"), large bold headline ("Invest Smarter, **Trade Better**" — second
  phrase in blue), subheadline, primary "Start Investing" + outline "Watch
  Demo" buttons, avatar stack + 5 stars + "4.9/5 from 50K+ reviews". Right =
  phone mockup showing portfolio $47,382.54, a line chart, holdings (AAPL,
  BTC, NVDA, SPY) with green gains, plus floating notification bubbles ("Order
  Filled: Bought 5 TSLA", "Disbursed $42.39 AAPL"). Below the fold: a row of
  four white stat cards. Navbar has a live "Markets Open" status dot. Full dark
  mode (`dark:` variants everywhere, `.dark` class toggle).
- **Section order (1:1, verified from the demo DOM):**
  1. Ticker bar — scrolling market quotes (SPY, QQQ, BTC, ETH, AAPL, TSLA,
     NVDA, DIA with prices and green/red % changes, duplicated for a marquee
     loop).
  2. Navbar — logo (gradient rounded square with `CandlestickChart` + wordmark
     "Tradewell"), links Invest / Markets / Pricing / Learn / About, "Markets
     Open" status pill, "Log in" link, dark-mode toggle, "Get Started" primary
     button, hamburger → `#mobile-menu` drawer.
  3. Hero (`#home`) — "Invest Smarter, Trade Better" + "$0 Commission Trading"
     badge + subtext + "Start Investing" / "Watch Demo" + social proof (avatar
     stack, 5 stars, 4.9/5 from 50K+ reviews) + phone mockup with portfolio
     widget, chart, holdings and two floating notification cards.
  4. Stats strip — 4 stat cards: 12M+ Active Investors, $180B+ Assets Under
     Custody, 5M+ Trades Executed Daily, 50+ Countries Supported.
  5. Features (`#invest`) — "Everything You Need to Invest Confidently": 8
     cards (Commission-Free Trading, Fractional Shares, Instant Deposits,
     Professional Research, Award-Winning App, Bank-Level Security, Developer
     API, Tax Optimization).
  6. Markets (`#markets`) — "Trade Multiple Asset Classes": 6 cards (Stocks,
     ETFs, Crypto, Options, Bonds, Futures).
  7. Security — dark navy section (`bg-primary-950`) "Your Assets Are
     Protected & Secure": 6 cards (SIPC Protected, FDIC Insured Cash, 256-bit
     Encryption, Two-Factor Auth, SEC Registered, 24/7 Monitoring).
  8. Pricing (`#pricing`) — "Simple, Transparent Pricing": 3 tiers (Basic,
     Pro, Premium) with feature lists, Monthly/Yearly billing switch ("Save
     20%") and "Start Pro Trial" CTA.
  9. Testimonials — "Loved by 12 Million+ Investors": 6 quote `figure`s with
     metrics (Portfolio Growth +47%, Trades/Month 500+, Clients Referred 200+,
     Crypto Holdings $85K, Tax Savings $3,200, Win Rate 68%).
  10. FAQ (`#faq`) — "Frequently Asked Questions": 8 accordion questions
      (free?, money protection, portfolio transfer, fractional shares,
      retirement accounts, deposit speed, crypto, API).
  11. CTA — "Ready to Start Building Wealth?" + "Get Started Free" / "View
      Pricing" buttons + 3 trust bullets on a gradient panel.
  12. Footer — brand + blurb + phone/mail/address + 4 socials, Products /
      Company / Resources columns, copyright + legal links, Component Dock
      credit.

### Design tokens (from the demo stylesheet, ported into `@theme`)

- **Fonts** (Google Fonts `<link>` in the root layout):
  display/headings **"Plus Jakarta Sans"** (500–800), body **"Inter"**
  (400–700), numbers **"JetBrains Mono"** (400–600) — wired as
  `--font-display`, `--font-sans`, `--font-mono`.
- **Primary (brand blue, hue 250)** — `--color-primary-100…950`
  (`primary-500 #2f6af0`, `primary-600 #2452d0`, `primary-950 #0c1530` for the
  dark navy Security section).
- **Accent (green, gains/success, hue 155)** — `--color-accent-100…900`
  (`accent-500 #1cb87a`, `accent-600 #159564`).
- **Danger (red, losses, hue 25)** — `--color-danger-100…700`
  (`danger-500 #d93a2b`).
- **Buttons:** gradient `linear-gradient(135deg, primary-500, primary-600)`
  (Tailwind `bg-gradient-to-br from-primary-500 to-primary-600`), white text,
  `rounded-xl`, hover shifts to 400→500 with a `shadow-primary-500/40` glow;
  outline/ghost variant for secondary CTAs.
- **Animations** (in `@theme`): `--animate-ticker` (`ticker-scroll 40s linear
  infinite`, duplicate list + `translateX(-50%)` for a seamless loop),
  `--animate-pulse-live` (status dot), `--animate-float` /
  `--animate-float-delayed` (hero notification cards).

### Recreation decisions

- Icons → lucide-react; brand social icons → inline SVG (simple-icons paths),
  never lucide brand icons.
- No bitmap photos in this design — the hero visual is an inline SVG line
  chart plus markup-built phone mockup and gradient avatar circles (no copied
  assets; any placeholder image would be a seeded picsum URL).
- Fonts → Google Fonts `<link>` in the root layout (one stylesheet request for
  all three families).
- Copy is ported 1:1 from the React twin.
- Repo-standard chrome from `packages/ui` (Button, ButtonLink, cn).
- Static export: no server-only APIs, no dynamic routes; the document title
  comes from the `metadata` export in `src/app/layout.tsx` (the React twin set
  `document.title` in an effect — that effect is dropped), and the
  pre-rendered `localStorage` read in the Navbar is guarded with
  `typeof window` (the React twin read it at module/initializer time during
  `main.tsx` bootstrap; a pre-hydration script is not used).

## Requirements

### Requirement: Market ticker

The system SHALL render a scrolling ticker bar at the top of the page with
stock symbols, prices, and percentage changes.

#### Scenario: Ticker content

- **GIVEN** the Tradewell page is rendered
- **WHEN** the page loads
- **THEN** the ticker SHALL show at least four stock symbols with prices
- **AND** each quote SHALL show a percentage change styled green for gains and
  red for losses

#### Scenario: Ticker animation

- **GIVEN** the ticker is rendered
- **WHEN** the page is displayed
- **THEN** the ticker content SHALL be duplicated for a seamless marquee loop

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name, anchor
links, a status indicator, and a call-to-action.

#### Scenario: Navbar content

- **GIVEN** the Tradewell page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Tradewell" and links to
  Markets, Pricing, and About
- **AND** the navbar SHALL show a "Get Started" button and a dark-mode toggle
  button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode after a reload

### Requirement: Hero section

The system SHALL render a split hero with a headline, badge, call-to-action
buttons, social proof, and a phone mockup.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Invest Smarter, Trade Better"
- **AND** it SHALL show a "$0 Commission Trading" badge, a "Start Investing"
  button, and a "Watch Demo" button

#### Scenario: Hero social proof

- **GIVEN** the hero is displayed
- **WHEN** the user views the social proof row
- **THEN** it SHALL show a rating of "4.9/5" with review count

#### Scenario: Hero mockup

- **GIVEN** the hero is displayed
- **WHEN** the phone mockup is rendered
- **THEN** it SHALL show a portfolio value, a chart, and at least three
  holdings with percentage gains

### Requirement: Stats section

The system SHALL render a row of four stat cards beneath the hero.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats section is displayed
- **THEN** it SHALL show "12M+ Active Investors" and "$180B+ Assets Under
  Custody" cards
- **AND** it SHALL show "5M+ Trades Executed Daily" and "50+ Countries
  Supported" cards

### Requirement: Features section

The system SHALL render a features section with eight feature cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything You Need to Invest
  Confidently"
- **AND** it SHALL show cards for Commission-Free Trading, Fractional Shares,
  and Instant Deposits

### Requirement: Markets section

The system SHALL render a markets section with six asset-class cards.

#### Scenario: Markets content

- **GIVEN** the page is rendered
- **WHEN** the markets section is displayed
- **THEN** it SHALL contain a heading "Trade Multiple Asset Classes"
- **AND** it SHALL show cards for Stocks, ETFs, and Crypto

### Requirement: Security section

The system SHALL render a dark navy security section with six protection cards.

#### Scenario: Security content

- **GIVEN** the page is rendered
- **WHEN** the security section is displayed
- **THEN** it SHALL contain a heading "Your Assets Are Protected & Secure"
- **AND** it SHALL show cards for SIPC Protected, FDIC Insured Cash, and
  256-bit Encryption

### Requirement: Pricing section

The system SHALL render a pricing section with three tiers.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Simple, Transparent Pricing"
- **AND** it SHALL show Basic, Pro, and Premium tiers with feature lists

### Requirement: Testimonials section

The system SHALL render a testimonials section with at least three quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Loved by 12 Million+ Investors"
- **AND** it SHALL show at least three testimonial quotes with metrics

### Requirement: FAQ section

The system SHALL render an FAQ accordion with at least three questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show at least three question buttons that expand answers

### Requirement: Call to action

The system SHALL render a closing CTA with a headline and pricing button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Ready to Start Building Wealth?"
- **AND** it SHALL show a "Get Started Free" button

### Requirement: Footer

The system SHALL render a footer with link columns and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Products, Company, and Resources link columns
- **AND** it SHALL show a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Tradewell app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the ticker and Navbar inside the banner
  landmark, all sections in the main landmark, and the Footer in the
  contentinfo landmark
- **AND** the page metadata SHALL set the title "Tradewell — Investing
  Template" (Next.js `metadata` export in `src/app/layout.tsx`, the static
  export equivalent of a document title)

#### Scenario: Static export validity

- **GIVEN** `next build` runs with `output: 'export'`
- **WHEN** the build completes
- **THEN** it SHALL emit `apps/tradewell/out/index.html` with no server-only
  APIs and no dynamic routes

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
`apps/tradewell/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/tradewell/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing
  at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npx openspec validate --specs` passes for this spec
- [ ] `bash scripts/verify-app.sh tradewell` passes: typecheck + lint + vitest
      with 100% coverage + static-export build
- [ ] Section order matches the demo 1:1 (ticker, navbar, hero, stats,
      features, markets, security, pricing, testimonials, faq, cta, footer)
- [ ] Design tokens in `@theme`: primary blue (hue 250), accent green
      (hue 155), danger red (hue 25), Plus Jakarta Sans / Inter / JetBrains
      Mono fonts
- [ ] Buttons: `bg-gradient-to-br from-primary-500 to-primary-600`,
      rounded-xl, hover glow shadow
- [ ] Security section on dark navy (`primary-950`) background
- [ ] Ticker marquee duplicates the quote list (40s loop) with green/red
      changes
- [ ] Pricing Monthly/Yearly switch flips prices and shows "Save 20%"
- [ ] Dark mode toggles `.dark`, persists under `tradewell-theme`, restores a
      persisted `'dark'`, cleans up on unmount
- [ ] Navbar `localStorage` read is `typeof window` guarded (static-export
      prerender safety)
- [ ] `TEMPLATES.md` updated by the implementer (`[~]` → `[x]` on ALL THREE
      `Investpro` lines) — NOT by the prep stream
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
