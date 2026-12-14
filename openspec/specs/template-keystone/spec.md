# Template: Keystone (Architecture Template)

## Purpose

Keystone is a single-page architecture studio landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
same free "Archi" website template design that the React pipeline
(`/root/free-react-templates`) already recreated faithfully (see
TEMPLATES.md), built under a **different name** with the monorepo stack:
Next.js App Router + React 19 + Tailwind CSS 4 + TypeScript + static export.

## Design reference (replication findings)

- **Original:** free "Archi" website template (source link in TEMPLATES.md).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/keystone` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), converting Vite
  conventions to Next App Router conventions (`metadata` instead of a
  `document.title` effect, `'use client'` only where state lives, static
  export valid).
- **Secondary reference:** the live preview
  (`https://preview.colorlib.com/theme/archi/`) and the TEMPLATES.md
  screenshot (`archi-free-template.jpg`): dark building hero with white
  uppercase headline, red sharp-corner CTA, navy section headings, red
  accent rules, light lilac service band.
- **Section order (1:1):** Navbar (Keystone wordmark + Home, About,
  Services, Work, Team, Blog, Contact, dark toggle, mobile menu) → Hero
  ("Focus on Design Quality" over building photo + Contact Us, slide
  indicator 01) → About ("52 Years of Experience in This Area" + blurb +
  About Us + two photos) → Services ("We Provide the Best Interior
  Solution for You" + Architecture, Interior Design, Urban Design cards) →
  Popular Work ("Our Best Recent Popular Work" + 4-photo grid + Downside
  Low House, Top Commercial Building, Big Building Concept — Melbourne,
  Australia) → Experience band ("Built on Half a Century of Craft" + blurb
  - About Us) → Team ("The Best Team We Have Ever Had" + Jhon Sunsa,
    Smith J White, Jayson Brouni) → Blog ("All Recent Articles From Us" +
    two article cards with Read More) → Footer (`#contact`: blurb + 4 social
    circles, Quick Links / New Products / Support columns, copyright,
    Component Dock credit).
- **Design tokens** (measured from the React twin's theme, which read them
  off the reference stylesheet): brand red `#ff1f1f` (hover `#d91818`);
  navy `#1f2b7b`; ink `#1d2434`; light bands `#f9f9ff` (paper) and
  `#f0e9ff` (lilac); muted text `#888888`; footer charcoal `#292c37`.
  Fonts: **Rajdhani** (display, uppercase) + **Poppins** (body), Google
  Fonts via `<link>` tags in the root layout.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/keystone-<n>/<w>/<h>`); icons → lucide-react +
  inline SVG brand icons; no assets copied.

Keystone lives in `apps/keystone` and uses no shared `packages/ui`
components (the React twin doesn't either — its navbar buttons and CTAs are
plain elements). It is a single static page (`output: 'export'`), so there
are no dynamic routes or server-only APIs.

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Keystone", anchor links to the page's sections, a dark-mode toggle button,
and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Keystone page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Keystone" (with a red dot) and links to Home, About, Services, Work, Team, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle label SHALL reflect the current mode ("Dark mode" / "Light mode")

#### Scenario: Dark-mode cleanup on unmount

- **GIVEN** the page is rendered and the dark class has been enabled
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root element

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a phone width
- **WHEN** the user presses the "Open menu" button
- **THEN** a full-screen mobile menu SHALL appear with the same links
- **AND** pressing a link or the "Close menu" button SHALL close it

### Requirement: Hero section

The system SHALL render a full-width hero over a darkened building photo
with a kicker, a level-1 headline, a blurb, a "Contact Us" button, and a
slide indicator.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Focus on Design Quality"
- **AND** it SHALL show the kicker "#1 Architecture Studio in United State", a blurb, and a "Contact Us" button linking to `#contact`
- **AND** it SHALL show a slide indicator "01"

#### Scenario: Hero image

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a background image with descriptive alt text hosted on `picsum.photos`

### Requirement: About section

The system SHALL render an about section with a heading "52 Years of
Experience in This Area", a blurb, an "About Us" button, and two photos.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain the heading "52 Years of Experience in This Area"
- **AND** it SHALL show a blurb, an "About Us" button, and two images

### Requirement: Services section

The system SHALL render a services section with a heading and three service
cards: "Architecture", "Interior Design", and "Urban Design".

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL contain a heading "We Provide the Best Interior Solution for You"
- **AND** it SHALL show cards titled "Architecture", "Interior Design", and "Urban Design", each with an icon and a blurb

### Requirement: Popular work section

The system SHALL render a portfolio section with a heading, a photo grid,
and three project cards with locations.

#### Scenario: Work content

- **GIVEN** the page is rendered
- **WHEN** the popular work section is displayed
- **THEN** it SHALL contain a heading "Our Best Recent Popular Work"
- **AND** it SHALL show the projects "Downside Low House", "Top Commercial Building", and "Big Building Concept", each with the location "Melbourne, Australia"
- **AND** it SHALL show a photo grid of at least four images

### Requirement: Experience band

The system SHALL render an experience band with a heading, a blurb, and an
"About Us" button.

#### Scenario: Band content

- **GIVEN** the page is rendered
- **WHEN** the experience band is displayed
- **THEN** it SHALL show the heading "Built on Half a Century of Craft", a blurb, and an "About Us" button linking to `#about`

### Requirement: Team section

The system SHALL render a team section with a heading and three team member
cards (name + role + photo).

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL contain a heading "The Best Team We Have Ever Had"
- **AND** it SHALL show the members "Jhon Sunsa", "Smith J White", and "Jayson Brouni" with their roles

### Requirement: Blog section

The system SHALL render a blog section with a heading and two article
cards, each with a "Read More" link.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "All Recent Articles From Us"
- **AND** it SHALL show two article cards, each with a title, a meta line, a blurb, and a "Read More" link

### Requirement: Footer

The system SHALL render a footer with a wordmark, a blurb, social links,
link columns, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Quick Links, New Products, Support) and the copyright line "© 2026 Keystone. All rights reserved."
- **AND** it SHALL show social links (Facebook, Twitter, LinkedIn, YouTube)

