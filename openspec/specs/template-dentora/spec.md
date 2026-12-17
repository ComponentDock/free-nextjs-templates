# Template: Dentora (Astro Template)

## Purpose

Dentora is a single-page dental clinic landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Brightsmile" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router + React
19 + Tailwind CSS 4 + TypeScript, statically exported.

## Design reference (replication findings)

- **Original:** ColorLib "Brightsmile" — dental clinic template
  (source: https://colorlib.com/wp/template/brightsmile/).
- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/dentora`, ported section-for-section (same
  layout, copy, colors, fonts, responsive behaviour); Vite-specific code
  (`index.html` entry with the Google Fonts `<link>` and runtime
  `document.title` effect) → Next App Router conventions
  (`app/layout.tsx` `metadata` export + `<link>` fonts in `<head>`).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`brightsmile-template-1771943701965.jpg`) and the live preview
  https://preview.colorlib.com/theme/brightsmile/.
- **Section order (1:1):** Navbar (sticky, blur: smile-tile "Dentora" →
  `#home`, Services → `#services` / Team → `#team` / Why Us → `#why-us` /
  Testimonials → `#testimonials` / FAQ → `#faq` / Contact → `#contact`,
  "Book Appointment" pill → `#contact`, dark-mode toggle) → Hero (`#home`:
  badge "Now Accepting New Patients", level-1 "Your Smile Deserves the Best
  Care", blurb, "Book Appointment" → `#contact` + "Call (555) 234-5678" →
  `tel:`, 4-stat dl, office photo) → Stats strip (id-less, border-y: 4
  metrics) → Services (`#services`: 6 cards) → Team (`#team`: 3 dentists) →
  Why Us (`#why-us`: 4 features) → Results (`#results`: 2 before/after
  pairs) → Testimonials (`#testimonials`: carousel, 6 reviews, 5-star
  ratings, dots) → Insurance (`#insurance`: 6 plans) → Emergency CTA
  (id-less, teal gradient: "Call Now" → `tel:` + "Book Online" →
  `#contact`) → FAQ (`#faq`: 5-item accordion) → Contact (`#contact`:
  "Schedule Your Visit" booking form + 4 info cards) → Footer (dark, brand
  blurb, socials → `#home`, 4 link columns → `#home`, copyright bar +
  Component Dock credit).
