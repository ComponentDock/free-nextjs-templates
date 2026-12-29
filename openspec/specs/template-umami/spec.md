# Template: Umami (Food & Drinks / Blog)

## Purpose

Umami is a single-page food magazine / recipe-blog landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Yummy 2" website template design
(source: https://colorlib.com/wp/template/yummy-2/, slug `yummy-2`), built
under a DIFFERENT name (Umami — the Japanese loanword for the savory fifth
taste, evoking a food magazine brand) per the monorepo naming mandate, with
the monorepo stack: Next.js App Router with static export, React 19,
Tailwind CSS 4 + TypeScript.

See TEMPLATES.md — the row appears 3×: Blog line 303, Business line 1322,
Food Drinks line 1878; all three rows point to the same source, one prep
covers all; verified with `grep -c 'wp/template/yummy-2/'` = 3; mark all
three `[x]` when done.

Source: https://colorlib.com/wp/template/yummy-2/ (free food magazine
website template)
Preview URL: https://preview.colorlib.com/theme/yummy/ (catalogue alias —
see §Reference identity)
React twin (PRIMARY reference): `/root/free-react-templates/apps/umami`

## Reference identity (this row owns the shared directory — measured 2026-10-24)

The catalogue map keys **two** ColorLib posts to one demo directory, and
this row is the side that directory actually belongs to:

| key                 | `details`                                                                                                    | thumbnail                                              |
| ------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------ |
| `yummy` (bare slug) | `/wp/template/yummy-2/` — "Yummy – Free Food **Magazine** Website Template Design 2026", tag `Restaurant`    | `yummy-free-template-768x605.jpg`                      |
| `catalog-134132`    | `/wp/template/yummy/` — "Yummy – Free **Creative Food Blog** Website Template", tag `Blog Website Templates` | `yummy-minimal-food-blog-website-template-768x632.jpg` |

`colorlibPreviewAliases` carries `"yummy-2":"yummy"`, so no
`theme/yummy-2/` directory exists — the row's own slug is reachable only as
`theme/yummy/` (200, 21,709 B). The live directory renders **this** design:
serif-italic "Yummy / Food Blog" wordmark, nav Home · Pages · Recipes ·
Best Of · Contact, the `March 10, 2019` post grid — checked against this
row's thumbnail on 2026-10-24 (`yummy-free-template.jpg`, the magazine
layout), and opposite of the coral "Yummy Blog" collage that rows for the
other post show.

Consequences: (a) `template-zesty` cites `theme/yummy/` too and therefore
describes the design that renders there — the sibling design has no demo on
any prefix (`yummy-2`, `yummy2`, `yummy-blog`, `yummy1`, `bootstrap/yummy`,
`bb/yummy` all 404) and no archive zip; (b) this document is the
authoritative prep for anything built from that URL; (c) `apps/zesty` and
`apps/umami` ship that one served design — repointing a row is a catalogue
decision, not a rebuild.

## Design reference (replication findings)

- **Original:** ColorLib "Yummy 2" — free food magazine website template
  (categories: Blog, Business, Food & Drinks; released April 2026; License
  CC BY 3.0; credits: images from Unsplash; Bootstrap Framework template).
  The template is multipage (index.html, about-me.html, categories.html,
  recipe.html, blog.html, contact.html); this recreation covers the **home
  page (index.html)** as a single-page landing per repo convention.
- **Live reference:** `https://preview.colorlib.com/theme/yummy/` answers
  HTTP 200, 21,709 B (19,422 B after stripping the injected print-media
  `@font-face` block and the Insights beacon), with its own stylesheet
  `.../theme/yummy/css/style.css` at 42,720 B, sha256 `d08c771dd457…`.
  The earlier ThemeWagon mirror (`themewagon.github.io/yummy2/`) is gone
  (404), and the official `theme/yummy-2/` path 404s — the live
  `theme/yummy/` directory plus the TEMPLATES.md screenshot
  (`yummy-free-template.jpg`, AVIF 1200×946) are the reference. ⚠️ The
  React twin shipped before the re-probe and follows the screenshot/mirror
  evidence; the two agree 1:1.
