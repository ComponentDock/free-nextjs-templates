# Template: Beamline (Architecture Template)

## Purpose

Beamline is a single-page architecture landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "Archlab" website template design (see TEMPLATES.md),
built under a different name with the monorepo stack: Next.js (static
export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Archlab" — Free Bootstrap 4 architecture
  template (source: https://colorlib.com/wp/template/archlab/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/beamline` (port section-for-section:
  layout, copy, colors, fonts, responsive behaviour).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`archlab-free-template.jpg`) and the live preview
  https://preview.colorlib.com/theme/archlab/.
- **Section order (1:1):**
  1. Navbar: wordmark "Beamline." + Home, About, Team, Services, Project,
     Blog, Contact (anchor links + dark-mode toggle + mobile menu).
  2. Hero (`#home`): "Modern Innovative Architecture" + "From as low as
     $20…" blurb + **Explore Projects** (`#projects`) / **Watch our
     video** (`#about`) pill buttons over a dark photo gradient.
  3. Green process band (`#services`): Design Process, Supervision,
     Budget Planning + "Build a Home For You" CTA → `#quote`.
  4. Quote section (`#quote`): photo column with the overlaid "Be Part of
     our Business / **Request A Quote**" form (First Name, Last Name,
     Select Your Services [Construction, Renovation, Interior Design,
     Exterior Design, Painting], Phone, Message) beside the about column
     (`#about`, "Beamline" + two blurbs).
  5. Stats band (no id): Years of Experienced 25, Project Done 120,
     Licensed Architect 35, Happy Customers 800 over a dark photo.
  6. Projects (`#projects`): "Our Unique Latest Projects" + 6 cards
     (Geometric Building, Twin Office, Cultural Complex Centre,
     Riverside Pavilion, Skyline Loft, Harbour View House) + View
     Portfolio.
  7. Testimonials (`#team`): "Happy Clients" + 3 quotes (Roger Scott,
     Lara Jimenez, Michael Chen).
  8. Pricing (`#pricing`): "Price & Plans" + Planning Solution
     $78/$88/$98 per month (middle plan featured) + Get Started.
  9. Blog (`#blog`): "Recent Blog" + 4 post cards + Read More.
  10. Footer (`id="contact"`): wordmark + blurb, socials (Facebook, X,
      LinkedIn), Community / About Us / Company link columns, contact
      strip (address, phone, email), copyright + Component Dock credit.
- **Design tokens (from the React twin's `src/index.css`, extracted
  from the reference `css/style.css`):**
  - Primary **green `#96bb7c`** (buttons, accents, process band, quote
    overlay); hover `#7da363`.
  - Ink `#212529`; muted `#6c757d`; light section background `#f8f9fa`;
    footer charcoal `#0f101c`.
  - Primary scale `#f2f7ee`…`#35472c` so any shared ui `primary`
    variants resolve to the brand green.
  - Font: **"Nunito Sans"** (Google Fonts), weights 300/400/600/700/800
    (variable optical size axis, exactly the request the React twin's
    `index.html` makes).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/beamline-<n>/<w>/<h>`); icons → lucide-react
  (flaticon glyphs recreated as lucide equivalents) + inline SVG brand
  icons; quote form prevents default (no backend); video button → styled
  play button; no assets copied.

Beamline lives in `apps/beamline`. It uses no `packages/ui` components —
the React twin imports none either (its spec mentions Button/ButtonLink
but no component uses them), so the app ships no workspace UI dependency.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Beamline", anchor links to the page's sections, a dark-mode toggle
button, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Beamline page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Beamline" and links to Home, About, Team, Services, Project, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Dark toggle unmount cleanup

- **GIVEN** the navbar has been rendered and dark mode enabled
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the open-menu button
- **THEN** a mobile menu with the same links SHALL open
- **AND** pressing a link or the close button SHALL close it

### Requirement: Hero section

The system SHALL render a full-width hero with a level-1 headline, a
blurb, and two action links.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Modern Innovative Architecture"
- **AND** it SHALL show the "Explore Projects" and "Watch our video" links

### Requirement: Process band

The system SHALL render a green band with three process cards and a CTA
card: "Design Process", "Supervision", "Budget Planning", and "Build a
Home For You".

#### Scenario: Process band content

- **GIVEN** the page is rendered
- **WHEN** the process band is displayed
- **THEN** it SHALL show cards titled "Design Process", "Supervision", and "Budget Planning" each with a blurb
- **AND** it SHALL show a "Build a Home For You" call-to-action linking to the quote form

### Requirement: Quote form

The system SHALL render a quote form with a "Select Your Services"
selector and a "Request A Quote" button, beside an about column headed
"Beamline".

#### Scenario: Quote form content

- **GIVEN** the page is rendered
- **WHEN** the quote form is displayed
- **THEN** it SHALL show a service selector with options including "Construction", "Renovation", and "Interior Design"
- **AND** it SHALL show a "Request A Quote" submit button

#### Scenario: Form behaviour

- **GIVEN** the quote form is displayed
- **WHEN** the user types into the First Name, Last Name, Phone, and Message fields, selects a service, or submits the form
- **THEN** the controlled inputs SHALL reflect the typed values
- **AND** submitting SHALL NOT navigate or reload the page

#### Scenario: About column

- **GIVEN** the page is rendered
- **WHEN** the quote section is displayed
- **THEN** it SHALL show a level-2 heading "Beamline" with the two about blurbs

### Requirement: Stats band

The system SHALL render a stats band with four counters: "Years of
Experienced", "Project Done", "Licensed Architect", and "Happy
Customers".

#### Scenario: Stats band content

- **GIVEN** the page is rendered
- **WHEN** the stats band is displayed
- **THEN** it SHALL show the four stat labels "Years of Experienced", "Project Done", "Licensed Architect", and "Happy Customers"

### Requirement: Projects section

The system SHALL render a projects section titled "Our Unique Latest
Projects" with six project cards and "View Portfolio" links.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain a level-2 heading "Our Unique Latest Projects"
- **AND** it SHALL show project cards such as "Geometric Building", "Twin Office", and "Cultural Complex Centre"
- **AND** it SHALL show six "View Portfolio" links

### Requirement: Testimonials section

The system SHALL render a testimonials section titled "Happy Clients"
with client quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show a level-2 heading "Happy Clients"
- **AND** it SHALL show testimonial authors including "Roger Scott"

### Requirement: Pricing section

The system SHALL render a pricing section titled "Price & Plans" with
three plans and "Get Started" buttons.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show a level-2 heading "Price & Plans"
- **AND** it SHALL show three "Planning Solution" plans with monthly prices and a "Get Started" button each

### Requirement: Blog section

The system SHALL render a blog section titled "Recent Blog" with four
post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show a level-2 heading "Recent Blog"
- **AND** it SHALL show four post cards titled "Make Peace With Your Broken Pieces" with "Read More" links

### Requirement: Footer

The system SHALL render a footer with link columns, social links, a
contact strip, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns "Community", "About Us", and "Company" and a copyright line
- **AND** it SHALL show social links (Facebook, X, LinkedIn)

#### Scenario: Contact anchor

- **GIVEN** the footer is rendered
- **WHEN** every `#`-anchor on the composed page is inspected
- **THEN** each SHALL resolve to an element that exists (the footer carries `id="contact"`)

