# Template: Axiom (Creative Agency Landing)

## Purpose

Axiom is a single-page creative-agency landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "Creative Agency 2 2" website template (see TEMPLATES.md —
the slug repeats three times: **line 373** (claimed `[~]` this run), **line
1024** and **line 1539** — one recreation covers all three checklist
rows), built under a different name with the monorepo stack: Next.js (App
Router, static export) + React 19 + Tailwind CSS 4 + TypeScript. The
design was first ported faithfully in the React pipeline
(`/root/free-react-templates/apps/axiom`); that app is the PRIMARY
reference for this port, section for section.

The reference is a clean, modern, minimalist design-and-development agency
landing with a blue (`#00A7FF`) + yellow (`#FFCB00`) accent duo on white
and black: a transparent header over a white hero (blue-square logo, nav
links Home / About / Work / Services / Pages / Blog / Contact, and a
yellow-underlined "Say Hi" link); a large left-aligned headline "We are
Design and Development Agency based on California" with "Design and
Development" underlined and a "Brows Our Products" (sic — original typo,
keep 1:1) CTA underlined in yellow, plus two floating geometric shapes
(soft purple circle, mint triangle); a full-width video band offset 20%
from the left (office photo with a sticky-note wall, 120px `#0181F5`
circular play button); a "Projects / Our Works" 2×2 work grid (Social App,
iOS Design System, Product Packaging, Uber App Design — hover overlay
`rgba(0,167,255,0.2)`, yellow 2×125px heading bars) with a "More
Products" button; a black "Services" section with 3 bordered icon cards
(UX Research, UI Design, Development); a brand-logo strip; a split "We
Help you to Build your Product and Brand For Big or Small" band with a
"Visit Our Profile" yellow underlined link; a "Quick Fact" counter row
(220 Amazing Products, 7930 Happy Clients, 67 Support Daily Support —
`#615CFD` numbers); an Instagram strip (5 tiles with blue overlay) capped
by a full-width `#00A7FF` "Visit Our Work" band; and a black footer with
Follow Us / Links / Address columns and a copyright bar. Typography is
Poppins (body 16px; section titles 46px weight 600). Axiom recreates that
structure section-for-section with matching layout, colors, typography,
and content types (no source-site assets copied).

## Design reference (replication findings)

Inherited from the React prep's spec
(`/root/free-react-templates/openspec/specs/template-axiom/spec.md`),
which analyzed the live preview DOM + stylesheet and the screenshot:

- **Original:** ColorLib "Creative Agency 2 2" — Free Creative & Marketing
  Agency Website Template (source:
  https://colorlib.com/wp/template/creative-agency-2-2/). Listed in
  TEMPLATES.md three times (line 373 claimed this run; dup rows at lines
  1024 and 1539 — dup-row trap, do not re-claim). Do NOT confuse with
  "Creative Agency 2" (line 372, prepped and shipped as `imagine`).
- **Live preview:** the direct URL
  `https://preview.colorlib.com/theme/creative-agency-2-2/` 404s — the
  portal serves this theme at
  `https://preview.colorlib.com/theme/creativeagency2/` (discovered via
  the portal iframe from `https://preview.colorlib.com/#creative-agency-2-2`);
  DOM (HTTP 200, 21.8 KB) and `css/style.css` (55.4 KB, shared multi-theme
  sheet, cross-checked against live computed styles) were extracted by the
  React prep; screenshot `creativeagency2-free-template.jpg` (1200×946,
  TEMPLATES.md) reviewed. All references verified live there.
- **Section order (1:1 from the preview DOM, preserved by the React twin
  and by this port):**
  1. Header (transparent over the white page) — blue-square logo +
     wordmark, nav Home / About / Work / Services / Pages (dropdown) /
     Blog / Contact (16px `#1F1F1F`, capitalize, hover/active 4px
     `#00A7FF` underline), right "Say Hi" (3px `#FFCB00` underline),
     mobile hamburger.
  2. Hero (`#home`): white bg, headline "We are Design and Development
     Agency based on California" (50px / weight 500, `#1F1F1F`,
     "Design and Development" underlined) + "Brows Our Products" CTA
     (original typo kept 1:1, yellow underline); floating soft-purple
     circle (top 35% / left 10%) + mint triangle (bottom 30% / right 18%).
  3. Video band: desktop `margin-left: 20%` offset, cover office photo,
     340px vertical padding, centered 120px `#0181F5` circular play
     button linking the original promo video.
  4. Works (`#work`): "Projects" eyebrow + "Our Works" h2, staggered 2×2
     grid of 4 cards (Social App, iOS Design System, Product Packaging,
     Uber App Design) — blue `rgba(0,167,255,0.2)` hover overlay with a
     plus link, 26px headings with a 2px × 125px `#FFCB00` vertical bar;
     centered "More Products" outline pill below.
  5. Services (`#services`): `#000` bg, white "Services" title +
     "We're a full-service UX design agency, We build digital products and
     brands"; 3 cards (UX Research, UI Design, Development) with 1px
     `#333333` border (hover `#808080`), padding 45px 40px 65px.
  6. Brands: 6 grayscale wordmarks (owl-carousel in the original → static
     responsive row, documented choice).
  7. Build (`#about`): image left; right — "We Help you to Build your
     Product and Brand For Big or Small" + `#727272` paragraph +
     "Visit Our Profile" yellow-underlined link.
  8. Counters (`#facts`): "Quick Fact" title; 3 stats with `#615CFD`
     50px/600 numbers (220 / 7930 / 67) + 16px `#1F1F1F` labels.
  9. Instagram: 5 × 20%-width square tiles with `rgba(0,167,255,0.2)`
     overlay + centered white icon link on hover; full-width `#00A7FF`
     band with white 26px/500 "Visit Our Work".
  10. Footer (`#000`): Follow Us (5 socials, hover `#00A7FF`), Links
      (Services / Work / About), Address (300, A-block, Green lane, USA ·
      support@creative.com · +10 672 367 3789); copyright bar separated
      by a `rgba(255,255,255,0.2)` top border, `#919191` text.
- **Design tokens (extracted from the reference stylesheet, verified by
  the React prep):**
  - Font: **Poppins** (Google Fonts `<link>`), body 16px/400, line-height
    28px; headings 500–600 `#1F1F1F`; section titles 46px/600/58px.
  - Accent blue **`#00A7FF`** (nav underline, work/instagram overlays,
    "Visit Our Work" band, footer link hover); play blue **`#0181F5`**
    (video play circle, logo square); yellow **`#FFCB00`** (Say Hi /
    CTA / Visit Our Profile underlines, 2×125px work bars); counter
    **`#615CFD`**; ink **`#1F1F1F`**; body grey **`#727272`**;
    copyright **`#919191`**; card border **`#333333` → `#808080`**;
    black **`#000`** (services bg, footer bg).
  - Rhythm: hero pt 255 / pb 160; video padding 340px 0 + 20% left
    offset; works second row + 80px top gap; services pt 200 / pb 170;
    brands pt 170; build pt 200; counters pt 200 / pb 170; instagram
    tiles 20% × 5.
- **Recreation decisions (carried from the React twin):** text wordmark
  - square icon instead of the original logo image; brand logos are simple
    grayscale text marks; the owl carousel becomes a static responsive grid;
    the play button links the original promo video (no video asset copied);
    social icons are inline SVGs; "Brows Our Products" typo kept 1:1;
    footer credits Component Dock, never the source site.

