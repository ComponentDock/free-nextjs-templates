# Template: Framely (Photography Studio)

## Purpose

Framely is a single-page photography-studio website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Boto" design (see TEMPLATES.md — Bootstrap line 354 and
Photography line 2522), built under the monorepo stack: Next.js 16 App
Router with static export (`output: 'export'`) + React 19 + Tailwind CSS 4 +
TypeScript.

The original is a minimalist photography portfolio: a full-width white
header (social icons Facebook / Twitter / Instagram left, centered "Framely"
text logo, search / menu / shopping-cart switches right) with a horizontal
uppercase nav bar below (Home — active with a green underline bar, About,
Gallery, Blog ▾ with a "Blog Single" submenu, Contact), a coverflow-style
hero photo slider (7 full-bleed slides, center-mode carousel with
neighbouring slides peeking in, autoplay 3s, click opens a fullscreen
lightbox) synced to a centered caption below (slide title in bold + the
"Photography" sub-label in grey), a fullscreen white search overlay
("Search here.....") toggled from the search switch, and a minimal centered
copyright footer bar with a heart icon. Framely recreates that structure
section-for-section with matching layout, colors, typography, and content
types (no ColorLib assets copied).

## Design reference (replication findings)

Inherited verbatim from the React twin's prep
(`free-react-templates/openspec/specs/template-framely/spec.md`), which
analyzed the live design:

- **Original:** ColorLib "Boto" — free photography studio website template
  (source: https://colorlib.com/wp/template/boto/).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/boto/`
  (HTTP 200, 6.5KB) + stylesheet `css/style.css` (15.9KB) plus
  `css/bootstrap.min.css`, `css/font-awesome.min.css`, `css/fresco.css`,
  `css/slick.css`, `css/slicknav.min.css`. The rendered DOM is the reference
  below; the TEMPLATES.md screenshot (`boto-photography-website-template.jpeg`,
  1200×946) confirms the visual design: pure white background, black/grey
  text, bright green `#8DB952` accent (active nav link, buttons, link
  hovers), Arimo typography (Raleway for small labels), uppercase bold nav
  links, and a big center-mode photo carousel with a caption underneath.
- **Section order (1:1):**
  1. `header.header` (container-fluid, padding 40px 45px 0; mobile 40px 0 0):
     Bootstrap row of 3 columns —
     - `col-sm-4 col-md-3` `header__social`: 3 icon links `fa-facebook`,
       `fa-twitter`, `fa-instagram`;
     - `col-sm-4 col-md-6 text-center` `site-logo`: `img/logo.png` (image →
       text logo "Framely");
     - `col-sm-4 col-md-3` `header__switches`: `search-switch`
       (`fa-search`), `nav-switch` (`fa-bars`), `fa-shopping-cart`.
       Then `nav.main__menu > ul.nav__menu` (centered): `li > a` Home
       (`menu--active`), About, Gallery, Blog (with `ul.sub__menu` → "Blog
       Single"), Contact. Links: 16px, 700, uppercase, `#7E858B`; active/hover
       → `#222222` plus a 6px `#8DB952` underline bar (`:after`, width 0 →
       100%, transition 0.3s); sub-menu is a dropdown. Mobile: nav hidden,
       hamburger menu instead.
  2. `section.hero__section`: `div.hero-slider` (slick: centerMode +
     variableWidth → coverflow, autoplay 3000ms): 7 slides each wrapping an
     `img/hero-slider/N.jpg` (1.jpg…7.jpg); clicking a slide opens a
     fullscreen lightbox. Synced `div.hero-text-slider`: 7 text items —
     `h2` slide title (36px, bold, `#222222`) + `p` "Photography" (16px,
     `#7E858B`). Titles: "Nature", "Red Heartbeat", "Blue Dreem", "Christian
     Church", "Red Darkness", "Beauty with Brain", "Remarkable".
  3. `footer.footer__section`: centered `p` — "Copyright © <year> All
     rights reserved | This template is made with ♥ …" (heart `#d32a2a`)
     → replaced with the repo-standard footer credit.
  4. `div.search-model` (fixed fullscreen overlay, bg `#ffffff`, hidden by
     default; toggled by `.search-switch`): centered "+" close switch +
     `form.search-model-form` with `input#search-input` placeholder "Search
     here.....".
  - Note: the original ships more pages (about.html, gallery.html,
    blog.html, blog-single.html, contact.html) sharing `style.css`. The
    single-page recreation covers the homepage; nav links to
    About/Gallery/Blog/Contact are hash anchors.
- **Design tokens extracted from `css/style.css`:**
  - Font: **'Arimo', sans-serif** (body + headings); **'Raleway',
    sans-serif** for small labels. Both Google Fonts.
  - Brand green: **#8DB952** — `.site-btn` bg, nav underline bar, footer
    link hover.
  - Dark ink: **#222222** — headings, nav link active/hover color.
  - Body grey: **#7E858B** — body `p`, nav links, footer copyright link.
  - Accent red: **#d32a2a** — footer heart icon.
  - Neutrals: #ffffff (search overlay bg), #f3f3f3 (post-tag pill bg).
  - Nav underline: 6px bar, bg #8DB952, absolute bottom 8px, width 0 →
    100% on hover/active, transition 0.3s.
- **Recreation decisions (carried from the React twin):** header = white
  full-width bar with lucide social icons left (Facebook, Twitter,
  Instagram), centered "Framely" bold text logo, right switches (Search,
  Menu, ShoppingCart icons; hamburger only on mobile), centered uppercase
  nav below with green underline on active/hover; hero = center-mode
  coverflow photo carousel (7 picsum slides, autoplay ~3s, neighbouring
  slides partially visible, click opens a lightbox modal), synced centered
  caption (title + "Photography" label); footer = minimal centered copyright
  bar with the repo-standard Component Dock credit; search = fullscreen
  white overlay with "+" close and "Search here....." input; images
  picsum-seeded (`picsum.photos/seed/framely-N/w/h`); Google Fonts Arimo +
  Raleway via `<link>`; icons via lucide-react.

Framely lives in `apps/framely` and uses shared components from
`packages/ui` (`cn`; the twin's only ui import).

## Requirements

### Requirement: Header / navigation

The system SHALL render a white header with social icons, a centered logo,
utility switches, and a navigation menu with an active-link indicator.

#### Scenario: Header content

- **GIVEN** the Framely page is rendered
- **WHEN** the header is displayed
- **THEN** it SHALL show three social icon links (Facebook, Twitter,
  Instagram) on the left
- **AND** it SHALL show the site name "Framely" as a bold text logo in the
  center
- **AND** it SHALL show search, menu, and shopping-cart icon switches on
  the right

#### Scenario: Nav links

- **GIVEN** the header is displayed
- **WHEN** the navigation menu is rendered
- **THEN** it SHALL show the links Home, About, Gallery, Blog, and Contact
  in uppercase bold grey (#7E858B) text
- **AND** the Home link SHALL carry the active state: dark (#222222) text
  with a green (#8DB952) underline bar
- **AND** hovering or focusing any link SHALL turn it dark and reveal the
  green underline bar

#### Scenario: Mobile menu

- **GIVEN** the header is displayed on a narrow viewport
- **WHEN** the user activates the menu switch (hamburger)
- **THEN** a menu SHALL open showing the nav links
- **AND** activating the menu switch again SHALL close the menu

### Requirement: Hero photo slider

The system SHALL render a coverflow-style photo carousel with synced
captions and lightbox interaction.

#### Scenario: Slider content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show a horizontal carousel of photo slides where the
  center slide is fully visible and neighbouring slides peek in from the
  edges
- **AND** it SHALL show a caption below the carousel with a slide title
  (e.g. "Nature") and the sub-label "Photography"

#### Scenario: Slide navigation

- **GIVEN** the hero carousel is displayed
- **WHEN** the slider advances (autoplay or user interaction)
- **THEN** the center photo and the caption SHALL change together
- **AND** the caption SHALL match the currently centered slide

#### Scenario: Lightbox

- **GIVEN** a hero slide is displayed
- **WHEN** the user clicks a slide
- **THEN** a fullscreen lightbox SHALL open with the photo enlarged
- **AND** closing the lightbox SHALL return to the page

### Requirement: Footer

The system SHALL render a minimal centered footer with a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show a centered copyright line with the repo-standard
  footer credit
- **AND** the credit SHALL contain a heart icon in the accent red (#d32a2a)

### Requirement: Search overlay

The system SHALL provide a fullscreen search overlay toggled from the
header.

#### Scenario: Open and close search

- **GIVEN** the page is rendered
- **WHEN** the user activates the search switch in the header
- **THEN** a fullscreen white overlay SHALL appear with a "+" close control
  and an input with placeholder "Search here....."
- **AND** activating the close control SHALL hide the overlay

#### Scenario: Search input

- **GIVEN** the search overlay is open
- **WHEN** the user types in the search input
- **THEN** the input SHALL accept the text (no submit required for the
  static recreation)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Framely app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose header, hero slider, and footer inside
  the original's order
- **AND** the document title SHALL be "Framely — Photography Studio"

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
under `apps/framely/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/framely/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (vs the React twin)

1. **Title/description** — the twin's `App.tsx` `useEffect` sets
   `document.title` and `index.html` carries the `<title>`/`<meta
name="description">`; static export has no runtime document, so both
   move to the `metadata` export of `src/app/layout.tsx`
   (`'Framely — Photography Studio'`, description ported with "built with
   React" → "built with Next.js"). The `document.title` assertion moves
   from `App.test.tsx` to `layout.test.tsx`.
2. **Fonts in the layout head** — `index.html`'s Arimo + Raleway
   `css2?family=` `<link>` (plus both preconnects) is emitted verbatim in
   the root layout's `<head>`.
3. **`globals.css`** — Vite `src/index.css` → `src/app/globals.css`, keeping
   `@import 'tailwindcss'` and adding the conventions-required `@source`
   lines (`../..` for the app, `../../../../packages/ui/src` for the shared
   ui source); the `@theme` tokens port 1:1, the font comment reworded for
   the root layout (the twin's class-based `@custom-variant dark` KEPT —
   this template is light-only but keeps the shared-ui variant for parity).
4. **Entry/`main.tsx`** — `main.tsx` + `App.tsx` collapse into
   `src/app/page.tsx` (server component) with the section order kept 1:1
   (Header → main(HeroSlider) → Footer); the comment records why the title
   lives in `metadata`.
5. **Client boundary** — `'use client'` on exactly the 3 files that hold
   state/effects (`Header` — mobile menu + search-open state, `SearchOverlay`
   — Escape key effect, `HeroSlider` — autoplay/lightbox state); `Footer`,
   `BrandIcon`, `page` and `layout` stay server components (the footer's
   build-time `new Date().getFullYear()` renders once at export).
6. **ui-import swap** — `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (the twin's only ui import is `cn`, used by
   `Header`).
7. **One recorded copy delta (footer, provenance rule)** — the twin's
   copyright line ends "made with ♥ React & Tailwind CSS."; this port
   renders "…Next.js & Tailwind CSS." and `Footer.test.tsx`'s regex
   `React & Tailwind CSS` → `Next\.js & Tailwind CSS` (same assertion, no
   provenance change needed — neither string is a provenance token).
8. **Test split** — `App.test.tsx` → `page.test.tsx` (banner/main/
   contentinfo landmarks + the "Framely" logo + Home link + h1 + "Photography"
   - the `document.title` assertion moves out) + `layout.test.tsx`
     (title / description / Arimo + Raleway stylesheet / `lang`).
9. **App-level vitest `oxc` jsx override** — the app tsconfig keeps
   `"jsx": "preserve"` (required by Next.js), so the app's
   `vitest.config.ts` forces the automatic runtime, mirroring the other
   apps.
10. **Plain `<img>` + hash anchors** — no `next/image`, no `next/link` for
    hash-only anchors (`#home`, `#about`, …); keeps the DOM identical to
    the twin and the export static.
11. **No react-router / Vite APIs** — no `import.meta.env`, no
    `injectUiSource` plugin (the `@source` lines are explicit instead), no
    `index.html` entry.
12. **No deploy config** — no CNAME, no deploy workflow (deploy target is
    an open decision recorded in PIPELINE.md).

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `bash scripts/verify-app.sh framely` passes: typecheck → lint →
      vitest (100% coverage) → static-export build.
- [x] Section order matches the original 1:1 (header → hero slider →
      footer).
- [x] Design tokens applied: brand green #8DB952 (nav underline, hover
      states), #222222 headings/nav-active, #7E858B body/nav grey, #d32a2a
      footer heart, #f3f3f3 frost, Arimo body font + Raleway labels, the
      primary-50..900 green scale for the shared ui Button.
- [x] Hero is a center-mode coverflow carousel with synced captions (title +
      "Photography") and a click-to-lightbox interaction; autoplay 3s.
- [x] Search overlay is a fullscreen white modal toggled by the search
      switch, with "+" close and "Search here....." placeholder.
- [x] All images are picsum placeholders (7 seeds `framely-1..7`, no
      ColorLib assets).
- [x] The pushed commit records the source template (Boto), preview URL,
      tokens, and the port deltas.
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit text.
