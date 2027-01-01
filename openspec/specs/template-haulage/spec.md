# Template: Haulage (Logistics / Cargo)

## Purpose

Haulage is a single-page logistics / cargo-shipping template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the React
pipeline's `apps/haulage` app, which itself is an original recreation of the
ColorLib free "Cargo" design (see TEMPLATES.md — listed under Bootstrap line
361, Business line 986, One Page line 2381, and Transportation line 3040),
built under the monorepo stack: Next.js App Router (static export) + React 19

- Tailwind CSS 4 + TypeScript.

The original is a modern logistics landing page: a light top bar (contact
info + social icons), a sticky white navbar (bold uppercase logo + menu), a
full-viewport hero with a shipping-port photo under a blue→cyan gradient
overlay plus a "track your cargo" form, a photo service carousel that
overlaps the hero bottom, an icon-card "What We Offer" grid, an About section
with a video-image block and animated counters, a team grid, a three-tier
pricing row, a two-column FAQ grid, a "Why Us" checklist block, a
testimonials row, a blog/articles row, a contact section (contact info +
form), and a dark `#333` footer with four columns. The brand accent is
**orange `#ff8b00`** on white / light-grey (`#f6f5f5`) neutrals, with a
two-font system: **Oswald** (uppercase headings) and **Rubik** (body).
Haulage recreates that structure section-for-section with matching layout,
colors, typography, and content types (no ColorLib assets copied).

## Design reference (replication findings)

Inherited from the React prep (`free-react-templates` spec `template-haulage`)
— the React twin is the PRIMARY reference for this port:

- **Original:** ColorLib "Cargo" — `https://colorlib.com/wp/template/cargo/`
  (Bootstrap category item, logistics/cargo-shipping style). TEMPLATES.md has
  **FOUR copies** of this item (Bootstrap line 361, Business line 986,
  One Page line 2381, Transportation line 3040); ALL FOUR flip `[x]` at
  bookkeeping.
- **Live preview (React prep):** `https://preview.colorlib.com/theme/cargo/`
  — HTTP 200 (47.7 KB) with `css/style.css` (28.8 KB) + `css/bootstrap.min.css`
  (btn-primary override); structure + tokens taken from that live DOM.
- **Screenshot:** `cargo-free-template.jpg` (1200×946): top bar (email
  `info@yourdomain.com`, phone `1+ (234) 5678 9101`, Twitter/Facebook icons);
  navbar with bold ORANGE uppercase logo left and menu right; hero =
  shipping-port photo overlaid with a bright blue→cyan gradient, white
  uppercase headline "CHOOSE YOUR QUALITY DELIVERY OF YOUR CARGO", white
  tracking input + orange "Track Now"; below, three image cards (Sea Freight,
  Air Freight, Package Forwarding).
