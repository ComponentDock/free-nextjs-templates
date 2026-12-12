# Template: Pitchly (Business Promotion Landing)

## Purpose

Pitchly is a single-page business/promotional landing template in the
free-nextjs-templates monorepo. It is an original Next.js recreation of the
ColorLib free "Colid" website template design (see TEMPLATES.md), built
under the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Colid" — business promotion landing page
  (source: https://colorlib.com/wp/template/colid/).
- **Primary reference:** the finished React recreation at
  `/root/free-react-templates/apps/pitchly` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour), converting
  `react-router`/`useEffect(document.title)` to Next App Router
  conventions (`metadata` export) and Vite entry points to
  `src/app/layout.tsx` + `src/app/page.tsx`.
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/colid/ (HTTP 200 — full rendered DOM +
  `style.css` (19 KB) extracted; Bootstrap 3 + owl.carousel + themify
  icons) and the TEMPLATES.md screenshot
  (`colid-free-app-landing-page-website-template.jpg`).
- **Section order (1:1):**
  1. Navbar (`mainmenu-area`): Home (#home), Service, Features, Pricing,
     Team, FAQ, Blog, Contact + dark-mode toggle.
  2. Hero (`header-area overlay full-height`, dark photo bg): "It's all
     about Promoting your Business" + lorem blurb + "Watch video" white
     pill button + right-side screen slider (5 screenshots).
  3. Highlight tiles (`gray-bg section-padding`): 3 icon boxes — "Easy to
     Use", "Awesome Design", "Easy to Customize" (title case kept).
  4. Caption slider (`angle-bg sky-bg section-padding`): sky-gradient band
     with a 2-slide carousel ("Easy to Build", "Easy to Use" — each a
     photo + title + description + "Read more").
  5. Special features (`gray-bg section-padding`): "Special Features" +
     3 icon boxes — Creative Design, Unlimited Features, Full Free Chat.
  6. Pricing (`price-area overlay section-padding`, photo bg): "Affordable
     Price" + 3 white tables — Basic $20/Month, Standard $39/Month,
     Unlimited $59/Month — each listing 100 MB Disk Space, 2 Subdomains,
     5 Email Accounts, Webmail Support, Customer Support 24/7 +
     "Purchase" button.
  7. Team (`section-padding gray-bg`): "Special Team" + 4 members —
     Jemy Sedonce (Co. Founder), Deborah Brown (UX Designer), Harry Banks
     (Founder), Victoria Clark (Creative Director).
  8. Testimonials (`testimonial-area section-padding gray-bg`):
     "Client Says" + carousel of "AR Rahman" quotes.
  9. FAQ (`gray-bg section-padding`): "Frequently Asked Questions" +
     accordion (e.g. "Sedeiusmod tempor inccsetetur aliquatraiy?").
  10. Client strip (`client-area overlay`): text logo strip — Acme Corp,
      Globex, Initech, Umbrella, Wayne Enterprises.
  11. Blog (`section-padding gray-bg`): "Beautiful Place for your Great
      Journey" + 3 cards (title, "Admin | Feb 01, 2017", excerpt,
      "Read more").
  12. Contact footer (`footer-area sky-bg`): "Contact with us" + info
      (Address: Box 564, Disneyland USA; Telephone +880****6495 /
      +880****0471; E-mail youremail@example.com / example@mail.com) +
      contact form (name/email/subject/message + "Submit") + copyright +
      Component Dock credit + social links.
- **Design tokens extracted from `style.css`:**
  - Primary **sky-blue gradient `linear-gradient(to bottom, #75cbe7 0%,
#138fc2 100%)`** — `.sky-bg` and `.overlay:before` (opacity 0.8);
    buttons **`#2f60c3`** (royal blue).
  - Light section background **`#f2fefe`** (`gray-bg`); hero dark photo
    with `#000` base.
  - Font: **"Poppins"** (Google Fonts, loaded in `layout.tsx`).
  - Buttons: pill (border-radius 50px), padding 8px 30px, shadow
    `2px 5px 20px -5px rgba(0,0,0,0.1)`; white button = white bg +
    `#138fc2` text.
  - Section titles: uppercase h2.
  - Price tables: white cards, text `#515656`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/pitchly-<n>/<w>/<h>`); icons → lucide-react (Play,
  Zap, Palette, Sliders, MessageCircle, etc.); font → Google Fonts Poppins
  via `<link>` in `layout.tsx`; no assets copied. Paraphrased copy keeps
  the same content kinds (title + blurb + CTA).
- **Next.js specifics:**
  - `output: 'export'` in `next.config.mjs` — no server-only APIs, no
    dynamic routes.
  - The document title comes from the `metadata` export in
    `src/app/layout.tsx` (the React version sets `document.title` in a
    `useEffect`).
  - Interactive components are `'use client'`: Navbar (dark-mode toggle),
    Hero (screen slider), Showcase (slide carousel), Testimonials
    (carousel), Faq (accordion), Contact (form `preventDefault`).
    Everything else is a server component.

Pitchly lives in `apps/pitchly` and uses shared components from
`packages/ui` (`cn`) where the house pattern does.

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                     |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#75cbe7` | live sheet paints it ×8 — `background` on `.overlay:before, .sky-bg`; style.css (19,371 B, sha256 696e4d66b818) · <https://preview.colorlib.com/theme/colid/> |

