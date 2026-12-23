# Template: Couture (Fashion Shop)

## Purpose

Couture is a single-page fashion-shop template in the free-nextjs-templates
monorepo. It is the Next.js recreation of the ColorLib free "Modist" design
(see TEMPLATES.md — the first unchecked item at claim time), built under the
monorepo stack: Next.js App Router + React 19 + Tailwind CSS 4 + TypeScript,
statically exported (`output: 'export'`).

The original is a black/pink fashion store landing: a black header
("Couture" wordmark with pink initial `C`, 5 uppercase links, cart count,
dark-mode toggle, hamburger), a full-screen photo hero ("Le Stylist" /
"Wear Your Dress" with a pink half-panel and vertical side texts), a
"Trending" grid (6 tiles, two 30% sale badges), a "Couture Online Fashion
Shop" intro, an "Our Products" grid with Add-to-cart links, a "Summer Sale"
photo band, a "Testimony" quote (Roger Scott, Customer), a "Recent Blog"
row (3 posts), a black stats band (10000+ / 100+ / 1000+ / 100+), a "We
want you to express yourself" services trio (Refund Policy / Premium
Packaging / Superior Quality), a black newsletter band (email → subscribe
→ thank-you status), and a cream footer (brand blurb, Menu / Help link
columns, contact block, copyright + Component Dock credit). Modist
recreates that structure section-for-section with matching layout, colors,
typography, and content types (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Modist" — free fashion shop website template
  (source: https://colorlib.com/wp/template/modist/). New name: **couture**
  (React twin name, reused 1:1; single word, no collision with
  `ls apps/` or existing spec folders). React twin: `apps/couture` in
  free-react-templates — the PRIMARY reference for this port.
- **Live preview DOM analyzed (by the React pipeline):**
  `https://preview.colorlib.com/theme/modist/` + stylesheet `css/style.css`.
  The TEMPLATES.md screenshot (`modist-free-template.jpg`) confirms the
  visual design (black chrome, pink accents, condensed uppercase display
  type).
- **Section order (1:1):**
  1. Navbar: black bar, "Couture" wordmark (pink initial `C`), nav (Home,
     Shop, About, Blog, Contact), ShoppingBag cart icon with count "0",
     dark-mode toggle button, hamburger (fullscreen mobile menu closing on
     link).
  2. Hero (`#home`): black band, full-bleed seeded photo at 70% opacity,
     pink `#f1b8c4` left half-panel, vertical side texts "Couture — Time
     to get dress" (left) and "Since — 1985" (right), h1 "Le Stylist",
     h2 "Wear Your Dress".
  3. Trending (`#shop`): white band, "Trending" h2, 6 product tiles
     ("Young Woman Wearing Dress" $120.00), tiles 2 and 5 carry a pink
     "30%" badge and a struck $120.00 next to $80.00.
  4. Intro (`#about`): cream band, "Couture Online Fashion Shop" h2
     ("Online" in pink), 2 Little-Blind-Text paragraphs.
  5. Products: cream band, "Our Products" h2, 4 tiles ("Young Woman
     Wearing Dress" $120.00) each with an underlined "Add to cart" →
     `#shop`.
  6. Sale: black full-bleed photo band (seeded, 60% opacity) with the
     "Summer Sale" h2.
  7. Testimony: cream band, "Testimony" h2, pink Quote icon, blockquote
     (Duden / regelialia), "Roger Scott" / "Customer" attribution.
  8. Blog (`#blog`): white band, "Recent Blog" h2, 3 post cards (same
     title, "Dec 6, 2018", "Admin", 3 comments with Calendar / User /
     MessageCircle meta icons).
  9. Counter: black photo band (40% opacity), 4 stats — 10000+ Happy
     Customers / 100+ Branches / 1000+ Partner / 100+ Awards in pink.
  10. Services: cream band, "We want you to express yourself" h2, 3 white
      cards (Refund Policy — RotateCcw, Premium Packaging — Package,
      Superior Quality — ShieldCheck).
  11. Subscribe: black band, "Subscribe to our Newsletter" h2, email input
      (required) + pink Subscribe button → `role="status"` "Thanks for
      subscribing!" (form removed).
  12. Footer (cream): "Couture" wordmark (pink `C`) + blurb, "Menu"
      column (Shop / About / Journal / Contact Us → `#home`), "Help"
      column (Shipping Information / Returns & Exchange / Terms &
      Conditions / Privacy Policy / FAQs), "Have a Questions?" contact
      block (MapPin 203 Fake St. Mountain View, San Francisco, California,
      USA / Phone +2 392 3929 210 / Mail info@yourdomain.com), copyright
      bar + Component Dock credit.
- **Design tokens extracted from `css/style.css` (via the React twin):**
  - Brand color: **#f1b8c4** (pink — hero panel, badges, hovers, stat
    values) + deep **#d998a8**; black **#000000** bands; ink **#212529**;
    mist **#6c757d**; cream **#f8f9fa**; rule **#e9ecef**.
  - Fonts: **"Roboto Condensed"** (display — uppercase headings, hero h1)
    - **"Lato"** (body) via Google Fonts.
  - Class-based dark mode (`.dark` on `<html>`) with `dark:` variants over
    the white/cream bands.
- **Recreation decisions:** repo-standard Navbar + Footer chrome; hero =
  seeded picsum photo + headline; product/blog grids from seeded photos;
  newsletter form with submit state; dark-mode toggle in the Navbar;
  all images picsum-seeded (`picsum.photos/seed/couture-N/w/h`); Google
  Fonts via `<link>` in the root layout.

### Next.js port deltas (vs the React twin)

1. `index.html`/`main.tsx`/`App.tsx` → `src/app/layout.tsx`/`page.tsx`;
   the twin's `document.title = 'Couture — Fashion Shop Template'` effect
   → `metadata.title` (the twin's `<meta name="description">` copy →
   `metadata.description`, copy kept verbatim).
2. Roboto Condensed + Lato via `<link>` tags in the layout `<head>` (the
   twin's exact Google Fonts URL:
   `Roboto+Condensed:wght@300;400;700&family=Lato:wght@300;400;700&display=swap`)
   with `display=swap`.
3. All navigation is same-page anchors so no `next/navigation`/`next/link`
   (plain `<a>`).
4. `'use client'` on exactly 2 components (Navbar — dark toggle + mobile-
   menu state; Subscribe — form submitted state), 10 server (Hero,
   Trending, Intro, Products, Sale, Testimony, Blog, Counter, Services,
   Footer); `page.tsx` is a server component composing Navbar → `main`
   (Hero … Subscribe) → Footer.
5. The twin's dark toggle mutates `document.documentElement.classList`
   from a `useEffect` → identical client behaviour, no `localStorage`, no
   pre-hydration script.
6. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (app root + `packages/ui/src`).
7. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (Trending and Subscribe use `cn`).
8. `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
   via `metadata`), component tests ported 1:1; `src/test/setup.ts` =
   jest-dom only (the twin never touches `localStorage`).
9. Static export: no server-only APIs, no dynamic routes; the footer's
   copyright year is fixed copy ("© 2026 Couture") exactly as the twin's.

Couture lives in `apps/couture` and uses shared helpers from `packages/ui`
(`cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Couture",
the original nav links, a cart count, a dark-mode toggle, and a mobile
menu.

#### Scenario: Navbar content

- **GIVEN** the Couture page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Couture" with the pink
  initial "C" linking to `#home`
- **AND** it SHALL show the nav links Home, Shop, About, Blog, and Contact
  (uppercase, pink hover)
- **AND** it SHALL show a shopping-bag icon with the cart count "0" and a
  dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode ("Dark mode" / "Light
  mode")

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user presses the mobile menu button
- **THEN** a fullscreen black mobile panel SHALL open with the same nav
  links and a close button
- **AND** pressing a nav link or the close button SHALL close the panel

### Requirement: Hero

The system SHALL render a full-screen photo hero with a pink half-panel,
vertical side texts, and the two headline lines.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section (`#home`) is displayed
- **THEN** it SHALL show the level-1 headline "Le Stylist" and the
  level-2 headline "Wear Your Dress"
- **AND** it SHALL show the vertical texts "Couture — Time to get dress"
  and "Since — 1985"
- **AND** it SHALL show a seeded photo with alt text matching "Model
  wearing a couture dress"

### Requirement: Trending products

The system SHALL render a "Trending" grid of six product tiles with
prices and sale badges.

#### Scenario: Trending tiles

- **GIVEN** the page is rendered
- **WHEN** the trending section (`#shop`) is displayed
- **THEN** it SHALL show the heading "Trending"
- **AND** it SHALL render six tiles, each with the name "Young Woman
  Wearing Dress" and a "$120.00" price
- **AND** two tiles SHALL show a "30%" badge and a struck $120.00 beside
  $80.00

### Requirement: Intro

The system SHALL render an intro band with the shop heading and two
paragraphs.

#### Scenario: Intro content

- **GIVEN** the page is rendered
- **WHEN** the intro section (`#about`) is displayed
- **THEN** it SHALL show the heading "Couture Online Fashion Shop" with
  "Online" in the brand pink
- **AND** it SHALL show the two blind-text paragraphs (Little Blind Text,
  Italic Mountains)

### Requirement: Our products

The system SHALL render an "Our Products" grid of four tiles with prices
and an Add-to-cart link.

#### Scenario: Product tiles

- **GIVEN** the page is rendered
- **WHEN** the products section is displayed
- **THEN** it SHALL show the heading "Our Products"
- **AND** it SHALL render four tiles with the name "Young Woman Wearing
  Dress", a "$120.00" price, and an "Add to cart" link to `#shop`

### Requirement: Sale band

The system SHALL render a full-bleed photo band with the "Summer Sale"
headline.

#### Scenario: Sale content

- **GIVEN** the page is rendered
- **WHEN** the sale band is displayed
- **THEN** it SHALL show the heading "Summer Sale"
- **AND** it SHALL show a seeded photo with alt text matching "Summer
  sale fashion"

### Requirement: Testimony

The system SHALL render a testimonial band with a quote and attribution.

#### Scenario: Testimony content

- **GIVEN** the page is rendered
- **WHEN** the testimony section is displayed
- **THEN** it SHALL show the heading "Testimony" and a blockquote about
  the small river named Duden
- **AND** it SHALL attribute the quote to "Roger Scott" with the role
  "Customer"

### Requirement: Blog

The system SHALL render a "Recent Blog" row of three post cards with meta.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog section (`#blog`) is displayed
- **THEN** it SHALL show the heading "Recent Blog"
- **AND** it SHALL render three cards with the post title, the date
  "Dec 6, 2018", the author "Admin", and 3 comments

### Requirement: Stats counter

The system SHALL render a photo stats band with four values.

#### Scenario: Counter values

- **GIVEN** the page is rendered
- **WHEN** the counter band is displayed
- **THEN** it SHALL show 10000+ Happy Customers, 100+ Branches, 1000+
  Partner, and 100+ Awards

### Requirement: Services

The system SHALL render a services band with three cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "We want you to express yourself"
- **AND** it SHALL render the cards Refund Policy, Premium Packaging, and
  Superior Quality, each with an icon and copy

### Requirement: Newsletter subscribe

The system SHALL render a newsletter band with an email form that
confirms a successful subscription.

#### Scenario: Subscribe form

- **GIVEN** the page is rendered
- **WHEN** the subscribe band is displayed
- **THEN** it SHALL show the heading "Subscribe to our Newsletter", an
  "Email address" input, and a "Subscribe" button

#### Scenario: Successful subscription

- **GIVEN** the subscribe form is filled with a valid address
- **WHEN** the user presses "Subscribe"
- **THEN** the form SHALL be replaced by a `role="status"` message
  "Thanks for subscribing!"

### Requirement: Footer

The system SHALL render a footer with the brand block, two link columns,
and a contact block.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Couture" wordmark with the pink initial and
  the brand blurb
- **AND** it SHALL show the "Menu" column (Shop, About, Journal, Contact
  Us) and the "Help" column (Shipping Information, Returns & Exchange,
  Terms & Conditions, Privacy Policy, FAQs)
- **AND** it SHALL show the contact block (203 Fake St. Mountain View,
  San Francisco, California, USA / +2 392 3929 210 /
  info@yourdomain.com) and the copyright line

### Requirement: Page composition

The system SHALL compose the page from the navbar, the sections in the
original order inside the main landmark, and the footer, and SHALL set a
document title.

#### Scenario: Full page render

- **GIVEN** the Couture app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar (banner landmark), the
  sections (Hero, Trending, Intro, Products, Sale, Testimony, Blog,
  Counter, Services, Subscribe) inside the main landmark, and the footer
  (contentinfo) in the original's order
- **AND** the document title SHALL be "Couture — Fashion Shop Template"
  (via the `metadata` export of the root layout)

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
under `apps/couture/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the PR; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/couture/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `bash scripts/verify-app.sh couture` passes: typecheck → lint →
      vitest (100% coverage) → static-export build.
- [x] Navigation bar — site name "Couture", the five nav links, cart
      count, dark-mode toggle, fullscreen mobile menu.
- [x] Hero — "Le Stylist" h1, "Wear Your Dress" h2, two vertical side
      texts, seeded photo.
- [x] Trending — six tiles, two 30% sale badges with $80.00 sale price.
- [x] Intro — "Couture Online Fashion Shop" + two paragraphs.
- [x] Our products — four tiles + Add to cart links.
- [x] Sale band — "Summer Sale" + seeded photo.
- [x] Testimony — Duden quote + Roger Scott / Customer.
- [x] Blog — "Recent Blog" + three post cards with meta.
- [x] Counter — four stats.
- [x] Services — heading + three named cards.
- [x] Newsletter — form fields + thank-you status on submit.
- [x] Footer — wordmark, Menu / Help columns, contact block, copyright.
- [x] Page composition — banner / main / contentinfo landmarks, section
      order, title via `metadata`.
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
