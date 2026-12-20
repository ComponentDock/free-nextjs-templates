# Template: Vaultly (AI Fintech)

## Purpose

Vaultly is a single-page AI financial advisor / fintech landing template in
the free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "Wealthwise" website template design
(source: https://colorlib.com/wp/template/wealthwise/, slug `wealthwise`;
categories: Astro, Business, Landing Page), built under a DIFFERENT name
(Vaultly — evokes a wealth "vault", fitting a fintech brand) per the
monorepo naming mandate (never reuse the ColorLib source name), with the
monorepo stack: Next.js App Router + static export (`output: 'export'`) +
React 19 + Tailwind CSS 4 + TypeScript strict. The source demo's in-page
product brand ("Finley", the fictional AI assistant) is kept as-is for
fidelity.

This spec is the Next.js port of the finished React twin
(`free-react-templates/openspec/specs/template-vaultly/spec.md`,
implementation at `/root/free-react-templates/apps/vaultly`): same design,
same copy, same sections — the App-Router deltas are documented in the
"Next.js port deltas" section below.

## Design reference (replication findings)

- **Original:** ColorLib "Wealthwise" — free AI financial advisor / fintech
  app landing template. The React twin was built from the TEMPLATES.md
  screenshot (`wealthwise-template-1770211049269.jpg`) cross-checked against
  the live preview `https://preview.colorlib.com/theme/wealthwise/` (HTTP
  200, 97,232 B at React prep time after the bot wall lifted; a Cloudflare
  Pages mirror `https://wealthwise-colorlib.pages.dev` was NXDOMAIN) — see
  the React spec for the full probe history and token provenance.
- **Visual design (from the React twin):** modern, clean fintech landing on
  a **purple + teal** palette with class-based dark mode. Fixed translucent
  navbar with backdrop blur; hero with a large bold headline, two CTAs, a
  stats row (Assets Advised, Happy Users, App Rating) and an **AI chat
  mockup** ("Finley — Online, Ready to help" with sample messages and a
  "Message Finley anything about your finances..." input); 6-card features
  grid; 4-step "How it works"; a mock **dashboard** panel (Total Net Worth
  `$127,450.32`, Portfolio Rebalanced, VTI Dividend, tabs Portfolio
  Allocation / Goals / Recent Activity); 3 testimonials; 3-plan pricing;
  6-item FAQ accordion; gradient CTA band; light footer.
