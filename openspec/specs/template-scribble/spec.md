# Template: Scribble (Blog Template)

## Purpose

Scribble is a minimal single-page blog landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Suppablog" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router with
static export, React 19, Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Suppablog" — minimal creative blog template for
  writers (source: https://colorlib.com/wp/template/suppablog/). TEMPLATES.md
  has **THREE copies** of this item (Blog line 295, Creative line 1573,
  Personal line 2513 — mark all three `[x]` when done).
- **Preview URL:** https://preview.colorlib.com/theme/suppablog/ (HTTP 200;
  live DOM + `style.css` ~24 KB analyzed in the React twin's prep; the
  TEMPLATES.md screenshot `suppablog-free-creative-blog-template-for-writters.jpg`
  matches: sophisticated split-screen blog layout on white — far-left fixed
  dark charcoal rail (~100px) with a teal square logo (white up-arrow mark),
  hamburger toggle and a vertical stack of white social icons; middle blog
  column with a featured post (large bold Montserrat headline "Whatever is
  begun in anger ends in shame", category tag + date in small uppercase
  above, serif excerpt with a small arrow link) then five more posts
  (bold headline + small uppercase category + date); right half: a
  full-height vertical portrait photograph as a fixed visual anchor).
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/scribble`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** skip link → Sidebar
  shell (a 420px dark element translated so only its 100px `.menu-right-part`
  Rail is visible when closed: teal logo mark → `#`, hamburger toggle with
  `aria-expanded`, vertical social stack Twitter/YouTube/Facebook/Vimeo/
  Behance/RSS, scroll-to-top caret; the 320px `.menu-left-part` panel holds
  the search field, site title "Scribble" + description, nav landmark
  labelled "Primary" with Home / About / Scroll / Contact, and the sidebar
  copyright line; open, the panel slides in and the Rail sits at its right
  edge) → `main#main` (BlogList: featured post article — category link +
  `•` date + 34/48px headline + serif excerpt + read-more arrow — then five
  regular articles (headline → category → date) and the "LOAD MORE ENTRIES"
  link; `ml-16 md:ml-[100px]` shifting to `md:ml-[420px]` when the menu is
  open) → footer (same left margin, "More templates at Component Dock"
  credit line) → FeaturedImage (fixed right-half full-height cover panel,
  seeded placeholder, decorative `aria-hidden`, `lg:block` only).
- **Design tokens (from the twin's `src/index.css`, measured from the
  preview CSS):** brand teal **#0697AE** (title hover, toggle/logo accent),
  pink blush **#D8588C** (category links), title ink **#242424**, rail
  charcoal **#2D2D2D**, panel coal **#333333**, body **#5B5B5B**, muted
  **#848484**, dates **#AABDBD** (mist), load-more **#C0D3D3** (fog);
  display font **Montserrat** (titles/nav/meta/buttons, 400/700) + serif
  body font **Libre Baskerville** (editorial text), both via a Google Fonts
  `<link>` in the root layout `<head>` (the original bundles its own font
  files — DO NOT copy them); smooth scrolling on `html`, brand `::selection`.
- **Recreation decisions:** the sidebar/rail is the navigation shell and
  the blog list is the only real page — About / Scroll / Contact nav links
  stay `href="#"` anchors (the reference's about/scroll/contact.html are
  separate demo pages not part of the home landing); featured portrait →
  seeded picsum placeholder (`picsum.photos/seed/scribble-1/900/1200`);
  icons → lucide-react (ArrowUp, ArrowRight, SquareChevronUp) plus inline
  SVG simple-icons paths for the social stack (lucide removed brand glyphs);
  no assets copied. The source's own credit line becomes the monorepo's
  standard Component Dock footer credit.