- **Section structure (1:1):** top bar → sticky navbar (Home, Services, About
  Us, Team, Pricing, FAQ, Why Us, Testimonials, Blog, Contact; active/hover
  orange; mobile off-canvas menu) → 100vh hero (bg photo + `linear-gradient(
45deg, #377aff 0%, #00d9ff 100%)` overlay ~95%, white Oswald uppercase h1
  "Choose Your Quality Delivery of Your Cargo", white subtext, 55px white
  tracking input + 55px orange "Track Now" button, radius 4px) → service
  image cards (`margin-top: -70px` overlap: Sea Freight / Air Freight /
  Package Forwarding — photo, orange Oswald title, `#999` text, hover lift
  5px + soft shadow) → "What We Offer" (`#f6f5f5`, section h2 Oswald
  uppercase 3rem `#ff8b00` + blurb, 6 icon cards: Sea Freight, Air Freight,
  Package Forwarding, Trucking, Warehouse, Delivery — orange 3rem icons,
  white cards that get an orange border on hover) → "About Us" (white, h2 +
  lorem) → video + counters (`#f6f5f5`, full-width image with an 80px
  white-circle play button → lightweight modal, then 4 counters: **50+**
  Years of Experience, **300+** Companies, **108+** Covered Countries,
  **1500+** Couriers — 4rem orange numbers, count-up on scroll into view) →
  "Our Staff" (6 rounded centered cards: photo, Oswald name Max Carlson /
  Charlotte Pilat / Nicole Lewis / Jean Smith / Bob Carry / Anne Fisher,
  role line uppercase 12px letter-spacing .1em `#b8b8b8`, bio, 4 circular
  social icons) → "Pricing" (`#f6f5f5`, 3 white cards: Basic $47 /
  Premium $200 / Professional $750 — 3rem orange price with a `#cccccc`
  "/year" label, 4 orange-checkmark features, orange "Buy Now" button) →
  "Frequently Ask Questions" (centered h2 + 2-column Q&A grid, 8 items —
  the source repeats four questions; question icon + Oswald black question +
  answer, NOT an accordion) → "Why Us" (border-top section: orange
  checklist — Cargo express, Secure Services, Secure Warehouseing, Cost
  savings, Proven by great companies — beside a cover-bg image block) →
  "Happy Clients" (`#f6f5f5`, 4 centered figures: italic Georgia quote +
  Oswald uppercase name Ricky Fisher / Ken Davis / Mellisa Griffin / Robert
  Steward) → "Articles" (2 entries: 150px 4px-radius thumbnail, meta
  "Apr 19, 2019", title link black → orange hover, excerpt, "Read More") →
  "Contact Us" (`#f6f5f5`, LEFT "Get In Touch" form — First name / Last name
  / Email address / rows=10 "Write your message." textarea / orange "Send
  Message" button, per-field validation —, RIGHT white "Contact Info" card:
  Address 34 Street Name, City Name Here, United States · Phone +1 242 4942
  290 · Email info@yourdomain.com, plain text) → dark `#333333` footer (4
  columns: About Us blurb / Features link list / Subscribe to Newsletter with
  validated email form / Follow Us social icons; bottom bar with copyright +
  the repo-standard Component Dock credit).
- **Design tokens (extracted from `css/style.css` + bootstrap override):**
  - Brand accent **#ff8b00** (logo, nav hover/active, section h2s,
    btn-primary bg, pricing price, counters, checkmarks, blog title hover,
    focus borders); hover/outline variant handled by transparent bg + orange
    border/text.
  - Hero overlay gradient **#377aff → #00d9ff**, 45°, opacity .95.
  - Fonts: headings **"Oswald", sans-serif** uppercase (Google Fonts
    `wght@400;500;600;700`); body **"Rubik"** 1rem/1.7 color **#939393**
    (`wght@400;500;700`).
  - Kicker/role `#b8b8b8` (12px uppercase, letter-spacing .1em); card copy
    `#999999`; pricing suffix `#cccccc`; body ink `#212529`.
  - Section backgrounds: white and light-grey **#f6f5f5** (`bg-light`).
  - Section h2: Oswald uppercase **3rem** (2rem ≤ 991px) `#ff8b00` + blurb.
  - Buttons/controls: 55px height, radius 4px, orange focus border; top bar
    `border-bottom: 1px solid #e9ecef`; footer `#333333`, bottom border
    `rgba(255,255,255,0.1)`.
  - Counters: **4rem** `#ff8b00`, caption below.
  - Imagery: all photos are placeholders in the recreation —
    `https://picsum.photos/seed/haulage-<n>/<w>/<h>`; icons from
    `lucide-react` (ship, plane, package, truck, warehouse, package-check,
    check, play, mail, phone, message-question, arrow-right, send, menu, x);
    brand social icons via inline SVG; no ColorLib assets.
- **Recreation decisions (carried 1:1 from the React twin):** sticky white
  navbar that gains a shadow on scroll + 300px mobile off-canvas panel with
  Escape close; hero tracking form validates via zod and shows a
  `role="status"` confirmation with the entered number; counters count up
  1200ms via `requestAnimationFrame` when scrolled into view (instant final
  value when `IntersectionObserver` is unavailable); the play button opens a
  lightweight `role="dialog"` modal; contact form and footer newsletter
  validate per-field with error/success states; nav links are same-page hash
  anchors.

