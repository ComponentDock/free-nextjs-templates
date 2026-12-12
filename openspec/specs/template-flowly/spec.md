# Template: Flowly (App Landing Page)

## Purpose

Flowly is a multi-section app landing page template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Appco" design (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js 16 (App Router, `output: 'export'`) +
React 19 + Tailwind CSS 4 + TypeScript. The app ships as **Flowly**
(`apps/flowly`) — an original app-landing name; the source design's own name
is never reused as the app folder, package or brand.

The original design is a purple app-promo landing page: sticky navbar with
dark-mode toggle, hero with a "Get things done with Flowly" headline, four
feature cards, three service blocks, a video/demo strip, a three-tier
pricing table, testimonials, an FAQ, a download CTA, an integrations strip,
metrics, and a multi-column footer. Flowly follows the same structure and
keeps the repo's standard dark-mode toggle and accessible patterns. All
imagery is recreated with seeded placeholder images (no assets copied).

This app is ported section-for-section from the React pipeline's finished
app at `/root/free-react-templates/apps/flowly` (layout, copy, colors,
fonts and responsive behaviour), converting its React/Vite idioms to Next.js
App Router conventions: `document.title` in `useEffect` → `metadata` export
in `layout.tsx`; Vite `index.html` entry → `app/layout.tsx` +
`app/page.tsx`; plain anchor links (`#section`) stay `<a>` tags (static
export, no router navigation needed). The Navbar (dark-mode toggle), FAQ
accordion (open/closed state) and Footer (newsletter form state) are
`'use client'` components; everything else stays a server component.

## Design reference (replication findings)

- **Original:** ColorLib "Appco" — free app landing page template
  (source: https://colorlib.com/wp/template/appco/).
- **Live preview + React pipeline:** the React app was built from the
  preview at `https://preview.colorlib.com/theme/appco/` and the source
  stylesheet, so this port follows the React app as primary reference.
- **Structure (1:1, section order):** the sections and their order are
  identical to the React app: Navbar → Hero → Features → Services →
  VideoDemo → Pricing → Testimonials → Faq → DownloadCta → Integrations →
  Metrics → Footer.
- **Design tokens extracted from the React app's stylesheet (which follows
  the original CSS):**
  - Brand purple: **#8f1bdc** (primary buttons/accents) — full purple
    scale `--color-primary-50` … `--color-primary-900` keyed on
    `--color-primary-600: #8f1bdc` so the shared `ButtonLink` "primary"
    variant resolves.
  - Pink accent: **#f9218d** (`--color-accent`).
  - Text: **#222222** (`text-ink`), **#415094** (`text-navy`), muted
    **#999999** (`text-mist` → `--color-muted`), **#828bb2**
    (`--color-mist`).
  - Light section backgrounds: **#f9f9ff** (`bg-paper`), **#f0e9ff**
    (`bg-lavender`).
  - Fonts: **"Poppins"** (body, 300–700) + **"Nunito"** (display,
    400/600/700/800) via Google Fonts.
- **Confirmed copy (from the React app):** nav links Features / Services /
  Pricing / FAQ / Contact; "Download"; hero h1 "Get things done with
  Flowly" over the eyebrow "Powerful app for better productivity"; "Some of
  the best features Of Our App!" (Easy to Costomize / Extreme Security /
  Customer Support / Creative Design); "How Can We Help Your with Flowly!"
  (Easily Manage / Get Payments Easily / Quick Messaging); "See Flowly in
  Action" + play button + three screenshots; "Choose Your Very Best
  Pricing Plan." (Basic $9 / Pro $29 / Enterprise $99, "Get Started");
  "What Our Customers Have to Say" (Sarah Johnson, Michael Chen, Emily
  Rodriguez, David Kim); "Frequently Asked Questions" (six questions);
  "Our App Available For Any Device Download now"; "Integrates With Your
  Favorite Tools" (Slack, Trello, Dropbox, GitHub, Figma, Notion); "Say
  Hello To The Collaboration Hub." (50K+ / 250K+ / 4.9 / 120+); footer
  about blurb, Quick Links / Support / Newsletter columns, social links
  (GitHub, X, LinkedIn inline SVGs), Component Dock credit.

Flowly lives in `apps/flowly` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a navigation bar with the site name "Flowly",
links to the main sections, a "Download" button, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the Flowly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Flowly" linking to `#home` and links to Features, Services, Pricing, FAQ, and Contact
- **AND** the navbar SHALL show a "Download" button and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode
- **AND** the `.dark` class SHALL be removed from the document root on unmount

### Requirement: Hero section

The system SHALL render a hero section with the headline "Get things done
with Flowly", supporting copy, and download CTA buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL contain a level-1 heading matching "Get things done with Flowly"
- **AND** it SHALL show a supporting paragraph, "Download" and "Watch Demo" links, and a seeded placeholder image

### Requirement: Features section

The system SHALL render a features section titled "Some of the best
features Of Our App!" with four cards: Easy to Costomize, Extreme
Security, Customer Support, and Creative Design.

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show the heading "Some of the best features Of Our App!"
- **AND** it SHALL show the four feature cards, each with an icon, title, and copy

### Requirement: Services section

The system SHALL render a services section titled "How Can We Help Your
with Flowly!" with three blocks: Easily Manage, Get Payments Easily, and
Quick Messaging.

#### Scenario: Service blocks

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "How Can We Help Your with Flowly!"
- **AND** it SHALL show the three service blocks with titles and copy

### Requirement: Video/demo section

The system SHALL render a video demo section titled "See Flowly in
Action" with a play button and a screenshot gallery.

#### Scenario: Demo content

