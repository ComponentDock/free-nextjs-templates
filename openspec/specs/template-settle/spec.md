# Template: Settle (Furniture E-commerce Shop)

## Purpose

Settle is a single-page furniture-and-accessories e-commerce shop template in
the free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Aranoz" design (source: https://colorlib.com/wp/template/aranoz/), built
under a DIFFERENT name (**Settle** — furniture-store wordplay, single lowercase
word) per the monorepo naming mandate (never reuse the ColorLib source name),
with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

The original is a clean light shop page with coral-pink accents on a pale
cyan hero: a split hero slider ("Wood & Cloth Sofa" + BUY NOW), a Featured
Category row of four image cards, a 12-item product grid ("awesome shop"), a
"Weekly Sale on 60% Off All Products" offer band, a Best Sellers row, a "Join
Our Newsletter" subscribe band, a client-logo strip, and a five-column footer.
Settle recreates that structure section-for-section with matching layout,
colors, typography, and content types (no ColorLib assets copied).

> NAMING NOTE: the ColorLib source name "Aranoz" / slug `aranoz` is FORBIDDEN
> as the app name. **Settle** is the new name — single lowercase word, no
> collision with `apps/`, `openspec/specs/` or TEMPLATES.md. Source slug +
> preview URL are recorded below.

## Design reference (replication findings)

- **Original:** ColorLib "Aranoz" — free furniture e-commerce website
  template. Categories in TEMPLATES.md: **Bootstrap (343)**, **Business
  (949)** and **Ecommerce (1644)** — THREE `- [ ] **Aranoz**` duplicate rows,
  all pointing at
  https://colorlib.com/wp/template/aranoz/ (claim flips line 343 `[~]` early;
  all three flip `[x]` together at bookkeeping — same duplicate-row pattern as
  `palate`/`canvas`).
- **Live preview DOM analyzed (verified in the React pipeline):** the
  official preview `https://preview.colorlib.com/theme/aranoz/` (HTTP 200) +
  stylesheet `css/style.css` (205KB). The rendered DOM is the reference; the
  TEMPLATES.md screenshot (`aranoz-free-template.jpg`) confirms the visual
  design (pale cyan hero, white sections, coral-pink buttons, Poppins sans
  typography, floating sofa product render).
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#ff3368** (coral-pink — primary buttons, hovers).
  - Hero background: **#ecfdff** (pale cyan); feature cards `#f8fbff`; light
    section backgrounds `#f9f9ff`.
  - Gradient accent (btn_1 icon / btn_2):
    `linear-gradient(16deg, #ff005a 0%, #ff5d2d 64%, #ffba00 100%)`.
  - Dark text **#2a2a2a**/**#333**; body gray **#797979**/**#777777**.
  - Font: **Poppins** (sans-serif) for everything.
  - Buttons: `btn_2` — #ff3368 bg, white text, radius 5px; product cards
    radius 5px, hover lift.
- **Section order (1:1):**
  1. Header: "Settle" brand + nav (Home) + dark-mode toggle + right icons
     search / wishlist / cart (repo-standard Navbar chrome).
  2. Hero slider (`banner_part`, bg `#ecfdff`): 4 slides — "Wood & Cloth
     Sofa" / "Cloth & Wood Sofa" alternating — lorem lead + "Buy Now"
     ButtonLink; seeded sofa product image right; prev/next controls
     (wrap-around).
  3. Featured Category: h2 "Featured Category" + 4 image cards (bg
     `#f8fbff`, ~380px tall): "Premium Quality" / "Latest Foam Sofa" /
     "Modern Lighting" / "Cozy Bedding", each with "Explore Now".
  4. Product list: h2 "awesome shop" + "shop" link; 12 product cards —
     seeded image + name + "$150.00" + "+ Add to cart" with heart icon.
  5. Offer band: split — offer image + "Weekly Sale on 60% Off All Products"
     - "Book Now" pink button.
  6. Best Sellers: h2 "Best Sellers" + "shop" link; 4 product cards.
  7. Subscribe band (background image + `bg-brand/80` overlay): h2 "Join Our
     Newsletter" + h3 "Subscribe to get Updated with new offers" + email input
     - "Subscribe Now" (validation + success state).
  8. Client logos: row of 5 grayscale text wordmarks (Google, InVision, Nike,
     Microsoft, Airbnb).
  9. Footer: 5 columns — Top Products / Quick Links / Features (same links
     as Quick Links — keep the duplication) / Resources / Newsletter (blurb +
     email input + "Subscribe") + copyright bar + social links (GitHub, X,
     LinkedIn inline-SVG glyphs) + Component Dock credit band.
