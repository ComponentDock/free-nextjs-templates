# Template: Modish (Fashion Store)

## Purpose

Modish is a single-page fashion eCommerce landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Divisima" design (see TEMPLATES.md), built under the monorepo stack:
Next.js App Router + static export (`output: 'export'`) + React 19 +
Tailwind CSS 4 + TypeScript.

The original is a fashion store page: a top bar (logo, search, sign-in,
cart), a dark primary nav with a "New" tag on Jewelry, a two-slide product
hero carousel (denim jackets / summer dresses with rotated price badges),
a three-column feature strip (Fast Secure Payments / Premium Products /
Free & fast Delivery), a "Latest Products" six-card grid, a filterable
"Browse Top Selling Products" grid with category pills and Load More, a
"Striped Shirts" promo banner, and a footer with About / Questions /
Latest Posts / Contact widgets plus seven brand social links. Modish
recreates that structure section-for-section with matching layout, colors,
typography, and content types (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Divisima" — free fashion eCommerce website
  template (source: https://colorlib.com/wp/template/divisima/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/divisima/`
  - stylesheet `css/style.css` (Bootstrap base + custom theme). The
    rendered DOM is the reference below; the TEMPLATES.md screenshot
    (`divisima-free-template.jpg`) confirms the visual design (white/light
    sections, hot-pink accents, dark nav strip, dark footer).
- **Primary reference:** the React twin
  `/root/free-react-templates/apps/modish` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour).
- **Section order (1:1):**
  1. Navbar: white top bar — "Modish." wordmark (pink dot) → `#home`,
     role=search form ("Search on modish ...." + Search button),
     "Sign In or Create Account" → `#home`, cart link with "0" badge →
     `#top-selling`, hamburger → mobile menu; dark `bg-night` primary nav
     with Home, Women, Men, Jewelry (pink "New" tag), Shoes, Pages, Blog.
  2. Hero (`#home`): 2-slide photo carousel (autoplay every 6s, dots with
     wrap-around, "n / 2" counter), eyebrow "New Arrivals" / "Hot Deal",
     h1 "denim jackets" / "summer dresses", price badge from $29 / $45,
     "Discover" → `#latest`, "Add to Cart" → `#top-selling`.
  3. Features (`#features`): 3 columns — Fast Secure Payments (Lock),
     Premium Products (Gem, hot-pink highlighted), Free & fast Delivery
     (Truck).
  4. Latest Products (`#latest`): heading + 6 cards (Flamboyant Pink Top
     … Floral Maxi Dress) with New / ON SALE tags and hover cart +
     wishlist buttons.
  5. Top Selling (`#top-selling`): heading + 8 category pills (TOPS …
     LEGGINGS) filtering a 10-product grid (first 8 shown) with Load More.
  6. Banner (`#banner`): seeded photo band, mint "New" badge, "New
     Arrivals" eyebrow, "Striped Shirts" h2, "Shop Now" → `#latest`.
  7. Footer (`#contact`): centered "Modish." logo, About blurb + 4
     payment icons, Questions two-column links (11 items), Latest Posts
     (2 posts with dates + Read More), Contact letter rows (C. / B. / T.
     / E.), 7 brand social links, "© {year} Modish — Free React Template"
     - Component Dock credit.
- **Design tokens extracted from the twin's `@theme` (measured from the
  original `css/style.css`):**
  - Brand: **#f51167** (hot pink — buttons, tags, accents) + dark
    **#ec105a**; blush **#f96790**; body text **#414141** (`ink`),
    headings **#111111** (`coal`), footer **#282828** (`night`), light
    section bgs **#f0f0f0** (`fog`) / **#f8f8f8** (`snow`) / **#ebebeb**
    (`ash`), mint tag **#50e550**, muted **#8f8f8f** (`mist`).
  - Fonts: **"Josefin Sans"** (sans headings + body) via Google Fonts.
  - Buttons: rounded-full, uppercase tracking; hot-pink filled primary,
    white/outline hero CTAs, dark outline "Load More".
- **Recreation decisions:** port the twin's structure verbatim (top bar
  - dark nav strip, 2-slide hero with rotated price badge, feature strip,
    two product grids, promo banner, widget footer); all raster images
    picsum-seeded (`picsum.photos/seed/modish-*/w/h`); Google Fonts via
    `<link>` in the layout.

Modish lives in `apps/modish` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Top bar and navigation

The system SHALL render a white top bar with the site name "Modish", a
search form, a sign-in link, a shopping-cart link, a hamburger that opens
a mobile menu, and a dark primary navigation with seven links.

#### Scenario: Top bar content

