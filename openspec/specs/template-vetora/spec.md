# Template: Vetora (Pet Care & Veterinary Website)

## Purpose

Vetora is a multi-section pet care and veterinary website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Petvet" design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js 16 (App Router, `output: 'export'`) +
React 19 + Tailwind CSS 4 + TypeScript. The app ships as **Vetora**
(`apps/vetora`) — an original pet-care name; the source design's own name is
never reused as the app folder, package or brand.

The original design is a pink/rose veterinary landing page: sticky navbar
with dark-mode toggle, hero with a "The Kind of Care Your Pets Deserve"
headline, three intro service cards, an agency strip with stats and an
offered-services checklist, a groomers grid, testimonials, an affordable
packages pricing table, blog cards, and a multi-column dark footer. Vetora
follows the same structure and keeps the repo's standard dark-mode toggle
and accessible patterns. All imagery is recreated with seeded placeholder
images (no assets copied).

This app is ported section-for-section from the React pipeline's finished
app at `/root/free-react-templates/apps/vetora` (layout, copy, colors,
fonts and responsive behaviour), converting its React/Vite idioms to Next.js
App Router conventions: `document.title` in `useEffect` → `metadata` export
in `layout.tsx`; Vite `index.html` entry → `app/layout.tsx` +
`app/page.tsx`; plain anchor links (`#section`) stay `<a>` tags (static
export, no router navigation needed). The Navbar is the only stateful
component and becomes a `'use client'` component; everything else stays a
server component.

## Design reference (replication findings)

- **Original:** ColorLib "Petvet" — free pet care & veterinary website
  template (source: https://colorlib.com/wp/template/petvet/).
- **Live preview + React pipeline:** the React app was built from the
  preview at `https://preview.colorlib.com/theme/petvet/` and the source
  stylesheet, so this port follows the React app as primary reference.
- **Structure (1:1, section order):**
  1. Navbar — Home, About, Groomers, Services, Blog, Pricing, Contact +
     "Free Consultation" button + dark-mode toggle.
  2. Hero (`bg-paper`) — eyebrow "Vetora Pet Care", h1 "The Kind of Care
     Your Pets Deserve", supporting copy, "Make An Appointment" + phone
     CTA.
  3. Intro (`bg-paper`) — three service cards: Veterinary Service, Pet
     Grooming, Pet Setting (icon + title + copy + "Read more").
  4. Services — eyebrow "Welcome to Vetora", h2 "We Are Best Agency For
     Your Pets", four stats (500+ / 20+ / 850+ / 1200+), "Make An
     Appointment" CTA and a "Select Your Services" checklist (Pet
     Adoption, Pet Grooming, Vaccination).
  5. Groomers (`bg-paper`) — h2 "Our Groomers"; four team cards: Lloyd
     Wilson (CEO, Founder), Rachel Parker (Trainer), Ian Smith (Groomer),
     Alicia Henderson (Groomer).
  6. Testimonials — h2 "happy Customers Says"; three quote cards.
  7. Pricing (`bg-paper`) — h2 "Affordable Packages"; plans Basic ($49),
     Personal ($79), Business ($109), each /mos with four features and a
     "Get Started" button.
  8. Blog — h2 "Latest Blog Updates"; three posts (title, meta, excerpt).
  9. Footer (`bg-night`) — brand "Vetora Pet Care" + blurb, Services /
     Menu / "Have a Questions?" columns, copyright + social links, and
     the Component Dock credit line.
- **Design tokens extracted from the React app's stylesheet (which follows
  the original CSS):**
  - Brand color: **#fd4c82** (pink/rose — primary buttons, headings,
    accents) with hover tone **#e0356b**.
  - Secondary accent green: **#91c235** (checklist ticks).
  - Light section background: **#f8f9fa** (`bg-paper`).
  - Dark footer / night background: **#1a1a2e** (`bg-night`).
  - Fonts: **"Roboto"** 400/500/700/900 (body + headings) via Google
    Fonts.
- **Confirmed copy (from the React app):** nav links Home / About /
  Groomers / Services / Blog / Pricing / Contact; hero h1 "The Kind of
  Care Your Pets Deserve"; intro cards Veterinary Service / Pet Grooming /
  Pet Setting; "We Are Best Agency For Your Pets"; stats Qualified
  Groomer / Years of Experienced / Animal Lover / Best Pet Care;
  "Our Groomers"; "happy Customers Says"; "Affordable Packages";
  "Latest Blog Updates"; contact column "203 Fake St. Mountain View,
  San Francisco, California, USA".
