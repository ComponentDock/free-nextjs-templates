# Template: Dealflow (CRM / Sales Pipeline Landing Template)

## Purpose

Dealflow is a single-page sales-CRM landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "PipelineIQ" website template design
(source: https://colorlib.com/wp/template/pipelineiq/), built under a
DIFFERENT name (Dealflow — deals + pipeline flow) per the monorepo naming
mandate, with the monorepo stack: Next.js App Router (static export
`output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript (strict), 100%
test coverage. The React/Vite twin that this app ports section-for-section
lives at `/root/free-react-templates/apps/dealflow`.

## Design reference (replication findings)

- **Original:** ColorLib "PipelineIQ" — sales / CRM platform website
  template (source: https://colorlib.com/wp/template/pipelineiq/).
- **Screenshot:** the TEMPLATES.md preview
  (`pipelineiq-template-1771943984801.jpg`) — dark navy SaaS hero,
  glassmorphism dashboard mockup, blue (`#2563eb`) primary, Inter
  typography.
- **Live preview:** `https://preview.colorlib.com/theme/pipelineiq/` — the
  React twin is the authoritative structure reference for this port (its
  spec records the live-DOM probe of the source design).
- **Visual design:** dark gradient hero with glass dashboard mockup, gray-50
  light bands with `border-y`, white FAQ band, primary-blue gradient CTA
  band, dark footer; Inter via Google Fonts; rounded-xl cards,
  rounded-full pill CTAs / carousel nav / back-to-top; class-based dark
  mode (`.dark` on `<html>`).
- **Section order (1:1, from the React twin):**
  1. Navbar (fixed, dark glass) — Workflow tile + "Dealflow" wordmark →
     `#home`, links Features `#features` / Pricing `#pricing` /
     Integrations `#integrations` / About `#about` / Blog `#blog` /
     Contact `#contact`, Moon/Sun dark toggle persisting `dealflow-dark`
     (`typeof window`-guarded restore + unmount cleanup), "Start Free
     Trial" pill → `#contact` (lg+), hamburger → `#mobile-menu` closing
     on link / CTA.
  2. Hero (`#home`, dark gradient `from-gray-950 via-blue-950/30 to-gray-950`)
     — pill badge "Trusted by 10,000+ sales teams worldwide" with emerald
     dot, H1 "Close More Deals with AI-Powered CRM" ("AI-Powered CRM" in
     `text-primary-400`), subcopy, CTAs "Start Free Trial" / "Book a
     Demo" (→ `#contact`), 4-stat row (10K+ Teams Worldwide, 50M+ Deals
     Tracked, 99.9% Uptime SLA, 4.9/5 User Rating), dashboard mockup card
     (macOS window dots, `app.dealflow.app/dashboard` pill, "Revenue
     Pipeline" + $2.4M + green "+24% this month" badge + green "Live
     Demo" badge, 4 flex bar chart columns Qualified 42 / Proposal 28 /
     Negotiation 15 / Closed Won $890K, "Revenue Generated" caption).
  3. Features (`#features`, gray-50 band) — H2 "Everything You Need to
     Sell Smarter", 6 cards (icon tile + title + blurb): Pipeline
     Management, Contact Management, Email Automation, Sales Analytics,
     Team Collaboration, AI Lead Scoring.
  4. Testimonials (`#testimonials`, gray-50 band) — H2 "Trusted by Sales
     Leaders", `figure`/`blockquote`/`figcaption` carousel with initial
     avatar circle, 6 quotes (Sarah Chen → James Mitchell), prev/next
     round buttons wrapping at both ends.
  5. Contact (`#contact`, gray-50 band) — eyebrow "Get In Touch", H2
     "Talk to Our Sales Team", demo request form (Full Name, Work Email,
     Phone Number, Team Size select 1-5…100+, "How can we help?"
     textarea, "Request Demo" submit: 3 `role="alert"` errors when
     required fields are missing / 2 when the email is invalid → success
     panel "Request received!" greeting by name), 4 detail cards (Phone
     (555) 234-5678, Email sales@dealflow.app, Address 350 Market Street
     / San Francisco CA 94105, Office Hours Mon-Fri / Sat-Sun).
  6. FAQ (`#faq`, white band) — H2 "Frequently Asked Questions" + "Contact
     our support team" hint, 6-question accordion with
     `aria-expanded`/`aria-controls="faq-answer-<i>"` and ChevronDown
     rotating when open.
  7. CTA banner (id-less, `from-primary-600 to-primary-800` gradient) —
     H2 "Ready to Close More Deals?", "Join 10,000+ sales teams…" blurb,
     "Start Free Trial" (white pill) / "Book a Demo" (outline) →
     `#contact`.
  8. Footer (dark `bg-gray-900`) — Workflow brand → `#home` + blurb "Smart
     CRM that closes deals…", phone + email, columns Product (Pipeline,
     Contacts, Analytics, Automation) / Company (About, Careers, Blog,
     Press) / Support (Help Center, API Docs, Status, Contact), copyright
     "© 2026 Dealflow. All rights reserved." + Privacy Policy / Terms of
     Service / Style Guide, Component Dock credit line.
  - Extras: skip-to-content link → `#main`, cookie consent banner
    (region `aria-label="Cookie consent"`, Decline / Accept All) and a
    back-to-top round button (appears past `scrollY > 400`, smooth
    scroll to top).
