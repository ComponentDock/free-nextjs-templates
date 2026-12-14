# Template: Archon (Architecture Template)

## Purpose

Archon is a single-page architecture/agency landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Alpha" website template design (see TEMPLATES.md), built under the
assigned name **Archon** with the monorepo stack: Next.js App Router
(static export) + React 19 + Tailwind CSS 4 + TypeScript.

- **Original:** ColorLib "Alpha" — free HTML architecture template
  (source: https://colorlib.com/wp/template/alpha/).

## Design reference (replication findings)

- **Primary reference:** the React recreation's finished source at
  `/root/free-react-templates/apps/archon` — ported section-for-section
  (layout, copy, colors, responsive behaviour); react-router/Vite bits
  converted to App Router conventions (document title effect →
  `metadata` in `src/app/layout.tsx`; components that hold state are
  `'use client'`). Secondary reference: the TEMPLATES.md screenshot
  (`alpha-free-template.jpg`) and the live preview
  `https://preview.colorlib.com/theme/alpha/`, from which the React twin
  extracted the design tokens below.
- **Section order (1:1):**
  1. Navbar (banner): "Archon." logo (anchor to `#home`), links Home /
     Inner Page / Contact us, a Dropdown control (Menu One / Menu Two /
     Menu Three), a black "Get a quote" pill CTA → `#footer`, a
     dark-mode toggle, and a mobile menu (Open/Close menu).
  2. Hero (`#home`): full-width photo with an overlapping blockquote
     (level-1 tagline with a coral "modern websites" accent + author
     "Adam Aderson" and photo), a bordered "Get Quote" box (blurb +
     black "Get a quote" button → `#footer`), and a "Share me please!"
     row with Facebook/Twitter share links.
  3. Mission (`#mission`): two alternating image/text blocks (label
     "Our Mission", headings "Structures that speak to the sky" and "A
     practice built on craft and curiosity", "Our Mission" button →
     `#services`), the second block carrying three counters — 30,210
     Share / 9,102 Likes / 40,244 Love.
  4. Services (`#services`): intro (label "Our Services", heading
     "Everything a building needs, under one roof", "Contact Us"
     button → `#footer`) + four icon cards — Square, Technology,
     Brilliant Ideas, Blueprint — each with a blurb.
  5. News (`#news`): grey band (label "Ideas & Publications", heading
     "Keep up to date") with four dated cards (date, title, blurb,
     "Read more") overlapping the band, plus an "Our Blog Posts"
     button.
  6. Testimonials (`#testimonials`): carousel of three people (Adam
     Aderson, Lukas Devlin, Kayla Bryant) with photo + quote, Prev/Next
     controls that wrap around both ends.
  7. Footer (contentinfo): dark `#191919` — About Us widget with a
     "Learn more" button, two Navigation columns, five social links
     (Facebook, Twitter, LinkedIn, Google, YouTube), a Subscribe form
     with client-side email validation (error/success messages), Recent
     Posts, the copyright line "© 2026 Archon. All rights reserved.",
     and the Component Dock credit.
- **Design tokens (extracted by the React twin from the reference's
  `style.css`):** brand coral `#ff926b` (buttons, active/hover nav
  links), hover coral `#ffa585`; near-black `#000` (headings, hero box
  2px border, black "Get a quote" button, navbar CTA pill); light band
  `#f5f5f5` (mission/news/testimonials), nav bottom border `#f7f7f7`
  (`--color-line: #e6e6e6`), muted text `#878787`, share circles
  `#dedede`; footer `#191919`; buttons are pill-shaped
  (`border-radius: 30px`).
- **Font:** "Montserrat" (Google Fonts, loaded via `<link>` in the root
  layout) throughout.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/archon-<n>/<w>/<h>`); icons → lucide-react with
  inline SVG brand glyphs; the hero box + quote overlap the photo via
  negative margins exactly like the React twin; copy is the React
  twin's architecture-agency copy; no assets copied.

Archon lives in `apps/archon` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Design tokens

| Token              | Value     | Evidence in the reference                                                                                                 |
| ------------------ | --------- | ------------------------------------------------------------------------------------------------------------------------- |
| Brand (coral)      | `#ff926b` | live sheet paints `background` on `.btn.btn-primary` ×22 — style.css, preview `https://preview.colorlib.com/theme/alpha/` |
| Brand hover        | `#ffa585` | `style.css` hover rule                                                                                                    |
| Ink (near-black)   | `#000000` | headings, hero box border, navbar CTA                                                                                     |
| Paper (light band) | `#f5f5f5` | mission / news / testimonials bands                                                                                       |
| Mist (muted text)  | `#878787` | secondary copy                                                                                                            |
| Coal (footer)      | `#191919` | footer background, `padding: 70px 0`                                                                                      |
| Line (borders)     | `#e6e6e6` | nav bottom border, dividers                                                                                               |

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Archon",
anchor links to the page's sections, a dropdown menu, a CTA button, a
dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Archon page is rendered
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the site name "Archon" and links for Home, Inner
  Page, and Contact us
- **AND** it SHALL show a "Dropdown" control, a "Get a quote" CTA, and a
  dark-mode toggle button

#### Scenario: Dropdown menu

- **GIVEN** the navbar is displayed
- **WHEN** the user activates the Dropdown control
- **THEN** a menu with Menu One, Menu Two, and Menu Three SHALL be shown
- **AND** activating the control again SHALL hide it

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the class SHALL be removed when the navbar unmounts

#### Scenario: Mobile menu

- **GIVEN** the navbar is displayed
- **WHEN** the user presses the "Open menu" button
- **THEN** a mobile menu with the same links SHALL be shown
- **AND** pressing "Close menu" SHALL hide it

### Requirement: Hero section

The system SHALL render a full-width photo hero with an overlapping
blockquote (quote + author), a bordered "Get Quote" box with a button, and
a share row.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading with the template tagline
  (with a coral "modern websites" accent)
- **AND** it SHALL show the author name "Adam Aderson" with a photo
- **AND** it SHALL show a "Get Quote" box with a blurb and a "Get a
  quote" button

#### Scenario: Share row

- **GIVEN** the hero is displayed
- **WHEN** the share row is rendered
- **THEN** it SHALL contain the text "Share me please!"
- **AND** it SHALL show Facebook and Twitter share links

### Requirement: Mission section

The system SHALL render a mission section with two alternating blocks and
three counters.

#### Scenario: Mission blocks

- **GIVEN** the page is rendered
- **WHEN** the mission section is displayed
- **THEN** it SHALL contain the subtitle "Our Mission"
- **AND** it SHALL contain two level-2 headings with mission copy
- **AND** the first block SHALL show an image and an "Our Mission" button

#### Scenario: Counters

- **GIVEN** the second mission block is displayed
- **WHEN** the counters render
- **THEN** it SHALL show the numbers 30,210, 9,102, and 40,244
- **AND** each counter SHALL have a label (Share, Likes, Love)

### Requirement: Services section

The system SHALL render a services section with an intro and four service
cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain the label "Our Services" and a heading
  introducing the services
- **AND** it SHALL show four cards titled Square, Technology, Brilliant
  Ideas, and Blueprint
- **AND** each card SHALL have a blurb
- **AND** the intro SHALL show a "Contact Us" button

### Requirement: News section

The system SHALL render a news section with a grey band, four dated
entries, and an "Our Blog Posts" button.

#### Scenario: News content

- **GIVEN** the page is rendered
- **WHEN** the news section is displayed
- **THEN** it SHALL contain the subtitle "Ideas & Publications" and the
  heading "Keep up to date"
- **AND** it SHALL show four entries, each with a date, a title, a
  blurb, and a "Read more" link
- **AND** it SHALL show an "Our Blog Posts" button

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with three people and
previous/next controls.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the subtitle "What They Say" and the heading
  "Testimonials"
- **AND** it SHALL show the first testimonial (Adam Aderson) with a
  photo and quote

#### Scenario: Carousel navigation

- **GIVEN** the testimonials carousel is displayed
- **WHEN** the user presses Next
- **THEN** the next testimonial SHALL be shown
- **AND** pressing Prev SHALL show the previous one
- **AND** the carousel SHALL wrap around at both ends

### Requirement: Footer

The system SHALL render a dark footer with an about widget, navigation
columns, social icons, a subscribe form, recent posts, and a copyright
line.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show "About Us" with a "Learn more" button
- **AND** it SHALL show two navigation columns of links
- **AND** it SHALL show five social links (Facebook, Twitter, LinkedIn,
  Google, YouTube)
- **AND** it SHALL show a "Subscribe" form and a "Recent Posts" list
- **AND** it SHALL show a copyright line containing "All rights reserved"

#### Scenario: Subscribe validation

- **GIVEN** the subscribe form is displayed
- **WHEN** the user submits an invalid or empty email
- **THEN** an error message SHALL be shown
- **AND** no success message SHALL be shown

#### Scenario: Subscribe success

- **GIVEN** the subscribe form is displayed
- **WHEN** the user submits a valid email address
- **THEN** a success message SHALL be shown

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and page metadata for the document title.

#### Scenario: Full page render

- **GIVEN** the Archon app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the sections SHALL appear in order with ids `home`, `mission`,
  `services`, `news`, `testimonials`
- **AND** every in-page `#` anchor SHALL resolve to an element that
  exists

#### Scenario: Document title

- **GIVEN** the root layout is rendered
- **WHEN** the metadata is read
- **THEN** `metadata.title` SHALL be "Archon — Architecture Template"
- **AND** the exported `out/index.html` SHALL contain that title

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/archon/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/archon/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — site name "Archon", Home / Inner Page / Contact us links, Dropdown (Menu One/Two/Three), "Get a quote" CTA, dark-mode toggle with unmount cleanup, mobile Open/Close menu
- [x] Hero section — level-1 tagline with coral accent, "Adam Aderson" author + photo, "Get Quote" box with blurb and button, "Share me please!" row with Facebook/Twitter links
- [x] Mission section — "Our Mission" label, two alternating blocks with level-2 headings, counters 30,210 / 9,102 / 40,244 with labels
- [x] Services section — "Our Services" label + heading, four cards (Square, Technology, Brilliant Ideas, Blueprint) with blurbs, "Contact Us" button
- [x] News section — "Ideas & Publications" + "Keep up to date", four dated entries with "Read more", "Our Blog Posts" button
- [x] Testimonials section — "What They Say" + "Testimonials", first testimonial Adam Aderson, Prev/Next wrap around both ends
- [x] Footer — "About Us" + "Learn more", two navigation columns, five social links, Subscribe form with error/success, Recent Posts, "All rights reserved" copyright
- [x] Page composition — banner/main/contentinfo landmarks, section ids in order (`home`, `mission`, `services`, `news`, `testimonials`), all `#` anchors resolve, `metadata.title` "Archon — Architecture Template" in `out/index.html`
