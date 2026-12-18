# Template: Freightly (Logistics / Freight Landing Template)

## Purpose

Freightly is a single-page logistics landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Logitrans" website template design
(source: https://colorlib.com/wp/template/logitrans/), built under a
DIFFERENT name (Freightly — freight + -ly) per the monorepo naming mandate,
with the monorepo stack: Next.js App Router (static export
`output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript (strict), 100%
test coverage. The React/Vite twin that this app ports section-for-section
lives at `/root/free-react-templates/apps/freightly`.

## Design reference (replication findings)

- **Original:** ColorLib "Logitrans" — logistics / freight / shipping
  company website template (source: https://colorlib.com/wp/template/logitrans/).
- **Screenshot:** the TEMPLATES.md preview
  (`logitrans-template-1770211309698.jpg`) — dark blue logistics hero with
  a shipment-tracking widget, blue (`#3b82f6`) primary with amber
  (`#f59e0b`) accents.
- **Live preview:** `https://preview.colorlib.com/theme/logitrans/` — the
  React twin is the authoritative structure reference for this port (its
  spec records the live-DOM probe of the source design).
- **Visual design:** dark navy-blue hero and CTA bands with a faint 64px
  white grid pattern, white / gray-50 light bands, dark footer; Inter
  (400–800) via Google Fonts; pill buttons, rounded-xl icon tiles,
  rounded-2xl cards; gradient text (blue → amber) on the headline accent
  word; class-based dark mode (`.dark` on `<html>`).
- **Section order (1:1, from the React twin):**
  1. Navbar (sticky) — Truck tile + "Freight**ly**" wordmark → `#home`,
     links Services `#services` / Why Us `#why-us` / Calculator
     `#calculator` / Testimonials `#testimonials` / Contact `#contact`,
     phone `1-800-SWIFT-GO` (xl+), Moon/Sun dark toggle persisting
     `freightly-dark` (`typeof window`-guarded restore + unmount cleanup),
     "Get a Quote" pill → `#calculator` (sm+), hamburger → `#mobile-menu`
     closing on link / CTA; header gains `shadow-sm` + translucent bg when
     scrolled (`scrollY > 8`).
  2. Hero (`#home`, `from-primary-900/90 via-primary-950 to-gray-950` +
     64px grid) — H1 "Ship Anywhere, *Anytime*" (blue→amber gradient
     accent), subcopy, "Explore Services" pill → `#services` (ArrowRight),
     3 trust badges (Free tracking / Insured shipments / 24/7 support), and
     the right-hand glass **Track Your Shipment** card: input
     `#tracking-number` + "Track Package" submit (preventDefault) + "In
     Transit — Est. delivery: Tomorrow, 2:00 PM" status chip.
  3. Services (`#services`, bg-gray-50) — eyebrow "Our Services", H2
     "Complete Logistics Solutions", 6 cards (Air Freight, Ocean Freight,
     Ground Transport, Warehousing, Customs Brokerage, Express Delivery)
     each with icon tile + blurb + 3 bullets + "Get Quote" → `#calculator`.
  4. Why Us (`#why-us`, bg-white) — eyebrow "Why Choose Us", H2 "Shipping
     Made Simple", 4 cards (On-Time Delivery 98.5% / Global Network 150+ /
     Cargo Insurance 100% / 24/7 Support Always) + stats row (Active Routes
     2,847 / Deliveries Today 3,247).
  5. Calculator (`#calculator`, bg-gray-50) — eyebrow "Instant Pricing", H2
     "Calculate Your Shipping Cost", destination select (8 cities) +
     4-option radio fieldset (Economy 7–10 days ×1, Standard 3–5 days ×1.6
     "Most Popular", Express 1–2 days ×2.4, Same Day Today ×3.2; base rate
     120) + "Calculate Shipping Cost" submit → `role="status"` "Estimated
     Total" readout ($192.00 default, $288.00 on Express); no readout when
     the destination is empty.
  6. Testimonials (`#testimonials`, bg-white) — eyebrow "Testimonials", H2
     "Trusted by Industry Leaders", 3 `figure`s (Michael Chen — VP of
     Operations, TechFlow Inc.; Sarah Martinez — Import Manager, Nordica
     Retail; David Okonkwo — CEO, AfriTrade Exports) + certifications row
     (ISO 9001 Certified, IATA Member, C-TPAT, WCA Member).
  7. CTA (id-less, `from-primary-900 via-primary-950 to-gray-950` + grid) —
     H2 "Ready to Ship?", 4 bullets (Call 1-800-SWIFT-GO, Free tracking,
     No hidden fees, Cancel anytime), "Get a Quote" → `#calculator` + "Call
     1-800-SWIFT-GO" tel pill.
  8. Contact (`#contact`, bg-gray-50) — eyebrow "Contact Us", H2 "Let's
     Discuss Your Shipping Needs", 4 info cards (Phone / Email /
     Headquarters 1250 Logistics Way, Suite 500 — Chicago, IL 60601 /
     Business Hours Monday–Friday) + "Send us a message" form: Name, Email,
     Message (textarea) with per-field `role="alert"` validation (3 errors
     on empty submit) → `role="status"` "Message sent!" success panel
     greeting the sender by name.
  9. Footer (bg-gray-950) — Truck tile + "Freight**ly**" → `#home` + blurb,
     columns Services (6 service names → `#services`) / Quick Links (Get a
     Quote `#calculator`, Track Shipment `#home`, Why Choose Us `#why-us`,
     Testimonials `#testimonials`, Contact Us `#contact`) / Contact (phone,
     email, address, hours), © year Freightly + Privacy Policy / Terms of
     Service → `#home`, then the Component Dock credit line.
