# Template: Mint (Architecture & Interior Design Template)

## Purpose

Mint is a single-page interior design landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Interior Design" website design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router with
static export + React 19 + Tailwind CSS 4 + TypeScript.

The design: a sticky white navbar with the "Mint." wordmark, six anchor
links, a teal-outlined dark-mode toggle and a full-screen mobile menu
panel; a photo hero on `#home` under a teal multiply wash ("Interior
Design Studio" eyebrow, "Experience Interior Design" h1, `Get Started`);
a three-card services band on `#service` ("What we offer"); a four-item
FAQ-style "Why Us" band on `#why-us`; a four-quote testimonial band on
`#testimonials` (initial-letter avatars); a four-image works gallery on
`#works`; a three-post blog band on `#blog`; and a dark `#212529` footer
on `#contact` with About / Navigation / Recent News / Newsletter columns,
four social circles and the Component Dock credit bar.

## Design reference (replication findings)

- **Original:** ColorLib "Interior Design" — free interior decorating
  website template (source: https://colorlib.com/wp/template/interior-design/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/mint` — the port is section-for-section
  from that app (layout, copy, colors, fonts, responsive behaviour). Its
  spec (`openspec/specs/template-mint/spec.md`) records the measured
  design tokens and the live preview reading (preview slug
  `interiordesign`).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`interiordesign-free-template.jpg`).
- **Section order (1:1):** Navbar ("Mint." wordmark → `#home`, Home ·
  About · Services · Projects · Blog · Contact, `Dark mode` toggle,
  mobile menu panel) → Hero (`#home`, seeded interior photo under a
  `bg-brand/30` multiply wash: "Interior Design Studio" eyebrow,
  "Experience Interior Design" h1, lorem blurb, `Get Started` →
  `#service`) → Services (`#service`, "Our services" eyebrow, "What we
  offer" h2, three cards: Interior Architecture, Interior Design,
  Furniture — lucide `Ruler`/`Sofa`/`Armchair` icons + identical blurbs)
  → Why Us (`#why-us`, "Why choose us" eyebrow, "Why Us" h2, four
  numbered FAQ cards with `CheckCircle2` icons: "1. What Should I Do If
  My Interior Broken?", "2. What Is Your Location?", "3. Robus
  Building", "4. What Is Your Main Services?") → Testimonials
  (`#testimonials`, "Happy clients" eyebrow, "Testimonials" h2, four
  quotes: Cloe Marena / Homeowner, Nathalie Channie / Interior
  Architect, Will Turner / Property Developer, Nicolas Stainer / Design
  Consultant — each with a brand-teal initial circle) → Works (`#works`,
  "Portfolio" eyebrow, "Our Works" h2, four figures with seeded images
  and gradient captions: Pool Decor, Seat Decor, Intuitive Idea,
  Decorations) → Blog (`#blog`, "Latest news" eyebrow, "Our Blog Posts"
  h2, three posts all titled "Architecture is ready to take the world to
  the next level" / "May 02 2019" with seeded covers) → Footer (dark
  `#212529` on `#contact`: About blurb + four social circles,
  Navigation (all six labels → `#home`), Recent News (three items →
  `#blog`), Newsletter form that clears on submit; © 2026 Mint + Component
  Dock credit bar).
- **Design tokens (from the React twin's `src/index.css`, measured from
  the original stylesheet):** brand teal **`#98ccd3`**, hover
  `#7dbfc8`, ink `#212529`, mist `#6c757d`, paper `#edf0f5`, coal
  `#212529`; font **"Nunito Sans"** (Google Fonts, weights
  300/400/600/700/900).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/mint-<n>/<w>/<h>`); icons → lucide-react
  (`Menu`, `X`, `Ruler`, `Sofa`, `Armchair`, `CheckCircle2`) + an inline
  SVG for the four social brand glyphs; no assets copied; forms/links
  are in-page anchors (no backend).

Mint lives in `apps/mint` and uses shared components from
`packages/ui` (Button, ButtonLink, cn) exactly like the React twin.

## Deviations from the React twin

- The React twin's `document.title` `useEffect` is replaced by the App
  Router `metadata` export (title "Mint — Architecture & Interior Design
  Template"); the description says "built with Next.js" instead of "with
  React" and lists the bands this page actually has.
- `next/font` is not used: the Google Fonts stylesheet loads via `<link>`
  tags in `layout.tsx`'s `<head>` (weights exactly as the React twin's
  `index.html`: `Nunito+Sans:wght@300;400;600;700;900`), because
  `next/font`'s bundler-only loader does not run under vitest.
- A `--color-primary-*` scale is added to `@theme` so the shared
  `packages/ui` `Button`/`ButtonLink` primary variants resolve to the
  brand teal (the React twin's `packages/ui` has the same dependency on
  a primary scale); every use site overrides the ground anyway, as in
  the React twin.
- No deploy target: the React spec's `homepage` line is omitted (the
  Next demo deploy target is an open decision recorded in PIPELINE.md).

## Requirements

### Requirement: Navbar

The system SHALL render a sticky top navigation bar with the "Mint"
wordmark linking to `#home`, six anchor links to the page's sections
(`Home`, `About`, `Services`, `Projects`, `Blog`, `Contact`), a
dark-mode toggle button, and a full-screen mobile menu panel.

#### Scenario: Navbar content

- **GIVEN** the Mint page is rendered
- **WHEN** the navbar loads
- **THEN** the wordmark SHALL link to the `#home` anchor and read "Mint."
- **AND** the primary navigation SHALL offer Home, About, Services, Projects, Blog and Contact links plus a dark-mode toggle button

#### Scenario: Visitor toggles dark mode

- **GIVEN** the page is rendered in light mode
- **WHEN** the visitor activates the dark-mode toggle
- **THEN** the `.dark` class SHALL be present on the document root and the toggle SHALL read "Light mode"
- **AND** activating it again removes the class and the toggle reads "Dark mode"

#### Scenario: Dark mode is cleaned up on unmount

- **GIVEN** the document root carries the `.dark` class
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root

#### Scenario: Visitor opens and closes the mobile menu

- **GIVEN** the navbar is rendered
- **WHEN** the visitor activates the menu control
- **THEN** a navigation landmark named "Mobile menu" SHALL appear with the same six links
- **AND** activating the close control — or following a link inside it — removes the panel again

### Requirement: Hero section

The system SHALL render a full-width hero on `#home` whose interior
photograph sits under a teal multiply wash, with the eyebrow "Interior
Design Studio", the level-1 headline "Experience Interior Design", a
supporting paragraph and a `Get Started` call to action pointing at
`#service`.

#### Scenario: Hero content

- **GIVEN** the page has loaded
- **WHEN** the hero is in view
- **THEN** the headline SHALL be the only level-1 heading on the page
- **AND** the backdrop image SHALL carry descriptive alternative text while the wash overlay is decorative

#### Scenario: Hero image seed

- **GIVEN** the hero is rendered
- **WHEN** the image source is inspected
- **THEN** it SHALL be a seeded picsum placeholder for `mint-hero`

### Requirement: Services section

The system SHALL render a services band on `#service` with the eyebrow
"Our services", the level-2 heading "What we offer" and three cards —
`Interior Architecture`, `Interior Design`, `Furniture` — each with a
brand-teal lucide icon and a blurb.

#### Scenario: Services content

- **GIVEN** the services band is rendered
- **WHEN** the visitor counts the cards
- **THEN** three cards with the three titles SHALL be present, each with its icon and blurb

### Requirement: Why Us section

The system SHALL render a "Why Us" band on `#why-us` with the eyebrow
"Why choose us", the level-2 heading "Why Us" and four numbered FAQ
cards, each a `CheckCircle2` icon, a question heading and an answer
paragraph.

#### Scenario: Why Us content

- **GIVEN** the why-us band is rendered
- **WHEN** the visitor scans it
- **THEN** the heading SHALL read "Why Us"
- **AND** the four numbered questions (What Should I Do If My Interior Broken?, What Is Your Location?, Robus Building, What Is Your Main Services?) SHALL be present

### Requirement: Testimonials section

The system SHALL render a testimonial band on `#testimonials` with the
eyebrow "Happy clients", the level-2 heading "Testimonials" and four
quote cards — a blockquote, a brand-teal initial-letter circle, the
author name and role (Cloe Marena / Homeowner, Nathalie Channie /
Interior Architect, Will Turner / Property Developer, Nicolas Stainer /
Design Consultant).

#### Scenario: Testimonials content

- **GIVEN** the testimonial band is rendered
- **WHEN** the visitor reads it
- **THEN** a level-2 heading SHALL read "Testimonials"
- **AND** all four attributions with their roles SHALL be present

### Requirement: Works section

The system SHALL render a works gallery on `#works` with the eyebrow
"Portfolio", the level-2 heading "Our Works" and four figures — each a
seeded image whose alt text is descriptive, plus a gradient caption with
the project title (Pool Decor, Seat Decor, Intuitive Idea, Decorations).

#### Scenario: Works content

- **GIVEN** the works band is rendered
- **WHEN** the visitor scans it
- **THEN** four project images with captions SHALL be present
- **AND** the image seeds SHALL follow the `mint-work-<n>` family

### Requirement: Blog section

The system SHALL render a blog band on `#blog` with the eyebrow "Latest
news", the level-2 heading "Our Blog Posts" and three post cards, each
with a seeded cover image, the date "May 02 2019" and the title
"Architecture is ready to take the world to the next level".

#### Scenario: Blog content

- **GIVEN** the blog band is rendered
- **WHEN** the visitor scans it
- **THEN** three post cards SHALL be present with their dates and titles
- **AND** the image seeds SHALL follow the `mint-blog-<n>` family

### Requirement: Footer

The system SHALL render a dark (`#212529`) four-column footer on
`#contact` — About blurb with four social links (Facebook, X, LinkedIn,
Instagram), Navigation list, Recent News list, and a Newsletter form
(email input that clears on submit) — with a copyright bar linking
**Component Dock** at `https://www.componentdock.com/`.

#### Scenario: Footer content

- **GIVEN** the footer is rendered
- **WHEN** the visitor reads it
- **THEN** the four column headings (About, Navigation, Recent News, Newsletter) and the line "© 2026 Mint. All rights reserved." SHALL be present
- **AND** the four social links SHALL resolve to in-page anchors
- **AND** the Navigation links SHALL target `#home` and the Recent News links SHALL target `#blog`

#### Scenario: Newsletter clears on submit

- **GIVEN** the newsletter input holds an address
- **WHEN** the visitor submits the form
- **THEN** the input SHALL be cleared

### Requirement: Document metadata

The layout SHALL export `metadata` with the title "Mint — Architecture
& Interior Design Template" and a description of the template; the
static export SHALL carry that title in `out/index.html`.

#### Scenario: Title is exported

- **GIVEN** the app is built with static export
- **WHEN** `out/index.html` is inspected
- **THEN** the `<title>` SHALL be "Mint — Architecture & Interior Design Template"

### Requirement: Google Fonts

The layout SHALL load the reference's typeface — Nunito Sans (weights
300–900) — from Google Fonts via `<link>` tags in the root layout, and
the static export SHALL contain that stylesheet link.

#### Scenario: Font stylesheets in the export

- **GIVEN** the app is built with static export
- **WHEN** `out/index.html` is inspected
- **THEN** a `fonts.googleapis.com/css2` link for `Nunito+Sans:wght@300;400;600;700;900` with `display=swap` SHALL be present

### Requirement: Page composition

The page SHALL compose the bands in the reference order inside the
standard landmarks (`header`, `main`, `footer`), with resolvable in-page
anchors for every `#`-link.

#### Scenario: Full page render

- **GIVEN** the Mint app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar in the banner landmark, all sections in the main landmark, and the footer in the contentinfo landmark
- **AND** there SHALL be exactly one banner, one main, one contentinfo, and one level-1 heading

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside the main landmark are listed in document order
- **THEN** their ids SHALL be `home`, `service`, `why-us`, `testimonials`, `works`, `blog`, matching the reference order

#### Scenario: In-page anchors

- **GIVEN** the page is rendered
- **WHEN** every anchor with an `href` starting with `#` is collected
- **THEN** each fragment target SHALL resolve to an element that exists in the document

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `figure`/`article`, `footer`), expose the mobile menu and
dark mode as named controls, name every icon-only control with
`aria-label`, and mark decorative imagery `aria-hidden`.

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is rendered
- **WHEN** a screen reader walks the landmarks
- **THEN** one `header`, one `main`, one `footer` and the named sections SHALL be announced
- **AND** every icon-only control SHALL expose an accessible name

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/mint/` may contain "ColorLib"/"Colorlib" or a colorlib.com
URL — code, comments, CSS, markup, metadata and filenames included.
Provenance lives only in this spec, `TEMPLATES.md` and the PR; where the
source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead. The source template's
name is the generic phrase "Interior Design", which appears in ordinary
copy (eyebrow "Interior Design Studio", service card "Interior Design",
the page's own title) exactly as in the React twin — content, not
provenance; likewise "Architecture" in the blog post title.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/mint/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navbar — "Mint." wordmark → `#home`, Home/About/Services/Projects/Blog/Contact links, dark-mode toggle with unmount cleanup, mobile menu
- [x] Hero — level-1 heading "Experience Interior Design", eyebrow, blurb, seeded `mint-hero` image, Get Started → `#service`
- [x] Services — "What we offer" h2 + three cards (Interior Architecture, Interior Design, Furniture) with icons and blurbs
- [x] Why Us — "Why Us" h2 + four numbered FAQ cards with CheckCircle2 icons
- [x] Testimonials — "Testimonials" h2 + four quotes with initial-letter circles
- [x] Works — "Our Works" h2 + four figures with captions and `mint-work-<n>` seeds
- [x] Blog — "Our Blog Posts" h2 + three posts with covers, dates and `mint-blog-<n>` seeds
- [x] Footer — four columns (About, Navigation, Recent News, Newsletter), four social links, `id="contact"`, © 2026 line, newsletter clears on submit
- [x] Document metadata — `metadata` export with title "Mint — Architecture & Interior Design Template"
- [x] Google Fonts — Nunito Sans 300–900 `<link>` stylesheet in the export
- [x] Page composition — landmarks, section order, in-page anchor sweep
- [x] Accessibility — landmarks, named icon controls, decorative imagery hidden
- [x] Component Dock attribution — footer link to https://www.componentdock.com/
- [x] No source-site references — provenance grep over app source and export
