# Template: Fade (Barbershop Template)

## Purpose

Fade is a single-page barbershop landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Barberkraft" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router + React
19 + Tailwind CSS 4 + TypeScript, statically exported.

## Design reference (replication findings)

- **Original:** ColorLib "Barberkraft" — barbershop template
  (source: https://colorlib.com/wp/template/barberkraft/).
- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/fade`, ported section-for-section (same
  layout, copy, colors, fonts, responsive behaviour); Vite-specific code
  (`index.html` entry, runtime `document.title` effect) → Next App Router
  conventions (`app/layout.tsx` metadata + `<link>` fonts).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`barberkraft-template.jpg`) and the live preview
  https://preview.colorlib.com/theme/barberkraft/.
- **Section order (1:1):** Navbar (sticky: scissors "F" tile + "Fade"
  wordmark → `#home`, About → `#home` / Services → `#services` / Barbers →
  `#team` / Pricing → `#faq` / Blog → `#contact` / Contact → `#contact`,
  "Book Now" pill button → `#contact`, dark-mode toggle) → Hero (`#home`:
  "Brooklyn's premier barbershop" badge, level-1 "Crafting Style, Building
  Confidence", blurb, "Book Appointment" → `#contact` + "Call (555)
  741-2580" `tel:` link) → Services (`#services`: "Our Service Menu" +
  category filter pills All / Haircuts / Beard / Coloring / Kids + 11
  service cards with duration, blurb and price) → Team (`#team`: "Meet Your
  Barbers" + 3 barber cards with seeded portraits) → Why Us (`#why-us`:
  heading + 4 feature cards) → Results (`#results`: "See the Difference" +
  2 transformation figures with seeded images) → Testimonials
  (`#testimonials`: "What Our Clients Say" + 4 quote cards) → CTA band
  (id-less, aria-label "Call to action": "Ready for Your Best Cut Yet?" +
  2 buttons) → FAQ (`#faq`: "Frequently Asked Questions" + 5-question
  accordion, closed initially) → Contact (`#contact`: "Get In Touch" +
  validated form with Full Name / Email Address / Phone Number / Service
  Needed select / Message textarea + "Send Message" + 4 info cards) →
  Footer (brand blurb, Services / Info / Shop / Contact Us columns,
  GitHub / X / LinkedIn socials, copyright bar, Component Dock credit).
- **Design tokens:** light theme with gray neutrals and **amber** accents
  (accent scale in `@theme`: `#fbbf24` 400, `#f59e0b` 500, `#d97706` 600,
  `#b45309` 700), class-based dark mode toggled on `<html>`; font **Space
  Grotesk** 300–700 via Google Fonts `<link>` in the root layout; pill
  filter buttons, rounded cards, amber solid buttons with dark text.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/fade-marcus|jake|tony/600/700`,
  `fade-result-1|2/800/500`); icons → lucide-react (brand icons GitHub/X/
  LinkedIn → inline SVGs); title via the `metadata` export instead of a
  runtime `document.title` effect; brand name "Barberkraft" → "Fade" and the
  contact addresses rebranded to `fadebarber.com`. No asset/CSS/font-file
  copying.

Fade lives in `apps/fade` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Design tokens

- `@theme` amber accent scale: `#fffbeb 50 / #fef3c7 100 / #fde68a 200 /
#fcd34d 300 / #fbbf24 400 / #f59e0b 500 / #d97706 600 / #b45309 700 /
#92400e 800 / #78350f 900`.
- Named surfaces: `paper #f9fafb`, `ink #111827`, `body #6b7280`, `muted
#9ca3af`, `night #030712`, `carbon #111827`, `slate #1f2937`.
- Dark surfaces: gray-950 (`#030712`) footer, gray-900 (`#111827`) hero /
  CTA bands, gray-800 (`#1f2937`) cards, gray-700 (`#374151`) borders.
- `@custom-variant dark (&:where(.dark, .dark *))` — class-based dark mode.
- `--font-sans: 'Space Grotesk'` (Google Fonts `<link>` in the layout).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Fade",
anchor links to the page's sections, a "Book Now" button, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Fade page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Fade" and links to About,
  Services, Barbers, Pricing, Blog, and Contact
- **AND** the navbar SHALL show a "Book Now" button
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** unmounting the navbar SHALL remove the `.dark` class again

### Requirement: Hero section

The system SHALL render a full-width dark hero with a headline, a blurb, and
two call-to-action buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading with the text "Crafting Style,
  Building Confidence"
- **AND** it SHALL show a blurb about the barbershop
- **AND** it SHALL show a "Book Appointment" button and a "Call (555)
  741-2580" link

### Requirement: Services section

The system SHALL render a services section with a heading, category filter
buttons, and service cards grouped by category.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Our Service Menu"
- **AND** it SHALL show filter buttons for All, Haircuts, Beard, Coloring,
  and Kids
- **AND** it SHALL show service cards with names, durations, blurbs, and
  prices (e.g. Classic Haircut $35, Skin Fade $40, Buzz Cut $25, Long Hair
  Cut $45, Beard Trim $25, Hot Towel Shave $45, Beard Design $35, Grey
  Blending $50, Full Color $75, Kids Haircut $25, Teen Cut $30)

#### Scenario: Service category filtering

- **GIVEN** the services section is displayed
- **WHEN** the user activates the "Beard" filter
- **THEN** the section SHALL show only services in the Beard category

### Requirement: Team section

