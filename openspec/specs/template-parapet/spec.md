# Template: Parapet (Astro Template)

## Purpose

Parapet is a single-page construction company landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Buildcraft" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router + React
19 + Tailwind CSS 4 + TypeScript, statically exported.

## Design reference (replication findings)

- **Original:** ColorLib "Buildcraft" — construction company template
  (source: https://colorlib.com/wp/template/buildcraft/).
- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/parapet`, ported section-for-section (same
  layout, copy, colors, fonts, responsive behaviour); Vite-specific code
  (`index.html` entry with the Google Fonts `<link>` and runtime
  `document.title` effect) → Next App Router conventions
  (`app/layout.tsx` `metadata` export + `<link>` fonts in `<head>`).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`buildcraft-template-1771943678540.jpg`) and the live preview
  https://preview.colorlib.com/theme/buildcraft/.
- **Section order (1:1):** Navbar (sticky, blur; HardHat-tile "Parapet" →
  `#home`, Services → `#services` / Projects → `#projects` / Process →
  `#process` / About → `#about` / Contact → `#contact`, "Get a Quote"
  button → `#contact`, dark-mode toggle) → Hero (`#home`: dark construction
  photo with `gray-900/80` overlay, badge "Trusted by 500+ clients since
  1998", level-1 "Building Tomorrow's Landmarks", blurb, "Get Free Estimate"
  → `#contact` + "View Our Projects" → `#projects`, 4-stat dl) → Stats strip
  (id-less, border-y: 4 metrics) → Services (`#services`: "What We Build",
  6 cards) → Projects (`#projects`: "Our Recent Projects", 4 cards with
  year · type badge + location) → Results (`#results`: "Project
  Transformations", 2 before/after pairs) → Process (`#process`: "How We
  Build", 4 numbered steps) → About (`#about`: "Building Excellence Since
  1998" + 4-stat grid) → Testimonials (`#testimonials`: carousel, 6
  reviews, 5-star rows, prev/next wrap-around + 6 dots) → Contact
  (`#contact`: "Request a Free Quote" form with 5 fields + 4 error →
  success state, 4 info cards) → FAQ (`#faq`: 5-item accordion, closed
  initially, single-open) → CTA (id-less, amber gradient: "Ready to Start
  Your Project?", "Get Free Estimate" → `#contact` + "Call Us Now" →
  `tel:5551234567`) → Footer (dark, brand blurb, socials → `#home`,
  Services/Company/Support columns → `#home`, copyright bar + Component
  Dock credit).
- **Design tokens:** amber palette in `@theme` — primary scale
  (`#fffbeb 50 / #fef3c7 100 / #fde68a 200 / #fcd34d 300 / #fbbf24 400 /
  #f59e0b 500 / #d97706 600 / #b45309 700 / #92400e 800 / #78350f 900`),
  hero overlay `#0f172a` (slate-900) at 80%, star ratings `#facc15`
  (yellow-400), light surfaces white/`#f9fafb`, dark surfaces
  `#030712`/`#111827`/`#1f2937`, class-based dark mode toggled on
  `<html>`; font **Outfit** (300–800) via Google Fonts `<link>` in the root
  layout.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/parapet-<n>/<w>/<h>`, seeds 1–9); icons →
  lucide-react (+ inline SVG brand icons LinkedIn/X/Facebook for socials);
  title via the `metadata` export instead of a runtime `document.title`
  effect; the demo's separate pages (About, Pricing, Blog, Contact) become
  in-page anchors (Services, Projects, Process, About, Testimonials,
  Contact, FAQ) in the single-page recreation; no asset/CSS/font-file
  copying.

Parapet lives in `apps/parapet` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Parapet",
anchor links to the page's sections, a "Get a Quote" button, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Parapet page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Parapet" and links to Services, Projects, Process, About, and Contact
- **AND** the navbar SHALL show a "Get a Quote" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with an acceptance badge, a
level-1 headline, a blurb, two call-to-action links, a stats row, and a
construction image.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the badge "Trusted by 500+ clients since 1998"
- **AND** it SHALL contain a level-1 heading whose text mentions "Building Tomorrow's"
- **AND** it SHALL show a blurb about quality construction for residential and commercial projects
- **AND** it SHALL show "Get Free Estimate" and "View Our Projects" links
- **AND** it SHALL show the stats "500+ Projects Completed" and "25+ Years Experience"

### Requirement: Stats strip

The system SHALL render a stats strip with four labeled counts.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats strip is displayed
- **THEN** it SHALL show "Projects Completed", "Years Experience", "On-Time Delivery", and "Team Members" labels
- **AND** each label SHALL be paired with a numeric value

### Requirement: Services section

The system SHALL render a services section with a heading and six service
cards, each with a title and description.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "What We Build"
- **AND** it SHALL show Residential Construction, Commercial Buildings, Renovation & Remodeling, Interior Design, Project Management, and Green Building
- **AND** each service SHALL show a short description

### Requirement: Projects section

The system SHALL render a projects section with a heading and four project
cards, each with a year, location, title, and description.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain a heading "Our Recent Projects"
- **AND** it SHALL show Skyline Tower Complex, Riverside Luxury Estates, Metro Innovation Hub, and Lakeside Residence
- **AND** each project SHALL show a year and a location

### Requirement: Results section

The system SHALL render a before/after results gallery with a heading and
two renovation pairs.

#### Scenario: Results content

- **GIVEN** the page is rendered
- **WHEN** the results section is displayed
- **THEN** it SHALL contain a heading "Project Transformations"
- **AND** it SHALL show "Home Renovation" and "Kitchen Remodel" treatments
- **AND** each treatment SHALL show "Before" and "After" labels

### Requirement: Process section

The system SHALL render a four-step process section with a heading.

#### Scenario: Process content

- **GIVEN** the page is rendered
- **WHEN** the process section is displayed
- **THEN** it SHALL contain a heading "How We Build"
- **AND** it SHALL show Consultation, Planning, Construction, and Handover steps
- **AND** each step SHALL show a short description

### Requirement: About section

The system SHALL render an about section with a heading, a blurb, and a
stats row.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "Building Excellence Since 1998"
- **AND** it SHALL show a blurb about the company's experience
- **AND** it SHALL show "500+ Projects Completed" and "150+ Team Members" stats

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with a heading, reviews,
star ratings, and previous/next controls.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Clients Say"
- **AND** it SHALL show a review with a five-star rating and a reviewer name
- **AND** it SHALL show "Previous testimonial" and "Next testimonial" controls

#### Scenario: Navigating the carousel

- **GIVEN** the testimonials section is displayed
- **WHEN** the user presses the "Next testimonial" control
- **THEN** a different review SHALL be displayed
- **WHEN** the user presses the "Previous testimonial" control
- **THEN** the previous review SHALL be displayed again

### Requirement: Contact section

The system SHALL render a "Request a Free Quote" section with a form and
four contact detail cards.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Request a Free Quote"
- **AND** the form SHALL include Full Name, Email Address, Phone Number, Project Type, and Project Details fields
- **AND** it SHALL show Phone, Email, Address, and Office Hours details

#### Scenario: Submitting an incomplete form

- **GIVEN** the contact section is displayed
- **WHEN** the user submits the form without entering a name and a valid email
- **THEN** the form SHALL show validation errors
- **AND** no success message SHALL be shown

#### Scenario: Submitting a valid form

- **GIVEN** the contact section is displayed
- **WHEN** the user fills in a name, valid email, phone, project type, and details and submits
- **THEN** a success message SHALL be displayed
- **AND** the form fields SHALL be replaced by the success message

### Requirement: FAQ section

The system SHALL render an FAQ accordion with a heading and five questions,
each expandable to reveal an answer.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show the question "How long does a typical construction project take?"

#### Scenario: Expanding an FAQ item

- **GIVEN** the FAQ section is displayed
- **WHEN** the user presses an FAQ question
- **THEN** the answer for that question SHALL be revealed
- **AND** pressing it again SHALL hide the answer

### Requirement: Emergency CTA section

The system SHALL render an amber gradient call-to-action section with a
heading, a blurb, and two links.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Ready to Start Your Project?"
- **AND** it SHALL show a blurb about a free estimate
- **AND** it SHALL show "Get Free Estimate" and "Call Us Now" links

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, three link
columns, contact details, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Parapet" and a brand blurb
- **AND** it SHALL show Services, Company, and Support columns
- **AND** it SHALL show a copyright line mentioning Parapet

### Requirement: Document metadata

The system SHALL set the document title through the Next.js `metadata`
export and load the Outfit font through `<link>` tags in the root layout's
`<head>`.

#### Scenario: Title

- **GIVEN** the Parapet app is rendered
- **WHEN** the root layout is evaluated
- **THEN** the exported `metadata.title` SHALL be "Parapet — Astro Template"

#### Scenario: Font stylesheet

- **GIVEN** the Parapet page is rendered
- **WHEN** the document head is inspected
- **THEN** a Google Fonts stylesheet link for Outfit with `display=swap` SHALL be present
- **AND** preconnect links for `fonts.googleapis.com` and `fonts.gstatic.com` SHALL be present

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and the sections in the reference order.

#### Scenario: Full page render

- **GIVEN** the Parapet page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose exactly one banner landmark, one main landmark, and one contentinfo landmark
- **AND** the sections inside main SHALL carry the ids `home`, `services`, `projects`, `results`, `process`, `about`, `testimonials`, `contact`, `faq` in reference order, with the stats strip and the CTA band id-less

#### Scenario: Heading counts

- **GIVEN** the Parapet page is rendered
- **WHEN** headings are counted
- **THEN** there SHALL be exactly one level-1, nine level-2, and twenty-six level-3 headings, and no level-4 headings

#### Scenario: Anchor sweep

- **GIVEN** the Parapet page is rendered
- **WHEN** every in-page anchor `href="#…"` is resolved against the document
- **THEN** no anchor SHALL dangle (every target id exists on the page)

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
`apps/parapet/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/parapet/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `bash scripts/verify-app.sh parapet` passes (typecheck, lint, 100%
      coverage, build)
