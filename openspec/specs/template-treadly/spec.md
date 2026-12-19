# Template: Treadly (Sneaker Store)

## Purpose

Treadly is a single-page sneaker-store landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "Solestyle" website template design
(source: https://colorlib.com/wp/template/solestyle/, slug `solestyle`),
built under a DIFFERENT name (Treadly — a tread/footwear portmanteau) per
the monorepo naming mandate, with the monorepo stack: Next.js App Router +
static export (`output: 'export'`) + React 19 + Tailwind CSS 4 +
TypeScript strict.

This spec is the Next.js port of the finished React twin
(`free-react-templates/openspec/specs/template-treadly/spec.md`,
implementation at `/root/free-react-templates/apps/treadly`): same design,
same copy, same sections — the App-Router deltas are documented in the
"Next.js port deltas" section below.

## Design reference (replication findings)

- **Original:** ColorLib "Solestyle" — an e-commerce / sneaker store
  website template (category "Astro Website Templates"; built with Astro
  and Tailwind CSS, featuring promo bar, category grid, product cards and
  a newsletter). The TEMPLATES.md screenshot
  (`solestyle-template-1770211411401.jpg`) shows the design visually:
  dark hero, orange accents, rounded cards.
- **Visual design:** white/light page with a near-black hero and
  near-black testimonial/footer bands, an orange brand accent (primary
  600 `#ea580c`), amber star ratings, `rounded-full` pills and
  `rounded-3xl` cards, blurred orange glow behind the hero image. The
  demo supports **dark mode** (a navbar toggle flips `dark:` variants,
  persisted to `localStorage` under `treadly-dark`). Display font
  **Outfit**, body font **Inter**, both via one Google Fonts link.
- **Section order (1:1):**
  1. **PromoBar** (dark `gray-950` strip): Sparkles icon, "Free
     shipping on orders over $75", separator, "Use code **TREAD20** for
     20% off your first order".
  2. **Navbar** (sticky, translucent white): footprints-tile brand
     "Treadly" → `#home`; desktop links Shop (`#shop`), Categories
     (`#shop`), New Arrivals (`#new-arrivals`), Sale (`#featured`),
     About (`#testimonials`); dark-mode toggle; Wishlist → `#featured`;
     "My Account" → `#shop`; cart link "Cart, 2 items" with an orange
     "2" badge; hamburger → `#mobile-menu` (closes on Escape or link /
     My Account activation).
  3. **Hero** (`#home`, dark `gray-950`): pill badge "Up to 40% Off"
     (star icon), H1 "Step Into **Your Best**" (accent word in
     `text-primary-500`), subtext, "Shop Now" CTA → `#shop` + outline
     "Browse Categories" → `#featured`, trust row (4.9 Average Rating,
     Free Shipping over $75, 60-Day Easy Returns); right column = circular
     picsum image over an orange blurred gradient.
  4. **CategoryGrid** (`#shop`): "Shop by Category" + "View All" link,
     6 cards — Running (48), Sneakers (86), Basketball (32), Casual
     (64), Boots (28), Sandals (24) — each with picsum image, product
     count pill, blurb and "Shop Now" link (all → `#shop`).
  5. **FeaturedProducts** (`#featured`, `gray-100` band): "Featured
     Collection" + "View All Featured" link, 7 product cards —
     Velocity Runner Pro ($179, 4.9, badge "Best Seller"), Streetwise
     Classic ($219, 4.8), Court Dominator X ($129, 4.7), Trail Blazer GTX
     ($199, 4.9), Marathon Elite ($189, 5.0), Cloud 9 Recovery ($229,
     4.6), Court Legacy Low ($249, 4.5).
  6. **ServiceBar** (bordered white band): 4 items — Free Shipping,
     60-Day Returns, Size Guarantee, Secure Checkout (orange icon tile +
     title + blurb).
  7. **NewArrivals** (`#new-arrivals`): "New Arrivals" + "Shop New
     Arrivals" link, 4 cards (Court Dominator X, Summer Slide Sport,
     Marathon Elite, Cloud 9 Recovery) each with the "New" badge.
  8. **Testimonials** (`#testimonials`, dark band): "What Our Customers
     Say", 3 quote figures (Marcus Chen / Emily Rodriguez / David Kim)
     each with a 5-star row and a picsum avatar, then a 4-stat row
     (50K+ Happy Customers, 4.9/5 Average Rating, 15K+ 5-Star Reviews,
     98% Would Recommend).
  9. **AppCta** (solid `bg-primary-600`): "Ready to Step Up Your Game?"
     - offer copy, "Get 15% Off" and "Google Play" links → `#newsletter`,
       a phone mockup (rounded frame + notch + picsum screen + Smartphone
       icon).
  10. **Newsletter** (`#newsletter`, `gray-100` band): "Join the Treadly
      Club" pill + heading + offer, email form with regex validation →
      `role="alert"` error or `role="status"` confirmation ("You're in!").
  11. **Footer** (dark `gray-950`): brand + blurb + 4 inline-SVG socials
      (Facebook, X, Instagram, LinkedIn), Shop / Help / About link
      columns, "© 2026 Treadly. All rights reserved." + Privacy Policy /
      Terms of Service, Component Dock credit.
- **Design tokens:** primary orange scale `#fff7ed` … `#431407` (600
  `#ea580c`, 500 `#f97316`, 400 `#fb923c`), gray neutrals, amber stars,
  `--font-display: 'Outfit'` + `--font-sans: 'Inter'` (400–800).
- **Images:** picsum.photos seeded placeholders only (`treadly-hero`,
  `treadly-run-1`, `treadly-sneak-1`, `treadly-hoop-1`, `treadly-casual-1`,
  `treadly-boot-1`, `treadly-sandal-1`, `treadly-vel-1`,
  `treadly-street-1`, `treadly-court-1`, `treadly-trail-1`,
  `treadly-marathon-1`, `treadly-cloud-1`, `treadly-legacy-1`,
  `treadly-slide-1`, `treadly-marcus`, `treadly-emily`, `treadly-david`,
  `treadly-app` — 19 unique seeds); icons from lucide-react; the brand
  mark is a lucide `Footprints` tile; socials are inline SVG.

## Requirements

### Requirement: Promo bar

The system SHALL render a promotional strip above the navigation with the
free-shipping offer and the discount code.

#### Scenario: Promo bar content

- **GIVEN** the Treadly page is rendered
- **WHEN** the page loads
- **THEN** the promo bar SHALL show "Free shipping on orders over $75"
- **AND** it SHALL show "Use code TREAD20 for 20% off your first order"

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Treadly", anchor links to the page's sections, commerce controls and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Treadly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the brand link "Treadly home" and links
  to Shop, Categories, New Arrivals, Sale and About
- **AND** it SHALL show a Wishlist link, a "My Account" link, a cart link
  labelled "Cart, 2 items" with a badge of 2, and a dark-mode toggle
  button
- **AND** the header SHALL be sticky

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode (Moon when light,
  Sun when dark)

#### Scenario: Dark mode persistence

- **GIVEN** the user has toggled dark mode
- **WHEN** the page is reloaded
- **THEN** the stored preference SHALL be restored from
  `window.localStorage['treadly-dark']` (`'1'` = dark)
- **AND** the dark class SHALL be removed from the document root when the
  navbar unmounts

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the `#mobile-menu` panel SHALL open and the button SHALL
  reflect the expanded state via `aria-expanded`
- **AND** pressing Escape, a nav link or the My Account link SHALL close
  the menu
- **AND** pressing a non-Escape key SHALL leave the menu open

### Requirement: Hero section

The system SHALL render a dark hero with a badge, headline, CTAs, a trust
row and a product image.

#### Scenario: Hero content

- **GIVEN** the Treadly page is rendered
- **WHEN** the hero (`#home`) is inspected
- **THEN** it SHALL show the badge "Up to 40% Off" and the H1 "Step Into
  Your Best" with the accent span
- **AND** it SHALL show the "Premium footwear for every step" blurb and
  the three trust items (4.9 Average Rating, Free Shipping over $75,
  60-Day Easy Returns)
- **AND** "Shop Now" SHALL link to `#shop` and "Browse Categories" SHALL
  link to `#featured`
- **AND** it SHALL render the featured sneaker image (picsum seed
  `treadly-hero`)

### Requirement: Category grid

The system SHALL render a six-card category grid with images, product
counts, blurbs and links.

#### Scenario: Category cards

- **GIVEN** the page is rendered
- **WHEN** the `#shop` section is inspected
- **THEN** it SHALL show the heading "Shop by Category" and a "View All"
  link
- **AND** it SHALL show six cards — Running (48 products), Sneakers (86),
  Basketball (32), Casual (64), Boots (28), Sandals (24) — each with an
  image, a "Shop Now" link to `#shop` and its blurb

### Requirement: Featured products

The system SHALL render a seven-card featured product grid with prices,
star ratings, an optional badge and an add-to-cart button.

#### Scenario: Featured grid content

- **GIVEN** the page is rendered
- **WHEN** the `#featured` section is inspected
- **THEN** it SHALL show the heading "Featured Collection" and a "View
  All Featured" link
- **AND** it SHALL show seven products (Velocity Runner Pro, Streetwise
  Classic, Court Dominator X, Trail Blazer GTX, Marathon Elite, Cloud 9
  Recovery, Court Legacy Low) with prices $179…$249