- **Recreation decisions (governed by the React twin):** repo-standard Navbar
  (site name, Home link, dark-mode toggle) + Footer chrome; hero = pale cyan
  split with seeded picsum sofa image + headline slider + "Buy Now"
  ButtonLink; product grids = seeded picsum images, "$150.00" pricing;
  all images picsum-seeded (`picsum.photos/seed/settle-N/w/h`); Poppins via
  Google Fonts `<link>` in the root layout.
- **React twin (PRIMARY reference):**
  `/root/free-react-templates/apps/settle` — its `App.tsx` section tree and
  `data.ts` copy are ported 1:1 (see port deltas below).

Settle lives in `apps/settle` and uses shared components from `packages/ui`
(Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Settle", a
"Home" link, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Settle page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Settle" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero slider

The system SHALL render a full-width hero with a pale-cyan background, a
level-1 headline about a sofa, a call-to-action button, and a product image.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a level-1 headline (e.g. "Wood & Cloth Sofa")
- **AND** it SHALL show a "Buy Now" call-to-action button
- **AND** it SHALL show a product image

#### Scenario: Hero slider navigation

- **GIVEN** the hero slider is displayed
- **WHEN** the user activates the next/previous controls
- **THEN** the headline SHALL cycle through the slide set (e.g. "Wood & Cloth Sofa", "Cloth & Wood Sofa")
- **AND** the controls SHALL wrap around at both ends of the slide set

### Requirement: Featured categories

The system SHALL render a "Featured Category" section with at least four
image cards, each with a title and an explore link.

#### Scenario: Category cards

- **GIVEN** the page is rendered
- **WHEN** the featured category section is displayed
- **THEN** it SHALL show the heading "Featured Category"
- **AND** it SHALL render four category cards (e.g. "Premium Quality", "Latest Foam Sofa") each with an "Explore Now" link

### Requirement: Product grid

The system SHALL render a product section with a heading, a shop link, and
product cards showing a name, price, and an add-to-cart action.

#### Scenario: Product list

- **GIVEN** the page is rendered
- **WHEN** the product list section is displayed
- **THEN** it SHALL show the heading "awesome shop"
- **AND** it SHALL render product cards, each showing a product name (e.g. "Quartz Belt Watch"), a price (e.g. "$150.00"), and an "+ Add to cart" action

### Requirement: Offer band

The system SHALL render a split offer band with an image, a sale headline,
and a book-now button.

#### Scenario: Offer band content

- **GIVEN** the page is rendered
- **WHEN** the offer band is displayed
- **THEN** it SHALL show the headline "Weekly Sale on 60% Off All Products"
- **AND** it SHALL show a "Book Now" button

### Requirement: Best sellers

The system SHALL render a "Best Sellers" product section with at least four
product cards.

#### Scenario: Best sellers content

- **GIVEN** the page is rendered
- **WHEN** the best sellers section is displayed
- **THEN** it SHALL show the heading "Best Sellers"
- **AND** it SHALL render at least four product cards with name and price

### Requirement: Newsletter subscribe

The system SHALL render a subscribe band with a heading, supporting copy,
and a subscribe form with validation.

#### Scenario: Subscribe content

- **GIVEN** the page is rendered
- **WHEN** the subscribe section is displayed
- **THEN** it SHALL show the heading "Subscribe to get Updated with new offers"
- **AND** it SHALL show a subscribe button

#### Scenario: Subscribe validation

- **GIVEN** the subscribe form is displayed
- **WHEN** the user submits an invalid email address
- **THEN** the form SHALL show an error message
- **WHEN** the user submits a valid email address
- **THEN** the form SHALL show a success message and replace the form

### Requirement: Client logos

The system SHALL render a client-logo strip with at least four placeholder
logo marks (recreated as muted gray text wordmarks, no copied logo assets).

#### Scenario: Logo strip

- **GIVEN** the page is rendered
- **WHEN** the client logo strip is displayed
- **THEN** it SHALL render at least four client wordmarks (e.g. "Google", "Airbnb")

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form, and
social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (e.g. Top Products, Quick Links, Features, Resources)
- **AND** it SHALL show a newsletter form (e.g. "Newsletter" with subscribe input)
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

#### Scenario: Footer newsletter validation

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user submits an invalid email address
- **THEN** the form SHALL show an error message
- **WHEN** the user submits a valid email address
- **THEN** the form SHALL show a success message and replace the form

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Settle app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Settle — Furniture Shop Template"

#### Scenario: Metadata and language

- **GIVEN** the app's root layout is rendered
- **WHEN** the document metadata is inspected
- **THEN** the title SHALL be "Settle — Furniture Shop Template"
- **AND** the description SHALL mention Settle and Next.js
- **AND** the document language SHALL be "en"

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
`apps/settle/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/settle/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

1. `index.html` `<title>`/description → `metadata` export in
   `src/app/layout.tsx` (static export has no runtime `document.title`);
   `App.test.tsx`'s title assertions → `layout.test.tsx`.
2. `index.html` Google Fonts `<link>` (preconnect ×2 + one stylesheet for
   `Poppins:wght@300;400;500;600;700`, `display=swap`) → the root layout
   `<head>` (same URL shape).
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
   explicit `@source '../..'` + `@source '../../../../packages/ui/src'` +
   the class-based `@custom-variant dark` + the `@theme` tokens ported
   1:1); `main.tsx`/`#root` → the App Router `layout.tsx`/`page.tsx` tree.
4. `App.tsx` → `src/app/page.tsx`, a **server component**; section order
   unchanged (8 `<main>` sections + Navbar + Footer).
5. **`'use client'` on exactly 4 files** — `Navbar.tsx` (dark-mode state +
   document-root effect), `HeroSlider.tsx` (active slide index),
   `SubscribeBand.tsx` (form state), `Footer.tsx` (newsletter state). The
   other 6 components (FeaturedCategories, ProductGrid, ProductCard,
   OfferBand, ClientLogos, BrandIcon), `page` and `layout` stay server
   components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`ButtonLink`
   in HeroSlider/OfferBand, `Button` in SubscribeBand, `cn` in ProductCard).
