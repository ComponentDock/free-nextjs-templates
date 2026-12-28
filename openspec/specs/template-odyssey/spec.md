# Template: Odyssey (Travel Blog Template)

## Purpose

Odyssey is a single-page travel/lifestyle blog website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib "Ruft" blog template (see TEMPLATES.md), built under a different name
with the monorepo stack: Next.js App Router with static export + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Ruft" — a travel/lifestyle blog layout: fixed
  transparent navbar (paper-plane logo + "Ruft" wordmark) that turns purple on
  scroll, a full-width hero photo under a flat purple gradient overlay with a
  centered two-line serif headline and carousel arrows on the right, an
  overlapping featured-post slider card, a two-column body (5 blog post rows +
  right sidebar with search, author, popular posts, categories and a
  newsletter), and a dark 4-column footer
  (source: https://colorlib.com/wp/template/ruft/).
  TEMPLATES.md has **THREE copies** of this item (Blog line 288, Business line
  496 and Magazine line 3079 — mark all three `[x]` when done).
- **Preview URL:** https://preview.colorlib.com/theme/ruft/ (the live DOM +
  `css/main.css` were analyzed in the React twin's prep; the screenshot
  `ruft-free-template.jpg` matches: purple-accented travel blog, hero photo
  with centered white serif headline, pill buttons, light `#f9f9ff` widgets).
- **Screenshot:** `ruft-free-template.jpg` — travel/lifestyle blog as
  described above.
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/odyssey`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** skip link → fixed
  navbar (paper-plane logo + "Odyssey" wordmark; links Home, Category,
  Archive, Pages ▾, Blog ▾, Contact — Pages/Blog have dropdowns; transparent
  over the hero, `bg-brand/90` once scrolled past 40px; hamburger mobile
  panel with the same links and dropdowns) → main: hero (3-slide full-width
  seeded photo carousel under a flat `rgba(128,80,250,0.8)` gradient overlay,
  centered white two-line serif h1 "Charter Yacht" / "The Luxury Of
  Traveling", prev/next round arrow buttons on the right, labelled dot
  indicators) → featured post slider overlapping the hero by `-mt-16/-mt-24`
  (white card with author avatar + name, date/type/category/comment meta,
  serif title link, excerpt, pill "Read More"; `translateX` track with ‹ ›
  round controls below) → 8/4 grid: BlogList (5 post rows, each photo →
  serif `h3` title link → excerpt → pill "continue Reading" → white meta card
  with author avatar + date/type/category/comment, then pagination Previous /
  01 02 03 04 09 / Next with round pill controls) + Sidebar (5 bordered
  rounded widget boxes: non-navigating search form with circular purple
  search button; author widget with avatar "Charlie ALison Barber" / "Senior
  blog writer" / bio / 4 social icons; Popular Posts ×4 with thumbs +
  "02 hours ago"; "Post Categories" ×7 pill rows with counts — quirk
  "Techlology" 37 kept; non-navigating Newsletter email + full-width purple
  "Subscribe Now" button with success/error feedback) → dark footer
  (`bg-ink #222222`: About Us blurb, Newsletter "Stay updated with our latest
  trends" + pill email form with purple arrow button, Instagram Feed 4-col ×8
  thumbs, "Follow Us" "Let us be social" + 4 socials, bottom bar copyright +
  Component Dock credit).
- **Design tokens extracted from the twin's `index.css`:**
  - Primary brand **purple `#8050fa`** (`--color-brand`, plus a full
    `--color-primary-50…900` scale so shared `Button`/`ButtonLink` `primary`
    variants resolve to `#8050fa`): scrolled navbar `bg-brand/90`, banner
    overlay `rgba(128,80,250,0.8)`, search/subscribe buttons, hover states,
    `::selection`.
  - Surfaces: **`#f9f9ff`** mist (pill button ground), `#ffffff` cards,
    **`#222222`** ink (footer + body text), `#e9e9e9` soft (borders).
  - Meta text **`#888888`**; card shadow `0 10px 30px rgba(0,0,0,0.05)`;
    pill buttons radius 25px (`rounded-full`), section rhythm `py-16 /
md:py-[120px]`.
  - Fonts: **Playfair Display** (serif headings, hero h1 weight 300) +
    **Roboto** (body/nav/meta sans) — Google Fonts via `<link>`.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with a logo, the site name
"Odyssey", navigation links, dropdown submenus, a mobile menu, and a
scroll-aware background.

#### Scenario: Navbar content

- **GIVEN** the Odyssey page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show a paper-plane logo mark and the site name
  "Odyssey"
- **AND** the navbar SHALL show links Home, Category, Archive, Pages, Blog,
  and Contact
- **AND** Pages and Blog SHALL be dropdown toggles with `aria-expanded` that
  reveal their child links (Elements; Blog Details)
- **AND** the Home link SHALL carry `aria-current="page"`
- **AND** the navbar SHALL be fixed to the top of the viewport

#### Scenario: Scrolled navbar background

- **GIVEN** the navbar is fixed at the top
- **WHEN** the user scrolls past 40px
- **THEN** the navbar SHALL switch from transparent to the purple background
  (`bg-brand/90` ≈ `rgba(128,80,250,0.9)`)
- **AND** scrolling back SHALL restore the transparent state

#### Scenario: Mobile menu

- **GIVEN** the viewport is narrower than the `lg` breakpoint
- **WHEN** the visitor activates the menu control
- **THEN** the control SHALL toggle `aria-expanded` and swap Menu/X icons
- **AND** the panel SHALL list all six nav items with the same dropdown
  behaviour
- **AND** activating a link (plain or dropdown child) SHALL close the panel

### Requirement: Banner hero

The system SHALL render a full-width hero with an image carousel, a flat
purple gradient overlay, and a two-line level-1 headline.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a level-1 heading with two lines: "Charter Yacht"
  and "The Luxury Of Traveling", centered and white
- **AND** the hero SHALL show three seeded photo slides crossfading under a
  purple gradient overlay (`from-brand/80 to-brand/80`)

#### Scenario: Hero carousel controls

- **GIVEN** the hero is displayed
- **WHEN** the user inspects the hero
- **THEN** previous/next round arrow buttons SHALL be visible on the right
  side of the hero
- **AND** one indicator dot per slide SHALL exist, labelled "Go to slide N",
  with the active dot marked `aria-current="true"`
- **AND** activating an arrow or dot SHALL switch the visible slide, wrapping
  around at both ends

### Requirement: Featured post slider

The system SHALL render a carousel of featured posts overlapping the hero,
each with an author/meta line, title, excerpt, and a read-more button.

#### Scenario: Slider content

- **GIVEN** the page is rendered
- **WHEN** the post slider section is displayed (region labelled "Featured
  posts")
- **THEN** it SHALL show four featured post slides
- **AND** each slide SHALL contain the author avatar + "Marvel Maison", the
  meta line (date "13th Oct, 2018", "Image Post", "Food & Travel", "03
  Comments"), a serif title link, an excerpt, and a pill "Read More" link

#### Scenario: Slide navigation

- **GIVEN** the post slider is displayed
- **WHEN** the user activates the ‹ › controls below the track
- **THEN** the track SHALL translate by `-100%` per step, wrapping from the
  last slide back to the first and back again

### Requirement: Blog post list

The system SHALL render a list of five blog posts, each with a thumbnail, a
meta card, a title, an excerpt, a continue-reading link, and pagination.

#### Scenario: Post list content

- **GIVEN** the page is rendered
- **WHEN** the blog list section is displayed (region labelled "Blog posts")
- **THEN** it SHALL show five post items
- **AND** each post SHALL show a seeded photo link, a serif `h3` title link,
  an excerpt, a pill "continue Reading" link, and a white meta card with the
  author avatar/name and the date/type/category/comment meta line

#### Scenario: Pagination

- **GIVEN** the blog list is displayed
- **WHEN** the pagination renders (navigation labelled "Blog pagination")
- **THEN** it SHALL show Previous, the page numbers 01, 02, 03, 04 and 09,
  and Next
- **AND** page 01 SHALL carry `aria-current="page"`
- **AND** every control SHALL be a round pill link that does not navigate

### Requirement: Sidebar widgets

The system SHALL render a sidebar with a search widget, an author widget, a
popular posts list, a categories list, and a newsletter widget.

#### Scenario: Sidebar search

- **GIVEN** the sidebar is rendered (complementary landmark "Sidebar")
- **WHEN** the user inspects the search widget
- **THEN** it SHALL show a text input labelled "Search Posts" and a circular
  purple submit button labelled "Search"
- **AND** submitting SHALL not navigate

#### Scenario: Sidebar author widget

- **GIVEN** the sidebar is rendered
- **WHEN** the author widget is displayed
- **THEN** it SHALL show an avatar, the author name "Charlie ALison Barber",
  the role line "Senior blog writer", a short bio, and four social icon
  links

#### Scenario: Popular posts

- **GIVEN** the sidebar is rendered
- **WHEN** the popular posts widget is displayed
- **THEN** it SHALL show four entries, each with a thumbnail, a serif title
  link, and a "02 hours ago" timestamp

#### Scenario: Post categories

- **GIVEN** the sidebar is rendered
- **WHEN** the categories widget is displayed
- **THEN** it SHALL list seven categories as pill rows with name and count
  (Techlology 37, Lifestyle 24, Fashion 59, Art 29, Food 15, Architecture
  09, Adventure 44 — the source typo "Techlology" is kept as copy)

#### Scenario: Newsletter subscribe

- **GIVEN** the sidebar newsletter widget is rendered
- **WHEN** the user submits the email form
- **THEN** an invalid address SHALL show `role="alert"` "Please enter a
  valid email address."
- **AND** a valid address SHALL show `role="status"` "Thanks for
  subscribing!"
- **AND** submitting SHALL not navigate

### Requirement: Footer

The system SHALL render a footer with an About column, a Newsletter column,
an Instagram feed column, a social column, and a bottom bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed on the `#222222` ground
- **THEN** it SHALL show the serif headings "About Us", "Newsletter",
  "Instagram Feed" and "Follow Us"
- **AND** the About column SHALL show a lorem blurb
- **AND** the Newsletter column SHALL show "Stay updated with our latest
  trends" and a pill email form with a purple arrow submit button that does
  not navigate
- **AND** the Instagram column SHALL show eight square seeded thumbnails in a
  4-column grid
- **AND** the Follow Us column SHALL show "Let us be social" and four social
  icon links
- **AND** the bottom bar SHALL show the copyright line and the Component Dock
  credit link

### Requirement: Page composition

The system SHALL compose all sections in a single page with a skip link, the
banner/main/contentinfo landmarks, the reference section order, and the
exported metadata.

#### Scenario: Full page render

- **GIVEN** the Odyssey app is rendered
- **WHEN** the page loads
- **THEN** the first tab stop SHALL be a "Skip to main content" link to
  `#main`
- **AND** the navbar SHALL be in the banner landmark, all sections SHALL be
  in the main landmark, and the footer SHALL be in the contentinfo landmark
- **AND** the sections SHALL appear in the order Hero, Featured posts,
  Blog posts (+ pagination), Sidebar, with the footer last
- **AND** the exported metadata title SHALL be "Odyssey — Travel Blog
  Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer. The credit replaces the source's own credit line and SHALL NOT
change the footer's layout otherwise.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer bottom bar is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/odyssey/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/odyssey/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` → `metadata` export in
   `src/app/layout.tsx` (title "Odyssey — Travel Blog Template",
   description from the twin's `index.html` with "React" → "Next.js");
   asserted by `layout.test.tsx` instead of `App.test.tsx`'s
   `document.title`.
2. The twin's Google Fonts `<link>` (Playfair Display 300/400/600/700 +
   Roboto 400/500/700) moves into the root layout's `<head>`;
   `layout.test.tsx` asserts the hoisted stylesheet. `next/font` is avoided
   because its bundler-only loader does not run under vitest.
3. Vite `src/index.css` → `src/app/globals.css` with `@import
'tailwindcss'` + `@source` for the app root and `packages/ui/src`, the
   twin's `@theme` tokens 1:1 (primary scale + brand `#8050fa`, ink
   `#222222`, mist `#f9f9ff`, soft `#e9e9e9`, meta `#888888`,
   `--font-serif` Playfair Display, `--font-sans` Roboto) and the
   `@layer base` rules (smooth scroll, white/`#222` body, brand
   `::selection`).
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → skip link → `Navbar` → `main` (Hero →
   PostSlider → the 8/4 grid: BlogList in the left column, Sidebar in the
   right) → `Footer`. All `href="#"` anchors stay plain `<a>` (no router;
   static export has no client-side navigation).
5. `'use client'` on exactly 5 files — `Navbar` (scroll + menu + dropdown
   state), `Hero` (slide index), `PostSlider` (slide index), `Sidebar`
   (newsletter form state) and `Footer` (form `onSubmit` handler); `page`,
   `layout`, `BlogList` and `SocialIcons` stay server components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `Navbar`, `Hero`, `SocialIcons`; `Button`/`ButtonLink` in `PostSlider`,
   `BlogList`, `Sidebar`).
7. Vite entry (`main.tsx`, `index.html`, `vite.config.ts`, the
   `injectUiSource` plugin) is dropped: the App Router route segment provides
   the entry and `globals.css` carries explicit `@source` directives; static
   export via `next.config.mjs` `output: 'export'` +
   `images.unoptimized: true` (all images are plain `<img>` with seeded
   picsum URLs).
8. `App.test.tsx` splits into `layout.test.tsx` (metadata + font stylesheet
   - `lang`) and `page.test.tsx` (skip link, landmark composition, section
     order, shell classes); the six component test files port 1:1. One
     assertion delta: the twin's `PostSlider.test.tsx` expects
     `translateX(-0%)` for the initial track position, but this jsdom's CSSOM
     normalizes `-0%` to `0%` when reading `style.transform` back — the three
     assertions expect `translateX(0%)` (the component is unchanged and still
     renders `translateX(-0%)`).
9. Provenance scrub: no file under `apps/odyssey/` may name the source
   design or its domain (the twin's neutral "reference design" wording in
   `globals.css` is kept).
10. `package-lock.json` is committed (npm workspaces), unlike the React
    repo's bun lockfile rule.

## Recreation decisions (inherited from the twin)

- Brand name "Odyssey" replaces the source name; multi-page links (Category,
  Archive, Pages, Blog, Contact and all dropdown children) are decorative
  anchors to `#`.
- Photos → seeded picsum placeholders (`picsum.photos/seed/odyssey-<n>/…`):
  hero slides 1600×800 (3), slider + blog post thumbs 800×450 (4 + 5),
  author avatar 48×48, sidebar author 96×96, popular thumbs 72×72 (4),
  Instagram feed 100×100 (8); no assets copied.
- Icons → lucide-react (paper-plane `Send`, chevrons, Menu/X, Calendar,
  Coffee, Image, MessageCircle, Search, ArrowRight); the four brand social
  icons are hand-inlined SVG paths (never copied assets).
- Original content quirks are kept as copy: "Techlology" (category count 37),
  "Charlie ALison Barber", lorem excerpts.
- The hero and featured slider use tiny `useState` carousels with labelled
  controls (the source uses owl-carousel); the featured slider overlaps the
  hero with `-mt-16 md:-mt-24`.
- Skip link "Skip to main content" (existing convention).

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx tsc --noEmit`)
- [x] Lint clean (`npx eslint .` → 0 errors)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for the
      app
- [x] Build succeeds (`npm run build -w @free-nextjs-templates/odyssey`,
      static export produces `out/index.html` with the metadata title, the
      Playfair Display + Roboto stylesheet, the componentdock.com credit and
      the rendered `odyssey-*` picsum seeds)
- [x] Section order matches the React twin 1:1 (skip link → Navbar → Hero →
      Featured post slider → Blog list + pagination → Sidebar → Footer)
- [x] Design tokens from the twin used in `@theme` (brand #8050fa + primary
      scale, ink #222222, mist #f9f9ff, soft #e9e9e9, meta #888888, Playfair
      Display serif, Roboto sans)
- [x] Navbar: fixed bar, paper-plane logo + "Odyssey", Home/Category/Archive + Pages▾/Blog▾/Contact with dropdowns, transparent → `bg-brand/90` on
      scroll, Home `aria-current`, mobile menu opening/closing on toggle and
      link
- [x] Hero: 3-slide seeded photo carousel under the purple gradient overlay,
      centered white two-line serif h1, right-side prev/next arrows, labelled
      dots with `aria-current`, wrap-around navigation
- [x] Featured slider: 4 slides with author + 4-item meta line, serif title,
      excerpt, pill Read More; ‹ › controls translating the track with
      wrap-around
- [x] Blog list: 5 post rows (photo, serif title, excerpt, continue Reading,
      white author meta card) + pagination Previous / 01 02 03 04 09 / Next
      with `aria-current` on 01
- [x] Sidebar: 5 bordered widgets — non-navigating search with circular
      purple button, author widget (avatar/name/role/bio/4 socials), Popular
      Posts ×4 with "02 hours ago", Post Categories ×7 pill rows with counts
      ("Techlology" quirk kept), non-navigating Newsletter with success/error
      feedback
- [x] Footer `#222222`: About Us blurb, Newsletter tagline + pill form with
      purple arrow button (no navigation), Instagram Feed 8 squares in 4
      columns, Follow Us 4 icons, copyright bar + Component Dock credit link
- [x] `'use client'` on exactly 5 files (`Navbar`, `Hero`, `PostSlider`,
      `Sidebar`, `Footer`); `page`/`layout`/`BlogList`/`SocialIcons` are
      server components
- [x] No ColorLib/source-slug strings anywhere under `apps/odyssey/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [x] TEMPLATES.md: ALL THREE Ruft rows (Blog line 288, Business line 496,
      Magazine line 3079) marked `[x]`