- **AND** Velocity Runner Pro SHALL carry the "Best Seller" badge

#### Scenario: Product card rendering

- **GIVEN** a product card is rendered with name, price, rating and seed
- **WHEN** the card is inspected
- **THEN** it SHALL show the product image, heading, price, a 5-star row
  labelled "Rated <rating> out of 5" (filled = `Math.round(rating)`
  amber stars, the rest gray) and an "Add <name> to cart" button
- **AND** the badge SHALL only render when provided

### Requirement: Service bar

The system SHALL render a four-item service strip.

#### Scenario: Service items

- **GIVEN** the page is rendered
- **WHEN** the services band is inspected
- **THEN** it SHALL show Free Shipping, 60-Day Returns, Size Guarantee
  and Secure Checkout with their blurbs ("orders over $75", "60 days",
  "size exchanges", "256-bit encrypted")

### Requirement: New arrivals

The system SHALL render a four-card new-arrivals grid where every card
carries the "New" badge.

#### Scenario: New arrivals content

- **GIVEN** the page is rendered
- **WHEN** the `#new-arrivals` section is inspected
- **THEN** it SHALL show the heading "New Arrivals" and a "Shop New
  Arrivals" link
- **AND** it SHALL show four products (Court Dominator X, Summer Slide
  Sport, Marathon Elite, Cloud 9 Recovery), each with the "New" badge and
  an add-to-cart button

### Requirement: Testimonials

The system SHALL render a three-quote testimonial grid followed by a
four-stat row.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the `#testimonials` section is inspected
- **THEN** it SHALL show the heading "What Our Customers Say" and three
  figures (Marcus Chen / Emily Rodriguez / David Kim with their roles)
- **AND** each figure SHALL show a 5-star row ("Rated 5 out of 5 stars")
  and the author's picsum avatar
- **AND** the stats row SHALL show 50K+ Happy Customers, 4.9/5 Average
  Rating, 15K+ 5-Star Reviews and 98% Would Recommend

### Requirement: App CTA band

The system SHALL render a solid-orange CTA band with two links and a
phone mockup.

#### Scenario: App CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is inspected
- **THEN** it SHALL show the heading "Ready to Step Up Your Game?" and
  the "15% off your first order" offer copy
- **AND** "Get 15% Off" and "Google Play" SHALL both link to
  `#newsletter`
- **AND** it SHALL render the mobile-app preview image (picsum seed
  `treadly-app`) inside a phone frame

### Requirement: Newsletter form

The system SHALL render a newsletter section with an email form that
validates input and reports success accessibly.

#### Scenario: Newsletter content

- **GIVEN** the page is rendered
- **WHEN** the `#newsletter` section is inspected
- **THEN** it SHALL show the heading "Join the Treadly Club", the "15%
  off your first order" offer, an "Email address" input and a "Subscribe"
  button

#### Scenario: Validation error

- **GIVEN** the newsletter form is open
- **WHEN** the user submits an invalid email
- **THEN** a `role="alert"` message "Please enter a valid email address."
  SHALL appear
- **AND** no confirmation SHALL be shown

#### Scenario: Successful subscription

- **GIVEN** the newsletter form is open
- **WHEN** the user submits a valid email
- **THEN** the form SHALL be replaced by a `role="status"` confirmation
  containing "You're in!"

### Requirement: Footer

The system SHALL render a dark footer with the brand, socials, three link
columns, the copyright line and a Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is inspected
- **THEN** it SHALL show the "Treadly home" brand link, the "Premium
  footwear for every step" blurb and social links Facebook, X, Instagram
  and LinkedIn
- **AND** it SHALL show Shop, Help and About navigation columns (Running,
  Track Order, Store Locator among their links)
- **AND** it SHALL show "© 2026 Treadly. All rights reserved." plus
  Privacy Policy and Terms of Service links

#### Scenario: Footer attribution

- **GIVEN** the footer is rendered
- **WHEN** the credit line is inspected
- **THEN** it SHALL link "Component Dock" to
  `https://www.componentdock.com/`

### Requirement: Full page composition

The system SHALL compose all sections on one static page and expose the
page title and description through the App Router metadata export.

#### Scenario: Section order

- **GIVEN** the Treadly page is rendered
- **WHEN** the landmarks are inspected
- **THEN** the page SHALL contain a banner (header), a main landmark and
  a contentinfo landmark (footer)
- **AND** the H1 SHALL be the hero headline and the main landmark SHALL
  contain the H2 headings "Shop by Category", "Featured Collection", "New
  Arrivals", "What Our Customers Say", "Ready to Step Up Your Game?" and
  "Join the Treadly Club" in that order
