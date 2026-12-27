# Template: Newsprint (Magazine / Blog Template)

## Purpose

Newsprint is a single-page magazine-blog landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Magdesign" website template design (see TEMPLATES.md), built
under a different name with the monorepo stack: Next.js App Router with static
export + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

<!-- type-rhythm-reverify:2026-10-22 -->

> **Type-rhythm re-verify (2026-10-22).** The reference now serves a REBUILT kit (`?v=3`/`?v=4` restyle at https://preview.colorlib.com/theme/magdesign/), so the line-height / letter-spacing values below no longer match the rules the live sheet paints. Compare with the screenshot before copying a number.
>
> Drift found (prep vs the live sheet today):
>
> - `.subheading` — in NO live selector any more (the kit renamed the markup class, so the rule the prep quotes is gone)
>
> Status: the app has shipped, so these numbers remain the design-of-record for the built template. Re-check the screenshot before copying any of these numbers.

<!-- /type-rhythm-reverify -->

- **Original:** ColorLib "Magdesign" — magazine/blog template
  (source: https://colorlib.com/wp/template/magdesign/).
- **Demo DOM analyzed:** https://preview.colorlib.com/theme/magdesign/
  (HTTP 200, 40.7 KB rendered DOM, title "MagDesign Magazine"). Stylesheet:
  `css/style.min.css` (Bootstrap 5-based, 244 KB, extracted). Sliders are
  **tiny-slider (tns)** carousels with dot navs and prev/next controls.
- **Screenshot:** `magdesign-free-template.jpg` (1200×946, viewed in browser)
  — clean minimalist magazine layout: bold **"MAGDESIGN"** wordmark centered
  at the very top with a pill search bar left and small social icons
  (twitter/facebook/instagram) + hamburger right; "Trending" heading centered
  above a large horizontal feature card (photo left, content right: category
  "Business Travel · July 2, 2020", bold headline "Your most unhappy
  customers are your greatest source of learning.", excerpt, author byline
  with circular avatar); below it a row of three standard article cards
  (photo top, meta, title, author); further cards continue below. Neutral
  white/gray/black palette — the photos carry all the color. The demo brands
  itself "MagDesign"; recreation uses the NEW name **Newsprint**.
- **Visual design (from DOM + CSS tokens + screenshot):** modern magazine
  aesthetic — white page background, dark text on white, generous whitespace,
  centered serif-free logo, pill-shaped search + CTA buttons, rounded post
  thumbnails (7px radius), circular author avatars, orange `#f79918` accent
  for interactive states (hover, active nav link, slider dots, button),
  sticky navbar that turns solid black on scroll.

- **Structure (1:1, section order):**
  1. Navbar `header` (sticky) — left pill **search input** (`type="search"`,
     placeholder "Search...", labelled "Search"), centered brand "Newsprint"
     → `#top`, right social icons (facebook/twitter/linkedin/youtube as inline
     SVG) + hamburger toggle; menu links **Home / Categories** (dropdown:
     Travel, Food, Technology, Business) **/ About / Contact**; CTA pill
     "Subscribe" → `#subscribe`. Sticky: scrolled state swaps `bg-white` →
     `bg-black` with shadow `4px 0 20px -5px rgba(0,0,0,.1)`, text/icons →
     white, hover → accent. Mobile off-canvas panel (`aria-label="Mobile"`)
     with the nav links + a Categories sub-list, closing on link click.
  2. Trending `section` — heading `h2` **"Trending"** (centered, accent
     underline bar) over one large horizontal feature card (thumbnail left,
     content right): category tags + date, `h3` headline, excerpt, author
     byline (circular avatar + name). Dot navigation: 7px circles
     `rgba(0,0,0,.2)`, active `#f79918`, labelled "Show trending slide N",
     `aria-current` on the active dot, sr-only "Slide N of M" status text.
  3. Featured posts grid `section` — row of **3** vertical cards (thumbnail
     top with hover zoom, content: category + date meta, `h3` title, author).
  4. Most Popular `section` — heading h2 **"Most Popular Posts"** beside
     prev/next round controls (`Previous posts` / `Next posts`, disabled at
     the ends) over a 2-column grid of horizontal rows (thumb left, meta +
     title + excerpt right), 2 rows per page.
  5. Sports + Business `section` (`aria-label="Categories"`) — two category
     blocks in one row: each `h2` heading (**Sports**, **Business**) over a
     small post list (thumb + meta + title rows).
  6. Subscribe `section#subscribe` — light `bg-soft` band, heading **"Subscribe
     to newsletter"**, intro copy, labelled email input (placeholder "Enter
     your email", `aria-invalid` + `aria-describedby` on error) + **Subscribe**
     button (accent orange, hover → white bg / orange text / shadow).
     Invalid submit → `role="alert"` error, no success; valid submit →
     `role="status"` success message and the input clears.
  7. Footer — CTA heading **"Newsprint Magazine"** in accent orange, three
     widget columns (Categories / Company / Legal, 12px bold uppercase
     `#10495c` headings), circular social icon buttons (`bg-soft`, hover
     accent), copyright bar "Copyright © <year> All rights reserved" +
     Terms & Conditions / Privacy Policy links, then the Component Dock
     credit line; year computed at build time.

- **Design tokens extracted from `css/style.min.css`:**
  - Accent orange **`#f79918`** — button bg, link hover, active nav link,
    slider dots, footer CTA h2, social icon hover, mobile menu link hover.
  - Dark teal **`#10495c`** — footer widget h3 heading color.
  - Body text **`#888`** (Poppins 400, 14px); headings dark `#212529`.
  - Navbar: transparent → sticky `background: #000`, shadow
    `4px 0 20px -5px rgba(0,0,0,.1)`.
  - Buttons: `#f79918` bg, white text; hover white bg + orange text +
    `0 15px 30px 0 rgba(0,0,0,.2)` shadow. CTA pill radius **30px**;
    form controls / thumbnails radius **7px**; avatars **50%**; slider dots
    7px circles.
  - Font: **Poppins** (Google Fonts, 400/500/600/700).
  - Footer: text `#888` 14px; widget h3 12px 700 uppercase `#10495c`;
    social icons 40×40 `#ccc` circles (hover accent, white icon).

- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/newsprint-<n>/<w>/<h>`); icons → lucide-react
  (search, menu, chevrons) + inline SVG brand glyphs; Poppins via Google
  Fonts `<link>` in the root layout; no assets copied. Sliders (Trending,
  Most Popular) become index-based carousels with dot nav / prev-next
  controls, ported 1:1 from the React twin.

Newsprint lives in `apps/newsprint` and uses shared components from
`packages/ui` (Button, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with a centered site
name, a search input, social icons, a hamburger toggle, and section links.

#### Scenario: Navbar content

- **GIVEN** the Newsprint page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Newsprint" centered
- **AND** a search input with placeholder "Search..." SHALL be visible
- **AND** social icons SHALL be visible
- **AND** the navbar SHALL show links Home, Categories, About, and Contact

#### Scenario: Categories dropdown

- **GIVEN** the navbar is rendered
- **WHEN** the user opens the Categories menu
- **THEN** it SHALL show entries Travel, Food, Technology, and Business

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered on a narrow viewport
- **WHEN** the user presses the hamburger toggle
- **THEN** a mobile menu SHALL open with the same section links
- **AND** pressing the toggle again SHALL close it

#### Scenario: Sticky scroll state

- **GIVEN** the navbar is rendered at the top of the page
- **WHEN** the page is scrolled past 60px
- **THEN** the header background SHALL switch from white to black with the
  reference shadow, and the brand/social/link colors SHALL switch to white
- **AND** scrolling back to the top SHALL restore the white state

### Requirement: Trending slider

The system SHALL render a "Trending" section with a slider of large
horizontal feature post cards, each with a thumbnail, category tags, date,
headline, excerpt, and author byline.

#### Scenario: Trending content

- **GIVEN** the Trending section is displayed
- **WHEN** the page loads
- **THEN** a heading "Trending" SHALL be shown
- **AND** at least one large horizontal post card SHALL appear with a
  thumbnail on the left and content on the right
- **AND** each card SHALL show category tags, a date, a headline, an excerpt,
  and an author byline with a circular avatar

#### Scenario: Slider navigation

- **GIVEN** the Trending slider has multiple slides
- **WHEN** the user clicks a dot or a next/prev control
- **THEN** the displayed slide SHALL change
- **AND** the active dot SHALL be highlighted in the accent color
- **AND** an sr-only status text SHALL report the current slide position

### Requirement: Featured posts grid

The system SHALL render a three-column grid of vertical post cards below the
Trending slider.

#### Scenario: Featured grid content

- **GIVEN** the featured posts grid is displayed
- **WHEN** the page loads
- **THEN** exactly three vertical post cards SHALL appear side by side on
  desktop
- **AND** each card SHALL show a thumbnail, category + date meta, a headline,
  and an author byline

### Requirement: Most popular slider

The system SHALL render a "Most Popular Posts" section with a slider of
horizontal post rows and prev/next controls.

#### Scenario: Most popular content

- **GIVEN** the Most Popular section is displayed
- **WHEN** the page loads
- **THEN** a heading "Most Popular Posts" SHALL be shown
- **AND** at least one horizontal post row SHALL appear with a thumbnail on
  the left and title/meta content on the right
- **AND** prev/next controls SHALL be present

#### Scenario: Paging behaviour

- **GIVEN** the Most Popular section has 4 posts at 2 per page
- **WHEN** the user presses "Next posts"
- **THEN** the second page of rows SHALL be shown
- **AND** the next control SHALL become disabled on the last page
- **AND** pressing "Previous posts" SHALL return to the first page and
  disable the previous control there

### Requirement: Category sections

The system SHALL render two category blocks (Sports and Business), each with
a heading and a small list of post rows.

#### Scenario: Category content

- **GIVEN** the category section is displayed
- **WHEN** the page loads
- **THEN** a "Sports" heading and a "Business" heading SHALL be shown
- **AND** each category SHALL show a list of small post rows with a
  thumbnail, title, and meta

### Requirement: Newsletter subscribe

The system SHALL render a light-background subscribe section with an email
input and a Subscribe button.

#### Scenario: Subscribe form

- **GIVEN** the subscribe section is displayed
- **WHEN** the user enters an email and presses Subscribe
- **THEN** the section SHALL indicate the subscription was received (success
  message) and the input SHALL clear

#### Scenario: Invalid email

- **GIVEN** the subscribe form is displayed
- **WHEN** the user submits without a valid email
- **THEN** a validation error SHALL be shown and no success message SHALL
  appear

#### Scenario: Recovery after error

- **GIVEN** the form shows a validation error
- **WHEN** the user replaces the value with a valid email and submits again
- **THEN** the error SHALL clear and the success message SHALL appear

### Requirement: Footer

The system SHALL render a footer with a CTA heading, widget columns, social
icons, and a copyright bar with Terms & Conditions / Privacy Policy links.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a footer CTA heading in the accent color
- **AND** at least two widget columns with uppercase headings
- **AND** circular social icon buttons
- **AND** a copyright line with Terms & Conditions and Privacy Policy links

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner, main
and contentinfo landmark and a `metadata` title.

#### Scenario: Full page render

- **GIVEN** the Newsprint app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar in the banner landmark, the
  Trending, featured grid, most popular, category, and subscribe sections in
  the main landmark, and the footer in the contentinfo landmark
- **AND** `metadata.title` SHALL be "Newsprint — Magazine Template"

#### Scenario: Static export

- **GIVEN** the app builds with `output: 'export'`
- **WHEN** `npm run build` completes
- **THEN** `out/index.html` SHALL exist and contain the title "Newsprint —
  Magazine Template", the Poppins stylesheet, the componentdock.com credit
  and the app's seeded picsum image URLs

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
`apps/newsprint/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and the
commit text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/newsprint/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Newsprint — Magazine Template", description
   from the twin's `index.html` with "React" → "Next.js"); asserted by
   `layout.test.tsx` instead of `App.test.tsx`'s `document.title`.
2. `index.html` Google Fonts `<link>` (Poppins 400/500/600/700) → root
   layout `<head>`; `layout.test.tsx` asserts the stylesheet link.
3. Vite `src/index.css` → `src/app/globals.css` with `@import 'tailwindcss'`
   - `@source` for the app root and `packages/ui/src`, the twin's
     `@custom-variant dark`, `@theme` tokens 1:1 (accent `#f79918`, teal
     `#10495c`, ink `#212529`, body `#888888`, soft `#f8f9fa`, line `#dee2e6`,
     the primary scale, Poppins `--font-sans`) and the `@layer base` body rule.
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → `Navbar` → `main` (TrendingSlider,
   FeaturedGrid, PopularSlider, CategoryBlock, Subscribe) → `Footer`.
   All `href="#top"` / `#subscribe` anchors stay plain `<a>` (no router).
5. `'use client'` on exactly 4 files — `Navbar` (menu/dropdown/scroll
   state), `TrendingSlider` (slide index), `PopularSlider` (page index),
   `Subscribe` (form state); `page`, `layout`, `FeaturedGrid`,
   `CategoryBlock`, `Footer`, `PostMeta`, `PostAuthor`, `SectionHeading`,
   `BrandIcon` stay server components (footer year at build time).
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`Button` in
   `Subscribe`).
7. Tests: `App.test.tsx` splits into `layout.test.tsx` (metadata + font
   stylesheet) and `page.test.tsx` (composition/landmark assertions plus a
   white-shell check); component tests port 1:1.
8. Build gate: `npm run build` runs `next build` with static export
   (`output: 'export'`), verified by `scripts/verify-app.sh newsprint`.
9. Package name `@free-react-templates/newsprint` →
   `@free-nextjs-templates/newsprint`; no react-router anywhere.
10. Static export constraints: no server-only APIs, no dynamic routes;
    images are plain `<img>` with `images.unoptimized: true`.

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx tsc --noEmit`)
- [x] Lint clean (`npx eslint .` → 0 errors)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for the app
- [x] Build succeeds (`npm run build -w @free-nextjs-templates/newsprint`,
      static export produces `out/index.html`)
- [x] Section order matches the reference 1:1 (navbar → Trending slider →
      featured grid → Most Popular slider → Sports/Business categories →
      subscribe → footer)
- [x] Design tokens from the reference used in `@theme` (accent orange
      #f79918, dark teal #10495c, body #888, headings #212529, Poppins)
- [x] Pill CTAs (radius 30px), form controls/thumbnails radius 7px,
      circular avatars; orange accent on hover/active/dots
- [x] Sticky navbar turns solid black with shadow on scroll
- [x] Placeholder images are seeded picsum (no copied assets); icons from
      lucide-react / inline SVG for brands
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] ALL THREE TEMPLATES.md Magdesign lines (275, 607, 2284) marked `[x]`
      after bookkeeping
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit text