- **GIVEN** the Modish page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Modish" linking to `#home`
- **AND** it SHALL show a `role="search"` form with the placeholder
  "Search on modish ...." and a Search submit button
- **AND** it SHALL show "Sign In or Create Account" and a cart link
  showing "0" that links to `#top-selling`

#### Scenario: Search submits without navigating

- **GIVEN** the top bar is rendered
- **WHEN** the search form is submitted
- **THEN** the page SHALL NOT navigate (the default submit is prevented)

#### Scenario: Primary nav and mobile menu

- **GIVEN** the page is rendered
- **WHEN** the primary navigation is inspected
- **THEN** it SHALL show Home, Women, Men, Jewelry, Shoes, Pages, Blog
- **AND** the Jewelry link SHALL carry a "New" tag
- **AND** pressing the hamburger SHALL open a mobile navigation with the
  same links, pressing a link SHALL close it, and pressing it again SHALL
  close it

### Requirement: Hero carousel

The system SHALL render a photo hero section with a two-slide product
carousel, a level-1 headline per slide, price badge, and two CTAs.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show the first slide's eyebrow "New Arrivals" and the
  level-1 headline "denim jackets"
- **AND** it SHALL show a "Discover" button linking to `#latest` and an
  "Add to Cart" button linking to `#top-selling`
- **AND** it SHALL show the rotated price badge "Offer: from $29" and the
  counter "Slide 1 of 2"
- **AND** each slide SHALL use a seeded background photograph

#### Scenario: Slide navigation and autoplay

- **GIVEN** the hero is displayed
- **WHEN** the user presses a slide dot
- **THEN** the carousel SHALL switch to that slide ("summer dresses" /
  "denim jackets") with its own price badge and counter
- **AND** the active dot SHALL be marked `aria-current`
- **AND** the carousel SHALL auto-advance every 6 seconds and stop when
  unmounted

### Requirement: Feature strip

The system SHALL render a three-column feature strip with the middle
column highlighted in the brand color.

#### Scenario: Feature columns

- **GIVEN** the page is rendered
- **WHEN** the feature strip is displayed
- **THEN** it SHALL show "Fast Secure Payments", "Premium Products"
  (highlighted) and "Free & fast Delivery"

### Requirement: Latest products

The system SHALL render a "Latest Products" section with six product
cards carrying names, prices, optional tags, and hover action buttons.

#### Scenario: Product grid

- **GIVEN** the page is rendered
- **WHEN** the latest products section is displayed
- **THEN** it SHALL show the heading "Latest Products"
- **AND** it SHALL render six cards (Flamboyant Pink Top, Black and White
  Stripes Dress, Ivory Lace Blouse, Vintage Denim Skirt, Cotton Poplin
  Top, Floral Maxi Dress) with their prices
- **AND** each card SHALL offer cart and wishlist buttons

#### Scenario: Product tags

- **GIVEN** the grid is rendered
- **WHEN** the tags are inspected
- **THEN** two cards SHALL show "New" and one SHALL show "ON SALE"

### Requirement: Top selling grid

The system SHALL render a "Browse Top Selling Products" section with
eight category pills that filter a ten-product grid, showing the first
eight results with a Load More button.

#### Scenario: Initial grid

- **GIVEN** the page is rendered
- **WHEN** the top selling section is displayed
- **THEN** it SHALL show the heading "Browse Top Selling Products"
- **AND** it SHALL render eight pills (TOPS, JUMPSUITS, LINGERIE, JEANS,
  DRESSES, COATS, JUMPERS, LEGGINGS)
- **AND** it SHALL show the first eight products and a "Load More" button

#### Scenario: Load more

- **GIVEN** the initial grid is shown
- **WHEN** the user presses "Load More"
- **THEN** the remaining two products (Knit Jumper, Ribbed Leggings)
  SHALL appear and the button SHALL be removed

#### Scenario: Category filter

- **GIVEN** the grid is shown
- **WHEN** the user presses a category pill
- **THEN** the pill SHALL become `aria-pressed="true"` and the grid SHALL
  show only that category's products
- **AND** the Load More button SHALL reflect the filtered result count

### Requirement: Promo banner

The system SHALL render a photo promo band with a mint "New" badge, an
eyebrow, a level-2 headline, and a Shop Now CTA.

#### Scenario: Banner content

- **GIVEN** the page is rendered
- **WHEN** the banner is displayed
- **THEN** it SHALL show the badge "New", the eyebrow "New Arrivals", the
  headline "Striped Shirts" and a "Shop Now" link to `#latest`
- **AND** it SHALL use a seeded background photograph

### Requirement: Footer

The system SHALL render a dark footer with the site name, four widget
columns, a social strip, and a copyright bar.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Modish" and an About blurb with
  four payment icons