- **Section order (1:1 from the React twin):**
  1. **Navbar** (`fixed top-0 z-50 w-full border-b bg-white/80
     backdrop-blur-lg`, container `h-16 lg:h-20`): logo wordmark
     **"Finley"** (bold, brand purple; Bot mark in a purple→teal gradient
     tile); links **Features, How It Works, Pricing, About**; right
     actions: "Log In" (ghost) + "Get Started Free" (purple button) +
     dark-mode toggle (Moon when light, Sun when dark) + mobile menu
     button (`aria-controls="mobile-menu"`, `aria-expanded`); mobile menu
     repeats the nav links plus Log In / Get Started Free.
  2. **Hero** (`#home`, `pt-32 pb-20 lg:pt-40 lg:pb-28`) with a decorative
     purple glow blob: pill badge "AI-Powered Financial Planning" with a
     pulsing teal dot; H1 **"Your Personal AI Financial Advisor"**
     (Plus Jakarta Sans bold, "AI Financial Advisor" in a purple→teal
     gradient span); blurb (AI + human expertise, SEC-registered fintech);
     CTA row: solid purple **"Start Free Trial"** (ArrowRight) + outline
     **"See How It Works"**; stats row (3): **Assets Advised `$2.5B+`,
     Happy Users `150K+`, App Rating `4.9/5`** (JetBrains Mono numbers);
     right: **AI chat mockup** card (`rounded-2xl border shadow-2xl`) —
     header "Finley" + "Online • Ready to help" with status dot, two
     message bubbles ("I want to save $50,000 for a house down payment…",
     "Based on your current income of $85,000…"), two suggestion chips
     ("How much should I save for retirement?", "Rebalance my portfolio"),
     input row placeholder "Message Finley anything about your finances..."
     + purple send button.
  3. **Features** (`#features`, `bg-gray-50 py-24`): eyebrow "Features" +
     heading **"Everything You Need to Build Wealth"** + sub; grid
     `sm:grid-cols-2 lg:grid-cols-3` of **6 cards** (icon tile + title +
     description): 24/7 AI Advisor, Smart Portfolio Management, Goal-Based
     Planning, Bank-Level Security, Tax Optimization, Proactive Alerts.
  4. **How it works** (`#how-it-works`, `bg-white py-24`): heading **"Get
     Started in Minutes"** + sub; **4 steps** in gradient icon tiles with
     "Step N" mono labels: Connect Your Accounts, Tell Finley Your Goals,
     Get Your Personalized Plan, Automate & Grow; CTA "Start Your Free
     Trial" → `#pricing`.
  5. **Dashboard preview** (`#dashboard`, `bg-gray-50 py-24`): heading
     **"Your Complete Financial Picture"** + sub; mock dashboard panel —
     "Finley Dashboard" header with LayoutDashboard icon, tabs (button
     `aria-pressed`, first active) Portfolio Allocation / Goals / Recent
     Activity, **Total Net Worth `$127,450.32`** with a `+24.5%` teal
     badge and "Across 7 connected accounts", a 12-bar mini chart (last
     3 bars purple→teal gradient), Recent Activity rows "Portfolio
     Rebalanced +$4,250.00" and "VTI Dividend +$128.40".
  6. **Testimonials** (`#testimonials`, `bg-white py-24`): heading
     **"Loved by 150,000+ Users"** + sub; **3 quote cards** (5 amber
     stars, quote, gradient initial avatar, name, role): Sarah Chen /
     Small Business Owner, Marcus Johnson / Software Engineer, Emily
     Rodriguez / First-Time Homebuyer.
  7. **Pricing** (`#pricing`, `bg-gray-50 py-24`): heading **"Simple,
     Transparent Pricing"** + sub; **3 plans**: Free (`$0` "Free
     forever"), Plus (`$12`/month, `popular` — purple border + ring +
     "Most Popular" badge), Premium (`$29`/month); each with description,
     feature list with teal Check icons and a ButtonLink CTA (outline,
     primary for Plus).
  8. **FAQ** (`#faq`, `bg-white py-24`): heading **"Frequently Asked
     Questions"** + sub; **6 accordion items** (button + chevron rotating
     180°, `aria-expanded` + `aria-controls`, grid-rows reveal): "How
     does the AI financial advisor work?", "Is my financial data secure?",
     "What's the difference between Finley and a robo-advisor?", "Can I
     talk to a human advisor?", "What happens to my existing
     investments?", "Can I cancel my free trial anytime?"; below: "Still
     have questions? Contact support" → `#contact`.
  9. **CTA band** (`#contact`, `bg-gradient-to-br from-primary-600
     to-primary-800 py-24 text-white` with teal + white blur blobs):
     heading **"Ready to Take Control of Your Finances?"** + sub; buttons:
     white "Start Free Trial" (ArrowRight) + outline "Talk to Sales";
     reassurance line: "30-day free trial • No credit card required •
     Cancel anytime".
  10. **Footer** (`border-t bg-gray-50 py-16`): brand column ("Finley"
      wordmark + blurb + "Finley Advisors LLC, an SEC-registered
      investment advisor…" note) + **4 link columns: Product, Company,
      Resources, Legal**; bottom bar "© 2026 Finley. All rights
      reserved."; Component Dock credit line below.
  - Extras: skip-to-content link → `#main`; dark mode persisted under
    `theme` ("dark"/"light") with a pre-hydration bootstrap; light is the
    DEFAULT (`.dark` off unless stored).
- **Design tokens (React twin `index.css`, ported 1:1):** `primary`
  purple scale `#f5f3fe`…`#0b0324` (500 `#7a5cf5`, 600 `#6d49f4` buttons/
  logo/links/gradient start, 700 `#5b3ee0` hover, 800 `#260c66`, 900
  `#11023a` deep navy-purple dark-mode backgrounds); `secondary` teal
  (100 `#ccf2ef`, 300 `#33b3a9`, 500 `#00978a`, 700 `#00756a`, 900
  `#00322d`); gray scale for neutrals; fonts `--font-sans: 'Inter'`
  (400–700), `--font-display: 'Plus Jakarta Sans'` (500–800),
  `--font-mono: 'JetBrains Mono'` (400–500) via one Google Fonts link;
  buttons `rounded-lg` + `shadow-lg shadow-primary-600/25`; cards
  `rounded-xl`/`rounded-2xl border shadow-2xl`; sections `py-24` with
  alternating gray-50/white backgrounds; class-based dark mode via
  `@custom-variant dark` (`.dark` on `<html>`).
- **Recreation decisions:** no photos at all (chat mockup and dashboard
  are pure CSS/JSX — no copied assets, no picsum needed); icons →
  lucide-react (Bot, MessageSquare unused, TrendingUp, Target,
  ShieldCheck, Receipt, Bell, Link2, LayoutDashboard, Star, ChevronDown,
  Sparkles, LineChart, Wallet, ArrowUpRight, Check, Moon, Sun, Menu, X,
  ArrowRight — VERIFY exports); dark mode = `dark:` variants + toggle
  flipping `.dark`, persisted via guarded `window.localStorage` (key
  `theme`); FAQ accordion = buttons with `aria-expanded` + chevron
  rotation; "Log In" / footer links anchor to inert `#` placeholders
  (single-page landing per repo convention); the chat input and dashboard
  tabs are static chrome (no backend).

Vaultly lives in `apps/vaultly` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Finley", anchor links to the page's sections, a "Get Started Free"
button, a "Log In" link, and a dark-mode toggle.

#### Scenario: Navbar content

- **GIVEN** the Vaultly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Finley" (gradient Bot
  mark linking to `#home`) and links to Features, How It Works, Pricing,
  and About