- **Recreation decisions:** the repo-standard Navbar dark-mode toggle
  wraps the header; sections recreated with Tailwind tokens
  (`--color-brand` = `#fd4c82`, `--color-brand-strong` = `#e0356b`,
  `--color-accent` = `#91c235`, `--color-paper` = `#f8f9fa`,
  `--color-night` = `#1a1a2e` in `@theme`); placeholder images via
  `https://picsum.photos/seed/vetora-<n>/<w>/<h>`; icons from
  lucide-react; no forms and no zod in this app — the React reference has
  none either; repo-standard Footer chrome; social icons inline SVG; no
  assets copied.

Vetora lives in `apps/vetora` and uses shared components from
`packages/ui` (Button, ButtonLink, Card, Badge, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar with the site name "Vetora", links
to the main sections, a "Free Consultation" button, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Vetora page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Vetora" and links to the main sections
- **AND** the navbar SHALL show a "Free Consultation" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a hero section with the headline "The Kind of Care
Your Pets Deserve" and a phone CTA.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL contain a level-1 heading matching "The Kind of Care Your Pets Deserve"
- **AND** it SHALL show a supporting paragraph, an appointment CTA, and a telephone link

### Requirement: Intro services section

The system SHALL render three intro service cards: Veterinary Service, Pet
Grooming, and Pet Setting, each with an icon, title, copy and a "Read
more" link.

#### Scenario: Intro service cards

- **GIVEN** the page is rendered
- **WHEN** the intro services section is displayed
- **THEN** it SHALL show the three service cards, each with an icon, title, copy and "Read more" link

### Requirement: Services section

The system SHALL render an agency section titled "We Are Best Agency For
Your Pets" with a stats strip of at least four counters and an offered
services checklist.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the eyebrow "Welcome to Vetora" and the heading "We Are Best Agency For Your Pets"
- **AND** it SHALL show at least four stat counters
- **AND** it SHALL show the "Select Your Services" checklist with Pet Adoption, Pet Grooming and Vaccination

### Requirement: Groomers section

The system SHALL render a "Our Groomers" section with at least four team
cards, each with a portrait, name and role.

#### Scenario: Groomer cards

- **GIVEN** the page is rendered
- **WHEN** the groomers section is displayed
- **THEN** it SHALL show the heading "Our Groomers"
- **AND** it SHALL show at least four groomer cards with names and roles

### Requirement: Testimonials section

The system SHALL render a "happy Customers Says" section with at least two
testimonial cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "happy Customers Says"
- **AND** it SHALL show at least two testimonial cards with quotes and authors

### Requirement: Pricing section

The system SHALL render an "Affordable Packages" section with three plans
(Basic, Personal, Business), each with a price and a feature list.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Affordable Packages"
- **AND** it SHALL show the Basic, Personal and Business plans with prices and feature lists

### Requirement: Blog section

The system SHALL render a blog section titled "Latest Blog Updates" with at
least three posts, each with a title and an excerpt.

#### Scenario: Blog posts

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Latest Blog Updates"
- **AND** it SHALL show at least three blog posts with titles

### Requirement: Footer

The system SHALL render a footer with the site name "Vetora", an about
blurb, link columns, contact details and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Vetora" and an about blurb
- **AND** it SHALL show the Services, Menu and "Have a Questions?" columns and social links

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Vetora app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Vetora — Pet Care & Veterinary Website Template"

#### Scenario: Static export

- **GIVEN** the Vetora app is built with `next build`
- **WHEN** the static export completes
- **THEN** `apps/vetora/out/index.html` SHALL exist as the exported page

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
`apps/vetora/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/vetora/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Vetora" and links to the main sections
- [x] Hero section — it SHALL contain a level-1 heading matching "The Kind of Care Your Pets Deserve"
- [x] Intro services section — it SHALL show the three service cards, each with an icon, title, copy and "Read more" link
- [x] Services section — it SHALL show the heading "We Are Best Agency For Your Pets"
- [x] Groomers section — it SHALL show the heading "Our Groomers"
- [x] Testimonials section — it SHALL show the heading "happy Customers Says"
- [x] Pricing section — it SHALL show the heading "Affordable Packages"
- [x] Blog section — it SHALL show the heading "Latest Blog Updates"
- [x] Footer — it SHALL show the site name "Vetora" and an about blurb
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, the sections in the main landmark, and the Footer in the contentinfo landmark
- [x] Static export — `next build` produces `out/index.html`