- **Visual design:** clean, minimal, white food magazine aesthetic.
  Centered serif-italic wordmark logo ("Umami" + small uppercase "FOOD
  BLOG" tagline + cooking-pot/chef-hat icon — recreated as text + lucide
  icon, never copying `img/logo.png`); centered nav with the active link
  underlined in hot pink; hero = a 3-column grid whose center column is a
  large featured recipe (photo + overlapping white caption box with grey
  date + bold title) flanked by four smaller posts (photo + centered title
  caption below); then a light-grey section ("Top Recipes this Week") with
  a distinctive **right-aligned white bold heading on a hot-pink
  rectangle** overlapping the section top; then a second pink-boxed section
  ("Featured Recipes") with a large featured card + smaller cards; footer
  on a pale grey-blue band with logo + blurb, a "Subscribe to our
  newsletter" email form, social icons, and a copyright bar. Hover on any
  post image = translucent hot-pink overlay + white icon.
- **Section order (1:1 from the live demo index DOM):**
  1. Header (`header-section`): centered logo; centered nav — Home (active,
     pink underline), Pages (dropdown: About Me, Categories, Recipe, Blog,
     Contact), Recipes, Best Of, Contact; search icon on the right (opens a
     search input "Search here…"); mobile menu (slicknav in the source →
     hamburger menu).
  2. Hero "Page Top Recipe" (`page-top-recipe`): 3-column grid, center
     column wider with the LARGE featured item — photo (≈745px tall), white
     caption box overlapping the photo bottom (margin-top -56px) with grey
     date "March 10, 2019" (14px, 700) + H3 title "Cannellini Aglio e Olio
     with Salmon" (#353535, 700); side columns each hold two smaller posts
     (photo ≈311px + centered H4 title below): "Raw Vegan Carrot Cake Bites
     with Avocado", "One Pot Weeknight Lasagna Soup Recipe" (left); "Beef
     Burger with French Fries and Salad", "Raspberry Pancakes with Honey and
     Butter" (right). Hover: pink overlay + white icon.
  3. "Top Recipes this Week" (`top-recipe`, bg `#F8F9FB`, `.spad` 100px
     padding): pink section-title box (white bold right-aligned H5,
     absolutely positioned, overlapping the section top); left = one LARGE
     item (photo ≈514px + pink category tag + H4 title + excerpt); right =
     list of 4 SMALL items (photo ≈145px + tag + H4 + excerpt). Items: One
     Pot Weeknight Lasagna Soup Recipe (Desert), One Pot Weeknight Lasagna
     Soup Recipe (Vegan), Veggie soup with Mushrooms (Meat lover), Caramel
     Ice Cream with Berries (Desert), Fresh Octopus with lime juice
     (Desert). Category tag = inline pink box, white 12px 700 uppercase,
     padding 4px 25px.
  4. "Featured Recipes" (`feature-recipe`): same pink section-title box;
     large featured card "Sunday Brunch: Spaghetti and Eggs Recipe" (photo
     → H4 + excerpt) + smaller recipe cards with distinct titles.
  5. Footer (`footer-section`, bg `#EAEDF2`, padding-top 70px): left =
     logo + about blurb (grey `#7a818d`); right = "Subscribe to our
     newsletter" + email input ("Your e-mail") + pink submit button;
     social icons (Instagram, Pinterest, Facebook, Twitter, Youtube);
     bottom bar "© <year> … All rights reserved | Made with ♥ by Umami"
     (the source's own credit line is replaced per naming mandate).
  - Extras (repo standard): skip-to-content link, back-to-top floating
    button, cookie banner (Decline / Accept All), mobile menu
    (`aria-expanded`). The source has NO dark mode and NO sticky navbar —
    do NOT add dark mode for this template.
- **Multi-page fidelity note:** the source is 7 HTML pages; this
  recreation ships the home page only. Nav items pointing to other pages
  stay as in-page anchors/dropdown labels (`data.ts` hrefs are `#` hashes);
  contact form + Google Maps (source `contact.html` only) are OUT of scope.

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                                                |
| --------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in this prep) | `#fc0254` | live sheet paints it ×47 — `background` on `.header-section .nav-menu .main-menu ul li a:after`; style.css (42,720 B, sha256 d08c771dd457) · <https://preview.colorlib.com/theme/yummy/> |

- **Brand primary = hot pink `#FC0254`** (active nav link + underline,
  section-title boxes, category tags, submit button bg, hover overlays).
- **Brand secondary = light pink `#FF5581`** (`.primary-btn` background).
- Text: headings/body **`#353535`** (700 weight for titles); date/labels
  grey `#878787`; footer blurb grey `#7a818d`; cookie bar `#222`.
- Backgrounds: white `#fff` (page, hero caption boxes); light section
  `#F8F9FB` (Top Recipes); footer band `#EAEDF2`; divider `#e5e5e5`;
  copyright bar text `#b8c1d0`.
