# Template: Serif (Blog)

## Purpose

Serif is a single-page editorial magazine-style blog website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib "Sensive" blog template (see TEMPLATES.md), built under a different
name with the monorepo stack: Next.js App Router with static export + React 19

- Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Sensive" — an editorial magazine blog layout: a
  white sticky header (serif "Serif" wordmark left, centered nav
  Home/Archive/Category/Pages▾/Contact, four social icons + search button
  right, hamburger below `lg`) that fixes with a shadow past 100px scroll, a
  full-width 550px hero photo with a dark overlay and centered white serif
  text (category "Tours & Travels", headline "Amazing Places on earth", date),
  a featured-posts slider (6 editorial cards, 3 visible, black uppercase
  label chips with orange text, notch prev/next arrows, 5s autoplay), an 8/4
  grid (4 large recent posts with a white meta-bar overlay + tag line +
  excerpt + black READ MORE button inverting to orange, and pagination
  Previous / 1 / 2 / Next with page 1 current; right sidebar with four
  `#f9f9ff` widget boxes — Newsletter, Category, Popular Post, Tags), and a
  pure-black four-column footer (About Us, Newsletter with orange arrow
  button, Instagram Feed ×6, Follow Us) over a copyright bar
  (source: https://colorlib.com/wp/template/sensive/).
  TEMPLATES.md has **TWO copies** of this item (Blog line 290 and
  Magazine line 2297 — mark both `[x]` when done).
- **Preview URL:** https://preview.colorlib.com/theme/sensive/ (the live DOM
  and stylesheet were analyzed in the React twin's prep; the screenshot
  `sensive-free-template.jpg` matches: orange-accented editorial blog, sticky
  white header, photo hero, card slider, black footer).
- **Screenshot:** `sensive-free-template.jpg` — editorial blog as described
  above.
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/serif`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):** skip link → header
  (sticky white bar: serif logo, centered nav with the Pages hover/focus
  dropdown "Blog Details / Single Post / Elements" over a blue gradient
  hover (`#4dabff → #62ddff`), socials + search right, hamburger toggling a
  mobile nav that closes on link click; `data-sticky` + fixed + shadow past
  `scrollY > 100`) → main: hero (`aria-label="Hero banner"`, 550px seeded
  photo + `bg-black/30` overlay + centered h3 category / h1 headline / h4
  date) → featured slider (`aria-label="Featured posts"`, translateX track
  showing 3 of 6 cards, black chip with orange text, serif title, meta, lg
  notch arrows wrapping at both ends, 5000ms autoplay with cleanup) →
  `mx-auto max-w-7xl px-4 pb-24 sm:px-8` 8/4 grid: RecentPosts
  (`aria-label="Recent blog posts"`, 4 posts: 800×450 photo with white
  meta-bar overlay "Admin / January 12,2019 / 2 Comments", serif title,
  "Tag: travel, life style, technology, fashion" line, excerpt, black READ
  MORE button with ArrowRight inverting to orange) + Pagination
  (`aria-label="Blog pagination"`, Previous / 1 / 2 / Next, page 1
  `aria-current="page"`) in the left column, Sidebar (`aside` with four
  `#f9f9ff` boxes: Newsletter "Stay update with our latest" + email + black
  SUBSCRIBE replacing the form with a success line; Category ×5 with counts
  in white pill rows; Popular Post ×3 with 80×80 thumbs + "Admin | Dec 15";
  Tags ×8 pills) in the right) → black footer (About Us + "Learn more",
  Newsletter "Stay update with our latest" + `#191919` input + orange
  ArrowRight button, Instagram Feed 3-col ×6 thumbs, Follow Us + "Let us be
  social" + 4 socials, then the copyright bar
  `© <year> Serif. All rights reserved.` + Component Dock credit link).