Axiom lives in `apps/axiom` and uses shared components from `packages/ui`
(`cn` — the twin's only ui import, in Header).

## Design tokens (measured, as rendered by this app)

| Token                                 | Value                 | Where                                                                                         |
| ------------------------------------- | --------------------- | --------------------------------------------------------------------------------------------- |
| `--color-accent`                      | `#00a7ff`             | nav underline, work/instagram overlays, Visit Our Work band, footer hover, More Products pill |
| `--color-play`                        | `#0181f5`             | video play circle, logo square                                                                |
| `--color-yellow`                      | `#ffcb00`             | Say Hi / CTA / Visit Our Profile underlines, work heading bars                                |
| `--color-counter`                     | `#615cfd`             | Quick Fact numbers                                                                            |
| `--color-ink`                         | `#1f1f1f`             | headings, nav, counter labels                                                                 |
| `--color-body`                        | `#727272`             | build paragraph, eyebrows                                                                     |
| `--color-copyright`                   | `#919191`             | copyright line                                                                                |
| `--color-card` / `--color-card-hover` | `#333333` / `#808080` | service card borders                                                                          |
| `--font-sans`                         | Poppins 100–700       | Google Fonts `<link>` in the root layout                                                      |

## Requirements

### Requirement: Header and navigation

The system SHALL render a transparent header with a logo, nav links, a
Pages dropdown, and a "Say Hi" link.

#### Scenario: Header content

- **GIVEN** the Axiom page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the site logo on the left (text wordmark
  with a square icon)
- **AND** the header SHALL show nav links: Home, About, Work, Services,
  Pages (with a dropdown), Blog, Contact
- **AND** the header SHALL show a "Say Hi" link on the right with a 3px
  yellow underline

#### Scenario: Nav link style

- **GIVEN** the header is rendered
- **WHEN** a nav link is inspected
- **THEN** nav links SHALL be 16px, capitalized, `#1F1F1F`, with 34px
  vertical padding
- **AND** the active/hover link SHALL show a `#00A7FF` underline

#### Scenario: Header over the page

- **GIVEN** the page is rendered at desktop width
- **WHEN** the header is inspected
- **THEN** the header background SHALL be transparent over the white hero

#### Scenario: Dropdown interaction

- **GIVEN** the Pages dropdown is closed
- **WHEN** the Pages menu button is activated
- **THEN** the menu SHALL open with `aria-expanded="true"` and expose the
  Work Details and Elements menu items
- **AND** activating the button again or a menu item SHALL close it

#### Scenario: Mobile menu

- **GIVEN** the mobile menu is open
- **WHEN** the close button, the dismiss backdrop, a nav link, a Pages
  item, the Say Hi link, or the Escape key is activated
- **THEN** the menu SHALL close
- **AND** pressing any other key SHALL keep it open

### Requirement: Hero section

The system SHALL render a white hero with a large headline, an underlined
CTA, and two floating decorative shapes.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the headline "We are Design and Development
  Agency based on California" in `#1F1F1F`, 50px, weight 500
- **AND** the words "Design and Development" SHALL be underlined
- **AND** it SHALL show a "Brows Our Products" CTA link (original copy,
  typo preserved) with a yellow `#FFCB00` underline

#### Scenario: Hero decorations

- **GIVEN** the hero is rendered
- **WHEN** the hero background is inspected
- **THEN** it SHALL show a soft purple circle shape on the upper-left area
- **AND** it SHALL show a mint triangle shape on the lower-right area

### Requirement: Video banner

The system SHALL render a full-width video band offset from the left with a
circular play button.

#### Scenario: Video band content

- **GIVEN** the page is rendered
- **WHEN** the video band is displayed
- **THEN** it SHALL use a cover background image (office photo) with tall
  vertical padding
- **AND** it SHALL be offset from the left edge (about 20% margin) at
  desktop width
- **AND** it SHALL show a centered circular play button (`#0181F5`, 120px)
  with a play icon linking the original promo video

### Requirement: Works section

The system SHALL render a "Projects / Our Works" section with a 2×2 grid of
work cards with hover overlays and a "More Products" button.

#### Scenario: Works content

- **GIVEN** the page is rendered
- **WHEN** the works section is displayed
- **THEN** it SHALL show the section title "Projects" with the heading "Our
  Works"
- **AND** it SHALL show four work cards in a 2×2 grid: Social App, iOS
  Design System, Product Packaging, Uber App Design
- **AND** each card SHALL show an image, a heading (26px, weight 400) with
  a 2px × 125px yellow vertical bar, and a hover overlay
  `rgba(0,167,255,0.2)` with a plus link
- **AND** the second column SHALL be offset from the first (staggered 2×2
  layout) with an ~80px top gap
- **AND** a centered "More Products" button SHALL appear below the grid

#### Scenario: Work card hover

- **GIVEN** a work card is rendered
- **WHEN** the user hovers over it
- **THEN** the blue overlay and plus link SHALL appear over the image

### Requirement: Services section

The system SHALL render a black services section with a white title and
three bordered icon cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL use the black `#000` background
- **AND** it SHALL show the heading "Services" with the subheading "We're a
  full-service UX design agency, We build digital products and brands" in
  white
- **AND** it SHALL show three cards: UX Research, UI Design, Development,
  each with an icon, a white 26px title, and a white 16px description
- **AND** each card SHALL have a 1px `#333333` border (hover `#808080`)
  and generous padding (45px 40px 65px)

### Requirement: Brands strip

The system SHALL render a brand-logo strip below the services section.

#### Scenario: Brands content

- **GIVEN** the page is rendered
- **WHEN** the brands section is displayed
- **THEN** it SHALL show a row of grayscale brand logos (6 items)

### Requirement: Build product section

The system SHALL render a split section with an image on the left and a
headline, description, and link on the right.

#### Scenario: Build content

- **GIVEN** the page is rendered
- **WHEN** the build section is displayed
- **THEN** it SHALL show an image on the left
- **AND** it SHALL show the heading "We Help you to Build your Product and
  Brand For Big or Small" on the right
- **AND** it SHALL show a one-paragraph description in `#727272` 16px
- **AND** it SHALL show a "Visit Our Profile" link with a yellow underline

### Requirement: Counters section

The system SHALL render a "Quick Fact" section with three statistics.

#### Scenario: Counters content

- **GIVEN** the page is rendered
- **WHEN** the counters section is displayed
- **THEN** it SHALL show the heading "Quick Fact"
- **AND** it SHALL show three statistics with `#615CFD` 50px weight-600
  numbers: 220 (Amazing Products), 7930 (Happy Clients), 67 (Support Daily
  Support)
- **AND** each statistic SHALL have a 16px `#1F1F1F` label

### Requirement: Instagram strip

The system SHALL render an Instagram tile strip with overlays and a
full-width "Visit Our Work" band.

#### Scenario: Instagram content

- **GIVEN** the page is rendered
- **WHEN** the instagram section is displayed
- **THEN** it SHALL show five square image tiles (each 20% width) with a
  blue `rgba(0,167,255,0.2)` overlay and a centered white icon link on
  hover
- **AND** below the tiles it SHALL show a full-width `#00A7FF` band with a
  white 26px weight-500 "Visit Our Work" link

### Requirement: Footer

The system SHALL render a black footer with three widget columns and a
copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL use the black `#000` background
- **AND** it SHALL show a "Follow Us" column with social links: Facebook,
  Twitter, Instagram, Youtube, Pinterest
- **AND** it SHALL show a "Links" column with Services, Work, About
- **AND** it SHALL show an "Address" column with the address, email
  `support@creative.com`, and phone `+10 672 367 3789`
- **AND** it SHALL show a copyright line "© <year> All rights reserved |
  This template is made with ♥ by Component Dock" in `#919191`, separated
  by a `rgba(255,255,255,0.2)` top border

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Axiom app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header in the banner landmark, all
  sections in the main landmark, and the footer in the contentinfo landmark
- **AND** the document title SHALL be "Axiom — Creative Agency"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule). The credit is chrome, not source content:
it SHALL NOT change the footer's own layout or copy beyond the credit
line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/axiom/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/axiom/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (React twin → this app)

