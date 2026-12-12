# Template: Pawstay (Pet Sitting Services Website)

## Purpose

Pawstay is a multi-section pet-sitting services website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Petsitting" design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js 16 (App Router,
`output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript. The app ships
as **Pawstay** (`apps/pawstay`) — an original pet-sitting name; the source
design's own name is never reused as the app folder, package or brand.

The original design is a green pet-care landing page: hero with a "Highest
Quality Care For Pets You'll Love" headline, three intro services, a "Why
Choose Us" strip, counters, an FAQ accordion, testimonials, a pricing table
with monthly/yearly toggle, a pet gallery, blog posts, a free consultation
form band, and a multi-column footer. Pawstay follows the same structure
and adds the repo's standard dark-mode toggle and accessible patterns. All
imagery is recreated with seeded placeholder images (no assets copied).

This app is ported section-for-section from the React pipeline's finished
app at `/root/free-react-templates/apps/pawstay` (layout, copy, colors,
fonts and responsive behaviour), converting its React/Vite idioms to Next.js
App Router conventions: `document.title` in `useEffect` → `metadata` export
in `layout.tsx`; Vite `index.html` entry → `app/layout.tsx` + `app/page.tsx`;
plain anchor links (`#section`) stay `<a>` tags (static export, no router
navigation needed). Stateful components (Navbar, Faq, Pricing, Appointment)
become `'use client'` components; everything else stays a server component.

## Design reference (replication findings)

- **Original:** ColorLib "Petsitting" — free pet sitting services website
  template (source: https://colorlib.com/wp/template/petsitting/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/petsitting/`
  (HTTP 200) + `css/style.css` (HTTP 200, ~317 KB, Bootstrap 5 based) at
  React-pipeline prep time; the React app was built from those findings, so
  this port follows the React app.
- **Structure (1:1, section order):**
  1. Navbar — Home, About, Services, Gallery, Pricing, Blog, Contact +
     "Get Started" button + dark-mode toggle.
  2. Hero — h1 "Highest Quality Care For Pets You'll Love", copy, "Learn
     More" + "Get Started" buttons.
  3. Intro (`bg-light`) — three service blocks: Dog Walking, Pet Daycare,
     Pet Grooming (icon + title + copy).
  4. Why Choose Us — four features: Care Advices, Customer Supports,
     Emergency Services, Veterinary Help.
  5. Counters — stat strip (354+ / 120+ / 980+ / 15+).
  6. FAQ (`bg-light`) — h2 "Frequently Asks Questions"; accordion: How to
     train your pet dog?, How to manage your pets?, What is the best
     grooming for your pets?, What are those requirements for sitting pets?
  7. Testimonials — h2 "Happy Clients & Feedbacks"; quote cards.
  8. Pricing — h2 "Choose Your Plan"; Monthly/Yearly toggle (Save 20%);
     plans: Starter ($29/month — 3 Dog Walks per week, 1 Vet Check-up,
     Basic Grooming, Email Support, Pet Spa Access, Emergency support),
     Professional, Premium.
  9. Gallery — h2 "Pets Gallery"; images labelled by breed: Persian Cat,
     Pomeranian, Sphynx Cat, British Shorthair, Beagle, Pug.
  10. Blog — h2 "Latest news from our blog"; three posts (title, meta,
      excerpt).
  11. Appointment — h2 "Free Consultation"; booking form band (fields +
      submit).
  12. Footer — brand "Pawstay" + blurb, Latest News / Quick Links /
      "Have a Questions?" columns, bottom bar.
- **Design tokens extracted from the stylesheet (`css/style.css`):**
  - Brand color: **#00bd56** (green — primary buttons/accents) with accent
    blue **#207dff** (secondary links/highlights).
  - Text/background: **#212529** (dark text), **#f8f9fa** (`bg-light`
    sections), white sections.
  - Fonts: **"Montserrat"** (body + headings) via Google Fonts.
  - Buttons: filled green `btn` (rounded, uppercase).
- **Confirmed copy (from the live preview DOM):** nav links Home / About /
  Services / Gallery / Pricing / Blog / Contact; hero h1 "Highest Quality
  Care For Pets You'll Love"; intro blocks Dog Walking, Pet Daycare, Pet
  Grooming; four "Why Choose Us?" features (Care Advices, Customer
  Supports, Emergency Services, Veterinary Help); FAQ questions "How to
  train your pet dog?", "How to manage your pets?", "What is the best
  grooming for your pets?", "What are those requirements for sitting pets?";
  pricing plans Starter / Professional / Premium; gallery breeds Persian
  Cat, Pomeranian, Sphynx Cat, British Shorthair, Beagle, Pug; the original
  blog posts all reuse recycled placeholder copy — paraphrased to distinct
  pet-care topics in this recreation; consultation heading "Free
  Consultation".
- **Recreation decisions:** the repo-standard Navbar (with dark-mode toggle)
  wraps the header; sections recreated with Tailwind tokens
  (`--color-brand` = `#00bd56`, `--color-accent` = `#207dff`,
  `--color-night` = `#212529` in `@theme`); placeholder images via
  `https://picsum.photos/seed/pawstay-<n>/<w>/<h>`; icons from lucide-react;
  FAQ accordion, pricing toggle and consultation form keep the React app's
  client-side behaviour and HTML5/JS validation (no zod); repo-standard
  Footer chrome; social icons inline SVG; no assets copied.