- **Design tokens:** teal palette in `@theme` — primary scale
  (`#f0fdfa 50 / #ccfbf1 100 / #99f6e4 200 / #5eead4 300 / #2dd4bf 400 /
#14b8a6 500 / #0d9488 600 / #0f766e 700 / #115e59 800 / #134e4a 900`),
  star ratings `#facc15` (yellow-400), light surfaces white/`#f9fafb`, dark
  surfaces `#030712`/`#111827`/`#1f2937`, class-based dark mode toggled on
  `<html>`; font **Plus Jakarta Sans** (300–800) via Google Fonts `<link>`
  in the root layout.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/dentora-<n>/<w>/<h>`, seeds 1–8); icons →
  lucide-react (+ inline SVG brand icons Facebook/Instagram/X for socials);
  title via the `metadata` export instead of a runtime `document.title`
  effect; the demo's separate pages (About, Pricing, Blog) become in-page
  anchors (Services, Team, Why Us, Testimonials, FAQ, Contact) in the
  single-page recreation; no asset/CSS/font-file copying.

Dentora lives in `apps/dentora` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Dentora",
anchor links to the page's sections, a "Book Appointment" button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Dentora page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Dentora"
- **AND** the navbar SHALL show links to Services, Team, Why Us,
  Testimonials, FAQ, and Contact
- **AND** the navbar SHALL show a "Book Appointment" link and a dark-mode
  toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** unmounting the navbar SHALL remove the `.dark` class again

### Requirement: Hero section

The system SHALL render a full-width hero with an acceptance badge, a
level-1 headline, a blurb, two call-to-action links, a stats row, and an
office image.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the badge "Now Accepting New Patients"
- **AND** it SHALL contain a level-1 heading whose text mentions "Your
  Smile Deserves" and "the Best Care"
- **AND** it SHALL show a blurb paragraph about modern, gentle dental care
- **AND** it SHALL show "Book Appointment" and "Call (555) 234-5678" links
- **AND** it SHALL show the stats "15+ Years Experience" and "10,000+
  Happy Patients"
- **AND** it SHALL show a seeded office image

### Requirement: Stats strip

The system SHALL render a stats strip with four labeled counts.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats strip is displayed
- **THEN** it SHALL show "Happy Patients", "Years Experience", "Expert
  Dentists", and "Satisfaction Rate" labels
- **AND** each label SHALL be paired with a value (10,000+, 15+, 12, 99%)

### Requirement: Services section

The system SHALL render a services section with a heading and six service
cards, each with a title and description.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "Comprehensive Dental Care"
- **AND** it SHALL show General Dentistry, Cosmetic Dentistry, Dental
  Implants, Orthodontics, Teeth Whitening, and Emergency Care
- **AND** each service SHALL show a short description

### Requirement: Team section

The system SHALL render a team section with a heading and three dentist
cards, each with a photo, name, role, bio, and education.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL contain a heading "Meet Our Dentists"
- **AND** it SHALL show Dr. Sarah Mitchell, Dr. James Park, and Dr. Maria
  Santos
- **AND** each dentist SHALL show a role, a bio, and an education entry
- **AND** each dentist card SHALL show a seeded portrait image

### Requirement: Why Us section

The system SHALL render a "why us" section with a heading and four feature
cards.

#### Scenario: Why Us content

- **GIVEN** the page is rendered
- **WHEN** the why-us section is displayed
- **THEN** it SHALL contain a heading "Modern Care You Can Trust"
- **AND** it SHALL show Advanced Technology, Gentle Approach, Flexible
  Scheduling, and Insurance Friendly
- **AND** each feature SHALL show a short description

### Requirement: Results section

The system SHALL render a before/after results gallery with a heading and
two treatment pairs.

#### Scenario: Results content

- **GIVEN** the page is rendered
- **WHEN** the results section is displayed
- **THEN** it SHALL contain a heading "See the Difference"
- **AND** it SHALL show "Teeth Whitening" and "Cosmetic Veneers"
  treatments
- **AND** each treatment SHALL show "Before" and "After" labels over
  seeded images

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with a heading, six
reviews, star ratings, and previous/next controls with dot navigation.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Patients Say"
- **AND** it SHALL show a review with a five-star rating and a reviewer
  name
- **AND** it SHALL show "Previous testimonial" and "Next testimonial"
  controls plus six dot controls

#### Scenario: Navigating the carousel

- **GIVEN** the testimonials section is displayed
- **WHEN** the user presses the "Next testimonial" control
- **THEN** a different review SHALL be displayed
- **WHEN** the user presses the "Previous testimonial" control
- **THEN** the previous review SHALL be displayed again

#### Scenario: Dot navigation with wrap-around

- **GIVEN** the testimonials section is displayed at the first review
- **WHEN** the user presses the "Previous testimonial" control
- **THEN** the LAST review SHALL be displayed (wrap-around)
- **WHEN** the user presses a dot control
- **THEN** the review at that position SHALL be displayed

### Requirement: Insurance section

The system SHALL render an insurance section with a heading and six
accepted plan cards.

#### Scenario: Insurance content

- **GIVEN** the page is rendered
- **WHEN** the insurance section is displayed
- **THEN** it SHALL contain a heading "We Accept Most Insurance Plans"
- **AND** it SHALL show Aetna, Cigna, Delta Dental, MetLife, United
  Healthcare, and Blue Cross Blue Shield
- **AND** each plan SHALL be labeled "In-network provider"
- **AND** it SHALL show the note about contacting the clinic for other
  plans

### Requirement: Emergency CTA section

The system SHALL render a teal gradient call-to-action section with a
heading, a blurb, and two links.

#### Scenario: Emergency CTA content

- **GIVEN** the page is rendered
- **WHEN** the emergency section is displayed
- **THEN** it SHALL contain a heading mentioning "Dental Emergency"
- **AND** it SHALL show a blurb about same-day emergency appointments
- **AND** it SHALL show "Call Now" (`tel:5552345678`) and "Book Online"
  (`#contact`) links

### Requirement: FAQ section

The system SHALL render an FAQ accordion with a heading and five
questions, each expandable to reveal an answer.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show five questions, all closed initially
- **AND** it SHALL show the question "Do you accept dental insurance?"

#### Scenario: Expanding an FAQ item

- **GIVEN** the FAQ section is displayed with all items closed
- **WHEN** the user presses an FAQ question
- **THEN** its `aria-expanded` SHALL become true and the answer SHALL be
  revealed
- **AND** pressing it again SHALL hide the answer and reset
  `aria-expanded` to false

### Requirement: Contact section

The system SHALL render a "Schedule Your Visit" section with a booking
form and four contact detail cards.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Schedule Your Visit"
- **AND** the form SHALL include Full Name, Email Address, Phone Number,
  Service Needed, Preferred Date, and Message fields
- **AND** it SHALL show Visit Us, Call Us, Email Us, and Office Hours
  details