7. All 10 component tests port with the import-path swap only;
   `App.test.tsx`'s section-order assertions → `page.test.tsx`,
   title/font/lang → `layout.test.tsx`.
8. Vitest config uses the app-level `oxc: { jsx: { runtime: 'automatic' } }`
   override (the tsconfig's `"jsx": "preserve"` is required by Next.js).
9. Plain `<img>` tags kept (static export, `images.unoptimized`) — no
   next/image migration; hash links (`#home`, `#shop`, `#footer`) stay
   plain anchors (no next/link targets on a one-pager).
10. **No copy deltas:** the twin already rebrands everything to "Settle"
    (brand, "© Settle. All rights reserved.", no source credit line) — the
    port ships the twin's copy 1:1.
11. No react-router, no `import.meta.env`, no Vite plugin.
12. No deploy config: demo URL for this app is undecided (open decision in
    PIPELINE.md); TEMPLATES.md keeps the existing `react demo` link only.

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-settle`
- [x] `bash scripts/verify-app.sh settle` passes (typecheck + lint + vitest
      100% coverage + static-export build)
- [x] Sections in order (1:1 with the reference): sticky white navbar
      (brand + Home + dark toggle + search/wishlist/cart icons) → pale-cyan
      `#ecfdff` split hero (H1 headline slider + lead + "Buy Now" + seeded
      sofa image + prev/next) → Featured Category (4 `#f8fbff` image cards + "Explore Now") → "awesome shop" grid (12 cards) → offer band
      (`bg-mist`, sale headline + "Book Now") → Best Sellers (4 cards) →
      subscribe band (seeded bg image + `bg-brand/80` overlay + form) →
      client wordmarks (5) → white footer (4 link columns + Newsletter form + socials + copyright + Component Dock credit)
- [x] Brand colors in `@theme`, used via Tailwind classes: `#ff3368`
      (brand), `#ecfdff` (hero), `#f8fbff` (paper), `#f9f9ff` (mist),
      `#2a2a2a` (ink), `#797979` (body), primary-400..800 pink scale for
      the shared Button palette
- [x] Font via Google Fonts `<link>` in the root layout: Poppins
      300–700; title "Settle — Furniture Shop Template" via `metadata`
- [x] Dark-mode toggle flips `.dark` on `<html>` (class-based
      `@custom-variant`); hero slider wraps at both ends; subscribe + footer
      newsletter validate email and swap to a success message
- [x] Placeholder images = seeded picsum (`settle-h1..h4`, `settle-c1..c4`,
      `settle-p1..p12`, `settle-b1..b4`, `settle-offer`,
      `settle-subscribe`); client logos = gray text wordmarks; icons from
      lucide-react (`Moon`, `Sun`, `Search`, `Heart`, `ShoppingCart`,
      `ChevronLeft`, `ChevronRight`) + inline-SVG brand glyphs (GitHub, X,
      LinkedIn) — no copied assets
- [x] Source quirks kept: the 12 product cards share the "$150.00" price
      (reference repeats one card 12×, recreated with 12 distinct names);
      footer "Features" duplicates "Quick Links"
- [x] Apps MUST import shared helpers from `packages/ui` (`ButtonLink`,
      `Button`, `cn`)
- [x] TEMPLATES.md ALL THREE "Aranoz" rows → `[x]` at bookkeeping (claim row
      line 343 Bootstrap early; rows 949 Business and 1644 Ecommerce flip at
      ship); README status counts regenerated
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
