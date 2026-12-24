# Template: Memoir (Lifestyle Blog)

## Purpose

Memoir is a three-column editorial blog template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib free "Andrea" design
(see TEMPLATES.md — Blog line 244, Bootstrap line 336, Fashion line 1779;
the first unchecked item, all three rows map to `memoir`), built under the
monorepo stack: Next.js App Router + static export (`output: 'export'`) +
React 19 + Tailwind CSS 4 + TypeScript.

The original is a clean, airy personal / lifestyle blog by an author persona:
a **fixed white left sidebar** (off-canvas on mobile, toggled by a fixed
top-left Menu/X button) carrying the main menu (Home active with a blue
underline), the large Abril Fatface "Memoir by A. Moore" wordmark over a soft
sky gradient, a "Subscribe for newsletter" form and a copyright line; beside
it the **main column** shows a vertical list of twelve blog entries — each
with a **circular thumbnail**, an Lora serif title, a meta row (date ·
category · comment count), an excerpt and a sky-blue "Read More" link —
followed by circular-number pagination (1–5); on the right, a light-grey
**widget column** with search, Categories with counts, Popular Articles
(square thumbs + date/author/comments meta), a pill Tag Cloud, a dark
Newsletter card with a white pill Subscribe button, Archives with counts and
a Paragraph widget. Signature look: stark white surfaces, **Abril Fatface**
logo, **Lora** serif headings, **Poppins** body, and a soft sky-blue accent
**`#1eafed`** on links, the active nav underline, pagination and hovers.

