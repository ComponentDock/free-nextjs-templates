# Template: Cortex (AI Agent Platform Landing)

## Purpose

Cortex is a single-page AI agent platform landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
free "Agentforge" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** "Agentforge" — AI agent platform template (source link in
  TEMPLATES.md). In the source design the navbar's About/Blog/Pricing hrefs
  point at other pages of a multi-page site; the React twin maps them onto
  this page's in-page anchors instead.
- **Primary reference:** the React twin `/root/free-react-templates/apps/cortex`
  — this port is section-for-section from it (layout, copy, colours, fonts,
  responsive behaviour), converting `document.title` → the App Router
  `metadata` export, the Vite entry (`index.html`/`main.tsx`) → App Router
  `layout.tsx`/`page.tsx`, and keeping the static export valid (no
  server-only APIs, no dynamic routes).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/agentforge/ and the screenshot linked in
  TEMPLATES.md (dark AI-platform landing with emerald accents).
- **Section order (1:1, from the React twin):** Navbar (logo tile with a bot
  glyph + "Cortex" wordmark → `#home`, links Platform / Pricing / Integrations
  / About / Blog / Contact, "Start Building" CTA → `#contact`, dark-mode
  toggle starting light with unmount cleanup, hamburger → mobile menu) →
  Hero (`#home` — "Trusted by 10,000+ developers worldwide" badge, level-1
  "Build Autonomous AI Agents", blurb, "Start Building Free" → `#platform` +
  outline "View Documentation" → `#faq`, stats strip 100K+ / 5B+ / 200+ /
  99.99%, `agent.py` code panel with a Python agent example) → Features
  (`#platform` — "Everything You Need to Build AI Agents", six cards) →
  SocialProof (`#about` — "Trusted by AI Teams Everywhere", two testimonials)
  → Contact (`#contact` — "Talk to Our Team", validated form + four info
  cards) → Faq (`#faq` — "Frequently Asked Questions", accordion of four,
  first open) → id-less CTA band ("Ready to Build Your First Agent?") →
  footer (Platform / Resources / Company columns → `#home`, GitHub / X /
  LinkedIn inline-SVG brand icons, copyright, privacy links → `#home`,
  Component Dock credit).