- **AND** it SHALL show the Questions links (About Us, Track Orders,
  Returns, Jobs, Shipping, Blog, Partners, Bloggers, Support, Terms of
  Use, Press)
- **AND** it SHALL show Latest Posts ("what shoes to wear" Oct 21, 2018,
  "trends this year" Oct 10, 2018) with Read More links
- **AND** it SHALL show the contact rows C. Your Company Ltd, B. 1481
  Creekside Lane Avila Beach, T. +53 345 7953 32453, E.
  office@youremail.com

#### Scenario: Social strip and copyright

- **GIVEN** the footer is rendered
- **WHEN** the bottom of the footer is inspected
- **THEN** it SHALL show seven brand links (Instagram, Google Plus,
  Pinterest, Facebook, Twitter, YouTube, Tumblr)
- **AND** it SHALL show "© {year} Modish — Free React Template"

### Requirement: Page composition

The system SHALL compose the page so that assistive technology sees a
banner, one main landmark containing the sections in the reference order,
and a contentinfo footer.

#### Scenario: Landmarks and section order

- **GIVEN** the page is rendered
- **WHEN** the document structure is inspected
- **THEN** the navbar SHALL be inside `banner`, all sections inside `main`,
  and the footer SHALL be `contentinfo`
- **AND** the sections SHALL appear in the order Hero, Features, Latest
  Products, Top Selling, Banner

### Requirement: Document title via metadata

The system SHALL set the document title through the Next.js `metadata`
export (static export has no runtime `document.title` effect).

#### Scenario: Title

- **GIVEN** the app is built
- **WHEN** the export is inspected
- **THEN** the title SHALL be "Modish — Fashion Store"
- **AND** the meta description SHALL describe the template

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
`apps/modish/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/modish/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

Deltas from the React twin (`/root/free-react-templates/apps/modish`):

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect →
   `metadata.title`, the twin's `<meta name="description">` →
   `metadata.description` (copy kept verbatim from the twin's
   `index.html`).
2. Josefin Sans loaded via `<link>` tags in the layout `<head>` (twin's
   exact Google Fonts URL from `index.html`, `display=swap`).
3. All navigation is same-page anchors, so no `next/navigation` /
   `next/link` — plain `<a>` everywhere (wordmark, nav links, hero CTAs,
   cart, product actions, footer widget links).
4. `'use client'` on exactly 3 components (Navbar — mobile-menu state;
   Hero — slide index + autoplay interval; TopSelling — active pill +
   visible count); the other 5 are server components (Features,
   LatestProducts, Banner, Footer, social-icons).
5. The twin has no dark-mode toggle (its `dark:` classes never activate
   in the default experience) → no toggle is added; `@custom-variant dark`
   is kept so the classes compile identically.
6. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (app root + `packages/ui/src`) and the same `@theme`
   tokens (brand `#f51167` / `#ec105a`, blush `#f96790`, ink `#414141`,
   coal `#111111`, night `#282828`, fog `#f0f0f0`, snow `#f8f8f8`, ash
   `#ebebeb`, mint `#50e550`, mist `#8f8f8f`, primary scale, Josefin
   Sans font stack).
7. ui package import `@free-react-templates/ui` →
   `@free-nextjs-templates/ui`.
8. `App.test.tsx` → `page.test.tsx` (composition + section order +
   Component Dock credit) + `layout.test.tsx` (title/description asserted
   via `metadata`); component tests ported 1:1 beside their components.
9. `src/test/setup.ts` = `@testing-library/jest-dom/vitest` only (the
   twin never touches `localStorage`, so no storage polyfill).

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Top bar — the site name "Modish", the search form, sign-in link, cart link with "0" badge, hamburger mobile menu
- [x] Primary nav — seven links with the Jewelry "New" tag
- [x] Hero carousel — two seeded slides with eyebrow/level-1 headline/CTAs, price badge, dots, counter and 6s autoplay
- [x] Feature strip — three columns with "Premium Products" highlighted
- [x] Latest Products — heading, six cards with names/prices/tags and cart + wishlist buttons
- [x] Top Selling — heading, eight pills, first eight products, Load More, category filter
- [x] Promo banner — mint "New" badge, "New Arrivals" eyebrow, "Striped Shirts" headline, "Shop Now" link
- [x] Footer — site name, About / Questions / Latest Posts / Contact widgets, seven social links, copyright bar
- [x] Page composition — banner/main/contentinfo landmarks with the reference section order
- [x] Document title via `metadata`: "Modish — Fashion Store"
- [x] Title/description/fonts verified in the static export (`out/index.html`)
- [x] Clean provenance — no source-site name, domain or URL under `apps/modish/`
