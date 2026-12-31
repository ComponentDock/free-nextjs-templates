# Template: Serverly (Web Hosting Landing)

## Purpose

Serverly is a single-page web-hosting landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the
ColorLib free "Bhost" design (see TEMPLATES.md, Bootstrap line 351 +
Web Hosting line 3135), built under the React pipeline's assigned name
(**Serverly**) per the monorepo naming mandate (never reuse the
ColorLib source name), with the monorepo stack: Next.js App Router
(static export) + React 19 + Tailwind CSS 4 + TypeScript.

The original is a modern hosting page with a dark navy hero: a
transparent header over a parallax chart-photo background, a server
icon + "Choose the perfect hosting" headline, a white pill
domain-search bar (extension dropdown + gradient "search" button), and
an overlapping white domain-pricing strip (.com $3.99, .net $1.99,
.org $2.99, .io $3.99, .info $13.99). Below, on white: a "Why Choose
us?" section with three icon features (Server Protection, CloudFlare
Integration, 30 Day Money-back), a "The package 4 you" pricing row
with three wave-header plan cards (beginner Free, recommended $29.90,
professional $59.90, each with a 5-point feature list and an "order
plan" pill button), two split feature sections ("Choose the best
service" with a bullet list and "The best servers" with numbered
01./02./03. items), and a dark footer (#21263a) with a gradient "Need
Help? Call Us 24/7" phone bar, three link columns (Hosting Packages,
Our Services, Useful Links), a logo + contact-info column with payment
cards and social icons, and a copyright bar. Serverly recreates that
structure section-for-section with matching layout, colors,
typography, and content types (no ColorLib assets copied).

Brand palette: blue→purple gradient `#487fee → #b632fa` (phone pill,
domain-search button, wave headers, footer phone bar, button hover
sweep); dark navy `#020c22` / `#21263a` / `#181d2e` (scrolled
header, footer content, copyright bar); yellow `#ffc016` pricing-button
hover accent; secondary text `#92a4b8`; logo accent `#416ecc`;
Montserrat 300–900 for headings and body.

> NAMING NOTE: the ColorLib source name / slug is FORBIDDEN as the app
> name. **Serverly** is the React pipeline's assigned name for this
> row, reused 1:1 — no collision with `apps/`, `openspec/specs/` or
> TEMPLATES.md. Source slug + preview URL are recorded below.

## Design reference (replication findings)

- **Original:** ColorLib "Bhost" — free web hosting website template
  (source: https://colorlib.com/wp/template/bhost/). Categories in
  TEMPLATES.md: **Bootstrap (351)** and **Web Hosting (3135)** — TWO
  `- [ ] **Bhost**` duplicate rows, both pointing at
  https://colorlib.com/wp/template/bhost/ (claim flips line 351 `[~]`
  early; both flip `[x]` together at bookkeeping — same duplicate-row
  pattern as `canvas`/`settle`/`atelier`).
- **Live preview DOM analyzed** in the React prep:
  `https://preview.colorlib.com/theme/bhost/` (HTTP 200, 32.3KB) +
  stylesheets `styles/main_styles.css` (20.9KB, sha256
  4b4bf46bd73e) and `styles/responsive.css` (5.2KB, CRLF line
  endings); re-checked for this port: HTTP 200, 25,822 B. The
  TEMPLATES.md screenshot (`bhost-free-template.jpg`, 1200×946)
  confirms the visual design: dark navy hero with a faint chart/graph
  background image, circular server-stack icon, large white headline
  "Choose the perfect hosting", white pill domain-search bar with a
  purple gradient SEARCH button and ".com" dropdown, white
  domain-pricing strip directly beneath, then a white "Why Choose us?"
  section; header has the white "bHost" logo, centered nav, small
  utility links (Webmail, Chat, Login) and a purple pill phone button;
  overall aesthetic is modern dark-navy / blue-purple gradient / white
  with yellow hover accents.