Haulage lives in `apps/haulage` and uses shared components from `packages/ui`
(`cn`, `Button`, `ButtonLink`).

## Requirements

### Requirement: Top bar

The system SHALL render a thin top bar with contact details and social
icons above the navbar.

#### Scenario: Top bar renders

- **GIVEN** the Haulage app is rendered at a desktop viewport
- **WHEN** the page is displayed
- **THEN** a top bar with a `#e9ecef` bottom border SHALL render above the
  navbar
- **AND** it SHALL show the email `info@yourdomain.com`, the phone
  `1+ (234) 5678 9101`, and Twitter + Facebook social icon links

### Requirement: Sticky navbar

The system SHALL render a sticky navbar with the brand logo and the full
menu.

#### Scenario: Navbar renders on desktop

- **GIVEN** the Haulage app is rendered at a desktop viewport
- **WHEN** the page is displayed
- **THEN** a sticky white navbar SHALL render with the logo "Haulage"
  (uppercase, weight 900, orange) on the left
- **AND** the menu SHALL list Home, Services, About Us, Team, Pricing, FAQ,
  Why Us, Testimonials, Blog and Contact
- **AND** the active link and link hover SHALL use the `#ff8b00` accent
- **AND** a shadow SHALL appear on the navbar once the page is scrolled

#### Scenario: Mobile menu

- **GIVEN** the Haulage app is rendered at a mobile viewport
- **WHEN** the hamburger toggle is activated
- **THEN** an off-canvas menu SHALL open with the same links
- **AND** the toggle SHALL expose `aria-expanded` and the menu SHALL be
  keyboard-operable (close via toggle / Escape / link click)

### Requirement: Hero with tracking form

The system SHALL render a full-viewport hero with a gradient overlay, a
headline, and a cargo-tracking form.

#### Scenario: Hero renders

- **GIVEN** the Haulage app is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL cover the full viewport (min-height 600px) with a
  background image and a `#377aff → #00d9ff` 45° gradient overlay at ~95%
  opacity
- **AND** the headline "Choose Your Quality Delivery of Your Cargo" SHALL
  render in white uppercase (Oswald)
- **AND** a white subtext paragraph SHALL render below the headline
- **AND** a form SHALL render a 55px white input with the placeholder
  "Enter your tracking number" and a 55px orange "Track Now" button
  (radius 4px)

#### Scenario: Tracking form submits

- **GIVEN** the hero tracking form is displayed
- **WHEN** the user submits the form with a tracking number
- **THEN** the form SHALL submit without a page reload and SHALL show a
  confirmation (e.g. a success message) for the entered number

### Requirement: Service image cards

The system SHALL render three photo service cards that overlap the hero
bottom.

#### Scenario: Image service cards render

- **GIVEN** the Haulage app is rendered
- **WHEN** the services row below the hero is displayed
- **THEN** three centered cards (Sea Freight, Air Freight, Package
  Forwarding) SHALL render with a photo, an orange Oswald title, and grey
  (`#999999`) text
- **AND** the row SHALL overlap the hero's bottom edge (~70px)
- **AND** on hover (desktop) the photo SHALL lift 5px with a soft shadow

### Requirement: What We Offer

The system SHALL render a light-grey section with an icon-card grid of six
services.

#### Scenario: Offer cards render

- **GIVEN** the Haulage app is rendered
- **WHEN** the What We Offer section is displayed
- **THEN** the section SHALL use the `#f6f5f5` background
- **AND** the section heading "What We Offer" SHALL render in Oswald
  uppercase 3rem `#ff8b00` with a blurb paragraph below
- **AND** six cards SHALL render — Sea Freight, Air Freight, Package
  Forwarding, Trucking, Warehouse, Delivery — each with an icon, an
  Oswald title, and a short paragraph

### Requirement: About Us

The system SHALL render an About section with an intro paragraph, a
video-image block, and an animated counters row.

#### Scenario: About section renders

- **GIVEN** the Haulage app is rendered
- **WHEN** the About Us section is displayed
- **THEN** the "About Us" heading (orange Oswald) with a lorem paragraph
  SHALL render on a white section
- **AND** a full-width image with a play-button overlay SHALL render below
  it on the `#f6f5f5` background
- **AND** activating the play button SHALL open a lightweight dialog modal
  with a close control

#### Scenario: Counters render

- **GIVEN** the About section is displayed
- **WHEN** the counters row is shown
- **THEN** four counters SHALL render (text-center): 50+ Years of
  Experience, 300+ Companies, 108+ Covered Countries, 1500+ Couriers
- **AND** each number SHALL be 4rem in `#ff8b00` with a caption below
- **AND** the numbers SHALL count up from 0 when scrolled into view (final
  value shown immediately where `IntersectionObserver` is unavailable)

### Requirement: Team section

The system SHALL render a team section with six member cards.

#### Scenario: Team cards render

- **GIVEN** the Haulage app is rendered
- **WHEN** the Our Staff section is displayed
- **THEN** six rounded, centered cards SHALL render with a photo, an
  Oswald name (Max Carlson, Charlotte Pilat, Nicole Lewis, Jean Smith,
  Bob Carry, Anne Fisher), a role line (uppercase 12px, letter-spacing
  .1em, `#b8b8b8`), a short bio, and social icons

### Requirement: Pricing

The system SHALL render a three-tier pricing row with orange prices and
"Buy Now" buttons.

#### Scenario: Pricing cards render

- **GIVEN** the Haulage app is rendered
- **WHEN** the Pricing section is displayed
- **THEN** three white cards (padding 30px) SHALL render with the plan
  names Basic, Premium and Professional (Oswald uppercase)
- **AND** the prices SHALL render as 3rem `#ff8b00` numbers — $47, $200,
  $750 — each with a muted (`#cccccc`) label
- **AND** each card SHALL list four features with orange checkmarks and a
  "Buy Now" orange button

### Requirement: FAQ grid

The system SHALL render a two-column FAQ grid of question/answer pairs.

#### Scenario: FAQ items render

