# Template: Moda (E-commerce / Fashion)

## Purpose

Moda is a single-page fashion e-commerce landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "Shopper" website template design
(source: https://colorlib.com/wp/template/shopper/, slug `shopper`), built
under a DIFFERENT name (Moda — "fashion" in Italian/Spanish, evoking a
clothing brand) per the monorepo naming mandate, with the monorepo stack:
Next.js App Router + static export (`output: 'export'`) + React 19 +
Tailwind CSS 4 + TypeScript strict.

This spec is the Next.js port of the finished React twin
(`free-react-templates/openspec/specs/template-moda/spec.md`,
implementation at `/root/free-react-templates/apps/moda`): same design,
same copy, same sections — the App-Router deltas are documented in the
"Next.js port deltas" section below.

## Design reference (replication findings)

- **Original:** ColorLib "Shopper" — free fashion/lifestyle e-commerce
  website template (source: https://colorlib.com/wp/template/shopper/,
  slug `shopper`). The official preview
  `https://preview.colorlib.com/theme/shopper/` is the reachable
  reference; the TEMPLATES.md screenshot
  (`shopper-template-1770211205661.jpg`) matches the demo's
  above-the-fold 1:1: same announcement bar, same wordmark + shopping
  bag logo, same nav, same hero photo/headline/CTAs/stats.
- **Visual design:** clean, modern, minimalist fashion e-commerce.
  Fuchsia/magenta brand accent on a white + gray base. Thin solid
  fuchsia announcement bar on top; sticky white header (logo left,
  centered nav, icon cluster right); full-bleed hero photo of a boutique
  clothing store interior with a left-to-right dark gradient overlay
  (text readable on the left), big white bold headline with the accent
  word in light fuchsia, two CTAs, a stats row and two floating trust
  chips; then a 4-column trust bar; a featured-products grid of 8
  portrait product cards (badge, category label, title, star rating,
  price with strikethrough old price, color swatch dots, Add to Cart); a
  Shop-by-Category grid of 6 image cards; a New Arrivals row; a fuchsia
  gradient Season Sale section with a live countdown timer and 4 sale
  cards; 3 testimonial cards + a trust row; a dark newsletter section
  with a 4-feature row; and a light footer with a mini newsletter, 3 link
  columns and a payment-icons bottom bar. The demo also supports **dark
  mode** (a header toggle flips `dark:` variants).
- **Section order (1:1 from the live demo DOM):**
  1. **Announcement bar** (`bg-primary-600 py-2 text-center text-sm
font-medium text-white`): "Free shipping on orders over $100 | Use
     code **LUXE20** for 20% off" (code in `font-bold`).
  2. **Header** (`sticky top-0 z-40 border-b border-gray-100 bg-white/95
backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/95`): brand
     = wordmark "Moda" + shopping-bag icon; centered nav — Shop,
     Categories, New Arrivals, Sale, About; right icon cluster — Search,
     Toggle dark mode, Account, Cart (with count badge "2"); mobile:
     hamburger ("Toggle mobile menu" aria-label) expanding the same links
     - My Account; pressing Escape closes the mobile menu.
  3. **Hero** (`relative min-h-[90vh] overflow-hidden`): full-bleed
     fashion store photo (`object-cover`) + overlay `bg-gradient-to-r
from-gray-900/90 via-gray-900/70 to-gray-900/40`; content
     `max-w-2xl` left-aligned: pill badge (white/10, `rounded-full`,
     backdrop-blur) "Spring/Summer 2032 Collection"; H1 (`font-display
text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight
text-white`) "Elevate Your **Everyday** Style" with "Everyday" in
     `text-primary-400`; subtext (`text-lg text-gray-300`): "Discover
     curated collections of premium fashion and lifestyle products.
     Timeless designs crafted for the modern individual."; CTA row:
     primary "Shop Collection" (`rounded-lg bg-primary-600 px-8 py-4
font-semibold text-white hover:bg-primary-700 hover:shadow-lg
hover:shadow-primary-500/25`) + secondary "Browse Categories"
     (`rounded-lg border-2 border-white/30 bg-white/10 backdrop-blur-sm
hover:border-white/50 hover:bg-white/20`); stats row: "50K+ Happy
     Customers", "4.9 Average Rating", "500+ Premium Products"; two
     floating trust chips bottom-right (Free Shipping, Secure Checkout);
     bottom-center animated "Scroll" indicator.
  4. **Trust bar** (`border-y border-gray-200 bg-white py-12`): 4
     columns with icon + title + sub — Free Shipping ("on all orders
     over $100. Express delivery available."), Secure Payment ("processed
     securely with SSL encryption."), Easy Returns ("30-day return
     policy. No questions asked, hassle-free returns."), 24/7 Support
     ("available around the clock to assist you.").
  5. **Featured Products** (`bg-white py-16 lg:py-24`, id `featured`):
     heading "Featured Products" + sub "Discover our handpicked
     selection of trending items" + "View All Products" link; grid
     `mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4` of 8 product
     cards (card root `group relative`): portrait image (`relative
aspect-[3/4]`), overlay badge top-left ("New", "Bestseller", or
     "-25%" discount in orange accent), category label, title, star icon
     - rating (e.g. 4.8), price row with strikethrough old price ($399 →
       $299 when discounted), 3 color-swatch dots (e.g. Charcoal, Camel,
       Navy), hover "Add to Cart" button.
  6. **Shop by Category** (`bg-gray-50 py-16 lg:py-24`, id
     `categories`): heading + sub "Explore our curated collections…";
     6 category cards (image, name, product count, "Shop Now" link):
     Clothing (124), Accessories (86), Footwear (52), Bags (38), Jewelry
     (64), Watches (28).
  7. **Just Dropped / New Arrivals** (`bg-gray-50`, id `new-arrivals`):
     heading "Just Dropped" + sub "New Arrivals — Fresh styles added to
     our collection" + "See All New" link; 4 new-arrival product cards
     (Cashmere Crewneck Sweater, Minimalist Leather Sneakers, Printed
     Silk Scarf, Suede Chelsea Boots) with "New" badges.
  8. **Season Sale** (`relative overflow-hidden bg-gradient-to-br
from-primary-600 to-primary-800 py-16 lg:py-24`, id `sale`):
     "Limited Time Offer" label, "Season Sale" heading, "Up to 50% off
     on selected items", "Shop All Sale" CTA; **live countdown timer**
     (`#sale-countdown`, 4 boxes `rounded-xl bg-white/20 font-display`,
     h-16 w-16) showing Days : Hours : Minutes : Seconds; 4 sale product
     cards with discount badges (-25%, -18%, -17%, -19%) and
     strikethrough prices.
  9. **Testimonials** (`bg-white py-16 lg:py-24`, id `about`): heading
     "What Our Customers Say" + sub "Join thousands of satisfied
     customers who love shopping with us"; 3 quote cards (5-star row,
     quote text, name + location — "Alexandra Chen, Los Angeles, CA",
     "Marcus Johnson, Austin, TX", "Sophie Williams, New York, NY" —
     "Verified" badge); trust row beneath: Trustpilot, SSL Secured,
     Verified Reviews.
  10. **Newsletter** (`relative overflow-hidden bg-gray-900 py-16
lg:py-24`): "Get 20% Off Your First Order" heading, sub "Sign up
      for our newsletter and receive exclusive offers, early access to
      new collections, and style inspiration.", email input +
      "Subscribe" button, consent line "By subscribing, you agree to our
      Privacy Policy and consent to receive updates."; 4-feature row:
      Exclusive Offers, New Arrivals First, Free Returns, Style Tips.
  11. **Footer** (`bg-gray-50 dark:bg-gray-900`): mini newsletter block
      ("Join Our Newsletter — Get 15% off your first order…" + email +
      Subscribe), brand blurb ("Discover curated collections of premium
      fashion, accessories, and lifestyle products."), 3 link columns —
      Shop (Clothing, Accessories, Footwear, Bags, Jewelry, Sale), Help
      (FAQ, Shipping & Returns, Size Guide, Contact Us, Track Order),
      About (Our Story, Sustainability, Careers, Press); bottom bar:
      "© 2026 Moda. All rights reserved." + Privacy + Terms + payment
      chips (VISA, AMEX, Mastercard) + Component Dock credit.

### Design tokens

- **Brand primary = fuchsia `#C026D3`** (primary-600: announcement bar,
  primary CTAs, sale-section gradient `from-primary-600 to-primary-800`,
  icon-chip backgrounds) with scale: 50 `#fdf4ff`, 100 `#fae8ff`, 200
  `#f5d0fe`, 300 `#f0abfc`, 400 `#e879f9` (hero accent word), 500
  `#d946ef`, 600 `#c026d3`, 700 `#a21caf` (button hover), 800 `#86198f`,
  900 `#701a75`, 950 `#4a044e`.
- **Accent orange = `#F97316`** (accent-500; sale/discount badges),
  accent-200 `#fed7aa`, accent-400 `#fb923c`, accent-900 `#7c2d12`.
- **Neutrals:** white `#fff`; gray-50 (light sections, footer),
  gray-100 (header border), gray-200 (trust-bar borders), gray-300
  (swatch borders), gray-600 (secondary text), gray-900 (dark newsletter
  section + hero overlay base), gray-950 (dark-mode page bg).
- **Fonts:** Outfit (`--font-display`, headings/logo/countdown digits)
  - Inter (`--font-sans`, body) via one Google Fonts `<link>` in the
    layout head (Outfit 400–700 + Inter 400–700).
- **Buttons:** primary CTA `rounded-lg`, `bg-primary-600`, white
  semibold, `px-8 py-4`, hover `bg-primary-700` +
  `shadow-primary-500/25`; hero secondary = translucent glass
  (`bg-white/10 border-2 border-white/30 backdrop-blur-sm`); pill badges
  `rounded-full` (hero badge, trust chips).
- **Cards:** portrait images `aspect-[3/4]`, `rounded-xl`/`rounded-2xl`
  imagery, product grid `grid gap-6 sm:grid-cols-2 lg:grid-cols-4`,
  category grid 3-col → responsive; section rhythm `py-16 lg:py-24`,
  container `mx-auto max-w-7xl px-4 lg:px-8`.
- **Hero:** `min-h-[90vh]` full-bleed image + `bg-gradient-to-r
from-gray-900/90 via-gray-900/70 to-gray-900/40` overlay; headline
  `text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight`.

### Recreation decisions

- Photos → seeded picsum placeholders
  (`picsum.photos/seed/moda-<n>/<w>/<h>`; hero 1920×1080, products
  800×1000 (3:4), categories 600×400, avatars 200×200); logo recreated
  as text + lucide icon (never the source logo).
- Icons → lucide-react (ShoppingBag, Search, Moon/Sun, User,
  ShoppingCart, Star, Truck, Lock, RotateCcw, Headphones, ArrowRight,
  ArrowUp, Menu, X, ChevronDown, Gift, Sparkles, Palette, BadgeCheck,
  ShieldCheck); payment chips (VISA, AMEX, Mastercard) as text chips, no
  new dependencies.
- Fonts via one Google Fonts `<link>` (Outfit + Inter).
- Dark mode = `dark:` variants + toggle flipping `.dark` on
  `document.documentElement`, persisted via `window.localStorage`
  (in-memory Storage polyfill in `src/test/setup.ts`, jsdom 30).
- Countdown = client-side timer to a fixed rolling deadline (initial
  values like 02:14:36:48, ticking down); newsletter forms = client-side
  validation with inline error/success state (no backend); section links
  (`View All Products`, `See All New`, `Shop All Sale`, category cards)
  link to inert `#` placeholders (single-page landing per repo
  convention; the source is a multipage shop).
- Shared chrome from `packages/ui` (Button, ButtonLink, Badge, Card, cn).

## Requirements

### Requirement: Announcement bar

The system SHALL render a solid brand-colored announcement strip above the
header with a shipping promo and a promo code.

#### Scenario: Announcement content

- **GIVEN** the Moda page is rendered
- **WHEN** the page loads
- **THEN** an announcement bar SHALL appear above the header on the brand
  (fuchsia) background with white text
- **AND** it SHALL read "Free shipping on orders over $100 | Use code
  LUXE20 for 20% off" with the code LUXE20 in bold

### Requirement: Header with logo, nav, and icons

The system SHALL render a sticky header with a brand wordmark +
shopping-bag icon, centered navigation links, a right icon cluster, and a
mobile menu.

#### Scenario: Header content

- **GIVEN** the Moda page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the brand name "Moda" with a
  shopping-bag icon as the logo
- **AND** the header SHALL show nav links Shop, Categories, New
  Arrivals, Sale, and About
- **AND** the header SHALL show icon controls for Search, dark-mode
  toggle, Account, and Cart (with a count badge of 2)
- **AND** the header SHALL stay visible at the top when the page scrolls
  (sticky)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** a menu SHALL expand listing the nav links and My Account
- **AND** the button SHALL reflect the expanded state via
  `aria-expanded`
- **AND** the menu SHALL close when the user presses Escape or
  activates a link

#### Scenario: Dark mode toggle

- **GIVEN** the header is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the page SHALL switch between light and dark color schemes
- **AND** the choice SHALL persist across reloads (via
  `window.localStorage['moda-dark']`)
- **AND** the `.dark` class SHALL be removed from the document root on
  unmount

### Requirement: Hero

The system SHALL render a full-height hero with a background photo, dark
gradient overlay, headline, two CTAs, a stats row, trust chips, and a
scroll indicator.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** the hero SHALL show a full-bleed fashion-store photo with a
  dark left-to-right gradient overlay
- **AND** a pill badge SHALL read "Spring/Summer 2032 Collection"
- **AND** the headline SHALL read "Elevate Your Everyday Style" with
  "Everyday" in the brand accent color
- **AND** a subtext paragraph SHALL describe curated premium fashion
  collections

#### Scenario: Hero CTAs

- **GIVEN** the hero is displayed
- **WHEN** the user views the call-to-action row
- **THEN** a primary button "Shop Collection" SHALL use the brand color
  with a hover state
- **AND** a secondary button "Browse Categories" SHALL use a translucent
  glass style with a border

#### Scenario: Hero stats and trust chips

- **GIVEN** the hero is displayed
- **WHEN** the user views the bottom of the hero
- **THEN** a stats row SHALL show "50K+ Happy Customers", "4.9 Average
  Rating", and "500+ Premium Products"
- **AND** trust chips SHALL show "Free Shipping" and "Secure Checkout"
- **AND** a "Scroll" indicator SHALL be present at the bottom center

### Requirement: Trust bar

The system SHALL render a four-column feature strip below the hero.

#### Scenario: Trust features

- **GIVEN** the page is rendered
- **WHEN** the trust bar is displayed
- **THEN** it SHALL show four features with icons: Free Shipping,
  Secure Payment, Easy Returns, and 24/7 Support
- **AND** each feature SHALL include a short supporting description

### Requirement: Featured products grid

The system SHALL render a "Featured Products" section with a heading, a
"View All Products" link, and an 8-card product grid.

#### Scenario: Section heading

- **GIVEN** the page is rendered
- **WHEN** the featured products section is displayed
- **THEN** the heading SHALL read "Featured Products" with the subtext
  "Discover our handpicked selection of trending items"
- **AND** a "View All Products" link SHALL be present

#### Scenario: Product cards

- **GIVEN** the featured products section is displayed
- **WHEN** a product card is inspected
- **THEN** it SHALL show a 3:4 portrait image, a badge ("New",
  "Bestseller", or a discount like "-25%"), a category label, a title, a
  star rating, and a price
- **AND** discounted products SHALL show the old price struck through
  next to the sale price
- **AND** the card SHALL show color-swatch dots and an "Add to Cart"
  button

### Requirement: Shop by category

The system SHALL render a "Shop by Category" section with six category
cards.

#### Scenario: Category cards

- **GIVEN** the page is rendered
- **WHEN** the category section is displayed
- **THEN** the heading SHALL read "Shop by Category" with an "Explore
  our curated collections…" subtext
- **AND** six category cards SHALL be shown: Clothing (124),
  Accessories (86), Footwear (52), Bags (38), Jewelry (64), and Watches
  (28)
- **AND** each card SHALL show an image, category name, product count,
  and a "Shop Now" link

### Requirement: New arrivals

The system SHALL render a "Just Dropped" new-arrivals row with four
product cards and a "See All New" link.

#### Scenario: New arrivals content

- **GIVEN** the page is rendered
- **WHEN** the new arrivals section is displayed
- **THEN** the heading SHALL read "Just Dropped" with the subtext "New
  Arrivals — Fresh styles added to our collection"
- **AND** a "See All New" link SHALL be present
- **AND** four new-arrival product cards SHALL be shown with New badges

### Requirement: Season sale with countdown

The system SHALL render a brand-gradient "Season Sale" section with a
live countdown timer and four sale product cards.

#### Scenario: Sale content

- **GIVEN** the page is rendered
- **WHEN** the sale section is displayed
- **THEN** the section SHALL use the brand gradient background with
  labels "Limited Time Offer", heading "Season Sale", and subtext "Up to
  50% off on selected items"
- **AND** a "Shop All Sale" CTA SHALL be present

#### Scenario: Countdown timer

- **GIVEN** the sale section is displayed
- **WHEN** the page loads
- **THEN** a countdown SHALL show Days, Hours, Minutes, and Seconds
  boxes
- **AND** the seconds SHALL tick down every second until the sale
  deadline is reached
- **AND** all four boxes SHALL read `00` once the deadline has passed

#### Scenario: Sale product cards

- **GIVEN** the sale section is displayed
- **WHEN** a sale card is inspected
- **THEN** it SHALL show a discount badge (e.g. -25%) and a strikethrough
  old price next to the sale price

### Requirement: Testimonials

The system SHALL render a testimonials section with three customer quote
cards and a trust row.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** the heading SHALL read "What Our Customers Say"
- **AND** three quote cards SHALL show a 5-star rating, a quote, a
  customer name with location, and a "Verified" badge
- **AND** a trust row SHALL show Trustpilot, SSL Secured, and Verified
  Reviews

### Requirement: Newsletter section

The system SHALL render a dark newsletter section with an email form, a
consent line, and a four-feature row.

#### Scenario: Newsletter form

- **GIVEN** the page is rendered
- **WHEN** the newsletter section is displayed
- **THEN** the heading SHALL read "Get 20% Off Your First Order"
- **AND** an email input and a "Subscribe" button SHALL be present
- **AND** a consent line SHALL mention the Privacy Policy

#### Scenario: Newsletter validation

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an invalid email address
- **THEN** an inline error SHALL be shown and no success message SHALL
  appear
- **WHEN** the user submits a valid email address
- **THEN** a success message SHALL replace the form

#### Scenario: Newsletter features

- **GIVEN** the newsletter section is displayed
- **WHEN** the user views the feature row
- **THEN** four features SHALL be shown: Exclusive Offers, New Arrivals
  First, Free Returns, and Style Tips

### Requirement: Footer

The system SHALL render a footer with a mini newsletter, brand blurb,
three link columns, and a bottom bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** a mini newsletter block SHALL read "Join Our Newsletter" with
  "Get 15% off your first order…" and a Subscribe control
- **AND** a brand blurb SHALL describe curated fashion collections
- **AND** link columns SHALL cover Shop, Help, and About
- **AND** the bottom bar SHALL show "© 2026 Moda. All rights reserved."
  with Privacy and Terms links and payment chips (VISA, AMEX,
  Mastercard)

#### Scenario: Footer mini newsletter validation

- **GIVEN** the footer is displayed
- **WHEN** the user submits an invalid email address
- **THEN** an inline error SHALL be shown
- **WHEN** the user submits a valid email address
- **THEN** a "Thanks for subscribing!" status SHALL replace the form

### Requirement: Page extras (repo standard)

The system SHALL provide a skip-to-content link, a back-to-top button, a
cookie banner, and scroll-reveal animations, and SHALL compose all
sections in a single page with proper landmarks and a document title.

#### Scenario: Skip to content

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** a "Skip to main content" link SHALL be the first focusable
  element

#### Scenario: Back to top

- **GIVEN** the page is scrolled down past 400px
- **WHEN** the user presses the back-to-top button
- **THEN** the page SHALL scroll to the top smoothly

#### Scenario: Cookie banner

- **GIVEN** the page is rendered without a stored consent choice
- **WHEN** the user presses "Accept All" or "Decline"
- **THEN** the banner SHALL dismiss and the choice SHALL persist in
  `window.localStorage['moda-cookie-consent']`
- **AND** the banner SHALL stay hidden when a choice is already stored

#### Scenario: Scroll reveal

- **GIVEN** a Reveal-wrapped section is rendered
- **WHEN** the observed element intersects the viewport
- **THEN** the wrapper SHALL transition to visible and disconnect its
  observer
- **AND** when `IntersectionObserver` is unavailable (jsdom) the content
  SHALL be visible immediately

#### Scenario: Full page render

- **GIVEN** the Moda app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the announcement bar and header in the
  banner-adjacent chrome, all sections in the main landmark, and the
  footer in the contentinfo landmark
- **AND** the document title SHALL be "Moda — Fashion & Lifestyle" via
  the `metadata` export of `src/app/layout.tsx`
- **AND** sections SHALL render in the exact order: Announcement →
  Header → Hero → Trust bar → Featured Products → Shop by Category →
  New Arrivals → Season Sale → Testimonials → Newsletter → Footer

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
under `apps/moda/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata,
static export and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/moda/` (source, configs and `out/`) is
  inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

The React twin at `/root/free-react-templates/apps/moda` is the primary
reference; the following conversions are the only permitted deviations:

1. `document.title` effect in `App.tsx` → the `metadata` export in
   `src/app/layout.tsx` (static export has no runtime document-title
   effect; the title is asserted via `metadata` in `layout.test.tsx`).
2. The twin's unguarded `window.localStorage` `useState` initializers
   (Navbar `moda-dark`, CookieBanner `moda-cookie-consent`) → guarded
   with `typeof window !== 'undefined' && …` — the static-export
   prerender runs in Node where `window` does not exist. Browser
   behaviour (restore the persisted preference) is unchanged.
3. `src/App.tsx` + `src/main.tsx` → `src/app/page.tsx` +
   `src/app/layout.tsx`; the skip link + `<main id="main">` move into
   `page.tsx`.
4. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (`../..` + `../../../../packages/ui/src`).
5. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui`.
6. `'use client'` on exactly the seven hook/state components: Navbar,
   Reveal, SeasonSale (the `Countdown` timer), Newsletter, Footer,
   CookieBanner, BackToTop. AnnouncementBar, Hero, TrustBar,
   FeaturedProducts, Categories, NewArrivals and Testimonials stay
   server components (they import the client `Reveal`, which is a legal
   server→client boundary).
7. No `next/navigation` / `next/link` needed — every link is a plain
   anchor (`#featured`, `#categories`, …, inert `#` placeholders).
8. `App.test.tsx` → `src/app/page.test.tsx` (landmarks, section order,
   skip link, h2 sequence, Component Dock credit; the title moves to
   `layout.test.tsx`) + `src/app/layout.test.tsx` (children, `metadata`
   title/description, font link, `lang="en"`).
9. The Navbar and CookieBanner tests keep the twin's `localStorage`
   clears; `page.test.tsx` clears `localStorage` and the root `.dark`
   class per render for determinism.
10. `src/test/setup.ts` is jest-dom plus the twin's in-memory Storage
    polyfill (jsdom 30 removed `localStorage`, which the persistence and
    cookie tests exercise).
11. Test-only: `Reveal`'s delay is asserted on the inline
    `style.transitionDelay` (`'200ms'`) because jsdom's computed style
    normalizes `200ms` → `0.2s` (the ported `toHaveStyle` fails on a
    false mismatch), and `Newsletter`'s test email is
    `reader@example.com` (provenance: the twin's example domain carried
    the source template's name).

## Verification checklist

- [ ] `bash scripts/verify-app.sh moda` (typecheck + lint + vitest 100%
      coverage + static-export build) passes
- [ ] Sections render in the exact order: Announcement → Header → Hero →
      Trust bar → Featured Products → Shop by Category → New Arrivals →
      Season Sale → Testimonials → Newsletter → Footer (then
      CookieBanner + BackToTop)
- [ ] Design tokens match the reference: fuchsia `#C026D3` primary,
      orange `#F97316` accent, gray scale, Outfit + Inter via one Google
      Fonts link, `rounded-lg` CTAs, `aspect-[3/4]` product images
- [ ] Countdown ticks down client-side; newsletter forms validate email
      with inline error/success states; dark mode persists via
      `localStorage`
- [ ] Images are picsum placeholders (never copied assets); logo
      recreated as text; icons from lucide-react; payment chips as text
      chips, no new dependencies
- [ ] `apps/moda` package registered in `package-lock.json`
      (`grep -c "free-nextjs-templates/moda" package-lock.json`)
- [ ] TEMPLATES.md Shopper items (Astro, Ecommerce, Tailwind Css)
      flipped to `[x]`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit message