- Fonts: **"PT Sans"** 400/700 for body/nav/headings; the LOGO wordmark is
  a **Playfair Display italic** 600/700 — both via Google Fonts `<link>`
  in the root layout (never copy font files).
- Buttons: **SHARP** — the live sheet sets no `border-radius` on
  `.subscribe-form button` (`background:#FC0254; padding:17px 40px;
min-width:205px`); the only radii in the set are Bootstrap's. (The React
  twin ships `rounded-full` on the subscribe button and asserts it — see
  §Fidelity delta.)
- Section rhythm: `.spad` = 100px top/bottom padding; section-title box =
  `#FC0254` bg, width ≈470px, right-aligned white bold H5, padding 18px 0
  - 40px right, absolutely positioned overlapping the section top
    (top: -57px).
- Photos → seeded picsum placeholders (`picsum.photos/seed/umami-<n>/…`;
  hero ≈800×745, side posts ≈380×311, top-recipe large ≈570×514, small
  ≈230×145, featured large ≈570×514, featured smalls ≈380×311); icons →
  lucide-react (Search, Menu, X, ChefHat, ChevronDown, ArrowUp, Plus) +
  inline SVG brand icons (Instagram, Pinterest, Facebook, Twitter,
  Youtube); no dark mode; newsletter form = client-side validation with
  inline success state (no backend).

Umami lives in `apps/umami` and uses shared components from `packages/ui`
(`cn` in `Navbar`).

## Requirements

### Requirement: Header with logo, nav, and search

The system SHALL render a header with a centered serif-italic wordmark logo,
a centered navigation bar with a dropdown and a search toggle, and a mobile
menu.

#### Scenario: Header content

- **GIVEN** the Umami page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the site name "Umami" in a serif italic
  style with a small uppercase tagline "FOOD BLOG" and a food-themed icon
  (chef hat)
- **AND** the header SHALL show nav links Home (active), Pages, Recipes,
  Best Of, and Contact
- **AND** the active (Home) link SHALL use the pink accent color with an
  underline

#### Scenario: Pages dropdown

- **GIVEN** the header is rendered
- **WHEN** the user activates the "Pages" nav item
- **THEN** a dropdown SHALL expand listing About Me, Categories, Recipe,
  Blog, and Contact
- **AND** the dropdown SHALL collapse when the user activates it again or
  presses Escape

#### Scenario: Search toggle

- **GIVEN** the header is rendered
- **WHEN** the user presses the search icon
- **THEN** a search input (placeholder "Search here…") SHALL appear
- **AND** the search input SHALL be dismissible (Escape or a close action)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the mobile navigation SHALL expand and the button SHALL reflect
  the expanded state via `aria-expanded`

### Requirement: Hero page-top-recipe grid

The system SHALL render a 3-column recipe grid whose center column holds a
large featured recipe with an overlapping caption box, flanked by four
smaller posts.

#### Scenario: Featured recipe

- **GIVEN** the page is rendered
- **WHEN** the hero grid is displayed
- **THEN** the center column SHALL show a large recipe photo
- **AND** a white caption box SHALL overlap the photo's bottom edge
  containing a grey date "March 10, 2019" and a bold title "Cannellini
  Aglio e Olio with Salmon"

#### Scenario: Side posts

- **GIVEN** the hero grid is displayed
- **WHEN** the user inspects the side columns
- **THEN** the left column SHALL show two smaller posts, each with a photo
  and a centered title below ("Raw Vegan Carrot Cake Bites with Avocado",
  "One Pot Weeknight Lasagna Soup Recipe")
