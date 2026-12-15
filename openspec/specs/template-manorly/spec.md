# Template: Manorly (City real-estate agency & property showcase)

## Purpose

Manorly is a single-page real-estate landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Dreamrs" website design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router with static
export + React 19 + Tailwind CSS 4 + TypeScript.

The design: a white translucent header over a full-bleed aerial photograph
washed red-to-indigo, a left-aligned hero headline, a two-column "about us"
band with a counter row, a filterable project portfolio on a lavender
ground, a four-card service grid that closes on a red "Services" call-out, a
four-card luxury-apartment gallery, three blog teasers, and a near-black
four-column footer with a newsletter form.

## Design reference (replication findings)

- **Original:** ColorLib "Dreamrs" — real-estate template
  (source: https://colorlib.com/wp/template/dreamrs/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/manorly` — the port is section-for-section
  from that app (layout, copy, colors, fonts, responsive behaviour). Its
  spec (`openspec/specs/template-manorly/spec.md`) records the measured
  design tokens and the live preview reading (page title "Real_state ||
  Home").
- **Secondary reference:** the TEMPLATES.md screenshot
  (`dreamrs-free-template.jpg`) and the live preview
  https://preview.colorlib.com/theme/dreamrs/.
- **Section order (1:1):** Header (translucent white bar over the hero:
  hexagon-house "Manorly" mark, Home · About · Services + `Blog ▾`
  (Blog, Single Blog) + `Pages ▾` (Project, Apartment, Elements) + Contact
  Us + mobile menu) → Hero (`#home`, min 700px aerial city photo under the
  `5deg #f73347 → rgba(18,1,248,.2)` wash: "Dream" eyebrow, "Properties Now
  In City" h1, one-sentence blurb, no CTA) → About (`#about`, framed
  photograph left, "about us" label, "Hello City We are leader in
  properties." h2, lorem paragraph, `Learn More` → `#projects`, counters
  100 project · 300 clients · 150 member) → Projects (`#projects`, "our
  project" label, "Hello City We are leader in Projects." h2, four filters
  Architecture · Interior · Exterior · Drafting Landing with `aria-pressed`
  - live count, ten cards each with an `Exclusive Project`/`New Project`
    badge and the caption "Etiam tortor aliquet habitant") → Services
    (`#services`, "our services" label, four `#f4f4f4` cards — House Planning,
    House Build, Design & Build, Design & Build (the reference repeats the
    third card)) → Services call-out (brand-red band, "Hello City We are
    leader in Services." h2, lorem paragraph, `Learn more` → `#services`) →
    Gallery (`#gallery`, "Luxuries Apartment" label, four property cards:
    seeded photo, heart Like/Liked toggle, `Home Apartment` over `Detached
House For Sale`, 04 beds · 03 baths · 2400 sqft) → Blog (`#blog`, "our
    blog" label, three teasers: `Apartment` / date, h3 title, `N comment` ·
    `0 like`) → Footer (`#contact`, near-black `#030305`: About Us, Contact
    Info, Important Link, Newsletter with validating form, logo + Component
    Dock copyright bar).
- **Design tokens (from the React twin's `src/index.css`, measured from the
  original `css/style.css`):** brand red **`#ff3334`** (61 declarations),
  hero wash deep `#f73347`, ink `#030305` (footer ground), mist `#f9f9ff`,
  panel grey `#f4f4f4`, muted `#999999`; font **"Poppins"** (the
  reference's only typeface).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/manorly-<name>/<w>/<h>`); icons → lucide-react
  (`Menu`, `X`, `ChevronDown`, `Heart`, `BedDouble`, `Bath`, `Maximize`,
  `House`, `Hammer`, `PencilRuler`, `Building2`, `MessageCircle`,
  `ThumbsUp`) + an inline hexagon-and-house SVG logo; forms prevent default
  (no backend); no assets copied.

Manorly lives in `apps/manorly` and uses shared components from
`packages/ui` (ButtonLink, cn) exactly like the React twin.

## Deviations from the React twin

- The React twin's `document.title` `useEffect` is replaced by the App
  Router `metadata` export (title "Manorly — City Real Estate"); the
  description says "built with Next.js" instead of "with React".
- `next/font` is not used: the Google Fonts stylesheet loads via `<link>`
  tags in `layout.tsx`'s `<head>` (weights exactly as the React twin's
  `index.html`: `Poppins:wght@300;400;500;600;700`), because `next/font`'s
  bundler-only loader does not run under vitest.
- A `--color-primary-*` scale is added to `@theme` so the shared
  `packages/ui` `ButtonLink` primary variant resolves to the brand red
  (the React twin's `packages/ui` has the same dependency on a primary
  scale); every use site overrides the ground anyway, as in the React twin.
- No deploy target: the React spec's `CNAME`/`homepage` lines are omitted
  (the Next demo deploy target is an open decision recorded in
  PIPELINE.md).

## Requirements

### Requirement: Header

The system SHALL render a header over the hero with the Manorly mark and
wordmark, five primary navigation links (`Home`, `About`, `Services`,
`Blog`, `Contact Us`) and two disclosures — `Blog` (items `Blog`, `Single
Blog`) and `Pages` (items `Project`, `Apartment`, `Elements`) — plus a
mobile menu panel.

#### Scenario: Header content

- **GIVEN** the Manorly page is rendered
- **WHEN** the header loads
- **THEN** the header SHALL link "Manorly home" to the `#home` anchor and show the wordmark "Manorly"
- **AND** the primary navigation SHALL offer Home, About and Services links, a Blog disclosure button, a Pages disclosure button, and a Contact Us link

#### Scenario: Visitor opens and closes a navigation disclosure

- **GIVEN** the header is rendered
- **WHEN** the visitor activates the `Pages` control
- **THEN** the control reports `aria-expanded="true"` and the three page links appear
- **AND** activating it a second time reports `aria-expanded="false"` and removes them

#### Scenario: Visitor follows a disclosure item

- **GIVEN** the `Blog` disclosure is open
- **WHEN** the visitor follows the `Single Blog` item
- **THEN** the disclosure closes and the item disappears

#### Scenario: Visitor opens the mobile navigation

- **GIVEN** the header is rendered at any viewport
- **WHEN** the visitor activates the menu control
- **THEN** the control reports `aria-expanded="true"` and a navigation landmark named "Mobile" lists the same links
- **AND** following a link inside it closes the panel again

### Requirement: Hero

The system SHALL render a full-bleed hero at least 700px tall whose aerial
photograph sits under the reference's `5deg #f73347 → rgba(18,1,248,.2)`
gradient, with the eyebrow "Dream", a level-1 headline "Properties Now In
City" and one supporting sentence.

#### Scenario: Visitor lands on the page

- **GIVEN** the page has loaded
- **WHEN** the hero is in view
- **THEN** the headline is the only `h1` on the page
- **AND** the backdrop image carries descriptive alternative text and the wash is decorative

#### Scenario: Hero image seed

- **GIVEN** the hero is rendered
- **WHEN** the image source is inspected
- **THEN** it SHALL be a seeded picsum placeholder for `manorly-hero`

### Requirement: About with counters

The system SHALL render a two-column about band — photograph with a
brand-red frame on the left; on the right the label "about us", the heading
"Hello City We are leader in properties.", a paragraph, a `Learn More` call
to action pointing at `#projects`, and three counters: `100` project,
`300` clients, `150` member.

#### Scenario: Visitor reads the agency credentials

- **GIVEN** the about band is rendered
- **WHEN** the visitor scans it
- **THEN** a level-2 heading contains the word "leader" and the word "properties" is emphasised in the brand red
- **AND** exactly three counter values and their labels are present

#### Scenario: Framed photograph

- **GIVEN** the about band is rendered
- **WHEN** the photograph is inspected
- **THEN** its `src` is the seeded picsum placeholder `manorly-about` and its `alt` describes the scene

### Requirement: Filterable project portfolio

The system SHALL render a portfolio band with four category controls
(`Architecture`, `Interior`, `Exterior`, `Drafting Landing`) and ten project
cards, each carrying a `Exclusive Project` or `New Project` badge and the
caption "Etiam tortor aliquet habitant".

#### Scenario: Visitor filters the portfolio

- **GIVEN** the portfolio shows every project
- **WHEN** the visitor activates the `Interior` filter
- **THEN** only the projects classified Interior remain visible, the control reports `aria-pressed="true"` and the visible count is announced

#### Scenario: Visitor returns to another category

- **GIVEN** the portfolio shows only the Interior projects
- **WHEN** the visitor activates the `Architecture` filter
- **THEN** the Interior projects are replaced by the Architecture ones and the previous control reports `aria-pressed="false"`

#### Scenario: Default view

- **GIVEN** the page has just rendered
- **WHEN** the portfolio is inspected
- **THEN** the Architecture filter is pressed, four cards are visible and the live region reads "4 projects in Architecture"

### Requirement: Services grid

The system SHALL render a services band with the label "our services" and
four cards on `#f4f4f4` — `House Planning`, `House Build`, `Design & Build`,
`Design & Build` (the reference repeats the third card) — each with a
brand-red lucide icon and a one-sentence blurb.

#### Scenario: Visitor compares the four services

- **GIVEN** the services band is rendered
- **WHEN** the visitor counts the cards
- **THEN** four cards appear, two of them titled "Design & Build"

### Requirement: Services call-out

The system SHALL render a brand-red band with the heading "Hello City We
are leader in Services.", a supporting paragraph and a `Learn more` call to
action pointing at the services grid anchor.

#### Scenario: Visitor follows the call-out

- **GIVEN** the call-out is rendered
- **WHEN** the visitor activates "Learn more"
- **THEN** the link targets the `#services` anchor

### Requirement: Property gallery

The system SHALL render a gallery titled "Luxuries Apartment" holding four
property cards, each with a placeholder photograph, `Home Apartment` over
`Detached House For Sale`, the stats `04` beds, `03` baths, `2400 sqft`, and
a heart control that toggles between "Like" and "Liked".

#### Scenario: Visitor likes a property

- **GIVEN** a gallery card renders its heart in the resting state
- **WHEN** the visitor activates it
- **THEN** the control reports `aria-pressed="true"` and reads "Liked"
- **AND** activating it again returns it to "Like"

#### Scenario: Likes are independent

- **GIVEN** one card is liked
- **WHEN** the other cards are inspected
- **THEN** they remain unliked

### Requirement: Blog teasers

The system SHALL render three blog teasers, each with the category
`Apartment`, a publication date, a level-3 title and its comment/like
counts, headed by the label "our blog".

#### Scenario: Visitor scans the news

- **GIVEN** the blog band is rendered
- **WHEN** the visitor reads it
- **THEN** exactly three level-3 titles are present and each teaser names the Apartment category

### Requirement: Footer and Component Dock credit

The system SHALL render a near-black (`#030305`) four-column footer — About
Us, Contact Info, Important Link, Newsletter — whose newsletter field
validates that an address was given before confirming, and a copyright bar
that links **Component Dock** at `https://www.componentdock.com/`.

#### Scenario: Visitor subscribes with and without an address

- **GIVEN** the footer is rendered
- **WHEN** the visitor submits the newsletter form empty
- **THEN** an alert asks for an email address and no confirmation appears
- **AND** submitting a filled field replaces the alert with a confirmation naming that address

#### Scenario: Visitor follows the marketplace credit

- **GIVEN** the copyright bar is rendered
- **WHEN** the visitor reads it
- **THEN** a link labelled "Component Dock" points at `https://www.componentdock.com/`
- **AND** no attribution link to another site is present

### Requirement: Document metadata

The layout SHALL export `metadata` with the title "Manorly — City Real
Estate" and a description of the template; the static export SHALL carry
that title in `out/index.html`.

#### Scenario: Title is exported

- **GIVEN** the app is built with static export
- **WHEN** `out/index.html` is inspected
- **THEN** the `<title>` SHALL be "Manorly — City Real Estate"

### Requirement: Google Fonts

The layout SHALL load the reference's only typeface, Poppins (weights
300–700), from Google Fonts via `<link>` tags in the root layout, and the
static export SHALL contain that stylesheet link.

#### Scenario: Poppins stylesheet in the export

- **GIVEN** the app is built with static export
- **WHEN** `out/index.html` is inspected
- **THEN** a `fonts.googleapis.com/css2` link for `Poppins:wght@300;400;500;600;700` with `display=swap` SHALL be present

### Requirement: Page composition

The page SHALL compose the bands in the reference order inside the standard
landmarks (`header`, `main`, `footer`), with resolvable in-page anchors for
every `#`-link.

#### Scenario: Full page render

- **GIVEN** the Manorly app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header in the banner landmark, all sections in the main landmark, and the footer in the contentinfo landmark
- **AND** there SHALL be exactly one banner, one main, one contentinfo, and one level-1 heading

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside the main landmark are listed in document order
- **THEN** their ids SHALL be `home`, `about`, `projects`, `services`, the id-less call-out band, `gallery`, `blog`, matching the reference order (the footer carries `id="contact"`)

#### Scenario: In-page anchors

- **GIVEN** the page is rendered
- **WHEN** every anchor with an `href` starting with `#` is collected
- **THEN** each fragment target SHALL resolve to an element that exists in the document

### Requirement: Accessibility

The system SHALL use semantic landmarks (`header`, `nav`, `main`, `section`,
`footer`), label every form control, expose toggle state with
`aria-expanded`/`aria-pressed`, name every icon-only control with
`aria-label`, and mark decorative imagery `aria-hidden` with an empty
`alt`.

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is rendered
- **WHEN** a screen reader walks the landmarks
- **THEN** one `header`, one `main`, one `footer` and the named sections are announced
- **AND** every icon-only control exposes an accessible name

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/manorly/` may contain "ColorLib"/"Colorlib" or a colorlib.com
URL — code, comments, CSS, markup, metadata and filenames included.
Provenance lives only in this spec, `TEMPLATES.md` and the PR; where the
source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/manorly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Header — Manorly mark + wordmark, Home/About/Services links, Blog + Pages disclosures with `aria-expanded`, Contact Us, mobile menu
- [x] Hero — level-1 heading "Properties Now In City", "Dream" eyebrow, blurb, seeded `manorly-hero` image, red→indigo wash
- [x] About — framed seeded photo, "Hello City We are leader in properties." h2, Learn More → `#projects`, 100/300/150 counters
- [x] Projects — four `aria-pressed` filters with live count, ten cards with badges and caption
- [x] Services — four cards with the reference's repeated "Design & Build"
- [x] Services call-out — red band, h2, `Learn more` → `#services`
- [x] Gallery — four cards, Like/Liked heart toggle, 04 beds / 03 baths / 2400 sqft
- [x] Blog — three teasers with `Apartment` category, dates, comment/like counts
- [x] Footer — four columns, validating newsletter form, contact details, site links
- [x] Document metadata — `metadata` export with title "Manorly — City Real Estate"
- [x] Google Fonts — Poppins 300–700 `<link>` stylesheets in the export
- [x] Page composition — landmarks, section order, in-page anchor sweep
- [x] Accessibility — landmarks, labelled controls, `aria-expanded`/`aria-pressed`, named icon controls, decorative imagery hidden
- [x] Component Dock attribution — footer link to https://www.componentdock.com/
- [x] No source-site references — provenance grep over app source and export
