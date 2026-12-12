# Template: Craftora (Web Agency Landing Page)

## Purpose

Craftora is a single-page web-agency landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of a
free ColorLib website-template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router (static export),
React 19, Tailwind CSS 4, TypeScript.

Naming (docs/conventions.md rule): the template ships as **Craftora** — a
single lowercase word that differs from the source design's name; the source
name is never the app folder, npm package or brand. Provenance stays in this
spec, `TEMPLATES.md` and the commit/PR text.

## Design reference (replication findings)

- **Original:** ColorLib "Chimper" — web-agency / studio landing site
  (source link in TEMPLATES.md).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/craftora` — ported section-for-section
  (same layout, copy, colors, responsive behaviour), converting its idioms
  to App Router conventions (no router needed here: one static page,
  `metadata` export instead of `document.title`, `'use client'` only where
  component state or event handlers require it — Navbar (dark-mode toggle +
  Services dropdown), Hero (rotating expert word), Testimonials (carousel),
  Footer newsletter submit handler).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/chimper/ and the TEMPLATES.md
  screenshot (`chimper-free-template.jpg`).
- **Section order (1:1):** TopBar (phone + email + socials) → sticky Navbar
  (Craftora wordmark, Home / Work / About / Blog / Contact anchors, Services
  dropdown with four service links, Moon/Sun dark-mode toggle) → Hero
  (full-bleed photo with black/40 overlay, "We Are Expert in" + rotating
  word, "We Make Beautiful Things", Hire Us button) → Welcome (black band:
  play-button + "Welcome To Craftora An Awward Winning Web Agency", studio
  photo, four service tiles with lucide icons + Read More links) → Values
  ("Our Values" / "Our Mission" / "Our Philosophy" with ghost numbers
  `01.`–`03.`) → Featured Projects (heading with underline bar, 3 cards
  with hover overlay revealing name + category, Show All Works button) →
  Testimonials (heading with underline bar, quote carousel of 4, prev/next
  arrows + dot navigation) → Blog (heading with underline bar, 3 article
  cards with author • date • category meta and Continue Reading links) →
  CtaBand (`#contact` black-on-primary band "Hire Us & Let's Get Started") →
  Footer (About Us + Features columns, Follow Us socials, Subscribe
  Newsletter form, build-time-year copyright, Component Dock credit).
- **Design tokens (from the React recreation's stylesheet, which extracted
  them from the source Bootstrap theme + `css/style.css`):** brand indigo
  **`#0d0cb5`** (primary-500, scale `#ecebfb`→`#050542`), section
  backgrounds `#cccccc` (paper), `#000000` (band), `#333333` (night),
  ghost numbers `#f2f4f5`, body text `#4d4d4d` (ink), muted `#737373`.
  Class-based dark mode toggled on `<html>` (`@custom-variant dark`).
  Font: **"Quicksand"** (300/400/500/700/900) via Google Fonts `<link>` in
  the root layout.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/craftora-<n>/<w>/<h>`); icons → lucide-react +
  inline-SVG brand socials; no assets copied.

Craftora lives in `apps/craftora` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Design tokens

| Token                                      | Value                                                                 | Evidence in the reference                                                                                      |
| ------------------------------------------ | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Brand indigo                               | `#0d0cb5` (primary-500; `#4d4bcf` primary-400)                        | reference Bootstrap theme `--primary`, nav active state, section-heading underline, carousel dots, play button |
| Band / paper / night / ghost / ink / muted | `#000000` / `#cccccc` / `#333333` / `#f2f4f5` / `#4d4d4d` / `#737373` | reference `css/style.css` section backgrounds and text colors                                                  |

## Requirements

### Requirement: Top contact bar

The system SHALL render a top contact bar with a phone link, an email link,
and social links.

#### Scenario: Top bar content

- **GIVEN** the Craftora page is rendered
- **WHEN** the top bar is displayed
- **THEN** it SHALL show a `tel:` phone link "+1 292 3293 4238" and a
  `mailto:` link "info@yourdomain.com"
- **AND** it SHALL show Facebook, X, Instagram, and LinkedIn social links

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the site name
"Craftora", anchor links to the page's sections, a Services dropdown, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Craftora page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Craftora" and links to Home,
  Work, About, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Services dropdown

- **GIVEN** the navbar is rendered
- **WHEN** the Services button is pressed
- **THEN** the dropdown SHALL open (`aria-expanded` true) and show Web
  Applications, WordPress Dev, Mobile Applications, and eCommerce links
- **AND** pressing it again SHALL close the dropdown

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-viewport hero with a background photo under a
dark overlay, a headline with a rotating expert word, a lead line, and a
call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading starting "We Are Expert in"
  with an inline rotating word
- **AND** it SHALL show the line "We Make Beautiful Things" and a "Hire Us"
  button linking to `#contact`