Recorded so the palette is machine-readable: the prep already states this colour in its design notes, and this row carries the same value with the live-sheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Pitchly",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Pitchly page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Pitchly" and links to Home, Service, Features, Pricing, Team, FAQ, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, a
"Watch video" button, and a rotating screen preview.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "It's all about Promoting your Business"
- **AND** it SHALL show a "Watch video" button
- **AND** it SHALL show an app screenshot preview

#### Scenario: Screen preview navigation

- **GIVEN** the hero screen preview is displayed
- **WHEN** the user presses the next arrow or a dot
- **THEN** the visible screenshot SHALL change accordingly

### Requirement: Highlight tiles

The system SHALL render three highlight tiles with icons and blurbs.

#### Scenario: Highlights content

- **GIVEN** the page is rendered
- **WHEN** the highlights section is displayed
- **THEN** it SHALL show tiles titled "Easy to Use", "Awesome Design", and "Easy to Customize", each with a blurb

### Requirement: Caption slider

The system SHALL render a sky-gradient showcase band with a carousel of
feature slides, each with a photo, title, description, and "Read more" link.

#### Scenario: Showcase content

- **GIVEN** the page is rendered
- **WHEN** the showcase band is displayed
- **THEN** it SHALL show slides titled "Easy to Build" and "Easy to Use" with "Read more" links

### Requirement: Special features section

The system SHALL render a special features section with a heading and three
feature tiles.

#### Scenario: Special features content

- **GIVEN** the page is rendered
- **WHEN** the special features section is displayed
- **THEN** it SHALL contain a heading "Special Features"
- **AND** it SHALL show tiles titled "Creative Design", "Unlimited Features", and "Full Free Chat"

### Requirement: Pricing section

The system SHALL render a pricing section with a heading and three plans,
each with features and a purchase button.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Affordable Price"
- **AND** it SHALL show "Basic" at $20/month, "Standard" at $39/month, and "Unlimited" at $59/month
- **AND** each plan SHALL list disk space, subdomains, email accounts, webmail support, and 24/7 support, with a "Purchase" button

### Requirement: Team section

The system SHALL render a team section with a heading and four members.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show members "Jemy Sedonce", "Deborah Brown", "Harry Banks", and "Victoria Clark" with roles

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with quotes and controls.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show quotes attributed to "AR Rahman"

#### Scenario: Carousel navigation

- **GIVEN** the testimonials carousel is displayed
- **WHEN** the user presses the next/previous arrows or a dot
- **THEN** the visible quote SHALL change accordingly

### Requirement: FAQ section

The system SHALL render an FAQ section with a heading and an accordion of
questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show at least three questions with expandable answers

### Requirement: Client strip

The system SHALL render a client logo strip with five client names.

#### Scenario: Client strip content

- **GIVEN** the page is rendered
- **WHEN** the client strip is displayed
- **THEN** it SHALL show "Acme Corp", "Globex", "Initech", "Umbrella", and "Wayne Enterprises"

### Requirement: Blog section

The system SHALL render a blog section with three article cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show three cards titled "Beautiful Place for your Great Journey"
- **AND** each card SHALL show an author and a date

### Requirement: Contact footer

The system SHALL render a contact footer with contact details, a contact
form, and a copyright line.

#### Scenario: Contact footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show "Contact with us", an address, telephone, and email details
- **AND** it SHALL show a contact form with a "Submit" button
- **AND** it SHALL show social links and a copyright line for "Pitchly"

#### Scenario: Form does not navigate

- **GIVEN** the contact form is displayed
- **WHEN** the user presses "Submit"
- **THEN** the form SHALL prevent the default navigation (no page reload)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title provided by the layout metadata.

#### Scenario: Full page render

- **GIVEN** the Pitchly app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the contact footer in the contentinfo landmark
- **AND** the layout `metadata.title` SHALL be "Pitchly — Business Landing Template"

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
`apps/pitchly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/pitchly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Pitchly" and links to Home, Service, Features, Pricing, Team, FAQ, Blog, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "It's all about Promoting your Business"
- [x] Highlight tiles — it SHALL show tiles titled "Easy to Use", "Awesome Design", and "Easy to Customize", each with a blurb
- [x] Caption slider — it SHALL show slides titled "Easy to Build" and "Easy to Use" with "Read more" links
- [x] Special features section — it SHALL contain a heading "Special Features"
- [x] Pricing section — it SHALL contain a heading "Affordable Price"
- [x] Team section — it SHALL show members "Jemy Sedonce", "Deborah Brown", "Harry Banks", and "Victoria Clark" with roles
- [x] Testimonials section — it SHALL show quotes attributed to "AR Rahman"
- [x] FAQ section — it SHALL contain a heading "Frequently Asked Questions"
- [x] Client strip — it SHALL show "Acme Corp", "Globex", "Initech", "Umbrella", and "Wayne Enterprises"
- [x] Blog section — it SHALL show three cards titled "Beautiful Place for your Great Journey"
- [x] Contact footer — it SHALL show "Contact with us", an address, telephone, and email details
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the contact footer in the contentinfo landmark