- **Design tokens extracted from the twin's `index.css`:**
  - Primary brand **orange `#ff9907`** (`--color-brand`, plus a full
    `--color-primary-50…900` scale so shared `Button`/`ButtonLink` `primary`
    variants resolve to `#ff9907`): active nav link, widget-title underlines,
    label-chip text, READ MORE text, footer accents, hover states,
    `::selection`.
  - Surfaces: **`#3a414e`** ink (body text), `#000022` ink-deep (hover text),
    `#222222` coal (buttons/chips), `#191919` footer-input, `#000000`
    footer ground, `#f9f9ff` widget boxes, `#f5f9fc` slider arrows,
    `#dddddd` menu, `#ededed` hairline.
  - Meta text `#777777` / `#999999`; category `#797979`; tag `#555555`;
    dropdown hover gradient `#4dabff → #62ddff`.
  - Fonts: **Lora** (nav, headings, post titles) + **Source Sans Pro**
    (body) — Google Fonts via `<link>`.

## Requirements

### Requirement: Sticky header

The system SHALL render a sticky white header with a serif wordmark, a
centered primary navigation with a Pages dropdown, social icons, a search
button, and a mobile menu.

#### Scenario: Header content

- **GIVEN** the Serif page is rendered
- **WHEN** the header renders (navigation landmark "Main navigation")
- **THEN** it SHALL show the serif "Serif" link, the links Home, Archive,
  Category, Pages and Contact, four social icon links (Facebook, Twitter,
  Instagram, Pinterest) and a search button labelled "Search"
- **AND** the Home link SHALL carry `aria-current="page"` and the brand
  orange color
- **AND** the bar SHALL be 70px tall with the nav centered

#### Scenario: Pages dropdown

- **GIVEN** the header is rendered
- **WHEN** the pointer or keyboard focus enters the Pages item
- **THEN** a submenu labelled "Pages submenu" SHALL open with the links
  Blog Details, Single Post and Elements, each inverting to the blue
  gradient on hover
- **AND** the Pages link SHALL carry `aria-haspopup="true"` and
  `aria-expanded` reflecting the open state
- **AND** leaving the item (pointer or focus) SHALL close the submenu

#### Scenario: Sticky scroll state

- **GIVEN** the header renders at the top of the page
- **WHEN** `window.scrollY` exceeds 100
- **THEN** the nav SHALL gain `data-sticky="true"` and the `fixed` class
  with the `0 3px 16px rgba(0,0,0,0.1)` shadow
- **AND** scrolling back to ≤ 100 SHALL restore the static bar

#### Scenario: Mobile menu

- **GIVEN** the viewport is narrower than `lg`
- **WHEN** the hamburger button (labelled "Open menu" / "Close menu",
  `aria-expanded`, `aria-controls="serif-mobile-menu"`) is activated
- **THEN** a navigation landmark "Mobile navigation" SHALL open below the
  bar listing all five links with Home `aria-current`
- **AND** toggling the button or activating any link SHALL close it

### Requirement: Hero banner

