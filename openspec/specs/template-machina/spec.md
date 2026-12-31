# Template: Machina (Industrial / Manufacturing)

## Purpose

Machina is a single-page industrial & manufacturing company website template in
the free-nextjs-templates monorepo. It is a Next.js recreation of the React
pipeline's `apps/machina` app, which itself is an original recreation of the
ColorLib free "Braxit" design (see TEMPLATES.md — listed under Bootstrap line
356, Construction line 1415, and Industrial line 2025), built under the
monorepo stack: Next.js App Router (static export) + React 19 + Tailwind CSS 4

- TypeScript.

The original is a corporate industrial landing page: a dark-navy top utility
bar (phone + email left, red "Free Quote" button right), a white sticky nav
(logo, uppercase links, search icon), a 765px photo hero with a red square
"Learn More" button and circular video-play button, an about section with
animated counters ("Delivery Packages", "Countries Covered") and an orange "20
Years of experience" overlay badge, a 3-tile projects gallery with hover
overlays, a 4-card categories grid (Quality / Reliability / Experience /
Manufacturing), a 3-card services row, a "Up to 40% Off" CTA banner, a
testimonial slider with avatar thumbnails, a "Need to make an enquiry?" card +
"Drop your message" contact form, a "News & Media center" blog strip, a Google
map, a logo + double-CTA bar, and a 4-column footer with a newsletter form.
Machina recreates that structure section-for-section with matching layout,
colors, typography, and content types (no ColorLib assets copied).

## Design reference (replication findings)

Inherited from the React prep (`free-react-templates` spec
`template-machina`) — the React twin is the PRIMARY reference for this port:

- **Original:** ColorLib "Braxit" — free industrial / manufacturing website
  template (source: https://colorlib.com/wp/template/braxit/). The HTML title
  is literally "Industrial | Teamplate" (sic) — the internal project name is
  "280.Industrial_HTML". New name: **machina** (machinery / Latin "machine";
  single word, no collision with `ls apps/` or existing spec folders).
- **Live preview re-measured for this port:** `https://preview.colorlib.com/
theme/braxit/` — **HTTP 200, 45,087 B** (the React prep measured ~73KB)
  - stylesheet `assets/css/style.css` **HTTP 200, 120,749 B, sha256
    bf59033c65aa…** (the React prep measured ~198KB — the preview was slimmed
    since; token extraction below comes from the React prep's sweep, which
    matched the CSS still served today for the brand red/navy rows) plus
    bootstrap.min.css, owl.carousel.min.css, slicknav.css, flaticon.css,
    progressbar_barfiller.css, gijgo.css, animate.min.css,
    animated-headline.css, magnific-popup.css, fontawesome-all.min.css,
    themify-icons.css, slick.css, nice-select.css. The TEMPLATES.md screenshot
    (`braxit-free-template.jpg`, 1200×946) confirms the visual design:
    dark-navy top bar with white contact info + red "Free Quote" button, white
    nav with red geometric logo mark, hero photo of an industrial
    structure/crane at dusk with white headline + red square CTA + circular
    play button, light about section with big red numbers, yellow
    crane-on-dock photo with an orange "20 Years of experience" square
    overlay, gray section with 4 icon category cards, image-background
    services row, red square buttons throughout, testimonials, form, blog
    cards, map, footer.
- **Section order (1:1):** top utility bar → sticky white nav (Pages
  dropdown + search overlay + mobile menu) → 765px photo hero (2 slides,
  red accent word, red square "Learn More", circular play button → video
  modal) → about (eyebrow + heading + paragraph + two count-up counters +
  photo with orange "20 Years of experience" badge) → full-bleed 3-tile
  project gallery (Building Yead / Meghna Bridge / Kalis Vadru) → `#f7f7fd`
  categories section (eyebrow + heading + 4 icon cards Quality /
  Reliability / Experience / Manufacturing) → services row (3 cards on a
  fixed-attachment image background, "View More" links) → `#F5F9FB` CTA
  banner ("Up to 40% Off") → testimonials (heading + 2 quote slides with
  5-star rating and attribution + 4 avatar thumbnails) → enquiry card +
  "Drop your message" zod-validated form (Your Name / Email / Phone no. /
  Topic select / Message + red "Send Message") → "News & Media center" 2
  blog cards → full-width OpenStreetMap embed → logo + double-CTA bar
  (solid red "Learn More" + outline "Learn More") → 4-column `#F5F9FB`
  footer (Company links, Production links, Contact Us, Newsletter form) +
  copyright bar with the Component Dock credit and 4 social icons.
- **Design tokens extracted from `assets/css/style.css`:**
  - Fonts (Google Fonts): **'Muli', sans-serif** (weights 300–900; used for
    headings AND body). Loaded via `<link>` in the root layout's `<head>`.
  - Brand red: **#FF3514** — primary accent: button gradient
    (`linear-gradient(to left, #FF3514, #d62d12, #FF3514)`), eyebrow labels,
    nav hover, "Free Quote" button, hero accent word, counter numbers, logo
    mark. Hover/gradient partner **#d62d12**.
  - Dark navy: **#140C40** — header-top bar bg (white text), headings
    (h1–h5 default), footer headings.
  - Body grey: **#7a8290 / #999999 / #888888 / #777** — paragraphs, muted
    text. Nav link color **#0d2d3e** (weight 600, 16px).
  - Light section backgrounds: **#f9f9ff / #f7f7fd / #F5F9FB** (gray-bg
    categories area, wantToWork CTA banner, footer bg); about section
    **#FFF7F5**; **#f1f1f1** borders; experience-badge orange **#FF8A00**.
  - Hero: 765px tall, white text, photo background (recreated with a
    picsum-seeded placeholder). Services `.section-bg`: image cover +
    `background-attachment: fixed`.
  - Buttons: **border-radius 0** (square), `text-transform: capitalize`,
    16px, padding 10px 65px 10px 31px (hero-btn 17px/18px variants), red
    gradient bg, arrow icon. Outline variant: white/translucent bg, red
    text.
  - Eyebrow labels: 18px, weight 700, #FF3514.
  - Map: Google Maps iframe (recreated with an OpenStreetMap embed iframe —
    no copied assets).
- **Recreation decisions (carried 1:1 from the React twin):** header =
  dark-navy top bar (phone + email left, red "Free Quote" right) + white
  sticky nav with "Machina" text logo + red mark, links Home / About /
  Services / Project / Blog / Pages (dropdown: Blog Details, Element,
  Project Details, Services Details) / Contact, search icon opening a
  full-screen search overlay (Escape closes), mobile hamburger; hero = 2
  slides with prev/next arrows + dots, full-bleed industrial photo
  (picsum), white headline with red accent word, paragraph, red square
  "Learn More" button and circular play button opening a placeholder video
  modal; about = eyebrow + heading + paragraph + two count-up stats
  (Delivery Packages "454 m", Countries Covered "127") + photo with orange
  "20 Years of experience" overlay badge; gallery = 3 project tiles with
  hover overlay titles; categories = 4 icon cards (lucide BadgeCheck /
  ShieldCheck / Award / Factory); services = 3 cards (Mechanical
  Engineering + variants) with "View More"; CTA banner = "Up to 40% Off";
  testimonials = quote slider (2 slides, star ratings, attribution) + 4
  avatar thumbnails; enquiry card + zod-validated contact form; blog = 2
  cards; map = OpenStreetMap iframe; CTA bar = logo + double buttons;
  footer = 4 columns + newsletter form + copyright credit bar + 4
  BrandIcon socials; images picsum-seeded (`picsum.photos/seed/machina-N/
w/h` and pinned `picsum.photos/id/…`); Google Fonts Muli via `<link>`;
  icons via lucide-react.

