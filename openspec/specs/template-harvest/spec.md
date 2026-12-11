# Template: Harvest (Farm & Organic Shop Website)

## Purpose

Harvest is a multi-section farm and organic shop website template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
free "Farmie" design (see TEMPLATES.md), built under a different name with
the monorepo stack: Next.js App Router (static export) + React 19 + Tailwind
CSS 4 + TypeScript.

The original design is a green-and-white organic farm landing page: hero with
a hearth headline, four benefit blocks, an about/story block, a four-step
"From Farm To Your Table" process, a produce-category grid, a product grid
with a sale badge, a brand-green newsletter band, a farming-practices grid,
customer testimonials, a contact form + details, a news list, certification
badges, and a dark footer. Harvest follows the same structure and adds the
repo's standard dark-mode toggle and accessible patterns. All imagery is
recreated with seeded placeholder images (no assets copied).

## Design reference (replication findings)

- **Original:** free "Farmie" — farm & organic shop website template
  (source: https://colorlib.com/wp/template/farmie/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/harvest` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour).
- **Secondary reference:** live preview
  `https://preview.colorlib.com/theme/farmie/` and the preview screenshot in
  `TEMPLATES.md`.
- **Structure (1:1, section order):**
  1. Navbar — site name "harvest" (harv + green "est"), links: Home, About,
     Pages, Shop, News, Contact; cart link "Your Cart (2)"; dark-mode toggle.
  2. Hero (`#top`, paper background) — h2 "The hearth of the farm is the true
     center of our universe.", supporting copy, "Shop Now" and "Learn More"
     pill buttons, hero image.
  3. Benefits — four icon blocks: Best Services, Farm Experiences, 100%
     Natural, Farm Equipment.
  4. About (`#about`, paper) — h2 "Let Us Tell You Our Story", two copy
     paragraphs, "Read More" button, image.
  5. FarmToTable (`#farm-to-table`, paper) — h2 "From Farm To Your Table",
     four numbered steps: Grow, Harvest, Quality Check, Deliver.
  6. Services (`#services`) — h2 "Our Produce Is Mainstay For Us", four
     category cards with image + icon: Fruit & Vegetable, Meat & Eggs,
     Milk & Cheese, Rice & Corn.
  7. Products (`#products`, paper) — h2 "Our Product Are Highest Quality",
     four product cards with price (one discounted with a "Sale" badge and
     strikethrough price) and a "Go to Store" button.
  8. Newsletter (`#newsletter`, brand-green band) — h2 "Our Produce Is
     Mainstay For Us", email input + Subscribe button.
  9. Practices (`#practices`) — h2 "Farming Practices To Preserve Land &
     Water", six practice cards with image + icon overlay.
  10. Testimonials (`#testimonials`, paper) — h2 "What Our Customers Say",
      three quote cards with photo, name, role.
  11. Contact (`#contact`) — h2 "Get In Touch With Us" with Name, Email,
      Subject, Message form + "Send Message"; h2 "Contact Details" (address,
      phone, email).
  12. News (`#news`, paper) — h2 "From Our Farm News", four post cards with
      image, date/author meta, title, excerpt, "Read more".
  13. TrustBadges (`#badges`, paper) — h2 "Our Certifications & Guarantees",
      five badge cards: USDA Organic, Non-GMO, Fair Trade, Eco-Friendly,
      Quality Assured.
  14. Footer (dark `#303030`) — About Us + address, Quick Link, Recent News,
      Stay Connected (social icons), bottom bar with copyright and the
      Component Dock credit.
- **Design tokens extracted from the reference stylesheet:**
  - Brand color: **#77b122** (green) — primary buttons, icon chips, link
    hovers, newsletter band; hover/strong tone **#5c8a1a**.
  - On-brand muted tone: **#e8f5d5**.
  - Text/background: **#303030** (footer / dark buttons), **#f8f9fa**
    (`bg-paper` alternating sections), white sections.
  - Font: **"Karla"** (400/500/600/700/800) via Google Fonts.
- **Recreation decisions:** the repo-standard Navbar (with dark-mode toggle)
  wraps the header; sections recreated with Tailwind tokens
  (`--color-brand` = `#77b122`, green scale in `@theme`); placeholder images
  via `https://picsum.photos/seed/harvest-<n>/<w>/<h>`; icons from
  lucide-react; social icons inline SVG; no assets copied. Karla via Google
  Fonts `<link>` tags in the App Router `layout.tsx`; the document title is
  exported as App Router `metadata` (no `document.title` effect under static
  export). Interactive sections (Navbar, Newsletter, Contact) are client
  components.

Harvest lives in `apps/harvest` and uses shared components from `packages/ui`
(Button). The page composes Navbar + all sections + Footer in
`src/app/page.tsx`, statically exported via `output: 'export'`.

## Design tokens

| Token | Value | Where it is used |
| --- | --- | --- |
| `--color-brand` | `#77b122` | Primary buttons, icon chips, section link hovers, newsletter band, sale badge, news links |
| `--color-brand-muted` | `#e8f5d5` | On-brand muted tones |
| `--color-brand-strong` | `#5c8a1a` | Primary button hover |
| `--color-paper` | `#f8f9fa` | Hero, about, farm-to-table, products, testimonials, news, trust-badge backgrounds and the contact form panel |
| `--color-night` | `#303030` | Footer background, "Go to Store" and newsletter Subscribe buttons |
| `--font-sans` | Karla (400/500/600/700/800) | Whole page, via Google Fonts `<link>` in `layout.tsx` |

## Naming

- **Public name:** Harvest — a new, original name for the recreation. The
  source design's name never appears in app code, package names, hostnames or
  branding.
- **Provenance:** recreation of the "Farmie" design
  (https://colorlib.com/wp/template/farmie/). Provenance lives only in this
  spec, `TEMPLATES.md` and the commit text.

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar with the site name "harvest", links
to the main sections (Home, About, Pages, Shop, News, Contact), a cart link,
and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Harvest page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "harvest" and links to the main sections
- **AND** the navbar SHALL show a "Your Cart (2)" link and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a hero section with the headline "The hearth of the
farm is the true center of our universe.", supporting copy, and "Shop Now"
and "Learn More" calls to action.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL contain a level-2 heading matching "The hearth of the farm"
- **AND** it SHALL show a supporting paragraph, a "Shop Now" link to the products section, and a "Learn More" link to the about section

### Requirement: Benefits section

The system SHALL render a benefits section with four icon blocks: Best
Services, Farm Experiences, 100% Natural, and Farm Equipment.

#### Scenario: Benefit blocks

- **GIVEN** the page is rendered
- **WHEN** the benefits section is displayed
- **THEN** it SHALL show the four benefit headings
- **AND** each block SHALL show an icon and descriptive copy

### Requirement: About section

The system SHALL render an about section titled "Let Us Tell You Our Story"
with copy and a "Read More" button linking to the farm-to-table section.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "Let Us Tell You Our Story"
- **AND** it SHALL show an image, copy, and a "Read More" button

### Requirement: Farm-to-table section

The system SHALL render a four-step process section titled "From Farm To Your
Table" with the steps Grow, Harvest, Quality Check, and Deliver.

#### Scenario: Process steps

- **GIVEN** the page is rendered
- **WHEN** the farm-to-table section is displayed
- **THEN** it SHALL show the heading "From Farm To Your Table"
- **AND** it SHALL show the four numbered steps in order

### Requirement: Services section

The system SHALL render a produce-category section titled "Our Produce Is
Mainstay For Us" with four category cards (Fruit & Vegetable, Meat & Eggs,
Milk & Cheese, Rice & Corn), each with an image and an icon.

#### Scenario: Category cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Produce Is Mainstay For Us"
- **AND** it SHALL show the four category cards

### Requirement: Products section

The system SHALL render a product section titled "Our Product Are Highest
Quality" with four product cards showing name, price, and a "Go to Store"
button; one product SHALL carry a "Sale" badge with a strikethrough original
price.

#### Scenario: Product grid

- **GIVEN** the page is rendered
- **WHEN** the products section is displayed
- **THEN** it SHALL show the heading "Our Product Are Highest Quality"
- **AND** it SHALL show four product cards with prices and "Go to Store" links
- **AND** the discounted product SHALL show a "Sale" badge and a strikethrough price

### Requirement: Newsletter section

The system SHALL render a brand-green newsletter band with an email input and
a Subscribe button that clears the input on submit without reloading.

#### Scenario: Newsletter subscribe

- **GIVEN** the page is rendered
- **WHEN** the user enters an email and presses Subscribe
- **THEN** the form SHALL NOT navigate away
- **AND** the email input SHALL be cleared

### Requirement: Practices section

The system SHALL render a farming-practices section titled "Farming Practices
To Preserve Land & Water" with six practice cards (image + icon overlay +
copy).