Scribble lives in `apps/scribble` and uses the shared `cn` helper from
`packages/ui`. Static export only: no server-only APIs, no dynamic routes.
The menu state (open/closed) lives in `src/app/page.tsx`, a `'use client'`
component (the React twin's `App.tsx` state); the document title and
description come from the `metadata` export of `src/app/layout.tsx` (Next's
replacement for the twin's `document.title` `useEffect`).

## Requirements

### Requirement: Left navigation rail

The system SHALL render a fixed dark left rail with the site logo, a
menu toggle button, social icons, and a scroll-to-top control.

#### Scenario: Rail content

- **GIVEN** the Scribble page is rendered
- **WHEN** the page loads
- **THEN** the rail SHALL show the site logo, a hamburger menu toggle, a
  vertical stack of social icons, and a scroll-to-top icon
- **AND** the rail SHALL be visually distinct (dark background, ~100px wide)

#### Scenario: Accessible controls

- **GIVEN** the rail is displayed
- **WHEN** the user tabs through the page
- **THEN** the menu toggle and social links SHALL be keyboard-focusable
- **AND** icon-only controls SHALL have aria-labels

### Requirement: Slide-in sidebar

The system SHALL render a slide-in sidebar (hidden by default) containing
a search field, the site title and description, navigation links, and a
footer attribution line; the menu toggle SHALL open and close it.

#### Scenario: Sidebar default state

- **GIVEN** the page is rendered
- **WHEN** the sidebar is closed
- **THEN** the sidebar content (search, site info, nav, footer) SHALL be
  hidden off-canvas

#### Scenario: Opening the sidebar

- **GIVEN** the sidebar is closed
- **WHEN** the user activates the menu toggle
- **THEN** the sidebar SHALL slide in showing the search field, site
  title, site description, and nav links Home, About, Scroll, Contact
- **AND** the content area SHALL shift accordingly

#### Scenario: Closing the sidebar

- **GIVEN** the sidebar is open
- **WHEN** the user activates the menu toggle again
- **THEN** the sidebar SHALL slide back out of view

#### Scenario: Sidebar content

- **GIVEN** the sidebar is open
- **WHEN** its sections are displayed
- **THEN** a search input with placeholder "Type here to search..." SHALL
  be present
- **AND** the site title SHALL be "Scribble"
- **AND** the footer attribution line SHALL include a copyright notice

### Requirement: Blog post list

The system SHALL render the blog list with one featured post and at least
five regular posts, each with a title, category, and date; the featured
post SHALL also have an excerpt with a read-more link.

#### Scenario: Featured post

- **GIVEN** the page is rendered
- **WHEN** the blog list is displayed
- **THEN** the first item SHALL be a featured post with a category, a
  date, a large headline, an excerpt, and a read-more link

#### Scenario: Regular posts

- **GIVEN** the page is rendered
- **WHEN** the blog list is displayed
- **THEN** at least five additional posts SHALL follow the featured post
- **AND** each SHALL show a title, a category link, and a date

#### Scenario: Load more

- **GIVEN** the blog list is displayed
- **WHEN** the list ends
- **THEN** a "LOAD MORE ENTRIES" label SHALL be shown below the posts

### Requirement: Featured image panel

The system SHALL render a fixed full-height featured image panel on the
right half of the viewport.

#### Scenario: Image panel

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** a full-height image panel SHALL occupy the right portion of
  the viewport with a cover-fit placeholder image

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Scribble app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the rail/sidebar navigation, the blog
  list, and the featured image panel
- **AND** the document title SHALL be "Scribble — Blog Template"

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
`apps/scribble/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/scribble/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for `openspec/specs/template-scribble`
- [x] `scripts/verify-app.sh scribble` passes (typecheck + lint + 100%
      coverage tests + build)
- [x] Section order matches the reference 1:1: left rail → slide-in
      sidebar (search, site info, nav, footer) → blog list (featured +
      posts + load more) → right featured image panel
- [x] Brand teal `#0697AE` in `@theme`; fonts Montserrat + Libre
      Baskerville loaded via Google Fonts `<link>`
- [x] Placeholder images seeded `picsum.photos/seed/scribble-<n>/...`;
      no source assets copied
- [x] Bookkeeping records: source template (Suppablog), preview URL,
      design tokens, and what differs (new name, placeholder image,
      nav links as anchors)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