Machina lives in `apps/machina` and uses shared components from `packages/ui`
(Button, ButtonLink, Card, cn).

## Requirements

### Requirement: Top utility bar

The system SHALL render a dark-navy top bar above the main navigation with
contact info and a quote button.

#### Scenario: Top bar content

- **GIVEN** the Machina page is rendered
- **WHEN** the header top bar is displayed
- **THEN** it SHALL show a dark-navy (#140C40) bar with a phone number and an
  email address on the left
- **AND** it SHALL show a red "Free Quote" button on the right

### Requirement: Main navigation

The system SHALL render a sticky white navigation bar with logo, links, a
dropdown, and a search control.

#### Scenario: Nav content

- **GIVEN** the page is rendered
- **WHEN** the navigation bar is displayed
- **THEN** it SHALL show the site name "Machina" as a bold logo with a red
  mark on the left
- **AND** it SHALL show the links Home, About, Services, Project, Blog,
  Pages, and Contact
- **AND** it SHALL show a search icon on the right that opens a search
  overlay with an input (placeholder "Searching key.....")
- **AND** the bar SHALL stay visible when the page scrolls (sticky)

#### Scenario: Pages dropdown

- **GIVEN** the navigation is displayed
- **WHEN** the user activates the Pages link
- **THEN** a dropdown SHALL open with the links Blog Details, Element,
  Project Details, and Services Details

#### Scenario: Mobile menu

- **GIVEN** the navigation is displayed on a narrow viewport
- **WHEN** the user activates the hamburger control
- **THEN** a menu SHALL open showing the nav links
- **AND** activating the hamburger again SHALL close the menu

### Requirement: Hero slider

The system SHALL render a full-bleed photo hero with headline, CTA button,
and a video-play button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show a full-width industrial background photo with a
  bold white headline (e.g. "Market leading Manufacturer") with the accent
  word highlighted in red
- **AND** it SHALL show a supporting paragraph
- **AND** it SHALL show a red square "Learn More" button with an arrow icon
- **AND** it SHALL show a circular play button that opens a video modal

### Requirement: About section

The system SHALL render a two-column about section with animated counters
and an experience badge.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show a red "About Us" eyebrow label and a bold heading
  (e.g. "We have all your needs, from micro macro")
- **AND** it SHALL show a supporting paragraph
- **AND** it SHALL show the counters "Delivery Packages" (454 m) and
  "Countries Covered" (127)
- **AND** it SHALL show a right-side image with an orange overlay badge
  "20 Years of experience"

### Requirement: Projects gallery

The system SHALL render a full-width three-tile project gallery with hover
overlays.

#### Scenario: Gallery tiles

- **GIVEN** the gallery section is displayed
- **WHEN** the tiles render
- **THEN** it SHALL show three image tiles titled Building Yead, Meghna
  Bridge, and Kalis Vadru
- **AND** each tile SHALL reveal a title overlay when hovered or focused

### Requirement: Categories grid

The system SHALL render a light-gray section with a heading and four category
cards.

#### Scenario: Category cards

- **GIVEN** the categories section is displayed
- **WHEN** the card grid renders
- **THEN** it SHALL show a section eyebrow and the heading "To increase
  productivity and cost effectiveness on the market."
- **AND** it SHALL show four cards — Quality, Reliability, Experience, and
  Manufacturing — each with an icon and a short description

### Requirement: Services row

The system SHALL render three service cards on an image background.

#### Scenario: Service cards

- **GIVEN** the services section is displayed
- **WHEN** the cards render
- **THEN** it SHALL show three cards, each with an icon, a heading (e.g.
  "Mechanical Engineering"), a short description, and a "View More" link
- **AND** the section SHALL use a full-bleed fixed background image

### Requirement: CTA banner

The system SHALL render a "Up to 40% Off" call-to-action banner.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA banner is displayed
- **THEN** it SHALL show the heading "Up to 40% Off" on a light-gray
  background with a supporting paragraph

### Requirement: Testimonials

The system SHALL render a testimonial slider with star ratings and an avatar
strip.

#### Scenario: Testimonial slides

- **GIVEN** the testimonials section is displayed
- **WHEN** the slider renders
- **THEN** it SHALL show the heading "Some amazing words from our clients"
- **AND** it SHALL show a quote, a five-star rating, and an attribution
  (e.g. "- Micky Mouse, Business Man")
- **AND** it SHALL show a strip of four avatar thumbnails for the slides

### Requirement: Enquiry card and contact form

The system SHALL render an enquiry card and a validated contact form.

#### Scenario: Form fields and validation

- **GIVEN** the contact section is displayed
- **WHEN** the form renders
- **THEN** it SHALL show the heading "Drop your message" with fields for
  Your Name, Email, Phone no., a Topic select (Topic one / Topic Two /
  Topic Three), and a Message textarea
- **AND** it SHALL show a red "Send Message" submit button
- **AND** submitting an invalid form SHALL show per-field errors and block
  submission

#### Scenario: Enquiry card

- **GIVEN** the contact section is displayed
- **WHEN** the side card renders
- **THEN** it SHALL show the heading "Need to make an enquiry?" with a
  supporting paragraph

### Requirement: Blog section

The system SHALL render a "News & Media center" strip with two blog cards.

#### Scenario: Blog cards

- **GIVEN** the blog section is displayed
- **WHEN** the cards render
- **THEN** it SHALL show the heading "News & Media center" with an intro
  paragraph
- **AND** each card SHALL show an image, a date (e.g. "22 Apr 2020"), a
  title, an excerpt, and a read-more link

### Requirement: Map section

The system SHALL render a full-width map between the blog and the CTA bar.

#### Scenario: Map render

- **GIVEN** the page is rendered
- **WHEN** the map section is displayed
- **THEN** it SHALL show a full-width map embed (OSM iframe or static
  placeholder)

### Requirement: Logo CTA bar

The system SHALL render a second CTA bar with a logo and double buttons.

#### Scenario: CTA bar content

- **GIVEN** the page is rendered
- **WHEN** the second CTA bar is displayed
- **THEN** it SHALL show a logo mark and two buttons — a solid red "Learn
  More" and an outline "Learn More" (red text)

### Requirement: Footer

The system SHALL render a four-column footer with a newsletter form and a
bottom bar.

#### Scenario: Footer columns

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a Company column with links (Why choose us,
  Review, Customers, Blog, Carrier)
- **AND** it SHALL show a Production column with links (Technology,
  Products, Quality, Sales geography)
- **AND** it SHALL show a Contact Us column with an address, phone, and
  email
- **AND** it SHALL show a Newsletter column with an email input and a
  subscribe button
- **AND** the bottom bar SHALL carry the repo-standard footer credit and
  social icons

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and page metadata carrying the document title.

#### Scenario: Full page render

- **GIVEN** the Machina app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose top bar, header, hero, about, gallery,
  categories, services, CTA banner, testimonials, enquiry + contact form,
  blog, map, logo CTA bar, and footer in the original's order
- **AND** the `metadata` export of the root layout SHALL carry the title
  "Machina — Industrial & Manufacturing" (static export has no runtime
  `document.title`)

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
`apps/machina/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/machina/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

1. `index.html` `<title>`/`<meta name="description">` → the `metadata` export
   of `src/app/layout.tsx` (title "Machina — Industrial & Manufacturing";
   description ported with "built with React" → "built with Next.js").
2. `index.html` Muli `300;400;500;600;700;800;900` `css2?family=` `<link>`
   - both preconnects → the root layout `<head>` (verbatim).
3. Vite `src/index.css` → `src/app/globals.css`: `@import 'tailwindcss'` +
   the conventions-required `@source` lines (`../..` and
   `../../../../packages/ui/src`); the twin's class-based
   `@custom-variant dark` KEPT 1:1 (light-only template, kept for
   shared-ui parity); `@theme` tokens ported 1:1; the font comment reworded
   for the root layout ("loaded via <link> in index.html" → "root layout's
   <head>").
4. `main.tsx` / `App.tsx` → `src/app/page.tsx` (server component; the
   twin's `useEffect(document.title)` is dropped — the title lives in
   `metadata` — everything else, including the `min-h-screen bg-white
font-sans text-body` wrapper and the exact section order, is kept 1:1).
5. **`'use client'` on exactly 8 files** — every file that itself uses a
   hook or an event handler: `Header` (menu/dropdown/search state),
   `SearchOverlay` (Escape effect + form), `Hero` (slide + video state),
   `VideoModal` (Escape effect), `About` (count-up via `useCountUp`),
   `Testimonials` (slider state), `Contact` (zod form state), `Footer`
   (newsletter submit). `lib/countUp.ts` carries NO directive (hook module
   reachable only through client components, same as other apps' `src/lib`
   hooks); TopBar, Gallery, Categories, Services, CtaBanner, Blog,
   MapSection, LogoCta, BrandIcon, `page` and `layout` stay server
   components.
6. ui-import swap: `@free-react-templates/ui` → `@free-nextjs-templates/ui`
   (`cn` in Header / Testimonials / BrandIcon, `ButtonLink` in Hero /
   LogoCta).
7. `App.test.tsx` → `page.test.tsx` (the `document.title` test moves out;
   the section-order test keeps its `vi.useFakeTimers()` guard for the
   count-up intervals) + `layout.test.tsx` (title / description / Muli
   stylesheet / `lang`).
8. App-level `vitest.config.ts` carries the `oxc: { jsx: { runtime:
'automatic' } }` override (the tsconfig's `jsx: "preserve"` would emit
   raw JSX in the test pipeline) — same as every other app here.
9. Plain `<img>` tags (no `next/image`), hash anchors via plain `<a>` (no
   `next/link` needed for same-page anchors), `next.config.mjs` with
   `output: 'export'` + `images.unoptimized`.
10. No react-router, no `import.meta.env`, no Vite plugin, no
    `document.title` effect, no deploy config (Next demo deploy target is
    an open decision — see PIPELINE.md).
11. The iframe map, zod validation, and count-up behaviour are unchanged.

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `bash scripts/verify-app.sh machina` passes: typecheck → lint →
      vitest (100% coverage) → build.
- [x] Section order matches the original 1:1 (top bar → nav → hero → about
      → gallery → categories → services → CTA banner → testimonials →
      enquiry + form → blog → map → logo CTA → footer).
- [x] Design tokens applied: brand red #FF3514 (gradient to #d62d12 on
      buttons, eyebrow labels, accent word, logo mark, "Free Quote"
      button), dark navy #140C40 (top bar, headings), body grey #7a8290 /
      #999999, light bgs #fff7f5 / #f7f7fd / #f5f9fb, ember orange #ff8a00
      badge, Muli font (300–900), square (radius 0) capitalized buttons
      with arrow icons, 765px photo hero, fixed-attachment services
      background.
- [x] Header has the navy top bar (phone + email + "Free Quote" button),
      sticky white nav with Pages dropdown, search overlay, and mobile
      hamburger.
- [x] Contact form has all five fields, Topic select, validation with
      per-field errors, and a red "Send Message" submit button.
- [x] Hero has the red square "Learn More" button and a circular play
      button opening a video modal.
- [x] All images are picsum-seeded placeholders (no ColorLib assets).
- [x] `metadata` title and description ported from the twin's index.html
      (React → Next.js in the description) and asserted in
      `layout.test.tsx`.
- [x] `'use client'` on exactly the 8 hook/handler files listed above;
      `lib/countUp.ts` and all other components stay directive-free.
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in this
      spec, TEMPLATES.md and the PR.
