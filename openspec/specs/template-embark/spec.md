# Template: Embark (App Landing Page)

## Purpose

Embark is a single-page product landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Launch" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router (static export)

- React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Launch" — product landing page template
  (source: https://colorlib.com/wp/template/launch/).
- **Primary reference:** the finished React recreation
  `/root/free-react-templates/apps/embark` (section-for-section port of
  copy, colors, fonts, responsive behaviour; it analyzed the live preview
  DOM and stylesheet in its own run).
- **Secondary reference:** the TEMPLATES.md screenshot
  (`launch-free-template.jpeg`); the live preview
  `https://preview.colorlib.com/theme/launch/` (HTTP 200, rendered DOM +
  `css/style.css` analyzed in the React run).
- **Section order (1:1):**
  1. Navbar: logo "Embark." + Home, Features, Pricing, Testimonials, About,
     Contact + "Sign in" button + dark-mode toggle (class-based, toggled on
     `<html>`).
  2. Hero (`#home`): "Promote Your Products with Component Dock" + blurb +
     "See Features" / "Pricing" buttons on a blue gradient.
  3. Pricing (`#pricing`): eyebrow "Digital Services", heading "Simple,
     Transparent Pricing", Monthly/Yearly toggle with "Save 20%", three
     plans — Starter $0 / Pro $29 ("Most Popular") / Enterprise $99.
  4. Features (`#features`): "Advantage of using our products" + four cards
     (Grow Your Business, Build Products, Success Every Day, Bring Ideas to
     Life).
  5. Testimonials (`#testimonials`): "Our Customers Feedback" + three quote
     cards with 5-star ratings.
  6. About (`#about`): "About Us" blurb + seeded image, "Our News" list of
     three dated news cards.
  7. Contact (`#contact`): "Let's Start a Conversation" + First name / Last
     name / Email address / Message form + Visit Us / Call Us / Email Us /
     Follow Us info cards.
  8. Footer: navy footer — About Embark. / Projects / Services / Contact
     columns + social links + copyright + Component Dock credit.
  9. Auth modal (state, opened from the navbar "Sign in" button): "Welcome
     Back" sign-in / "Create Account" sign-up tabs with Continue with
     Google / GitHub buttons.
- **Design tokens (extracted from the reference stylesheet in the React
  run):**
  - Primary blue **`#407BFF`** (buttons/accents; hero/CTA gradient to
    `#0d58ff`), full ramp `#f0f4ff → #0032a3`.
  - Dark navy **`#16213e`** (footer/dark sections); ink **`#212529`**;
    muted `#6c757d`; paper **`#f8f9fa`**.
  - Font: **"Nunito"** (Google Fonts, weights 400/600/700/800, loaded via
    `<link>` in `layout.tsx`).
  - Rounded-full pill CTAs on the hero and pricing cards; class-based dark
    mode (`@custom-variant dark`).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/embark-<n>/<w>/<h>`); icons → lucide-react (brand
  icons via inline SVG); auth/contact forms prevent default (no backend);
  no assets copied.

Embark lives in `apps/embark` and uses shared components from
`packages/ui` (Button, ButtonLink, cn). The React `document.title`
`useEffect` is replaced by the App Router `metadata` export in
`src/app/layout.tsx` (static-export equivalent).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Embark.",
anchor links to the page's sections, a "Sign in" button, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the Embark page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Embark." and links to Home, Features, Pricing, Testimonials, About, and Contact
- **AND** the navbar SHALL show a "Sign in" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Opening the auth modal

- **GIVEN** the page is rendered
- **WHEN** the user presses "Sign in" in the navbar
- **THEN** the auth modal SHALL open as a dialog

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and two
call-to-action buttons on a blue gradient background.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Promote Your Products with Component Dock"
- **AND** it SHALL show a supporting blurb, a "See Features" link, and a "Pricing" link

### Requirement: Pricing section

The system SHALL render a pricing section with a heading, a billing toggle,
and three plans.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Simple, Transparent Pricing"
- **AND** it SHALL show three plans (Starter, Pro, Enterprise) each with a price and a purchase button
- **AND** the Pro plan SHALL be marked "Most Popular"

#### Scenario: Billing toggle

- **GIVEN** the pricing section is displayed
- **WHEN** the user switches from Monthly to Yearly billing
- **THEN** the yearly prices SHALL be shown for each plan

### Requirement: Features section

The system SHALL render a features section with a heading and four feature
cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Advantage of using our products"
- **AND** it SHALL show four feature cards with titles such as "Grow Your Business" and "Build Products"

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and quote
cards.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Our Customers Feedback"
- **AND** it SHALL show at least one quote with an author name and role

### Requirement: About and news section

The system SHALL render an about section with an "About Us" heading, a
seeded preview image, and news cards.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL contain a heading "About Us"
- **AND** it SHALL show three news cards, each with a date and a title

### Requirement: Contact section

The system SHALL render a contact section with a message form and contact
info cards.

#### Scenario: Contact form

- **GIVEN** the page is rendered
- **WHEN** the user fills the contact form and presses "Send Message"
- **THEN** the form SHALL submit without navigating
- **AND** the contact info SHALL show visit, call, email, and follow details

### Requirement: Auth modal

The system SHALL render a sign-in/sign-up modal accessible from the navbar.

#### Scenario: Sign-in form

- **GIVEN** the page is rendered
- **WHEN** the user opens the sign-in modal
- **THEN** it SHALL show a "Welcome Back" form with email and password fields, Continue with Google / GitHub buttons, and a submit button that does not navigate

#### Scenario: Sign-up form

- **GIVEN** the sign-in modal is open
- **WHEN** the user switches to the sign-up tab
- **THEN** it SHALL show a "Create Account" form with name, email, password, and confirm-password fields

#### Scenario: Closing the modal

- **GIVEN** the sign-in modal is open
- **WHEN** the user presses the close button
- **THEN** the modal SHALL close

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Projects, Services, Contact) and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and page metadata carrying the document title.

#### Scenario: Full page render

- **GIVEN** the Embark app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the exported metadata title SHALL be "Embark — App Landing Template"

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
`apps/embark/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/embark/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — site name "Embark." + Home, Features, Pricing, Testimonials, About, Contact + Sign in + dark-mode toggle
- [x] Hero — "Promote Your Products with Component Dock" + See Features / Pricing links
- [x] Pricing — "Simple, Transparent Pricing", Monthly/Yearly toggle, Starter/Pro/Enterprise with "Most Popular"
- [x] Features — "Advantage of using our products" + four cards
- [x] Testimonials — "Our Customers Feedback" + quote cards
- [x] About and news section — "About Us" + three news cards
- [x] Contact section — form submits without navigating; visit/call/email/follow cards
- [x] Auth modal — "Welcome Back" / "Create Account" tabs with Google/GitHub buttons
- [x] Footer — Projects / Services / Contact columns + copyright line
- [x] Page composition — banner/main/contentinfo landmarks; metadata title "Embark — App Landing Template"