The system SHALL render a full-width hero banner photo with a dark overlay
and centered white serif text.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero region labelled "Hero banner" is displayed
- **THEN** it SHALL be 550px tall with a seeded 1920×550 photo (alt "Mountain
  landscape at dusk") under a `bg-black/30` overlay
- **AND** it SHALL show the category "Tours & Travels" (`h3`), the `h1`
  headline "Amazing Places on earth", and the date "December 12, 2018"
  centered in white

### Requirement: Featured posts slider

The system SHALL render a slider of six featured cards showing three at a
time, with notch arrow controls and 5-second autoplay.

#### Scenario: Slider content

- **GIVEN** the page is rendered
- **WHEN** the slider region labelled "Featured posts" is displayed
- **THEN** it SHALL render six cards, each with a seeded 560×420 photo, a
  black uppercase chip with orange text (FASHION/TRAVEL/LIFESTYLE), a serif
  title and the meta "2 days ago"
- **AND** the track SHALL show three cards per view (`w-1/3`)

#### Scenario: Slider controls and autoplay

- **GIVEN** the slider is displayed
- **WHEN** the user inspects the controls
- **THEN** "Previous slides" / "Next slides" notch buttons (visible from
  `lg`) SHALL translate the track by `-33.333…%` per step, wrapping at both
  ends (from the first set backwards to the last set)
- **AND** the slider SHALL auto-advance every 5000ms, cleaning up its timer
  on unmount

### Requirement: Recent blog posts

The system SHALL render four large blog posts with a meta-bar overlay, tag
line, excerpt, and a READ MORE button.

#### Scenario: Post content

- **GIVEN** the page is rendered
- **WHEN** the posts region labelled "Recent blog posts" is displayed
- **THEN** it SHALL show four posts in twin order, each with a seeded
  800×450 photo (alt "Featured image for post N"), a white bottom-left meta
  bar "Admin / January 12,2019 / 2 Comments", a serif `h3` title that turns
  orange on hover, the line "Tag: travel, life style, technology, fashion",
  a lorem excerpt, and a READ MORE link with an ArrowRight icon
- **AND** the READ MORE link SHALL be a black (`bg-coal`) button with orange
  (`text-brand`) text that inverts to orange ground on hover

### Requirement: Pagination

The system SHALL render pagination below the post list.

#### Scenario: Pagination controls

- **GIVEN** the posts are displayed
- **WHEN** the pagination (navigation labelled "Blog pagination") renders
- **THEN** it SHALL show Previous, the page links 1 and 2 (labelled "Page 1"
  / "Page 2"), and Next
- **AND** page 1 SHALL carry `aria-current="page"`
- **AND** every control SHALL be a white link that does not navigate

### Requirement: Sidebar widgets

The system SHALL render a sidebar (`aside`) with four `#f9f9ff` widget
boxes: Newsletter, Category, Popular Post and Tags.

#### Scenario: Newsletter widget

- **GIVEN** the sidebar is rendered
- **WHEN** the Newsletter widget (heading "Newsletter", tagline "Stay update
  with our latest") is displayed
- **THEN** it SHALL show a required email input labelled "Enter email" and a
  black SUBSCRIBE button
- **AND** submitting SHALL replace the form with "Thanks for subscribing!"
  without navigating

#### Scenario: Category and Popular Post widgets

- **GIVEN** the sidebar is rendered
- **WHEN** the remaining widgets are displayed
- **THEN** Category SHALL list five white pill rows with name and count —
  Technology (03), Software (09), Lifestyle (12), Shopping (02), Food (10)
- **AND** Popular Post SHALL list three entries, each with an 80×80 seeded
  thumb, the line "Admin | Dec 15" and a serif title

#### Scenario: Tags widget

- **GIVEN** the sidebar is rendered
- **WHEN** the Tags widget is displayed
- **THEN** it SHALL show all eight tag pills — project, love, technology,
  travel, software, life style, design, illustration — as links that invert
  to black/orange on hover
- **AND** each widget title SHALL carry the 4px orange underline accent

### Requirement: Footer

The system SHALL render a pure-black footer with four columns, a newsletter
form, an Instagram grid, a social column, and a copyright bar.

#### Scenario: Footer columns

- **GIVEN** the page is rendered
- **WHEN** the footer (contentinfo) is displayed on `#000000`
- **THEN** it SHALL show the "Serif" serif logo + "About Us" blurb + "Learn
  more" link, the Newsletter column ("Stay update with our latest", required
  `#191919` email input "Enter your email", orange ArrowRight submit
  labelled "Subscribe to newsletter"), the Instagram Feed column with six
  72px seeded thumbs, and the Follow Us column ("Let us be social" + four
  social icons)
- **AND** submitting the footer newsletter SHALL replace the form with
  "Thanks for subscribing!" without navigating

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom bar renders
- **THEN** it SHALL show "© <year> Serif. All rights reserved." and a
  separate link to `https://www.componentdock.com/` labelled "Component
  Dock"

### Requirement: Page composition

The system SHALL compose all sections in a single page with a skip link, the
banner/main/contentinfo landmarks, the reference section order, and the
exported metadata.

#### Scenario: Full page render

- **GIVEN** the Serif app is rendered
- **WHEN** the page loads
- **THEN** the first tab stop SHALL be a "Skip to main content" link to
  `#main`
- **AND** the header SHALL be in the banner landmark, the hero / featured
  slider / recent posts SHALL be in the main landmark, and the footer SHALL
  be in the contentinfo landmark
- **AND** the main sections SHALL appear in the order "Hero banner",
  "Featured posts", "Recent blog posts", with the footer last
- **AND** the exported metadata title SHALL be "Serif — Blog"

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

The application SHALL NOT carry the source design's provenance: no file under
`apps/serif/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the
commit/PR text; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/serif/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (from the React twin)

1. `document.title` effect in `App.tsx` (`documentTitle = 'Serif — Blog'`) →
   `metadata` export in `src/app/layout.tsx` (title "Serif — Blog",
   description from the twin's `index.html` with "React" → "Next.js");
   asserted by `layout.test.tsx` instead of `App.test.tsx`'s
   `document.title`.
2. The twin's Google Fonts `<link>` (Lora 400/700 + Source Sans Pro
   300/400/600/700) moves into the root layout's `<head>`;
   `layout.test.tsx` asserts the hoisted stylesheet. `next/font` is avoided
   because its bundler-only loader does not run under vitest.
3. Vite `src/index.css` → `src/app/globals.css` with `@import
'tailwindcss'` + `@source` for the app root and `packages/ui/src`, the
   twin's `@theme` tokens 1:1 (primary scale + brand `#ff9907`, ink
   `#3a414e`, ink-deep `#000022`, coal `#222222`, footer-input `#191919`,
   meta `#777777`/`#999999`, cat `#797979`, tag `#555555`, widget
   `#f9f9ff`, arrow `#f5f9fc`, menu `#dddddd`, hairline `#ededed`,
   sky `#4dabff → #62ddff`, `--font-serif` Lora, `--font-sans` Source Sans
   Pro) and the `@layer base` rules (smooth scroll, white/`#3a414e` body,
   orange `::selection`).