- **AND** the hero SHALL show a seeded placeholder background image

#### Scenario: Word rotation

- **GIVEN** the hero is rendered
- **WHEN** two seconds elapse
- **THEN** the rotating word SHALL advance Web Apps → WordPress → Mobile
  Apps → Web Apps on each interval

### Requirement: Welcome section

The system SHALL render a black welcome band with a play-button video link,
a welcome heading, a studio photo, and four service tiles.

#### Scenario: Welcome content

- **GIVEN** the page is rendered
- **WHEN** the welcome section is displayed
- **THEN** it SHALL contain the heading "Welcome To Craftora An Awward
  Winning Web Agency" and a "Play the welcome video" link
- **AND** it SHALL show four service tiles (Web Design, Branding &
  Identity, Art Direction, Copywriting), each with a blurb and a Read More
  link, plus a seeded studio photo

### Requirement: Values section

The system SHALL render a values section with three numbered value cards.

#### Scenario: Values content

- **GIVEN** the page is rendered
- **WHEN** the values section is displayed
- **THEN** it SHALL show ghost numbers `01.`, `02.`, `03.` with the
  headings "Our Values", "Our Mission", and "Our Philosophy"
- **AND** each card SHALL carry a blurb

### Requirement: Featured projects section

The system SHALL render a featured-projects section with a heading, three
project cards, and a call-to-action button.

#### Scenario: Projects content

- **GIVEN** the page is rendered
- **WHEN** the projects section is displayed
- **THEN** it SHALL contain the heading "Featured Projects" and three cards
  named "Project Name 1..3" with categories (Web Application, Branding,
  Website) and seeded placeholder images
- **AND** it SHALL show a "Show All Works" button

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with a heading, four
quotes, and arrow/dot navigation.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the heading "Testimonials" and the first
  testimonial by "John Smith" with a seeded avatar image
- **AND** it SHALL show Previous/Next buttons and one dot per testimonial

#### Scenario: Carousel navigation

- **GIVEN** the testimonials section is rendered
- **WHEN** the Next control is pressed
- **THEN** the shown testimonial SHALL advance to "Christine Aguilar"
- **AND** Previous SHALL return to "John Smith", and dot 4 SHALL select
  "Bruce Rogers" and be marked `aria-current`

### Requirement: Blog section

The system SHALL render a blog section with a heading and three article
cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain the heading "Blog" and three cards titled
  "Create Beautiful Website In Less Than An Hour"
- **AND** each card SHALL show its author (Ham Brook / James Phelps ×2),
  the date "Jan 18, 2019", a News link, a blurb, a Continue Reading link,
  and a seeded image

### Requirement: Contact CTA band

The system SHALL render a full-width call-to-action band linking to the
`#contact` anchor.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL render a link named "Hire Us & Let's Get Started"

### Requirement: Footer

The system SHALL render a footer with an About Us blurb, a Features link
column, social links, a newsletter form, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the About Us blurb, Features links (About Us,
  Services, Testimonials, Contact Us), Follow Us socials, and a
  "Subscribe Newsletter" form with an email input and Send button
- **AND** it SHALL show a copyright line with the build-time year and
  "Craftora"

#### Scenario: Newsletter submit without navigation

- **GIVEN** the newsletter form is rendered
- **WHEN** the submit button is pressed
- **THEN** the page SHALL NOT navigate away or reload

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and page metadata carrying the document title.

#### Scenario: Full page render

- **GIVEN** the Craftora page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the TopBar + Navbar in the banner
  landmark, all sections in the main landmark, and the Footer in the
  contentinfo landmark
- **AND** the page metadata title SHALL be "Craftora — Web Agency Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (docs/conventions.md rule). The credit is chrome, not source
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
under `apps/craftora/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the PR; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/craftora/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Top contact bar — phone `tel:` link and email `mailto:` link plus four social links
- [x] Navigation bar — site name "Craftora", Home / Work / About / Blog / Contact anchors, Services dropdown, dark-mode toggle
- [x] Hero section — level-1 heading "We Are Expert in" with rotating word, "We Make Beautiful Things", Hire Us button
- [x] Welcome section — heading "Welcome To Craftora An Awward Winning Web Agency" with four service tiles
- [x] Values section — ghost numbers 01.–03. with Our Values / Our Mission / Our Philosophy
- [x] Featured projects section — heading "Featured Projects" with three cards and Show All Works
- [x] Testimonials section — heading "Testimonials" with four quotes and arrow/dot navigation
- [x] Blog section — heading "Blog" with three dated article cards
- [x] Contact CTA band — "Hire Us & Let's Get Started" link
- [x] Footer — About Us + Features columns, socials, newsletter form, copyright
- [x] Page composition — banner/main/contentinfo landmarks and metadata title "Craftora — Web Agency Template"