### Requirement: Document metadata

The system SHALL export App Router page metadata with the document title
"Beamline — Architecture Template" (the React twin sets
`document.title` via a `useEffect`; the App Router `metadata` export
replaces it).

#### Scenario: Metadata title

- **GIVEN** the app is built
- **WHEN** the layout metadata is read
- **THEN** the title SHALL be "Beamline — Architecture Template"

### Requirement: Google Fonts

The system SHALL load Nunito Sans (weights 300, 400, 600, 700, 800 on
the variable optical-size axis) from Google Fonts via `<link>` tags in
the root layout's `<head>` — exactly the request the React twin's
`index.html` makes. `next/font` is not used because its bundler-only
loader does not run under vitest.

#### Scenario: Font stylesheets

- **GIVEN** the layout is rendered
- **WHEN** the document head is inspected
- **THEN** a `fonts.googleapis.com/css2` stylesheet requesting Nunito Sans SHALL be present

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, in the reference's section order, and every in-page anchor
SHALL resolve.

#### Scenario: Full page render

- **GIVEN** the Beamline app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** there SHALL be exactly one banner, one main, one level-1 heading and one contentinfo landmark

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** their ids SHALL be home, services, quote, (untitled stats band), projects, team, pricing, blog

#### Scenario: In-page anchors resolve

- **GIVEN** the page is rendered
- **WHEN** every anchor whose href starts with `#` is inspected
- **THEN** each fragment SHALL match the id of an element on the page

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer. The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/beamline/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/beamline/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `bash scripts/verify-app.sh beamline` passes (typecheck, lint, 100% coverage, build)
- [x] `npx openspec validate --specs` passes
- [x] Replication fidelity: section order, green `#96bb7c` brand, Nunito Sans, dark footer `#0f101c`
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar SHALL show the site name "Beamline" and links to Home, About, Team, Services, Project, Blog, and Contact, a dark-mode toggle (with unmount cleanup) and a mobile menu
- [x] Hero section — it SHALL contain a level-1 heading "Modern Innovative Architecture"
- [x] Process band — it SHALL show "Design Process", "Supervision", "Budget Planning" and the "Build a Home For You" CTA
- [x] Quote form — it SHALL show the service selector and "Request A Quote" button that does not navigate on submit
- [x] Stats band — it SHALL show the four stat labels
- [x] Projects section — it SHALL contain a heading "Our Unique Latest Projects" with six "View Portfolio" links
- [x] Testimonials section — it SHALL contain a heading "Happy Clients"
- [x] Pricing section — it SHALL contain a heading "Price & Plans"
- [x] Blog section — it SHALL contain a heading "Recent Blog"
- [x] Footer — it SHALL show link columns and a copyright line
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark, in the reference order, with every `#`-anchor resolving
- [x] Document metadata — the title SHALL be "Beamline — Architecture Template"
- [x] Google Fonts — Nunito Sans loads via `<link>` tags in the root layout
