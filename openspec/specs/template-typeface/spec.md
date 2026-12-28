# Template: Typeface (Minimal Blog Template)

## Purpose

Typeface is a single-page minimal-blog landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Wordify" website template design (see TEMPLATES.md — ONE row,
line 299; mark it `[x]` when done), built under a different name with the
monorepo stack: Next.js App Router with static export, React 19, Tailwind CSS
4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Wordify" — minimal blog template
  (source: https://colorlib.com/wp/template/wordify/). `<title>` in the live
  preview: "Wordify – Minimal Blog Template".
- **Preview URL:** `https://preview.colorlib.com/theme/wordify/` (screenshot
  in TEMPLATES.md: `wordify-free-template.jpg`). Bootstrap-based grid with a
  Font Awesome icon set and one custom stylesheet.
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/typeface`
  — already implemented this design faithfully; ported section-for-section.
  Its measurements (rendered DOM + reference stylesheet) are quoted below.
- **Visual design:** a framed white sheet on a textured `#ccc` page
  background: 20px page padding + a 1px `#efefef` border with no top border
  around a `max-w-[1250px]` white container. Signature purple `#6610f2`
  utility top bar (social icons at 50% white on the left, dark-purple search
  field on the right), a huge centered Josefin Sans wordmark (90px desktop /
  40px mobile) with a mobile-only hamburger, an uppercase centered nav with
  two hover/click dropdowns (Travel, Categories), a full-bleed 500px
  featured-posts hero slider (30% black overlay → 40% on hover, purple
  category badge, dot indicators, hover-revealed prev/next arrows, 5s
  autoplay), then a two-column body: "Latest Posts" 2-column card grid
  (cards framed in a 1px `#efefef` border with no top border, dim/lift on
  hover) with circular pagination, and a right sidebar (search box, author
  bio card with the avatar popping over the border, "Popular Posts",
  "Categories" with dotted separators and grey counts, dotted tag cloud).
  Dark `#262626` footer with four columns (About Us + image, Latest Post,
  Quick Links, Social) and a centered copyright bar. Body font Inconsolata
  300/18px/1.9, headings Josefin Sans.
- **Section order (1:1, from the twin's `App.tsx`):**
  1. `TopBar` — `bg-brand` (`#6610f2`) utility bar: social links
     (twitter, facebook, instagram, youtube) at `text-white/50` on the left,
     a `role="search"` form on the right (placeholder "Type keyword to
     search...", `#510bc4` field → `#3d0894` on focus, lucide `Search` icon).
  2. `Logo` — centered `h1` wordmark "Typeface" (`font-heading`, 40px/90px)
     with the mobile hamburger button (`aria-expanded`, `aria-controls=
     "site-nav"`, lucide Menu/X).
  3. `Navbar` (`id="site-nav"`) — desktop centered row of uppercase links
     (Home `[aria-current=page]`, Business, Travel ▾, Categories ▾, About,
     Contact); the two dropdowns toggle on click (`aria-expanded`,
     `aria-haspopup`) and open on hover, children styled
     `hover:bg-brand hover:text-white`; when `menuOpen` is true a second
     mobile collapse list (`bg-line`, `md:hidden`) renders every link plus
     indented dropdown children.
  4. `HeroSlider` — `aria-label="Featured posts"` region, 500px, background
     photo `picsum.photos/seed/typeface-{1,2,3}/1600/900`, `bg-black/30`
     overlay → `group-hover:bg-black/40`, purple uppercase category badge
     (Food / Travel / Sports), `PostMeta` in white, headline + excerpt
     capped at 50% width on desktop, prev/next round arrows revealed on
     hover, three-dot indicator row at `bottom-[100px]`, 5000ms
     autoplay interval with wrap-around.
  5. `BlogGrid` — h2 "Latest Posts" + 8 `latestPosts` cards in a
     `md:grid-cols-2` grid (image on top, body framed
     `border border-card-border border-t-0`), each with `PostMeta`, title
     and excerpt, then `Pagination` (‹ 1 2 3 4 5 › — 40px circles, active
     page filled brand purple, prev/next clamped).
  6. `Sidebar` — search input ("Type a keyword and hit enter"), bio card
     (avatar `typeface-4` popping over the top border, "David Craig",
     bio text, "Read my bio" button, 4 socials), "Popular Posts" (3 rows:
     80px thumb + title + date), "Categories" (Food 12, Travel 22,
     Lifestyle 37, Business 42, Adventure 14 — dotted separators, grey
     counts that darken on hover), "Tags" (6 dotted-underline links).
  7. `Footer` (`bg-footer` `#262626`) — About Us (image `typeface-13` +
     text + "Read More"), Latest Post (3 rows with `date • N comments`),
     Quick Links (5), Social (5 labeled icon links), centered
     `Copyright © <year> All Rights Reserved | Made with ♥ by Typeface`, and
     the Component Dock credit line.
- **Design tokens (from the twin's `src/index.css`, ported 1:1 into
  `src/app/globals.css`):** brand `#6610f2`, brand-hover `#8540f5`,
  brand-dark `#510bc4`, brand-darker `#3d0894`, footer `#262626`,
  card-border `#efefef`, line `#e6e6e6`, input `#f7f7f7`, ink `#000`,
  body `#6c757d`, muted `#b3b3b3`, page `#ccc`;
  `--font-heading: 'Josefin Sans'`, `--font-body: 'Inconsolata'`;
  `@layer base` sets the `#ccc` page background, 18px/1.9/300 body text and
  the brand `::selection`.

## Next.js conversion decisions (what differs from the React twin)

- `App.tsx` + Vite `document.title` `useEffect` → `src/app/page.tsx`
  (`'use client'` — it owns the `menuOpen` state shared by `Logo` and
  `Navbar`, exactly like `App.tsx`) + `metadata` export in
  `src/app/layout.tsx` (title `documentTitle` "Typeface — Minimal Blog
  Template", description from the twin's `index.html` with "React" →
  "Next.js").
- `index.html` Google Fonts `<link>` tags → the root layout `<head>`
  (`Inconsolata:wght@300;400` + `Josefin+Sans:wght@400;600;700`,
  `display=swap`; React 19 hoists them into `document.head`, verified in the
  export and in `layout.test.tsx`).
- Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
  `@source` for the app root and `packages/ui`, `@theme` + `@layer base`
  ported 1:1).
- `'use client'` on exactly **4 files** — `page.tsx` (menu state),
  `Navbar.tsx` (dropdown state), `HeroSlider.tsx` (index state + autoplay
  effect), `Pagination.tsx` (page state); `layout.tsx`, `TopBar`, `Logo`,
  `BlogGrid`, `PostMeta`, `Sidebar`, `SocialIcon` and `Footer` carry no
  directive (they join the client graph through `page`).
- `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
  `Navbar`, `HeroSlider`, `Pagination`, `PostMeta`).
- Copyright line already reads "made with ♥ by Typeface" in the twin (it
  names this app like the other ports) — copied verbatim, so `src/data.ts`
  is byte-identical to the twin's.
- No react-router anywhere (single hash-linked page); `lucide-react` icons
  (ChevronDown, ChevronLeft, ChevronRight, Menu, MessageCircle, Search, X)
  and inline simple-icons SVG paths kept as-is; picsum.photos seeded
  placeholders kept as-is (`typeface-1…13`).
- Static export stays valid: no server-only APIs, no dynamic routes, forms
  preventDefault only (no network).

## Requirements

### Requirement: Top utility bar

The system SHALL render a purple utility bar with social links on the left
and a labeled search form on the right.

#### Scenario: Bar content

- **GIVEN** the Typeface page is rendered
- **WHEN** the top bar is displayed
- **THEN** it SHALL show social icon links for Twitter, Facebook, Instagram
  and YouTube with accessible names
- **AND** SHALL show a `role="search"` form whose input has the placeholder
  "Type keyword to search..." and `aria-label` "Search the site"

#### Scenario: Search styling

- **GIVEN** the top-bar search form is rendered
- **WHEN** the input is inspected
- **THEN** it SHALL use the dark-purple field color (`#510bc4`) that darkens
  (`#3d0894`) on focus, with white placeholder text and a trailing search
  icon

### Requirement: Logo and mobile menu toggle

The system SHALL render the brand wordmark as the level-1 heading with a
mobile-only hamburger that reports its state.

#### Scenario: Wordmark

- **GIVEN** the page is rendered
- **WHEN** the header is displayed
- **THEN** an `h1` SHALL contain a link with the text "Typeface"
- **AND** the heading SHALL use the Josefin Sans display face at 90px on
  desktop and 40px on mobile

#### Scenario: Hamburger state

- **GIVEN** the header is rendered
- **WHEN** the hamburger is toggled
- **THEN** its `aria-label` SHALL switch between "Open navigation menu" and
  "Close navigation menu"
- **AND** `aria-expanded` SHALL report `false` → `true` → `false`
- **AND** `aria-controls` SHALL point at `site-nav`

### Requirement: Main navigation with dropdowns

The system SHALL render an uppercase centered navigation with two toggling
dropdowns and a mobile collapse list.

#### Scenario: Desktop links

- **GIVEN** the navigation is rendered
- **WHEN** the desktop row is displayed
- **THEN** it SHALL show the links Home, Business, Travel, Categories,
  About and Contact
- **AND** Home SHALL carry `aria-current="page"`

#### Scenario: Dropdown toggling

- **GIVEN** the navigation is rendered
- **WHEN** the Travel (or Categories) dropdown button is activated
- **THEN** `aria-expanded` SHALL toggle on that button
- **AND** the children (Travel: Asia, Europe, Dubai, Africa, South
  America; Categories: Lifestyle, Food, Adventure, Travel, Business) SHALL
  be exposed as links
- **AND** opening one dropdown SHALL close the other

#### Scenario: Mobile collapse

- **GIVEN** the hamburger has opened the menu (`menuOpen` true)
- **WHEN** the navigation is rendered at a mobile viewport width
- **THEN** a second list SHALL render every nav link plus indented
  dropdown children (two copies of each link exist in the DOM)

### Requirement: Featured-posts hero slider

The system SHALL render a full-bleed carousel of three featured posts with
arrows, dot indicators and autoplay.

#### Scenario: Slide content

- **GIVEN** the slider is rendered
- **WHEN** the first slide is displayed
- **THEN** it SHALL show the purple category badge (Food), the `PostMeta`
  row (Mira Cole · March 15, 2018 · 3), the shared headline and the slide
  excerpt over a 30%-black photo overlay
- **AND** the overlay SHALL darken to 40% on hover of the region

#### Scenario: Manual navigation

- **GIVEN** the slider is rendered
- **WHEN** the next/previous arrows or a dot are activated
- **THEN** the active dot SHALL expose `aria-current="true"` on exactly one
  dot
- **AND** the index SHALL wrap around in both directions (previous from
  slide 1 → slide 3)

#### Scenario: Autoplay

- **GIVEN** the slider is mounted
- **WHEN** 5000ms elapse
- **THEN** the slider SHALL advance to the next slide automatically

### Requirement: Latest Posts grid

The system SHALL render the "Latest Posts" section as a two-column card grid
followed by circular pagination.

#### Scenario: Card grid

- **GIVEN** the Latest Posts section is displayed
- **WHEN** the section renders
- **THEN** it SHALL show the h2 "Latest Posts" and eight `article` cards in
  a two-column grid (one column on mobile)
- **AND** each card SHALL show the image, `PostMeta`, the shared headline
  and its own excerpt, framed by a `#efefef` border with no top border
- **AND** the card body SHALL dim, lift and gain a shadow on hover

#### Scenario: Pagination

- **GIVEN** the pagination navigation (`aria-label` "Page navigation") is
  rendered
- **WHEN** the controls are used
- **THEN** it SHALL show ‹, pages 1–5 and › as 40px circles with page 1
  active (`aria-current="page"`) by default
- **AND** the number buttons SHALL jump directly to a page
- **AND** prev/next SHALL clamp at pages 1 and 5

### Requirement: Sidebar widgets

The system SHALL render a right sidebar with a search box, an author bio
card, popular posts, categories and tags.

#### Scenario: Search and bio

- **GIVEN** the sidebar is rendered
- **WHEN** the widgets are displayed
- **THEN** the search input SHALL have the placeholder "Type a keyword and
  hit enter" with `aria-label` "Search the blog"
- **AND** the bio card SHALL show the avatar image (name "David Craig"),
  the heading "David Craig", the bio text, the "Read my bio" button and
  social links for Facebook, Twitter, Instagram and YouTube
- **AND** the avatar SHALL overlap the card's top border

#### Scenario: Popular posts

- **GIVEN** the sidebar is rendered
- **WHEN** the "Popular Posts" widget is displayed
- **THEN** it SHALL list three rows, each with a thumbnail, the shared
  headline and the date

#### Scenario: Categories and tags

- **GIVEN** the sidebar is rendered
- **WHEN** the "Categories" widget is displayed
- **THEN** it SHALL list Food 12, Travel 22, Lifestyle 37, Business 42 and
  Adventure 14 separated by dotted lines, counts in grey darkening on hover
- **AND** the "Tags" widget SHALL show the six tag links (Travel,
  Adventure, Food, Lifestyle, Business, Freelancing) with dotted
  underlines

### Requirement: Dark footer

The system SHALL render a dark four-column footer with a copyright bar and
the Component Dock credit.

#### Scenario: Footer columns

- **GIVEN** the page is rendered
- **WHEN** the footer (`contentinfo`) is displayed
- **THEN** it SHALL show "About Us" (image + text + "Read More" link),
  "Latest Post" (three rows with `date • 3 comments`), "Quick Links" (five
  links) and "Social" (five labeled icon links: Twitter, Facebook,
  Instagram, Vimeo, YouTube)
- **AND** the copyright bar SHALL read `Copyright © <year> All Rights
  Reserved | Made with ♥ by Typeface`

#### Scenario: Footer credit

- **GIVEN** the footer is displayed
- **WHEN** the credit line is inspected
- **THEN** it SHALL contain a link to `https://www.componentdock.com/`
  whose text names Component Dock

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner, a
main landmark and a contentinfo landmark, on the framed white sheet.

#### Scenario: Full page render

- **GIVEN** the Typeface app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose TopBar/Logo/Navbar in the banner
  landmark, HeroSlider + BlogGrid + Sidebar in the main landmark
  (`id="main"`), and the Footer in the contentinfo landmark
- **AND** the whole sheet SHALL sit on the `#ccc` page background with 20px
  padding and a `#efefef` frame with no top border
- **AND** the document title SHALL be "Typeface — Minimal Blog Template"

#### Scenario: Skip link

- **GIVEN** the page is rendered
- **WHEN** the skip link is inspected
- **THEN** it SHALL be an sr-only-until-focused link targeting `#main` with
  the text "Skip to content"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer. The credit is chrome, not source content: it SHALL NOT change
the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/typeface/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/typeface/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npx openspec validate --specs` passes for
      `openspec/specs/template-typeface`
- [ ] `bash scripts/verify-app.sh typeface` passes (typecheck + lint +
      100% coverage tests + build)
- [ ] Section order matches the reference 1:1: purple top bar → centered
      wordmark + hamburger → uppercase nav with two dropdowns → hero slider
      → Latest Posts grid + pagination → sidebar (search, bio, popular,
      categories, tags) → dark footer
- [ ] Brand purple `#6610f2` + its hover/dark shades, `#262626` footer,
      `#efefef` frame, `#ccc` page background in `@theme`; Josefin Sans +
      Inconsolata loaded via Google Fonts `<link>` in the root layout
- [ ] Slider autoplays at 5000ms, wraps in both directions, arrows revealed
      on hover; pagination clamps at pages 1 and 5
- [ ] Placeholder images seeded `picsum.photos/seed/typeface-<n>/...`; no
      source assets copied
- [ ] `'use client'` on exactly 4 files (`page`, `Navbar`, `HeroSlider`,
      `Pagination`); `layout`, `TopBar`, `Logo`, `BlogGrid`, `PostMeta`,
      `Sidebar`, `SocialIcon` and `Footer` carry no directive
- [ ] Commit text records: source template (Wordify), preview URL, design
      tokens, and what differs (new name, placeholder images, metadata
      title, static forms)
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
- [ ] TEMPLATES.md Wordify row (line 299) flipped `[~]` early and `[x]` at
      bookkeeping
