# Template: Dapper (Barber Shop Landing)

## Purpose

Dapper is a single-page barber-shop landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the free
"Barcut" design (see TEMPLATES.md, Barber and Beauty categories), built under
the monorepo stack: Next.js App Router + static export + React 19 + Tailwind
CSS 4 + TypeScript. The recreation carries the NEW name "Dapper" (never the
source name).

The original is a light, gold-accented barber landing page: a sticky white
navbar over a photo hero ("HairStyle is a Must Try Fashion"), an about split
with a framed photo, a four-card services row, a tabbed style catalogue, a
barbers team row, a photo testimonial band, a three-package pricing row, a
four-card blog grid, and a black footer with a newsletter form. Dapper
recreates that structure section-for-section with matching layout, colors,
typography, and content types (no assets copied).

> NAMING NOTE: the source design's name is FORBIDDEN as the app name.
> **Dapper** (a sharp-dressed barber — the barber theme) is the new,
> original name — single lowercase word, no collision with `apps/`,
> `openspec/specs/` or TEMPLATES.md. Source slug + preview URL are recorded
> below.

## Design reference (replication findings)

- **Original:** "Barcut" — barber shop website template
  (source: https://colorlib.com/wp/template/barcut/). TEMPLATES.md lists it
  under **Barber (17)** (line 197) and **Beauty (28)** (line 216) — both rows
  map to this app. The recreation brands itself **Dapper**.
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/barcut/`
  (HTTP 200) + stylesheet `css/main.css`. The rendered DOM is the reference
  below; the TEMPLATES.md screenshot (`barcut-free-template.jpg`) confirms the
  visual design (light, gold accents, photo hero).
- **Design tokens extracted from `css/main.css`:**
  - Brand color: **#ba9236** (gold — primary buttons, accents, links) with a
    gradient **#ba9236 → #fdc136** on CTAs and **#9a7a2e** for hover states.
  - Text: dark charcoal (`#222222`) on white / light (`#f9f9ff`) sections,
    muted body text `#777777`.
  - Fonts: **"Playfair Display"** (serif) for headings, **"Roboto"**
    (sans-serif) for body (Google Fonts).
  - Buttons: pill-shaped gradient CTAs, dark "Order Now" buttons on
    non-featured pricing cards.
- **Recreation decisions (from the React twin, section-for-section):**
  repo-standard Navbar (Dapper. wordmark + gold dot, 8 anchors, dark toggle,
  hamburger → mobile menu) + Footer chrome; full-screen photo hero with a
  gradient CTA; about split with a gold-bordered photo and offset accent
  square; four photo service cards with gradient caption bars; a tabbed
  "Select Your Style" catalogue (Shaving / Hair Cutting / Styling /
  Coloring) beside a blurred photo; three barber cards with gradient initials
  avatars; a photo testimonial band with a five-star rating; three pricing
  packages with the middle one featured in charcoal; four blog cards with
  photo-gradient overlays and date/comment/like meta; a black footer with a
  newsletter form and inline-SVG brand socials. All images picsum-seeded,
  icons lucide-react / inline-SVG brand icons (no assets copied).

Dapper lives in `apps/dapper` and uses shared components from `packages/ui`
(ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Dapper" (gold dot accent), eight anchor links, a dark-mode toggle button,
and a hamburger that opens a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Dapper page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Dapper" linking to `#home`
- **AND** the primary navigation SHALL contain the links Home, About, Services, Barbers, Gallery, Pricing, Blog and Contact, each an in-page anchor

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode (☾ light / ☀ dark)

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered at any width
- **WHEN** the user presses the hamburger button
- **THEN** a mobile navigation SHALL open listing all eight links
- **AND** pressing a link in it SHALL close the menu

### Requirement: Hero

The system SHALL render a full-screen photo hero with a level-1 headline, a
blurb, and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the eyebrow "For All Occasion"
- **AND** it SHALL show the level-1 headline "HairStyle is a Must Try Fashion"
- **AND** its "Watch Intro Video" button SHALL link to `#about`

#### Scenario: Hero photo

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a background photo (picsum seed `dapper-hero`) with a black/50 overlay

### Requirement: About split

The system SHALL render an about section with a heading, a paragraph, a
call-to-action button, and a framed photo with an offset accent square.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "We Believe that Interior beauty Lasts Long"
- **AND** its "Learn More" button SHALL link to `#services`

#### Scenario: About photo

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show a photo (picsum seed `dapper-about`) with a gold border
- **AND** it SHALL show an offset gold-bordered accent square beside it

### Requirement: Services

The system SHALL render a "What We Can Do for You" section with four photo
service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "What We Can Do for You"
- **AND** it SHALL render the cards Stylish Hair Cutting, Quality Gel Shave, Beard Trimming and Executive Wash (seeds `dapper-service-1…4`) with gradient caption bars

### Requirement: Style catalogue

The system SHALL render a tabbed style catalogue beside a photo, with a
category tablist that switches the listed styles.

#### Scenario: Catalogue content

- **GIVEN** the page is rendered
- **WHEN** the catalogue section is displayed
- **THEN** it SHALL show the heading "Select Your Style"
- **AND** it SHALL show a photo (picsum seed `dapper-catalogue`)
- **AND** its "View Gallery..." button SHALL link to `#barbers`

#### Scenario: Tab list

- **GIVEN** the catalogue is displayed
- **WHEN** the tablist renders
- **THEN** it SHALL offer the tabs Shaving, Hair Cutting, Styling and Coloring
- **AND** Shaving SHALL be selected by default, listing Classic Wet Shave, Hot Towel Shave, Royal Shave and Beard Line Up

#### Scenario: Tab switch

- **GIVEN** the catalogue is displayed with Shaving selected
- **WHEN** the user selects the Hair Cutting tab
- **THEN** Hair Cutting SHALL become `aria-selected`
- **AND** the list SHALL show Classic Cut, Modern Fade, Textured Crop and Pompadour instead of the Shaving styles

### Requirement: Barbers

The system SHALL render a "We Have All Famous Barbers" section with three
barber cards showing initials avatars, names, and roles.

#### Scenario: Barber cards

- **GIVEN** the page is rendered
- **WHEN** the barbers section is displayed
- **THEN** it SHALL show the heading "We Have All Famous Barbers"
- **AND** it SHALL render Peter Baker (Head Hair Cut Specialist), Nancy Holmes (Spa & Makeup Specialist) and Gavin Hansen (Hair Styling Expert)
- **AND** each card SHALL show the initials PB, NH or GH in a gradient circle

### Requirement: Testimonials

The system SHALL render a photo-background testimonial band with a five-star
rating, a quote, and an author name.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonial band is displayed
- **THEN** it SHALL show a photo (picsum seed `dapper-testimonial`) with a black/70 overlay
- **AND** it SHALL show a five-star rating labelled "5 out of 5 stars"
- **AND** it SHALL quote the Mother Earth passage attributed to Fanny Spencer

### Requirement: Pricing

The system SHALL render a "Choose Your Package" section with three package
cards, each with a price, five included items, and an order button.

#### Scenario: Package cards

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Choose Your Package"
- **AND** it SHALL render Basic Hair Cut & Shave ($79.00), Premium Hair Cut & Shave ($89.00) and Luxury Hair Cut & Shave ($99.00), each with an "Order Now" button
- **AND** each card SHALL list five items (e.g. "Basic Shave")

#### Scenario: Featured package

- **GIVEN** the pricing section is displayed
- **WHEN** the cards are rendered
- **THEN** the Premium card SHALL carry the featured charcoal treatment (`bg-[#222222]`)
- **AND** the Basic and Luxury cards SHALL not

### Requirement: Blog

The system SHALL render a "Latest From Blog" section with four post cards
overlaid on photos.

#### Scenario: Post cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Latest From Blog"
- **AND** it SHALL render four posts with seeded photos (`dapper-blog-1…4`), the date "13th Dec", 15 comments and 04 likes each
- **AND** the titles SHALL be Portable Fashion for Women, The Art of a Clean Shave, Beard Care Essentials and Classic Cuts That Never Fade

### Requirement: Footer

The system SHALL render a black footer with an about column, quick links, a
newsletter form, social links, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the headings About Me, Quick Links, Newsletter and Follow Me
- **AND** the quick links SHALL mirror six of the navbar anchors (Home, About, Services, Barbers, Pricing, Blog)

#### Scenario: Newsletter form

- **GIVEN** the footer is displayed
- **WHEN** the user types an email and presses "Send"
- **THEN** the form SHALL submit without reloading the page and keep the typed value

#### Scenario: Socials and copyright

- **GIVEN** the footer is displayed
- **WHEN** it renders
- **THEN** it SHALL show the social links GitHub, X and LinkedIn as inline-SVG brand icons
- **AND** it SHALL show the copyright bar "Copyright © {year} All rights reserved | Dapper"

### Requirement: Page composition

The system SHALL compose all sections in a single page with the navbar in
the banner landmark, all sections in the main landmark, and the footer in
the contentinfo landmark, in the reference section order.

#### Scenario: Landmarks

- **GIVEN** the Dapper app is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be the banner, the sections SHALL be inside main, and the footer SHALL be the contentinfo landmark

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the section headings are listed in document order
- **THEN** they SHALL follow the reference order: HairStyle is a Must Try Fashion → We Believe that Interior beauty Lasts Long → What We Can Do for You → Select Your Style → We Have All Famous Barbers → (testimonial blockquote) → Choose Your Package → Latest From Blog

### Requirement: Document title

The system SHALL set the document title from the Next.js `metadata` export
(static export has no runtime `document.title` effect).

#### Scenario: Title via metadata

- **GIVEN** the app is built
- **WHEN** the exported page is inspected
- **THEN** the title SHALL be "Dapper — Barber Shop Template"
- **AND** `src/app/layout.tsx` SHALL export `metadata.title` and a `metadata.description` naming Dapper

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
`apps/dapper/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/dapper/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Dapper" → `#home`, eight anchors (Home, About, Services, Barbers, Gallery, Pricing, Blog, Contact), dark toggle, mobile menu opening/closing
- [x] Dark mode toggle — `.dark` toggled on `<html>`, toggle reflects ☾/☀ state
- [x] Hero — eyebrow "For All Occasion" + h1 "HairStyle is a Must Try Fashion" + "Watch Intro Video" → `#about`, photo seed `dapper-hero` + black/50 overlay
- [x] About split — "We Believe that Interior beauty Lasts Long" + "Learn More" → `#services`, photo seed `dapper-about` with gold border + offset accent square
- [x] Services — "What We Can Do for You" + four photo cards (Stylish Hair Cutting, Quality Gel Shave, Beard Trimming, Executive Wash; seeds `dapper-service-1…4`)
- [x] Style catalogue — "Select Your Style" + blurred photo seed `dapper-catalogue` + 4 tabs with default Shaving list and tab-switch behaviour + "View Gallery..." → `#barbers`
- [x] Barbers — "We Have All Famous Barbers" + Peter Baker / Nancy Holmes / Gavin Hansen with PB / NH / GH gradient initials
- [x] Testimonials — photo seed `dapper-testimonial` + black/70 + five-star "5 out of 5 stars" + Mother Earth quote + Fanny Spencer
- [x] Pricing — "Choose Your Package" + Basic $79.00 / Premium $89.00 (featured `bg-[#222222]`) / Luxury $99.00, five items each, "Order Now"
- [x] Blog — "Latest From Blog" + four cards (seeds `dapper-blog-1…4`, "13th Dec", 15 comments, 04 likes, the four titles)
- [x] Footer — About Me + Quick Links (6 anchors) + Newsletter form (Send submits without reload) + Follow Me socials (GitHub / X / LinkedIn inline-SVG) + copyright bar "… | Dapper"
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] Page composition — banner / main / contentinfo landmarks and reference section order
- [x] Document title — `metadata.title` "Dapper — Barber Shop Template" + description naming Dapper
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR

## Next.js port deltas (vs the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect → `metadata.title`
   in the layout, and the `index.html` meta description →
   `metadata.description`.
2. Playfair Display + Roboto load via `<link>` tags in the layout `<head>`
   (same Google Fonts URL as the twin) with `display=swap`.
3. All navigation is same-page anchors (`#home`, `#about`, `#services`,
   `#gallery`, `#barbers`, `#pricing`, `#blog`, `#contact`), so no
   `next/navigation` / `next/link` — plain `<a>` like the twin.
4. `'use client'` on exactly 3 components (Navbar — dark-toggle + mobile
   menu state; Catalogue — the tab state; Footer — the newsletter
   `onSubmit` handler); the other 7 components (Hero, About, Services, Team,
   Testimonials, Pricing, Blog, BrandIcon) and the page stay server
   components.
5. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source` lines
   (`../..` + `../../../../packages/ui/src`) so shared ui classes are kept;
   the `@custom-variant dark` and `@theme` tokens carry over unchanged
   (brand `#ba9236` / `#9a7a2e` / `#fdc136`, paper `#f9f9ff`, ink
   `#222222`, mist `#777777`, `primary-50…900`, Roboto for `--font-sans`
   and Playfair Display for `--font-display`).
6. The shared ui package is imported as `@free-nextjs-templates/ui`
   (twin: `@free-react-templates/ui`); no zod — the twin's newsletter form
   only prevents the default submit.
7. Title/description assertions live in `layout.test.tsx` against the
   `metadata` export, and the page-composition test lives in
   `page.test.tsx` (the twin asserted `document.title` inside
   `App.test.tsx`).
8. `src/test/setup.ts` = jest-dom only (the twin's setup is identical).
