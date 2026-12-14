# Template: Foundry (Construction Template)

## Purpose

Foundry is a single-page construction/architecture services landing template
in the free-nextjs-templates monorepo. It is a Next.js App Router recreation
of the ColorLib free "Architect" website template design (see TEMPLATES.md),
built under a different name with the monorepo stack: Next.js (static export)

- React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Architect" — construction services template
  (source: https://colorlib.com/wp/template/architect/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/foundry` (port section-for-section:
  layout, copy, colors, fonts, responsive behaviour).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`architect-free-template.jpg`) and the live preview
  https://preview.colorlib.com/theme/architect/.
- **Section order (1:1):**
  1. Navbar: logo "Foundry" + Home, Projects, Services, Blog, About,
     Contact (anchor links + dark-mode toggle + mobile menu).
  2. Hero slider (`#home`): "Providing all Kinds of Construction Services"
     - rotating taglines — **Constructing Spaces For You / Building Your
       Solid / High Class Building** (3 slides, dark photo bg, prev/next
       controls, 3 dots, 6s auto-advance, "View Projects" CTA → `#work`).
  3. Welcome (`#about`): "Welcome!" + "Secrets of Success of Our Projects"
     - **25 Years Experience** yellow box + blurb.
  4. Works (`#work`): "Our Done Projects" + **California Mega Mall,
     Commercial Building, Miami Private Apartment** + **View All Projects**.
  5. Counters band (no id): **Projects / Employees / Constructor /
     Partners** (photo background).
  6. Services (`#services`): "We Offer Services" + **General Constructing,
     Building Modeling, Design Build, Construction Services,
     Pre-Construction Design, Construction Management**.
  7. Blog (`#blog`): "Read Our Blog" + 3 posts + **View All Blog Post**.
  8. Engineers (`#engineers`): "Our Engineers" + **John Miller,
     Brian Smith**.
  9. Testimonials (`#testimonials`): "What Our Client Says" + 3 quotes.
  10. Newsletter (`#newsletter`): "Sign up for a Newsletter" + email input
      - Subscribe (validation error / success states).
  11. Footer (`id="contact"`): About Company, Recent Blog, Information,
      Contact Info columns + social icons + copyright + Component Dock
      credit.
- **Design tokens (from the React twin's `src/index.css`, which extracted
  them from the reference `css/style.css`):**
  - Primary **yellow `#FFCD00`** (buttons, accents); hover `#f7af1d`.
  - Ink `#252525`; light section background `#fafafa`; muted `#999999`;
    footer charcoal `#1e2022`.
  - Primary scale `#fffbe6`…`#755a00` so the shared ui `Button`/
    `ButtonLink` `primary` variants resolve to the brand yellow.
  - Font: **"Montserrat"** (display + body), Google Fonts, weights
    400–800.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/foundry-<n>/<w>/<h>`); icons → lucide-react +
  inline SVG brand icons; no assets copied.

Foundry lives in `apps/foundry` and uses shared components from
`packages/ui` (`Button`, `ButtonLink`, `cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Foundry",
anchor links to the page's sections, a dark-mode toggle, and a mobile
menu.

#### Scenario: Navbar content

- **GIVEN** the Foundry page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Foundry" and links to Home, Projects, Services, Blog, About, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Dark toggle unmount cleanup

- **GIVEN** the navbar has been rendered and the dark mode enabled
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the open-menu button
- **THEN** a mobile menu with the same links SHALL open
- **AND** pressing a link or the close button SHALL close it

### Requirement: Hero slider

The system SHALL render a full-width hero slider with a headline and a
call-to-action.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Providing all Kinds of Construction Services"
- **AND** it SHALL show at least one of the taglines "Constructing Spaces For You", "Building Your Solid", or "High Class Building"

#### Scenario: Slider controls

- **GIVEN** the hero is displayed
- **WHEN** the user presses the next/previous controls
- **THEN** the tagline SHALL advance (wrapping around) in the matching direction
- **AND** the slider SHALL auto-advance every 6 seconds

### Requirement: Welcome section

The system SHALL render a welcome section with a heading and a "25 Years
Experience" stat.

#### Scenario: Welcome content

- **GIVEN** the page is rendered
- **WHEN** the welcome section is displayed
- **THEN** it SHALL contain a heading "Secrets of Success of Our Projects"
- **AND** it SHALL show a "25 Years Experience" stat and a blurb

### Requirement: Works section

The system SHALL render a works section with a heading, at least three
project cards, and a "View All Projects" button.

#### Scenario: Works content

- **GIVEN** the page is rendered
- **WHEN** the works section is displayed
- **THEN** it SHALL contain a heading "Our Done Projects"
- **AND** it SHALL show at least three project cards and a "View All Projects" button

### Requirement: Counters band

The system SHALL render a counters band with four stats over a photo
background.

#### Scenario: Counters content

