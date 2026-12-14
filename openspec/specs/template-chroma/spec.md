# Template: Chroma (Creative Studio Landing Page)

## Purpose

Chroma is a single-page creative-studio landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free **"Transcend"** website template design
(https://colorlib.com/wp/template/transcend/), built under a DIFFERENT name
("Chroma" — the mandatory naming rule forbids reusing the ColorLib source
name) with the monorepo stack: Next.js App Router (static export) + React 19

- Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Transcend" — creative studio / digital experiences
  landing page (source: https://colorlib.com/wp/template/transcend/).
- **Demo DOM analyzed:** https://preview.colorlib.com/theme/transcend/ (HTTP
  200, rendered DOM + `css/main.css` extracted) and the React recreation's
  finished source at `/root/free-react-templates/apps/chroma` (the primary
  reference — ported section-for-section). The TEMPLATES.md screenshot
  (`transcend-free-template-1.jpg`) is the visual reference.
- **Section order (1:1):**
  1. Navbar (banner): "Chroma Studio" logo + Home, About, Services, Works,
     Contact links + dark-mode toggle.
  2. Hero (`#home`): "Hello folks, we are Chroma Studio." + blurb + quick
     links (About / Services / Contact) + social links + Scroll Down.
  3. Who We Are (`#about`): heading + blurb + 4 process steps — Define,
     Design, Build, Launch.
  4. What We Do (`#services`): heading + blurb + 6 service cards — Brand
     Identity, Illustration, Web Design, Product Strategy, UI/UX Design,
     Mobile Development.
  5. Works (`#works`): "Featured Works" + 3 project cards (Lamp / Salad /
     Orbit with categories + Project Link).
  6. Stats: 4 counters — 129 Awards Received, 1507 Cups of Coffee, 108
     Projects Completed, 103 Happy Clients.
  7. Contact (`#contact`): "Contact Us" + e-mail, phone, address + Follow Us
     social links + studio photo panel.
  8. Footer (contentinfo): brand, blurb, social links, copyright, Component
     Dock credit.
- **Design tokens extracted from `css/main.css`:**
  - Primary **magenta `#cc147f`** (accents, buttons); **teal `#26bfb5`**
    secondary accent; near-black `#000`/`#0a0a0a` (ink); muted `#626262`
    (smoke); white.
  - Buttons: solid magenta with white text; pill quick links with a 2px
    magenta border.
  - Fonts: **"Domine"** (serif display) + **"Metropolis"** (sans body) —
    recreated with Domine + Poppins via Google Fonts `<link>`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/chroma-<n>/<w>/<h>`); icons → lucide-react; brand
  glyphs → inline SVG; Domine + Poppins via Google Fonts `<link>` in
  `layout.tsx`; no assets copied.
- **Next.js conversion:** the React app's `document.title` `useEffect`
  becomes the `metadata` export in `src/app/layout.tsx`; the Google Fonts
  `<link>`/preconnects move into the layout `<head>`; `main.tsx`/`App.tsx`
  become `src/app/page.tsx`; only Navbar is `'use client'` (dark-mode
  toggle with unmount cleanup); every other component and the page/layout
  are server components.
- **Copy adaptation:** the footer blurb says "crafted with Next.js and
  Tailwind CSS" (the React twin says "with React") — the single intentional
  copy delta.

Chroma lives in `apps/chroma`. It renders self-contained markup (shared
`packages/ui` components are not used by this design).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Chroma
Studio", anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Chroma page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Chroma Studio" and links to Home, About, Services, Works, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Dark mode cleanup on unmount

- **GIVEN** the dark mode is active
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root element

### Requirement: Hero section

The system SHALL render a full-width hero with a headline, a blurb, and
quick links to About, Services, and Contact.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Hello folks, we are Chroma Studio."
- **AND** it SHALL show quick links for About, Services, and Contact
- **AND** it SHALL show a Scroll Down link

### Requirement: Who We Are section

The system SHALL render a "Who We Are" section with a heading, a blurb, and
four process steps: "Define", "Design", "Build", and "Launch".

#### Scenario: Who We Are content

- **GIVEN** the page is rendered
- **WHEN** the Who We Are section is displayed
- **THEN** it SHALL contain a heading "Who We Are"
- **AND** it SHALL show steps titled "Define", "Design", "Build", and "Launch" each with a blurb

### Requirement: What We Do section

The system SHALL render a "What We Do" section with a heading and six
service cards with titles and blurbs.

#### Scenario: What We Do content

- **GIVEN** the page is rendered
- **WHEN** the What We Do section is displayed
- **THEN** it SHALL contain a heading "What We Do"
- **AND** it SHALL show cards titled "Brand Identity", "Illustration", "Web Design", "Product Strategy", "UI/UX Design", and "Mobile Development"

### Requirement: Works section

The system SHALL render a works section with a heading and project cards,
each with a title, a category, a lazy placeholder image, and a Project Link.

#### Scenario: Works content

- **GIVEN** the page is rendered
- **WHEN** the works section is displayed
- **THEN** it SHALL contain a heading "Featured Works"
- **AND** it SHALL show project cards titled "Lamp", "Salad", and "Orbit" with their categories

### Requirement: Stats section

The system SHALL render a stats section with four metrics.

#### Scenario: Stats content

- **GIVEN** the page is rendered
- **WHEN** the stats section is displayed
- **THEN** it SHALL show "129 Awards Received", "1507 Cups of Coffee", "108 Projects Completed", and "103 Happy Clients"

### Requirement: Contact section

The system SHALL render a contact section with a heading, contact details,
and social links.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Contact Us"
- **AND** it SHALL show an e-mail address and a phone number
- **AND** it SHALL show the Follow Us social links

### Requirement: Footer

The system SHALL render a footer with the brand, social links, a copyright
line, and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a copyright line "© <year> Chroma Studio. All rights reserved."
- **AND** it SHALL credit the framework as Next.js in its blurb

### Requirement: Document metadata

The system SHALL export page metadata with the document title "Chroma —
Studio Landing Template" and a description naming the template.

#### Scenario: Metadata export

- **GIVEN** the app's root layout is inspected
- **WHEN** the `metadata` export is read
- **THEN** `title` SHALL be "Chroma — Studio Landing Template"
- **AND** `description` SHALL mention the creative studio landing template

### Requirement: Google Fonts

The system SHALL load the Domine and Poppins families from Google Fonts via
`<link>` stylesheets in the layout `<head>`, with preconnects to both font
hosts.

#### Scenario: Font stylesheets

- **GIVEN** the root layout renders
- **WHEN** the document head is inspected
- **THEN** a stylesheet link SHALL request `Domine:wght@400;500;600;700` and `Poppins:wght@400;500;600;700`
- **AND** preconnects SHALL point at `fonts.googleapis.com` and `fonts.gstatic.com` (the latter with `crossorigin`)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark,
one level-1 heading, and every in-page anchor resolving to a real element.

#### Scenario: Full page render

- **GIVEN** the Chroma page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** exactly one level-1 heading SHALL be rendered
- **AND** the sections SHALL appear in the reference order (home, about, services, works, stats, contact)

#### Scenario: Anchor sweep

- **GIVEN** the composed page is rendered
- **WHEN** every `href^="#"` anchor is inspected
- **THEN** each fragment SHALL resolve to an element that exists on the page

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer. The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/chroma/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/chroma/` (excluding `out/`, `.next/`) is
  inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing
  at it
- **AND** no filename under `apps/chroma/` SHALL carry those tokens
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Chroma Studio" + Home, About, Services, Works, Contact links
- [x] Dark mode toggle — toggles `.dark` on the document root and reflects the current mode
- [x] Dark mode cleanup — the `.dark` class is removed on unmount
- [x] Hero section — level-1 heading "Hello folks, we are Chroma Studio." + quick links + Scroll Down
- [x] Who We Are section — heading "Who We Are" + steps Define / Design / Build / Launch
- [x] What We Do section — heading "What We Do" + six service cards
- [x] Works section — heading "Featured Works" + Lamp / Salad / Orbit cards with categories
- [x] Stats section — 129 / 1507 / 108 / 103 with their labels
- [x] Contact section — heading "Contact Us" + e-mail, phone, address + Follow Us socials
- [x] Footer — brand, socials, copyright line, Next.js credit
- [x] Document metadata — title "Chroma — Studio Landing Template" via the `metadata` export
- [x] Google Fonts — Domine + Poppins stylesheet with both preconnects
- [x] Page composition — banner/main/contentinfo landmarks, one h1, reference section order, anchor sweep
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and the commit
