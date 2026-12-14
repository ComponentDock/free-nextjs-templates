# Template: Boost (App Landing Page)

## Purpose

Boost is a single-page web-app landing template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib free "WebApp" website
template design (source: https://colorlib.com/wp/template/webapp/), built
under a DIFFERENT name ("Boost" — the mandatory naming rule forbids reusing
the ColorLib source name) with the monorepo stack: Next.js App Router
(static export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "WebApp" — web app / software marketing template
  (source: https://colorlib.com/wp/template/webapp/).
- **Primary reference:** the React recreation's finished source at
  `/root/free-react-templates/apps/boost` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour). Secondary reference:
  the TEMPLATES.md screenshot (`webapp-free-template.jpg`).
- **Section order (1:1):**
  1. Navbar (banner): "Boost." logo + Home, Features, Pricing, Blog,
     Contact links + a dark-mode toggle button (text flips between
     "Dark mode" and "Light mode").
  2. Hero (`#home`): "Boost Productivity with Boost" + blurb + "Try it for
     free" CTA to `#pricing` + dashboard image (seeded picsum) on a
     brand-tinted halo.
  3. Features (`#features`): "The Features" + 6 tiles — Powerful Apps,
     Strategic Partners, Business in Mind, Innovative Technologies, Many
     Features, Easy to use (lucide icons in brand-tinted circles).
  4. More Features (`#more`): "More Features" + 2 image cards — Strategic
     Partners, Business in Mind.
  5. Testimonials (`#testimonials`): "What People Says" + 3 quote cards —
     User Collaboration (Olivia Bennett), Mobile Integration (Liam Carter),
     Smart Analytics (Sophia Reed).
  6. Pricing (`#pricing`): "Pricing for All" + 3 tiers — Starter $30,
     Professional $72 (highlighted), Enterprise $130, each with feature
     checklist and a "Buy Now" link to `#contact`.
  7. Blog (`#blog`): "News & Updates" + 3 post cards (title, author, date,
     category, seeded image, blurb, "Continue Reading..." link).
  8. Contact (`#contact`): CTA band "Join over 1,700 companies that trust
     us." + "Get In Touch" details (address / phone / e-mail) + contact
     form (First Name, Last Name, Email, Subject, Message) that resets on
     submit.
  9. Footer: About Us, Quick Links, Follow Us (SocialLinks: Facebook,
     Twitter, Dribbble, Behance), Subscribe Newsletter (form that resets
     on submit), copyright line, Component Dock credit.
- **Design tokens (from the React twin's stylesheet):** primary orange
  `#fd7e14` (brand — buttons, accents), light section background `#f8f9fa`
  (paper), borders `#dee2e6` (line), near-black headings `#212529` (ink),
  muted copy `#6c757d` (mist).
- **Fonts:** **Open Sans** weights 300–700, via Google Fonts `<link>` in
  `layout.tsx` (matching the React twin's `index.html` exactly; `next/font`
  avoided because its bundler-only loader does not run under vitest).
- **Dark mode:** class-based (`@custom-variant dark (&:where(.dark, .dark *));`
  in `globals.css`), toggled on `<html>` by the Navbar with unmount cleanup.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/boost-<n>/<w>/<h>`); icons → lucide-react; brand
  glyphs → inline SVG (Facebook, Twitter, Dribbble, Behance); contact and
  newsletter forms prevent default (no backend); no assets copied.
- **Next.js conversion:** the React app's `document.title` `useEffect`
  becomes the `metadata` export in `src/app/layout.tsx`; the Google Fonts
  `<link>`/preconnects move into the layout `<head>`; `main.tsx`/`App.tsx`
  become `src/app/page.tsx`; Navbar ('use client' — dark-mode toggle with
  unmount cleanup), Contact ('use client' — form reset) and Footer
  ('use client' — newsletter form reset) are client components; every other
  component and the page/layout are server components.
- **Shared UI:** `Button` from `@free-nextjs-templates/ui` is used for the
  Navbar dark-mode toggle (variant `ghost`, size `sm`), exactly like the
  React twin uses `Button` from `@free-react-templates/ui`.

Boost lives in `apps/boost` (package `@free-nextjs-templates/boost`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Boost.",
anchor links to the page's sections, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Boost page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Boost." and links to Home, Features, Pricing, Blog, and Contact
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

The system SHALL render a full-width hero with a headline, a blurb, a
"Try it for free" button, and a dashboard illustration image.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Boost Productivity with Boost"
- **AND** it SHALL show a supporting blurb and a "Try it for free" button linking to `#pricing`
- **AND** it SHALL show a decorative dashboard image

### Requirement: Features section

The system SHALL render a features section with a heading and six feature
tiles.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "The Features"
- **AND** it SHALL show tiles titled "Powerful Apps", "Strategic Partners", "Business in Mind", "Innovative Technologies", "Many Features", and "Easy to use"

### Requirement: More features section

The system SHALL render a "More Features" section with two image cards.

#### Scenario: More features content

- **GIVEN** the page is rendered
- **WHEN** the more-features section is displayed
- **THEN** it SHALL contain a heading "More Features"
- **AND** it SHALL show cards titled "Strategic Partners" and "Business in Mind"

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and three
testimonial cards.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What People Says"
- **AND** it SHALL show cards titled "User Collaboration", "Mobile Integration", and "Smart Analytics"
- **AND** it SHALL show the author names "Olivia Bennett", "Liam Carter", and "Sophia Reed"

### Requirement: Pricing section

The system SHALL render a pricing section with a heading and three tiers.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Pricing for All"
- **AND** it SHALL show tiers "Starter" ($30), "Professional" ($72), and "Enterprise" ($130)
- **AND** each tier SHALL show a "Buy Now" button linking to `#contact`

### Requirement: Blog section

The system SHALL render a blog section with a heading and three post cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL contain a heading "News & Updates"
- **AND** it SHALL show three post cards each with a title, author, date, category, and a "Continue Reading..." link

### Requirement: Contact section

The system SHALL render a contact section with a CTA band, contact details,
and a contact form.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL contain a heading "Get In Touch"
- **AND** it SHALL show the CTA text "Join over 1,700 companies that trust us."
- **AND** it SHALL render a form with First Name, Last Name, Email, Subject, and Message fields

#### Scenario: Contact form submission

- **GIVEN** the contact form is displayed
- **WHEN** the user fills in the required fields and submits
- **THEN** the form SHALL NOT reload the page
- **AND** the form SHALL be reset after submission

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter form,
social links, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show columns for About Us, Quick Links, Follow Us, and Subscribe Newsletter
- **AND** it SHALL show a copyright line
- **AND** it SHALL show social links (Facebook, Twitter, Dribbble, Behance)

#### Scenario: Newsletter form submission

- **GIVEN** the newsletter form is displayed
- **WHEN** the user enters an e-mail address and presses Send
- **THEN** the input SHALL be cleared and the page SHALL NOT reload

### Requirement: Document metadata and fonts

The system SHALL declare the document title and description through the
Next.js `metadata` export and load the Open Sans typeface from Google
Fonts in the root layout.

#### Scenario: Metadata

- **GIVEN** the static export is produced
- **WHEN** the exported HTML is inspected
- **THEN** the page title SHALL be "Boost — App Landing Template"
- **AND** the description SHALL mention the Boost landing template built with Next.js

#### Scenario: Google Fonts

- **GIVEN** the root layout is rendered
- **WHEN** the document head is inspected
- **THEN** it SHALL link the Google Fonts stylesheet for Open Sans weights 300–700
- **AND** it SHALL preconnect to `fonts.googleapis.com` and `fonts.gstatic.com`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, correct landmarks for the banner and footer, the reference
section order, and resolvable in-page anchors.

#### Scenario: Full page render

- **GIVEN** the Boost page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** there SHALL be exactly one level-1 heading

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside `main` are listed in order
- **THEN** they SHALL be `home`, `features`, `more`, `testimonials`, `pricing`, `blog`, `contact`

#### Scenario: Anchor sweep

- **GIVEN** the page is rendered
- **WHEN** every `href` starting with `#` is inspected
- **THEN** each SHALL resolve to an element that exists on the page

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

The application SHALL NOT carry the source design's provenance: no file
under `apps/boost/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/boost/` (excluding `out/`, `.next/`,
  `node_modules/`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `bash scripts/verify-app.sh boost` passes (typecheck + lint + 100% coverage tests + static-export build)
- [x] `npx openspec validate --specs` passes
- [x] README status regenerated (`npm run readme:status`)
- [x] TEMPLATES.md Webapp entries marked `[x]` (no Next demo URL — deploy target undecided)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — the navbar SHALL show the site name "Boost." and links to Home, Features, Pricing, Blog, and Contact
- [x] Hero section — it SHALL contain a level-1 heading "Boost Productivity with Boost"
- [x] Features section — it SHALL contain a heading "The Features"
- [x] More features section — it SHALL contain a heading "More Features"
- [x] Testimonials section — it SHALL contain a heading "What People Says"
- [x] Pricing section — it SHALL contain a heading "Pricing for All"
- [x] Blog section — it SHALL contain a heading "News & Updates"
- [x] Contact section — it SHALL contain a heading "Get In Touch"
- [x] Footer — it SHALL show columns for About Us, Quick Links, Follow Us, and Subscribe Newsletter
- [x] Document metadata — the title SHALL be "Boost — App Landing Template"
- [x] Page composition — the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