1. `src/App.tsx` → `src/app/page.tsx` (server component) with the same
   10-section order; the twin's `useEffect(document.title = …)` moves to
   the `metadata` export of `src/app/layout.tsx` (static export has no
   runtime document title) — title stays "Axiom — Creative Agency" and
   the meta description carries the framework named Next.js.
2. Fonts: Poppins (Google Fonts `<link>`) lives in the root layout's
   `<head>` (React 19 hoists it; verified present in `out/index.html`).
   `next/font` is not used — its bundler-only loader does not run under
   vitest.
3. Client split: `'use client'` on exactly 1 file — `Header` (Pages
   dropdown + mobile menu + Escape listener); `page`, `layout` and the
   other 9 components render at build time.
4. `cn` import swap: `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (Header — the twin's only ui import).
5. Vite/React-router APIs: none present in the twin (plain `<a>` hash
   anchors, no `import.meta`, no `injectUiSource`, no router) — nothing
   to convert beyond dropping `main.tsx` / `index.html` / `vite.config.ts`
   / `vitest.config.ts` (root-level app config kept the
   `oxc: { jsx: { runtime: 'automatic' } }` override because the app
   tsconfig sets `jsx: "preserve"`).
6. `App.test.tsx` → `page.test.tsx` (the `document.title` assertion moves
   out; the 4 h2 assertions, the h1 check, the play/Visit Our Work link
   checks and the footer-column checks keep) + `layout.test.tsx` (title /
   description / Poppins stylesheet / `lang`).
7. `test/setup.ts` is the Next-minimal jest-dom line (the twin's
   `setup.ts` is the same single line).
8. Plain `<img>` (no `next/image`; static export keeps
   `images: { unoptimized: true }`).
9. `globals.css` keeps the twin's `@theme` tokens (accent, play, yellow,
   counter, ink, body, copyright, card, card-hover) plus the repo's
   `@source` lines and `@custom-variant dark` (parity with the twin; no
   toggle in this template).
10. No deploy config (open decision carried in PIPELINE.md); package name
    `@free-nextjs-templates/axiom`, workspace registered in
    `package-lock.json` (npm-managed repo).

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `apps/axiom` scaffolded from the Next reference app; package
      renamed `@free-nextjs-templates/axiom`; workspace registered in
      `package-lock.json` via `npm install`
- [x] `src/app/layout.tsx` loads Poppins via Google Fonts `<link>`;
      metadata title "Axiom — Creative Agency"
- [x] `src/app/globals.css` `@theme` tokens: `--color-accent: #00a7ff`,
      `--color-play: #0181f5`, `--color-yellow: #ffcb00`,
      `--color-counter: #615cfd`, `--color-ink: #1f1f1f`,
      `--color-body: #727272`, `--color-copyright: #919191`,
      `--color-card: #333333`, `--color-card-hover: #808080`;
      `--font-sans: 'Poppins'`; repo `@source` lines + the twin's
      `@custom-variant dark` KEPT