- **Design tokens (from the React twin's `index.css` `@theme`):**
  - Primary blue scale `#eff6ff`…`#172554` (500 `#3b82f6`, 600
    `#2563eb`, 700 `#1d4ed8`) — CTAs, links, headline highlight, CTA
    band gradient, back-to-top.
  - Fonts: `--font-sans` Inter (one Google Fonts `<link>`).
- **Recreation decisions:** no photos in this design (dashboard mockup is
  divs + Tailwind, no chart library); icons → lucide-react; Inter via
  Google Fonts; repo-standard Navbar + Footer chrome; carousel,
  accordion, form validation, cookie banner and back-to-top via small
  client components, no extra dependencies.

Dealflow lives in `apps/dealflow` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Dealflow",
anchor links to the page's sections, a "Start Free Trial" CTA, and a
dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Dealflow page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Dealflow" and links to
  Features, Pricing, Integrations, About, Blog, and Contact
- **AND** the navbar SHALL show a "Start Free Trial" button and a
  dark-mode toggle button

#### Scenario: Dark mode toggle and persistence

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the preference SHALL persist to `localStorage` under
  `dealflow-dark` (`'1'`/`'0'`) and be restored on mount behind a
  `typeof window` guard (static export prerenders in Node)
- **AND** unmounting SHALL remove the `.dark` class from the root

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered at a narrow viewport
- **WHEN** the user presses the hamburger toggle
- **THEN** the `#mobile-menu` panel SHALL open (`aria-expanded` true)
  with the same six links and a "Start Free Trial" CTA
- **AND** following a link or the CTA SHALL close the menu again

### Requirement: Hero section

The system SHALL render a full-width dark hero with a trust badge,
headline, call-to-action buttons, a stats row, and a dashboard mockup.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a badge "Trusted by 10,000+ sales teams
  worldwide"
- **AND** it SHALL contain a level-1 heading "Close More Deals with
  AI-Powered CRM"
- **AND** it SHALL show "Start Free Trial" and "Book a Demo" buttons

#### Scenario: Hero stats

- **GIVEN** the hero is displayed
- **WHEN** the stats row renders
- **THEN** it SHALL show 10K+ Teams Worldwide, 50M+ Deals Tracked, 99.9%
  Uptime SLA, and 4.9/5 User Rating

#### Scenario: Dashboard mockup

- **GIVEN** the hero is displayed
- **WHEN** the dashboard mockup renders
- **THEN** it SHALL show a revenue figure ($2.4M), a green "Live Demo"
  badge, and chart bars (Qualified, Proposal, Negotiation, Closed Won)

### Requirement: Features section

The system SHALL render a features section with six feature cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything You Need to Sell
  Smarter"
- **AND** it SHALL show cards for Pipeline Management, Contact
  Management, Email Automation, Sales Analytics, Team Collaboration, and
  AI Lead Scoring

### Requirement: Testimonials carousel

The system SHALL render a testimonials section with quotes in a carousel.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Trusted by Sales Leaders"
- **AND** it SHALL show the current testimonial quote with an attributed
  name, role and initial avatar

#### Scenario: Carousel navigation

- **GIVEN** the testimonials carousel is displayed
- **WHEN** the user presses the next or previous control
- **THEN** the carousel SHALL advance through the six quotes and wrap
  around at both ends

### Requirement: Contact section

The system SHALL render a contact section with a demo request form and
four contact detail cards.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain the eyebrow "Get In Touch" and a heading
  "Talk to Our Sales Team"
- **AND** it SHALL show Phone, Email, Address, and Office Hours cards

#### Scenario: Form validation

- **GIVEN** the demo request form is displayed
- **WHEN** the user submits with required fields empty
- **THEN** three `role="alert"` errors SHALL appear (name, email,
  message)
- **AND** submitting an invalid email SHALL show only the email and
  message errors

#### Scenario: Successful submission

- **GIVEN** the form is displayed
- **WHEN** the user submits a valid request
- **THEN** the form SHALL be replaced by a success panel greeting the
  visitor by name ("Thanks, <name>! …")

### Requirement: FAQ section

The system SHALL render an FAQ section with an accordion of six
questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show six question buttons, including "Can I import
  data from my existing CRM?" and "Do you offer a free trial?"

#### Scenario: FAQ toggle

- **GIVEN** the FAQ section is displayed
- **WHEN** the user clicks a question
- **THEN** the answer SHALL expand (`aria-expanded` true, panel
  `faq-answer-<i>`) and clicking another question SHALL swap the open
  item

### Requirement: Call to action

The system SHALL render a closing CTA band with a headline and demo
buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Ready to Close More Deals?"
- **AND** it SHALL show "Start Free Trial" and "Book a Demo" buttons

### Requirement: Footer

The system SHALL render a dark footer with brand blurb, link columns,
contact details, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Product, Company, and Support link columns and
  a copyright line
- **AND** it SHALL show a phone number and an email address

### Requirement: Cookie banner and back-to-top

The system SHALL render a dismissible cookie consent banner and a
back-to-top button that appears after scrolling.

#### Scenario: Cookie banner

- **GIVEN** the page is rendered
- **WHEN** the banner is shown
- **THEN** it SHALL offer "Decline" and "Accept All" buttons and
  disappear when either is pressed

#### Scenario: Back to top

- **GIVEN** the page is rendered
- **WHEN** the user scrolls past 400 px
- **THEN** a "Back to top" button SHALL appear
- **AND** pressing it SHALL scroll smoothly to the top; it SHALL be
  hidden again at scrollY 0

### Requirement: Page composition

The system SHALL compose all sections in a single page with a skip link,
a main landmark, section ids, and document metadata; the build SHALL be
a valid static export.

#### Scenario: Full page render

- **GIVEN** the Dealflow page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, a
  skip link to `#main`, all sections inside the main landmark
  (`id="main"`), and the Footer in the contentinfo landmark
- **AND** the sections inside main SHALL appear in the reference order
  with ids `home`, `features`, `testimonials`, `contact`, `faq`, and
  (CTA, id-less)

#### Scenario: Document metadata

- **GIVEN** the app is built
- **WHEN** the static export is generated
- **THEN** the page title SHALL be "Dealflow — CRM Template" via the
  `metadata` export of `src/app/layout.tsx` (no runtime
  `document.title` effect)
- **AND** `npm run build` SHALL produce `apps/dealflow/out/index.html`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/dealflow/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/dealflow/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `scripts/verify-app.sh dealflow` green (typecheck + lint + 100%
      coverage tests + static-export build)
- [x] Section order matches the React twin 1:1 (navbar → hero → features
      → testimonials → contact → faq → cta → footer + cookie banner +
      back-to-top)
- [x] Design tokens in `@theme`: primary blue `#2563eb` scale, Inter
      linked in the root layout, pill buttons, dark hero gradient
- [x] Interactive behaviors: dark-mode toggle, mobile menu, testimonial
      carousel, FAQ accordion, contact form validation, cookie banner,
      back-to-top — no extra dependencies
- [x] No photos in this design (dashboard mockup is divs + Tailwind);
      icons from lucide-react; shared components from packages/ui
- [x] Dark-mode toggle (`dealflow-dark`, `typeof window`-guarded restore
      + unmount cleanup) with `dark:` variants on light bands
- [x] Document title via `metadata` export; static export produces
      `out/index.html`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
