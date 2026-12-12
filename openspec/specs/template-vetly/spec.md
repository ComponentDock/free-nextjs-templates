# Template: Vetly (Animal Care & Donation Website)

## Purpose

Vetly is a multi-section animal care and donation website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Thepetcare" design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js 16 (App Router,
`output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript. The app ships
as **Vetly** (`apps/vetly`) — an original animal-care name; the source
design's own name is never reused as the app folder, package or brand.

The original design is a pink/navy animal-welfare landing page: sticky
navbar with dark-mode toggle, hero ("Saving Animals Changing Live"), an
about split with image, three service cards, a video band with play
button, a quote split, an emergency call band, a volunteer/donation band,
and a dark multi-column footer with a newsletter form. Vetly follows the
same structure and keeps the repo's standard dark-mode toggle and
accessible patterns. All imagery is recreated with seeded placeholder
images (no assets copied).

This app is ported section-for-section from the React pipeline's finished
app at `/root/free-react-templates/apps/vetly` (layout, copy, colors,
fonts and responsive behaviour), converting its React/Vite idioms to Next.js
App Router conventions: `document.title` in `useEffect` → `metadata` export
in `layout.tsx`; Vite `index.html` entry → `app/layout.tsx` +
`app/page.tsx`; plain anchor links (`#section`) stay `<a>` tags (static
export, no router navigation needed). The Navbar (dark-mode toggle) and
Footer (newsletter form state) are `'use client'` components; everything
else stays a server component.

## Design reference (replication findings)