- [x] Components (one per section, colocated Vitest tests, 100%
      coverage): Header (Pages dropdown + slide-in mobile menu + Escape),
      Hero, VideoBand, Works (4 cards, staggered grid), Services (3
      bordered cards), Brands (6 grayscale marks), Build, Counters,
      Instagram (5 tiles + Visit Our Work band), Footer (Follow Us /
      Links / Address + Component Dock credit), SocialIcons (inline SVGs)
- [x] `src/app/page.tsx` composes all 9 sections in the DOM order above
- [x] All images `https://picsum.photos/seed/axiom-<n>/<w>/<h>` (video
      1600×900, work-1..4 600×520, build 800×600, insta-1..5 400×400);
      no source assets copied; icons from lucide-react + inline-SVG
      socials
- [x] Transparent header; Pages dropdown with the `aria-expanded` toggle;
      Home link `aria-current="page"`; mobile menu closes on close button
      / backdrop / link / Pages item / Say Hi / Escape
- [x] Hero: 50px headline with underlined "Design and Development",
      "Brows Our Products" typo kept 1:1 with yellow underline, purple
      circle + mint triangle shapes
- [x] Video band: 20% left offset on desktop, cover photo, 120px
      `#0181f5` play circle; Works: staggered 2×2 grid, blue hover
      overlays, 2×125px yellow bars, "More Products" outline pill
- [x] Services `#000` with 3 `#333`-bordered icon cards; counters
      `#615cfd` 50px numbers; Instagram 5 tiles + `#00a7ff` "Visit Our
      Work" band; footer `#000` with Follow Us / Links / Address
- [x] Dark-mode `.dark` variants kept from the twin (parity; no toggle)
- [x] `bash scripts/verify-app.sh axiom` passes twice (typecheck + lint +
      vitest 100% coverage + static-export build)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
- [x] ALL THREE TEMPLATES.md "Creative Agency 2 2" rows (lines 373, 1024, 1539) marked `[x]` at bookkeeping time (one recreation covers all
      dup rows)
