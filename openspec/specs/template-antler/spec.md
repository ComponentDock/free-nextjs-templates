# Template: Antler (Blog Template)

## Purpose

Antler is a single-page personal-blog template in the free-nextjs-templates
monorepo. It is a Next.js App Router recreation of the ColorLib free "Moose"
website template design (see TEMPLATES.md), built under a different name with
the monorepo stack: Next.js App Router with static export + React 19 + Tailwind
CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Moose" — a minimalist personal blog / digital-news
  theme (source: https://colorlib.com/wp/template/moose/).
- **Live preview analyzed:** https://preview.colorlib.com/theme/moose/ —
  a subtle white navbar (lowercase wordmark left, Home / Articles / About /
  Contact right), a white hero dominated by a HUGE 16vw wordmark (mid-word
  span rendered as a hollow outline), a two-line intro (headline left, small
  author card right), 6 full-width alternating blog rows (image left / text
  right on white, image right / text left on a dark `#313b44` band), a
  centered "View all articles" link, a light-gray newsletter band, a dark
  3-column footer, and a black copyright bar.
- **Screenshot:** `moose-colorlib-template.jpg` (preview image in
  TEMPLATES.md) — clean minimalist personal blog on white; giant outlined
  wordmark hero; alternating white/dark full-width article rows with
  circular avatars; light-grey newsletter band with fused input + button;
  near-black footer with Info links and contact block.
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/antler`
  — already implemented this design faithfully; ported section-for-section.
- **Visual design:** minimalist personal blog on white. Navbar transparent
  over the hero on desktop (black wordmark, hairline `border-left` link
  separators, active item slate blue `#588da8`, hover ink `#313b44`); solid
  black navbar with white links and a "Menu" burger on mobile. Hero (white):
  giant wordmark "A**nt**ler" — 16vw, weight 900, ink `#313b44`, with the
  "nt" span hollowed (`color: transparent` + 1px `-webkit-text-stroke`).
  Blog rows alternate white (image LEFT) and ink `#313b44` (image RIGHT,
  `md:order-last`), meta links `#588da8`, 45px/800 titles, circular 60px
  avatars with an uppercase slate-blue role line. Newsletter band
  `#f8f9fa`: 50px email input (1px `#313b44` border, radius
  `5px 0 0 5px`, `#588da8` text) fused with a Subscribe button (ink
  `#313b44`, radius `0 5px 5px 0`). Footer `#141b25` with 3 columns
  (logo + blurb + three 40px `#588da8` social circles, "Info" links with
  chevron-right icons, "Have a Questions?" contact list) over a black
  copyright bar. The demo brands itself "Moose"; the recreation uses the
  NEW name **Antler**.

- **Structure (1:1, section order from the twin):**
  1. `header` (`bg-black lg:bg-transparent`) — lowercase brand "antler" →
     `#top` (white on mobile, ink on desktop, accent hover); desktop
     `nav aria-label="Main"` with 4 links (Home / Articles / About /
     Contact), hairline `border-l border-black/10` separators, weight 500,
     Home marked `aria-current="page"` in accent; mobile "Menu" burger
     (`aria-expanded`, Open/Close menu labels, lucide `Menu` icon) toggling
     a `nav aria-label="Mobile"` list of white links that closes on link
     click or on pressing the burger again.
  2. **Hero** `section aria-label="Intro"` `bg-white` — centered
     `text-[16vw] font-black` wordmark with the hollow "nt" span
     (`text-stroke-ink`), then a `lg:grid-cols-12` row: left `lg:col-span-8`
     light-weight h2 headline + 18px intro paragraph; right `lg:col-span-4`
     author card (70px circular picsum avatar, bold name, short bio).
  3. **BlogList** `section aria-label="Articles"` — six full-width
     `article` rows (`mb-20 grid md:grid-cols-2`), alternating
     `bg-white` / `bg-ink` (`#313b44`); dark rows flip the image column
     with `md:order-last`; each row: 800×600 picsum cover (`h-64` mobile,
     `md:h-full`), meta line (calendar date, user author, message-circle
     comment count — 12px uppercase accent), 45px/800 title link (white on
     dark rows), author block (60px circular avatar, bold name, uppercase
     accent role); then a centered "View all articles" link (2xl,
     weight 500, ink → accent hover) with a chevron-right icon.
  4. **Newsletter** `section aria-labelledby="newsletter-heading"`
     `bg-soft` — centered h2 "Subscribe to our Newsletter" + `noValidate`
     form: sr-only labelled email input fused to a `Button` (`size="lg"`,
     ink `bg-primary-600`, right-rounded 5px) → invalid input shows
     `role="alert"` error + `aria-invalid` + `aria-describedby`; valid
     input shows `role="status"` success and clears the field; a later
     valid submit recovers from the error state.
  5. **Footer** `footer` (`bg-footer` `#141b25`) — 3 columns: brand
     "Antler" + blurb + 3 social circle links (inline-SVG twitter /
     facebook / instagram, `bg-accent`); "Info" links (Blog / Career /
     Team / Team, chevron-right icons, white/90 → accent hover);
     "Have a Questions?" contact list (map-pin address, phone, mail) with
     accent icons; black copyright bar "Copyright © <year> All rights
     reserved | This template is made with ♥ by Antler" (build-time year);
     then the Component Dock credit line linking
     `https://www.componentdock.com/`.

- **Design tokens extracted from the twin's `src/index.css` `@theme`:**
  - Accent slate blue **`#588da8`** (meta links, active nav item, role
    text, social circle bg, subscribe input text + focus border).
  - Ink dark slate **`#313b44`** (wordmark, blog titles, dark rows,
    Subscribe button, nav hover) — also the `primary` scale base so shared
    `Button` (`bg-primary-600`) renders the ink button; 700 `#262d34` is
    the darker hover shade.
  - Footer bg **`#141b25`** · copyright bar / mobile navbar **`#000`** ·
    light band **`#f8f9fa`** · body text **`#212529`** (weight 400
    default, lh 1.7).
  - Custom utility `.text-stroke-ink` — `-webkit-text-stroke: 1px
#313b44` + `color: transparent` for the hollow wordmark span.
  - Font: **Poppins** 200–900 via Google Fonts `<link>`; `--font-sans`.

- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/antler-<n>/<w>/<h>` — 6 covers `antler-1,2,3,5,6,7`
  mirroring the source's skipped image_4, 4 distinct avatars
  `antler-a1..a4`, 1 hero avatar `antler-hero-avatar`); icons →
  lucide-react (menu, calendar, user, message-circle, chevron-right,
  heart, map-pin, phone, mail) with brand socials as inline SVG; Poppins
  via Google Fonts `<link>` in the root layout; no assets copied; all
  `href="#top"` anchors stay plain `<a>` (no router); no carousel or
  scroll animations (static page).

Antler lives in `apps/antler` and uses shared components from `packages/ui`
(Button, cn).

## Requirements

### Requirement: Header navigation

The system SHALL render a header with a lowercase wordmark, a desktop
navigation menu, and a mobile menu toggle that expands and collapses the
links.

#### Scenario: Header content

- **GIVEN** the Antler page is rendered
- **WHEN** the header is displayed
- **THEN** the brand link "antler" SHALL be shown on the left, pointing at
  `#top`
- **AND** the desktop nav (aria-label "Main") SHALL show the links Home,
  Articles, About, and Contact with hairline left separators
- **AND** the Home link SHALL be marked as the active section with
  `aria-current="page"` in the accent color
- **AND** the header SHALL be solid black on mobile and transparent over
  the hero on desktop

#### Scenario: Mobile menu

- **GIVEN** the header is rendered
- **WHEN** the user presses the "Menu" burger
- **THEN** `aria-expanded` SHALL become true and a `nav aria-label="Mobile"`
  list of the same links SHALL appear
- **AND** pressing the burger again or choosing a link SHALL close it

### Requirement: Hero with giant wordmark and author card

The system SHALL render a white hero with a huge outlined-part wordmark, an
intro headline and paragraph, and a small author card.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** an h1 wordmark "Antler" SHALL be shown at very large size
  (16vw, weight 900, ink `#313b44`) centered
- **AND** a mid-word two-letter span of the wordmark SHALL be hollow
  (transparent fill with a 1px ink text stroke)
- **AND** below it a light-weight h2 intro headline and an intro paragraph
  SHALL be shown on the left (8 of 12 columns on large screens)
- **AND** an author card SHALL be shown on the right with a 70px circular
  photo, the author name in bold ink, and a short bio

### Requirement: Alternating blog list

The system SHALL render six full-width blog rows alternating between a white
variant (image left) and a dark ink variant (image right), followed by a
centered "View all articles" link.

#### Scenario: Blog rows content

- **GIVEN** the page is rendered
- **WHEN** the blog list section is displayed
- **THEN** six `article` rows SHALL be shown, each split into a cover image
  column and a text column
- **AND** the rows SHALL alternate: white rows with the image on the LEFT,
  dark rows (`bg-ink` `#313b44`) with the image on the RIGHT
  (`md:order-last`)
- **AND** each row SHALL show meta (date, author, comment count — 12px
  uppercase accent), a large title, and an author block (60px circular
  avatar, name, uppercase accent role)
- **AND** on dark rows the title and author name SHALL be white
- **AND** after the rows a centered "View all articles" link with a
  chevron-right icon SHALL be shown

#### Scenario: Post content

- **GIVEN** the blog list is displayed
- **WHEN** the six posts are rendered in order
- **THEN** each post SHALL show its own date, author, comment count, title,
  cover image alt text and role from the data set

### Requirement: Newsletter band

The system SHALL render a light-grey newsletter band with a heading and a
subscribe form whose input and button are fused into one rounded unit.

#### Scenario: Valid submission

- **GIVEN** the newsletter section is displayed
- **WHEN** the user enters a valid email and presses Subscribe
- **THEN** a success message SHALL be shown (`role="status"`) and the input
  SHALL be cleared

#### Scenario: Invalid submission

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an invalid email
- **THEN** a validation error SHALL be shown (`role="alert"`), the input
  SHALL be marked `aria-invalid`, and no success message SHALL appear

#### Scenario: Error recovery

- **GIVEN** the newsletter form has shown a validation error
- **WHEN** the user replaces the value with a valid email and submits
- **THEN** the error SHALL disappear and the success message SHALL appear

### Requirement: Footer

The system SHALL render a dark 3-column footer (brand + socials, Info links,
contact block) and a black copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL have a dark background `#141b25` with white text
- **AND** the first column SHALL show the "Antler" heading, a blurb, and
  three circular accent-colored social links (Twitter, Facebook, Instagram)
  with inline-SVG brand icons
- **AND** the second column SHALL show the heading "Info" with the links
  Blog, Career, Team, and Team, each with a chevron-right icon
- **AND** the third column SHALL show "Have a Questions?" with an address,
  a phone number, and an email, each with an accent icon
- **AND** a black bar SHALL show "Copyright © <year> All rights reserved |
  This template is made with ♥ by Antler"

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main
and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Antler app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header in the banner landmark, the
  hero, blog list, and newsletter sections in the main landmark, and the
  footer in the contentinfo landmark
- **AND** the section regions SHALL appear in the order Intro, Articles,
  Subscribe to our Newsletter
- **AND** the document title SHALL be "Antler — Blog Template"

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
`apps/antler/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/antler/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Antler — Blog Template", description from
   the twin's `index.html` with "React" → "Next.js"); asserted by
   `layout.test.tsx` instead of `App.test.tsx`'s `document.title`.
2. `index.html` Google Fonts `<link>` (Poppins 200–900) → root layout
   `<head>`; `layout.test.tsx` asserts the stylesheet link.
3. Vite `src/index.css` → `src/app/globals.css` with `@import 'tailwindcss'`
   - `@source` for the app root and `packages/ui/src`, the twin's
     `@custom-variant dark`, `@theme` tokens 1:1 (accent `#588da8`, ink
     `#313b44`, soft `#f8f9fa`, footer `#141b25`, the primary scale, Poppins
     `--font-sans`), the `@layer base` body rule and the `.text-stroke-ink`
     utility from `@layer utilities`.
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → `header` (Navbar) → `main` (Hero,
   BlogList, Newsletter) → `Footer`. All `href="#top"` anchors stay plain
   `<a>` (no router).