- **Original:** ColorLib "Thepetcare" — free animal care & donation
  website template (source: https://colorlib.com/wp/template/thepetcare/).
- **Live preview + React pipeline:** the React app was built from the
  preview at `https://preview.colorlib.com/theme/thepetcare/` and the
  source stylesheet, so this port follows the React app as primary
  reference.
- **Structure (1:1, section order):**
  1. Navbar — brand "Vetly", links Home / Services / About / Blog /
     Contact + "Get Quote" button + dark-mode toggle.
  2. Hero (`bg-navy3`, full-bleed image at 40% opacity) — h1 "Saving
     Animals Changing Live", supporting copy, "Our Services" CTA.
  3. About (`bg-white`) — two-column split: image ("Pet owner and dog
     enjoying quality care") + h2 "The Kind of Care Your Pets Deserve",
     copy, "Learn More" CTA (`#services`).
  4. Services (`bg-paper`) — h2 "Our Pet Care Services"; three cards:
     Pet Traning (GraduationCap), Hygienic Care (Droplets), Pet
     Treatment (Stethoscope) — icon chip on `bg-lavender`.
  5. Video (`bg-navy3`, image at 30% opacity) — "Play the video to see
     more" + circular play button (aria-label "Play the video").
  6. Quote (`bg-paper`) — h2 "Animals has come to mean so much in t
     live" + copy + image ("Dogs resting after a spa day").
  7. Emergency (`bg-lavender`) — card: "For Emergency care Just Call Us",
     `tel:` link "+10 (89) 837 3678", "Learn More" CTA (`#about`).
  8. Volunteer (`bg-navy`, image at 20% opacity) — h2 "We looking for
     helping hand", copy, "Learn More" + "Make a Donation" CTAs.
  9. Footer (`bg-navy2`, id `contact`) — brand + blurb, Navigation /
     Services / "Subscribe newsletter" columns (newsletter form with
     email input + submit button), copyright + social links (Facebook,
     Twitter, Dribbble, Behance inline SVGs), Component Dock credit
     line.
- **Design tokens extracted from the React app's stylesheet (which follows
  the original CSS):**
  - Brand pink: **#ff3e7e** (`--color-brand`) — buttons, brand text.
  - Dark navy tones: **#140c40** (`bg-navy`), **#232f55**
    (`bg-navy2`), **#023c5a** (`bg-navy3`).
  - Heading color: **#415094** (`text-heading`).
  - Light section background: **#f9f9ff** (`bg-paper`).
  - Icon chip background: **#f0e9ff** (`bg-lavender`).
  - Body text gray: **#999999** (`text-mist`).
  - Fonts: **"Fredoka One"** (display) + **"DM Sans"** 400/500/700
    (body) via Google Fonts.
- **Confirmed copy (from the React app):** nav links Home / Services /
  About / Blog / Contact; "Get Quote"; hero h1 "Saving Animals Changing
  Live"; "The Kind of Care Your Pets Deserve"; "Our Pet Care Services";
  cards Pet Traning / Hygienic Care / Pet Treatment; "Play the video to
  see more"; "Animals has come to mean so much in t live"; "For Emergency
  care Just Call Us"; "We looking for helping hand"; "Subscribe
  newsletter".
- **Recreation decisions:** the repo-standard Navbar dark-mode toggle
  wraps the header; sections recreated with Tailwind tokens
  (`--color-brand` = `#ff3e7e`, `--color-navy` = `#140c40`,
  `--color-navy2` = `#232f55`, `--color-navy3` = `#023c5a`,
  `--color-heading` = `#415094`, `--color-paper` = `#f9f9ff`,
  `--color-lavender` = `#f0e9ff`, `--color-mist` = `#999999`,
  `--font-display` = `'Fredoka One'`, `--font-sans` = `'DM Sans'` in
  `@theme`); placeholder images via
  `https://picsum.photos/seed/vetly-<slug>/<w>/<h>`; icons from
  lucide-react; the newsletter form keeps the React app's controlled
  input + clear-on-submit behaviour (no zod — the React reference has no
  zod either); repo-standard Footer chrome with Component Dock credit;
  social icons inline SVG; no assets copied.

Vetly lives in `apps/vetly` and uses shared components from
`packages/ui` (Button).

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar with the site name "Vetly",
links to the main sections, a "Get Quote" button, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Vetly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Vetly" and links to the main sections
- **AND** the navbar SHALL show a "Get Quote" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** unmounting the navbar SHALL remove the `.dark` class

### Requirement: Hero section

The system SHALL render a hero section with the headline "Saving Animals
Changing Live" and a "Our Services" call-to-action.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is visible
- **THEN** an h1 SHALL read "Saving Animals Changing Live"
- **AND** a link labelled "Our Services" SHALL target `#services`
- **AND** a seeded placeholder background image SHALL be present

### Requirement: About section

The system SHALL render an about section with the heading "The Kind of
Care Your Pets Deserve" and a "Learn More" link.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is visible
- **THEN** an h2 SHALL read "The Kind of Care Your Pets Deserve"
- **AND** an image SHALL be present with descriptive alt text
- **AND** a link labelled "Learn More" SHALL target `#services`

### Requirement: Services section

The system SHALL render a services section with three pet care service
cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is visible
- **THEN** an h2 SHALL read "Our Pet Care Services"
- **AND** three h3 cards SHALL be shown: "Pet Traning", "Hygienic Care" and "Pet Treatment"

### Requirement: Video section

The system SHALL render a video band with a caption and an accessible
play button.

#### Scenario: Video content

- **GIVEN** the page is rendered
- **WHEN** the video band is visible
- **THEN** the caption "Play the video to see more" SHALL be shown
- **AND** a button labelled "Play the video" SHALL be present

### Requirement: Quote section

The system SHALL render a quote section with the heading "Animals has
come to mean so much in t live".

#### Scenario: Quote content

- **GIVEN** the page is rendered
- **WHEN** the quote section is visible
- **THEN** an h2 SHALL start with "Animals has come to mean so much"
- **AND** an image with descriptive alt text SHALL be present

### Requirement: Emergency section

The system SHALL render an emergency band with a `tel:` phone link.

#### Scenario: Emergency content

- **GIVEN** the page is rendered
- **WHEN** the emergency band is visible
- **THEN** an h2 SHALL read "For Emergency care Just Call Us"
- **AND** a link labelled "+10 (89) 837 3678" SHALL target `tel:+108****3678`
- **AND** a "Learn More" link SHALL target `#about`

### Requirement: Volunteer section

The system SHALL render a volunteer/donation band with two CTAs.

#### Scenario: Volunteer content

- **GIVEN** the page is rendered
- **WHEN** the volunteer band is visible
- **THEN** an h2 SHALL read "We looking for helping hand"
- **AND** a "Make a Donation" link SHALL target `#contact`
- **AND** a "Learn More" link SHALL target `#about`

### Requirement: Footer

The system SHALL render a dark footer with navigation, services, a
newsletter form, social links, copyright and the Component Dock credit.

#### Scenario: Footer columns

- **GIVEN** the page is rendered
- **WHEN** the footer is visible
- **THEN** headings "Navigation", "Services" and "Subscribe newsletter" SHALL be shown
- **AND** the social links (Facebook, Twitter, Dribbble, Behance) SHALL link to their homepages
- **AND** the copyright line SHALL show the current year and "Vetly"

#### Scenario: Newsletter form

- **GIVEN** the footer is rendered
- **WHEN** the user types an email and submits the form
- **THEN** the input SHALL be cleared

#### Scenario: Component Dock credit

- **GIVEN** the footer is rendered
- **WHEN** the credit line is visible
- **THEN** a link labelled "Component Dock" SHALL target `https://www.componentdock.com/`

### Requirement: Page composition

The system SHALL compose Navbar, all sections and Footer as landmarks on
one page with the document title "Vetly — Animal Care & Donation Website
Template".

#### Scenario: Composition

- **GIVEN** the page is rendered
- **WHEN** the document is inspected
- **THEN** banner and contentinfo landmarks SHALL be present
- **AND** the main landmark SHALL contain an h1 matching /Saving Animals/
- **AND** the page metadata title SHALL be "Vetly — Animal Care & Donation Website Template"

### Requirement: Static export

The system SHALL build with `output: 'export'` producing `out/index.html`
containing the fonts, title, hero copy and Component Dock credit, with no
source-site name anywhere in the export.

#### Scenario: Build output

- **GIVEN** `next build` runs for the app
- **WHEN** the export completes
- **THEN** `out/index.html` SHALL exist and contain the Google Fonts stylesheet for Fredoka One and DM Sans
- **AND** it SHALL contain the title, the hero copy and the componentdock.com credit
- **AND** it SHALL contain zero occurrences of the source-site name (case-insensitive)
