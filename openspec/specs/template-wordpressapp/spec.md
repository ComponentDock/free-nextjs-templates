# Template: WordpressApp (App Themes Collection)

## Purpose

WordpressApp is a single-page app landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Wordpress App Themes" design (source:
https://colorlib.com/wp/template/wordpress-app-themes/), built under a
DIFFERENT name ("WordpressApp" — the mandatory naming rule forbids reusing
the ColorLib source name as the folder, but the assigned template name IS
`wordpressapp`) with the monorepo stack: Next.js App Router (static export)

- React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Wordpress App Themes" — an app landing theme
  (source: https://colorlib.com/wp/template/wordpress-app-themes/).
- **Primary reference:** the React recreation's finished source at
  `/root/free-react-templates/apps/wordpressapp` — ported section-for-section
  (layout, copy, colors, fonts, responsive behaviour). Secondary reference:
  the TEMPLATES.md screenshot (`app-wordpress-themes.jpg`); the live
  preview `https://preview.colorlib.com/theme/wordpress-app-themes/`
  returns HTTP 404, so the screenshot is the sole visual reference (same
  finding as the React twin's spec).
- **Section order (1:1):**
  1. Navbar (banner): "WordpressApp." logo + Home, Features, About,
     Contact links + a dark-mode toggle button (text flips between
     "Dark mode" and "Light mode").
  2. Hero (`#home`): "Eye catching design & sleek aesthetics" + blurb +
     "Buy now" CTA to `#features` (hot-pink) + "More info" CTA to `#about`
     (transparent, white border) + a phone mockup showing a calendar app
     ("Good Morning!", FEBRUARY, days S M T W T F S, 1–14 with 14
     highlighted, three event rows) + a white wave into the content area.
  3. Features (`#features`): "The Features" + 6 cards — Powerful Apps
     (Rocket), Strategic Partners (Handshake), Business in Mind
     (Briefcase), Innovative Technologies (Cpu), Many Features (Layers),
     Easy to use (Smile) — lucide icons in brand-tinted circles.
  4. App split (`#about`): "Built for every device" + blurb + "Get
     started" CTA to `#contact` + seeded picsum showcase images on
     brand-tinted halos.
  5. Footer (`#contact`): About Us, Quick Links (Terms, Policy, About Us,
     Services, Contact Us), Follow Us (SocialLinks: GitHub, X, LinkedIn),
     Subscribe Newsletter (form that resets on submit), copyright line,
     Component Dock credit.
- **Design tokens (from the React twin's stylesheet):** brand purple
  `#6a1b9a` (hero gradient start, accents), hot-pink punch `#ec2d8e`
  (primary CTA), deep violet grape `#4a148c` (gradient end), light section
  background `#f8f9fa` (paper), borders `#dee2e6` (line), near-black
  headings `#212529` (ink), muted copy `#6c757d` (mist).
- **Fonts:** **Open Sans** weights 300–700, via Google Fonts `<link>` in
  `layout.tsx` (matching the React twin's `index.html` exactly; `next/font`
  avoided because its bundler-only loader does not run under vitest).
- **Dark mode:** class-based (`@custom-variant dark (&:where(.dark, .dark *));`
  in `globals.css`), toggled on `<html>` by the Navbar with unmount cleanup.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/wordpressapp-<n>/<w>/<h>`); icons → lucide-react;
  brand glyphs → inline SVG (GitHub, X, LinkedIn); newsletter form
  prevents default (no backend); no assets copied.
- **Next.js conversion:** the React app's `document.title` `useEffect`
  becomes the `metadata` export in `src/app/layout.tsx`; the Google Fonts
  `<link>`/preconnects move into the layout `<head>`; `main.tsx`/`App.tsx`
  become `src/app/page.tsx`; Navbar ('use client' — dark-mode toggle with
  unmount cleanup) and Footer ('use client' — newsletter form reset) are
  client components; Hero, Features, AppSplit, SocialLinks and the
  page/layout are server components.
- **Shared UI:** `Button` from `@free-nextjs-templates/ui` is used for the
  Navbar dark-mode toggle (variant `ghost`, size `sm`) and `ButtonLink`
  for the hero/split CTAs, exactly like the React twin uses the
  `@free-react-templates/ui` equivalents.
- **Copy adaptation:** the metadata description names Next.js (the React
  twin's document.title effect carried no description); no other copy
  differs from the React reference.

WordpressApp lives in `apps/wordpressapp` (package
`@free-nextjs-templates/wordpressapp`) and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, Card, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name
"WordpressApp", anchor links to the page's sections, and a dark-mode
toggle button.

#### Scenario: Navbar content

- **GIVEN** the WordpressApp page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "WordpressApp" and links to Home, Features, About, and Contact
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

The system SHALL render a full-width hero with a headline, a blurb, two
call-to-action buttons, and a phone mockup illustration.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Eye catching design & sleek aesthetics"
- **AND** it SHALL show a supporting blurb and a "Buy now" button linking to `#features`
- **AND** it SHALL show a "More info" button linking to `#about`

#### Scenario: Phone mockup

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a phone mockup with "Good Morning!", a FEBRUARY calendar, and an event list
- **AND** the mockup avatar SHALL be a seeded picsum placeholder

### Requirement: Features section

The system SHALL render a features section with a heading and at least
three feature cards, each with an icon, a title, and a blurb.

#### Scenario: Features content

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "The Features"
- **AND** it SHALL show at least three feature cards with titles and blurbs

### Requirement: App split section

The system SHALL render an app showcase split section with a heading, a
blurb, a call-to-action button, and a showcase image.

#### Scenario: App split content

- **GIVEN** the page is rendered
- **WHEN** the app split section is displayed
- **THEN** it SHALL contain a heading "Built for every device" and a blurb
- **AND** it SHALL show a call-to-action button linking to `#contact`
- **AND** the showcase image SHALL be a seeded picsum placeholder

### Requirement: Footer

The system SHALL render a footer with link columns, social links, a
newsletter form, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns and a copyright line
- **AND** it SHALL show social links (GitHub, X, LinkedIn)

#### Scenario: Newsletter reset

- **GIVEN** the footer newsletter form is filled in
- **WHEN** the form is submitted
- **THEN** the email input SHALL be reset to an empty value

### Requirement: Document metadata and font

The system SHALL export page metadata with the document title
"WordpressApp — App Landing Template" and SHALL load the Open Sans
Google Font stylesheet in the layout head.

#### Scenario: Metadata title

- **GIVEN** the app is built
- **WHEN** the page metadata is read
- **THEN** the title SHALL be "WordpressApp — App Landing Template"

#### Scenario: Open Sans stylesheet

- **GIVEN** the layout renders
- **WHEN** the head is inspected
- **THEN** it SHALL link the Google Fonts stylesheet for Open Sans weights 300–700
- **AND** it SHALL preconnect to both Google Fonts hosts

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, one banner, one contentinfo, exactly one level-1 heading, the
section order home → features → about, and every in-page anchor resolving
to an element that exists.

#### Scenario: Full page render

- **GIVEN** the WordpressApp app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the sections inside main SHALL appear in the order `home`, `features`, `about`

#### Scenario: Anchor sweep

- **GIVEN** the page is rendered
- **WHEN** every `href="#…"` anchor on the page is collected
- **THEN** each anchor target SHALL exist as an element with that id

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
under `apps/wordpressapp/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's slug — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit/PR text; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/wordpressapp/` is inspected
- **THEN** none SHALL contain the source site's name, domain, URL or slug
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain, URL or slug) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit
- [x] Navigation bar — the navbar shows the site name "WordpressApp" and links to Home, Features, About, and Contact, plus a dark-mode toggle with unmount cleanup
- [x] Hero section — level-1 heading "Eye catching design & sleek aesthetics", blurb, "Buy now" → `#features`, "More info" → `#about`, phone mockup with calendar and events
- [x] Features section — heading "The Features" and six feature cards with titles and blurbs
- [x] App split section — heading "Built for every device", blurb, "Get started" → `#contact`, seeded showcase image
- [x] Footer — link columns, GitHub/X/LinkedIn social links, newsletter form that resets, copyright line
- [x] Document metadata — title "WordpressApp — App Landing Template"; Open Sans 300–700 stylesheet linked with both preconnects
- [x] Page composition — banner/main/contentinfo landmarks, section order home → features → about, exactly one h1, every in-page anchor resolves