- **GIVEN** the page is rendered
- **WHEN** the video demo section is displayed
- **THEN** it SHALL show the heading "See Flowly in Action"
- **AND** it SHALL show a play button (accessible name referencing the demo video) and three seeded app screenshots with accessible names

### Requirement: Pricing section

The system SHALL render a pricing section titled "Choose Your Very Best
Pricing Plan." with three plans at $9/month, $29/month, and $99/month.

#### Scenario: Pricing plans

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Choose Your Very Best Pricing Plan."
- **AND** it SHALL show the three plans with their prices and "Get Started" links targeting `#download`

### Requirement: Testimonials section

The system SHALL render a "What Our Customers Have to Say" section with
four testimonial cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "What Our Customers Have to Say"
- **AND** it SHALL show the four testimonial cards with quotes, names, roles, and a 5-star rating label

### Requirement: FAQ section

The system SHALL render a "Frequently Asked Questions" section with six
expandable question items.

#### Scenario: FAQ items

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL show the heading "Frequently Asked Questions"
- **AND** it SHALL show the six question buttons, all collapsed (`aria-expanded="false"`)

#### Scenario: Expand and collapse

- **GIVEN** the FAQ section is rendered
- **WHEN** the user clicks a question
- **THEN** its answer SHALL become visible and the button SHALL report `aria-expanded="true"`
- **AND** clicking the same question again SHALL collapse it

### Requirement: Download CTA section

The system SHALL render a download CTA section with the heading "Our App
Available For Any Device Download now" and download/demo links.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the download CTA section is displayed
- **THEN** it SHALL show the heading "Our App Available For Any Device Download now"
- **AND** it SHALL show a "Download App" link targeting `#download`

### Requirement: Integrations section

The system SHALL render an integrations section titled "Integrates With
Your Favorite Tools" with a tool grid.

#### Scenario: Tool grid

- **GIVEN** the page is rendered
- **WHEN** the integrations section is displayed
- **THEN** it SHALL show the heading "Integrates With Your Favorite Tools"
- **AND** it SHALL list the tools Slack, Trello, Dropbox, GitHub, Figma, Notion

### Requirement: Metrics section

The system SHALL render a metrics section titled "Say Hello To The
Collaboration Hub." with four stats.

#### Scenario: Metric stats

- **GIVEN** the page is rendered
- **WHEN** the metrics section is displayed
- **THEN** it SHALL show the heading "Say Hello To The Collaboration Hub."
- **AND** it SHALL show the four stat counters (50K+, 250K+, 4.9, 120+) with labels

### Requirement: Footer

The system SHALL render a footer with an about blurb, link columns (Quick
Links, Support), a Newsletter signup, social links, and the Component Dock
credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Flowly" and an about blurb
- **AND** it SHALL show the Quick Links / Support / Newsletter columns, a newsletter input, and the social links (GitHub, X, LinkedIn)

#### Scenario: Newsletter form

- **GIVEN** the footer is rendered
- **WHEN** the user types an email and submits the form
- **THEN** the input SHALL be cleared

#### Scenario: Component Dock credit

- **GIVEN** the footer is rendered
- **WHEN** the credit line is visible
- **THEN** a link labelled "Component Dock" SHALL target `https://www.componentdock.com/`

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main
and contentinfo landmarks, and the page metadata title "Flowly — App
Landing Page Template".

#### Scenario: Full page render

- **GIVEN** the Flowly page is rendered
- **WHEN** the page loads
- **THEN** the Navbar SHALL be in the banner landmark, the sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the main landmark SHALL contain the h1 "Get things done with Flowly" and the section headings
- **AND** the layout metadata title SHALL be "Flowly — App Landing Page Template"

### Requirement: Fonts and static export

The system SHALL load Poppins and Nunito from Google Fonts via `<link>`
tags in the root layout, and SHALL build with `output: 'export'` producing
`out/index.html` containing the fonts, title, hero copy and Component Dock
credit, with no source-site name anywhere in the export.

#### Scenario: Build output

- **GIVEN** `next build` runs for the app
- **WHEN** the export completes
- **THEN** `out/index.html` SHALL exist and contain the Google Fonts stylesheet for Poppins and Nunito
- **AND** it SHALL contain the title "Flowly — App Landing Page Template", the hero copy and the componentdock.com credit
- **AND** it SHALL contain zero occurrences of the source-site name (case-insensitive)

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/flowly/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/flowly/` (excluding build output) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [ ] Navigation bar — site name "Flowly" + Features / Services / Pricing / FAQ / Contact links + Download button + dark-mode toggle
- [ ] Hero section — level-1 heading "Get things done with Flowly"
- [ ] Features section — heading "Some of the best features Of Our App!" + four cards
- [ ] Services section — heading "How Can We Help Your with Flowly!" + three blocks
- [ ] Video/demo section — heading "See Flowly in Action" + play button + screenshots
- [ ] Pricing section — heading "Choose Your Very Best Pricing Plan." + $9/$29/$99 plans
- [ ] Testimonials section — heading "What Our Customers Have to Say" + four cards
- [ ] FAQ section — heading "Frequently Asked Questions" + six expandable items
- [ ] Download CTA section — heading "Our App Available For Any Device Download now"
- [ ] Integrations section — heading "Integrates With Your Favorite Tools" + six tools
- [ ] Metrics section — heading "Say Hello To The Collaboration Hub." + four stats
- [ ] Footer — site name "Flowly", about blurb, columns, newsletter, socials
- [ ] Page composition — banner/main/contentinfo landmarks + metadata title "Flowly — App Landing Page Template"
- [ ] Static export — `out/index.html` contains Poppins + Nunito fonts, title, hero copy, Component Dock credit, 0 source-site matches
