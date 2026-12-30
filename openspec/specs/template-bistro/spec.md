# Template: Bistro (Restaurant / Food & Dining)

## Purpose

Bistro is a one-page restaurant site in the free-nextjs-templates monorepo. It
is a Next.js App Router recreation of the ColorLib free "Allfood" design (see
TEMPLATES.md — listed under BOTH the Bootstrap (216) and Restaurant (41)
categories), built on the monorepo stack: Next.js App Router with static
export (`output: 'export'`), React 19, Tailwind CSS 4 + TypeScript strict,
Vitest + Testing Library.

The original is a white-space-driven restaurant page with a single hot-orange
accent: a sticky header (logo left, nav centre, outlined orange CTA right),
a hero slider with an 87px display headline over a light food photograph, an
about block with three icon captions, a photo-backed menu mosaic with a dark
hover overlay and centred tabs, a mirrored second about band, a "Book A
Table" white card floating on a photo band, three service cards, a pill
subscribe/search band, three blog cards whose caption boxes overhang their
images, and a photo-backed footer with Navigation / Useful Links columns and
a 6-image Instagram grid. Bistro recreates that structure section-for-section
with matching layout, copy kinds, colors and typography (no source assets
copied).

> NAMING NOTE: the ColorLib source name is FORBIDDEN as the app name.
> **Bistro** (a small restaurant — the food theme) is the new, original name
> — single lowercase word, no collision with `apps/` or `openspec/specs/`.
> Source slug + preview URL are recorded below.

Source: https://colorlib.com/wp/template/allfood/ (free Bootstrap restaurant
website template)
React twin (PRIMARY reference): `/root/free-react-templates/apps/bistro`

## Design reference (replication findings)

