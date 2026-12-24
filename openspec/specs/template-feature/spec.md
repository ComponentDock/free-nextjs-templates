# Template: Feature (Blog Template)

## Purpose

Feature is a single-page personal / editorial blog template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
free "Article" design (see TEMPLATES.md — Blog category, line 245; the source
slug appears only once), built under a different name with the monorepo stack:
Next.js (App Router + static export) + React 19 + Tailwind CSS 4 +
TypeScript.

The original is a clean, editorial lifestyle blog by an author persona
("Steph"): a **top navbar** with a cursive script logo ("Feature." in Grand
Hotel) and an uppercase, letter-spaced menu (Home active in orange, Blog with
a hover dropdown of 4 real-estate links, Lifestyle, Travels, Gallery, About
Me — menu hidden on mobile); a full-width **hero slider** (4 slides, each a
full-bleed photo with a faint black overlay and a white text block bottom-left:
an orange 60px square badge with a Fira Sans number, a Lora 28px title and an
orange uppercase date); then a two-column body — **left content column** with
4 blog entries and a square-edge pagination bar, **right sidebar** with
search, About Me, Recent Post, Categories, Video Post, Tags, Gallery,
Blockquote, Paragraph and a newsletter subscribe block; then an
**Instagram strip** (8 square tiles) and a light-grey **3-column footer**
with a copyright bar. Signature look: white/`#fafafa` surfaces, **Grand
Hotel** script logo, **Lora** serif headings (italic post titles), **Open
Sans** body, and a bright orange accent **`#F6490D`** on links, the active nav
item, the slider number badge, category text, pagination active page, buttons
and the sidebar heading underline.

The React twin (`/root/free-react-templates/apps/feature`) is the PRIMARY
reference: this spec ports that implementation section-for-section, changing
only what the Next.js App Router + static export requires (documented in the
"Next.js port deltas" section at the end).

## Design reference (replication findings)

- **Original:** free Bootstrap 3 personal / editorial blog template (source
  link and preview screenshot live in TEMPLATES.md only). New name:
  **feature** (an editorial "feature article" concept; single word, no
  collision with `ls apps/` or existing spec folders).
- **Live preview REACHABLE:** `https://preview.colorlib.com/theme/article/`
  (HTTP 200; title "Article Template"). Google Fonts are served as inline
  `@font-face` blocks in the HTML head (Grand Hotel, Fira Sans, Lora, Open
  Sans) — the recreation loads them with a `<link>` in `layout.tsx`.
- **Screenshot viewed** (`article-free-template.jpg`, 1200×946): desktop view
  — top navbar with black cursive script logo left and uppercase sans menu
  right (HOME, BLOG, LIFESTYLE, TRAVELS, GALLERY, ABOUT ME); below, a
  full-width coastal photo hero with a semi-transparent white box bottom-left
  containing an orange square with a number, a serif title and an orange
  uppercase date; below the fold the two-column layout — left blog feed (orange
  uppercase category text, large black serif title, photo, faint meta row) and
  right sidebar (search input + orange search button, "About Me" serif heading
  with a portrait). White/black palette with bright orange accents; editorial
  magazine aesthetic.
- **Placeholder-copy caveat:** the original sidebar Recent Post repeats the
  same placeholder title 4× and the hero slide badges repeat "2"; the twin
  writes 4 DISTINCT recent-post titles and sequential badge numbers 1–4 —
  this port keeps that fix. Blog entry dates are varied, not all identical.