5. `'use client'` on exactly 2 files — `Navbar` (menu state) and
   `Newsletter` (form state); `page`, `layout`, `Hero`, `BlogList`,
   `Footer`, `BrandIcon` stay server components (footer year at build
   time).
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button` in
   `Newsletter`, `cn` in `Navbar` and `BlogList`).
7. Tests: `App.test.tsx` splits into `layout.test.tsx` (metadata + Poppins
   stylesheet + lang) and `page.test.tsx` (composition/region-order
   assertions plus a shell-class check); the 5 component test files port
   1:1 (`Navbar`, `Hero`, `BlogList`, `Newsletter`, `Footer`).
8. Build gate: `npm run build` runs `next build` with static export
   (`output: 'export'`), verified by `scripts/verify-app.sh antler`.
9. Package name `@free-react-templates/antler` →
   `@free-nextjs-templates/antler`; no react-router anywhere.
10. Static export constraints: no server-only APIs, no dynamic routes;
    images are plain `<img>` with `images.unoptimized: true`.

## Verification checklist

- [ ] `npx openspec validate --specs` passes for this spec
- [ ] App typechecks (`npx tsc --noEmit`)
- [ ] Lint clean (`npx eslint .` → 0 errors)
- [ ] Tests at 100% coverage (lines/functions/branches/statements) for the app
- [ ] Build succeeds (`npm run build -w @free-nextjs-templates/antler`,
      static export produces `out/index.html`)
- [ ] Section order matches the React twin 1:1 (Navbar → Hero → BlogList →
      Newsletter → Footer)
- [ ] Design tokens from the twin used in `@theme` (accent #588da8, ink
      #313b44, soft #f8f9fa, footer #141b25, primary scale, Poppins)
- [ ] Hero: wordmark "Antler" 16vw/900/ink with a hollow mid-word 2-letter
      span (1px stroke), light intro headline + paragraph left, 70px
      circular avatar author card right
- [ ] Blog list: 6 alternating rows (white/image-left, ink/image-right via
      `md:order-last`), meta + 45px/800 titles (white on dark rows) +
      author block; centered "View all articles" + chevron
- [ ] Newsletter: fused input (radius 5px 0 0 5px, border ink) + Subscribe
      button (bg ink, radius 0 5px 5px 0), alert/status/error-recovery
      states
- [ ] Footer: `#141b25`, brand + blurb + 3 accent social circles, "Info"
      chevron links, contact block, black copyright bar "made with ♥ by
      Antler" + Component Dock credit
- [ ] Placeholder images seeded (`picsum.photos/seed/antler-<n>/<w>/<h>`);
      no copied assets; Poppins via Google Fonts `<link>`
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] `TEMPLATES.md` Moose row (line 278) marked `[x]` after bookkeeping
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
