# Template: Anvil (Industrial & Technical Solutions Template)

## Purpose

Anvil is a single-page industrial landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Industrie" website design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router with static
export + React 19 + Tailwind CSS 4 + TypeScript.

The design: a sticky white navbar with a red topbar (email + phone), a
"Anvil." wordmark, six anchor links, a red-outlined dark-mode toggle and a
mobile menu panel; a photo hero under a black→red gradient with the
"Anvil / Industrial Solutions" eyebrow; a three-counter stats band; a
four-card "Our Specialty" services grid; a two-column "Let's grow
together" checklist + testimonial band; a two-column "See Our Video"
project band with a play overlay and a four-image gallery; a red promo
strip ("Contact us for quotations"); and a dark charcoal five-column
footer (Company / Navigations / Quick Menu / Europe / USA) with four
social circles and the Component Dock credit bar.

## Design reference (replication findings)

- **Original:** ColorLib "Industrie" — industrial website template
  (source: https://colorlib.com/wp/template/industrie/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/anvil` — the port is
  section-for-section from that app (layout, copy, colors, fonts,
  responsive behaviour). Its spec
  (`openspec/specs/template-anvil/spec.md`) records the measured design
  tokens and the live preview reading.
- **Secondary reference:** the TEMPLATES.md screenshot
  (`industrie-free-template.jpg`) and the live preview
  https://preview.colorlib.com/theme/industrie/.
- **Section order (1:1):** Navbar (topbar `youremail@domain.com` /
  `+1 291 2830 302`, "Anvil." wordmark → `#home`, Home · About ·
  Services · Projects · News · Contact, `Dark mode` toggle, mobile menu
  panel) → Hero (`#home`, seeded industrial photo under a black→transparent
  left gradient: "Anvil / Industrial Solutions" eyebrow, "Specialized
  Technical Solutions" h1, lorem blurb, `Get In Touch` → `#contact`,
  `Download` → `#projects`) → Stats (`#about`, "Let the number speaks
  for us." + 7000+ / 90+ / 2900+ counters) → Services (`#services`,
  "Our Specialty" h2, four cards: Automative Manufacturing, Mechanical
  Engineering, Oil & Gas Energy, Industrial Construction, each with a
  lucide icon, blurb and `Read More` → `#contact`) → Grow (`#news`,
  "Let's grow together" h2 + three-item checklist + testimonial card
  (quote, John Doe / CEO, XYZ Inc, seeded avatar)) → Projects
  (`#projects`, "See Our Video" h2 + two paragraphs, play-overlay video
  link, four-image gallery with alt captions) → Promo (id-less red strip:
  "Contact us for quotations" + `Get In Touch` → `#contact`) → Footer
  (dark `#25262a`, five columns: Anvil blurb + four social circles,
  Company, Navigations, Quick Menu, Europe + USA addresses; © 2026 +
  Component Dock credit bar).
- **Design tokens (from the React twin's `src/index.css`, measured from
  the original stylesheet):** brand red **`#f23a2e`**, hover `#d92a1f`,
  ink `#343a40`, mist `#6c757d`, paper `#edf0f5`, coal `#25262a`;
  fonts **"Nunito Sans"** (body + display, weights 300–900) and
  **"Roboto Mono"** (mono eyebrow labels, weights 400–500).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/anvil-<n>/<w>/<h>`); icons → lucide-react
  (`Mail`, `Phone`, `Menu`, `X`, `Cog`, `Fuel`, `Factory`, `HardHat`,
  `ArrowRight`, `CheckCircle2`, `Quote`, `Play`) + an inline SVG for the
  four social brand glyphs; no assets copied; forms/links are in-page
  anchors (no backend).

Anvil lives in `apps/anvil` and uses shared components from
`packages/ui` (ButtonLink, cn) exactly like the React twin.

## Deviations from the React twin

- The React twin's `document.title` `useEffect` is replaced by the App
  Router `metadata` export (title "Anvil — Industrial & Technical
  Solutions Template"); the description says "built with Next.js" instead
  of "with React" and lists the bands this page actually has.
- `next/font` is not used: the Google Fonts stylesheet loads via `<link>`
  tags in `layout.tsx`'s `<head>` (weights exactly as the React twin's
  `index.html`: `Nunito+Sans:wght@300;400;600;700;900` and
  `Roboto+Mono:wght@400;500`), because `next/font`'s bundler-only loader
  does not run under vitest.
- The footer element carries `id="contact"`: the reference's navbar,
  hero, promo, service cards and footer Navigations column all link to
  `#contact`, but no element in the React twin carries that id (dangling
  anchor). The footer is the natural contact target, so the Next port
  pins it there to keep the page-composition anchor sweep green — layout
  and copy are unchanged.