The React twin (`/root/free-react-templates/apps/memoir`) is the primary
reference: every section below is ported from it 1:1, converting its Vite
conventions to Next.js App Router conventions (documented in the "Next.js
port deltas" section at the end).

## Design reference (replication findings)

- **Original:** ColorLib "Andrea" — free Bootstrap 4 personal lifestyle blog
  template (source: https://colorlib.com/wp/template/andrea/). New name:
  **memoir** (a personal-narrative term; single word, no collision with
  `ls apps/` or existing spec folders).
- **Live preview analyzed:** `https://preview.colorlib.com/theme/andrea/`
  (title "Andrea - Free Bootstrap 4 Template by Colorlib"; Bootstrap 4.3.1
  base + custom theme; headings **Lora**, logo **Abril Fatface**, body
  **Poppins**; accent `#1eafed`; post thumbnails are 150px circles; active
  pagination is a filled blue circle; newsletter widget is a dark card with
  a 0.6 black overlay; widget sidebar sits on `#f8f9fa`).
- **Screenshot viewed** (`andrea-free-template.jpg`): three-column blog on
  white — narrow fixed left sidebar (nav with blue-underlined "Home",
  artistic wordmark, "Subscribe for newsletter" box, small copyright),
  center column of posts with circular photo thumbs beside serif title +
  meta + excerpt + blue "Read More"; right column on light grey with
  search, Categories (counts in parens), Popular Articles, pill Tag Cloud.
- **Section order (1:1), from the React twin** (which already matches the
  rendered original):
  1. Toggle button — fixed top-left, Menu/X lucide icon, `aria-expanded`
     - `aria-controls="memoir-sidebar"`, `aria-label="Toggle sidebar"`;
       Escape closes.
  2. Fixed left sidebar (`aside`, off-canvas `-translate-x-full` on mobile,
     always visible at `lg`): nav (Home active with sky underline, Fashion,
     Travel, About, Contact), Abril Fatface wordmark "Memoir / by A. Moore"
     over a sky gradient card, "Subscribe for newsletter" form (borderless
     underlined email input + Send icon button; invalid → `role="alert"`,
     valid → `role="status"` thank-you), copyright line pinned to the
     bottom ("Copyright © {year} All rights reserved | made with ♥ by Free
     React Templates").
  3. Main column (`main`, `lg:pl-80`): 12 blog entries (circular picsum
     thumbnails `memoir-1…12`, Lora title, meta row date/category/comments,
     excerpt, "Read More" + arrow) → pagination (`‹` 1–5 `›`, 40px
     circles, active page filled sky-blue).
  4. Widget column (right, `bg-soft-100`): search box (`#fafafa`,
     magnifier icon, placeholder "Type a keyword and hit enter"),
     Categories (Fashion 6, Technology 8, Travel 2, Food 2, Photography 7),
     Popular Articles (3 × 80px square thumbs `memoir-popular-1…3`,
     distinct titles + date/author/comments), Tag Cloud (8 uppercase pills:
     animals, human, people, cat, dog, nature, leaves, food), Newsletter
     dark gradient card (blurb + email input + white pill "Subscribe",
     success/error states), Archives (December 2018 (10), September 2018
     (6), August 2018 (8), July 2018 (2), June 2018 (7), May 2018 (5) —
     the source typo is already fixed in the twin), Paragraph widget.
  5. Footer bar — `contentinfo`, light `bg-soft-100`, "More templates at
     Component Dock" → `https://www.componentdock.com/`. No invented
     full-width footer beyond this credit bar (the copyright lives in the
     sidebar, as in the twin).
- **Content:** 12 DISTINCT post titles and 3 distinct popular-article titles
  (the source repeats placeholder titles — the twin already wrote distinct
  entries; ported verbatim).

## Design tokens

Extracted from the React twin's `src/index.css` — ported unchanged:

- **Accent sky scale** `#e3f5fe / #b8e6fc / #7fd3f9 / #4cc1f6 / #1eafed
(500) / #1894cc / #1478a6 / #115f85 / #0e4a68` — links, active nav
  underline, pagination border + active fill, hovers.
- **Neutrals:** night-900 `#0b2533`, ink-900 `rgba(0,0,0,0.8)` (headings),
  body-900 `#212529`, meta-500 `#bfbfbf` (meta text), line-200 `#dee2e6`,
  line-300 `#e6e6e6`, cloud-500 `#ccc`, soft-100 `#f8f9fa` (widget
  column), soft-200 `#fafafa` (search box).
- **Fonts (Google Fonts `<link>` in the root layout):** `--font-display`
  Abril Fatface (wordmark), `--font-serif` Lora (all headings, italic
  widget headings), `--font-sans` Poppins (body) — the twin's exact
  Google Fonts URL.
- **Base rules:** `html { scroll-behavior: smooth }`, `body { border-top:
2px solid #dee2e6 }`; `@custom-variant dark` kept so `dark:` classes
  compile identically (the twin has no toggle).
- **Icons:** lucide-react — Menu, X, Heart, Send, Calendar, Folder,
  MessageCircle, User, Search, ArrowRight, ChevronLeft, ChevronRight.

## Requirements

### Requirement: Fixed sidebar with nav, wordmark, subscribe and copyright

The system SHALL render a fixed left sidebar containing the main nav, the
brand wordmark, a newsletter subscribe form and a copyright line.

#### Scenario: Sidebar structure

- **GIVEN** the Memoir page is rendered on a desktop viewport
- **WHEN** the sidebar is inspected
- **THEN** it SHALL be a fixed full-height white column on the left (`w-80`
  with a `border-r border-line-300`), containing top to bottom: the nav
  menu, the "Memoir / by A. Moore" wordmark card, the "Subscribe for
  newsletter" block, and the copyright line pinned to the bottom
- **AND** on desktop it SHALL be visible without any toggle interaction

#### Scenario: Nav menu

- **GIVEN** the sidebar nav is displayed
- **WHEN** it is inspected
- **THEN** it SHALL list five links: Home (active), Fashion, Travel, About,
  Contact
- **AND** the active Home item SHALL carry the sky-blue underline
  (`text-sky-500` + `after:bg-sky-500`)

#### Scenario: Wordmark and subscribe form

- **GIVEN** the sidebar brand block is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show the Abril Fatface wordmark "Memoir" over a
  sky-gradient card with "by A. Moore" beneath it
- **AND** the subscribe block SHALL have a "Subscribe for newsletter"
  heading and an email input with a Send icon submit button
- **AND** submitting an invalid email SHALL show a `role="alert"` error and
  no success state; submitting a valid email SHALL show a
  `role="status"` thank-you message and reset the input

#### Scenario: Copyright line

- **GIVEN** the bottom of the sidebar is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show the copyright line with a heart icon and the text
  "Free React Templates" (the twin's paraphrase), with no source-site
  attribution

### Requirement: Sidebar toggle / off-canvas behavior

The system SHALL provide a fixed toggle button that slides the sidebar in
and out of view.

#### Scenario: Toggle semantics

- **GIVEN** the page is rendered
- **WHEN** the toggle button is inspected
- **THEN** it SHALL be fixed at the top-left with `aria-expanded`,
  `aria-controls="memoir-sidebar"` and `aria-label="Toggle sidebar"`
- **AND** it SHALL swap between the Menu and X icons with the open state

#### Scenario: Open and close

- **GIVEN** the page is rendered
- **WHEN** the toggle is clicked
- **THEN** the sidebar container SHALL lose `-translate-x-full` (slide in)
  and `aria-expanded` SHALL become `true`
- **AND** clicking the toggle again SHALL restore `-translate-x-full` and
  `aria-expanded` `false`
- **AND** pressing Escape while open SHALL close it; other keys SHALL NOT

#### Scenario: Mobile default

- **GIVEN** a narrow viewport
- **WHEN** the page renders
- **THEN** the sidebar SHALL start off-canvas (`-translate-x-full`) and
  become visible at `lg` regardless of the toggle state
  (`lg:translate-x-0`)

### Requirement: Blog entries list

The system SHALL render a vertical list of twelve blog entries in the main
column, each with a circular thumbnail, title, meta row, excerpt and a Read
More link.

#### Scenario: Entry layout

- **GIVEN** the blog list is displayed
- **WHEN** an entry is inspected
- **THEN** it SHALL show a circular picsum thumbnail on the left
  (stacked and centered on mobile), and beside it a serif title link, a meta
  row (calendar date, folder category link, comment count), an excerpt and
  a sky-blue "Read More" link with an arrow icon
- **AND** every image SHALL use `https://picsum.photos/seed/memoir-<n>/300/300`
  and render as a circle (`rounded-full`)

#### Scenario: Distinct entries

- **GIVEN** the blog list is rendered
- **WHEN** all twelve entries are inspected
- **THEN** they SHALL show twelve DISTINCT titles with distinct excerpts
- **AND** each entry SHALL render as an `article` landmark (12 total)

#### Scenario: Mobile stacking

- **GIVEN** a narrow viewport
- **WHEN** the blog list is rendered
- **THEN** each entry SHALL stack vertically with the thumbnail centered
  above the centered text block

### Requirement: Pagination

The system SHALL render a circular-number pagination bar below the blog
list with working page state.

#### Scenario: Page circles

- **GIVEN** the pagination bar is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show Previous, pages 1–5 and Next as 40px circles with
  a sky-blue border
- **AND** page 1 SHALL start active (filled `bg-sky-500`, white text) with
  `aria-current`

#### Scenario: Page navigation

- **GIVEN** the pagination is interactive
- **WHEN** a page number is clicked
- **THEN** that page SHALL become `aria-current="true"` and the previous
  one `false`
- **AND** Previous/Next SHALL move one page at a time, clamped at 1 and 5

### Requirement: Widget column

The system SHALL render the light-grey right widget column with search,
categories, popular articles, tag cloud, newsletter, archives and paragraph
widgets.

#### Scenario: Search and Categories

- **GIVEN** the widget column is displayed
- **WHEN** the top widgets are inspected
- **THEN** the search form SHALL have the placeholder "Type a keyword and
  hit enter" with a magnifier icon
- **AND** the Categories widget SHALL list Fashion (6), Technology (8),
  Travel (2), Food (2), Photography (7) with `border-line-200` dividers

#### Scenario: Popular Articles

- **GIVEN** the Popular Articles widget is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show three items, each with an 80px square picsum
  thumbnail (`memoir-popular-1…3`), a distinct title link and a meta row
  (date · author · comment count)

#### Scenario: Tag Cloud

- **GIVEN** the Tag Cloud widget is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show eight uppercase pills (animals, human, people,
  cat, dog, nature, leaves, food) with `border-cloud-500` and a black-border
  hover

#### Scenario: Newsletter card

- **GIVEN** the Newsletter widget is displayed
- **WHEN** it is inspected
- **THEN** it SHALL be a dark sky→night gradient card with a black/60
  overlay, a white heading, a blurb, a transparent email input and a white
  pill "Subscribe" button whose hover text turns sky-blue
- **AND** an invalid submit SHALL show `role="alert"`; a valid submit SHALL
  show `role="status"` and reset the input

#### Scenario: Archives and Paragraph

- **GIVEN** the bottom widgets are displayed
- **WHEN** they are inspected
- **THEN** Archives SHALL list six month rows with counts (December 2018
  (10), September 2018 (6), August 2018 (8), July 2018 (2), June 2018 (7),
  May 2018 (5))
- **AND** the Paragraph widget SHALL show its heading and a lorem-style
  paragraph

### Requirement: Page composition

The system SHALL compose the page from the twin's parts with the correct
landmarks and a metadata-driven document title.

#### Scenario: Landmarks and order

- **GIVEN** the Memoir page is rendered
- **WHEN** the document is inspected
- **THEN** it SHALL contain `aside` (complementary), `main` and `footer`
  (contentinfo) landmarks in the twin's order: toggle → sidebar → main
  (blog list + pagination, then widgets) → footer credit bar
- **AND** `getAllByRole('article')` SHALL return exactly 12 entries and the
  sidebar SHALL contain the "Memoir" heading

#### Scenario: Document title

- **GIVEN** the app is built
- **WHEN** the static export is inspected
- **THEN** the title SHALL be "Memoir — Lifestyle Blog" and the description
  SHALL be the twin's `index.html` meta description, both via the
  `metadata` export of `layout.tsx`

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (AGENTS.md rule). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer credit bar is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/memoir/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/memoir/` (src + configs + `out/`) is
  inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it (case-insensitive), and no filename SHALL contain it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

Differences from the React twin (`/root/free-react-templates/apps/memoir`),
all deliberate and framework-driven:

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx` (App Router); `App` held no shared state (only the
   `document.title` effect), so `page.tsx` is a plain server component that
   renders the `Layout`.
2. The twin's `document.title = 'Memoir — Lifestyle Blog'` effect →
   `export const metadata: Metadata` in `layout.tsx`, with the title and
   the description copied verbatim from the twin's `index.html`.
3. Abril Fatface + Lora + Poppins load from Google Fonts `<link>` tags in
   the layout `<head>` (the twin's exact Google Fonts URL, `display=swap`);
   `next/font` is not used because its loader does not run under vitest.
4. All navigation is same-page anchors or `#`, so no `next/navigation` /
   `next/link` is needed — plain `<a>` everywhere (same as the twin).
5. `'use client'` on exactly 4 files: Layout (toggle state), Sidebar
   (subscribe form state), Pagination (page state), Widgets (newsletter
   form state); BlogList, `page` and `layout` stay server components.
6. `src/index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines pointing at the app root and `packages/ui/src`; the `@theme` sky /
   night / ink / body / meta / line / cloud / soft tokens, the
   `@custom-variant dark` and both base rules port unchanged.
7. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   Layout, Sidebar, Pagination and Widgets).
8. Sidebar copyright stays verbatim from the twin (it already carries no
   source-site attribution); the footer credit bar ("More templates at
   Component Dock") ports unchanged — no invented full-width footer.
9. No `localStorage`, no prerender guards; `src/test/setup.ts` = jest-dom
   only (identical to the twin).
10. `App.test.tsx` → `src/app/page.test.tsx` (composition + attribution;
    the document-title assertion moves to `layout.test.tsx` where it is
    checked against the `metadata` export) + `src/app/layout.test.tsx`;
    the five component tests port 1:1 with the same assertions.

## Verification checklist

- [ ] `npx openspec validate --specs` passes (spec committed before any
      implementation).
- [ ] `bash scripts/verify-app.sh memoir` passes: typecheck → lint → vitest
      100% coverage → static-export build.
- [ ] Section order matches the React twin 1:1 (toggle → fixed sidebar
      [nav, wordmark, subscribe, copyright] → main [12 entries,
      pagination] → widgets [search, categories, popular, tags,
      newsletter, archives, paragraph] → footer credit bar).
- [ ] Design tokens applied: sky accent `#1eafed`, ink `rgba(0,0,0,0.8)`,
      body `#212529`, meta `#bfbfbf`, borders `#dee2e6` / `#e6e6e6` /
      `#ccc`, surfaces `#fff` / `#f8f9fa` / `#fafafa`, overlay text
      `rgba(255,255,255,0.7)` — all via `@theme`.
- [ ] Abril Fatface (wordmark), Lora (headings) and Poppins (body) loaded
      via the twin's Google Fonts `<link>` in the root layout; static
      export contains the stylesheet and `<title>Memoir — Lifestyle
    Blog</title>`.
- [ ] Sidebar fixed left with nav (Home active sky underline), Abril
      Fatface wordmark card, subscribe form with Send icon + alert/status
      states, copyright line; toggle with `aria-expanded` /
      `aria-controls`, Escape close, off-canvas by default on mobile.
- [ ] Blog list exactly 12 distinct entries with circular picsum
      thumbnails (`memoir-1…12`), serif titles, meta rows, excerpts and
      "Read More" arrows; pagination 1–5 circles with clamped prev/next.
- [ ] Widgets: search placeholder, categories with counts, 3 popular
      articles (`memoir-popular-1…3`) with distinct titles, 8 tag pills,
      dark newsletter card with success/error states, archives with the
      fixed December row, paragraph widget.
- [ ] `'use client'` on exactly 4 files (Layout, Sidebar, Pagination,
      Widgets); `page` and `layout` are server components.
- [ ] Footer links Component Dock with `href`
      `https://www.componentdock.com/`.
- [ ] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text; all three TEMPLATES.md rows flipped `[x]` at
      bookkeeping.
