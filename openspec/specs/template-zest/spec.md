# Template: Zest (App Landing Showcase)

## Purpose

Zest is a single-page app-landing showcase template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Zeedapp" website template design (see TEMPLATES.md), built under the
assigned name **Zest** with the monorepo stack: Next.js App Router (static
export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Zeedapp" — SaaS & app landing startups template
  (source: https://colorlib.com/wp/template/zeedapp/).
- **Primary reference:** the React recreation's finished source at
  `/root/free-react-templates/apps/zest` — ported section-for-section
  (layout, copy, colors, responsive behaviour). Secondary reference: the
  TEMPLATES.md screenshot (`zeedapp-free-template.jpg`) and the live preview
  `https://preview.colorlib.com/theme/zeedapp/` (a compact demo-showcase
  page: "Zeedapp — SaaS & App Landing Startups Template"), from which the
  React twin extracted the design tokens below.
- **Section order (1:1):**
  1. Navbar (banner): "Zest." logo (anchor to `#home`) + a dark-mode toggle
     button (text flips between "Dark mode" and "Light mode").
  2. Hero (`#home`): eyebrow "SaaS & App Landing Template", level-1 "Zest
     is a SaaS & App Landing Startups Template", blurb, "Purchase Now"
     anchor to `#demos`, and three counter boxes — 10 total pages / 6 home
     pages / 4 blog pages — on a dark `#372940` panel with radial pink/violet
     glows.
  3. Demo showcase (`#demos`): "Demo Showcase" eyebrow + "Choose your
     favorite demo" heading + blurb, then a 6-card grid of home variants
     (Home One / background Slider, Home Two / Paralax Slider, Home Three /
     Gradiant Paralax, Home Four / Gradiant Color, Home Five / Gradiant
     Warm Canvas, Home Six / background video) and a 4-card grid of blog
     layouts (blog standard, blog with sidebar, blog left sidebar, blog
     details). Each card is a gradient swatch with an ArrowUpRight affordance
     (placeholder for the original thumbnail images — no assets copied) and
     a monospace uppercase title bar.
  4. CTA: "CREATE YOUR OWN WEBSITE TODAY !" + blurb + "Purchase Now"
     anchor to `#home`.
  5. Footer (contentinfo): copyright line + Component Dock credit.
- **Design tokens (extracted by the React twin from the reference's
  `style.css`):** primary pink/red `#f26367` (brand), demo-title pink
  `#f16266` (punch), hero overlay dark `#372940` (ink), counter numbers
  `#444` (ink-strong), counter labels `#555` (mist), footer background
  `#f9f9f9` (paper), demo-title background `#f3f3f3` (fog); buttons white
  bg / `#444` text inverting on hover; counter boxes white, radius 3px,
  soft shadow, number 50px/900; demo items shadow `0 0 13px
rgba(0,0,0,0.2)`; title bar min-height 80px, uppercase monospace 14px.
- **Font:** system sans stack (monospace reserved for demo titles) — no
  webfont is loaded.
- **Recreation decisions:** recreated as the same kind of showcase page
  (hero + demo-variant list + CTA + copyright footer), with gradient
  swatches rendered as styled cards; no assets copied. One copy adaptation
  from the React twin: the hero blurb names Next.js instead of React (this
  is the Next.js pipeline).

Zest lives in `apps/zest` and uses shared components from
`packages/ui` (Button).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                    |
| --------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#f26367` | live sheet paints it ×1 — `color` on `.copy-right`; style.css (5,975 B, sha256 2dfa14467729) · <https://preview.colorlib.com/theme/zeedapp/> |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
live-sheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Zest"
and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Zest page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Zest" linking to `#home`
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the `.dark` class SHALL be removed from the root element when the
  navbar unmounts

### Requirement: Hero section

The system SHALL render a hero with a headline, a blurb, a "Purchase Now"
button, and demo counts.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Zest is a SaaS & App
  Landing Startups Template"
- **AND** it SHALL show a "Purchase Now" button linking to `#demos`
- **AND** it SHALL show counts of 10 total pages, 6 home pages, and 4 blog
  pages

### Requirement: Demo showcase section

The system SHALL render a demo showcase section listing the template's
home-page and blog variants.

#### Scenario: Demo variants

- **GIVEN** the page is rendered
- **WHEN** the demo showcase section is displayed
- **THEN** it SHALL list at least six home variants including Slider,
  Parallax, Gradient, and Video
- **AND** it SHALL list "blog standard", "blog with sidebar", "blog left
  sidebar", and "blog details"
- **AND** every demo card SHALL be a link

### Requirement: CTA section

The system SHALL render a CTA section with a heading and a "Purchase Now"
button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "CREATE YOUR OWN WEBSITE TODAY !"
- **AND** it SHALL show a "Purchase Now" button linking to `#home`

### Requirement: Footer

The system SHALL render a footer with a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a copyright line naming Zest and the current year

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Zest app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, the
  Hero, demo showcase and CTA in the main landmark, and the Footer in the
  contentinfo landmark
- **AND** exactly one level-1 heading SHALL exist
- **AND** every in-page `#` anchor SHALL resolve to an element that exists
- **AND** the document title SHALL be "Zest — App Landing Template"
  (exposed as `metadata.title` in the root layout, rendered into
  `out/index.html` by the static export)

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
under `apps/zest/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/zest/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar shows the site name "Zest" and the dark-mode toggle (with unmount cleanup)
- [x] Hero section — level-1 heading "Zest is a SaaS & App Landing Startups Template", Purchase Now → `#demos`, counts 10/6/4
- [x] Demo showcase section — six home variants (Slider, Parallax, Gradient, Video) + four blog layouts, all ten cards are links
- [x] CTA section — heading "CREATE YOUR OWN WEBSITE TODAY !" + Purchase Now → `#home`
- [x] Footer — copyright line with the current year
- [x] Page composition — banner/main/contentinfo landmarks, one level-1, all `#` anchors resolve, `metadata.title` "Zest — App Landing Template" in `out/index.html`