- A `--color-primary-*` scale is added to `@theme` so the shared
  `packages/ui` `ButtonLink` primary variant resolves to the brand red
  (the React twin's `packages/ui` has the same dependency on a primary
  scale); every use site overrides the ground anyway, as in the React
  twin.
- No deploy target: the React spec's `homepage` line is omitted (the Next
  demo deploy target is an open decision recorded in PIPELINE.md).

## Requirements

### Requirement: Navbar

The system SHALL render a sticky top navigation bar with a topbar (email
and phone links), the "Anvil." wordmark linking to `#home`, six anchor
links to the page's sections (`Home`, `About`, `Services`, `Projects`,
`News`, `Contact`), a dark-mode toggle button, and a mobile menu panel.

#### Scenario: Navbar content

- **GIVEN** the Anvil page is rendered
- **WHEN** the navbar loads
- **THEN** the topbar SHALL show `youremail@domain.com` and `+1 291 2830 302` as `mailto:`/`tel:` links
- **AND** the wordmark SHALL link to the `#home` anchor and read "Anvil"
- **AND** the primary navigation SHALL offer Home, About, Services, Projects, News and Contact links plus a dark-mode toggle button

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

### Requirement: Hero

The system SHALL render a full-width hero on `#home` whose industrial
photograph sits under a left-to-right dark gradient, with the eyebrow
"Anvil / Industrial Solutions", the level-1 headline "Specialized
Technical Solutions", one supporting sentence and two calls to action:
`Get In Touch` → `#contact` and `Download` → `#projects`.

#### Scenario: Hero content

- **GIVEN** the page has loaded
- **WHEN** the hero is in view
- **THEN** the headline SHALL be the only level-1 heading on the page
- **AND** the backdrop image SHALL carry descriptive alternative text while the gradient overlay is decorative

#### Scenario: Hero image seed

- **GIVEN** the hero is rendered
- **WHEN** the image source is inspected
- **THEN** it SHALL be a seeded picsum placeholder for `anvil-hero`

### Requirement: Stats section

The system SHALL render a stats band on `#about` with the heading "Let
the number speaks for us." and three stat counters (7000+, 90+, 2900+)
with labels.

#### Scenario: Stats content

- **GIVEN** the stats band is rendered
- **WHEN** the visitor reads it
- **THEN** a level-2 heading SHALL read "Let the number speaks for us."
- **AND** three counters with their labels SHALL be present

### Requirement: Services section

The system SHALL render a services band on `#services` with the eyebrow
"What we do", the level-2 heading "Our Specialty", an intro paragraph and
four cards — `Automative Manufacturing`, `Mechanical Engineering`,
`Oil & Gas Energy`, `Industrial Construction` — each with a brand-red
lucide icon, a blurb and a `Read More` link targeting `#contact`.

#### Scenario: Services content

- **GIVEN** the services band is rendered
- **WHEN** the visitor counts the cards
- **THEN** four cards with the four titles SHALL be present
- **AND** every card's Read More link SHALL target the `#contact` anchor

### Requirement: Grow section with testimonial

The system SHALL render a `#news` band with the eyebrow "Growth", the
level-2 heading "Let's grow together", a paragraph, a three-item
checklist with brand-red check icons, and a testimonial card (quote icon,
blockquote, seeded avatar, "John doe" / "CEO, XYZ Inc" attribution).

#### Scenario: Grow content

- **GIVEN** the grow band is rendered
- **WHEN** the visitor reads it
- **THEN** a level-2 heading SHALL read "Let's grow together"
- **AND** the three checklist items and the testimonial attribution SHALL be present

### Requirement: Projects section

The system SHALL render a projects band on `#projects` with the eyebrow
"Our work", the level-2 heading "See Our Video", two paragraphs, a
video-cover link with a play overlay (aria-labelled), and a four-image
gallery where each seeded image carries an alt caption that is repeated
as its figcaption.

#### Scenario: Projects content

- **GIVEN** the projects band is rendered
- **WHEN** the visitor scans it
- **THEN** the play link SHALL expose an accessible name mentioning the Anvil company video
- **AND** four gallery images with alt text and captions SHALL be present

### Requirement: Promo strip

The system SHALL render an id-less brand-red promo strip with the heading
"Contact us for quotations" and a `Get In Touch` call to action pointing
at `#contact`.

#### Scenario: Promo content

- **GIVEN** the promo strip is rendered
- **WHEN** the visitor reads it
- **THEN** it SHALL show "Contact us for quotations" and a contact button targeting `#contact`