- **AND** the navbar SHALL show a "Log In" link, a purple "Get Started
  Free" button → `#pricing`, and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the choice SHALL persist across reloads (via `window.localStorage`
  key `theme`, values "dark"/"light")
- **AND** the toggle SHALL reflect the current mode (Moon when light, Sun
  when dark)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** a menu SHALL expand listing the nav links plus Log In and Get
  Started Free
- **AND** the button SHALL reflect the expanded state via `aria-expanded`
- **AND** pressing Escape, or activating a mobile nav link, the mobile
  Log In link, or the mobile CTA SHALL close the menu

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, two
call-to-action buttons, a stats row, and an AI chat mockup.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Your Personal AI Financial
  Advisor" with the "AI Financial Advisor" span in a purple→teal gradient
- **AND** it SHALL show a supporting blurb about AI + human financial
  expertise
- **AND** it SHALL show "Start Free Trial" (solid brand purple, ArrowRight
  icon) and "See How It Works" (outline) buttons

#### Scenario: Hero stats

- **GIVEN** the hero is displayed
- **WHEN** the user views the stats row
- **THEN** three stats SHALL show: Assets Advised (`$2.5B+`), Happy Users
  (`150K+`), and App Rating (`4.9/5`), each with a large mono number and a
  label

#### Scenario: Chat mockup

- **GIVEN** the hero is displayed
- **WHEN** the user reviews the hero
- **THEN** it SHALL show an AI chat mockup card with a "Finley" header and
  an "Online • Ready to help" status line
- **AND** the mockup SHALL show at least two sample message bubbles, two
  suggestion chips, and an input row placeholder "Message Finley anything
  about your finances..." with a send button

### Requirement: Features section

The system SHALL render a features section with six cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything You Need to Build Wealth"
- **AND** it SHALL show cards for 24/7 AI Advisor, Smart Portfolio
  Management, Goal-Based Planning, Bank-Level Security, Tax Optimization,
  and Proactive Alerts
- **AND** each card SHALL show an icon, a title, and a description

### Requirement: How it works section

The system SHALL render a how-it-works section with four steps.

#### Scenario: Steps content

- **GIVEN** the page is rendered
- **WHEN** the how-it-works section is displayed
- **THEN** it SHALL contain a heading "Get Started in Minutes"
- **AND** it SHALL show the four steps: Connect Your Accounts, Tell Finley
  Your Goals, Get Your Personalized Plan, and Automate & Grow
- **AND** a "Start Your Free Trial" button SHALL appear below the steps

### Requirement: Dashboard preview

The system SHALL render a dashboard preview with tabs and a net worth figure.

#### Scenario: Dashboard content

- **GIVEN** the page is rendered
- **WHEN** the dashboard section is displayed
- **THEN** it SHALL contain a heading "Your Complete Financial Picture"
- **AND** it SHALL show tabs for Portfolio Allocation, Goals, and Recent
  Activity (first tab active via `aria-pressed`)
- **AND** it SHALL show a Total Net Worth figure (`$127,450.32`) with a
  `+24.5%` badge and activity rows "Portfolio Rebalanced" and "VTI
  Dividend" with amounts

### Requirement: Testimonials section

The system SHALL render a testimonials section with at least three quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Loved by 150,000+ Users"
- **AND** it SHALL show at least three testimonial quotes (Sarah Chen,
  Marcus Johnson, Emily Rodriguez), each with a 5-star row, quote, initial
  avatar, name, and role

### Requirement: Pricing section

The system SHALL render a pricing section with three plans.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Simple, Transparent Pricing"
- **AND** it SHALL show plans for Free (`$0`), Plus (`$12`/month), and
  Premium (`$29`/month) with feature lists
- **AND** the Plus plan SHALL be visually highlighted (purple border +
  ring + "Most Popular" badge) as the popular choice

### Requirement: FAQ section