- **AND** the right column SHALL show two smaller posts ("Beef Burger with
  French Fries and Salad", "Raspberry Pancakes with Honey and Butter")

#### Scenario: Hover effect

- **GIVEN** a recipe post is displayed
- **WHEN** the user hovers over its photo
- **THEN** a translucent pink overlay SHALL appear with a white icon

### Requirement: Top Recipes this Week

The system SHALL render a light-grey section with a pink section-title box
and a two-column layout of a large recipe card and a list of small recipe
cards.

#### Scenario: Section title box

- **GIVEN** the page is rendered
- **WHEN** the Top Recipes section is displayed
- **THEN** it SHALL show a right-aligned white bold heading "Top Recipes
  this Week" on a pink rectangle overlapping the section's top edge

#### Scenario: Large recipe card

- **GIVEN** the Top Recipes section is displayed
- **WHEN** the user inspects the left column
- **THEN** it SHALL show one large card with a photo, a pink uppercase
  category tag (e.g. "Desert"), a bold recipe title, and a short excerpt

#### Scenario: Small recipe list

- **GIVEN** the Top Recipes section is displayed
- **WHEN** the user inspects the right column
- **THEN** it SHALL list at least four small items, each with a thumbnail
  photo, a pink uppercase category tag, a recipe title, and a short excerpt

### Requirement: Featured Recipes

The system SHALL render a section with a pink section-title box and a large
featured recipe card plus smaller recipe cards.

#### Scenario: Featured section content

- **GIVEN** the page is rendered
- **WHEN** the Featured Recipes section is displayed
- **THEN** it SHALL show the heading "Featured Recipes" in the pink
  section-title box
- **AND** it SHALL show a large featured card (photo + title + excerpt,
  "Sunday Brunch: Spaghetti and Eggs Recipe")
- **AND** it SHALL show additional smaller recipe cards with distinct
  titles and excerpts

### Requirement: Footer with newsletter

The system SHALL render a footer with brand info, a newsletter subscribe
form, social links, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Umami" and a short about blurb on
  the left
- **AND** it SHALL show a "Subscribe to our newsletter" heading with an
  email input (placeholder "Your e-mail", 64px high, `border:1px solid
#fff`) and a pink submit button on the right
- **AND** it SHALL show social icons (Instagram, Pinterest, Facebook,
  Twitter, Youtube)
- **AND** the bottom bar SHALL show the copyright line "© <year> All
  rights reserved | Made with ♥ by Umami"

#### Scenario: Newsletter validation

- **GIVEN** the newsletter form is displayed
- **WHEN** the user submits an invalid email
- **THEN** an inline error SHALL be shown and no success state appears
- **WHEN** the user submits a valid email
- **THEN** an inline success message SHALL replace the form

### Requirement: Accessibility and extras

The system SHALL include a skip-to-content link, a back-to-top button, and
a cookie banner.

#### Scenario: Skip link

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** a "Skip to content" link SHALL be the first focusable element

#### Scenario: Back to top

- **GIVEN** the page is scrolled down
- **WHEN** the user presses the back-to-top button
- **THEN** the page SHALL scroll to the top

#### Scenario: Cookie banner

- **GIVEN** the page is rendered without a stored consent choice
- **WHEN** the user presses "Accept All" or "Decline"
- **THEN** the banner SHALL dismiss and the choice SHALL persist for the
  session

### Requirement: Page composition and document metadata

The system SHALL compose the page from the reference's section order in a
server-rendered App Router page, and SHALL declare the document title and
description through the Next.js `metadata` export (a static export has no
runtime `document.title` effect).

#### Scenario: Landmarks and section order

- **GIVEN** the page is rendered
- **WHEN** the document is inspected
- **THEN** it SHALL contain the banner, main and contentinfo landmarks in
  that order with the skip link targeting `#main`
- **AND** the section order SHALL be header → hero page-top-recipe → Top
  Recipes this Week → Featured Recipes → footer

#### Scenario: Document metadata

- **GIVEN** the app is built
- **WHEN** the exported HTML is inspected
- **THEN** the title SHALL be `documentTitle` ("Umami — Food Magazine &
  Recipe Blog Template")
- **AND** the description SHALL name Umami and Next.js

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
under `apps/umami/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/umami/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (this repo vs. the React twin)

1. Vite `document.title` effect in `App.tsx` → `metadata` export of
   `src/app/layout.tsx` (title via `documentTitle` "Umami — Food Magazine
   & Recipe Blog Template"; description from the twin's `index.html` with
   "React" → "Next.js").
2. `index.html` Google Fonts `<link>` (PT Sans 400;700 + Playfair Display
   italic 600;700) → root layout `<head>`.
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'`
   - `@source` for the app root and `packages/ui`, `@theme` tokens ported
     1:1, `@layer base` rules unchanged).
4. `App.tsx` body → `src/app/page.tsx` (server component, same DOM tree —
   skip link → Navbar → main(PageTopRecipes, TopRecipes, FeaturedRecipes)
   → Footer → BackToTop → CookieBanner); `main.tsx` is dropped (the root
   layout replaces it).
5. Components byte-identical to the twin except `@free-react-templates/ui`
   → `@free-nextjs-templates/ui` (`cn` in `Navbar`).
6. `'use client'` prepended to exactly **5 files** — `BackToTop`,
   `CookieBanner`, `Footer`, `Navbar`, `SearchOverlay` (every file with
   `useState`/`useEffect`/`useRef`/`onSubmit`/an event handler).
   `page`, `layout`, `PageTopRecipes`, `TopRecipes`, `FeaturedRecipes` and
   `SocialIcon` stay server components.
7. `CookieBanner` localStorage delta (hydration-correct port): the twin
   initialises `dismissed` from `window.localStorage` in the
   `useState` initializer, but the static-export prerender runs in Node
   where `window` is undefined. The Next port reads the stored choice with
   `useSyncExternalStore` — the server snapshot assumes a fresh visitor
   (the exported HTML contains the banner), the client snapshot reads
   `localStorage`, and React re-renders silently after hydration when they
   differ; an additional `dismissed` state handles the Accept/Decline
   click. No `setState`-in-effect, no hydration mismatch, assertions
   unchanged.
8. `src/data.ts` byte-identical to the twin; `src/test/setup.ts` is the
   jest-dom vitest import.
9. Test split: the twin's `App.test.tsx` `document.title` assertion moves
   to `layout.test.tsx` (metadata + both Google Fonts stylesheets + `lang`);
   the landmark, section-order and heading assertions move to
   `page.test.tsx` (plus the footer-credit check). The 8 component test
   files port 1:1; `CookieBanner.test.tsx` gains one extra scenario — a
   `renderToString` assertion that the server snapshot (fresh visitor)
   renders the banner, covering the static-export prerender path.
10. `lucide-react` icons (ChefHat, ChevronDown, Menu, Search, X, ArrowUp,
    Plus) and the inline SVG brand icons are kept — no source assets copied
    (picsum seeds `umami-<n>`, Google Fonts link, text wordmark instead of
    `img/logo.png`).
11. Static export (`output: 'export'`) — no server-only APIs, no dynamic
    routes; the search/dropdown/menu/subscribe/cookie interactions stay
    client-side exactly as in the twin.

## Fidelity delta (app-side — implementer work, never from the prep clone)

The live sheet sets **no** `border-radius` on the subscribe button, but the
React twin ships `rounded-full` on it and `Footer.test.tsx` asserts
`rounded-full`. Per the porting mandate (the React twin is the PRIMARY
reference) `apps/umami` reproduces the twin: `rounded-full` submit button,
asserted. Flagged here so the divergence from the measured CSS is a
documented decision, not an accident.

## Verification checklist

- [ ] `npx openspec validate --specs` passes for
      `openspec/specs/template-umami`
- [ ] TDD: tests written before components, one `describe` per component,
      scenario `it` blocks mirroring the spec scenarios
- [ ] `bash scripts/verify-app.sh umami` passes (typecheck + lint + 100%
      coverage tests + static-export build)
- [ ] Fidelity: section order 1:1 with the reference above (header → hero
      page-top-recipe → Top Recipes this Week → Featured Recipes → footer);
      brand tokens from this spec (`#FC0254` primary pink, `#FF5581`
      secondary, `#353535` text, `#878787` meta, `#F8F9FB` section,
      `#EAEDF2` footer, PT Sans + Playfair Display italic logo) in
      `@theme`; fonts loaded via Google Fonts `<link>` in the root layout
- [ ] No source assets copied (picsum seeds `umami-<n>`, Google Fonts
      link, lucide icons + inline SVG brand icons only; logo recreated as
      text + chef-hat icon)
- [ ] Search overlay opens/closes (Escape + close button); subscribe form
      validates + swaps to success; back-to-top scrolls; cookie banner
      dismisses and persists the choice
- [ ] `'use client'` on exactly 5 files (`BackToTop`, `CookieBanner`,
      `Footer`, `Navbar`, `SearchOverlay`); `page`, `layout`,
      `PageTopRecipes`, `TopRecipes`, `FeaturedRecipes`, `SocialIcon` stay
      server components
- [ ] Multi-page nav items (About Me, Categories, Recipe, Blog, Contact)
      are dropdown/anchor links, no separate routes; contact form + Google
      Maps (source contact.html only) are out of scope — noted in the
      commit text
- [ ] PR/commit text states: source template (ColorLib "Yummy 2", slug
      `yummy-2`), preview URL, design tokens used, renames (Umami,
      placeholder images), and the shared-directory reference-identity note
- [ ] After merge: `[~]` → `[x]` on all three TEMPLATES.md rows + README
      status counts + `PIPELINE.md`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