- **GIVEN** the Haulage app is rendered
- **WHEN** the Frequently Ask Questions section is displayed
- **THEN** the centered heading SHALL render (Oswald uppercase orange)
- **AND** a two-column grid SHALL render eight Q&A items (the source
  repeats four questions to fill the grid), each with a question icon, an
  Oswald black question (e.g. "Can I accept both Paypal and Stripe?",
  "What available is refund period?", "Where are you from?", "What is your
  opening time?"), and an answer paragraph

### Requirement: Why Us

The system SHALL render a bordered section with an orange checklist and an
image block.

#### Scenario: Why Us renders

- **GIVEN** the Haulage app is rendered
- **WHEN** the Why Us section is displayed
- **THEN** the "Why Us" heading SHALL render
- **AND** a checklist SHALL render with orange checkmarks: Cargo express,
  Secure Services, Secure Warehouseing, Cost savings, Proven by great
  companies
- **AND** an image block (cover background) SHALL render beside the list

### Requirement: Happy Clients testimonials

The system SHALL render a light-grey testimonials row.

#### Scenario: Testimonials render

- **GIVEN** the Haulage app is rendered
- **WHEN** the Happy Clients section is displayed
- **THEN** the section SHALL render on `#f6f5f5` with the "Happy Clients"
  heading
- **AND** at least four centered testimonial figures SHALL render, each with
  an italic quote and a name (Ricky Fisher, Ken Davis, Mellisa Griffin,
  Robert Steward)

### Requirement: Articles

The system SHALL render a blog row with two article entries.

#### Scenario: Article entries render

- **GIVEN** the Haulage app is rendered
- **WHEN** the Articles section is displayed
- **THEN** each entry SHALL render a 150px thumbnail (radius 4px), a meta
  line (e.g. "Apr 19, 2019"), a title link ("Knowing the Difference Is Key
  to Effective Logistics" — black, orange on hover), an excerpt, and a
  "Read More" link

### Requirement: Contact section

The system SHALL render contact info and a contact form.

#### Scenario: Contact renders

- **GIVEN** the Haulage app is rendered
- **WHEN** the Contact Us section is displayed
- **THEN** the "Contact Us" heading SHALL render
- **AND** a Contact Info card SHALL list the address (34 Street Name,
  City Name Here, United States), phone (+1 242 4942 290) and email
  (info@yourdomain.com)
- **AND** a "Get In Touch" form SHALL render First name, Last name and
  Email address inputs, a "Write your message." textarea, and an orange
  "Send Message" button

#### Scenario: Contact form validates

- **GIVEN** the contact form is displayed
- **WHEN** the user submits with missing fields or an invalid email
- **THEN** per-field errors SHALL show and the form SHALL NOT submit
- **AND** submitting a valid form SHALL show a success message

### Requirement: Footer

The system SHALL render a dark four-column footer.

#### Scenario: Footer renders

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed at the bottom
- **THEN** a `#333333` footer SHALL render with four columns: About Us
  (blurb only), Features (links: About Us / Testimonials / Terms of
  Service / Privacy / Contact Us), Subscribe to Newsletter (email input +
  button), Follow Us (social icons)
- **AND** a bottom bar SHALL render the copyright and credit line with a
  `rgba(255,255,255,0.1)` top border

#### Scenario: Newsletter validates the email

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user submits an invalid email
- **THEN** a per-field error SHALL show and the form SHALL NOT submit
- **AND** submitting a valid email SHALL show a success message

### Requirement: Page composition

The system SHALL compose all sections in the original's order in a single
page, with the document title carried by page metadata.

#### Scenario: Full page render

- **GIVEN** the Haulage app is rendered
- **WHEN** the page loads
- **THEN** the sections SHALL appear in order: top bar → navbar → hero →
  service image cards → What We Offer → About Us → video/counters → Our
  Staff → Pricing → FAQ → Why Us → Happy Clients → Articles → Contact →
  footer
- **AND** the `metadata` export of the root layout SHALL carry the title
  "Haulage — Logistics & Cargo" (static export has no runtime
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
`apps/haulage/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/haulage/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

1. `index.html` `<title>`/`<meta name="description">` → the `metadata` export
   of `src/app/layout.tsx` (title "Haulage — Logistics & Cargo"; description
   ported with "built with React" → "built with Next.js").
2. `index.html` Oswald `400;500;600;700` + Rubik `400;500;700`
   `css2?family=` `<link>` + both preconnects → the root layout `<head>`
   (verbatim).
3. Vite `src/index.css` → `src/app/globals.css`: `@import 'tailwindcss'` +
   the conventions-required `@source` lines (`../..` and
   `../../../../packages/ui/src`); the twin's class-based
   `@custom-variant dark` KEPT 1:1 (light-only template, kept for
   shared-ui parity); `@theme` tokens ported 1:1 (brand #ff8b00,
   brand-dark #e07d00, ink #212529, smoke #939393, meta #999999,
   faint #b8b8b8, cc #cccccc, light #f6f5f5, footer #333333, Rubik
   `--font-sans` + Oswald `--font-display`); the font comment reworded for
   the root layout.
4. `main.tsx` / `App.tsx` → `src/app/page.tsx` (server component; the twin's
   `useEffect(document.title)` is dropped — the title lives in `metadata` —
   everything else, including the `flex min-h-screen flex-col bg-white
font-sans text-smoke` wrapper and the `main flex-1` landmark holding all
   14 sections in the exact order, is kept 1:1).
5. **`'use client'` on exactly 5 files** — every file that itself uses a
   hook or an event handler: `Navbar` (scroll listener + mobile menu +
   Escape), `Hero` (tracking form state), `About` (counter hooks + video
   modal state), `Contact` (form state), `Footer` (newsletter state). The
   other 9 components, `icons`, `data`, `lib/forms`, `page` and `layout`
   stay server components (the footer's `new Date().getFullYear()` renders
   once at build time under static export).
6. ui-import swap: `@free-react-templates/ui` → `@free-nextjs-templates/ui`
   (`cn` in Navbar + SectionHeading, `Button` in Hero + Contact + Footer,
   `ButtonLink` in Pricing — the twin's only ui imports).
7. ONE recorded copy delta: the footer line "Made with love in the
   free-react-templates monorepo" → "Made with love in the free-nextjs-templates
   monorepo", with the matching `Footer.test.tsx` assertion added for the new
   literal (same guarantee, no assertion weakened).
8. `App.test.tsx` → `page.test.tsx` (the `document.title` assertion moves
   out; navigation "Main" + main landmark + the 9 h2 headings + the 11-id
   section order + contentinfo stay) + `layout.test.tsx` (title /
   description / Oswald + Rubik stylesheet / `lang`).
9. App-level `vitest.config.ts` carries the `oxc: { jsx: { runtime:
'automatic' } }` override (the tsconfig's `jsx: "preserve"` would emit
   raw JSX in the test pipeline) — same as every other app here.
10. Plain `<img>` tags (no `next/image`), hash anchors via plain `<a>` (no
    `next/link` needed for same-page anchors), `next.config.mjs` with
    `output: 'export'` + `images.unoptimized`.
11. No react-router, no `import.meta.env`, no Vite plugin, no
    `document.title` effect, no deploy config (Next demo deploy target is
    an open decision — see PIPELINE.md).

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `bash scripts/verify-app.sh haulage` passes: typecheck → lint →
      vitest (100% coverage) → build.
- [x] Section order matches the original 1:1 (top bar → navbar → hero →
      service cards → offers → about → video/counters → staff → pricing →
      faq → why us → testimonials → articles → contact → footer).
- [x] Design tokens applied: accent #ff8b00, hero gradient #377aff →
      #00d9ff (45°, 95%), body Rubik 1rem/1.7 #939393, headings Oswald
      uppercase, bg-light #f6f5f5, footer #333333, section h2 3rem orange,
      role 12px uppercase #b8b8b8, counters 4rem orange, top-bar hairline
      #e9ecef.
- [x] Navbar: orange weight-900 "Haulage" logo, the 10 hash links, scroll
      shadow, mobile off-canvas panel with aria-expanded + Escape close.
- [x] Hero: 100vh blue→cyan gradient overlay, white Oswald headline, 55px
      tracking input + orange "Track Now", zod validation, status
      confirmation with the entered number.
- [x] Service cards overlap the hero by ~70px with hover lift; offer grid
      renders the six icon cards on #f6f5f5.
- [x] About: white intro, play button opens the dialog modal, 4 counters
      count up (50+/300+/108+/1500+, 4rem orange).
- [x] Staff grid (6 members), pricing ($47/$200/$750, 4 checks, Buy Now),
      2-column 8-item FAQ grid, Why Us checklist + image block.
- [x] Happy Clients (4 figures), Articles (2 entries with 150px thumbs),
      Contact form (per-field errors + success) and Contact Info card.
- [x] Footer is #333 with 4 columns, validated newsletter, copyright bar,
      and the repo-standard Component Dock credit.
- [x] `metadata` title and description ported from the twin's index.html
      (React → Next.js in the description) and asserted in
      `layout.test.tsx`.
- [x] `'use client'` on exactly the 5 hook/handler files listed above; all
      other components, `page` and `layout` stay directive-free.
- [x] All images are picsum-seeded placeholders (no ColorLib assets).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in this
      spec, TEMPLATES.md and the PR.
