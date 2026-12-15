# Template: Foyer (Interior Design Template)

## Purpose

Foyer is a single-page interior design landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Interior" website design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router with static
export + React 19 + Tailwind CSS 4 + TypeScript.

The design: a sticky white navbar with a topbar (phone + email), a
"Foyer." wordmark, six anchor links, a gold-outlined dark-mode toggle and a
mobile menu panel; a photo hero on `#home` ("Precise concept design for
stylish living" + `Get Started`); a three-card services band ("What we
offer to our clients"); a three-figure gallery ("Our Recent Works may
impress you"); a six-card features band ("Some Features that Made us
Unique"); a two-card testimonial band; a dark call-to-action strip
("Request quote now"); a two-post blog band; and a dark navy footer with
About Us / Newsletter / Follow Us columns, four social circles, quick
links and the Component Dock credit bar.

## Design reference (replication findings)

- **Original:** ColorLib "Interior" — interior design template
  (source: https://colorlib.com/wp/template/interior/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/foyer` — the port is
  section-for-section from that app (layout, copy, colors, fonts,
  responsive behaviour). Its spec
  (`openspec/specs/template-foyer/spec.md`) records the measured design
  tokens and the live preview reading.
- **Secondary reference:** the TEMPLATES.md screenshot
  (`interior-free-template-1.jpg`) and the live preview
  https://preview.colorlib.com/theme/interior/.
- **Section order (1:1):** Navbar (topbar `+953 012 3654 896` /
  `hello@componentdock.com`, "Foyer." wordmark → `#home`, Home · About ·
  Services · Projects · Blog · Contact, `Dark mode` toggle, mobile menu
  panel) → Hero (`#home`, seeded interior photo under a black overlay:
  "Foyer / Interior Design" eyebrow, "Precise concept design for stylish
  living" h1, blurb, `Get Started` → `#services`) → Services (`#services`,
  "Our services" eyebrow, "What we offer to our clients" h2, three cards:
  Interior Design, Architecture Design, Concept Design, each with a lucide
  icon + blurb) → Gallery (`#projects`, "Our works" eyebrow, "Our Recent
  Works may impress you" h2, three figures with seeded images, captions
  and `More Details` → `#projects`) → Features (`#about`, "Why choose us"
  eyebrow, "Some Features that Made us Unique" h2, six cards: Expert
  Technicians, Professional Service, Great Support, Technical Skills,
  Highly Recomended, Positive Reviews) → Testimonials (id-less, "Reviews"
  eyebrow, "Testimonial from our Clients" h2, two quotes with seeded
  round avatars: Mark Alviro Wiens / CEO, Interior Co., Lina Harrington /
  Client, Dream Home) → CTA (id-less dark strip: "Looking for a quality
  and affordable interior design?" h2 + `Request quote now` → `#contact`)
  → Blog (`#blog`, "Our blog" eyebrow, "Ongoing Exhibitions from the
  scratch" h2, two posts: Low Cost Advertising, Creative Outdoor Ads) →
  Footer (dark `#04091e` on `#contact`: About Us blurb, Newsletter form
  that clears on submit, Follow Us with four social circles + quick links;
  © 2026 Foyer + Component Dock credit bar).
- **Design tokens (from the React twin's `src/index.css`, measured from
  the original stylesheet):** brand gold **`#c6b069`**, hover `#a8914f`,
  ink `#222222`, mist `#6c757d`, paper `#f9f9ff`, coal `#04091e`;
  font **"Poppins"** (Google Fonts, weights 300–700).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/foyer-<n>/<w>/<h>`); icons → lucide-react
  (`Mail`, `Phone`, `Menu`, `X`, `Home`, `Compass`, `PenTool`,
  `ArrowRight`, `Users`, `Wrench`, `Headset`, `Star`, `ThumbsUp`,
  `Award`, `Quote`, `Calendar`) + an inline SVG for the four social brand
  glyphs; no assets copied; forms/links are in-page anchors (no backend).

Foyer lives in `apps/foyer` and uses shared components from
`packages/ui` (Button, ButtonLink, cn) exactly like the React twin.

## Deviations from the React twin

- The React twin's `document.title` `useEffect` is replaced by the App
  Router `metadata` export (title "Foyer — Interior Design Template");
  the description says "built with Next.js" instead of "with React" and
  lists the bands this page actually has.
- `next/font` is not used: the Google Fonts stylesheet loads via `<link>`
  tags in `layout.tsx`'s `<head>` (weights exactly as the React twin's
  `index.html`: `Poppins:wght@300;400;500;600;700`), because `next/font`'s
  bundler-only loader does not run under vitest.
- A `--color-primary-*` scale is added to `@theme` so the shared
  `packages/ui` `Button`/`ButtonLink` primary variants resolve to the
  brand gold (the React twin's `packages/ui` has the same dependency on a
  primary scale); every use site overrides the ground anyway, as in the
  React twin.
- No deploy target: the React spec's `homepage` line is omitted (the Next
  demo deploy target is an open decision recorded in PIPELINE.md).

## Requirements

### Requirement: Navbar

The system SHALL render a sticky top navigation bar with a topbar (phone
and email links), the "Foyer" wordmark linking to `#home`, six anchor
links to the page's sections (`Home`, `About`, `Services`, `Projects`,
`Blog`, `Contact`), a dark-mode toggle button, and a mobile menu panel.

#### Scenario: Navbar content

- **GIVEN** the Foyer page is rendered
- **WHEN** the navbar loads
- **THEN** the topbar SHALL show `+953 012 3654 896` and `hello@componentdock.com` as `tel:`/`mailto:` links
- **AND** the wordmark SHALL link to the `#home` anchor and read "Foyer"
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
photograph sits under a dark overlay, with the eyebrow "Foyer / Interior
Design", the level-1 headline "Precise concept design for stylish living",
a supporting paragraph and a `Get Started` call to action pointing at
`#services`.

#### Scenario: Hero content

- **GIVEN** the page has loaded
- **WHEN** the hero is in view
- **THEN** the headline SHALL be the only level-1 heading on the page
- **AND** the backdrop image SHALL carry descriptive alternative text while the overlay is decorative

#### Scenario: Hero image seed

- **GIVEN** the hero is rendered
- **WHEN** the image source is inspected
- **THEN** it SHALL be a seeded picsum placeholder for `foyer-hero`

### Requirement: Services section

The system SHALL render a services band on `#services` with the eyebrow
"Our services", the level-2 heading "What we offer to our clients", an
intro paragraph and three cards — `Interior Design`, `Architecture
Design`, `Concept Design` — each with a brand-gold lucide icon and a
blurb.

#### Scenario: Services content

- **GIVEN** the services band is rendered
- **WHEN** the visitor counts the cards
- **THEN** three cards with the three titles SHALL be present, each with its icon and blurb

### Requirement: Gallery section

The system SHALL render a gallery band on `#projects` with the eyebrow
"Our works", the level-2 heading "Our Recent Works may impress you", an
intro paragraph and three figures — each a seeded image whose alt text is
the caption ("Lavendar ambient interior", "Ambient interior", "Modern
living room"), a figcaption and a `More Details` link.

#### Scenario: Gallery content

- **GIVEN** the gallery band is rendered
- **WHEN** the visitor scans it
- **THEN** three project images with captions SHALL be present
- **AND** every `More Details` link SHALL target the `#projects` anchor

### Requirement: Features section

The system SHALL render a features band on `#about` with the eyebrow
"Why choose us", the level-2 heading "Some Features that Made us Unique",
an intro paragraph and six cards — `Expert Technicians`, `Professional
Service`, `Great Support`, `Technical Skills`, `Highly Recomended`,
`Positive Reviews` — each with a brand-gold lucide icon, a title and a
blurb.

#### Scenario: Features content

- **GIVEN** the features band is rendered
- **WHEN** the visitor counts the cards
- **THEN** six cards with the six titles SHALL be present

### Requirement: Testimonials section

The system SHALL render an id-less testimonial band with the eyebrow
"Reviews", the level-2 heading "Testimonial from our Clients" and two
quote cards — a brand-gold quote icon, a blockquote, a seeded round
avatar, and the attribution (Mark Alviro Wiens / CEO, Interior Co.; Lina
Harrington / Client, Dream Home).

#### Scenario: Testimonials content

- **GIVEN** the testimonial band is rendered
- **WHEN** the visitor reads it
- **THEN** a level-2 heading SHALL read "Testimonial from our Clients"
- **AND** both attributions with their roles SHALL be present

### Requirement: Call to action

The system SHALL render an id-less dark call-to-action strip with the
level-2 heading "Looking for a quality and affordable interior design?",
a supporting paragraph and a `Request quote now` button pointing at
`#contact`.

#### Scenario: CTA content

- **GIVEN** the call-to-action strip is rendered
- **WHEN** the visitor reads it
- **THEN** it SHALL show the quotation invitation and a link named "Request quote now" targeting `#contact`

### Requirement: Blog section

The system SHALL render a blog band on `#blog` with the eyebrow "Our
blog", the level-2 heading "Ongoing Exhibitions from the scratch" and two
posts, each with a seeded cover image, category, title, blurb and date.

#### Scenario: Blog content

- **GIVEN** the blog band is rendered
- **WHEN** the visitor scans it
- **THEN** the two post titles ("Low Cost Advertising", "Creative Outdoor Ads") SHALL be present with their dates

### Requirement: Footer

The system SHALL render a dark (`#04091e`) three-column footer on
`#contact` — About Us blurb, Newsletter form (email input that clears on
submit), Follow Us with four social links (Facebook, X, LinkedIn,
Instagram) and a quick-links list — with a copyright bar linking
**Component Dock** at `https://www.componentdock.com/`.

#### Scenario: Footer content

- **GIVEN** the footer is rendered
- **WHEN** the visitor reads it
- **THEN** the three column headings (About Us, Newsletter, Follow Us) and the line "Copyright © 2026 Foyer. All rights reserved." SHALL be present
- **AND** the four social links SHALL resolve to in-page anchors
- **AND** the quick links SHALL resolve to `#home`, `#about`, `#services`, `#projects`, `#blog` and `#contact`

#### Scenario: Newsletter clears on submit

- **GIVEN** the newsletter input holds an address
- **WHEN** the visitor submits the form
- **THEN** the input SHALL be cleared

### Requirement: Document metadata

The layout SHALL export `metadata` with the title "Foyer — Interior
Design Template" and a description of the template; the static export
SHALL carry that title in `out/index.html`.

#### Scenario: Title is exported

- **GIVEN** the app is built with static export
- **WHEN** `out/index.html` is inspected
- **THEN** the `<title>` SHALL be "Foyer — Interior Design Template"

### Requirement: Google Fonts

The layout SHALL load the reference's typeface — Poppins (weights
300–700) — from Google Fonts via `<link>` tags in the root layout, and
the static export SHALL contain that stylesheet link.

#### Scenario: Font stylesheets in the export

- **GIVEN** the app is built with static export
- **WHEN** `out/index.html` is inspected
- **THEN** a `fonts.googleapis.com/css2` link for `Poppins:wght@300;400;500;600;700` with `display=swap` SHALL be present

### Requirement: Page composition

The page SHALL compose the bands in the reference order inside the
standard landmarks (`header`, `main`, `footer`), with resolvable in-page
anchors for every `#`-link.

#### Scenario: Full page render

- **GIVEN** the Foyer app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar in the banner landmark, all sections in the main landmark, and the footer in the contentinfo landmark
- **AND** there SHALL be exactly one banner, one main, one contentinfo, and one level-1 heading

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside the main landmark are listed in document order
- **THEN** their ids SHALL be `home`, `services`, `projects`, `about`, the id-less testimonial band, the id-less call to action, `blog`, matching the reference order

#### Scenario: In-page anchors

- **GIVEN** the page is rendered
- **WHEN** every anchor with an `href` starting with `#` is collected
- **THEN** each fragment target SHALL resolve to an element that exists in the document

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `figure`, `footer`), expose the mobile menu and dark mode as
named controls, name every icon-only control with `aria-label`, and mark
decorative imagery `aria-hidden`.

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
under `apps/foyer/` may contain "ColorLib"/"Colorlib" or a colorlib.com
URL — code, comments, CSS, markup, metadata and filenames included.
Provenance lives only in this spec, `TEMPLATES.md` and the PR; where the
source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead. The source template's
name is the generic word "Interior", which appears in ordinary copy
(service title "Interior Design", blog category "Interior") exactly as in
the React twin — content, not provenance.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/foyer/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navbar — topbar phone/email, "Foyer." wordmark → `#home`, Home/About/Services/Projects/Blog/Contact links, dark-mode toggle with unmount cleanup, mobile menu
- [x] Hero — level-1 heading "Precise concept design for stylish living", eyebrow, blurb, seeded `foyer-hero` image, Get Started → `#services`
- [x] Services — "What we offer to our clients" h2 + three cards with icons and blurbs
- [x] Gallery — "Our Recent Works may impress you" h2 + three figures with captions and More Details → `#projects`
- [x] Features — "Some Features that Made us Unique" h2 + six cards with icons and blurbs
- [x] Testimonials — "Testimonial from our Clients" h2 + two quotes with seeded avatars
- [x] Call to action — quotation invitation + "Request quote now" → `#contact`
- [x] Blog — "Ongoing Exhibitions from the scratch" h2 + two posts with covers and dates
- [x] Footer — three columns (About Us, Newsletter, Follow Us), four social links, `id="contact"`, quick links, © 2026 line, newsletter clears on submit
- [x] Document metadata — `metadata` export with title "Foyer — Interior Design Template"
- [x] Google Fonts — Poppins 300–700 `<link>` stylesheet in the export
- [x] Page composition — landmarks, section order, in-page anchor sweep
- [x] Accessibility — landmarks, named icon controls, decorative imagery hidden
- [x] Component Dock attribution — footer link to https://www.componentdock.com/
- [x] No source-site references — provenance grep over app source and export