- **Design tokens (React twin `@theme`, measured from the reference):**
  primary blue scale `#eff6ff`…`#172554` (500 `#3b82f6`, 600 `#2563eb`);
  accent amber scale `#fffbeb`…`#78350f` (500 `#f59e0b`, 400 `#fbbf24`);
  status green `#00c758`; gray neutrals; `--font-sans: 'Inter', …`.
- **Recreation decisions:** icons → lucide-react; Inter via one Google
  Fonts `<link>` in the root layout; no photos in this design (so no picsum
  seeds); repo-standard Navbar (dark-mode toggle) + Footer chrome.

Freightly lives in `apps/freightly` and uses shared components from
`packages/ui` (`cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Freightly",
anchor links to the page's sections, a phone number, a "Get a Quote" CTA,
and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Freightly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Freightly" and links to
  Services, Why Us, Calculator, Testimonials, and Contact
- **AND** the navbar SHALL show a phone number, a "Get a Quote" button, and
  a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the preference SHALL be persisted to `freightly-dark` in
  `window.localStorage` and restored on first render via a
  `typeof window`-guarded read (static-export prerender runs in Node)
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Sticky header style

- **GIVEN** the page is rendered
- **WHEN** the user scrolls down the page past 8px
- **THEN** the header SHALL gain a translucent background with a shadow
- **AND** the scroll listener SHALL be removed when the navbar unmounts

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the hamburger button is pressed
- **THEN** the `#mobile-menu` panel SHALL open (`aria-expanded="true"`)
- **AND** choosing a section link or the "Get a Quote" CTA inside it SHALL
  close the panel again

### Requirement: Hero section

The system SHALL render a dark hero with a headline, a shipment tracking
widget, and trust badges.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Ship Anywhere, Anytime" and
  an "Explore Services" button
- **AND** it SHALL show a tracking widget with a "Track Package" button
- **AND** it SHALL show trust badges including Free tracking and 24/7
  support
- **AND** submitting the tracking form SHALL be prevented (no navigation)

### Requirement: Services section

The system SHALL render a services section with at least six service cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Complete Logistics Solutions"
- **AND** it SHALL show cards for Air Freight, Ocean Freight, Ground
  Transport, Warehousing, Customs Brokerage, and Express Delivery
- **AND** each card SHALL show a "Get Quote" link

### Requirement: Features section

The system SHALL render a "Why Us" section with at least four feature cards
and a stats row.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Shipping Made Simple"
- **AND** it SHALL show cards for On-Time Delivery, Global Network, Cargo
  Insurance, and 24/7 Support
- **AND** it SHALL show stats including Active Routes and Deliveries Today

### Requirement: Calculator section

The system SHALL render a shipping cost calculator with at least four
shipping options and a cost estimate.

#### Scenario: Calculator content

- **GIVEN** the page is rendered
- **WHEN** the calculator section is displayed
- **THEN** it SHALL contain a heading "Calculate Your Shipping Cost"
- **AND** it SHALL show shipping options including Economy, Standard (with
  a "Most Popular" hint), and Express
- **AND** it SHALL show a "Calculate Shipping Cost" button and an estimated
  total readout

#### Scenario: Estimate behavior

- **GIVEN** the calculator is displayed
- **WHEN** the form is submitted without a destination
- **THEN** no estimate readout SHALL be shown
- **AND** when a destination is chosen (Standard, the default speed) the
  estimate SHALL read $192.00 (base 120 × 1.6)
- **AND** choosing Express SHALL yield $288.00 (base 120 × 2.4)

### Requirement: Testimonials section

The system SHALL render a testimonials section with at least three quotes
and a certifications row.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Trusted by Industry Leaders"
- **AND** it SHALL show at least three testimonial quotes with names
- **AND** it SHALL show certifications including ISO 9001 Certified

### Requirement: Call to action

The system SHALL render a closing CTA with a headline and benefit bullets.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Ready to Ship?"
- **AND** it SHALL show a phone number and benefit bullets including Free
  tracking and No hidden fees

### Requirement: Contact section

The system SHALL render a contact section with four info cards and a message
form.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Let's Discuss Your Shipping Needs"
- **AND** it SHALL show Phone, Email, Headquarters, and Business Hours cards
- **AND** it SHALL show a "Send us a message" form with a "Send Message"
  button

#### Scenario: Form validation and success

- **GIVEN** the message form is displayed
- **WHEN** the user submits it empty
- **THEN** three `role="alert"` errors SHALL appear (name, email, message)
  and the form SHALL NOT be replaced
- **AND** after a valid submit the form SHALL be replaced by a
  `role="status"` panel greeting the sender by name

### Requirement: Footer

The system SHALL render a footer with link columns, contact details, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns Services, Quick Links, and Contact
- **AND** it SHALL show a copyright line with Privacy Policy and Terms of
  Service links

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main
and contentinfo landmarks, section ids in the reference order, and the
document title via the `metadata` export.

#### Scenario: Full page render

- **GIVEN** the Freightly app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  seven sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the `main` section ids SHALL be `home, services, why-us,
  calculator, testimonials, null, contact` in that order

#### Scenario: Document metadata

- **GIVEN** the app is built
- **WHEN** the static export is produced
- **THEN** the page title SHALL be "Freightly — Logistics Template" (via
  the `metadata` export — static export has no runtime `document.title`)
- **AND** the export SHALL produce `out/index.html` with no server-only
  APIs and no dynamic routes

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer. The credit is chrome, not source content: it SHALL NOT change
the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/freightly/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/freightly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `scripts/verify-app.sh freightly` green (typecheck + lint + 100%
      coverage tests + static-export build)
- [x] Section order matches the React twin 1:1 (navbar → hero → services →
      features → calculator → testimonials → cta → contact → footer)
- [x] Brand tokens in `@theme`: blue `#3b82f6` scale + amber `#f59e0b`
      scale + status green `#00c758`; Inter linked in the root layout
- [x] Shipping calculator with 4 speeds; estimate $192.00 default /
      $288.00 Express; no readout without a destination
- [x] No photos in this design — lucide-react icons only (no copied assets)
- [x] Dark-mode toggle (`freightly-dark`, `typeof window`-guarded) +
      `dark:` variants on gray bands
- [x] Document title via `metadata` export; static export produces
      `out/index.html`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
