# Template: Facade (Architecture Template)

## Purpose

Facade is a single-page architecture landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "Arclabs" website template design (see TEMPLATES.md),
built under a different name with the monorepo stack: Next.js (static
export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Arclabs" — architecture template
  (source: https://colorlib.com/wp/template/arclabs/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/facade` (port section-for-section:
  layout, copy, colors, fonts, responsive behaviour).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`arclabs-free-template.jpg`) and the live preview
  https://preview.colorlib.com/theme/arclabs/.
- **Section order (1:1):**
  1. Navbar: wordmark "Facade." + Home, About, Services, Projects, Blog,
     Contact (anchor links + dark-mode toggle + mobile menu).
  2. Hero (`#home`): tagline "Building for Society" + level-1 "Future
     Architechure" + "View project" ghost button (`#projects`) over a
     navy-overlaid city-skyline photo, plus Facebook / X / Instagram
     social circles.
  3. Feature tiles (`#services`): Creative Design, Experienced Style,
     Product Research, Affordable Price — icon, title, blurb cards.
  4. About (`#about`): photo with the tan corner square + "About Us" /
     "We are world number one Company" blurb + "Read More" (`#projects`).
  5. Recent work (`#projects`): "Recent Work" / "View Our Project" +
     filters All, Popular, Latest, Following, Upcoming + four project
     cards (Dell Villa New York ×2, Eedn Park Singapore, Sky Build
     Paris) with the "Architecture, Modern Design" badge.
  6. Video call-to-action (no id): navy photo band, circular play
     button (`#projects`), "View Our Project" heading, duration
     "05:35".
  7. Testimonials (`#testimonial`): "Testimonials" / "Happy Clients" +
     three quotes (Danyel Yarde, Manel djuice, Mark Alviro Wiens), each
     "CEO & Founder".
  8. Brand logos (no id): five seeded logo placeholders, grayscale.
  9. Footer (`id="contact"`): wordmark + blurb, Top Products / Quick
     Links / Features / Resources columns, newsletter form, Facebook /
     X / LinkedIn socials, copyright + Component Dock credit.
- **Design tokens (from the React twin's `src/index.css`, extracted
  from the reference `css/main.css`):**
  - Primary **tan/bronze `#cea06c`**; hover `#b98a55`.
  - Ink navy `#263a4e`; muted `#87898f`; light section background
    `#f9f9ff`; footer navy `#0e1424`; hero overlay `rgba(5,10,52,.6)`.
  - Primary scale `#faf3ea`…`#46311f` so any shared ui `primary`
    variants resolve to the brand tan.
  - Fonts: **"Roboto Condensed"** (headings) + **"Roboto"** (body),
    Google Fonts, weights exactly as the React twin's `index.html`
    (`Roboto:wght@300;400;500;700`, `Roboto+Condensed:wght@400;700`).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/facade-<n>/<w>/<h>` — the seed family is renamed
  to the app's own name; the React twin still uses the source slug
  here); icons → lucide-react + inline SVG brand icons; no assets
  copied; the newsletter form keeps the twin's preventDefault +
  clear-on-submit behaviour (no backend).

Facade lives in `apps/facade` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, Card, cn) — the React twin
imports the same set from `@free-react-templates/ui`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"Facade", anchor links to the page's sections, a dark-mode toggle
button, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Facade page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Facade" and links to Home, About, Services, Projects, Blog, and Contact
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

The system SHALL render a full-width hero with a tagline, a level-1
headline, a "View project" button, and social links.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the tagline "Building for Society"
- **AND** it SHALL contain a level-1 heading "Future Architechure"
- **AND** it SHALL show a "View project" button

#### Scenario: Hero social links

- **GIVEN** the hero is displayed
- **WHEN** the hero actions are inspected
- **THEN** it SHALL show Facebook, X, and Instagram links

### Requirement: Feature tiles

The system SHALL render four feature tiles: "Creative Design",
"Experienced Style", "Product Research", and "Affordable Price".

#### Scenario: Feature tiles content

- **GIVEN** the page is rendered
- **WHEN** the feature tiles are displayed
- **THEN** it SHALL show tiles titled "Creative Design", "Experienced Style", "Product Research", and "Affordable Price"
- **AND** each tile SHALL carry a blurb

### Requirement: About section

The system SHALL render an about section with a heading "We are world
number one Company" and a "Read More" link.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain the heading "We are world number one Company"
- **AND** it SHALL show the "About Us" eyebrow, a blurb, and a "Read More" link

### Requirement: Recent work section

The system SHALL render a recent work section with a heading, a filter
bar, and four project cards.

#### Scenario: Recent work content

- **GIVEN** the page is rendered
- **WHEN** the recent work section is displayed
- **THEN** it SHALL contain the eyebrow "Recent Work" and the heading "View Our Project"
- **AND** it SHALL show filter buttons "All", "Popular", "Latest", "Following", and "Upcoming"
- **AND** it SHALL show the project cards "Dell Villa, New York", "Eedn Park, Singapore", and "Sky Build, Paris"

#### Scenario: Project filtering

- **GIVEN** the recent work section is displayed
- **WHEN** the user presses a filter button (e.g. "Popular")
- **THEN** only the projects tagged with that filter SHALL remain visible
- **AND** pressing "All" SHALL restore every card

### Requirement: Call-to-action section

The system SHALL render a call-to-action band with a heading, a video
play button, and a duration label.

#### Scenario: Call-to-action content

- **GIVEN** the page is rendered
- **WHEN** the call-to-action band is displayed
- **THEN** it SHALL contain the heading "View Our Project"
- **AND** it SHALL show a play button linking to `#projects` and a duration label "05:35"

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and three
client quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the eyebrow "Testimonials" and the heading "Happy Clients"
- **AND** it SHALL show quotes from "Danyel Yarde", "Manel djuice", and "Mark Alviro Wiens"
- **AND** each quote SHALL be attributed "CEO & Founder"