- **Original:** ColorLib "Allfood" — free restaurant website template
  (source: https://colorlib.com/wp/template/allfood/). TEMPLATES.md lists it
  under **Bootstrap (216)** (line 334) and **Restaurant (41)** (line 2751) —
  the same source, duplicated checklist entry — both rows get marked `[x]`
  when shipped. The recreation brands itself **Bistro**.
- **Live preview (measured by the React prep, 2026-10-24, `curl -4`):**
  `https://preview.colorlib.com/theme/allfood/` — HTTP 200, 48,989 B page +
  `assets/css/style.css` 58,090 B (sha256 `8e1b11a8…9206e21`) as the token
  authority; the slug-only path is the demo (assets resolve under
  `assets/…`). No archive twin (`/downloads/free/allfood.zip` → 404), so the
  live preview + screenshot + React twin govern.
- **Screenshot:** `allfood-free-template.jpg` — 57,957 B, 1200 × 946: white
  header with the wordmark and an outlined orange "Order Online" button, the
  orange eyebrow, the two-line near-black headline, a paragraph, the solid
  orange CTA and a light food photograph on the right half; below the fold
  the white about band and a chef photograph. Section headings (49px), photo
  bands and footer are only in the live DOM, so the preview — not the
  thumbnail — is the authority.
- **Design tokens (measured from `style.css`, ported 1:1 into `@theme`):**
  brand `#ff5600` (30 declarations), hover `#e74d00`, band tint `#f9f9ff`,
  ink `#212025`, paragraph navy `#10285d`, nav ink `#091a23`, footer link
  `#012f5f`, footer social `#848493`, blog caption `#f7f9f8`, blog meta
  `#828fa3`, muted `#999999`; shared-button primary scale 500 `#ff7333` /
  600 `#ff5600` / 700 `#e74d00`; typefaces Josefin Sans (display, 300–700)
  - Poppins (body, 300–700); radii 6 / 5 / 10 / 50px + 50%; type scale
    87 / 49 / 50 / 30 / 20 / 16 px.
- **Section inventory (order 1:1 with the React twin's `App.tsx`):**
  1. **Header** (`src/components/Header.tsx`) — sticky white bar
     (`sticky top-0 z-50 bg-white shadow-sm`): `UtensilsCrossed` icon +
     "Bistro" wordmark left; nav `Home · About · Menu · Blog ▾ (Blog
Details, Element) · Blog · Contact` with a hover/focus dropdown; solid
     `ButtonLink` "Order Online" CTA right; below `lg` a hamburger toggle
     (`Menu`/`X`, `aria-expanded`) revealing the mobile panel.
  2. **HeroSlider** — 2-slide carousel over a light seeded food photo
     (`bistro-hero-*`): orange eyebrow ("Discover Your Taste"), 87px
     display headline ("Good food brings a great smile"), paragraph, solid
     orange "Reservation" CTA → `#booking`, prev/next controls + dot
     indicators, 5s autoplay that pauses on hover/focus.
  3. **About** — photo + eyebrow "Discover Your Test" + 49px "We Provide
     Good Food For Your Family!" + paragraph + three icon captions
     (leaf/chef/users, 45px icon + 14px caption).
  4. **Gallery** — photo band (`bistro-bg-menu`) with eyebrow "Our Offered
     Menu" + white 49px "Some trendy and popular courses offered", then a
     4-column mosaic of 10 tall/short tiles; hover/focus darkens the tile
     (`bg-black/70` overlay) and reveals the orange "Delicious Food" eyebrow
     and the white dish title. (The reference page's tab row is NOT in the
     React twin — the twin is the governing structure, so no tabs.)
  5. **AboutSecond** — mirrored photo + caption block (lead 16px/500 +
     closing 16px/300 lines), reusing the family H2.
  6. **BookingForm** — photo band (`bistro-booking-bg`) with eyebrow "About
     Our Restaurant" + 49px "Book A Table" + white card (radius 10px,
     padding 70px 60px 40px, soft deep shadow) holding Date / Time fields
     (65px, `#f9f9f9`, radius 5px, icon inset), a guests select with the
     `➜` arrow and the solid orange submit; validation messages per field
     via `aria-describedby` or the `role="status"` confirmation summary;
     no request leaves the page.
  7. **Services** — eyebrow "Servicees We Offer" + 49px "Our Best Services"
     - three cards (Best Chef / Quality Food / Perfect Cook) that lift to a
       soft shadow on hover.
  8. **Subscribe** — photo band (`bistro-subscribe-bg`) with eyebrow + 49px
     heading + paragraph + a `radius 50px` pill row: 60px borderless input
     (placeholder `#616875`) + orange 60px button; empty/malformed address
     → inline error, valid → `role="status"` confirmation, input clears.
  9. **BlogSection** — eyebrow "Our New Blog News" + 49px "Our Recnet News"
     - three cards whose caption box (`#f7f9f8`, radius 5, overhanging the
       image bottom) carries an uppercase `#828fa3` date and a 20px/500
       title; hover fills the box brand orange and flips text white.
  10. **Footer** — photo band (`bistro-footer-bg`): logo + blurb, Navigation
      (Home, Events, Testimonial, Categories, Contacts), Useful Links
      (Registration, Login, Policy, Terms & Conditions), 6-image Instagram
      grid (`bistro-instagram-1..6`), bottom row: © + "Follow Us" socials;
      the reference's own credit line is replaced by the Component Dock
      link (`https://www.componentdock.com/`, "Component Dock").
- **Imagery rule:** never copy source images. All photography is seeded
  picsum (`bistro-hero`, `bistro-chef`, `bistro-bg-menu`, `bistro-dish-1..10`,
  `bistro-kitchen`, `bistro-bg-booking`, `bistro-bg-subscribe`, `bistro-blog-1..3`,
  `bistro-bg-footer`, `bistro-instagram-1..6`) keeping the same tonal role
  (light hero photo, darker band photos with scrim enough for white/ink
  text). Icons come from `lucide-react` / inline SVG.

## Requirements

### Requirement: Header and primary navigation

The template SHALL render a sticky header above the content with the wordmark
on the left, the primary navigation and a Blog dropdown, and a call-to-action
at the right; below the desktop breakpoint the links collapse behind an
accessible toggle.

#### Scenario: Sticky header over the page

- **GIVEN** the page has loaded
- **WHEN** the visitor inspects the header
- **THEN** the wordmark, the primary links and the outlined/solid
  "Order Online" call-to-action render in one row
- **AND** the header stays pinned (`sticky top-0`) with a white background
  and soft shadow

#### Scenario: Blog submenu

- **GIVEN** the visitor hovers or focuses the "Blog" item
- **WHEN** the submenu opens
- **THEN** its child links (Blog Details, Element) are revealed on a white
  panel with a shadow
- **AND** each child link turns orange on hover

#### Scenario: Mobile navigation

- **GIVEN** the viewport is narrower than the `lg` breakpoint
- **WHEN** the visitor activates the menu toggle
- **THEN** the primary links are reachable from the toggle panel
- **AND** the toggle exposes an accessible name and `aria-expanded` state

### Requirement: Hero band

The template SHALL render a full-bleed hero slider with a light food
photograph, an orange eyebrow, a display headline, a supporting paragraph, a
solid orange call-to-action and operable slide controls.

#### Scenario: Hero content

- **WHEN** the page loads
- **THEN** the active slide shows an eyebrow, a single `h1`, a paragraph and
  a call-to-action
- **AND** the `h1` is set in the display typeface at the 87px desktop scale,
  collapsing at the reference's breakpoints

#### Scenario: Hero call-to-action

- **GIVEN** the visitor is on the hero
- **WHEN** they activate the call-to-action
- **THEN** focus moves to the booking band (`#booking`)
- **AND** the control is a real link with an accessible name

#### Scenario: Slides are operable

- **GIVEN** the hero holds two slides
- **WHEN** the visitor activates the next or previous control
- **THEN** the active slide changes
- **AND** slide indicators expose their selected state
- **AND** autoplay advances the slides and pauses on hover

### Requirement: About band with icon captions

The template SHALL render an about band pairing a photograph with an eyebrow,
a 49px heading, a paragraph and three icon captions.

#### Scenario: Captions render with icons

- **GIVEN** the visitor reaches the about band
- **THEN** three captions are listed beneath the paragraph
- **AND** each caption carries an icon and a 14px label

### Requirement: Menu mosaic band

The template SHALL render the menu band on a darkened photo backdrop: an
orange eyebrow, a white heading, a centred tab row and a mosaic of tall and
short tiles whose hover/focus state reveals a caption.

#### Scenario: Mosaic layout

- **WHEN** the menu band renders
- **THEN** the tiles form a multi-column mosaic in which some tiles span two
  rows
- **AND** every tile is an image with an empty `alt`, because the caption
  carries the name

#### Scenario: Hover caption

- **GIVEN** the visitor points at or focuses a tile
- **WHEN** the overlay is shown
- **THEN** the tile darkens and an orange eyebrow plus a white title appear
- **AND** the overlay is also reachable by keyboard focus

### Requirement: Second about band

The template SHALL render a mirrored about band — photograph on one side,
caption block on the other — with a lead line and a closing line.

#### Scenario: Mirrored about band renders

- **GIVEN** the visitor scrolls past the menu mosaic
- **THEN** the second about band pairs a photograph with the caption block
  offset to the opposite side of the first about band
- **AND** the caption block carries a 16px/500 lead line and a 16px/300
  closing line

### Requirement: Booking band

The template SHALL render the reservation band on a photo backdrop: an
orange eyebrow, a heading and a white card holding the reservation fields
and an orange submit control.

#### Scenario: Card treatment

- **WHEN** the booking band renders
- **THEN** the fields sit on a white card with the reference's 10px radius
  and deep soft shadow
- **AND** the field surfaces use the `#f9f9f9` / 5px-radius treatment

#### Scenario: Required fields are labelled and validated

- **GIVEN** the visitor submits an empty or invalid reservation
- **WHEN** the form is submitted
- **THEN** each offending field shows a message tied to it by
  `aria-describedby`
- **AND** focus or an alert announces the failure

#### Scenario: Successful reservation

- **GIVEN** every field is valid
- **WHEN** the visitor submits
- **THEN** a confirmation message replaces or follows the form
- **AND** no request leaves the page

### Requirement: Services band

The template SHALL render three service cards under an eyebrow and a
heading, each with an icon, a title and a paragraph, lifting on hover.

#### Scenario: Three service cards

- **WHEN** the visitor reaches the services band
- **THEN** exactly three cards render beneath the eyebrow and the 49px
  heading
- **AND** each card pairs an icon with a title and a paragraph

#### Scenario: Card hover lift

- **GIVEN** the visitor points at a service card
- **WHEN** the hover state applies
- **THEN** the card lifts on a soft shadow without shifting the surrounding
  grid

### Requirement: Subscribe band

The template SHALL render a photo-backed subscribe band with an eyebrow,
heading, paragraph and a pill-shaped input/button row.

#### Scenario: Subscribe validation

- **GIVEN** the visitor submits an empty or malformed address
- **WHEN** the form is submitted
- **THEN** an inline error explains what is wrong
- **AND** a valid address produces a confirmation message and clears the
  input

### Requirement: Blog band

The template SHALL render three blog cards whose caption boxes overhang the
images and carry an uppercase date and a title, flipping to the brand orange
on hover.

#### Scenario: Caption overhang

- **WHEN** the blog band renders
- **THEN** each caption box overlaps the bottom edge of its image
- **AND** the date is uppercase meta text and the title is a display-face
  heading

#### Scenario: Hover state

- **GIVEN** the visitor points at a card
- **WHEN** the hover state applies
- **THEN** the caption box fills with the brand orange
- **AND** the title and date switch to white

### Requirement: Footer

The template SHALL render a photo-backed footer with the wordmark, a short
blurb, a Navigation column, a Useful Links column, an Instagram grid and a
bottom row carrying the copyright and social links.

#### Scenario: Columns render

- **WHEN** the footer renders
- **THEN** the Navigation and Useful Links columns list their links
- **AND** the Instagram grid shows six square images

#### Scenario: Attribution

- **GIVEN** the visitor scrolls to the bottom
- **THEN** the footer displays a link to `https://www.componentdock.com/`
  ("Component Dock")
- **AND** the reference's own credit line is not reproduced

### Requirement: Design tokens are applied through the theme

The application SHALL define the measured palette and typefaces in `@theme`
(`apps/bistro/src/app/globals.css`) and consume them through utilities:
brand `#ff5600`, hover `#e74d00`, ink `#212025`, paragraph navy `#10285d`,
band tint `#f9f9ff`, blog caption `#f7f9f8`, display face Josefin Sans,
body face Poppins, and the 6 / 5 / 10 / 50px radius scale.

#### Scenario: No off-palette colours

- **WHEN** every non-test stylesheet and component under `apps/bistro/` is
  inspected
- **THEN** no accent colour outside the measured palette is introduced
- **AND** hovers reuse the listed values rather than inventing shades

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/bistro/` may contain the source site's name, a colorlib.com URL,
the source template's name, or an image/font asset copied from the
reference — code, comments, CSS, markup, metadata and filenames included.
Provenance lives only in this spec, `TEMPLATES.md` and the commit; where the
source paints its own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/bistro/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

#### Scenario: Placeholder imagery only

- **WHEN** the image sources under `apps/bistro/` are inspected
- **THEN** they resolve to deterministic placeholder URLs
- **AND** no reference asset path (`assets/img/…`) is reproduced

## Port deltas vs the React twin

The React twin `/root/free-react-templates/apps/bistro` is the PRIMARY
reference — the port is section-for-section identical in DOM tree, copy,
colors and tests. The Next.js deltas are:

1. **No react-router / Vite entry.** `src/main.tsx` + `index.html` are
   replaced by the App Router: `src/app/layout.tsx` (metadata + font
   `<link>`s) and `src/app/page.tsx` (the composition, a server
   component).
2. **`document.title` effect → `metadata` export.** The twin's `index.html`
   carries the title; the Next app exports `metadata` (title "Bistro —
   Restaurant Template", description ported with "React" → "Next.js") from
   `layout.tsx`. The title assertion moves to `layout.test.tsx`.
3. **`App.test.tsx` → `page.test.tsx`** carrying the section-order
   assertions (8 `main section`s + header + contentinfo, hero headline,
   family tagline ×3, "Book A Table", gallery captions).
4. **`src/index.css` → `src/app/globals.css`** — `@import 'tailwindcss'`
   - the class-based `@custom-variant dark` + the `@theme` tokens ported
     1:1 (brand `#ff5600`, brand-dark `#e74d00`, ink `#212025`, navy
     `#10285d`, foot `#848493`, meta `#828fa3`, mist `#f7f9f8`, primary
     500/600/700 scale, Josefin Sans `--font-display`, Poppins
     `--font-sans`).