- **GIVEN** the page is rendered
- **WHEN** the counters band is displayed
- **THEN** it SHALL show the stats Projects 120, Employees 80, Constructor 35, and Partners 200

### Requirement: Services section

The system SHALL render a services section listing at least six services.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "We Offer Services"
- **AND** it SHALL list the six services: General Constructing, Building Modeling, Design Build, Construction Services, Pre-Construction Design, Construction Management

### Requirement: Blog section

The system SHALL render a blog section with at least three post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "Read Our Blog"
- **AND** it SHALL show at least three blog post cards and a "View All Blog Post" button

### Requirement: Engineers section

The system SHALL render an engineers section listing team members.

#### Scenario: Engineers content

- **GIVEN** the page is rendered
- **WHEN** the engineers section is displayed
- **THEN** it SHALL contain a heading "Our Engineers"
- **AND** it SHALL show the engineers "John Miller" and "Brian Smith"

### Requirement: Testimonials section

The system SHALL render a testimonials section with client quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Client Says"
- **AND** it SHALL show at least one client quote

### Requirement: Newsletter section

The system SHALL render a newsletter signup section with an email input,
a subscribe button, and validation feedback.

#### Scenario: Newsletter content

- **GIVEN** the page is rendered
- **WHEN** the newsletter section is displayed
- **THEN** it SHALL contain a heading "Sign up for a Newsletter"
- **AND** it SHALL show an email input and a "Subscribe" button

#### Scenario: Newsletter validation

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an invalid email address
- **THEN** an error message SHALL be shown and no success state recorded
- **AND** submitting a valid address SHALL show the success message and clear the input

### Requirement: Footer

The system SHALL render a footer with link columns, contact info, social
links, a copyright line, and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the columns About Company, Recent Blog, Information, Contact Info and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

#### Scenario: Contact anchor

- **GIVEN** the footer is rendered
- **WHEN** every `#`-anchor on the composed page is inspected
- **THEN** each SHALL resolve to an element that exists (the footer carries `id="contact"`)

### Requirement: Document metadata

The system SHALL export App Router page metadata with the document title
"Foundry — Construction Template" (the React twin sets `document.title`
via a `useEffect`; the App Router `metadata` export replaces it).

#### Scenario: Metadata title

- **GIVEN** the app is built
- **WHEN** the layout metadata is read
- **THEN** the title SHALL be "Foundry — Construction Template"

### Requirement: Google Fonts

The system SHALL load Montserrat (weights 400–800) from Google Fonts via
`<link>` tags in the root layout's `<head>` — exactly the weights the
React twin's `index.html` requests. `next/font` is not used because its
bundler-only loader does not run under vitest.

#### Scenario: Font stylesheets

- **GIVEN** the layout is rendered
- **WHEN** the document head is inspected
- **THEN** a `fonts.googleapis.com/css2` stylesheet requesting Montserrat weights 400–800 SHALL be present

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, in the reference's section order, and every in-page anchor
SHALL resolve.

#### Scenario: Full page render

- **GIVEN** the Foundry app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** there SHALL be exactly one banner, one main, one level-1 heading and one contentinfo landmark

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** their ids SHALL be home, about, work, (untitled counters band), services, blog, engineers, testimonials, newsletter

#### Scenario: In-page anchors resolve

- **GIVEN** the page is rendered
- **WHEN** every anchor whose href starts with `#` is inspected
- **THEN** each fragment SHALL match the id of an element on the page

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer. The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/foundry/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/foundry/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `bash scripts/verify-app.sh foundry` passes (typecheck, lint, 100% coverage, build)
- [x] `npx openspec validate --specs` passes
- [x] Screenshot comparison: hero slider, welcome, works, counters, services, blog, engineers, testimonials, newsletter, footer match the ColorLib "architect" preview layout and tokens
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Foundry" and links to Home, Projects, Services, Blog, About, and Contact, a dark-mode toggle (with unmount cleanup) and a mobile menu
- [x] Hero slider — it SHALL contain a level-1 heading "Providing all Kinds of Construction Services" with rotating taglines and working controls
- [x] Welcome section — it SHALL contain a heading "Secrets of Success of Our Projects"
- [x] Works section — it SHALL contain a heading "Our Done Projects"
- [x] Counters band — it SHALL show Projects 120, Employees 80, Constructor 35, Partners 200
- [x] Services section — it SHALL contain a heading "We Offer Services"
- [x] Blog section — it SHALL contain a heading "Read Our Blog"
- [x] Engineers section — it SHALL contain a heading "Our Engineers"
- [x] Testimonials section — it SHALL contain a heading "What Our Client Says"
- [x] Newsletter section — it SHALL contain a heading "Sign up for a Newsletter" with validation feedback
- [x] Footer — it SHALL show link columns and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark, in the reference order, with every `#`-anchor resolving
- [x] Document metadata — the title SHALL be "Foundry — Construction Template"
- [x] Google Fonts — Montserrat 400–800 loads via `<link>` tags in the root layout