### Requirement: Brand logos section

The system SHALL render a brand logos strip.

#### Scenario: Brand logos content

- **GIVEN** the page is rendered
- **WHEN** the brand logos section is displayed
- **THEN** it SHALL show at least three brand logo placeholders

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter
signup, a social links row, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns "Top Products", "Quick Links", "Features", and "Resources"
- **AND** it SHALL show a newsletter email input with a "Subscribe" button
- **AND** it SHALL show social links Facebook, X, and LinkedIn
- **AND** it SHALL show the copyright line "© 2026 Facade. All rights reserved."

#### Scenario: Newsletter submit

- **GIVEN** the newsletter form is displayed
- **WHEN** the user types an address and presses "Subscribe"
- **THEN** the form SHALL NOT navigate or reload the page
- **AND** the input SHALL be cleared

### Requirement: Document metadata

The system SHALL export App Router `metadata` with the page title
"Facade — Architecture Template" and a description naming the template
and its framework.

#### Scenario: Metadata export

- **GIVEN** the app is built
- **WHEN** `layout.tsx` is inspected
- **THEN** `metadata.title` SHALL be "Facade — Architecture Template"
- **AND** `metadata.description` SHALL mention the architecture landing template and Next.js

### Requirement: Google Fonts

The system SHALL load Roboto (300/400/500/700) and Roboto Condensed
(400/700) from Google Fonts via `<link>` tags in the root layout.

#### Scenario: Font stylesheets

- **GIVEN** the page is rendered
- **WHEN** the document head is inspected
- **THEN** a `fonts.googleapis.com/css2` stylesheet SHALL request `Roboto:wght@300;400;500;700` and `Roboto+Condensed:wght@400;700`
- **AND** the theme SHALL map `--font-sans` to Roboto and `--font-display` to Roboto Condensed

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, the reference section order, and every in-page anchor
resolving.

#### Scenario: Landmarks

- **GIVEN** the Facade page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL sit in the banner landmark, all sections in the main landmark, and the footer in the contentinfo landmark
- **AND** exactly one level-1 heading SHALL exist

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** their ids SHALL be `home`, `services`, `about`, `projects`, (no id — video band), `testimonial`, (no id — brand strip)

#### Scenario: In-page anchors

- **GIVEN** the page is rendered
- **WHEN** every anchor whose href starts with `#` is swept
- **THEN** each fragment SHALL resolve to an element that exists on the page
- **NOTE** the reference's Navbar "Blog" link points at `#blog`, but the
  page has no blog section — the label is kept verbatim and the href now
  points at `#home` (documented deviation, same treatment as iteration
  56 `motif`).

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/facade/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/facade/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source template name in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Facade", links to Home, About, Services, Projects, Blog, Contact, dark toggle with unmount cleanup, mobile menu
- [x] Hero section — tagline "Building for Society", level-1 "Future Architechure", "View project" button, Facebook/X/Instagram links
- [x] Feature tiles — "Creative Design", "Experienced Style", "Product Research", "Affordable Price", each with a blurb
- [x] About section — heading "We are world number one Company" + "Read More"
- [x] Recent work section — "Recent Work" / "View Our Project", five filters, four cards, filtering behaviour
- [x] Call-to-action section — heading "View Our Project", play button, "05:35"
- [x] Testimonials section — "Happy Clients" + three named quotes
- [x] Brand logos section — at least three brand logo placeholders
- [x] Footer — four link columns, newsletter form (clears on submit), Facebook/X/LinkedIn, copyright line
- [x] Document metadata — title "Facade — Architecture Template" via the `metadata` export
- [x] Google Fonts — Roboto + Roboto Condensed via `<link>` in the root layout
- [x] Page composition — banner/main/contentinfo landmarks, reference section order, every `#`-anchor resolves
- [x] Per-app gate `bash scripts/verify-app.sh facade` passes (tsc, eslint, 100% coverage vitest, static export)