4. `App.tsx` composition → `src/app/page.tsx` (server component) rendering
   the same DOM tree: `div` shell → skip link → `Header` → `main` (Hero →
   FeaturedSlider → the 8/4 grid: RecentPosts + Pagination in the left
   column, Sidebar in the right) → `Footer`. All `href="#"` anchors stay
   plain `<a>` (no router; static export has no client-side navigation).
5. `'use client'` on exactly 4 files — `Header` (sticky + menu + dropdown
   state), `FeaturedSlider` (slide index + 5000ms interval),
   `NewsletterWidget` (form state) and `Footer` (form state); `page`,
   `layout`, `Hero`, `RecentPosts`, `Pagination`, `Sidebar`,
   `CategoryWidget`, `PopularPostWidget`, `TagCloudWidget` and
   `SocialIcons` stay server components.
6. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   `Header`, `SocialIcons` — no `Button`/`ButtonLink` usage in this app; all
   buttons are plain elements styled by the twin's classes).
7. Vite entry (`main.tsx`, `index.html`, `vite.config.ts`, the
   `injectUiSource` plugin) is dropped: the App Router route segment provides
   the entry and `globals.css` carries explicit `@source` directives; static
   export via `next.config.mjs` `output: 'export'` +
   `images.unoptimized: true` (all images are plain `<img>` with seeded
   picsum URLs).
8. `App.test.tsx` splits into `layout.test.tsx` (metadata + font stylesheets
   - `lang`) and `page.test.tsx` (skip link, landmark composition, section
     order of the three labelled main regions, shell classes); the seven
     component test files port 1:1 with no assertion deltas (the slider's
     initial `translateX(-0%)` assertion already tolerates `0%` via
     `/translateX\(-?0%\)/`).
