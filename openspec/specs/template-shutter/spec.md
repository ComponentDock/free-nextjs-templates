# Template: Shutter (Photographer Portfolio Template)

## Purpose

Shutter is a single-page photographer portfolio landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Elena Voss" website template design (see TEMPLATES.md — THREE copies:
Astro, Photography and one further category line), built under a different
name with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/shutter` — ported section-for-section
  (layout, copy, colours, fonts, responsive behaviour), converting the
  Vite entry to the App Router (`layout.tsx` + `page.tsx`, `metadata` export
  instead of the twin's `document.title` effect).
- **Original:** ColorLib "Elena Voss" — fine-art/documentary photographer
  portfolio template (source: https://colorlib.com/wp/template/elena-voss/).
  TEMPLATES.md has **THREE copies** of this item — all three are marked
  `[x]` when done.
- **Secondary references:** the TEMPLATES.md screenshot
  (`elenavoss-template-1771943801609.jpg`, 2400×1892) and the live preview
  https://preview.colorlib.com/theme/elenavoss/. The twin was built from the
  mirror's tokens before the preview host migration; this port follows the
  twin.
- **Visual design (from screenshot + twin):** elegant, high-end
  photographer portfolio. Full-screen mountain landscape photo hero with a
  dark gradient overlay, small serif wordmark, large serif headline, and
  uppercase ghost button. Clean white/gray-50 body sections with generous
  whitespace. Warm stone (taupe) neutrals as the primary scale with a gold
  amber accent used sparingly (CTAs, quote icons, hover states). Serif
  display type (Fraunces) for headings + sans (DM Sans) for body. Uppercase,
  wide-tracked labels/links throughout. Rounded-full buttons.
- **Section order (1:1, from the twin):**
  1. Navbar: serif wordmark left; links Portfolio (`#portfolio`), About
     (`#about`), Services (`#services`), Testimonials (`#testimonials`),
     Pricing (`#`), Blog (`#`), Gallery (`#portfolio`), Contact
     (`#contact`); primary "Book a Session" outline pill (→ `#contact`);
     dark-mode toggle; mobile hamburger with the same links.
  2. Hero: full-bleed picsum mountain image with dark gradient overlay;
     H1 "Capturing Moments That Last Forever" (serif, white); sub "Fine
     art and documentary photography that tells your story with
     authenticity and grace."; ghost CTA "View Portfolio" → `#portfolio`.
  3. Stats band (`border-y border-gray-200 bg-gray-50`): 4 animated
     counters — 500+ Photo Shoots, 10+ Years Experience, 50+ Awards Won,
     99% Client Satisfaction (IntersectionObserver + rAF, 0 → value).
  4. Portfolio (`#portfolio`): H2 "Selected Work" + sub; filter tabs All /
     Weddings / Portraits / Nature / Editorial (active = accent fill);
     masonry grid of 8 cards (Golden Hour Ceremony, Studio Portrait,
     Mountain Dawn, Fashion Editorial, Coastal Vows, Environmental
     Portrait, Autumn Forest, Brand Campaign) with hover overlay revealing
     category + title; click opens a lightbox dialog (Escape/backdrop/
     close button close it).
  5. About (`#about`): H2 "About Elena"; two biography paragraphs (Vogue,
     National Geographic, Harper's Bazaar); "Awards & Recognition" list of
     4 awards.
  6. Services (`#services`): H2 "Services & Packages" + sub; 3 cards
     (Portrait Session / Wedding Coverage / Commercial) with icon chip,
     blurb, serif price, feature list and "Inquire More" link → `#contact`.
  7. Results (`#results`): eyebrow pill "Editing", H2 "The Edit Makes the
     Shot", sub, and 2 before/after comparison sliders (draggable handle at
     50%, `role="slider"`, keyboard arrow support, Before/After labels).
  8. Testimonials (`#testimonials`): H2 "Kind Words" + sub; carousel of 6
     quotes with avatar initials, prev/next round buttons and dot
     pagination (wraps at both ends, `aria-current` on the active dot).
  9. FAQ (`#faq`): H2 "Frequently Asked Questions"; 5 accordion items
     (booking, turnaround, editing style, travel, prints) with
     `aria-expanded` toggles and a rotating plus chip; only one open at a
     time.
  10. Contact (`#contact`): H2 "Let's Create Together" + sub; left contact
      panel (Call / Email / Studio details + "Call Now" and "Book a
      Session" pills); right validated form (Name, Email, Session Type,
      Preferred Date, Message) → per-field `role="alert"` errors, valid
      submit → `role="status"` success panel.
  11. Footer (dark `bg-primary-900`): serif brand + blurb, 3 inline-SVG
      socials (Instagram / X / LinkedIn), "Explore" legal links (Privacy
      Policy, Terms of Service, Style Guide), "© 2026 Shutter. All rights
      reserved.", Component Dock credit line.
  12. Extras: cookie-consent banner (Decline / Accept All), back-to-top
      floating button, class-based dark-mode toggle.
- **Design tokens (from the twin's `index.css`, Tailwind v4 `@theme`):**
  - primary (warm stone/taupe): 100 `#f5f5f4`, 200 `#e7e5e4`, 300
    `#d6d3d1`, 400 `#a8a29e`, 500 `#78716c`, 600 `#57534e`, 700
    `#44403c`, 800 `#292524`, 900 `#1c1917`.
  - accent (gold/amber): 100 `#fef3c7`, 400 `#fbbf24`, 500 `#f59e0b`,
    600 `#d97706`.
  - Fonts: **Fraunces** (display serif) + **DM Sans** (body), loaded via
    one Google Fonts `<link>` in `layout.tsx`
    (`family=Fraunces:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;600;700`),
    mapped to `--font-serif` / `--font-sans`.
  - Buttons rounded-full; primary = `bg-accent-500 text-white
    hover:bg-accent-600`; outline = `border border-primary-900
    text-primary-900 hover:bg-primary-900 hover:text-white`; hero ghost =
    `border border-white/60 … hover:bg-white hover:text-primary-900`.
  - Class-based dark variant `@custom-variant dark (&:where(.dark, .dark *))`;
    sections alternate `bg-white` / `bg-gray-50` (dark: `bg-gray-950` /
    `bg-gray-900`); footer `bg-primary-900`.
- **Recreation decisions:** nav links Pricing/Blog have no target section
  → keep as decorative `#` anchors so the navbar matches 1:1; Gallery maps
  to `#portfolio`. Photos → seeded picsum
  (`https://picsum.photos/seed/shutter-<n>/<w>/<h>`: hero 1920×1080,
  portfolio 600×900 tall / 600×600 standard, before/after pairs 800×600,
  about portrait 600×700); avatars → initial-letter circles; icons →
  lucide-react + inline SVG brand socials; no assets copied.
- **Next.js deltas vs the twin:** title/description come from the
  `metadata` export in `layout.tsx` (no `document.title` effect); interactive
  components carry `'use client'`; the page is statically exported
  (`output: 'export'`).

Shutter lives in `apps/shutter` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site wordmark,
anchor links, a primary CTA and a dark-mode toggle.

#### Scenario: Navbar content

- **GIVEN** the Shutter page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the wordmark "Shutter" on the left
- **AND** SHALL show links for Portfolio, About, Services, Testimonials,
  Pricing, Blog, Gallery and Contact
- **AND** SHALL show a "Book a Session" button on the right
- **AND** SHALL show a dark-mode toggle button

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** a collapsible menu SHALL show the same nav links
- **AND** the toggle SHALL expose the menu state via aria-expanded

### Requirement: Hero section

The system SHALL render a full-screen hero with a background image, a
serif headline, a sub-paragraph and a ghost CTA.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the headline "Capturing Moments That Last Forever"
- **AND** SHALL show the sub-paragraph about fine art and documentary
  photography
- **AND** SHALL show a "View Portfolio" button linking to the portfolio
  section
- **AND** the background image SHALL have a dark overlay for legibility

### Requirement: Stats band

The system SHALL render a stats band with four animated counters.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show four statistics: 500+ Photo Shoots, 10+ Years
  Experience, 50+ Awards Won and 99% Client Satisfaction
- **AND** each value SHALL animate from zero when scrolled into view

### Requirement: Portfolio section

The system SHALL render a "Selected Work" portfolio with filter tabs, a
masonry grid of eight photo cards and a lightbox.

#### Scenario: Portfolio content

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL show the heading "Selected Work"
- **AND** SHALL show filter tabs All, Weddings, Portraits, Nature and
  Editorial
- **AND** SHALL show eight cards: Golden Hour Ceremony, Studio Portrait,
  Mountain Dawn, Fashion Editorial, Coastal Vows, Environmental Portrait,
  Autumn Forest and Brand Campaign

#### Scenario: Filtering the grid

- **GIVEN** the portfolio grid is displayed
- **WHEN** the user activates a category tab
- **THEN** only cards of that category SHALL be visible
- **AND** the active tab SHALL be visually highlighted

#### Scenario: Lightbox

- **GIVEN** a portfolio card is displayed
- **WHEN** the user activates a card
- **THEN** a lightbox overlay SHALL open with the enlarged image
- **AND** the overlay SHALL close on request

### Requirement: About section

The system SHALL render an "About" section with a biography, a photo and
an awards list.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "About Elena"
- **AND** SHALL show at least two biography paragraphs mentioning Vogue,
  National Geographic and Harper's Bazaar
- **AND** SHALL list at least three awards including "International
  Photography Award - Gold (2024)" and "Fearless Photographer of the Year
  (2023)"

### Requirement: Services section

The system SHALL render a "Services & Packages" section with three package
cards, each with features and an inquiry link.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Services & Packages"
- **AND** SHALL show three cards titled Portrait Session, Wedding Coverage
  and Commercial
- **AND** each card SHALL show a blurb, a price, a feature list and an
  "Inquire More" link

### Requirement: Results section

The system SHALL render an "Editing" results section with two draggable
before/after comparison sliders.

#### Scenario: Results content

- **GIVEN** the page is rendered
- **WHEN** the results section is displayed
- **THEN** it SHALL show the badge "Editing" and the heading "The Edit Makes
  the Shot"
- **AND** SHALL show two before/after comparison sliders with Before/After
  labels

#### Scenario: Dragging the comparison handle

- **GIVEN** a before/after slider is displayed
- **WHEN** the user drags the handle
- **THEN** the clip position SHALL follow the pointer
- **AND** the before/after split SHALL update accordingly

### Requirement: Testimonials section

The system SHALL render a "Kind Words" carousel with at least four quotes,
navigation arrows and dot pagination.

#### Scenario: Testimonial carousel

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Kind Words"
- **AND** SHALL show a testimonial quote with an author name and role
- **AND** SHALL show previous/next controls and dot indicators

#### Scenario: Navigating slides

- **GIVEN** the testimonial carousel is displayed
- **WHEN** the user activates the next or previous control
- **THEN** the visible quote SHALL change to the adjacent slide
- **AND** the active dot SHALL reflect the current slide

### Requirement: FAQ section

The system SHALL render a "Frequently Asked Questions" accordion with five
expandable items.

#### Scenario: FAQ accordion

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL show the heading "Frequently Asked Questions"
- **AND** SHALL list five questions (booking, turnaround, editing style,
  travel, prints)

#### Scenario: Expanding an item

- **GIVEN** the FAQ accordion is displayed
- **WHEN** the user activates a question button
- **THEN** the answer SHALL expand below it
- **AND** the button SHALL reflect the open state via aria-expanded

### Requirement: Contact section

The system SHALL render a "Let's Create Together" contact section with a
validated form and contact details.

#### Scenario: Contact form

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show the heading "Let's Create Together"
- **AND** SHALL show fields for Name, Email, Session Type, Preferred Date
  and Message
- **AND** SHALL show a "Send Inquiry" submit button

#### Scenario: Submitting the form

- **GIVEN** the contact form is displayed
- **WHEN** the user submits without a valid name and email
- **THEN** per-field error messages SHALL be shown
- **AND** the submission SHALL be blocked until the form is valid

### Requirement: Footer

The system SHALL render a dark footer with brand info, social links and
legal links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand, a blurb and social icon links
- **AND** SHALL show legal links (Privacy Policy, Terms of Service, Style
  Guide)
- **AND** SHALL show a copyright line

### Requirement: Dark mode

The system SHALL support a class-based dark mode that toggles `.dark` on
the document root.

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** section backgrounds SHALL switch to the dark variants

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner, a
main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Shutter app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Shutter — Photographer Portfolio
  Template" (via the `metadata` export in `layout.tsx`)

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
`apps/shutter/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/shutter/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npx tsc --noEmit` passes for `apps/shutter`
- [ ] `npx eslint .` passes (0 errors)
- [ ] `bash scripts/verify-app.sh shutter` passes (typecheck + lint + 100%
      coverage tests + build)
- [ ] Navbar: wordmark, 8 links, "Book a Session" button, dark-mode toggle,
      mobile menu
- [ ] Hero: full-bleed image + overlay, H1, sub-paragraph, "View Portfolio"
      ghost CTA
- [ ] Stats: 4 animated counters (500+, 10+, 50+, 99%)
- [ ] Portfolio: filter tabs (All/Weddings/Portraits/Nature/Editorial), 8
      cards, lightbox
- [ ] About: biography, awards list (4)
- [ ] Services: 3 package cards with features + "Inquire More"
- [ ] Results: 2 draggable before/after sliders
- [ ] Testimonials: carousel with prev/next + dots, 6 quotes
- [ ] FAQ: 5 accordion items expand/collapse with aria-expanded
- [ ] Contact: form (Name/Email/Session Type/Preferred Date/Message) with
      validation + "Send Inquiry"
- [ ] Footer: brand, socials, legal links, copyright
- [ ] Dark mode toggles `.dark`
- [ ] Placeholder images via seeded picsum (`seed/shutter-<n>/<w>/<h>`)
- [ ] Brand stone #1c1917 + gold #f59e0b in `@theme`; Fraunces + DM Sans
      via Google Fonts `<link>`
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
