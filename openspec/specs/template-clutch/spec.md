# Template: Clutch (Car Dealership Landing)

## Purpose

Clutch is a single-page car-dealership landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Hvac" design (see TEMPLATES.md), ported 1:1 from the finished
React twin in `free-react-templates` (`apps/clutch`), built under the monorepo
stack: Next.js (static export) + React 19 + Tailwind CSS 4 + TypeScript.
(The ColorLib template is named "HVAC" but the design is a car rental/sales
landing page.)

The original is a bold red-and-dark car landing page: a full-screen hero with a
featured car ("Porsche Cayenne S") and a rental/buy search form, a services
grid, a features split, a vehicle offers grid, a "Why People Choose Us" strip
with video, a latest-news blog row, and a dark contact footer. Clutch recreates
that structure section-for-section with matching layout, colors, typography,
and content types (no ColorLib assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Hvac" — car dealership website template
  (source: https://colorlib.com/wp/template/hvac/).
- **Live preview DOM analyzed (by the React twin):**
  `https://preview.colorlib.com/theme/hvac/` + stylesheet `css/style.css`. The
  TEMPLATES.md screenshot (`hvac-free-template.jpg`) confirms the visual design
  (red/dark, hero car, offers grid).
- **Primary reference for this port:** the React twin's source under
  `/root/free-react-templates/apps/clutch/src` — ported section-for-section.
- **Section order (1:1):**
  1. Header: logo + nav (Home, Services, Cars, About, Blog, Contact) + dark
     toggle + hamburger.
  2. Hero (`#home`, photo background): left overline "FIND YOUR DREAM CAR" +
     `<h1>Porsche Cayenne S</h1>`, "Model 2019" + "$399/Month", "Test Drive"
     (primary red) + "Learn More" (outline) buttons; right tabbed form
     ("Car Rental" / "Buy Car") with "Find Your Dream Car" heading and selects
     (Select Year · Select Brand · Select Model · Select Mileage) and a search
     button.
  3. Services (`#services`): "Our Services" / "What We Offers" + 4 icon cards:
     Rental A Cars · Buying A Cars · Car Maintenance · Support 24/7.
  4. Feature: "Our Feature" / "We Are a Trusted Name In Auto" + two paragraphs
     - "About Us" / "Our Partners" buttons + icon feature list: Engine ·
       Turbo · Cooling · Suspension · Electrical · Brakes.
  5. Car offers (`#cars`): "Our Car" / "Best Vehicle Offers" + filter controls
     (Most Researched · Latest on sale) + car cards (photo, year label, model
     name e.g. "Porsche Cayenne Turbo S", price "$35,000" + "$700/Month",
     "For Rent"/"For Sale" tag, "Rent Now" button).
  6. Choose us (`#about`): "Why People Choose Us" + checkmark list of 4
     reasons + "About Us" button + video block with play button.
  7. Latest blog (`#blog`): "Our Blog" / "Latest News Updates" + 3 post cards
     (image with By/date meta, title, excerpt, "View More").
  8. Footer (`#contact`, dark): "Contact Us Now!" + phone/email options +
     about column with address + 3 link columns (Infomation · Cars · Top
     Brand) + social icons + copyright bar + Component Dock credit.
- **Design tokens (from the React twin's `src/index.css`, measured from the
  original `css/style.css`):**
  - Brand color: **#db2d2e** (red — primary buttons, accents, links).
  - Dark neutrals: **#353535** (ink headings) / **#323232** (coal footer),
    **#727171** / **#8d8d8d** (mist muted), paper **#f7f7f7**, white.
  - Font: **"Lato"** (Google Fonts, weights 400/700/900) — body and headings.
  - Buttons: solid red `primary` variant, uppercase; outline secondary.
  - Section rhythm: white sections with `py-16`, photo backdrops for hero and
    choose-us video block.
- **Recreation decisions (carried over from the React twin):** repo-standard
  Navbar (site name "Clutch", anchor links, dark-mode toggle, hamburger →
  mobile nav) + Footer chrome; hero uses a seeded picsum photo with the
  featured car + two CTAs; the search form (year/brand/model/mileage selects)
  is client-side with zod; services/feature items use lucide icons; car offer
  cards with seeded photos and prices; choose-us checklist with check icons;
  blog cards with seeded photos and meta lines. All images picsum-seeded,
  icons lucide-react / inline-SVG brand glyphs (no assets copied).

Clutch lives in `apps/clutch` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, cn).

## Next.js port deltas

- **Title:** the React twin sets `document.title` in a `useEffect`; the static
  export instead exports `metadata` from `src/app/layout.tsx`
  (`title: 'Clutch — Car Dealership Template'`).
- **Entry:** `src/app/layout.tsx` + `src/app/page.tsx` replace
  `index.html`/`main.tsx`/`App.tsx`; Lato is loaded with `<link>` tags in the
  layout `<head>` (static export, no `next/font` build-time fetch).
- **Routing:** all navigation is same-page anchors (`#home`, `#services`,
  `#cars`, `#about`, `#blog`, `#contact`) — valid in a static export; plain
  `<a>` elements, no router APIs needed.
- **Client boundary:** exactly three components are `'use client'` (Navbar,
  CarSearch, CarOffers — they hold state); the other seven components are
  server components.
- **zod v4:** field errors come from `z.flattenError(result.error).fieldErrors`
  (the React twin predates this helper and uses `error.flatten()`).
- **Vite → Next:** `import.meta.env`, the `injectUiSource` plugin and the
  `index.html` entry are gone; `globals.css` keeps `@source` directives so
  Tailwind 4 scans `packages/ui`.
- **Static export:** `output: 'export'` in `next.config.mjs`, images
  unoptimized; no server-only APIs, no dynamic routes.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Clutch", a
"Home" link to the hero anchor, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Clutch page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Clutch" and a "Home" link pointing to `#home`
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered at a narrow viewport
- **WHEN** the user presses the hamburger button
- **THEN** a mobile navigation SHALL open with the same six links
- **AND** following a link SHALL close the menu

### Requirement: Hero

The system SHALL render a full-width hero with a background image, a featured
car heading, a price, and call-to-action buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show an overline ("Find Your Dream Car") and a level-1 headline ("Porsche Cayenne S")
- **AND** it SHALL show a monthly price and a "Test Drive" button

### Requirement: Search form

The system SHALL render a car search form with year, brand, model, and mileage
selects and a search button, switchable between "Car Rental" and "Buy Car"
tabs.

#### Scenario: Search fields

- **GIVEN** the page is rendered
- **WHEN** the search form is displayed
- **THEN** the form SHALL contain labeled selects for year and brand
- **AND** the form SHALL show a search button
- **AND** submitting the form SHALL NOT reload the page (client-side only)

#### Scenario: Tab switch

- **GIVEN** the search form is displayed
- **WHEN** the user switches to the "Buy Car" tab
- **THEN** the form heading SHALL update to "Buy Your Dream Car"

#### Scenario: Validation

- **GIVEN** the search form is displayed with empty year and brand selects
- **WHEN** the user presses Search
- **THEN** the form SHALL show inline errors "Please select a year" and "Please select a brand"

#### Scenario: Confirmation

- **GIVEN** year and brand are selected
- **WHEN** the user presses Search
- **THEN** the form SHALL show a confirmation naming the brand, mode and year
- **AND** switching tabs SHALL clear the confirmation

### Requirement: Services

The system SHALL render a "What We Offers" section with four service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "What We Offers"
- **AND** it SHALL render four service cards (Rental A Cars, Buying A Cars, Car Maintenance, Support 24/7)

### Requirement: Feature section

The system SHALL render a "We Are a Trusted Name In Auto" section with two
paragraphs, action buttons, and a feature list.

#### Scenario: Feature content

- **GIVEN** the page is rendered
- **WHEN** the feature section is displayed
- **THEN** it SHALL show the heading "We Are a Trusted Name In Auto"
- **AND** it SHALL render an "About Us" button and a feature list with six items (Engine, Turbo, Cooling, Suspension, Electrical, Brakes)

### Requirement: Vehicle offers

The system SHALL render a "Best Vehicle Offers" section with car cards, each
showing a model name, a year, and a price, plus filter tabs.

#### Scenario: Offer cards

- **GIVEN** the page is rendered
- **WHEN** the offers section is displayed
- **THEN** it SHALL show the heading "Best Vehicle Offers"
- **AND** it SHALL render six car cards with model names and prices

#### Scenario: Filter tabs

- **GIVEN** the offers section is displayed
- **WHEN** the user presses the "Latest on sale" tab
- **THEN** that tab SHALL become the pressed one and "Most Researched" SHALL not be

### Requirement: Choose us

The system SHALL render a "Why People Choose Us" section with a checkmark list
and a video play button.

#### Scenario: Checklist

- **GIVEN** the page is rendered
- **WHEN** the choose-us section is displayed
- **THEN** it SHALL show the heading "Why People Choose Us"
- **AND** it SHALL render a list of four reasons
- **AND** it SHALL show a play button for the video block

### Requirement: Blog row

The system SHALL render a "Latest News Updates" section with three post cards.

#### Scenario: Post cards

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Latest News Updates"
- **AND** it SHALL render three post cards with titles and "View More" links

### Requirement: Footer

The system SHALL render a footer with the site name, contact information,
link columns, and social links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Clutch" and contact information
- **AND** it SHALL show the three link columns (Infomation, Cars, Top Brand)
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

#### Scenario: Copyright

- **GIVEN** the footer is displayed
- **WHEN** the copyright bar renders
- **THEN** it SHALL read "Copyright © <year> All rights reserved | Clutch"

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark and
a document title.

#### Scenario: Full page render

- **GIVEN** the Clutch app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Clutch — Car Dealership Template" (via the `metadata` export)

#### Scenario: Section order

- **GIVEN** the main landmark is rendered
- **WHEN** its headings are listed in document order
- **THEN** they SHALL follow the reference order: hero, services, feature, offers, choose us, blog

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/clutch/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/clutch/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npm run spec:validate` passes
- [x] `bash scripts/verify-app.sh clutch` passes (typecheck + lint + 100% coverage + build)
- [x] Every section above exists in `apps/clutch/src/app/page.tsx` in the documented order
- [x] Design tokens (#db2d2e red, #353535/#323232 darks, Lato) in `src/app/globals.css` `@theme`
- [x] No ColorLib assets copied — all images picsum-seeded, icons lucide-react
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Clutch" and a "Home" link pointing to `#home`
- [x] Hero — it SHALL show an overline ("Find Your Dream Car") and a level-1 headline ("Porsche Cayenne S")
- [x] Search form — the form SHALL contain labeled selects for year and brand
- [x] Services — it SHALL show the heading "What We Offers"
- [x] Feature section — it SHALL show the heading "We Are a Trusted Name In Auto"
- [x] Vehicle offers — it SHALL show the heading "Best Vehicle Offers"
- [x] Choose us — it SHALL show the heading "Why People Choose Us"
- [x] Blog row — it SHALL show the heading "Latest News Updates"
- [x] Footer — it SHALL show the site name "Clutch" and contact information
- [x] Page composition — Navbar in banner, sections in main, Footer in contentinfo; title from `metadata`