9. Provenance scrub: no file under `apps/serif/` may name the source design
   or its domain (the twin's neutral "reference content/stylesheet" wording
   in `data.ts`/`globals.css` is kept; the fixed-copy note is reworded to
   avoid PR-specific language if needed).
10. `package-lock.json` is committed (npm workspaces), unlike the React
    repo's bun lockfile rule.

## Recreation decisions (inherited from the twin)

- Brand name "Sensive" → "Serif"; multi-page links (Archive, Category, all
  dropdown children, Read More/READ MORE/Learn more, tag/category pills,
  social links) are decorative anchors to `#`.
- Photos → seeded picsum placeholders (`picsum.photos/seed/serif-<n>/…`):
  hero 1920×550, slider cards 560×420 (6), post thumbs 800×450 (4), popular
  thumbs 100×100 (3), footer Instagram 100×100 (6); no assets copied.
- Icons → lucide-react (`ChevronDown`, `ChevronLeft`, `ChevronRight`,
  `Menu`, `Search`, `X`, `ArrowRight`); the four brand social icons are
  hand-inlined SVG paths (never copied assets).
- Copy quirks of the twin are kept: "Stay update with our latest" (footer +
  sidebar), the fixed typos documented in the twin ("Category", "Tags",
  "Instagram Feed", "SUBSCRIBE"), lorem excerpts.
- The featured slider is a tiny `useState` translateX track (the source uses
  owl-carousel); hero is a static photo section; sticky header is a scroll
  listener with `data-sticky`.
- Skip link "Skip to main content" (existing convention).

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] App typechecks (`npx tsc --noEmit`)
- [x] Lint clean (`npx eslint .` → 0 errors)
- [x] Tests at 100% coverage (lines/functions/branches/statements) for the
      app
- [x] Build succeeds (`npm run build -w @free-nextjs-templates/serif`,
      static export produces `out/index.html` with the metadata title "Serif
      — Blog", the Lora + Source Sans Pro stylesheet, the componentdock.com
      credit and the rendered `serif-*` picsum seeds)
- [x] Section order matches the React twin 1:1 (skip link → Header → Hero →
      Featured posts slider → Recent posts + Pagination → Sidebar → Footer)
- [x] Design tokens from the twin used in `@theme` (brand #ff9907 + primary
      scale, ink #3a414e, coal #222222, widget #f9f9ff, meta #777777/#999999,
      Lora serif, Source Sans Pro sans)
- [x] Header: sticky white bar with serif logo, centered five-link nav with
      the Pages hover/focus dropdown (aria-haspopup/aria-expanded, gradient
      hover), socials + search right, `scrollY > 100` fixed + shadow state,
      mobile menu opening/closing on toggle and link
- [x] Hero: 550px seeded photo + `bg-black/30` overlay + centered white
      category/h1/date
- [x] Featured slider: 6 cards, 3 visible, black chip with orange text,
      notch arrows wrapping at both ends, 5000ms autoplay with cleanup
- [x] Recent posts: 4 posts with meta-bar overlay, tag line, excerpt,
      black→orange READ MORE button; pagination Previous / 1 / 2 / Next with
      `aria-current` on 1
- [x] Sidebar: 4 widget boxes — Newsletter success replace, Category ×5 with
      counts, Popular Post ×3 with "Admin | Dec 15", Tags ×8 pills
- [x] Footer `#000000`: About Us + Learn more, Newsletter form with orange
      arrow button (success replace), Instagram Feed ×6, Follow Us ×4,
      copyright bar + Component Dock credit link
- [x] `'use client'` on exactly 4 files (`Header`, `FeaturedSlider`,
      `NewsletterWidget`, `Footer`); `page`/`layout`/`Hero`/`RecentPosts`/
      `Pagination`/`Sidebar`/widgets/`SocialIcons` are server components
- [x] No ColorLib/source-slug strings anywhere under `apps/serif/`;
      provenance lives in this spec, TEMPLATES.md and the commit text
- [x] TEMPLATES.md: BOTH Sensive rows (Blog line 290, Magazine line 2297)
      marked `[x]`