#### Scenario: Footer anchors

- **GIVEN** the page is rendered
- **WHEN** the footer's links are inspected
- **THEN** every `#`-anchor the footer links to SHALL resolve to an element on the page (the footer carries `id="contact"` for the Contact/FAQ/Privacy/Terms links)

### Requirement: Document metadata

The system SHALL export App Router metadata with the title "Keystone —
Architecture Template" (replacing the React twin's `document.title`
effect).

#### Scenario: Metadata title

- **GIVEN** the app's root layout is loaded
- **WHEN** the `metadata` export is inspected
- **THEN** `metadata.title` SHALL be "Keystone — Architecture Template"
- **AND** the rendered `<title>` in the static export SHALL match

### Requirement: Google Fonts

The system SHALL load the reference's fonts (Poppins body, Rajdhani
display) from Google Fonts via `<link>` tags in the root layout's `<head>`.

#### Scenario: Font stylesheets

- **GIVEN** the static export is produced
- **WHEN** `out/index.html` is inspected
- **THEN** it SHALL contain the Google Fonts stylesheet request for `Poppins:wght@400;500;600` and `Rajdhani:wght@500;600;700`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title, in the reference's section order.

#### Scenario: Full page render

- **GIVEN** the Keystone page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the sections SHALL appear in the order home, about, services, work, experience, team, blog

#### Scenario: In-page anchors

- **GIVEN** the composed page is rendered
- **WHEN** every anchor whose href starts with `#` is inspected
- **THEN** each SHALL resolve to an element with that id on the page

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer. The credit is chrome, not source content: it SHALL NOT change
the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/keystone/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/keystone/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `bash scripts/verify-app.sh keystone` passes (typecheck, lint, 100% coverage, build)
- [x] `npx openspec validate --specs` passes
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar shows the site name "Keystone" and links to Home, About, Services, Work, Team, Blog, and Contact; dark toggle + mobile menu work and the dark class is cleaned up on unmount
- [x] Hero section — it contains a level-1 heading "Focus on Design Quality" with kicker, blurb, Contact Us button, "01" indicator and picsum background
- [x] About section — it contains the heading "52 Years of Experience in This Area" with blurb, About Us button and two images
- [x] Services section — it contains the heading "We Provide the Best Interior Solution for You" and cards "Architecture", "Interior Design", "Urban Design" with icon and blurb
- [x] Popular work section — it contains the heading "Our Best Recent Popular Work", a photo grid, and the three project cards with locations
- [x] Experience band — it shows the heading "Built on Half a Century of Craft", a blurb and an "About Us" button
- [x] Team section — it contains the heading "The Best Team We Have Ever Had" with the three members and roles
- [x] Blog section — it contains the heading "All Recent Articles From Us" with two article cards and Read More links
- [x] Footer — it shows the wordmark, blurb, social links (Facebook, Twitter, LinkedIn, YouTube), the Quick Links / New Products / Support columns, and the copyright line
- [x] Page composition — banner/main/contentinfo landmarks, `metadata.title` = "Keystone — Architecture Template", section order home → about → services → work → experience → team → blog, every in-page anchor resolves
- [x] Fonts — the Poppins + Rajdhani stylesheets load from the root layout