#### Scenario: Submitting an incomplete form

- **GIVEN** the contact section is displayed
- **WHEN** the user submits the form without entering a name and a valid
  email
- **THEN** the form SHALL show validation errors (name, email, service,
  message) in `role="alert"` elements
- **AND** no success message SHALL be shown

#### Scenario: Submitting a valid form

- **GIVEN** the contact section is displayed
- **WHEN** the user fills in a name, a valid email, a service, and a
  message and submits
- **THEN** a success message SHALL be displayed in a `role="status"`
  element
- **AND** the form fields SHALL be replaced by the success message

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, four link
columns, contact details, social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Dentora" and a brand blurb
- **AND** it SHALL show Services, Patient Info, Clinic, and Contact Us
  columns
- **AND** it SHALL show Facebook, Instagram, and X social links
- **AND** it SHALL show a copyright line mentioning Dentora and a "More
  templates at Component Dock" credit

### Requirement: Document metadata

The system SHALL declare the document metadata in the App Router root
layout: the title "Dentora — Astro Template" and the Plus Jakarta Sans
stylesheet loaded from Google Fonts via `<link>` elements.

#### Scenario: Title and fonts

- **GIVEN** the Dentora app is rendered
- **WHEN** the root layout is evaluated
- **THEN** `metadata.title` SHALL be "Dentora — Astro Template"
- **AND** the layout SHALL render Google Fonts `<link>` elements for Plus
  Jakarta Sans with `display=swap`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, section ids in the reference order, and a document title.

#### Scenario: Full page render

- **GIVEN** the Dentora app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the section ids in `main` SHALL be in reference order: `home`,
  `null` (stats strip), `services`, `team`, `why-us`, `results`,
  `testimonials`, `insurance`, `null` (emergency CTA), `faq`, `contact`

#### Scenario: Heading levels

- **GIVEN** the Dentora page is rendered
- **WHEN** the headings are collected
- **THEN** there SHALL be exactly one level-1 heading (the hero
  headline), nine level-2 headings (Services, Team, Why Us, Results,
  Testimonials, Insurance, Emergency CTA, FAQ, Contact), and twenty-six
  level-3 headings (6 services + 3 dentists + 4 why-us features + 5 FAQ
  questions + 4 contact cards + 4 footer columns)

#### Scenario: Anchor sweep

- **GIVEN** the Dentora page is rendered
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
`apps/dentora/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/dentora/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `bash scripts/verify-app.sh dentora` passes (typecheck, lint, 100%
      coverage, build)
- [ ] `npx openspec validate --specs` passes
- [x] Navigation bar — site name "Dentora", section links (Services, Team,
      Why Us, Testimonials, FAQ, Contact), "Book Appointment" button, dark
      toggle (both directions + unmount cleanup)
- [x] Hero — badge "Now Accepting New Patients", level-1 "Your Smile
      Deserves the Best Care", blurb, "Book Appointment" + "Call (555)
      234-5678" links, 4-stat dl, seeded office image
- [x] Stats strip — 4 labeled metrics (10,000+ / 15+ / 12 / 99%)
- [x] Services section — heading "Comprehensive Dental Care" + 6 cards
- [x] Team section — heading "Meet Our Dentists" + 3 dentists with role,
      bio, education, seeded portraits
- [x] Why Us section — heading "Modern Care You Can Trust" + 4 features
- [x] Results section — heading "See the Difference" + 2 treatments with
      Before/After labels
- [x] Testimonials section — heading "What Our Patients Say" + 6 reviews +
      5-star rows + prev/next wrap-around + 6 dots
- [x] Insurance section — heading "We Accept Most Insurance Plans" + 6
      plans labeled "In-network provider"
- [x] Emergency CTA section — heading mentioning "Dental Emergency" +
      "Call Now" / "Book Online" links
- [x] FAQ section — heading "Frequently Asked Questions" + 5 questions
      closed initially, toggle expand/collapse
- [x] Contact section — heading "Schedule Your Visit" + 6 form fields +
      validation + success message + 4 detail cards
- [x] Footer — 4 link columns (Services, Patient Info, Clinic, Contact
      Us), socials (Facebook, Instagram, X), copyright line
- [x] Document metadata — title "Dentora — Astro Template" + Plus Jakarta
      Sans `<link>` font
- [x] Page composition — landmarks, section ids in reference order
      (`home`, `null`, `services`, `team`, `why-us`, `results`,
      `testimonials`, `insurance`, `null`, `faq`, `contact`), heading
      counts 1/9/26, anchor sweep with an empty dangling set
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