The system SHALL render an FAQ section with accordion items that expand on
activation.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show at least six question items ("How does the AI
  financial advisor work?", "Is my financial data secure?", "Can I talk to
  a human advisor?", …)
- **AND** a "Still have questions? Contact support" link SHALL appear below
  the items

#### Scenario: Expand answer

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question item
- **THEN** the item's answer SHALL be revealed
- **AND** the item SHALL reflect the expanded state via `aria-expanded`
  (and collapse again on a second activation)

### Requirement: Call to action

The system SHALL render a closing gradient CTA band with a headline and two
buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL use a purple gradient background with white text
- **AND** it SHALL contain a heading "Ready to Take Control of Your
  Finances?"
- **AND** it SHALL show "Start Free Trial" and "Talk to Sales" buttons
- **AND** a reassurance line SHALL read "30-day free trial • No credit card
  required • Cancel anytime"

### Requirement: Footer

The system SHALL render a footer with a brand column, link columns, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand column ("Finley" wordmark + blurb +
  SEC-registered note)
- **AND** it SHALL show link columns Product, Company, Resources, and Legal
- **AND** it SHALL show a copyright line "© 2026 Finley. All rights
  reserved." in the bottom bar

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Vaultly app is rendered
- **WHEN** the page loads
- **THEN** the document title SHALL be "Vaultly — AI Financial Advisor"
  (via the `metadata` export)
- **AND** sections SHALL render in the exact order: Navbar → Hero →
  Features → How It Works → Dashboard Preview → Testimonials → Pricing →
  FAQ → CTA → Footer
- **AND** a "Skip to content" link SHALL be the first focusable element
  pointing at `#main`, with the banner → main → contentinfo landmarks in
  that order

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer. The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/vaultly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/vaultly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

Documented deltas of this App-Router port vs the React twin
(`/root/free-react-templates/apps/vaultly`):

1. `document.title = 'Vaultly — AI Financial Advisor'` effect → the
   `metadata` export in `src/app/layout.tsx` (static export has no
   runtime title effect); asserted in `layout.test.tsx`.
2. The twin's unguarded `window.localStorage` `useState` read (Navbar
   `theme` — light is the DEFAULT, so the guard reads `typeof window !==
   'undefined' && getItem(DARK_KEY) === 'dark'`) → a guarded read
   (static-export prerender runs in Node where `window` does not exist).
   The twin's `useEffect` already writes the stored value on mount, so
   first paint keeps the light default exactly.
3. `App.tsx` / `main.tsx` / `index.html` → `src/app/page.tsx` +
   `src/app/layout.tsx` (the twin HAS a skip link and `main#main` — both
   kept 1:1); the Google Fonts `<link>`s (Plus Jakarta Sans 500–800 +
   Inter 400–700 + JetBrains Mono 400–500, one css2 URL) and the twin's
   pre-hydration dark-mode `<script>` (adds `.dark` only when `theme` is
   `'dark'`) move into the layout `<head>`; title/description live in
   `metadata`.
4. `src/index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (app root + `packages/ui/src`); the `@theme` scales (primary
   purple, secondary teal, the three font families) and
   `@custom-variant dark` port unchanged.
5. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui`.
6. `'use client'` on exactly 2 components (Navbar, Faq) — Hero, Features,
   HowItWorks, Dashboard, Testimonials, Pricing, CtaSection and Footer
   stay server components (no hooks/state; the dashboard tabs and chat
   input are static chrome).
7. No `next/navigation` / `next/link` — all navigation is plain anchors
   (`#pricing`, `#contact`, inert `#`, …), matching the twin.
8. `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
   via `metadata` instead of `document.title`); `src/test/setup.ts` =
   jest-dom + the twin's in-memory Storage polyfill (jsdom 30 has no
   localStorage).

## Verification checklist

- [ ] `npx openspec validate --specs` passes for `template-vaultly`
- [ ] TDD: tests written before components, one `describe` per component,
      scenario `it` blocks mirroring the spec scenarios
- [ ] `bash scripts/verify-app.sh vaultly` passes (typecheck + lint +
      100% coverage tests + static-export build)
- [ ] Fidelity: section order 1:1 with the twin (navbar → hero → features
      → how-it-works → dashboard → testimonials → pricing → FAQ → CTA →
      footer); brand tokens from this spec (purple `#6d49f4` primary with
      dark `#260c66`/`#11023a`, teal `#00978a` secondary, gray scale,
      Plus Jakarta Sans display + Inter body + JetBrains Mono, `rounded-lg`
      CTAs, `py-24` rhythm, alternating gray-50/white sections, purple
      gradient CTA band) in `@theme`
- [ ] Light-first dark mode: `.dark` off by default, persisted via
      `theme` ("dark"/"light") with a pre-hydration bootstrap script and a
      guarded `window.localStorage` read
- [ ] FAQ accordion expands/collapses with `aria-expanded`; chat mockup
      and dashboard are static CSS/JSX (no backend, no copied assets, no
      images at all); icons from lucide-react (VERIFY exports); no new
      dependencies
- [ ] `bash scripts/verify-app.sh vaultly` green; gates recorded in
      PIPELINE.md
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit
