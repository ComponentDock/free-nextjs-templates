# Template: Ivory (Blog)

## Purpose

Ivory is a single-page personal blog template in the free-nextjs-templates
monorepo. It is a Next.js App Router recreation of the ColorLib free "Blanca"
personal blog website template design (see TEMPLATES.md, Blog category, line
249), built under a different name with the monorepo stack: Next.js (static
export) + React 19 + Tailwind CSS 4 + TypeScript. The React pipeline's
`ivory` app (`/root/free-react-templates/apps/ivory`) is the primary
reference — this port follows it section-for-section.

## Design reference (replication findings)

- **Original:** ColorLib "Blanca" — minimalist, elegant personal lifestyle
  blog: a slim top utility bar (greeting + email left, social icons + search
  right), a giant script wordmark logo over a right-aligned tiny uppercase
  tagline, a centered uppercase nav with a 2px underline on hover/current, a
  full-width hero slider of 3 photo slides with square white-outline dots
  (bottom-left) and white square prev/next buttons, a circular "Subscribe to
  my YouTube channel" badge overlapping the hero's bottom-right corner, a
  2-column body (blog posts centered in a col-lg-9 main column + col-lg-3
  sidebar: about-me bio, recent posts, black tag pills, ad banner), numbered
  square pagination (01. 02. 03.), and a footer with 4 recent-post columns,
  a full-width Instagram strip, and a dark bottom bar with copyright +
  social icons (source: https://colorlib.com/wp/template/blanca/).
- **Live preview REACHABLE:** `https://preview.colorlib.com/theme/blanca/`
  (HTTP 200, ~31.8KB HTML). DOM + `style.css` (23.2KB) + `css/bootstrap.min.css`
  + `css/swiper.min.css` extracted and analyzed; tokens below come from
  `style.css`.
- **Visual design (from screenshot `blanca-free-template.jpg` + DOM):**
  clean, minimalist, magazine-style personal blog on white. The screenshot
  shows the thin top bar ("HELLO WORLD, MY NAME IS BLANCA" left, email +
  social icons + search right), the large flowing black script logo "Blanca"
  with tiny letterspaced "PERSONAL BLOG" under it, a small uppercase menu
  (HOME · FEATURES · PORTFOLIO · BLOG · ABOUT ME · CONTACT), then a
  full-width golden-hour photograph with white square arrows at the edges
  and small square dots bottom-left. Overlapping the hero's bottom-right
  corner: a circular lime-green widget ("Subscribe" in script over a photo,
  "TO MY YOUTUBE CHANNEL" in tiny caps). Below: a centered blog post
  (uppercase gray date, dark title, gray tags), and the start of the "I'm
  Amelia Smith" bio in the sidebar. Palette is monochrome (white, ink
  `#2f2f2f`, grays) with the lime-green appearing only in the subscribe
  badge.
- **Section order (1:1) from the DOM:**
  1. Header (`header.site-header`):
     - `div.top-header-bar` → greeting "Hello world, My name is Blanca" and
       "Contactme@email.com" (12px uppercase `letter-spacing: .08rem`,
       `#afafaf`, desktop only) left; 6 social icons (pinterest, facebook,
       twitter, dribbble, behance, linkedin, 24×24px, `#bec4c9`, hover
       `#2f2f2f`) + 300px search input (`background: #f5f5f5`, only
       `border-bottom: 2px solid #d5d5d5`, italic 12px `#afafaf`,
       right-aligned) right.
     - Branding: `h1.site-title` → script logo "Blanca" (72px, 112px
       ≥576px, `#2f2f2f`) + `p.site-description` "Personal Blog" (10px,
       uppercase, `letter-spacing: .26rem`, `#9d9d9d`, right-aligned,
       width 284px).
     - Nav: centered uppercase 12px links Home (current), Features,
       Portfolio, Blog, About Me, Contact; hover/current
       `border-bottom: 2px solid #2f2f2f`; 4-line hamburger below lg.
  2. Hero slider (`margin-top: 40px`): 3 full-width photo slides
     (auto-advancing carousel), 12×12px square dots bottom-left
     (`bottom: 30px; left: 38px`, 2px white border, active filled white),
     54×54px white square prev/next buttons (`left/right: 42px`, arrows
     `#3a3a3a`, hidden <768px).
  3. Subscribe badge: circular lime-green (`#9acd32`) disc, 160px, photo
     avatar, "Subscribe" in script (~36px, `#2f2f2f`), "To my Youtube
     Channel" 12px uppercase `#afafaf`; absolutely positioned overlapping
     the hero's bottom-right corner (`z-index: 99`).
  4. Blog list (`.single-page`, `padding-top: 165px` → 0 ≥992px,
     `padding-bottom: 100px`) → `col-lg-9`: 3× `.content-wrap`
     (`margin-top: 110px`, `text-align: center`, `#afafaf`): posted-date
     (12px uppercase), `h2.entry-title` (30px `#2f2f2f`), tags (16px
     `#afafaf`), featured image (margin-top 42px), excerpt (14px
     `line-height: 2rem`, left), footer row: "Share" label (18px) + 5
     icons (16px `#afafaf`, hover `#2f2f2f`), 200px black "Read more"
     button (white 14px), "N Comments" link (right ≥992px).
  5. Pagination (`margin-top: 100px`): 40×40px squares, 11px, `#2f2f2f`
     on `#f0f0f0`; active/hover invert to white on `#2f2f2f`. Items:
     "01." (active), "02.", "03.".
  6. Sidebar (`col-lg-3`, `margin-top: 290px` ≥992px): about-me (centered
     `h2` "I'm Amelia Smith" 30px + blurb 14px `#afafaf`), 4 recent posts
     (img, 11px uppercase date, 18px title, 12px tags; centered → left
     ≥576px), black tag pills (white 11px uppercase, `padding: 14px 25px`,
     tags Music, Love, Car, Stories, Photography, Music, Car), ad banner
     (full-width img).
  7. Footer (`padding-top: 100px`, `border-top: 1px solid #d8d8d8`):
     4 recent-post columns (185px img + date + 18px title + underlined
     "read more"; 2-up md, 4-up xl), 7-image Instagram strip (2-up → 5-up
     → fluid), dark bar (`background: #2f2f2f`, padding 22px 0):
     copyright left (13px `#b8b8b8`), social icons right (`#74797e`,
     white on hover).

## Design tokens (extracted from `style.css`)

- Fonts (NO Google Fonts in the original — custom @font-face files; DO NOT
  copy them, substitute with Google Fonts):
  - **HelveticaNeueLTPro-Md** — body + all sans text. Substitute:
    **Montserrat** (weights 400/500/600) via Google Fonts `<link>` in
    `layout.tsx`.
  - **BeyondTheMountains** — script for logo + "Subscribe" heading.
    Substitute: **Dancing Script** (weights 400/700).
- Ink: **`#2f2f2f`** — body text, headings, logo, nav links, read-more
  button bg, tag pills bg, footer bar bg, pagination active bg.
- Grays: `#afafaf` (meta), `#9d9d9d` (site description), `#b8b8b8`
  (copyright), `#bec4c9` (header social), `#74797e` (footer social),
  `#3a3a3a` (slider arrow glyphs).
- Surfaces: page `#fff`; search input `#f5f5f5`; pagination `#f0f0f0`;
  search bottom border `#d5d5d5`; footer top border `#d8d8d8`.
- Accent: **none in CSS** — the lime-green belongs to the subscribe badge
  photo; rendered as a circular lime-green (`#9acd32`) disc with a photo
  avatar on top.
- Shapes: everything SQUARE (`border-radius: 0`) — slider bullets 12×12px
  (2px white border, active filled), slider arrows 54×54px white squares,
  read-more 200px block button, pagination 40×40px squares, tag pills
  `padding: 14px 25px`, search input with only a 2px bottom border.
- Layout rhythm: branding padding 40px 0; hero `margin-top: 40px`;
  `.single-page` padding 165px top (0 ≥992px) / 100px bottom;
  `.content-wrap` margin-top 110px; `.sidebar` margin-top 290px ≥992px;
  section gaps 100px (pagination, tags-list, sidebar-ads, footer top
  padding); footer-bar padding 22px 0.

## Requirements

### Requirement: Top bar

The system SHALL render a slim utility top bar with a greeting + email on
the left and social icons + a search field on the right.

#### Scenario: Greeting and email

- **GIVEN** the Ivory page is rendered
- **WHEN** the top bar is displayed
- **THEN** it SHALL show the greeting "Hello world, My name is Ivory" in
  small uppercase letterspaced gray text on the left (desktop only)
- **AND** it SHALL show an email "Contactme@email.com" next to it in the
  same style

#### Scenario: Social icons and search

- **GIVEN** the top bar is displayed
- **WHEN** the right side is inspected
- **THEN** it SHALL show six social icon links (24px) in light gray
  `#bec4c9` that darken to `#2f2f2f` on hover
- **AND** it SHALL show a search input with `#f5f5f5` background, no side
  borders, a 2px `#d5d5d5` bottom border, italic gray text, right-aligned
  on desktop (300px wide), whose form SHALL submit without navigating

### Requirement: Branding and navigation

The system SHALL render a centered script wordmark logo with a tiny
uppercase tagline, plus a centered uppercase navigation with a 2px
underline hover/current state and a mobile hamburger.

#### Scenario: Logo

- **GIVEN** the header is displayed
- **WHEN** the branding area is rendered
- **THEN** it SHALL show the wordmark "Ivory" centered in a script font
  (Dancing Script), ~72px on mobile and 112px from 576px up, in `#2f2f2f`
- **AND** it SHALL show "Personal Blog" beneath it: 10px, uppercase,
  `letter-spacing: .26rem`, gray `#9d9d9d`, right-aligned under the logo

#### Scenario: Navigation

- **GIVEN** the header is displayed
- **WHEN** the nav is rendered
- **THEN** it SHALL show centered uppercase 12px letterspaced links: Home
  (current), Features, Portfolio, Blog, About Me, Contact
- **AND** the current link and hovered links SHALL get a 2px solid
  `#2f2f2f` bottom border
- **AND** a hamburger toggle (4 lines) SHALL be shown on viewports below
  lg and expand/collapse the menu with `aria-expanded`
- **AND** a dark-mode toggle SHALL flip a `dark` class on `<html>`

### Requirement: Hero slider

The system SHALL render a full-width hero slider of three photo slides with
square white-outline pagination dots (bottom-left) and white square
prev/next buttons (visible on md+).

#### Scenario: Slides

- **GIVEN** the hero section is displayed
- **WHEN** the slider is rendered
- **THEN** it SHALL show three full-width photo slides, auto-advancing on
  an interval and manually selectable via dots and arrows
- **AND** it SHALL show 12px square dots near the bottom-left (2px white
  outline; active dot filled white, `aria-current`)
- **AND** it SHALL show 54px white square prev/next buttons with dark
  arrows at the sides on md+ screens, wrapping around at both ends

### Requirement: Subscribe badge

The system SHALL render a circular "Subscribe to my YouTube channel" badge
overlapping the hero's bottom-right corner.

#### Scenario: Badge content

- **GIVEN** the hero section is displayed
- **WHEN** the subscribe widget is rendered
- **THEN** it SHALL be positioned at the bottom-right of the hero,
  overlapping its edge, on a circular lime-green disc with a photo avatar
- **AND** it SHALL show "Subscribe" in the script font (~36px, `#2f2f2f`)
  and "To my Youtube Channel" in 12px uppercase letterspaced gray
- **AND** it SHALL link to the channel (href "#subscribe")

### Requirement: Blog list

The system SHALL render three centered blog posts in the main column, each
with date, title, tags, featured image, excerpt, share row, read-more
button and comments count.

#### Scenario: Post content

- **GIVEN** the blog list is displayed
- **WHEN** a post is rendered
- **THEN** it SHALL show a small uppercase gray date (e.g. "January 30,
  2018"), a 30px `#2f2f2f` title, and gray hashtag tags (16px) beneath it
- **AND** it SHALL show a full-width featured image, then left-aligned
  14px/2rem excerpt paragraphs
- **AND** it SHALL show a footer row: "Share" label + 5 social icons
  (hover darken), a black 200px "Read more" button, and an "N Comments"
  link right-aligned on desktop

### Requirement: Pagination

The system SHALL render numbered square pagination (01. 02. 03.) with the
active page inverted.

#### Scenario: Page numbers

- **GIVEN** the blog list is displayed
- **WHEN** the pagination is rendered
- **THEN** it SHALL show 40px square links "01." (active), "02.", "03."
  in `#2f2f2f` on `#f0f0f0`
- **AND** the active page and hovered links SHALL invert to white text on
  `#2f2f2f`

### Requirement: Sidebar

The system SHALL render a right sidebar with an about-me bio, four recent
posts, a tag pill cloud, and an ad banner.

#### Scenario: Bio and recent posts

- **GIVEN** the sidebar is displayed
- **WHEN** the top widgets are rendered
- **THEN** it SHALL show a centered "I'm Amelia Smith" heading (30px) with
  a 14px gray blurb below
- **AND** it SHALL show four recent-post entries (photo, 11px uppercase
  gray date, 18px title, small gray tags), centered on mobile and
  left-aligned from 576px

#### Scenario: Tags and ad

- **GIVEN** the sidebar is displayed
- **WHEN** the lower widgets are rendered
- **THEN** it SHALL show black pill tags (white 11px uppercase text,
  `padding: 14px 25px`, inline-block flow) with at least six tags
- **AND** it SHALL show a full-width placeholder ad banner below them

### Requirement: Footer

The system SHALL render a footer with four recent-post columns, a
full-width Instagram image strip, and a dark bottom bar with copyright +
social icons.

#### Scenario: Footer columns and Instagram strip

- **GIVEN** the footer is displayed
- **WHEN** it is rendered
- **THEN** it SHALL have `padding-top: 100px` and a 1px `#d8d8d8` top
  border
- **AND** it SHALL show four recent-post columns (185px thumbnail + date +
  18px title + underlined "read more" link), 2-up on md and 4-up on xl
- **AND** it SHALL show a full-width row of seven Instagram images below
  (2-up → 5-up → fluid)

#### Scenario: Footer bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom bar is rendered
- **THEN** it SHALL have a `#2f2f2f` background with 22px vertical padding
- **AND** it SHALL show the copyright line left (13px `#b8b8b8`,
  referencing the recreation, no source-site attribution) and social icons
  right (`#74797e`, white on hover)

### Requirement: Static export metadata

The system SHALL export as a static Next.js site: `output: 'export'`, the
page title supplied through the `metadata` export of `layout.tsx`
("Ivory — Personal Blog"), and Google Fonts loaded via `<link>` tags in
`layout.tsx` (no server-only APIs, no dynamic routes).

#### Scenario: Static export

- **GIVEN** the app is built with `npm run build --workspace
  @free-nextjs-templates/ivory`
- **WHEN** the export completes
- **THEN** `apps/ivory/out/index.html` SHALL exist and contain the title
  "Ivory — Personal Blog"
- **AND** the layout SHALL export `metadata` whose `title` matches that
  title (asserted by `layout.test.tsx`)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
content: it SHALL NOT change the footer's own layout or copy beyond the
credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/ivory/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/ivory/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `bash scripts/verify-app.sh ivory` passes (typecheck + lint + vitest
      100% coverage + static-export build)
- [x] Section order matches the original 1:1 (top bar → branding → nav →
      hero slider → subscribe badge → blog list ×3 → pagination → sidebar
      → footer columns → Instagram strip → footer bar)
- [x] Tokens wired through `@theme`: ink `#2f2f2f`, meta `#afafaf`,
      description `#9d9d9d`, copyright `#b8b8b8`, header social `#bec4c9`,
      footer social `#74797e`, arrow `#3a3a3a`, search bg `#f5f5f5`,
      search border `#d5d5d5`, pagination bg `#f0f0f0`, footer border
      `#d8d8d8`, lime accent `#9acd32` for the subscribe disc
- [x] Montserrat (400/500/600) + Dancing Script (400/700) loaded via
      Google Fonts `<link>` in `layout.tsx` — no copied @font-face files
- [x] All shapes square (radius 0): slider dots/arrows, read-more button,
      pagination squares, tag pills; search input has only a bottom border
- [x] Hero slider: 3 slides, square outline dots bottom-left (active
      filled), white square arrows visible md+, auto-advance 5s
- [x] Subscribe badge: circular lime-green disc + avatar + script
      "Subscribe" + uppercase tagline, overlapping hero bottom-right
- [x] Blog post layout: centered header block (date → title → tags),
      featured image, left-aligned excerpt, share row + 200px black
      read-more + comments count
- [x] Sidebar margin-top 290px on desktop (aligned with first post);
      about-me centered, recent posts, black tag pills, ad banner
- [x] Footer: 4 recent-post columns, 7-image Instagram strip, dark bar
      (copyright left, social right, white hover)
- [x] Placeholder images use `https://picsum.photos/seed/ivory-<n>/<w>/<h>`;
      no assets copied from the original
- [x] `'use client'` on exactly 3 files (TopBar, Navbar, HeroSlider) —
      everything else stays a server component
- [x] `npx openspec validate --specs` passes for this spec
- [x] README status counts regenerated after the run
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