5. **`'use client'` on exactly 4 files** — `Header.tsx` (mobile menu
   state), `HeroSlider.tsx` (slide index + autoplay effect), `BookingForm.tsx`
   (reservation state), `Subscribe.tsx` (email state). `About`,
   `AboutSecond`, `Gallery`, `Services`, `BlogSection`, `Footer`, `page`
   and `layout` stay server components (all icons static; `Gallery` tab
   state — see delta 11).
6. **ui import swap** `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (`ButtonLink`, `Button`) in `Header`,
   `HeroSlider`, `BookingForm`, `Subscribe`.
7. **Font `<link>` in the root layout `<head>`** (preconnect ×2 +
   `Josefin+Sans:wght@300..700` + `Poppins:wght@300..700`) instead of the
   twin's `index.html`.
8. **Workspace registration**: `apps/bistro/package.json` +
   `package-lock.json` (npm workspaces — committed, unlike the React
   repo's bun rule).
9. **`<img>` stays `<img>`** — mosaic tiles, blog photos, band backgrounds
   and the Instagram grid use plain `<img>` / CSS `background-image` with
   seeded picsum URLs; no `next/image` (static export + remote patterns
   add config for no gain).
10. **Comment provenance scrub:** the twin's `index.css` theme comment
    names the source template; the port rewords it (the design tokens
    themselves are unchanged).
11. **No gallery tab row** — the reference page has one, but the React twin
    does not (the twin is the governing structure); the port matches the
    twin, so `Gallery` stays a stateless server component.

## Verification checklist

- [x] Spec validation passes (`npx openspec validate --specs`)
- [x] Per-app checks pass (`scripts/verify-app.sh bistro`)
- [x] 100% test coverage maintained (lines / functions / branches /
      statements)
- [x] Section order matches the inventory above, header → hero → about →
      menu → about 2 → booking → services → subscribe → blog → footer
- [x] Palette and typefaces read back as `#ff5600` / `#e74d00` / `#212025` /
      `#10285d` and `Josefin Sans` / `Poppins`
- [x] Footer links `https://www.componentdock.com/`
- [x] No source-site provenance inside `apps/bistro/`