#### Scenario: Practice cards

- **GIVEN** the page is rendered
- **WHEN** the practices section is displayed
- **THEN** it SHALL show the six practice headings
- **AND** it SHALL render a card for every practice

### Requirement: Testimonials section

The system SHALL render a testimonials section titled "What Our Customers
Say" with at least three quote cards (photo, name, role).

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "What Our Customers Say"
- **AND** it SHALL show at least three testimonials with photos

### Requirement: Contact section

The system SHALL render a contact section with a form (Your Name, Your Email,
Subject, Message) that resets on submit, plus contact details (address,
phone, email).

#### Scenario: Contact form

- **GIVEN** the page is rendered
- **WHEN** the user fills and submits the form
- **THEN** all fields SHALL be cleared without a page reload

#### Scenario: Contact details

- **GIVEN** the page is rendered
- **WHEN** the contact details are displayed
- **THEN** they SHALL show the address, phone number, and email address

### Requirement: News section

The system SHALL render a news section titled "From Our Farm News" with four
post cards (image, date/author meta, title, excerpt, "Read more").

#### Scenario: News posts

- **GIVEN** the page is rendered
- **WHEN** the news section is displayed
- **THEN** it SHALL show the heading "From Our Farm News"
- **AND** it SHALL show four posts each with a "Read more" link

### Requirement: Trust badges section

The system SHALL render a certifications section titled "Our Certifications &
Guarantees" with five badges: USDA Organic, Non-GMO, Fair Trade,
Eco-Friendly, and Quality Assured.

#### Scenario: Badge cards

- **GIVEN** the page is rendered
- **WHEN** the badges section is displayed
- **THEN** it SHALL show the five badge headings
- **AND** it SHALL render a card for every badge

### Requirement: Footer

The system SHALL render a footer with an About Us column (blurb + address),
Quick Link column, Recent News column, Stay Connected social links, a
copyright line, and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the About Us, Quick Link, Recent News, and Stay Connected headings
- **AND** it SHALL show the copyright line with the current year
- **AND** it SHALL render social links for Facebook, Twitter, Dribbble, and Behance

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: Page composition

The page SHALL compose the navbar in the banner landmark, all sections in
the main landmark, and the footer in the contentinfo landmark. The document
title SHALL be exported via App Router `metadata` as "Harvest — Farm &
Organic Shop Website Template", and the page SHALL load the Karla font from
Google Fonts.

#### Scenario: Composition

- **GIVEN** the page is rendered
- **WHEN** the landmarks are inspected
- **THEN** the navbar SHALL be in the banner, the sections in main, and the footer in contentinfo

#### Scenario: Document title and font

- **GIVEN** the app is built
- **WHEN** the layout metadata and head are inspected
- **THEN** `metadata.title` SHALL be "Harvest — Farm & Organic Shop Website Template"
- **AND** the head SHALL link the Karla Google Fonts stylesheet (weights 400–800)

### Requirement: Component Dock attribution

Every page of the template SHALL credit Component Dock with a link to
https://www.componentdock.com/ in the footer, branded as "Component Dock".

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/harvest/` may contain the source site's name, a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/harvest/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "harvest" and links to the main sections
- [x] Hero section — it SHALL contain a heading matching "The hearth of the farm"
- [x] Benefits section — it SHALL show Best Services, Farm Experiences, 100% Natural, Farm Equipment
- [x] About section — it SHALL show the heading "Let Us Tell You Our Story"
- [x] Farm-to-table section — it SHALL show the heading "From Farm To Your Table"
- [x] Services section — it SHALL show the heading "Our Produce Is Mainstay For Us"
- [x] Products section — it SHALL show the heading "Our Product Are Highest Quality"
- [x] Newsletter section — it SHALL show a Subscribe form that clears on submit
- [x] Practices section — it SHALL show the heading "Farming Practices To Preserve Land & Water"
- [x] Testimonials section — it SHALL show the heading "What Our Customers Say"
- [x] Contact section — it SHALL show the heading "Get In Touch With Us"
- [x] News section — it SHALL show the heading "From Our Farm News"
- [x] Trust badges section — it SHALL show the heading "Our Certifications & Guarantees"
- [x] Footer — it SHALL show the About Us, Quick Link, Recent News, and Stay Connected columns
- [x] Page composition — Navbar in banner, sections in main, Footer in contentinfo, `metadata.title` = "Harvest — Farm & Organic Shop Website Template"