- [ ] `npx openspec validate --specs` passes
- [ ] Navigation bar — site name "Parapet", section links (Services,
      Projects, Process, About, Contact), "Get a Quote" button, dark toggle
- [ ] Hero — badge "Trusted by 500+ clients since 1998", level-1
      "Building Tomorrow's Landmarks", blurb, "Get Free Estimate" +
      "View Our Projects" links, 4-stat dl, seeded construction image
- [ ] Stats strip — 4 labeled metrics (500+ / 25+ / 98% / 150+)
- [ ] Services section — heading "What We Build" + 6 cards
- [ ] Projects section — heading "Our Recent Projects" + 4 cards with
      year · type, location, description
- [ ] Results section — heading "Project Transformations" + 2 treatments
      with Before/After labels
- [ ] Process section — heading "How We Build" + 4 numbered steps
- [ ] About section — heading "Building Excellence Since 1998" + blurb +
      4-stat grid
- [ ] Testimonials section — heading "What Our Clients Say" + 6 reviews +
      5-star rows + prev/next wrap-around + 6 dots
- [ ] Contact section — heading "Request a Free Quote" + 5 form fields +
      validation + success message + 4 detail cards
- [ ] FAQ section — heading "Frequently Asked Questions" + 5 questions
      closed initially, toggle expand/collapse
- [ ] Emergency CTA section — heading "Ready to Start Your Project?" +
      "Get Free Estimate" / "Call Us Now" links
- [ ] Footer — 3 link columns (Services, Company, Support), socials
      (LinkedIn, X, Facebook), copyright line
- [ ] Document metadata — title "Parapet — Astro Template" + Outfit
      `<link>` font
- [ ] Page composition — landmarks, section ids in reference order
      (`home`, `null`, `services`, `projects`, `results`, `process`,
      `about`, `testimonials`, `contact`, `faq`, `null`), heading counts
      1/9/26, anchor sweep with an empty dangling set
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
