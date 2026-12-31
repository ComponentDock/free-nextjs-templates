# Template: Vantage (Business & Finance Landing)

## Purpose

Vantage is a single-page business & finance landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Biznance" design (see TEMPLATES.md, Bootstrap / Business /
Finance categories), built under the monorepo stack: Next.js 16 App Router
with static export (`output: 'export'`) + React 19 + Tailwind CSS 4 +
TypeScript.

The original is a corporate consulting page with a purple/pink gradient
identity: a white navbar (Home / About / Services / Pages / Portfolio / Blog /
Contact + search icon), a full-width office-photo hero tinted with a
purple→pink gradient ("WE COMBINE BUSINESS WITH FINANCE" headline +
letter-spaced tagline + coral-gradient "Explore Us" and mint-gradient "Get
Free Quote" buttons), a "What we offer for you" 3-card offer row (photo card
with bordered text block that fills with the pink-purple gradient on hover),
a light-lavender "Our Top Rated Features" 4-column section, a "Our Recent
Completed Projects" filterable gallery (filter tabs + 6 photo tiles with a
gradient hover overlay and lightbox icon), a full-width gradient "Get a free
Quotation" contact band (contact photo left, white-on-gradient form with
name/phone/email/message), a light "Latest Posts from Blog" 3-card row, and a
near-black footer (#222222) with About / Navigation Links / Newsletter /
InstaFeed widgets. Vantage recreates that structure section-for-section with
matching layout, colors, typography, and content types (no ColorLib assets
copied).

## Design reference (replication findings)

Inherited verbatim from the React twin's prep
(`free-react-templates/openspec/specs/template-vantage/spec.md`), which
analyzed the live design:

- **Original:** ColorLib "Biznance" — free business & finance website template
  (source: https://colorlib.com/wp/template/biznance/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/biznance/`
  (HTTP 200, 25.1KB) + stylesheets `css/bootstrap.css`,
  `css/style.css` (73.0KB), `css/responsive.css`. The rendered DOM is the
  reference below; the TEMPLATES.md screenshot (`biznance-free-template.jpg`,
  1200×946) confirms the visual design: stark white header with black
  "Biznance" logo, HOME active in purple (#8d83ff), a full-width office/team
  photo hero heavily tinted purple→pink (lighter at the bottom), centered
  white uppercase headline "WE COMBINE BUSINESS WITH FINANCE", small
  letter-spaced tagline "WE WORK HARD, WE RESULT PERFECT", two rectangular
  50px-tall buttons — coral/salmon "EXPLORE US" and mint-green "GET FREE
  QUOTE" — and a clean professional Roboto sans-serif look.
- **Section order (1:1):** header (white, logo + uppercase nav + search icon)
  → hero (`min-height 800px`, office photo + gradient tint, headline, tagline,
  two 50px gradient buttons) → offer (3 photo cards, bordered text block that
  fills with the gradient on hover) → features (4 text-only tiles on #f9f9ff)
  → gallery (filter tabs All Categories / Branding / Image Manipulation /
  Creative Work / Web Design / Print Material + 6 tiles, gradient hover
  overlay + lightbox icon, 5px radius) → contact band (full-width
  pink→purple gradient, photo left + form right: name / phone / email /
  message + Submit) → latest blog (3 cards on #f9f9ff, date | By author,
  title hover #8d83ff, excerpt) → footer (#222222: About / Navigation Links /
  Newsletter / InstaFeed 8-thumb grid + copyright bar).
- **Design tokens extracted from `css/style.css`:**
  - Brand accent: **#8d83ff** — nav hover/active, blog h4 hover, footer link
    hover, widget titles.
  - Signature gradient: **90deg linear-gradient(#e187f0 → #f27fd3 →
    #a276ff → #8889ff)** — offer_text hover fill, gallery hover overlay,
    contact band background; the **0deg** (bottom-to-top) variant tints the
    hero photo.
  - Primary button gradient `.org_btn`: **to right #f766a5 → #f78762 →
    #f766a5**, `background-size: 200% auto`, slides on hover (400ms
    ease-out).
  - Secondary button gradient `.green_btn`: **to right #73ca96 → #98d370 →
    #73ca96**, same 200% slide.
  - Buttons: padding `0 40px`, 50px tall, `border-radius: 5px`, white text,
    14px, weight 600, uppercase, font-family **Poppins**.
  - Fonts: **Roboto** for everything else; **Poppins** for buttons. Google
    Fonts via `<link>` (Roboto 400,500,700 + Poppins 600).
  - Text colors: #222222 (headings/nav), #777777 (body), #8d83ff (accent),
    white on dark/gradient.
  - Section backgrounds: hero = photo + gradient tint; offer / gallery =
    white; feature / latest blog = **#f9f9ff**; contact band = pink-purple
    gradient; footer = **#222222**; borders `1px solid #eeeeee`.
  - Spacing rhythm: `p_120` → `py-30` sections; `main_title` margin-bottom
    75px; hero min-height 800px; nav 12px uppercase.
- **Recreation decisions (carried from the React twin):** white sticky header
  with "Vantage" text logo (black bold Roboto), nav links (Home active,
  About, Services, Portfolio, Blog, Contact — flattened from the original's
  dropdowns, uppercase 12px), search icon (lucide `Search`); hero = full-width
  office photo (picsum pinned `id/60`) + purple→pink gradient overlay +
  headline + tagline + the two gradient buttons; offer (3 photo cards,
  gradient fill + white h4 on hover); features (4 text-only tiles on
  #f9f9ff); gallery (client-side filter + 6 photo tiles, gradient hover
  overlay + lightbox icon); contact band (gradient, photo `id/180` + form with
  zod validation); blog (3 photo cards); dark footer with About /
  Navigation Links / Newsletter / InstaFeed (8 picsum thumbs) + copyright bar
  - Component Dock credit; all images picsum placeholders; Google Fonts Roboto
  - Poppins via `<link>`; icons via lucide-react.

Vantage lives in `apps/vantage` and uses shared components from
`packages/ui` (`cn`; the twin's only ui import).

## Design tokens

<!-- token-extra:2026-10-23 -->

| Token              | Value     | Evidence in the reference                                                                                                                         |
| ------------------ | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Surface (measured) | `#f8b600` | paints it ×19 — `background` on `.genric-btn.primary`; style.css (73,046 B, sha256 cbc91aca2021) · <https://preview.colorlib.com/theme/biznance/> |

Measured from the live theme stylesheet (not sampled from the screenshot): the
leading chromatic colour that paints a surface, kept as a surface token so the
palette record is complete. It is not a brand claim — the prep's own brand row
above still governs the brand axis.

The `@theme` block in `src/app/globals.css` ports the twin's tokens 1:1:
`--color-brand-400: #8d83ff`, the gradient stops `--color-grad-400..700`
(`#e187f0` / `#f27fd3` / `#a276ff` / `#8889ff`), CTA stops
`--color-coral-400/500` (`#f766a5` / `#f78762`) and `--color-mint-400/500`
(`#73ca96` / `#98d370`), `--color-lavender-50: #f9f9ff`,
`--color-ink-900: #222222`, `--color-ink-600: #777777`,
`--color-line-100: #eeeeee`, `--font-sans`/`--font-display` Roboto and
`--font-btn` Poppins, plus the four `@utility` gradient helpers
(`bg-brand-gradient`, `bg-brand-gradient-vertical`, `bg-coral-gradient`,
`bg-mint-gradient`).

## Requirements

### Requirement: Header / navigation

The system SHALL render a white sticky header with a logo, primary
navigation, and a search icon.

#### Scenario: Header content

- **GIVEN** the Vantage page is rendered
- **WHEN** the header is displayed
- **THEN** it SHALL show the site name "Vantage" in bold black type on the
  left
- **AND** it SHALL show uppercase nav links Home (active), About, Services,
  Portfolio, Blog, and Contact
- **AND** the active/home link SHALL be colored in the brand purple
  (#8d83ff)
- **AND** it SHALL show a search icon on the right

#### Scenario: Mobile menu

- **GIVEN** the header is displayed on a narrow viewport
- **WHEN** the user activates the hamburger button
- **THEN** a menu SHALL open with the nav links
- **AND** activating the close control SHALL close the menu

### Requirement: Hero banner

The system SHALL render a full-width hero with a photo background tinted by
the purple→pink gradient, a headline, a tagline, and two gradient buttons.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show the headline "We Combine Business with Finance" in
  large white bold uppercase type
- **AND** it SHALL show the tagline "We work hard, we result perfect" in
  smaller white letter-spaced uppercase type below the headline
- **AND** it SHALL show an "Explore Us" button with the pink/coral gradient
  (#f766a5 → #f78762) and a "Get Free Quote" button with the mint gradient
  (#73ca96 → #98d370)
- **AND** both buttons SHALL be 50px tall with 5px radius, white uppercase
  Poppins text, and a sliding gradient on hover

### Requirement: What we offer

The system SHALL render an offer section with a heading and three photo
cards whose text block fills with the gradient on hover.

#### Scenario: Offer cards

- **GIVEN** the page is rendered
- **WHEN** the offer section is displayed
- **THEN** it SHALL show the kicker "What we offer for you" with a short
  paragraph subtitle
- **AND** it SHALL show three cards in a row, each with a photo on top and a
  title + description inside a bordered (1px #eeeeee) text block
- **AND** each card title SHALL be 18px #222222 with body text in #777777

#### Scenario: Offer card hover

- **GIVEN** an offer card is displayed
- **WHEN** the user hovers over the card
- **THEN** the text block SHALL fill with the pink→purple gradient and the
  title SHALL turn white

### Requirement: Top rated features

The system SHALL render a light-lavender (#f9f9ff) section with a heading
and four text-only feature tiles.

#### Scenario: Feature tiles

- **GIVEN** the page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show the heading "Our Top Rated Features" with a
  subtitle
- **AND** it SHALL show four tiles in a row: Unique Design, Appropriate UX,
  Perfect Visual, and Different Layout
- **AND** each tile SHALL show its title and a short description

### Requirement: Completed projects gallery

The system SHALL render a filterable gallery with filter tabs and photo
tiles that reveal a gradient overlay with a lightbox icon on hover.

#### Scenario: Gallery content

- **GIVEN** the page is rendered
- **WHEN** the gallery section is displayed
- **THEN** it SHALL show the heading "Our Recent Completed Projects" with a
  subtitle
- **AND** it SHALL show filter tabs including All Categories, Branding,
  Image Manipulation, Creative Work, Web Design, and Print Material
- **AND** it SHALL show a grid of six project photo tiles with 5px rounded
  corners

#### Scenario: Gallery filtering

- **GIVEN** the gallery is displayed
- **WHEN** the user clicks a filter tab other than "All Categories"
- **THEN** the grid SHALL show only the projects belonging to that category

#### Scenario: Gallery hover

- **GIVEN** a project tile is displayed
- **WHEN** the user hovers over the tile
- **THEN** a pink→purple gradient overlay SHALL appear over the photo
- **AND** a lightbox/expand icon SHALL be shown in the center

### Requirement: Free quotation contact band

The system SHALL render a full-width gradient band with a photo on the left
and a contact form on the right.

#### Scenario: Contact band content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show a workspace photo on the left
- **AND** it SHALL show the heading "Get a free Quotation" in white on a
  pink→purple gradient background
- **AND** it SHALL show a form with fields for name, phone, email address,
  and a message textarea
- **AND** it SHALL show a submit button

#### Scenario: Form validation

- **GIVEN** the quotation form is displayed
- **WHEN** the user submits the form with an invalid email or empty required
  fields
- **THEN** the form SHALL show per-field validation errors and SHALL NOT
  submit

### Requirement: Latest blog posts

The system SHALL render a light-lavender section with three blog post cards.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the latest blog section is displayed
- **THEN** it SHALL show the heading "Latest Posts from Blog" with a
  subtitle
- **AND** it SHALL show three cards, each with a photo, a date/byline
  ("25 October, 2017 | By Mark Wiens" style), a title that turns brand
  purple (#8d83ff) on hover, and an excerpt

### Requirement: Footer

The system SHALL render a near-black (#222222) footer with About,
Navigation Links, Newsletter, and InstaFeed widgets plus a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show an "About Vantage" widget with a description
  paragraph
- **AND** it SHALL show a "Navigation Links" widget (Home, Feature,
  Services, Portfolio, Team, Pricing, Blog, Contact) whose links turn
  brand purple on hover
- **AND** it SHALL show a "Newsletter" widget with an email input and a
  subscribe button
- **AND** it SHALL show an "InstaFeed" widget with an 8-thumbnail photo
  grid
- **AND** it SHALL show a copyright bar with the repo-standard footer
  credit

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Vantage app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose header, hero, offer, features, gallery,
  contact band, latest blog, and footer inside the main landmark in the
  original's order
- **AND** the document title SHALL be "Vantage — Business & Finance"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/vantage/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/vantage/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (vs the React twin)

1. **Title/description** — the twin's `App.tsx` `useEffect` sets
   `document.title` and `index.html` carries the `<title>`/`<meta
name="description">`; static export has no runtime document, so both move
   to the `metadata` export of `src/app/layout.tsx`
   (`'Vantage — Business & Finance'`, description ported with
   "built with React" → "built with Next.js"). The `document.title`
   assertion moves from `App.test.tsx` to `layout.test.tsx`.
2. **Fonts in the layout head** — `index.html`'s legacy
   `css?family=Roboto:400,500,700|Poppins:600` `<link>` (plus both
   preconnects) is emitted verbatim in the root layout's `<head>`.
3. **`globals.css`** — Vite `src/index.css` → `src/app/globals.css`, keeping
   `@import 'tailwindcss'` and adding the conventions-required `@source`
   lines (`../..` for the app, `../../../../packages/ui/src` for the shared
   ui source); the `@theme` tokens and the four `@utility` gradients port
   1:1, the font comment reworded for the root layout.
4. **Entry/`main.tsx`** — `main.tsx` + `App.tsx` collapse into
   `src/app/page.tsx` (server component) with the wrapper classes and
   section order kept 1:1; the comment records why the title lives in
   `metadata`.
5. **Client boundary** — `'use client'` on exactly the 4 files that hold
   state (`Header`, `Gallery`, `ContactQuote`, `Footer`); `Hero`, `Offer`,
   `Features`, `LatestBlog`, `page` and `layout` stay server components.
6. **ui-import swap** — `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (the twin's only ui import is `cn`, used by
   `Header`, `Gallery`, `ContactQuote`, `Footer`).
7. **Test split** — `App.test.tsx` → `page.test.tsx` (banner/main/contentinfo
   landmarks + the 1:1 section-id order `home, services, features,
portfolio, contact, blog`; the `document.title` assertion moves out) +
   `layout.test.tsx` (title / description / Roboto+Poppins stylesheet /
   `lang`).
8. **App-level vitest `oxc` jsx override** — the app tsconfig keeps
   `"jsx": "preserve"` (required by Next.js), so the app's
   `vitest.config.ts` forces the automatic runtime, mirroring the other 289
   apps.
9. **Plain `<img>` + hash anchors** — no `next/image`, no `next/link` for
   hash-only anchors (`#home`, `#services`, …); keeps the DOM identical to
   the twin and the export static.
10. **No react-router / Vite APIs** — no `import.meta.env`, no
    `injectUiSource` plugin (the `@source` lines are explicit instead), no
    `index.html` entry; `zod` stays a normal dependency for the quotation
    form.
11. **No deploy config** — no CNAME, no deploy workflow (deploy target is an
    open decision recorded in PIPELINE.md).

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `bash scripts/verify-app.sh vantage` passes: typecheck → lint → vitest
      (100% coverage) → static-export build.
- [x] Section order matches the original 1:1 (header → hero → offer →
      features → gallery → contact band → latest blog → footer).
- [x] Design tokens applied: brand purple #8d83ff (active nav, hover
      states), pink→purple gradient #e187f0→#f27fd3→#a276ff→#8889ff
      (hero tint, offer hover, gallery overlay, contact band), button
      gradients #f766a5→#f78762 (Explore Us) and #73ca96→#98d370 (Get
      Free Quote) with 200% slide hover, #222222 footer, #f9f9ff section
      backgrounds, #eeeeee borders, Roboto + Poppins fonts, 50px/5px-radius
      uppercase buttons, 120px section padding.
- [x] All images are picsum placeholders (no ColorLib assets): hero
      `id/60`, contact `id/180`, the rest seeded `vantage-*`.
- [x] The pushed commit records the source template (Biznance), preview
      URL, tokens, and the port deltas.
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text.