- **Section order (1:1, from the twin's rendered output):**
  1. Navbar — Grand Hotel 40px wordmark "Feature" + orange "." on the left;
     right-aligned uppercase 12px menu: Home (active — orange `#F6490D` with
     underline), Blog (hover/focus dropdown: Commercial / Apartment / House /
     Building on a white card with `0 14px 33px -9px rgba(0,0,0,0.75)`
     shadow), Lifestyle, Travels, Gallery, About Me; hover turns links
     orange; a round dark-mode toggle button (Moon/Sun) flips `.dark` on
     `<html>`; the menu is hidden below `lg` (the source has no hamburger).
  2. Hero slider — 650px full-bleed slides with a `rgba(0,0,0,0.1)` overlay;
     bottom-left text block: orange 60×60 badge with a white Fira Sans number
     (1–4), Lora 28px black title (`pl-20`), gold Sparkle + orange uppercase
     14px date (`tracking-[0.28em]`); round Previous / Next controls bottom
     right and a numbered 1–4 dot list bottom centre (`aria-current` on the
     active slide); clicking changes the visible slide (no autoplay).
  3. Blog container — left column with 4 `article` entries, each a `#fafafa`
     card (`py-8`) inside a `border-b border-line-300 pb-12` wrapper:
     vertical share rail at `-left-10` (Share + Facebook / Twitter / Google
     circles), uppercase orange category row (two links separated by " | "),
     centered 28px italic Lora title, media area, centered meta row (Calendar
     date · User "By Stephy" · MessageCircle "5 Comments"), article body
     (entry 1: drop-cap paragraph + italic blockquote + numbered list +
     bulleted list; entries 2–4: short paragraph) and an italic "Continue
     Reading" link; media variants — entry 1 a 2-image gallery carousel with
     prev/next, entries 2–3 a single 400px cover image, entry 4 a video
     placeholder (400px, 300px `md:`-inverted mobile) with `rgba(0,0,0,0.5)`
     overlay → `0.7` on hover and a centered 90×90 orange play button that
     scales on hover; below the list the square pagination bar.
  4. Pagination — `«` (disabled at page 1), pages 1–4, `»` (disabled at page
     4): 40px squares, `rounded-[2px]`, `1px solid #b3b3b3`; the active page
     is orange `#F6490D` with white text, orange border and a soft shadow;
     hover on any page applies the same orange treatment.
  5. Sidebar — search box (`#fafafa`, 18px input `border-2 border-white`
     placeholder "Enter any key to search...", absolute orange square submit
     button) → About Me (centered italic Lora heading with a 50×2px orange
     underline bar above it, 350px cover photo, "Hi! My Name is **Steph** …"
     intro, 4 orange social icons) → Recent Post (4 distinct `#fafafa`
     cards, 120×100 thumb top-left, 19px italic Lora title, 13px gray date
     with Calendar icon) → Categories (Blog / Lifestyle / Travel / Fashion,
     Folder icon, `1px dashed #d9d9d9` dividers) → Video Post (250px cover,
     overlay, centered play button) → Tags (19 uppercase links with Tag
     icons) → Gallery (8 tiles `grid-cols-2`, 170px, hover overlay + Search
     icon) → Blockquote (italic quotation) → Paragraph (lorem) → Subscribe
     (`#fafafa` box, "Subscribe to our newsletter", centered email input
     placeholder "Enter your email", orange pill button; invalid →
     `role="alert"` "Please enter a valid email address.", valid →
     `role="status"` "Thanks for subscribing!").
  6. Instagram strip — centered uppercase "Instagram" heading (16px,
     `tracking-[0.3em]`) + 8 cover-image tiles (2 cols → 4 at `sm` → 8 at
     `lg`, 200px tall) with a hover overlay.
  7. Footer — `#F6F6F6`, three columns: Navigational (Home, About Me, Blog,
     Travel, Lifestyle, Fashion, Health), Recent Post (4 date + italic-title
     entries), Tags (the same 19-tag cloud); below, a copyright bar
     "Copyright © {year} All rights reserved | Made with ♥ by **Component
     Dock**" linking `https://www.componentdock.com/`.
  8. Back-to-top — appears after 400px of scroll, fixed bottom-right orange
     circle with an ArrowUp icon, smooth-scrolls to the top, listener removed
     on unmount.
- **Design tokens (from `@theme`):** brand-400 `#f75b26` (hover), brand-500
  `#f6490d`, brand-600 `#dd3f08`, gold-400 `#f7af1d`, ink-body `#333333`,
  ink-heading `#4d4d4d`, ink-soft `rgba(0,0,0,0.7)`, meta-500 `#808080`,
  card-100 `#fafafa`, footer-100 `#f6f6f6`, line-300 `#e6e6e6`, line-dash
  `#d9d9d9`, line-page `#b3b3b3`; fonts `--font-display` Grand Hotel,
  `--font-serif` Lora, `--font-sans` Open Sans, `--font-numeral` Fira Sans.
- **Icons:** lucide-react (Search, Calendar, User, MessageCircle, Share2,
  Play, Tag, Folder, Sparkle, ChevronLeft/Right, Moon, Sun, ArrowUp) plus the
  twin's inline-SVG `BrandIcon` (facebook / twitter / instagram / google) —
  lucide dropped brand glyphs.

## Requirements

### Requirement: Navbar

The system SHALL render a top navbar with the script logo, the uppercase
menu, the Blog dropdown and the dark-mode toggle.

#### Scenario: Logo and menu

- **GIVEN** the Feature page is rendered on a desktop viewport
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the wordmark in Grand Hotel cursive (40px, black,
  orange trailing dot) on the left
- **AND** a right-aligned uppercase menu (12px, `tracking-[0.16em]`, links
  `rgba(0,0,0,0.7)`) with: Home (active — orange `#F6490D` with an underline,
  `aria-current="page"`), Blog (dropdown button), Lifestyle, Travels, Gallery,
  About Me
- **AND** hovering a menu link SHALL turn it orange

#### Scenario: Blog dropdown

- **GIVEN** the menu is displayed
- **WHEN** "Blog" is hovered or focused
- **THEN** a dropdown SHALL appear with four links (Commercial, Apartment,
  House, Building) on a white card with a soft shadow and `aria-expanded`
  SHALL flip to `true`
- **AND** blurring to a target outside the dropdown SHALL close it, while
  moving focus inside the dropdown SHALL keep it open

#### Scenario: Mobile nav

- **GIVEN** a narrow viewport (below `lg`)
- **WHEN** the page is rendered
- **THEN** the menu SHALL be hidden (the source has no hamburger — match
  that; the logo stays)

#### Scenario: Dark-mode toggle

- **GIVEN** the navbar is displayed
- **WHEN** the round toggle button (`aria-label="Toggle dark mode"`) is
  clicked
- **THEN** the `dark` class SHALL be added to `<html>` and removed on the
  next click
- **AND** unmounting the navbar SHALL remove the class again

### Requirement: Hero slider

The system SHALL render a full-width hero slider with four slides, each with
a numbered text block.

#### Scenario: Slide layout

- **GIVEN** the hero slider is displayed
- **WHEN** a slide is inspected
- **THEN** it SHALL show a full-bleed background image (650px tall) with a
  faint black overlay (`bg-black/10`)
- **AND** a text block bottom-left with: an orange 60×60 square badge
  containing a white Fira Sans number (24px), a Lora 28px black title
  (`pl-20`), and an orange uppercase date (`tracking-[0.28em]`) preceded by a
  gold Sparkle icon

#### Scenario: Slide numbers

- **GIVEN** all four slides are rendered
- **WHEN** the badges are inspected
- **THEN** they SHALL show sequential numbers 1–4 with four DISTINCT
  vacation/lifestyle titles and the same date line

#### Scenario: Slider controls

- **GIVEN** the hero slider is displayed
- **WHEN** its controls are inspected
- **THEN** it SHALL provide Previous / Next buttons and a numbered dot
  indicator (1–4) with the current slide marked `aria-current="true"`
- **AND** clicking a control SHALL change the visible slide (the inactive
  slides SHALL be `aria-hidden`), wrapping in both directions

### Requirement: Blog entries

The system SHALL render four blog entries in the left content column, each
with a `#fafafa` card (category row, title, media, share rail, meta row,
article body and Continue Reading link).

#### Scenario: Entry card

- **GIVEN** the blog list is displayed
- **WHEN** an entry is inspected
- **THEN** it SHALL show, inside a `#fafafa` card (`py-8`): an uppercase
  orange category row (Lora 13px, `tracking-[0.3em]`, two links separated by
  " | "), a centered 28px italic Lora title (`#4d4d4d`), the media area, a
  centered meta row (Calendar date · User "By Stephy" · MessageCircle "5
  Comments" — 13px uppercase, gray → orange hover), the article body and an
  italic "Continue Reading" link (Lora, `px-[30px] py-[10px]`)
- **AND** entries SHALL be separated by a `1px solid #e6e6e6` bottom border
  (last entry without one)

#### Scenario: Media variants

- **GIVEN** the four entries are rendered
- **WHEN** their media areas are inspected
- **THEN** entry 1 SHALL have a 2-image gallery carousel (400px tall) with
  prev/next controls that swap the visible seed
- **AND** entries 2–3 SHALL have a single 400px cover image
- **AND** entry 4 SHALL be a video placeholder (400px, 300px on mobile) with
  a `bg-black/50` overlay (→ `0.7` on hover) and a centered 90×90 play button
  that scales on hover

#### Scenario: Share rail

- **GIVEN** an entry's media area is displayed
- **WHEN** the left edge is inspected
- **THEN** a vertical share rail SHALL sit at `-left-10` (hidden on mobile,
  `md:flex`) with a Share link and Facebook / Twitter / Google links, each
  with an accessible name

#### Scenario: Article body

- **GIVEN** an entry's description is displayed
- **WHEN** the body is inspected
- **THEN** entry 1 SHALL start with a paragraph whose first letter is a
  large drop cap (110px Georgia, floated left)
- **AND** entry 1 SHALL include an italic blockquote, a numbered list and a
  bulleted list
- **AND** every entry SHALL end with the "Continue Reading" link

### Requirement: Pagination

The system SHALL render a square-edge pagination bar below the blog list.

#### Scenario: Pages

- **GIVEN** the pagination bar is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show `«` (disabled at page 1), pages 1–4, and `»`
  (disabled at page 4) as square items (`rounded-[2px]`, `1px solid
#b3b3b3`, black text)
- **AND** page 1 SHALL be active — orange `#F6490D` background, white text,
  orange border, soft shadow, `aria-current="true"`
- **AND** clicking a page or arrow SHALL move the active page and hovering
  SHALL apply the same orange treatment

### Requirement: Sidebar

The system SHALL render the right widget sidebar with search, About Me,
Recent Post, Categories, Video Post, Tags, Gallery, Blockquote, Paragraph and
Subscribe blocks.

#### Scenario: Search

- **GIVEN** the sidebar is displayed
- **WHEN** the top block is inspected
- **THEN** it SHALL be a `#fafafa` box (`p-8`) with a text input (18px,
  white bg, `border-2 border-white`, placeholder "Enter any key to search...")
  and an orange square search button at its right (`role="search"` form)

#### Scenario: About Me

- **GIVEN** the About Me block is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show a centered italic Lora 20px heading with a 50×2px
  orange underline bar below it
- **AND** a 350px cover photo, an intro paragraph ("Hi! My Name is Steph
  …"), and four orange social icons (Facebook, Twitter, Instagram, Google)

#### Scenario: Recent Post

- **GIVEN** the Recent Post block is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show FOUR entries, each a `#fafafa` card (`p-4`) with a
  120×100 cover thumbnail, an italic 19px Lora title link and a 13px gray
  date with a Calendar icon
- **AND** the four titles SHALL be distinct (the source repeats one
  placeholder title 4×)

#### Scenario: Categories

- **GIVEN** the Categories block is displayed
- **WHEN** it is inspected
- **THEN** it SHALL list Blog, Lifestyle, Travel, Fashion as links with a
  Folder icon and `1px dashed #d9d9d9` dividers

#### Scenario: Video Post

- **GIVEN** the Video Post block is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show a 250px cover image with a centered play button and
  a dark overlay

#### Scenario: Tags

- **GIVEN** the Tags block is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show 19 uppercase tag links (Modeling, Fashion, Life,
  Blog, Workout, Vacation, Travel, Exercise, Health, News, Model, Women,
  Animals, Nature, Art, Sea, Ocean, Office, Home) with tag icons

#### Scenario: Gallery

- **GIVEN** the Gallery block is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show eight square cover-image tiles (`grid-cols-2`,
  170px tall) with a dark hover overlay and a Search icon

#### Scenario: Blockquote and Paragraph

- **GIVEN** the lower widgets are displayed
- **WHEN** they are inspected
- **THEN** the Blockquote widget SHALL show an italic quotation and the
  Paragraph widget SHALL show a lorem-style paragraph, each under a centered
  italic heading

#### Scenario: Subscribe

- **GIVEN** the Subscribe block is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show a centered email input (placeholder "Enter your
  email") and an orange pill Subscribe button
- **AND** submitting an invalid email SHALL show `role="alert"` "Please
  enter a valid email address." and set `aria-invalid`
- **AND** submitting a valid email SHALL show `role="status"` "Thanks for
  subscribing!" and clear the alert (no backend)

### Requirement: Instagram strip

The system SHALL render an Instagram strip with eight square tiles above the
footer.

#### Scenario: Tiles

- **GIVEN** the Instagram strip is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show a centered uppercase "Instagram" heading and eight
  cover-image tiles (2 → 4 → 8 columns responsive, 200px tall) with a hover
  overlay, each an accessible link ("Instagram photo 1" … "Instagram photo 8")

### Requirement: Footer

The system SHALL render a light-grey three-column footer with a copyright
bar.

#### Scenario: Columns

- **GIVEN** the footer is displayed
- **WHEN** it is inspected
- **THEN** it SHALL be on a `#F6F6F6` background with three columns:
  Navigational (Home, About Me, Blog, Travel, Lifestyle, Fashion, Health),
  Recent Post (4 date + italic-title entries), and Tags (the 19-tag cloud)

#### Scenario: Copyright

- **GIVEN** the footer bottom is displayed
- **WHEN** it is inspected
- **THEN** it SHALL show "Copyright © {year} All rights reserved | Made with
  ♥ by" followed by a link named "Component Dock" →
  `https://www.componentdock.com/`
- **AND** it SHALL contain no attribution to the source design site

### Requirement: Back-to-top

The system SHALL provide a back-to-top button.

#### Scenario: Scroll to top

- **GIVEN** the page is scrolled down past 400px
- **WHEN** the back-to-top button is clicked
- **THEN** the page SHALL scroll smoothly to the top
- **AND** the button SHALL be absent before the threshold and its scroll
  listener SHALL be removed on unmount

### Requirement: Page composition

The system SHALL compose the page in the source's section order and expose
the document title through the Next.js `metadata` export.

#### Scenario: Section order

- **GIVEN** the Feature page is rendered
- **WHEN** the document is inspected
- **THEN** it SHALL contain, in order: the navbar (`banner`), the hero
  slider (`Featured stories`), a `main` landmark holding the 4 blog articles
  - `Pagination` navigation + the `complementary` sidebar, the Instagram
    section, the `contentinfo` footer and the back-to-top button
- **AND** the first heading level 1 SHALL come from the hero slider

#### Scenario: Title via metadata

- **GIVEN** the root layout is inspected
- **WHEN** its `metadata` export is read
- **THEN** `metadata.title` SHALL be "Feature — Editorial Blog"
- **AND** the static export SHALL emit that title in `out/index.html`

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
`apps/feature/` may contain the source site's name, a URL pointing at it, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and the
commit/PR text; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/feature/` (source, tests, configs and the
  static export) is inspected
- **THEN** none SHALL contain the source site's name, its domain, or the
  source template's name
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `bash scripts/verify-app.sh feature` passes (typecheck + lint + vitest
      100% coverage + static-export build)
- [x] Section order matches the reference 1:1 (navbar [logo + menu + Blog
      dropdown + dark toggle] → hero slider [4 slides + prev/next + numbered
      dots] → blog container [4 blog entries + pagination] → sidebar [search,
      About Me, Recent Post, Categories, Video Post, Tags, Gallery,
      Blockquote, Paragraph, Subscribe] → Instagram strip → footer [3 columns + copyright] → back-to-top)
- [x] Tokens wired through `@theme`: brand orange `#F6490D` (hover
      `#f75b26`, pressed `#dd3f08`), gold `#F7AF1D`, body `#333333`,
      headings `#4d4d4d`, nav links `rgba(0,0,0,0.7)`, gray meta `#808080`,
      surfaces `#fff` / `#fafafa` / `#F6F6F6`, borders `#e6e6e6` /
      `#d9d9d9` / `#b3b3b3`, overlays `rgba(0,0,0,0.1)` / `0.5` / `0.7` /
      `0.3`, `@custom-variant dark`, fonts `--font-display/serif/sans/numeral`
- [x] Grand Hotel (logo), Lora (headings), Open Sans (body), Fira Sans
      (badge numbers) loaded via the twin's exact Google Fonts `<link>` URL
      in `layout.tsx`
- [x] Navbar: cursive 40px logo; uppercase 12px menu with Home active
      (orange + underline, `aria-current`), Blog hover/focus dropdown (4
      links, `aria-expanded`), hover orange; menu hidden below `lg` (no
      hamburger, matching source); dark-mode toggle flips `.dark` on
      `<html>` and cleans up
- [x] Hero slider: 4 slides, 650px images + `bg-black/10` overlay;
      bottom-left text block with orange 60×60 number badge (Fira Sans 24px
      white, sequential 1–4), Lora 28px title, gold Sparkle + orange
      uppercase date; prev/next + numbered dots with `aria-current`, inactive
      slides `aria-hidden`
- [x] Blog entries: 4 `article` cards on `#fafafa`, `#e6e6e6` dividers;
      orange uppercase category rows; 28px italic Lora titles; media variants
      (2-image gallery carousel / single image ×2 / video placeholder with
      play + overlay); vertical share rail; meta row (date · By Stephy · 5
      Comments); drop-cap first paragraph; italic blockquote; numbered +
      bulleted lists; "Continue Reading" italic link on all 4
- [x] Pagination: square `«` 1 2 3 4 `»`, page 1 active orange,
      `aria-current`, clamped disabled arrows, hover orange
- [x] Sidebar: search box (`#fafafa`, orange square button), About Me
      (centered italic heading + orange underline bar, 350px photo, 4 social
      icons), Recent Post (4 distinct `#fafafa` cards with 120×100 thumbs),
      Categories (4 dashed-divider links), Video Post (250px + play), Tags
      (19 uppercase links), Gallery (8 tiles + hover overlay), Blockquote,
      Paragraph, Subscribe (email input + orange pill button + alert/status
      states)
- [x] Instagram strip: "Instagram" heading + 8 tiles (responsive 2/4/8
      columns × 200px) with hover overlay
- [x] Footer `#F6F6F6` with 3 columns (Navigational, Recent Post, Tags) +
      paraphrased copyright linking Component Dock
- [x] Back-to-top button appears past 400px and smooth-scrolls; listener
      cleaned up on unmount
- [x] Title via `metadata` ("Feature — Editorial Blog"), asserted in
      `layout.test.tsx` and present in `out/index.html`
- [x] Placeholder images use
      `https://picsum.photos/seed/feature-<n>/<w>/<h>` (4 hero slides
      1600×650, 4 blog covers 900×400 + 2 gallery alternates, 4 recent-post
      thumbs 120×100, 8 gallery tiles 340×170, 8 instagram tiles 200×200,
      author 350×350, sidebar video 400×250); no assets copied
- [x] Icons from lucide-react (Search, Calendar, User, MessageCircle,
      Share2, Play, Tag, Folder, Sparkle, ChevronLeft/Right, Moon, Sun,
      ArrowUp) + the twin's inline-SVG `BrandIcon` for the brand glyphs
- [x] Dark-mode toggle present per repo conventions (`dark:` variants +
      `@custom-variant dark`)
- [x] `TEMPLATES.md` Blog line 245 marked `[x]` and README status counts
      regenerated when the run finishes
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source design site or its template name in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and the
      commit text

## Next.js port deltas (vs. the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `useEffect(() => { document.title = … })`
   becomes the `metadata` export (`title: 'Feature — Editorial Blog'`,
   `description` copied verbatim from the twin's `index.html` `<meta
name="description">`).
2. Grand Hotel / Lora / Open Sans / Fira Sans are loaded with `<link>` tags in
   the layout `<head>` — the twin's exact Google Fonts URL. `next/font` is
   not used: its loader does not run under vitest.
3. All navigation is same-page `#` anchors, so no `next/navigation` /
   `next/link` is needed (plain `<a>`), exactly as in the twin.
4. `'use client'` on exactly 6 files with state or browser effects (Navbar —
   dark toggle + dropdown, HeroSlider — active slide, BlogList — gallery
   carousel index, Pagination — active page, Sidebar — subscribe form,
   BackToTop — scroll listener); `InstagramStrip`, `BrandIcon`, `Footer`,
   `page.tsx` and `layout.tsx` stay server components. `Footer` uses
   `new Date().getFullYear()` during prerender, which static export supports.
5. The twin's `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (app root + `packages/ui`); `@theme` tokens and
   `@custom-variant dark` port unchanged, as do both `@layer base` rules.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in Navbar,
   HeroSlider, Pagination).
7. `tags` is extracted from `Sidebar.tsx` into the plain module
   `src/components/tag-cloud.ts`: `Sidebar` is a client boundary, and a
   server component (`Footer`) cannot read data exports out of a `'use client'`
   module (they become client references). Same array, same order, single
   source of truth.
8. No `localStorage`, no prerender guards — the twin's dark toggle is plain
   `useState` + `useEffect`; `src/test/setup.ts` is jest-dom only.
9. `App.test.tsx` → `src/app/page.test.tsx` (composition + attribution) +
   `src/app/layout.test.tsx` (title asserted against the `metadata` export
   and the Google Fonts `<link>`s); the nine component tests port 1:1. One
   assertion is rewritten: the twin's `queryByText(/colorlib/i)` absence check
   (a source-site string that is banned inside `apps/*`, tests and comments
   included) becomes a check that the copyright bar links Component Dock and
   contains no other anchor.
10. Static export validity: no server-only APIs, no dynamic routes, plain
    `<img>` tags (the repo's ESLint config has no `no-img-element` rule and
    `images.unoptimized: true` is set in `next.config.mjs`), so every seed
    URL survives into `out/`.