- **AND** the section ids SHALL be `home`, `shop`, `featured`,
  `new-arrivals`, `newsletter`, `testimonials` (Hero, CategoryGrid,
  FeaturedProducts, NewArrivals, Testimonials and Newsletter
  respectively; ServiceBar, AppCta, PromoBar, Navbar and Footer are
  id-less)

#### Scenario: Document metadata

- **GIVEN** the App Router layout is inspected
- **WHEN** the static export is produced
- **THEN** `metadata.title` SHALL be "Treadly — Sneaker Store"
- **AND** `metadata.description` SHALL describe the template
- **AND** the exported HTML SHALL load Outfit and Inter from Google
  Fonts with `display=swap`

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/treadly/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata, static export and filenames included. Provenance lives only in
this spec, `TEMPLATES.md` and the commit/PR text; where the source paints
its own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/treadly/` (source, configs and `out/`)
  is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

The React twin at `/root/free-react-templates/apps/treadly` is the
primary reference; the following conversions are the only permitted
deviations:

1. `document.title` effect in `App.tsx` → the `metadata` export in
   `src/app/layout.tsx` (static export has no runtime document-title
   effect; the title is asserted via `metadata` in `layout.test.tsx`).
2. The twin's unguarded `window.localStorage` `useState` initializer
   (Navbar `treadly-dark`) → guarded with
   `typeof window !== 'undefined' && …` — the static-export prerender
   runs in Node where `window` does not exist. Browser behaviour
   (restore the persisted preference) is unchanged.
3. `src/App.tsx` + `src/main.tsx` → `src/app/page.tsx` +
   `src/app/layout.tsx`; the wrapper's `flex min-h-screen flex-col`
   classes stay on the page's root `div`, `main` keeps `flex-1`. The
   twin has no skip link and no `main` id — neither is added.
4. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (`../..` + `../../../../packages/ui/src`), the same
   `@custom-variant dark`, the same orange `@theme` scale and the same
   `--font-display` / `--font-sans` tokens.
5. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui`.
6. `'use client'` on exactly the three hook/state components: Navbar,
   Reveal and Newsletter. PromoBar, Hero, CategoryGrid, FeaturedProducts,
   ProductCard, ServiceBar, NewArrivals, Testimonials, AppCta and Footer
   stay server components (they import the client `Reveal`, which is a
   legal server→client boundary).
7. No `next/navigation` / `next/link` needed — every link is a plain
   anchor (`#home`, `#shop`, `tel:`-free, all in-page).
8. `App.test.tsx` → `src/app/page.test.tsx` (landmarks, H2 order, hero
   H1; the title assertion moves to `layout.test.tsx`) +
   `src/app/layout.test.tsx` (children, `metadata` title/description,
   font link, `lang="en"`).
9. `src/test/setup.ts` is jest-dom plus the twin's in-memory Storage
   polyfill (jsdom 30 removed `localStorage`, which the dark-mode
   persistence tests exercise).
10. Test-only: `Reveal`'s delay is asserted on the inline
    `style.transitionDelay` (`'200ms'`) because jsdom's computed style
    normalizes `200ms` → `0.2s` (the ported `toHaveStyle` fails on a
    false mismatch), and `page.test.tsx` clears `localStorage` and the
    root `.dark` class per render for determinism (the Navbar effect
    writes `treadly-dark` on mount).

## Verification checklist

- [x] `bash scripts/verify-app.sh treadly` (typecheck + lint + vitest
      100% coverage + static-export build) passes
- [x] Sections render in the exact order: PromoBar → Navbar → Hero →
      CategoryGrid → FeaturedProducts → ServiceBar → NewArrivals →
      Testimonials → AppCta → Newsletter → Footer, with the reference
      anchor ids `home`, `shop`, `featured`, `new-arrivals`,
      `testimonials` and `newsletter`
- [x] Design tokens match the reference: orange `#ea580c` primary scale,
      amber stars, gray neutrals, Outfit (display) + Inter (body) 400–800
      via one Google Fonts link, rounded-full pills, rounded-3xl cards
- [x] Dark-mode persistence (`treadly-dark`), mobile menu
      (`aria-expanded`, Escape / link close), newsletter validation
      (`role="alert"` → `role="status"`) — all client-side, no extra
      dependencies
- [x] Product cards render 5-star rows with `Math.round(rating)` amber
      fills, optional badges and accessible add-to-cart labels
- [x] Images are picsum placeholders (19 unique `treadly-*` seeds, never
      copied assets); icons from lucide-react; socials inline SVG
- [x] `apps/treadly` package registered in `package-lock.json`
      (`grep -c "free-nextjs-templates/treadly" package-lock.json`)
- [x] TEMPLATES.md Solestyle (Astro category) item flipped to `[x]`; the
      two other Solestyle rows belong to a different port and stay `[ ]`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit message
