# Template: Appmint (App Landing Page)

## Purpose

Appmint is a single-page app landing template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib free "Massive" website
template design (see TEMPLATES.md), built under a different name with the
monorepo stack: Next.js App Router (static export), React 19 + Tailwind CSS 4

- TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Massive" — HTML5 app landing template
  (source: https://colorlib.com/wp/template/massive/).
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/appmint` (section-for-section port of copy,
  colors, fonts, responsive behaviour; it analyzed the live preview DOM and
  stylesheet in its own run).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`massive-free-template.jpg`); the live preview
  `https://preview.colorlib.com/theme/massive/` (HTTP 200, rendered DOM +
  `style.css` (61KB) extracted in the React run).
- **Section order (1:1):**
  1. Navbar: logo "Appmint" + Home, Features, App, Video, Screenshot, Team,
     Pricing, Contact + dark-mode toggle (class-based, toggled on `<html>`).
  2. Hero (`#home`): "Welcome To Appmint App Store." + blurb + "Get App Now"
     (`#download`) / "Discover More" (`#features`) buttons on the teal →
     ocean → navy gradient.
  3. Features (`#features`): eyebrow "Welcome to app features", heading
     "App Features" + four tiles (Premium Quality, Chat with love, 3d
     Display, Rapidiously Monetize) + "Learn More" (`#app`).
  4. App split (`#app`): "All you want from app" + Awesome Beauty Camera,
     Live Chat Support, Retina Ready + seeded app preview image.
  5. Video (`#video`): "Description With Video" + gradient play button +
     "Play The Video" caption on the navy band.
  6. Work (aria-label "How it works"): "How it work" + four steps (Unique
     Design, Data Analysis, Temparature Test, Show Progress).
  7. Screenshots (`#screenshot`): "Awesome Screenshot" + four seeded app
     screenshots.
  8. Testimonials (aria-label "Testimonials"): "What's say our Clients" +
     two quote cards.
  9. Download (`#download`): "Get Download Appmint app !" + Google Play /
     App Store buttons.
  10. Team (`#team`): "Our Expert Team" + four member cards.
  11. Pricing (`#pricing`): "Pricing Table" + Basic $9 / Premium $19 ("Most
      Popular") / Standard $14 / Business $49.
  12. Blog (aria-label "Blog"): "From Blog" + three post cards.
  13. Contact (`#contact`): "Get In Touch" + name/email/message form +
      Visit Us / Call Us / Email Us / Follow Us cards.
  14. Footer: navy footer — About Appmint / Explore / Resources / Contact
      columns + social links + copyright + Component Dock credit.
- **Design tokens (extracted from the reference stylesheet in the React
  run):**
  - Primary teal/cyan gradient **`#00e2d9` → `#1193d4`** with accents
    `#81ee8e` (aqua), `#2deab6` (mint), `#00d7f2` (cyan), `#00c9fd` (sky);
    accent red `#ef494d`.
  - Dark navy **`#1a264a`** (video band/footer); ink **`#292929`**.
  - Fonts: **"Open Sans"** (body) + **"Libre Baskerville"** (display serif),
    loaded via Google Fonts `<link>` in `layout.tsx` (weights exactly as the
    React `index.html`: Libre Baskerville 400/700 + italic 400, Open Sans
    400/500/600/700/800).
  - Gradient pill buttons with white text; class-based dark mode
    (`@custom-variant dark`).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/appmint-<n>/<w>/<h>`); icons → lucide-react (social
  brand icons via inline SVG); forms prevent default (no backend); no assets
  copied.

Appmint lives in `apps/appmint` and uses shared components from
`packages/ui` (Button, ButtonLink, cn). The React app's `document.title`
`useEffect` is replaced by the App Router `metadata` export in
`src/app/layout.tsx` (static-export equivalent).

**Naming (rule 5).** The app, package and demo host carry the original name
**Appmint**; the source design name (ColorLib "Massive") appears only in this
spec, `TEMPLATES.md` and the PR/commit text.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Appmint",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Appmint page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Appmint" and links to Home, Features, App, Video, Screenshot, Team, Pricing, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and two
buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Welcome To Appmint App Store."
- **AND** it SHALL show "Get App Now" and "Discover More" buttons

### Requirement: Features section

The system SHALL render a features section with a heading and four feature
tiles, each with an icon, a title, and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "App Features"
- **AND** it SHALL show tiles titled "Premium Quality", "Chat with love", "3d Display", and "Rapidiously Monetize"
- **AND** it SHALL show a "Learn More" button

### Requirement: App split section

The system SHALL render an app split section with a heading and at least
three feature items.

#### Scenario: App split content

- **GIVEN** the page is rendered
- **WHEN** the app split section is displayed
- **THEN** it SHALL contain a heading "All you want from app"
- **AND** it SHALL show items titled "Awesome Beauty Camera", "Live Chat Support", and "Retina Ready"

### Requirement: Video section

The system SHALL render a video section with a heading and a play button.

#### Scenario: Video content

- **GIVEN** the page is rendered
- **WHEN** the video section is displayed
- **THEN** it SHALL contain a heading "Description With Video"
- **AND** it SHALL show a "Play The Video" button

### Requirement: Work section

The system SHALL render a how-it-works section with a heading and four steps.

#### Scenario: Work content

- **GIVEN** the page is rendered
- **WHEN** the work section is displayed
- **THEN** it SHALL contain a heading "How it work"
- **AND** it SHALL show steps titled "Unique Design", "Data Analysis", "Temparature Test", and "Show Progress"

### Requirement: Screenshots section

The system SHALL render a screenshots section with a heading and a row of app
screenshots.

#### Scenario: Screenshots content

- **GIVEN** the page is rendered
- **WHEN** the screenshots section is displayed
- **THEN** it SHALL contain a heading "Awesome Screenshot"
- **AND** it SHALL show at least three screenshot images

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and client
quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What's say our Clients"
- **AND** it SHALL show at least one client quote

### Requirement: Download section

The system SHALL render a download section with a heading and app store
buttons.

#### Scenario: Download content

- **GIVEN** the page is rendered
- **WHEN** the download section is displayed
- **THEN** it SHALL contain a heading "Get Download Appmint app"
- **AND** it SHALL show "Download From Google Play" and "Download On The App Store" buttons

### Requirement: Team section

The system SHALL render a team section with a heading and team member cards.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL contain a heading "Our Expert Team"
- **AND** it SHALL show at least three team member cards with names and roles

### Requirement: Pricing section

The system SHALL render a pricing section with a heading and four pricing
plans.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Pricing Table"
- **AND** it SHALL show plans titled "Basic", "Premium", "Standard", and "Business"
- **AND** the "Premium" plan SHALL be marked "Most Popular"

### Requirement: Blog section

The system SHALL render a blog section with a heading and at least three post
cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "From Blog"
- **AND** it SHALL show at least three post cards with titles

### Requirement: Contact section

The system SHALL render a contact section with a heading and a contact form.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Get In Touch"
- **AND** it SHALL show a contact form with name, email, and message fields

#### Scenario: Form submits without navigating

- **GIVEN** the contact form is filled in
- **WHEN** the user presses "Send Message"
- **THEN** the page SHALL NOT navigate away and the entered values SHALL remain

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page loads
- **THEN** the footer SHALL show link columns (About, Explore, Resources, Contact) and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: In-page anchor navigation

Every `#`-anchor rendered by the page SHALL resolve to an element that exists
in the document, so static-export navigation never dangles.

#### Scenario: Anchors resolve

- **GIVEN** the Appmint page is rendered
- **WHEN** every anchor whose href starts with `#` is inspected
- **THEN** each target id SHALL exist in the rendered document
- **AND** no anchor SHALL have the bare href `#`

### Requirement: Page composition and document metadata

The system SHALL compose all sections in a single page with a main landmark
and a document title carried by the App Router `metadata` export.

#### Scenario: Full page render

- **GIVEN** the Appmint app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** exactly one level-1 heading SHALL be present

#### Scenario: Document metadata

- **GIVEN** the root layout is loaded
- **WHEN** the exported metadata is read
- **THEN** the title SHALL be "Appmint — App Landing Template"
- **AND** the description SHALL mention the app landing template

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/appmint/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/appmint/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — the navbar SHALL show the site name "Appmint" and links to Home, Features, App, Video, Screenshot, Team, Pricing, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Welcome To Appmint App Store."
- [x] Features section — it SHALL contain a heading "App Features" + four tiles + "Learn More"
- [x] App split section — it SHALL contain a heading "All you want from app"
- [x] Video section — it SHALL contain a heading "Description With Video" + play button
- [x] Work section — it SHALL contain a heading "How it work" + four steps
- [x] Screenshots section — it SHALL contain a heading "Awesome Screenshot" + at least three screenshots
- [x] Testimonials section — it SHALL contain a heading "What's say our Clients" + at least one quote
- [x] Download section — it SHALL contain a heading "Get Download Appmint app" + both store buttons
- [x] Team section — it SHALL contain a heading "Our Expert Team" + at least three member cards
- [x] Pricing section — it SHALL contain a heading "Pricing Table" + Basic/Premium/Standard/Business
- [x] Blog section — it SHALL contain a heading "From Blog" + at least three post cards
- [x] Contact section — it SHALL contain a heading "Get In Touch" + a form with name, email, and message fields
- [x] Footer — it SHALL show link columns, social links, and a copyright line
- [x] In-page anchors — every `#`-anchor resolves to an existing element; no bare `#`
- [x] Page composition — banner/main/contentinfo landmarks, one level-1 heading; metadata title "Appmint — App Landing Template"