- **Design tokens (from the React twin's `globals.css`):** emerald primary
  scale (400 `#34d399`, 500 `#10b981`, 600 `#059669`, 700 `#047857`,
  50 `#ecfdf5` … 900 `#064e3b`); Tailwind `gray` neutrals; Manrope 300–800
  as `--font-sans` via a Google Fonts `<link>` in the layout head;
  class-based dark mode (`@custom-variant dark`), page starts light.
- **Recreation decisions:** no photographic assets in this design (the code
  panel is plain text, icons are lucide-react, brand icons are inline SVGs);
  Manrope loads from Google Fonts via `<link>` tags (not `next/font`, whose
  bundler-only loader does not run under vitest); the React `document.title`
  `useEffect` becomes the `metadata` export; the footer copyright keeps the
  reference's literal `© 2026` text.

Cortex lives in `apps/cortex` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Cortex",
anchor links to the page's sections, a "Start Building" call-to-action, a
dark-mode toggle, and a hamburger that opens a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Cortex page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Cortex" and links to Platform, Pricing, Integrations, About, Blog, and Contact
- **AND** the navbar SHALL show a "Start Building" CTA link to `#contact`
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered in light mode (the default, matching the reference)
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle's label SHALL reflect the current mode
- **AND** when the navbar unmounts the `.dark` class SHALL be removed from the document root

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user activates the hamburger button
- **THEN** a "Mobile navigation" menu SHALL open and the button's `aria-expanded` SHALL be true
- **AND** activating a menu link or the menu CTA SHALL close the menu again

### Requirement: Hero section

The system SHALL render a hero with a trust badge, a level-1 headline, a
blurb, two CTA buttons, a statistics row, and a code panel.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Build Autonomous AI Agents"
- **AND** it SHALL show the badge "Trusted by 10,000+ developers worldwide", a blurb, and "Start Building Free" and "View Documentation" buttons
- **AND** it SHALL show statistics for agents deployed, tasks completed, integrations, and uptime
- **AND** it SHALL show a code panel titled `agent.py` with a Python agent example

### Requirement: Features section

The system SHALL render a features section with a heading and six feature
cards.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything You Need to Build AI Agents"
- **AND** it SHALL show six feature cards titled Agent Builder, Workflow Orchestration, Knowledge Base, Multi-Agent Teams, API Gateway, and Monitoring &amp; Observability, each with a blurb

### Requirement: Social proof section

The system SHALL render a social-proof section with a heading and
testimonials.

#### Scenario: Social proof content

- **GIVEN** the page is rendered
- **WHEN** the social-proof section is displayed
- **THEN** it SHALL show a heading "Trusted by AI Teams Everywhere"
- **AND** it SHALL show two testimonial quotes with authors Sarah Chen and Marcus Webb and their roles

### Requirement: Contact section

The system SHALL render a contact section with a heading, a validated form,
and contact information cards.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show a heading "Talk to Our Team" and a form with Full Name, Email Address, Phone Number, Project Type, and Project Details fields and a Send Message submit button
- **AND** it SHALL show Phone, Email, Address, and Office Hours details

#### Scenario: Form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits the form with an invalid email
- **THEN** four error messages SHALL be shown (name, email, project type, details) and the message SHALL NOT be sent

#### Scenario: Successful submit

- **GIVEN** the contact form is displayed
- **WHEN** the user fills every field with valid values and submits
- **THEN** the form SHALL be replaced by a success confirmation in a `status` role ("Thanks for reaching out!")

### Requirement: FAQ section

The system SHALL render an FAQ section with a heading and an accordion of
four questions, the first one open.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL show a heading "Frequently Asked Questions"
- **AND** it SHALL show four questions whose buttons carry `aria-expanded` and `aria-controls`

#### Scenario: Expand and collapse

- **GIVEN** the FAQ section is displayed with the first question open
- **WHEN** the user activates a closed question
- **THEN** its answer SHALL be revealed and its `aria-expanded` SHALL become true
- **AND** activating it again SHALL hide the answer and set `aria-expanded` to false

### Requirement: CTA band

The system SHALL render a closing CTA band with a heading and buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL show a heading "Ready to Build Your First Agent?"
- **AND** it SHALL show "Start Building Free" and "Read the Docs" buttons

### Requirement: Footer

The system SHALL render a footer with link columns, social links, a
copyright line, and privacy links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Platform, Resources, and Company link columns and the copyright line "© 2026 Cortex. All rights reserved."
- **AND** it SHALL show social links labelled GitHub, X, and LinkedIn
- **AND** it SHALL show Privacy Policy, Terms of Service, and Style Guide links

### Requirement: Document metadata and fonts

The system SHALL export App Router `metadata` for the page title and load
the Manrope typeface.

#### Scenario: Metadata export

- **GIVEN** the app's root layout is inspected
- **WHEN** the module is loaded
- **THEN** `metadata.title` SHALL be "Cortex — AI Agent Platform Template"
- **AND** `metadata.description` SHALL mention Cortex and Next.js

#### Scenario: Font loading

- **GIVEN** the root layout renders
- **WHEN** the head is inspected
- **THEN** a Google Fonts stylesheet link for `Manrope` weights 300–800 with `display=swap` SHALL be present
- **AND** the page SHALL set `lang="en"` on the root element

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main,
and contentinfo landmarks, the reference's section ids, and a document with
one level-1 heading.

#### Scenario: Landmarks and section order

- **GIVEN** the Cortex page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be the single banner, the sections SHALL be inside the single main landmark, and the footer SHALL be the contentinfo landmark
- **AND** the section ids inside main SHALL be `home`, `platform`, `about`, `contact`, `faq`, `null` (the id-less CTA band) in that order

#### Scenario: Heading counts and anchors

- **GIVEN** the Cortex page is rendered
- **WHEN** the document is inspected
- **THEN** it SHALL contain exactly 1 level-1, 5 level-2, and 17 level-3 headings
- **AND** every `#`-anchor on the page SHALL resolve to an in-page id (the dangling set SHALL be empty)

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
`apps/cortex/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/cortex/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source template name in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navigation bar — site name "Cortex", links Platform / Pricing / Integrations / About / Blog / Contact, "Start Building" CTA, dark-mode toggle, hamburger mobile menu with `aria-expanded`
- [x] Hero section — level-1 "Build Autonomous AI Agents" + badge, blurb, two CTAs, stats row, `agent.py` code panel
- [x] Features section — "Everything You Need to Build AI Agents" + six titled cards
- [x] Social proof section — "Trusted by AI Teams Everywhere" + two testimonials with authors and roles
- [x] Contact section — "Talk to Our Team", five fields + Send Message, four info cards, validation errors, success confirmation
- [x] FAQ section — "Frequently Asked Questions" + four questions, first open, expand/collapse
- [x] CTA band — "Ready to Build Your First Agent?" + both buttons
- [x] Footer — Platform / Resources / Company columns, GitHub / X / LinkedIn socials, "© 2026 Cortex. All rights reserved.", privacy links
- [x] Document metadata — `metadata.title` "Cortex — AI Agent Platform Template"; Manrope 300–800 `display=swap` via `<link>`; `lang="en"`
- [x] Page composition — banner/main/contentinfo landmarks, section ids `home, platform, about, contact, faq, null`, heading counts 1/5/17, all anchors resolve
