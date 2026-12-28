# Template: Newsstand (Magazine & Blog Template)

## Purpose

Newsstand is a single-page magazine/blog landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Webmag" website template design (see TEMPLATES.md — TWO copies:
Blog line 298, Magazine line 2306; mark BOTH `[x]` when done), built under a
different name with the monorepo stack: Next.js App Router with static export,
React 19, Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Webmag" — modern magazine & blog template
  (source: https://colorlib.com/wp/template/webmag/). `<title>` in the live
  preview: "WebMag - Modern Magazine & Blog Template".
- **Preview URL:** `https://preview.colorlib.com/theme/webmag/` returns
  **HTTP 200** (~36.5 KB HTML — the live preview portal serves this slug
  directly). It is built on a Bootstrap 5 grid + Font Awesome icon set, with a
  single custom stylesheet `assets/css/style.css` (~180 KB, parsed for the
  tokens below) plus `assets/fontawesome/css/all.min.css` (icons).
- **Screenshot:** TEMPLATES.md `webmag-free-template.jpg` (1200×946) — it
  matches the live preview 1:1: light theme, white background, card-based
  magazine layout, bold uppercase logo, nav with category-colored accents, two
  large hero post cards with image-bottom overlays (colored category tag +
  date + bold title), then a "Recent Posts" heading + 3-column card grid.
  The screenshot shows an older menu variant; the live preview is the primary
  reference (menu: News, Popular, Web Design, JavaScript, CSS, TypeScript).
- **Visual design (from screenshot + live DOM):** clean, minimalist,
  light-themed tech magazine. Fixed white 70px header with a thin `#dfe3eb`
  bottom border; category color-coding is the signature: every post card
  carries a small uppercase category badge (green `#4BB92F` Web Design, orange
  `#ff8700` JavaScript, purple `#8d00ff` CSS, blue `#0078ff` TypeScript) and
  nav items hover to their category color. Post cards are image cards with a
  dark-bottom gradient overlay holding the badge, date and bold 18px title.
  Grey band (`#f8f9fb`) sections alternate with white. Rounded corners (10px
  cards, 8px inputs, 4px badges). Typography: Nunito (300/600) for body,
  Nunito Sans (700) for headings. Light footer (white, not dark) with logo,
  link columns, an orange paper-plane newsletter button and social icons.
- **React twin (PRIMARY reference):** `/root/free-react-templates/apps/newsstand`
  — already implemented this design faithfully; ported section-for-section.
- **Section order (1:1, from the twin's `App.tsx`):**
  1. Header (`header#header` → `div#nav` → `div#nav-fixed`, fixed top, height
     70px, white bg, inset bottom border `0 -1px 0 0 #dfe3eb`, z-index 90):
     wordmark left; nav links News, Popular, Web Design (cat-1), JavaScript
     (cat-2), CSS (cat-3), TypeScript (cat-4); each link is a hairline-divided
     cell (`shadow-[inset_-1px_0_0_0_#dfe3eb]`) that hovers to its category
     color; right side: aside/hamburger button (`aria-controls="nav-aside"`,
     `aria-expanded`, `aria-label="Open menu"`) + search button
     (`aria-label="Open search"`). A `.search-form` overlay covers the nav
     area (white bg, 46px input, `2px solid #dfe3eb`, 8px radius, weight 300,
     placeholder "Enter Your Search ...", orange focus border + ring, closes on
     Escape or via the controls).
  2. Off-canvas aside drawer (`div#nav-aside`, `role="dialog"`, opened by the
     hamburger): stacked nav links, a "Recent Posts" widget list (thumbnail +
     15px title rows), a "Follow us" block with social links, close control.
  3. Section 1 (white, `main#main` with `pt-[70px]` for the fixed header):
     main column (2/3) with `.section-title` h2 "Recent Posts" (28px,
     capitalized, 40px bottom margin) + six post cards (3×2 grid); sidebar
     (1/3) with h2 "Most Read" + 4 `.post-widget` rows (thumbnail left, 15px
     title right, `display: flex; gap: 16px`).
  4. Section 2 (`section-grey`): `#f8f9fb` band with `#dfe3eb` top/bottom
     hairlines, centered h2 "Featured Posts" and two large rounded (10px) post
     cards (1200×675 image, same overlay pattern).
  5. Section 3 (white): main column — h2 "Featured Posts" + four post cards +
     an ad box (bordered placeholder, 300×250 image, "Advertisement" label);
     sidebar — "Most Read" list, "Categories" widget (Web Design 340,
     JavaScript 74, TypeScript 41, CSS 35 — each link tinted with its category
     color and carrying a colored count pill) and "Tags" widget (Chrome, CSS,
     Tutorial, Backend, TypeScript, Design, Development, JavaScript, Website
     pills).
  6. Footer (`footer#footer`, light/white, `mt-10 pb-10`): col-span-5 wordmark
     - footer nav (Privacy Policy, Advertisement) + 13px muted copyright
       "Copyright © <year> … made with ♥ by Newsstand"; col-span-4 "About Us"
       (About Us, Join Us, Contacts) + "Categories" (Web Design, JavaScript, CSS,
       TypeScript) link columns; col-span-3 "Join our Newsletter" form (label
       "Email address", input placeholder "Enter your email", 48px square orange
       paper-plane submit button `aria-label="Subscribe"`, confirmation state on
       a valid submit) + social icon links (Facebook, X, Pinterest, YouTube,
       TikTok) and the Component Dock credit line.

## Design tokens (from the reference `assets/css/style.css`, ported 1:1 into

`src/app/globals.css`)

- **Brand orange** `#ff8700` (`--color-brand`) — newsletter button bg, cat-2
  (JavaScript) badge/nav hover, post-title hover, focus rings
  `rgba(255,135,0,.15)`; hover shade `#e67a00` (`--color-brand-dark`).
- **Category accents:** cat-1 green `#4bb92f` · cat-3 purple `#8d00ff` ·
  cat-4 blue `#0078ff` (cat-2 uses the brand orange).
- **Neutrals:** ink `#212631` · body `#3d455c` · muted `#5c6a7d` · hairline
  `#dfe3eb` · grey band `#f8f9fb`.
- **Fonts:** `--font-sans: 'Nunito'` (body) and `--font-heading: 'Nunito
Sans'` (headings) — loaded from Google Fonts with a `<link>` in the root
  layout (`Nunito:wght@300;400;600;700` + `Nunito+Sans:wght@700;800`,
  `display=swap`).
- **Radii/shapes:** cards 10px, inputs 8px, newsletter button 6px, badges 4px;
  category badge = uppercase 11px / 700 / white on category color; post-title
  18px/1.4 (15px in widgets); nav links with 1px inset dividers.
- **Section backgrounds:** white ↔ `#f8f9fb` grey band with 1px `#dfe3eb`
  borders; light white footer; image overlays darken toward the bottom.
- **Header:** fixed, 70px, white, inset bottom hairline, z-index 90.
- **Container:** `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`.

## Next.js conversion decisions (what differs from the React twin)

- `App.tsx` + Vite `document.title` `useEffect` → `src/app/page.tsx` (server
  component) + `metadata` export in `src/app/layout.tsx` (title
  `documentTitle` "Newsstand — Magazine & Blog Template", description from the
  twin's `index.html` with "React" → "Next.js").
- `index.html` Google Fonts `<link>` tags → the root layout `<head>` (React 19
  hoists them into `document.head`, verified in the export and in
  `layout.test.tsx`).
- Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
  `@source` for the app root and `packages/ui`, `@theme` + `@layer base`
  ported 1:1).
- `'use client'` on exactly **3 files** — `Navbar.tsx` (search/aside open
  state), `SearchOverlay.tsx` (query state, autofocus + Escape listener),
  `Footer.tsx` (newsletter submit state); `AsideDrawer` receives its handlers
  from `Navbar`, and `page`, `layout`, `RecentPosts`, `FeaturedGrey`,
  `PostsSidebar`, `PostCard`, `PostWidget`, `SectionTitle`, `SocialIcon` and
  `Widgets` stay server components.
- `React.FormEvent` → an imported `type FormEvent` (repo convention).
- Copyright line: "made with ♥ by Newsstand" (names this app, matching the
  other ports — the twin credits its own repo name).
- No react-router anywhere (single hash-linked page); `lucide-react` icons
  (Menu, Search, X, Send) and inline simple-icons SVG paths kept as-is;
  picsum.photos seeded placeholders kept as-is (`newsstand-1…17`).
- Static export stays valid: no server-only APIs, no dynamic routes, forms
  preventDefault only (no network).

## Requirements

### Requirement: Header navigation

The system SHALL render a fixed white header with the brand wordmark, category
nav links, a search toggle and an aside-menu toggle.

#### Scenario: Header content

- **GIVEN** the Newsstand page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the brand wordmark "Newsstand" on the left
- **AND** SHALL show nav links for News, Popular, Web Design, JavaScript, CSS
  and TypeScript, each with a hairline divider and a category-colored hover
  state
- **AND** SHALL show a search button and a hamburger/aside button on the
  right

#### Scenario: Mobile behavior

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** the nav links SHALL be reachable via the aside drawer
- **AND** the aside toggle SHALL expose the drawer state via aria-expanded

### Requirement: Search overlay

The system SHALL provide a search overlay covering the header with an input
and a visible focus ring.

#### Scenario: Search open/close

- **GIVEN** the header is rendered
- **WHEN** the user activates the search button
- **THEN** an overlay SHALL cover the nav area with a search input
  (placeholder "Enter Your Search ...")
- **AND** focusing the input SHALL show the brand-orange focus ring
- **AND** the user SHALL be able to close the overlay (Esc or close action)

### Requirement: Aside drawer

The system SHALL render an off-canvas drawer with nav links, a "Recent Posts"
widget list and "Follow us" social links.

#### Scenario: Drawer content

- **GIVEN** the aside drawer is opened
- **THEN** it SHALL show the same nav links stacked
- **AND** SHALL show a "Recent Posts" widget list (thumbnail + title rows)
- **AND** SHALL show a "Follow us" heading with social icon links
- **AND** SHALL show a close control

### Requirement: Recent Posts section

The system SHALL render a "Recent Posts" section with a 3-column grid of six
image post cards, each with a category badge, date and title overlaid at the
bottom of the image.

#### Scenario: Post cards

- **GIVEN** the Recent Posts section is displayed
- **WHEN** the section renders
- **THEN** it SHALL show the heading "Recent Posts" (28px, capitalized)
- **AND** SHALL show six post cards (two rows of three), each with an image,
  a colored category badge (green/orange/purple/blue per category), a date,
  and a bold title link
- **AND** the card meta and title SHALL overlay the bottom of the image

#### Scenario: Category badges

- **GIVEN** a post card is rendered
- **WHEN** the category badge is inspected
- **THEN** the badge SHALL be uppercase, small, and colored by category
  (Web Design `#4bb92f`, JavaScript `#ff8700`, CSS `#8d00ff`, TypeScript
  `#0078ff`)

### Requirement: Most Read sidebar widget

The system SHALL render a sidebar "Most Read" widget listing posts as
thumbnail + title rows.

#### Scenario: Widget list

- **GIVEN** the sidebar is rendered
- **WHEN** the Most Read widget is displayed
- **THEN** it SHALL show the heading "Most Read"
- **AND** SHALL show four rows, each with a small thumbnail and a 15px title
  link

### Requirement: Featured Posts grey section

The system SHALL render a grey band section with a centered "Featured Posts"
heading and two large post cards.

#### Scenario: Grey band content

- **GIVEN** the page is scrolled to the grey section
- **WHEN** the section is displayed
- **THEN** it SHALL have a `#f8f9fb` background with `#dfe3eb` top and bottom
  hairlines
- **AND** SHALL show the centered heading "Featured Posts"
- **AND** SHALL show two large rounded post cards (image + overlay badge,
  date and title)

### Requirement: Second posts section with sidebar widgets

The system SHALL render a white section with four post cards plus sidebar
widgets for Most Read, Categories and Tags.

#### Scenario: Posts and ad

- **GIVEN** the section is rendered
- **WHEN** the main column is displayed
- **THEN** it SHALL show the heading "Featured Posts" with four post cards
- **AND** SHALL show a placeholder ad box

#### Scenario: Categories widget

- **GIVEN** the sidebar is rendered
- **WHEN** the Categories widget is displayed
- **THEN** it SHALL show the heading "Categories"
- **AND** SHALL show category links (Web Design 340, JavaScript 74,
  TypeScript 41, CSS 35), each tinted with its category color and carrying a
  colored count

#### Scenario: Tags widget

- **GIVEN** the sidebar is rendered
- **WHEN** the Tags widget is displayed
- **THEN** it SHALL show tag pill links (Chrome, CSS, Tutorial, Backend,
  TypeScript, Design, Development, JavaScript, Website)

### Requirement: Footer

The system SHALL render a light footer with the brand, legal links,
copyright, About/Categories link columns, a newsletter form and social icons.

#### Scenario: Footer content

- **GIVEN** the Newsstand page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand wordmark with Privacy Policy and
  Advertisement links and a copyright line
- **AND** SHALL show an "About Us" link column (About Us, Join Us, Contacts)
  and a "Categories" link column
- **AND** SHALL show a "Join our Newsletter" form with an email input, a
  label and an orange paper-plane subscribe button
- **AND** SHALL show social icon links (Facebook, X, Pinterest, YouTube,
  TikTok)

#### Scenario: Newsletter submit

- **GIVEN** the newsletter form is rendered
- **WHEN** the user submits a valid email
- **THEN** the form SHALL show a confirmation state (no network required)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner, a main
landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Newsstand app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Header in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Newsstand — Magazine & Blog Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer. The credit is chrome, not source content: it SHALL NOT change the
footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/newsstand/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and the
commit text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/newsstand/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [ ] `npx openspec validate --specs` passes for `openspec/specs/template-newsstand`
- [ ] `bash scripts/verify-app.sh newsstand` passes (typecheck + lint + 100%
      coverage tests + build)
- [x] Section order matches the reference 1:1: fixed header → Recent Posts +
      Most Read sidebar → grey Featured band → Featured Posts + sidebar
      widgets → light footer
- [x] Brand orange `#ff8700` + the three category accents in `@theme`;
      Nunito + Nunito Sans loaded via Google Fonts `<link>` in the root
      layout
- [x] Search overlay closes on Escape / close / submit; aside drawer opens
      from the hamburger with `aria-expanded` and closes via its control
- [x] Placeholder images seeded `picsum.photos/seed/newsstand-<n>/...`; no
      source assets copied
- [x] `'use client'` on exactly 3 files (`Navbar`, `SearchOverlay`,
      `Footer`); `page`, `layout` and the stateless components (`AsideDrawer`,
      `RecentPosts`, `FeaturedGrey`, `PostsSidebar`, `PostCard`, `PostWidget`,
      `SectionTitle`, `SocialIcon`, `Widgets`) carry no directive —
      `AsideDrawer` joins the client graph through `Navbar`
- [x] Commit text records: source template (Webmag), preview URL, design
      tokens, and what differs (new name, placeholder images, metadata
      title, static forms)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [ ] TEMPLATES.md: BOTH Webmag rows (lines 298, 2306) flipped `[~]` early
      and `[x]` at bookkeeping
