# Template: Caritas (Charity / Non-profit)

## Purpose

Caritas is a single-page charity/non-profit website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib "Amor" free template (source: https://colorlib.com/wp/template/amor/),
built under a DIFFERENT name (**Caritas** — Latin for "charity / compassionate
love", a fitting non-profit word per the monorepo naming mandate — never reuse
the ColorLib source name), with the monorepo stack: Next.js App Router
(static export) + React 19 + Tailwind CSS 4 + TypeScript.

The original (preview `<title>` is literally "Charity"; the source folder is
`183_Charity_html`) is a purple/magenta-gradient charity landing page: a
full-screen photo hero ("Help The Children in Need") with a video-play block,
a 4-box services row (Donation / Adopt A Child / Become A Volunteer /
Donation), an about split with a "since" badge + counters (50k volunteer /
25k mission / 100k collection), a "Our Causes" section with 3 progress-bar
cards, a photo CTA band ("Please raise your hand & Save world"), an
upcoming-events list, a blog row, a "Who Donate us" client-logo strip, and a
lavender-tinted 4-column footer with working hours, causes links, gallery
grid, and a newsletter form. Caritas recreates that structure 1:1 with
matching layout, colors, typography, and content kinds (no ColorLib assets
copied), ported section-for-section from the finished React twin
`/root/free-react-templates/apps/caritas`.

> NAMING NOTE: the ColorLib source name "Amor" is FORBIDDEN as the app name.
> **Caritas** is the new, original name — single lowercase word, no collision
> with `apps/`, `openspec/specs/` or TEMPLATES.md. Source slug + preview URL
> are recorded below.

## Design reference (replication findings)

- **Original:** ColorLib "Amor". Listed in TEMPLATES.md under **Bootstrap
  (216)** (line 335) AND **Charity (37)** (line 1330) — BOTH duplicate rows
  are mapped to `caritas` by the React pipeline and both are claimed/flipped
  together. Free charity / non-profit template (despite the "Amor" name — the
  preview page title is "Charity", HTML folder `183_Charity_html`).
- **Live preview DOM — REACHABLE (verified by the React prep):**
  `https://preview.colorlib.com/theme/amor/` returned HTTP 200 (36KB HTML)
  - `css/style.css` (181KB). Structure, copy, and tokens below are from the
    live DOM + stylesheet. Screenshot (`amor-free-template.jpg`, 1200×946)
    confirms the visual design. The React twin already measured these — this
    spec inherits those findings and governs via the twin.
- **Visual design (screenshot + live DOM):** vibrant purple/magenta gradient
  theme. Hero = full-bleed photo of children at a Holi-style celebration
  (pink powder) under a purple gradient overlay, centered white headline
  "Help The Children in Need", white "Start Donation" button; directly below
  the hero text, a video thumbnail with a red play button. Navbar: "Amor"
  logo + white-ish nav links + "learn more" button. Below the hero everything
  flips to a clean white design with purple-gradient accents, lavender
  (#faf4ff) footer.
- **Section order (1:1 from the React twin's `App.tsx` — the twin governs):**
  1. **Header** — transparent-over-hero navbar: logo text left; nav links
     (Home, About, Causes, Pages ▾ [Event, Elements], Blog ▾ [Blog, Single
     Blog], Contact); white-bordered "Learn More" button far right; ≤992px
     hamburger toggle + collapsible panel.
  2. **Hero** — photo bg (seeded picsum), min-height 950px (700px ≤991px),
     purple gradient overlay at 0.7, centered white 80px H1 "Help the
     Children in Need" + lorem paragraph + white "Start Donation" button;
     below, a video thumbnail with a centered play button that hangs 245px
     under the hero's bottom edge on desktop.
  3. **Services** — left H2 "We are CharityPress Funding Network Worldwide."
     + caption; right 2×2 grid of 4 icon boxes (Donation / Adopt A Child /
     Become A Volunteer / Donation), each lucide icon + H3 + blurb + colored
     text link; top padding 268px clears the hanging video block.
  4. **About** — split: left photo block with a gradient "2000 Since" badge;
     right H2 "About Our Mission" + paragraph + 3 counters rendered at final
     values (**50k** Total Volunteer / **25k** Successful Mission / **100k**
     Total Collection); centered gradient "Learn More" button below.
  5. **Causes** — "Our Causes" + 3 cards (`#fafafa`, asymmetric radius
     50px 0 50px 0): photo, purple icon, 75% progress bar (aria
     progressbar), H3 title, "Read More" button.
  6. **CTA band** — photo bg, height 480px, purple gradient overlay
     (`#9300ff→#d500ff` at 0.7) + centered white H2 "Please Raise Your Hand
     and Save the World" + "Become a Volunteer" button.
  7. **Events** — "Upcoming Event" + 4 rows (`#fafafa`, radius 46px
     top-left/bottom-right): thumb image, H3 title, one-line description.
  8. **Blog** — centered "Blog Post" + 3 cards (radius 50px 0 50px 0):
     photo, H3 title, meta (calendar date + comments), read-more link.
  9. **Clients** — centered "Who Donated to Us" + one-liner + 5 styled text
     wordmarks (the source's owl-carousel → static wrapping row).
  10. **Footer** (bg `#faf4ff`) — 4 columns: (1) brand + tagline +
      **Working Hours** (Monday–Friday 8AM–6PM, Saturday–Sunday 8AM–12PM) +
      social icons (Facebook, Twitter, Globe, Linkedin); (2) **Causes**
      links; (3) **Our Gallery** + 8 seeded images; (4) **Newsletter** +
      email form with inline validation. Copyright bar + Component Dock
      credit band.
- **JS behaviors (React twin):** header dropdowns + mobile panel (state),
  newsletter inline validation (state), counters rendered statically at final
  values (spec allows either), CSS progress bars, decorative play button
  (no video backend), static logo row.

## Design tokens (verified from the reference stylesheet; ported 1:1 from the twin's `src/index.css` into this app's `src/app/globals.css`)

- **Brand color:** solid purple **`#8d00ff`** (button borders/text, icon
  tints). Signature gradient **`#7f00ff → #e100ff → #7f00ff`** (`.btn_3`
  fill, `.btn_2` hover). Overlay gradient **`#9300ff → #d500ff`** (hero +
  CTA band, opacity 0.7). Tokens: `--color-brand`, `--color-brand-deep`,
  `--color-brand-pink`, `--color-brand-violet`, `--color-brand-magenta`.
- **Text:** headings `#060606` (`--color-ink`); body Roboto; section-title
  H2 36px weight 700; hero H1 white 80px weight 700.
- **Fonts:** **Roboto** (300/400/500/700) for body AND headings — Google
  Fonts `<link>` (preconnect ×2 + stylesheet) in the root layout `<head>`
  (the twin's `index.html` link; static export has no runtime title effect
  so title/description move to `metadata`).
- **Buttons (shared string recipes in `src/buttons.ts`):** `BTN_2` light
  (white bg, purple text/border, asymmetric radius top-left + bottom-right
  20px, gradient hover fill); `BTN_3` filled (gradient bg, white text, hover
  flips the corner radii). Plain string consts — NOT `cn()` — so the hover
  corner flip is not tailwind-merged away.
- **Cards:** cause/blog cards `#fafafa` (`--color-mist`), radius
  **50px 0 50px 0**; event rows radius 46px top-left + bottom-right.
- **Section backgrounds:** hero = photo + purple overlay; CTA band = photo +
  purple gradient overlay (0.7); content sections white; footer `#faf4ff`
  (`--color-lavender`).
- **Placeholder images (never copy ColorLib assets):** seeded picsum —
  `caritas-hero/1920/950`, `caritas-video/800/500`, `caritas-about/700/600`,
  `caritas-cta/1920/480`, `caritas-cause-<n>/600/400` (n 1..3),
  `caritas-event-<n>/220/160` (n 1..4), `caritas-blog-<n>/600/400`
  (n 1..3), `caritas-gallery-<n>/200/200` (n 1..8); client logos = styled
  text wordmarks.
- **Icons:** lucide-react (`ChevronDown`, `Menu`, `Play`, `HandCoins`,
  `Baby`, `HeartHandshake`, `Heart`, `Utensils`, `Droplets`, `CalendarDays`,
  `MessageSquare`, `Clock`, `Globe`) + inline SVG paths for the Facebook /
  Twitter / Linkedin brand marks (lucide removed brand icons).

## Requirements

### Requirement: Header with nav and learn-more button

The system SHALL render a navbar: logo text left, nav links, and a
white-bordered "Learn More" button on the right, positioned over the hero
photo.

#### Scenario: Header layout

- **GIVEN** the Caritas page is rendered
- **WHEN** the header is displayed
- **THEN** the header SHALL be a flex row with the logo on the left and the
  nav + "Learn More" button on the right
- **AND** the header SHALL sit absolutely over the hero photo (transparent,
  white links) so the hero photo shows through

#### Scenario: Header content

- **GIVEN** the header is displayed
- **WHEN** the user inspects the nav
- **THEN** the nav SHALL show links: Home (active), About, Causes, Pages
  (with a dropdown: Event, Elements), Blog (with a dropdown: Blog, Single
  Blog), Contact
- **AND** the "Learn More" button SHALL be a 1px white-bordered
  `aria-label`ed link to `#contact`

#### Scenario: Desktop dropdowns

- **GIVEN** the desktop nav is displayed
- **WHEN** the user clicks the "Pages" or "Blog" toggle button
- **THEN** the toggle's `aria-expanded` SHALL flip to `true` and a submenu
  SHALL open with the child links
- **AND** clicking the toggle again SHALL close the submenu

#### Scenario: Mobile nav

- **GIVEN** the Caritas page is rendered on a viewport ≤992px
- **WHEN** the hamburger toggle is clicked
- **THEN** the toggle's `aria-expanded` SHALL become `true` and a mobile
  panel SHALL open with the nav links (dropdown children expanded inline)
- **AND** clicking any link in the panel SHALL close it

### Requirement: Photo hero with Start Donation CTA and video block

The system SHALL render a full-screen hero: photo backdrop with a purple
overlay, centered headline + paragraph + white CTA button, and a video-play
block below the hero text.

#### Scenario: Hero content

- **GIVEN** the hero section is displayed
- **WHEN** the page loads
- **THEN** the hero SHALL show a cover photo backdrop (seeded picsum
  `caritas-hero`) via inline style with a purple gradient overlay at 0.7
  opacity
- **AND** centered content SHALL include the H1 "Help the Children in Need",
  a short paragraph, and a white "Start Donation" link (`BTN_2` recipe:
  `bg-white`, `border-brand`) to `#causes`
- **AND** a video block SHALL sit below the hero text with the
  `caritas-video` thumbnail and a centered "Play video" button (decorative
  overlay — no video backend required), hanging 245px below the hero's
  bottom edge on desktop

### Requirement: Services row (4 boxes)

The system SHALL render a services section: a heading on the left and 4
icon boxes (Donation / Adopt A Child / Become A Volunteer / Donation) on the
right in a 2×2 grid.

#### Scenario: Service boxes

- **GIVEN** the services section is displayed
- **WHEN** the user scrolls to it
- **THEN** the section SHALL show the H2 "We are CharityPress Funding
  Network Worldwide." beside a grid of 4 boxes
- **AND** each box SHALL have a lucide icon, an H3 title, a short blurb,
  and a colored text link (Donate Now / Contact Us / Read More / Donate Now)
- **AND** the grid SHALL be 2 columns from `sm` up and collapse to one
  column below

### Requirement: About split with counters

The system SHALL render an about section: image block with a "since" badge
on one side, text + 3 counters on the other, and a centered button below.

#### Scenario: About content

- **GIVEN** the about section is displayed
- **WHEN** the user scrolls to it
- **THEN** the section SHALL show the `caritas-about` photo with a gradient
  "2000 Since" badge beside an H2 "About Our Mission", a paragraph, and 3
  counters: **50k** Total Volunteer, **25k** Successful Mission, **100k**
  Total Collection (final values rendered statically, per the twin)
- **AND** a centered "Learn More" link (`BTN_3` gradient recipe) to `#causes`
  SHALL sit below the split

### Requirement: Our Causes section with progress bars

The system SHALL render a "Our Causes" section with 3 cards, each showing a
photo, an icon, a 75% progress bar, a title, and a read-more button.

#### Scenario: Cause cards

- **GIVEN** the causes section is displayed
- **WHEN** the user scrolls to it
- **THEN** the section SHALL show the title "Our Causes" and 3 cards
- **AND** each card SHALL contain: the `caritas-cause-<n>` photo, a purple
  lucide icon, a progress bar (`role="progressbar"`, `aria-valuenow="75"`)
  labeled 75%, an H3 title, and a "Read More" link (`BTN_2` recipe)
- **AND** cards SHALL use the `#fafafa` background with the asymmetric
  radius (50px 0 50px 0) and stack on mobile

### Requirement: CTA band with photo background

The system SHALL render a full-width CTA band on a photo backdrop with a
purple overlay, a white heading, and a volunteer button.

#### Scenario: CTA band content

- **GIVEN** the CTA band is displayed
- **WHEN** the user scrolls to it
- **THEN** the 480px band SHALL show the `caritas-cta` cover photo with the
  purple gradient overlay (`#9300ff→#d500ff`, 0.7 opacity)
- **AND** centered white H2 "Please Raise Your Hand and Save the World" and
  a "Become a Volunteer" link (`BTN_2` recipe, white bg) to `#contact` SHALL
  be present

### Requirement: Upcoming Events list

The system SHALL render an "Upcoming Event" section with 4 event rows: thumb,
title, and description.

#### Scenario: Event rows

- **GIVEN** the events section is displayed
- **WHEN** the user scrolls to it
- **THEN** the section SHALL show the title "Upcoming Event" and 4 rows
- **AND** each row SHALL contain the `caritas-event-<n>` thumbnail, an H3
  title, and a one-line description
- **AND** rows SHALL use the `#fafafa` background with 46px asymmetric
  corner radius and stack below `sm`

### Requirement: Blog section

The system SHALL render a "Blog Post" section with 3 blog cards: photo,
title, meta, and read-more link.

#### Scenario: Blog cards

- **GIVEN** the blog section is displayed
- **WHEN** the user scrolls to it
- **THEN** the section SHALL show the centered title "Blog Post" and 3 cards
- **AND** each card SHALL contain the `caritas-blog-<n>` photo, an H3 title,
  a meta line (calendar date + comments), and a "Read More" link
- **AND** cards SHALL use the asymmetric radius (50px 0 50px 0) and stack
  on mobile

### Requirement: Client logos strip

The system SHALL render a "Who Donated to Us" section with a heading, a
one-liner, and a row of 5 client logos.

#### Scenario: Client logos

- **GIVEN** the clients section is displayed
- **WHEN** the user scrolls to it
- **THEN** the section SHALL show the centered title "Who Donated to Us", a
  short paragraph, and 5 styled text wordmarks in a wrapping row

### Requirement: Footer

The system SHALL render a footer (lavender `#faf4ff` bg) with 4 columns:
brand + working hours + socials; Causes links; gallery grid; newsletter form
— plus a copyright bar and the Component Dock credit band.

#### Scenario: Footer content

- **GIVEN** the Caritas page is rendered
- **WHEN** the user scrolls to the bottom
- **THEN** a footer SHALL be present with 4 columns:
  - brand: "Caritas" link, tagline, **Working Hours** (Monday–Friday
    8AM–6PM, Saturday–Sunday 8AM–12PM), social icons (Facebook, Twitter,
    Globe, Linkedin)
  - **Causes** links: Boat Shippment, Services, Transport Planning,
    Transportation, Truck Delivery Checking
  - **Our Gallery**: 8 seeded images in a 4-column grid
  - **Newsletter**: blurb + email input + Subscribe button
- **AND** a copyright bar with the current year SHALL sit at the bottom

#### Scenario: Newsletter validation

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an empty or invalid email
- **THEN** an inline `role="alert"` error SHALL mark the field invalid
  (`aria-invalid`) — presentational, no backend call
- **AND** submitting a valid email SHALL swap the form for a
  `role="status"` thank-you message

### Requirement: Responsive behavior

The system SHALL adapt hero text size, section paddings, and grids for mobile
viewports.

#### Scenario: Mobile layout (≤992px)

- **GIVEN** the Caritas page is rendered on a narrow viewport
- **WHEN** the page is displayed
- **THEN** the hero H1 SHALL scale down (≤576px: `text-4xl`) and remain
  readable over the backdrop
- **AND** section paddings SHALL reduce (~70px per the reference's mobile
  values), grids SHALL collapse to one column, and the header SHALL switch
  to the hamburger panel

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (AGENTS.md rule 5). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/caritas/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/caritas/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

1. `index.html` `<title>`/"description" → `metadata` export in
   `src/app/layout.tsx` (static export has no runtime `document.title`
   effect); `App.test.tsx`'s title assertion → `layout.test.tsx`.
2. `index.html` Roboto `<link>` (preconnect ×2 + stylesheet) → the root
   layout `<head>` (same URL, `display=swap`).
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
   the class-based `@custom-variant dark` + the `@theme` tokens ported 1:1);
   `main.tsx`/`#root` → the App Router `layout.tsx`/`page.tsx` tree.
4. `App.tsx` (minus its `document.title` effect) → `src/app/page.tsx`, a
   **server component**; section order unchanged (8 `<main>` sections).
5. **`'use client'` on exactly 2 files** — `Header.tsx` (dropdown +
   mobile-panel state) and `Footer.tsx` (newsletter state). The other 8
   components (Hero, Services, About, Causes, CtaBand, Events, BlogSection,
   Clients, SectionTitle), `page` and `layout` stay server components (they
   use no hooks or browser APIs; `SectionTitle` still imports `cn` from the
   ui package, which is a plain function).
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` in `Header.tsx`
   and `SectionTitle.tsx` (only `cn` is used; no Button/ButtonLink in this
   app).
7. `buttons.ts`, `data.ts`, `data.test.ts`, `buttons.test.ts` and all 10
   component tests port byte-identical (import-path swap only);
   `App.test.tsx`'s section-order assertions → `page.test.tsx`.
8. Vitest config gains the app-level `oxc: { jsx: { runtime: 'automatic' } }`
   override (the tsconfig's `"jsx": "preserve"` is required by Next.js).
9. Plain `<img>` tags kept (static export, `images.unoptimized`) — no
   next/image migration.
10. No react-router anywhere (single one-pager, hash links only); no
    `import.meta.env`, no Vite plugin.
11. No deploy config: demo URL for this app is undecided (open decision in
    PIPELINE.md); TEMPLATES.md keeps the existing `react demo` link only.

## Verification checklist

- [ ] `npx openspec validate --specs` passes for `template-caritas`
- [ ] `bash scripts/verify-app.sh caritas` passes (typecheck + lint + vitest
      100% coverage + static-export build)
- [ ] Sections in order (1:1 with the twin): header (logo + nav + Learn
      More) → hero (photo + purple overlay, H1 + Start Donation + video play
      block) → services (H2 + 4 icon boxes) → about (since badge + counters
      + Learn More) → causes (3 progress-bar cards) → CTA band (photo +
      overlay + Become a Volunteer) → events (4 rows) → blog (3 cards) →
      clients (logo strip) → footer (4 cols + copyright + Component Dock)
- [ ] Brand tokens in `@theme`, used via Tailwind classes: `#8d00ff` solid
      purple, gradient `#7f00ff→#e100ff→#7f00ff` (and `#9300ff→#d500ff`
      overlay), `#fafafa` cards, `#faf4ff` footer, `#060606` headings;
      asymmetric radii 20px/50px/46px per section
- [ ] Font: Roboto (body + headings) via Google Fonts `<link>` in the root
      layout; title "Caritas — Charity Template" via `metadata`
- [ ] Photos = seeded picsum (`caritas-hero`, `caritas-video`,
      `caritas-about`, `caritas-cta`, `caritas-cause-<n>`,
      `caritas-event-<n>`, `caritas-blog-<n>`, `caritas-gallery-<n>`);
      icons from lucide-react + inline SVG brand marks — no copied assets
- [ ] Newsletter form presentational with inline validation; no backend calls
- [ ] Mobile nav accessible (`aria-expanded` on both toggles); counters
      render final values; progress bars carry `role="progressbar"`
- [ ] `'use client'` on exactly 2 non-test files (`Header.tsx`,
      `Footer.tsx`); everything else renders server-side
- [ ] TEMPLATES.md BOTH `Amor` rows (Bootstrap line 335 + Charity line
      1330) `[~]` → `[x]` at bookkeeping (no demo URL added — deploy target
      undecided); README status counts regenerated
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
