# Template: Pulp (Beauty — Magazine Editorial)

## Purpose

Pulp is a single-page magazine/fashion editorial template in the
free-nextjs-templates monorepo. It is the Next.js recreation of the ColorLib
free "Erase" design (see TEMPLATES.md — the Erase row, first unchecked item
at claim time), built under the monorepo stack: Next.js App Router + React 19
+ Tailwind CSS 4 + TypeScript, statically exported (`output: 'export'`).

The original is a bold editorial magazine landing page: a transparent header
with hamburger over a full-height hero dominated by a giant image-filled
"PULP" wordmark ("Magazine" eyebrow above, "UK Edition" below), followed by
an edge-to-edge list of eleven alternating image/text article rows (author
avatar chip + headline + excerpt + pill "Read more" button, with every few
rows inverted onto a dark #212121 band with a circular image on the right),
and a dark four-widget footer (brand + social circles, Recent Blog, Site
Links, Have a Questions?). Pulp recreates that structure section-for-section
with matching layout, colors, typography, and content types (no ColorLib
assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Erase" — free Bootstrap 4 magazine/fashion editorial
  website template (source: https://colorlib.com/wp/template/erase/).
  New name: **pulp** (print-magazine "pulp"; single word, no collision with
  `ls apps/` or existing spec folders). React twin: `apps/pulp` in
  free-react-templates — the PRIMARY reference for this port.
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/erase/`
  (HTTP 200, ~30KB) + stylesheets `css/style.css` (~61KB — Bootstrap 4.3.1
  base vars + custom template styles), `css/icomoon.css` icon font
  (Twitter/Facebook/Instagram, calendar/person/chat, map/phone/envelope,
  arrow-forward), plus owl.carousel, animate, aos, magnific-popup, ionicons.
  Fonts: **Poppins** (100–700) and **Abril Fatface** (400) served via
  Cloudflare `cf-fonts` `@font-face` blocks inline in the head — in the
  recreation load them from Google Fonts `<link>` in the root layout. The
  TEMPLATES.md screenshot (`erase-free-template.jpg`, 1200×946) confirms the
  visual design: deep olive/dark hero background, giant high-contrast serif
  wordmark letters filled with a watercolor/multicolor image texture, small
  uppercase letter-spaced "MAGAZINE" label top-left and "UK EDITION"
  bottom-right, logo top-left + hamburger top-right; below, a split article
  card — dark portrait photo left, white content right with circular avatar
  + "Jamie Jonson" + "FASHION.COM" + headline + "Read more" pill.
- **Section order (1:1):** header (absolute, transparent, over the hero) →
  fullscreen overlay menu (opened by the hamburger; near-black
  `rgba(0,0,0,0.99)`, scale-in reveal, big display logo + Home/About/Blog/
  Contact links, active link gold `#f8b500`, morphing-X close) → full-height
  hero (`#home`: photo background + 20s background-color cycle
  `#69779b → #f8b500 → #212121 → #064acb → #69779b`, "Magazine" eyebrow,
  giant Abril Fatface "Pulp" wordmark filled with a picsum texture via
  `background-clip: text`, "UK Edition" below) → edge-to-edge editorial list
  (`#editorial`, 11 full-width rows: image half + text half with 60px
  circular avatar chip ("Jamie Jonson" / "fashion.com"), 50px headline
  link, excerpt, pill "Read more" + ArrowRight; rows 3 and 10 inverted on
  #212121 with the image flipped right as a 400px circle) → dark footer
  (`#contact`, bg #212121, 4 widgets: brand + blurb + 3 social circles
  (Twitter/Facebook/Instagram inline SVG), Recent Blog ×2 entries with
  calendar/person/chat meta, Site Links Home/About/Model/Services/Blog,
  Have a Questions? address/phone/email rows) + bottom bar credit.
- **Design tokens extracted from `css/style.css` (Bootstrap 4.3.1 base +
  custom):**
  - Fonts: **"Abril Fatface", cursive** display — hero wordmark, overlay
    logo, footer logo; **"Poppins", Arial, sans-serif** body (18px /
    line-height 1.8). Google Fonts `<link>` in the root layout.
  - Brand blue-gray: **#69779b** — read-more pill bg/border, link color,
    active-nav underline, Recent Blog hover, hero cycle stop 1.
  - Gold: **#f8b500** — active overlay-menu link text; hero cycle stop 2.
  - Dark: **#212121** — inverted rows, footer bg, hero cycle stop 3; deep
    blue **#064acb** — hero cycle stop 4.
  - Neutrals: body copy `rgba(0,0,0,0.5)`, headings `#000`, white on dark;
    footer text `rgba(255,255,255,0.7/0.8)`, social circle bg
    `rgba(255,255,255,0.05)`.
  - Buttons: pill `border-radius: 30px`, bg/border #69779b, white text,
    hover = transparent bg + #69779b text; arrow icon after label.
  - Sections: editorial list edge-to-edge (no vertical padding); hero
    full-height; footer padding generous.
  - Micro-copy style: uppercase + wide letter-spacing (5–20px) for
    eyebrows/labels/nav — the signature editorial detail.
- **Recreation decisions:** header = absolute transparent bar over the hero
  (Poppins uppercase logo "Pulp" + tagline + hamburger right); hamburger →
  fullscreen overlay menu (near-black with faint picsum bg photo + overlay,
  scale-in animation, big Abril Fatface logo + uppercase letter-spaced links
  Home/About/Blog/Contact, active link gold #f8b500, close = morphing X);
  hero = full-height, giant "Pulp" wordmark filled by a picsum texture
  (bg-clip text), "Magazine" eyebrow + "UK Edition" label, animated
  background-color cycle (keyframes in globals.css); editorial list = 11
  alternating rows, rows 3 and 10 inverted on #212121 with a 400px circular
  image right; footer = #212121, 4 widgets + bottom bar credit; images
  picsum-seeded (`picsum.photos/seed/pulp-*/w/h`); fonts Poppins + Abril
  Fatface via Google Fonts `<link>`; icons lucide-react + inline-SVG brand
  icons.

### Next.js port deltas (vs the React twin)

- `document.title = 'Pulp — Magazine'` effect → `metadata` export in
  `src/app/layout.tsx` (static export has no runtime title effect).
- Menu open/close state lives in a client wrapper (`Menu`, `'use client'`)
  that renders the Header + NavOverlay pair; `src/app/page.tsx` stays a
  server component composing skip link → `Menu` → `main#main` (Hero +
  EditorialList) → Footer.
- Anchor links stay plain `<a href="#...">` (same-page fragments — no
  router involvement); Vite `index.css` → `src/app/globals.css` with
  `@source` pointing at the app root and `packages/ui/src`.
- Static export: no server-only APIs, no dynamic routes; prerender runs the
  client initializer on the server where needed (none here — menu state is
  plain `useState(false)`).

Pulp lives in `apps/pulp` and uses shared components from `packages/ui`
(Button, ButtonLink, Card, cn).

## Requirements

### Requirement: Fullscreen navigation overlay

The system SHALL render a fullscreen overlay menu opened from a hamburger
control, with the site logo, primary links, and a close control.

#### Scenario: Opening the menu

- **GIVEN** the Pulp page is rendered
- **WHEN** the user activates the hamburger control in the header
- **THEN** a near-black (rgba(0,0,0,0.99)) fullscreen overlay SHALL appear
  with a scale-in animation
- **AND** it SHALL show the site name "Pulp" in the Abril Fatface display
  font (large, uppercase, white)
- **AND** it SHALL show the links Home, About, Blog, and Contact in white
  uppercase letter-spaced text

#### Scenario: Active and hover states

- **GIVEN** the overlay menu is open
- **WHEN** a link is the current/active one
- **THEN** its text SHALL be gold (#f8b500)
- **AND** when the user hovers or focuses any link, an underline SHALL
  animate in

#### Scenario: Closing the menu

- **GIVEN** the overlay menu is open
- **WHEN** the user activates the close control
- **THEN** the overlay SHALL close

### Requirement: Header bar

The system SHALL render a transparent header fixed over the hero with a logo,
a tagline, and the hamburger control.

#### Scenario: Header content

- **GIVEN** the Pulp page is rendered
- **WHEN** the header is displayed at the top of the page
- **THEN** it SHALL be transparent and absolutely positioned over the hero
- **AND** it SHALL show the site name "Pulp" in uppercase white Poppins text
  with wide letter-spacing
- **AND** it SHALL show a small uppercase tagline beneath the logo
- **AND** it SHALL show the hamburger control on the right

### Requirement: Hero section

The system SHALL render a full-height hero with a giant image-filled
wordmark and letter-spaced magazine labels.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL be full-height with a photographic background and an
  animated background color cycle
- **AND** it SHALL show the small uppercase label "Magazine" above the
  wordmark
- **AND** it SHALL show the wordmark "Pulp" in the Abril Fatface display font
  at a very large size, uppercase, with its letters filled by a background
  image (background-clip text effect)
- **AND** it SHALL show the small uppercase label "UK Edition" below the
  wordmark

### Requirement: Editorial article list

The system SHALL render an edge-to-edge list of alternating article rows,
each with an image half and a text half containing an author chip, headline,
excerpt, and read-more button.

#### Scenario: Article row content

- **GIVEN** the page is rendered
- **WHEN** the editorial list section is displayed
- **THEN** it SHALL show eleven full-width article rows, each with a
  full-height image on one side and text on the other
- **AND** each text side SHALL show a circular author avatar (60px) with the
  name "Jamie Jonson" and a small uppercase source label (e.g. "fashion.com")
- **AND** each text side SHALL show a large black headline link (e.g. "Make
  Peace With Your Broken Pieces"), a supporting paragraph, and a pill "Read
  more" button with an arrow icon

#### Scenario: Read-more button style

- **GIVEN** an article row is displayed
- **WHEN** the "Read more" button is shown
- **THEN** it SHALL be a pill (fully rounded) with a blue-gray (#69779b)
  background, white text, and an arrow icon
- **AND** on hover its background SHALL become transparent and the text
  SHALL turn #69779b

#### Scenario: Dark inverted rows

- **GIVEN** the editorial list is displayed
- **WHEN** the third and tenth rows are rendered
- **THEN** those rows SHALL have a dark (#212121) background with white
  headline and light text
- **AND** their images SHALL appear on the right as 400px circles

### Requirement: Footer

The system SHALL render a dark footer with brand, social links, recent blog
entries, site links, and contact information.

#### Scenario: Footer widgets

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL have a dark (#212121) background
- **AND** it SHALL show a brand column with the site name, a short
  description, and three circular social buttons (Twitter, Facebook,
  Instagram)
- **AND** it SHALL show a "Recent Blog" column with two entries, each with a
  thumbnail, a title link, and meta (date, author, comment count)
- **AND** it SHALL show a "Site Links" column with the links Home, About,
  Model, Services, and Blog
- **AND** it SHALL show a "Have a Questions?" column with address, phone, and
  email rows
- **AND** the bottom bar SHALL carry the repo-standard footer credit

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Pulp app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose header, hero, editorial list, and footer
  inside the main landmark in the original's order
- **AND** the document title SHALL be "Pulp — Magazine" (via the `metadata`
  export of the root layout)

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
`apps/pulp/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/pulp/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npm run spec:validate` passes.
- [ ] `bash scripts/verify-app.sh pulp` passes: typecheck → lint → vitest
      (100% coverage) → build (static export produces `apps/pulp/out/`).
- [ ] Section order matches the original 1:1 (header → hero → editorial
      list (11 rows) → footer).
- [ ] Design tokens applied: brand blue-gray #69779b (read-more pills,
      active menu underline, Recent Blog hover), gold #f8b500 (active menu
      link), dark #212121 (inverted rows, footer bg), Abril Fatface
      (wordmark, menu logo, footer logo) + Poppins (body/header/nav),
      uppercase letter-spaced micro-labels.
- [ ] Header is transparent over the hero with logo + tagline + hamburger;
      hamburger opens the fullscreen near-black overlay menu (scale-in) with
      Home/About/Blog/Contact, gold active link, and a close control.
- [ ] Hero is full-height with the giant image-filled "Pulp" wordmark
      (background-clip text), "Magazine" / "UK Edition" labels, and the
      animated background-color cycle.
- [ ] Editorial list renders 11 alternating rows with 60px circular avatar
      chips, black headlines, excerpts, and pill "Read more" buttons; rows 3
      and 10 are dark with the image flipped to the right as a 400px circle.
- [ ] Footer: 4 widgets (brand + 3 social circles, Recent Blog ×2 with
      date/author/comments meta, Site Links, Have a Questions? contact rows)
      + bottom bar with repo-standard credit.
- [ ] All images are picsum-seeded placeholders (no ColorLib assets).
- [ ] Document title "Pulp — Magazine" comes from the `metadata` export.
- [ ] PR description records source template (Erase), preview URL, tokens,
      and renames.
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR