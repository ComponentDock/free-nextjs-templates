# Template: Bullion (Crypto News Magazine Template)

## Purpose

Bullion is a single-page cryptocurrency news magazine template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Newsbit" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router with
static export + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Newsbit" — bitcoin / cryptocurrency news magazine
  template (source: https://colorlib.com/wp/template/newsbit/). TEMPLATES.md
  has TWO copies of this item (Blog line 279 and Magazine line 2291 — mark
  EVERY copy `[x]` when done).
- **Live preview analyzed:** https://preview.colorlib.com/theme/newsbit/ —
  dark charcoal utility top bar with left links (About / Advertise / Submit
  Press Release / Contact) and right social icons; white header with a bold
  all-caps brand logo left and uppercase nav right (NEWS, GUIDES &
  ANALYTICS, EVENTS, EXPLAINED, ICON CLAENDER); a 600px-tall
  featured-story mosaic (one large story ≈2/3 width over a two-story stack
  in the right third, plus a bottom row of three smaller stories — each tile
  with a bottom-up black gradient, bold white headline, accent byline, date,
  bolt view-count and comment-count); a two-column body — left "RECENT NEWS"
  (one image card + four mini posts with 100×100 thumbnails), then "CRYPTO
  MINING NEWS" (five image cards) and a yellow-bordered "VIEW MORE CRYPTO
  MINING EVENTS" button; right sidebar — a solid yellow price-ticker list
  (1 BTC = $13,2323 … six rows), "POPULAR POSTS" mini list, a dark-overlay
  banner ("Available for mobile & desktop" + "Download for free" link), and a
  NEWSLETTER form (45px input with 1px yellow border + 45×45 yellow
  paper-plane button); very dark `#191919` footer (white wordmark, blurb,
  copyright; two "MOST POPULAR" columns with accent headings; thin divider;
  bottom bar with Terms / Privacy links left and social icons right). Brand
  accent is a bright golden yellow `#F9B500`; text is near-black `#111` on
  white. Body font 'Encode Sans Expanded', 14px, lh 1.7.
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/bullion`
  — already implemented this design faithfully; ported section-for-section.
- **Visual design:** crypto-news magazine aesthetic — white page, near-black
  `#111` text, golden-yellow `#F9B500` accent (author names, price-ticker
  bg, button borders/fills, newsletter button, footer headings,
  view/comment icons), `#191919` dark top bar + footer (footer text `#ccc`),
  `#888` metadata, `#aaa` utility links/copyright, `#ccc` section-title
  underline, `#ddd`/`#eee` dropdown/menu separators, uppercase bold section
  titles with a 1px `#ccc` underline, 45px 2px-radius bordered accent
  buttons, Encode Sans Expanded display font, image captions over a
  bottom-up black gradient. The demo brands itself "Newsbit"; the
  recreation uses the NEW name **Bullion**.

- **Structure (1:1, section order from the twin):**
  1. **TopBar** — dark charcoal `bg-dark` utility bar: left `ul` of links
     About / Advertise / Submit Press Release / Contact (light grey `#aaa`,
     white on hover), right `ul` of five social icon links (Facebook,
     Twitter, Google, Instagram, Bitcoin — inline-SVG brand icons,
     `aria-label`led, white on hover).
  2. **Header** — white header row: bold uppercase "Bullion" wordmark →
     `#top` left; desktop `nav aria-label="Main"` (hidden below `lg`) with
     uppercase 13px bold links NEWS / EVENTS / EXPLAINED / CONTACT plus a
     "Guides & analytics" dropdown button (`aria-expanded`,
     `aria-haspopup`, chevron rotating when open) opening a bordered submenu
     of Page 1 / Page 2 that closes on link click; right controls: search
     toggle (`aria-expanded`, Open/Close search labels, lucide Search/X)
     revealing a `role="search"` form (sr-only labelled input, placeholder
     "Search here", accent-focus border, submit Search button) that
     collapses on re-toggle, and a hamburger (`aria-expanded`, Open/Close
     menu labels) below `lg` opening a `nav aria-label="Mobile"` stacked
     list with `#eee` separators — nav links + a "Guides & analytics"
     block with its two sub-links — closing on any link click or the burger
     again.
  3. **HeroMosaic** — `max-w-7xl` grid: one big story (`h-96` mobile,
     `lg:col-span-2 lg:row-span-2`, 1200×800 picsum) + two stacked stories
     in the right third (`lg:col-start-3` row 1/2, 600×450) + a bottom row
     of three stories (`lg:row-start-3`); `lg:h-[600px] lg:grid-rows-3`;
     every tile: absolute-cover image with `group-hover:scale-105`,
     `bg-gradient-to-t from-black/70 via-black/40 to-black/10` overlay,
     white caption (h3 — `text-xl lg:text-2xl` big / `text-sm` small, headline
     accent on hover) + `StoryMeta` (accent byline, date, zap views,
     message-circle comments — `text-white/80`).
  4. **Main row** — `mx-auto max-w-7xl gap-14 lg:grid-cols-3`: left
     `lg:col-span-2` column (`space-y-14`) holding **RecentNews** then
     **CryptoMining**, right **Sidebar**.
     - **RecentNews** — `SectionTitle` "Recent News" (uppercase bold,
       `border-b border-subline pb-5 mb-10`) + `md:grid-cols-2`: left large
       card (600×450 image with headline as alt, h3 link, `StoryMeta` with
       ink author, blurb paragraph), right column of four **MiniPostRow**
       entries (100×100 thumb + h5 headline + "by <author>, <date>" line).
     - **CryptoMining** — `SectionTitle` "Crypto Mining News" + 5 image
       cards (`md:grid-cols-2`, 600×450, h4 link headline, `StoryMeta` ink
       author) + a `ButtonLink` `variant="outline"` "View more crypto
       mining events" (`h-[45px] rounded-[2px] border-accent text-accent
uppercase hover:bg-accent hover:text-black`).
     - **Sidebar** (`aside lg:pl-10`, `space-y-12`): solid-accent price
       ticker `ul` (six rows, white bottom borders, centered bold ink);
       "Popular Posts" `SectionTitle` + four `MiniPostRow`s; a relative
       banner (600×450 image, `bg-ink/70` overlay, centered white h4
       "Available for mobile & desktop" + accent "Download for free" link
       with accent bottom border → white on hover); **NewsletterForm**.
  5. **NewsletterForm** — `SectionTitle` "Newsletter" + blurb paragraph +
     `noValidate` form: sr-only labelled email input (45px, 1px accent
     border, pr-[65px], placeholder "Your email", `aria-invalid` +
     `aria-describedby` when in error) fused with a 45×45 `bg-accent`
     paper-plane submit (`hover:bg-ink hover:text-white`, `aria-label`
     "Subscribe"); zod validation → invalid: `role="alert"` error, no
     status; valid: `role="status"` success, input cleared; typing clears
     the error; a later valid submit recovers.
  6. **Footer** — `bg-dark text-subline`: 3-column grid — brand column
     (white uppercase "Bullion" wordmark → `#top`, blurb, `text-xs text-ash`
     copyright line "Copyright © 2026 All rights reserved | This template is
     made with ♥ by Component Dock" with the componentdock.com link);
     two "Most Popular" columns (accent uppercase h5, two bold white
     headline links each with `border-t border-white/20` separators between
     entries, "by <author>, <date>" ash line); divider
     `border-t border-white/20`; bottom bar — left legal links (Terms &
     Conditions / Privacy policy / Jobs advertising / Contact us, white on
     hover), right the same five social icon links.

- **Design tokens ported 1:1 from the twin's `src/index.css` `@theme`:**
  - Accent golden yellow **`#f9b500`** (author names, icons, ticker bg,
    button borders/fills, footer headings) — also the `primary` scale base
    so shared `ButtonLink` (`bg-primary-600`/border) renders accent; 700
    `#d99d00` is the darker hover shade.
  - Dark charcoal **`#191919`** (`bg-dark` — top bar + footer).
  - Ink near-black **`#111111`** (`text-ink` — body/headline text).
  - Greys: meta `#888888`, ash `#aaaaaa`, subline `#cccccc`, softedge
    `#dddddd`, separator `#eeeeee`.
  - Full primary scale 50 `#fef8e0` … 900 `#8f6800`.
  - `--font-sans: 'Encode Sans Expanded'` (Google Fonts, weights
    300–800); body 14px, lh 1.7.

- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/bullion-<n>/<w>/<h>` — hero 1200×800 / 600×450,
  cards 600×450, thumbs 100×100, banner `bullion-banner-1`); icons →
  lucide-react (search, x, menu, chevron-down, zap, message-circle, send,
  heart) + inline SVG brand socials; Encode Sans Expanded via Google Fonts
  `<link>` in the root layout; logos recreated as text wordmarks (dark
  "Bullion" header, white footer); nav labels uppercase with the source's
  "ICON CLAENDER" typo recreated as "Contact"; footer year is the
  build-time literal in `data.ts`; no carousel or scroll animations
  (static page).

Bullion lives in `apps/bullion` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Requirements

### Requirement: Utility top bar

The system SHALL render a dark charcoal top bar above the header with
utility links on the left and social icon links on the right.

#### Scenario: Top bar content

- **GIVEN** the Bullion page is rendered
- **WHEN** the page loads
- **THEN** a `bg-dark` (`#191919`) bar SHALL show links About, Advertise,
  Submit Press Release, and Contact on the left in light grey (`#aaa`)
- **AND** five social icon links (Facebook, Twitter, Google, Instagram,
  Bitcoin) with `aria-label`s SHALL be visible on the right

### Requirement: Header with search and navigation

The system SHALL render a white header with a wordmark, a search toggle
with expanding search form, a desktop navigation menu with a dropdown, and
a mobile hamburger menu.

#### Scenario: Header content

- **GIVEN** the header is displayed
- **WHEN** the page loads
- **THEN** the "Bullion" wordmark link to `#top` SHALL appear on the left
  in bold uppercase dark text
- **AND** the desktop nav (aria-label "Main", hidden below `lg`) SHALL
  show the uppercase links News, Events, Explained, and Contact
- **AND** a "Guides & analytics" dropdown button SHALL have
  `aria-expanded="false"` and `aria-haspopup="true"` initially

#### Scenario: Dropdown submenu

- **GIVEN** the header is displayed
- **WHEN** the user presses the dropdown button
- **THEN** `aria-expanded` SHALL become true and a bordered submenu with
  the links Page 1 and Page 2 SHALL appear
- **AND** choosing one of the links SHALL close the submenu

#### Scenario: Search toggle

- **GIVEN** the header is displayed
- **WHEN** the user presses the search toggle button
- **THEN** a `role="search"` form SHALL appear with a labelled input
  (placeholder "Search here") and a Search submit button
- **AND** pressing the toggle again SHALL collapse the form

#### Scenario: Mobile menu

- **GIVEN** the header is rendered
- **WHEN** the user presses the hamburger toggle
- **THEN** `aria-expanded` SHALL become true and a `nav aria-label="Mobile"`
  SHALL show the same nav links plus a "Guides & analytics" block with
  Page 1 and Page 2
- **AND** choosing any link, or pressing the toggle again, SHALL close the
  menu and reset `aria-expanded` to false

### Requirement: Featured story mosaic

The system SHALL render a 600px-tall featured-story mosaic: one large
story over a two-story stack, plus a bottom row of three stories, each
with an image, a bottom-up gradient overlay, a bold headline, and
author/date/view/comment meta.

#### Scenario: Mosaic layout

- **GIVEN** the featured mosaic is displayed
- **WHEN** the page loads
- **THEN** six stories SHALL render in order: a big story spanning two
  columns and two rows, two stacked stories in the right third, and three
  stories in the bottom row
- **AND** the grid SHALL be `lg:h-[600px]` with `lg:grid-rows-3`
- **AND** every tile SHALL overlay its image with a bottom-up black
  gradient and render a white caption whose headline turns accent on hover

#### Scenario: Mosaic meta

- **GIVEN** the big featured story is rendered
- **WHEN** its caption is inspected
- **THEN** it SHALL show the accent byline, the date, the view count with
  a zap icon, and the comment count with a message-circle icon in
  `text-white/80`

### Requirement: Recent news and crypto mining news

The system SHALL render a two-column main section: a left column with
"Recent News" (one image card plus four mini posts) and "Crypto Mining
News" (five image cards) with a bordered "view more" button, and a right
sidebar.

#### Scenario: Recent news column

- **GIVEN** the main section is displayed
- **WHEN** the page loads
- **THEN** an uppercase "Recent News" section title SHALL appear with a
  1px subline underline (`border-b border-subline pb-5 mb-10`)
- **AND** one large card SHALL show a 600×450 image with the headline as
  alt text, a bold headline link, a meta row (ink author, date, view
  count, comment count), and a blurb paragraph
- **AND** four mini posts SHALL each show a 100×100 thumbnail, a bold
  headline, and a "by <author>, <date>" line

#### Scenario: Crypto mining news and view-more button

- **GIVEN** the main column is displayed
- **WHEN** the page loads
- **THEN** an uppercase "Crypto Mining News" title SHALL appear followed
  by five image cards with bold headlines and meta rows
- **AND** a "View more crypto mining events" link SHALL be shown with
  classes `h-[45px] rounded-[2px] border-accent text-accent` and
  `hover:bg-accent hover:text-black`

### Requirement: Sidebar with ticker, popular posts, banner, and newsletter

The system SHALL render a right sidebar with a solid-accent price
ticker, a "Popular Posts" mini list, a dark-overlay download banner, and
a newsletter subscribe form.

#### Scenario: Sidebar widgets

- **GIVEN** the sidebar is displayed
- **WHEN** the page loads
- **THEN** a ticker list with a solid `bg-accent` background SHALL show
  six rows of cryptocurrency prices (e.g. "1 BTC = $13,2323") separated
  by white borders
- **AND** a "Popular Posts" list SHALL show four mini posts with 100×100
  thumbnails
- **AND** a banner SHALL show "Available for mobile & desktop" over a
  `bg-ink/70` dark image overlay with an accent-colored "Download for
  free" link
- **AND** a "Newsletter" block SHALL show a description, an email input
  with a 1px accent border, and a solid-accent paper-plane submit button

#### Scenario: Newsletter invalid submission

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an invalid email
- **THEN** a validation error SHALL be shown (`role="alert"`), the input
  SHALL be marked `aria-invalid`, and no success message SHALL appear

#### Scenario: Newsletter valid submission

- **GIVEN** the newsletter form is displayed
- **WHEN** the user enters a valid email and presses Subscribe
- **THEN** a success message SHALL be shown (`role="status"`) and the
  input SHALL be cleared

#### Scenario: Newsletter error recovery

- **GIVEN** the newsletter form has shown a validation error
- **WHEN** the user replaces the value with a valid email and submits
- **THEN** the error SHALL disappear and the success message SHALL appear

### Requirement: Footer

The system SHALL render a dark charcoal footer with a brand column
(wordmark, blurb, copyright), two "Most Popular" link columns, and a
bottom bar with legal links and social icons.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a white uppercase "Bullion" wordmark link, a
  blurb paragraph, and the copyright line "Copyright © 2026 All rights
  reserved | This template is made with ♥ by Component Dock"
- **AND** two "Most Popular" columns SHALL list bold white headline links
  with "by <author>, <date>" lines under accent-colored headings
- **AND** a bottom bar SHALL show the links Terms & Conditions, Privacy
  policy, Jobs advertising, and Contact us on the left and the five social
  icon links on the right in light grey

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main
and contentinfo landmarks and a document title.

#### Scenario: Full page render

- **GIVEN** the Bullion app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the top bar and header in the banner
  landmark, the hero mosaic, main row, and footer in the main/contentinfo
  landmarks as appropriate
- **AND** the section headings Recent News, Crypto Mining News, Popular
  Posts, and the banner heading "Available for mobile & desktop" SHALL all
  be present with the "Download for free" link
- **AND** the document title SHALL be "Bullion — Crypto News Template"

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
`apps/bullion/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/bullion/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Bullion — Crypto News Template",
   description from the twin's `index.html` with "React" → "Next.js");
   asserted by `layout.test.tsx` instead of `App.test.tsx`'s
   `document.title`.
2. `index.html` Google Fonts `<link>` (Encode Sans Expanded 300–800) →
   root layout `<head>`; `layout.test.tsx` asserts the stylesheet link.
3. Vite `src/index.css` → `src/app/globals.css` with `@import 'tailwindcss'`
   - `@source` for the app root and `packages/ui/src`, the twin's
     `@custom-variant dark`, `@theme` tokens 1:1 (accent `#f9b500`, dark
     `#191919`, ink `#111111`, meta/ash/subline/softedge/separator greys,
     the full primary scale, Encode Sans Expanded `--font-sans`) and the
     `@layer base` body rule (14px, lh 1.7).
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → `header` (TopBar + Header) → `main`
   (HeroMosaic + the `lg:grid-cols-3` row [RecentNews + CryptoMining |
   Sidebar]) → `Footer`. All `href="#top"`/`#section` anchors stay plain
   `<a>` (no router).
5. `'use client'` on exactly 2 files — `Header` (search/dropdown/menu
   state) and `NewsletterForm` (form state); `page`, `layout`, `TopBar`,
   `HeroMosaic`, `RecentNews`, `CryptoMining`, `MiniPostRow`, `StoryMeta`,
   `SectionTitle`, `Sidebar`, `Footer`, `BrandIcon` stay server components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`ButtonLink`
   in `CryptoMining`, `cn` in `Header`, `HeroMosaic`, `StoryMeta`).
7. Tests: `App.test.tsx` splits into `layout.test.tsx` (metadata +
   Encode Sans Expanded stylesheet + lang) and `page.test.tsx`
   (composition/landmark assertions plus a shell-class check); the 11
   component test files port 1:1.
8. Build gate: `npm run build` runs `next build` with static export
   (`output: 'export'`), verified by `scripts/verify-app.sh bullion`.
9. Package name `@free-react-templates/bullion` →
   `@free-nextjs-templates/bullion`; `zod` added as a direct dependency;
   no react-router anywhere.
10. Static export constraints: no server-only APIs, no dynamic routes;
    images are plain `<img>` with `images.unoptimized: true`.

## Verification checklist

- [ ] `npx openspec validate --specs` passes for this spec
- [ ] App typechecks (`npx tsc --noEmit`)
- [ ] Lint clean (`npx eslint .` → 0 errors)
- [ ] Tests at 100% coverage (lines/functions/branches/statements) for the app
- [ ] Build succeeds (`npm run build -w @free-nextjs-templates/bullion`,
      static export produces `out/index.html`)
- [ ] Section order matches the React twin 1:1 (TopBar → Header →
      HeroMosaic → RecentNews → CryptoMining → Sidebar → Footer)
- [ ] Design tokens from the twin used in `@theme` (accent #f9b500, dark
      #191919, ink #111111, greys #888/#aaa/#ccc/#ddd/#eee, primary scale,
      Encode Sans Expanded)
- [ ] Hero mosaic: `lg:h-[600px]` 3-col/3-row grid — big story 2×2 at
      1200×800, two stacked tiles right, three tiles bottom row, black
      bottom-up gradient overlays, white captions with accent byline +
      view/comment counts
- [ ] Section titles: uppercase bold with 1px `border-subline` underline
      (`pb-5 mb-10`); cards 600×450; mini posts 100×100 thumbs
- [ ] View-more button: `h-[45px] rounded-[2px] border-accent text-accent` + `hover:bg-accent hover:text-black`
- [ ] Price ticker: solid `bg-accent`, six rows, white row borders,
      centered bold ink text
- [ ] Newsletter form: 45px input with 1px accent border, 45×45 accent
      button with send icon (hover ink bg), alert/status/error-recovery
      states
- [ ] Footer: `bg-dark`, white wordmark + blurb + copyright with Component
      Dock credit, two Most Popular columns with accent headings, bottom
      bar with legal links + five social icons
- [ ] Placeholder images seeded (`picsum.photos/seed/bullion-<n>/<w>/<h>`);
      no copied assets; Encode Sans Expanded via Google Fonts `<link>`
- [ ] Footer credits Component Dock with a link to https://www.componentdock.com/
- [ ] `TEMPLATES.md` Newsbit rows (line 279 AND line 2291) marked `[x]` after
      bookkeeping
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