The system SHALL render a team section with a heading and at least three
barber profile cards.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL contain a heading "Meet Your Barbers"
- **AND** it SHALL show at least three barber cards with names (Marcus
  Johnson, Jake Rivera, Tony Chen) and roles

### Requirement: Why Us section

The system SHALL render a "why choose us" section with a heading and four
feature cards.

#### Scenario: Why Us content

- **GIVEN** the page is rendered
- **WHEN** the why-us section is displayed
- **THEN** it SHALL contain a heading "The Fade Difference"
- **AND** it SHALL show feature cards titled Master Craftsmanship, Premium
  Products, Easy Online Booking, and The Right Atmosphere

### Requirement: Results section

The system SHALL render a results section with a heading and at least two
transformation cards.

#### Scenario: Results content

- **GIVEN** the page is rendered
- **WHEN** the results section is displayed
- **THEN** it SHALL contain a heading "See the Difference"
- **AND** it SHALL show at least two transformation cards with captions

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and at least
three quote cards.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Clients Say"
- **AND** it SHALL show at least three client quotes with names

### Requirement: CTA band

The system SHALL render a dark call-to-action band with a headline and two
buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Ready for Your Best Cut Yet?"
- **AND** it SHALL show a "Book Now" button and a "Call (555) 741-2580"
  link

### Requirement: FAQ section

The system SHALL render an FAQ section with a heading and at least four
expandable questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show at least four question buttons

#### Scenario: FAQ expand/collapse

- **GIVEN** the FAQ section is displayed
- **WHEN** the user activates a question button
- **THEN** the answer SHALL be revealed
- **AND** activating it again SHALL hide the answer

### Requirement: Contact section

The system SHALL render a contact section with a validated form and contact
detail cards.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Get In Touch"
- **AND** it SHALL show a form with Full Name, Email Address, Phone Number,
  Service Needed, and Message fields
- **AND** it SHALL show contact cards (Visit Us, Call Us, Email Us, Shop
  Hours)

#### Scenario: Contact form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits the form with an empty name, an invalid email,
  and no service selected
- **THEN** inline error messages SHALL be shown for the invalid fields

#### Scenario: Contact form success

- **GIVEN** the contact form is displayed
- **WHEN** the user fills every required field with valid values and
  submits
- **THEN** a success message SHALL be shown in place of the form

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Services, Info, Shop, Contact Us)
- **AND** it SHALL show social links (GitHub, X, LinkedIn)
- **AND** it SHALL show a copyright line

### Requirement: Document metadata

The system SHALL declare the document metadata in the App Router root
layout: the title "Fade — Astro Template" and the Space Grotesk stylesheet
loaded from Google Fonts via a `<link>` element.

#### Scenario: Title and fonts

- **GIVEN** the Fade app is rendered
- **WHEN** the root layout is evaluated
- **THEN** `metadata.title` SHALL be "Fade — Astro Template"
- **AND** the layout SHALL render a Google Fonts `<link>` for Space Grotesk
  with weights 300–700 and `display=swap`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark,
section ids in the reference order, and a document title.

#### Scenario: Full page render

- **GIVEN** the Fade app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the section ids in `main` SHALL be in reference order:
  `home`, `services`, `team`, `why-us`, `results`, `testimonials`,
  `null` (CTA band), `faq`, `contact`

#### Scenario: Heading levels

- **GIVEN** the Fade page is rendered
- **WHEN** the headings are collected
- **THEN** there SHALL be exactly one level-1 heading (the hero headline),
  eight level-2 headings (Services, Team, Why Us, Results, Testimonials,
  CTA, FAQ, Contact) and thirty-three level-3 headings (11 service cards +
  3 barbers + 4 features + 2 results + 5 FAQ questions + 4 contact cards +
  4 footer columns)

#### Scenario: Anchor sweep

- **GIVEN** the Fade page is rendered
- **WHEN** every `href^="#"` anchor on the page is inspected
- **THEN** each anchor SHALL resolve to an element id on the page
- **AND** the dangling-anchor set SHALL be empty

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
`apps/fade/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/fade/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `bash scripts/verify-app.sh fade` passes (typecheck, lint, 100%
      coverage, build)
- [x] `npm run spec:validate` passes
- [x] Navigation bar — site name "Fade", section links, "Book Now" button,
      dark toggle (both directions + unmount cleanup)
- [x] Hero — level-1 heading "Crafting Style, Building Confidence", blurb,
      "Book Appointment" + "Call (555) 741-2580" CTAs
- [x] Services section — heading "Our Service Menu" + 5 category filters +
      11 service cards with prices, filterable
- [x] Team section — heading "Meet Your Barbers" + 3 barber cards with
      names and roles
- [x] Why Us section — heading "The Fade Difference" + 4 feature cards
- [x] Results section — heading "See the Difference" + 2 transformation
      cards
- [x] Testimonials section — heading "What Our Clients Say" + 4 quote cards
- [x] CTA band — heading "Ready for Your Best Cut Yet?" + 2 links
- [x] FAQ section — heading + 5 questions, closed initially, toggle
      expand/collapse
- [x] Contact section — heading "Get In Touch" + 5 form fields + validation + success message + 4 info cards
- [x] Footer — 4 columns (Services, Info, Shop, Contact Us), socials,
      copyright line
- [x] Document metadata — title "Fade — Astro Template" + Space Grotesk
      `<link>` font
- [x] Page composition — landmarks, section ids in reference order,
      heading counts 1/8/33, anchor sweep with an empty dangling set
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