### Requirement: Footer

The system SHALL render a dark (`#25262a`) five-column footer on
`#contact` — Anvil blurb + four social links (Facebook, X, LinkedIn,
Instagram), Company, Navigations, Quick Menu, and Europe/USA address
lists — with a copyright bar linking **Component Dock** at
`https://www.componentdock.com/`.

#### Scenario: Footer content

- **GIVEN** the footer is rendered
- **WHEN** the visitor reads it
- **THEN** the five column headings (Company, Navigations, Quick Menu, Europe, USA) and the line "Copyright © 2026 Anvil. All Rights Reserved." SHALL be present
- **AND** the four social links SHALL resolve to in-page anchors
- **AND** the Navigations column links SHALL resolve to `#home`, `#about`, `#services`, `#projects`, `#news` and `#contact`

### Requirement: Document metadata

The layout SHALL export `metadata` with the title "Anvil — Industrial &
Technical Solutions Template" and a description of the template; the
static export SHALL carry that title in `out/index.html`.

#### Scenario: Title is exported

- **GIVEN** the app is built with static export
- **WHEN** `out/index.html` is inspected
- **THEN** the `<title>` SHALL be "Anvil — Industrial & Technical Solutions Template"

### Requirement: Google Fonts

The layout SHALL load the reference's typefaces — Nunito Sans (weights
300–900) and Roboto Mono (weights 400–500) — from Google Fonts via
`<link>` tags in the root layout, and the static export SHALL contain
that stylesheet link.

#### Scenario: Font stylesheets in the export

- **GIVEN** the app is built with static export
- **WHEN** `out/index.html` is inspected
- **THEN** a `fonts.googleapis.com/css2` link for `Nunito+Sans:wght@300;400;600;700;900` and one for `Roboto+Mono:wght@400;500`, both with `display=swap`, SHALL be present

### Requirement: Page composition

The page SHALL compose the bands in the reference order inside the
standard landmarks (`header`, `main`, `footer`), with resolvable in-page
anchors for every `#`-link.

#### Scenario: Full page render

- **GIVEN** the Anvil app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar in the banner landmark, all sections in the main landmark, and the footer in the contentinfo landmark
- **AND** there SHALL be exactly one banner, one main, one contentinfo, and one level-1 heading

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside the main landmark are listed in document order
- **THEN** their ids SHALL be `home`, `about`, `services`, `news`, `projects`, the id-less promo strip, matching the reference order

#### Scenario: In-page anchors

- **GIVEN** the page is rendered
- **WHEN** every anchor with an `href` starting with `#` is collected
- **THEN** each fragment target SHALL resolve to an element that exists in the document

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`,
`section`, `footer`), expose the mobile menu and dark mode as named
controls, name every icon-only control with `aria-label`, and mark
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
under `apps/anvil/` may contain "ColorLib"/"Colorlib" or a colorlib.com
URL — code, comments, CSS, markup, metadata and filenames included.
Provenance lives only in this spec, `TEMPLATES.md` and the PR; where the
source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/anvil/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navbar — topbar email/phone, "Anvil." wordmark → `#home`, Home/About/Services/Projects/News/Contact links, dark-mode toggle with unmount cleanup, mobile menu
- [x] Hero — level-1 heading "Specialized Technical Solutions", eyebrow, blurb, seeded `anvil-hero` image, dark gradient overlay, Get In Touch → `#contact`, Download → `#projects`
- [x] Stats — "Let the number speaks for us." h2 + 7000+/90+/2900+ counters
- [x] Services — "Our Specialty" h2 + four cards with icons, blurbs and Read More → `#contact`
- [x] Grow — "Let's grow together" h2, three-item checklist, testimonial (John doe / CEO, XYZ Inc)
- [x] Projects — "See Our Video" h2, play-overlay link, four-image gallery with alt captions
- [x] Promo — "Contact us for quotations" + Get In Touch → `#contact`
- [x] Footer — five columns (Company, Navigations, Quick Menu, Europe, USA), four social links, `id="contact"`, © 2026 line
- [x] Document metadata — `metadata` export with title "Anvil — Industrial & Technical Solutions Template"
- [x] Google Fonts — Nunito Sans 300–900 + Roboto Mono 400–500 `<link>` stylesheets in the export
- [x] Page composition — landmarks, section order, in-page anchor sweep
- [x] Accessibility — landmarks, named icon controls, decorative imagery hidden
- [x] Component Dock attribution — footer link to https://www.componentdock.com/
- [x] No source-site references — provenance grep over app source and export