Pawstay lives in `apps/pawstay` and uses shared components from
`packages/ui` (Button, ButtonLink, Card, Badge, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar with the site name "Pawstay", links
to the main sections, a "Get Started" button, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Pawstay page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Pawstay" and links to the main sections
- **AND** the navbar SHALL show a "Get Started" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a hero section with the headline "Highest Quality
Care For Pets You'll Love" and CTA buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL contain a level-1 heading matching "Highest Quality Care For Pets You'll Love"
- **AND** it SHALL show a supporting paragraph and CTA buttons

### Requirement: Intro services section

The system SHALL render three intro service blocks: Dog Walking, Pet
Daycare, and Pet Grooming, each with an icon, title, and copy.

#### Scenario: Intro service blocks

- **GIVEN** the page is rendered
- **WHEN** the intro services section is displayed
- **THEN** it SHALL show the three service blocks, each with an icon, title, and copy

### Requirement: Why-choose-us section

The system SHALL render a "Why Choose Us?" section with four features:
Care Advices, Customer Supports, Emergency Services, and Veterinary Help.

#### Scenario: Feature items

- **GIVEN** the page is rendered
- **WHEN** the why-choose-us section is displayed
- **THEN** it SHALL show the heading "Why Choose Us?"
- **AND** it SHALL show the four features with titles

### Requirement: Counters section

The system SHALL render a stat counters strip with at least two counters.

#### Scenario: Counter strip

- **GIVEN** the page is rendered
- **WHEN** the counters section is displayed
- **THEN** it SHALL show at least two stat counters

### Requirement: FAQ section

The system SHALL render a "Frequently Asks Questions" section with an
accessible accordion of at least three questions and answers.

#### Scenario: FAQ items

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL show the heading "Frequently Asks Questions"
- **AND** it SHALL show at least three question items with answers

### Requirement: Testimonials section

The system SHALL render a "Happy Clients & Feedbacks" section with at least
two testimonial cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Happy Clients & Feedbacks"
- **AND** it SHALL show at least two testimonial cards with quotes and names

### Requirement: Pricing section

The system SHALL render a "Choose Your Plan" section with three plans
(Starter, Professional, Premium), each with a price and a feature list.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Choose Your Plan"
- **AND** it SHALL show the Starter, Professional, and Premium plans with prices and feature lists

#### Scenario: Billing toggle

- **GIVEN** the pricing section is displayed
- **WHEN** the user switches between monthly and yearly billing
- **THEN** the displayed plan prices SHALL update accordingly

### Requirement: Gallery section

The system SHALL render a "Pets Gallery" section with at least six images
labelled by breed (Persian Cat, Pomeranian, Sphynx Cat, British Shorthair,
Beagle, Pug).

#### Scenario: Gallery grid

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the heading "Pets Gallery"
- **AND** it SHALL show at least six gallery images with breed labels

### Requirement: Blog section

The system SHALL render a blog section titled "Latest news from our blog"
with at least three posts, each with a title and an excerpt.

#### Scenario: Blog posts

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Latest news from our blog"
- **AND** it SHALL show at least three blog posts with titles

### Requirement: Consultation section

The system SHALL render a "Free Consultation" section with a booking form
and a submit button.

#### Scenario: Consultation form

- **GIVEN** the page is rendered
- **WHEN** the consultation section is displayed
- **THEN** it SHALL show the heading "Free Consultation"
- **AND** it SHALL show a booking form with a submit button

### Requirement: Footer

The system SHALL render a footer with the site name "Pawstay", an about
blurb, link columns, and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Pawstay" and an about blurb
- **AND** it SHALL show link columns and social links

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Pawstay app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Pawstay — Pet Sitting Services Website Template"

#### Scenario: Static export

- **GIVEN** the Pawstay app is built with `next build`
- **WHEN** the static export completes
- **THEN** `apps/pawstay/out/index.html` SHALL exist as the exported page

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer. The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/pawstay/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/pawstay/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Pawstay" and links to the main sections
- [x] Hero section — it SHALL contain a level-1 heading matching "Highest Quality Care For Pets You'll Love"
- [x] Intro services section — it SHALL show the three service blocks, each with an icon, title, and copy
- [x] Why-choose-us section — it SHALL show the heading "Why Choose Us?"
- [x] Counters section — it SHALL show at least two stat counters
- [x] FAQ section — it SHALL show the heading "Frequently Asks Questions"
- [x] Testimonials section — it SHALL show the heading "Happy Clients & Feedbacks"
- [x] Pricing section — it SHALL show the heading "Choose Your Plan"
- [x] Gallery section — it SHALL show the heading "Pets Gallery"
- [x] Blog section — it SHALL show the heading "Latest news from our blog"
- [x] Consultation section — it SHALL show the heading "Free Consultation"
- [x] Footer — it SHALL show the site name "Pawstay" and an about blurb
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, the sections in the main landmark, and the Footer in the contentinfo landmark
- [x] Static export — `next build` produces `out/index.html`