- **Section order (1:1, as implemented by the React twin's
  `App.tsx`):**
  1. Header (fixed, transparent over the hero, dark `#020c22` +
     `#b334fa` bottom border once scrolled): logo "Serverly" (leading
     "S" in `#416ecc`), nav Home (active) / About us / Services /
     News / Contact, utility links Webmail / Chat / Login, gradient
     phone pill (`652-345 3222 11`), hamburger → full-screen dark menu
     with nav + phone.
  2. Hero (`#home`, min-height 892px, seeded dark photo background):
     63px ringed circle with a lucide `Server` icon, H1 "Choose the
     perfect hosting" (60px/600/white), white pill search form —
     text input (placeholder "Your domain name"), hidden extension
     input, `.com` dropdown (.com/.io/.net in a `#ece3fd` pill),
     gradient "search" submit button.
  3. Domain pricing strip (white rounded card, `margin-top: -80px`
     overlap, 140px): five items — `.com $3.99`, `.net $1.99`,
     `.org $2.99`, `.io $3.99`, `.info $13.99`; green `#03dd03`
     dot, per-TLD name colors (`#005cc3`, `#a736df`, `#fa9900`,
     `#df36b9`, `#242424`), grey `#808080` prices.
  4. Why Choose us (white, 42/100 padding): H2 + subtitle, three
     icon cards — Server Protection (`ShieldCheck`), CloudFlare
     Integration (`Cloud`), 30 Day Money-back (`RotateCcw`), each a
     158px ringed circle icon + title + description.
  5. Pricing ("The package 4 you"): three wave-header cards —
     beginner (Free / Always), recommended ($29.90 / Per Month),
     professional ($59.90 / Per Month); gradient wave SVG header
     (`#487fee → #b632fa`), 5 check-list features ("2 E-mail
     Addresses", "25 GB Space", "24h Live Support", "Documentation
     inside", "SEO Plan"), white "order plan" pill; hover: gradient
     card background + shadow, list text/checks white, button
     `#ffc016`; closing lorem paragraph.
  6. "Choose the best service" split (text left / picsum image
     right): paragraph, 3-item bullet list, gradient "order plan"
     button (`ButtonLink` → `#pricing`).
  7. "The best servers" split: three numbered items (01./02./03.)
     with paragraphs, image right, "order plan" button.
  8. Footer: gradient "Need Help? Call Us 24/7" phone bar → `#21263a`
     content (Serverly logo + address / phone / e-mail, 5 payment
     card chips, 4 inline-SVG social icons, three link columns
     "Hosting Packages" / "Our Services" / "Useful Links") →
     `#181d2e` copyright bar (© year Serverly …) → Component Dock
     credit band.
- **Recreation decisions (inherited from the React prep):** repo
  navbar with "Serverly" wordmark (accent "S") and the scroll state
  driven by a window scroll listener; hero = dark section with a
  picsum background image (static, no external parallax lib); domain
  search = controlled input + extension listbox; pricing wave header =
  inline SVG (no copied asset); icons via lucide-react; all images
  picsum-seeded (`picsum.photos/seed/serverly-…`); Google Fonts
  Montserrat via `<link>`; footer credit = Component Dock.
- Serverly lives in `apps/serverly` and uses shared components from
  `packages/ui` (`ButtonLink`, `cn`).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                   | Value                                                     | Evidence in the reference                                                                                                                                                                                              |
| ----------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Gradient start          | `#487fee`                                                 | `styles/main_styles.css` paints it on `.button::before`, `.phone`, `domain_search_button`, wave `grad_1`, `footer_phone` (main_styles.css 20,924 B, sha256 4b4bf46bd73e) · <https://preview.colorlib.com/theme/bhost/> |
| Gradient end            | `#b632fa`                                                 | same sheet, second gradient stop everywhere the gradient appears                                                                                                                                                       |
| Dark navy (header/menu) | `#020c22`                                                 | scrolled header + fullscreen menu background                                                                                                                                                                           |
| Dark navy (footer)      | `#21263a`                                                 | `footer_content` background                                                                                                                                                                                            |
| Dark navy (copyright)   | `#181d2e`                                                 | `copyright_bar` background                                                                                                                                                                                             |
| Yellow hover accent     | `#ffc016`                                                 | `.pricing_button:hover` background                                                                                                                                                                                     |
| Secondary text          | `#92a4b8`                                                 | pricing list + footer list + section subtitles                                                                                                                                                                         |
| Logo accent             | `#416ecc`                                                 | `.logo a span` color; scrolled header border `#b334fa`                                                                                                                                                                 |
| Domain green            | `#03dd03`                                                 | domain-strip dot/TLD span                                                                                                                                                                                              |
| Per-TLD names           | `#005cc3` / `#a736df` / `#fa9900` / `#df36b9` / `#242424` | domain-strip li colors, 24px/700                                                                                                                                                                                       |
| Font                    | Montserrat 300–900                                        | Google Fonts `css?family=Montserrat:300,400,500,600,700,800,900`                                                                                                                                                       |
| Buttons                 | 193×72, radius 36px, uppercase 14px/700                   | `.button`; `pricing_button` white pill → `#ffc016` on hover; `domain_search_button` 193×70 radius 35px solid gradient                                                                                                  |

## Requirements

### Requirement: Header / navigation

The system SHALL render a header over the hero with a logo, primary
navigation, utility links, a phone pill, and a hamburger menu.

#### Scenario: Header content

- **GIVEN** the Serverly page is rendered
- **WHEN** the header is displayed
- **THEN** it SHALL show the site name "Serverly" with the leading "S"
  styled in the accent blue (#416ecc)
- **AND** it SHALL show nav links Home (active), About us, Services,
  News, and Contact
- **AND** it SHALL show utility links Webmail, Chat, and Login
- **AND** it SHALL show a phone pill with a gradient (blue-to-purple)
  background and the number "652-345 3222 11"

#### Scenario: Mobile menu

- **GIVEN** the header is displayed
- **WHEN** the user activates the hamburger button
- **THEN** a full-screen dark menu SHALL open with the nav links and
  phone number
- **AND** activating the close control SHALL close the menu

#### Scenario: Scrolled state

- **GIVEN** the header is displayed
- **WHEN** the window scroll position becomes non-zero
- **THEN** the header SHALL switch from transparent to the dark navy
  background (#020c22) with the purple bottom border (#b334fa)
- **AND** returning to scroll position zero SHALL restore the
  transparent state

### Requirement: Hero with domain search

The system SHALL render a dark hero with an icon, a headline, and a
domain-search form.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show a server icon above the headline
- **AND** it SHALL show the headline "Choose the perfect hosting" in
  large white bold type
- **AND** it SHALL show a white pill search input with placeholder
  "Your domain name"

#### Scenario: Domain search interaction

- **GIVEN** the domain search form is displayed
- **WHEN** the user opens the extension dropdown and selects an
  extension (e.g. .io)
- **THEN** the dropdown SHALL show the selected extension
- **AND** the search form SHALL contain the selected extension for the
  query
- **AND** a "search" button with a blue-to-purple gradient SHALL
  submit the form

#### Scenario: Search submit

- **GIVEN** the domain search form is displayed
- **WHEN** the user types a domain name and submits the form
- **THEN** the form SHALL submit without reloading the page

### Requirement: Domain pricing strip

The system SHALL render an overlapping white strip listing domain
extensions with prices.

#### Scenario: Domain prices

- **GIVEN** the page is rendered
- **WHEN** the domain pricing section is displayed
- **THEN** it SHALL show five extensions with prices: .com $3.99, .net
  $1.99, .org $2.99, .io $3.99, and .info $13.99
- **AND** each item SHALL show its dot/extension in green and the
  price in grey, with distinct per-extension name colors

### Requirement: Why Choose Us

The system SHALL render a "Why Choose us?" section with three feature
cards.

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the Why Choose us section is displayed
- **THEN** it SHALL show the heading "Why Choose us?" with a subtitle
- **AND** it SHALL show three cards in a row: Server Protection,
  CloudFlare Integration, and 30 Day Money-back
- **AND** each card SHALL show an icon, a title, and a short
  description

### Requirement: Pricing plans

The system SHALL render a pricing row with three plan cards, each with
a wave header, a price, a feature list, and an order button.

#### Scenario: Plan cards

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "The package 4 you" with a
  subtitle
- **AND** it SHALL show three cards: "beginner" (Free / Always),
  "recommended" ($29.90 / Per Month), and "professional" ($59.90 /
  Per Month)
- **AND** each card SHALL show a gradient wave header with the plan
  title and price in white
- **AND** each card SHALL list five features: 2 E-mail Addresses, 25
  GB Space, 24h Live Support, Documentation inside, and SEO Plan, each
  with a check icon
- **AND** each card SHALL show an "order plan" button

#### Scenario: Plan card hover

- **GIVEN** a plan card is displayed
- **WHEN** the user hovers over the card
- **THEN** the card SHALL show the gradient background and a drop
  shadow
- **AND** the feature list text and check icons SHALL turn white
- **AND** the "order plan" button SHALL turn yellow (#ffc016)

### Requirement: Split feature sections

The system SHALL render two alternating split sections: "Choose the
best service" and "The best servers".

#### Scenario: Choose the best service

- **GIVEN** the page is rendered
- **WHEN** the first split section is displayed
- **THEN** it SHALL show the heading "Choose the best service" on the
  left with a paragraph and a three-item bullet list
- **AND** it SHALL show an image on the right
- **AND** it SHALL show an "order plan" button

#### Scenario: The best servers

- **GIVEN** the page is rendered
- **WHEN** the second split section is displayed
- **THEN** it SHALL show the heading "The best servers" on the left
  with three numbered items (01., 02., 03.) each with a paragraph
- **AND** it SHALL show an image on the right
- **AND** it SHALL show an "order plan" button

### Requirement: Footer

The system SHALL render a dark footer with a phone bar, link columns,
contact info, payment/social icons, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a gradient bar with "Need Help? Call Us
  24/7" and the phone number "652-345 3222 11"
- **AND** it SHALL show link columns "Hosting Packages" (Cloud
  Hosting, Web Hosting, Reseller Hosting, VPS Hosting, Dedicated
  Servers, Windows Hosting, Linux Servers), "Our Services" (Web
  Design, Logo Design, Domains Register, Search Advertising, Email
  Marketing), and "Useful Links" (About Us, Testimonials, Services,
  News, Contact)
- **AND** it SHALL show a footer logo, contact info (address, phone,
  e-mail), payment card placeholders, and social icons
- **AND** it SHALL show a copyright bar with the repo-standard footer
  credit

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and page metadata carrying the document title.

#### Scenario: Full page render

- **GIVEN** the Serverly page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose header, hero with domain search,
  domain pricing strip, Why Choose us, pricing plans, both split
  feature sections, and footer inside the main landmark in the
  original's order
- **AND** the `metadata` export SHALL carry the title "Serverly — Web
  Hosting" (static export has no runtime `document.title`)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer (AGENTS.md rule
5). The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/serverly/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments,
CSS, markup, metadata and filenames included. Provenance lives only
in this spec, `TEMPLATES.md` and the commit text; where the source
paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/serverly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

The React twin (`/root/free-react-templates/apps/serverly`) is the
primary reference; the port converts its Vite conventions to Next.js
App Router conventions and nothing else:

- [x] `index.html` `<title>`/description → `metadata` export in
      `src/app/layout.tsx` ("Serverly — Web Hosting"; the description
      is ported verbatim except "built with React" → "built with
      Next.js") — static export has no runtime `document.title` (the
      twin's `App.tsx` `document.title` effect is dropped)
- [x] `index.html` Montserrat `300,400,500,600,700,800,900` Google
      Fonts `<link>` (legacy `css?family=` URL) → root layout `<head>`
      (preconnect ×2 + stylesheet, verbatim)
- [x] Vite `src/index.css` → `src/app/globals.css` (the Tailwind
      `@import` + the conventions-required `@source` lines; the
      twin's class-based `@custom-variant dark` KEPT 1:1 even though
      this template has no dark-mode toggle; the `@theme` tokens
      ported 1:1, the font comment reworded for the root layout, no
      source name in the tree)
- [x] `main.tsx`/`App.tsx` → `src/app/page.tsx` (server component:
      Header + main (Hero → DomainPricing → WhyChooseUs → Pricing →
      SplitFeatures) + Footer, the twin's wrapper div classes kept
      1:1)
- [x] `'use client'` on exactly 2 files (`Header.tsx` — scroll state + mobile menu, `Hero.tsx` — domain input/extension dropdown
      state); the other 5 components, `page` and `layout` stay server
      components
- [x] ui import swap `@free-react-templates/ui` →
      `@free-nextjs-templates/ui` (`cn` in Header + Hero,
      `ButtonLink` in SplitFeatures — the twin's only ui imports)
- [x] ONE copy delta (stack attribution): the footer copyright "This
      template is made with React & Tailwind CSS." → "…Next.js &
      Tailwind CSS." and the matching assertion in the ported
      `Footer.test.tsx` regex (`…made with React` → `…made with
    Next\.js` — same guarantee, no assertion weakened)
- [x] The footer copyright year (`new Date().getFullYear()`) renders
      once at build time under static export (the twin rendered it on
      the client); the test asserts the surrounding copy, not the
      year
- [x] `App.test.tsx` → `page.test.tsx` (landmark + section-order
      assertions; the `document.title` assertion moves to
      `layout.test.tsx`) + `layout.test.tsx` (title/description/
      Montserrat stylesheet/`lang`); the 7 component test files port
      1:1 apart from the recorded copyright regex
- [x] app-level `vitest.config.ts` carries the vitest `oxc` jsx
      automatic-runtime override (the tsconfig sets `"jsx":
    "preserve"`)
- [x] plain `<img>` tags + hash anchors (static-export-safe); no
      react-router or Vite APIs (`import.meta.env`, plugins) anywhere
- [x] NO deploy config (next-demo deploy target is an open decision)

## Verification checklist

- [x] `bash scripts/verify-app.sh serverly` passes (typecheck + lint + 100% coverage + build)
- [x] `npx tsc --noEmit` exit 0, 0 errors
- [x] `npx eslint .` exit 0, 0 errors
- [x] `npx vitest run apps/serverly` all pass, coverage 100%
      lines/functions/branches/statements
- [x] `npm run build` static export produces
      `apps/serverly/out/index.html` (title, Montserrat stylesheet,
      componentdock.com credit, 0 provenance strings, all picsum
      seeds)
- [x] TEMPLATES.md rows 351 (Bootstrap) and 3135 (Web Hosting)
      marked `[x]` at bookkeeping; README status counts regenerated
- [x] `'use client'` on exactly 2 non-test files (Header, Hero)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
- [x] Header — "Serverly" wordmark (accent "S"), Home / About us /
      Services / News / Contact, Webmail / Chat / Login, gradient
      phone pill, scroll state, full-screen mobile menu
- [x] Hero — `Server` icon, "Choose the perfect hosting" H1, pill
      search form with placeholder + .com/.io/.net dropdown +
      gradient search button
- [x] DomainPricing — five TLD items with prices and per-TLD colors
- [x] WhyChooseUs — "Why Choose us?" + three icon cards (Server
      Protection, CloudFlare Integration, 30 Day Money-back)
- [x] Pricing — "The package 4 you" + three wave-header cards with
      prices, 5-item check lists, "order plan" buttons, hover
      gradient/yellow states
- [x] SplitFeatures — "Choose the best service" (bullets) and "The
      best servers" (01./02./03.), image right, "order plan" buttons
- [x] Footer — gradient phone bar, three link columns, contact +
      payment chips + social icons, copyright bar, Component Dock
      credit band
- [x] Page composition — Header in banner, five sections in main in
      the original's order, Footer in contentinfo; metadata title
      "Serverly — Web Hosting"
