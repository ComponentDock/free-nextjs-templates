# Template: Imagine (Creative Agency)

## Purpose

Imagine is a single-page creative-agency landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Creative Agency 2" website template (see TEMPLATES.md — the
slug repeats three times: **line 372** (claimed `[~]` this run), **line 1023**
and **line 1538** — one recreation covers all three checklist rows), built
under a different name with the monorepo stack: Next.js (App Router, static
export) + React 19 + Tailwind CSS 4 + TypeScript. The design was first
ported faithfully in the React pipeline (`/root/free-react-templates/apps/
imagine`); that app is the PRIMARY reference for this port, section for
section.

The reference is a clean agency landing: a light sticky white navbar
(wordmark left, dark links Home / Service / Project / Blog / Team plus a
Pages dropdown with Generic / Elements, hamburger → white slide-in panel on
narrow viewports); a full-width photo hero with a black 40% overlay and
RIGHT-aligned thin (weight 100) white 72px headline "We Provide Solutions
that Brings Joy" with bold spans on "Solutions" and "Joy" plus a
lavender-purple gradient "Hire Us Now!" pill; a centered "Latest News from
all categories" 4-icon-card strip (Easy Flight Search, Get Hotel Offers,
Holiday Packages, Dedicated Support) with outline pill buttons; a split
"about" section on a photo background (white heading "We can be your digital
Problems Solution Partner", paragraph, two white outline circle buttons, a
photo on the right); "Latest Project on the go" (4 project cards, uppercase
labels); a black "Our Fields of Expertness" section with three conic-gradient
progress rings (Wireframing 83%, User Research 90%, User Experience 75%);
"About Creative Agency Team" (4 portrait cards with a hover social overlay);
a testimonial section on a photo background under a brand-gradient overlay
(quote, Mark Alviro Wiens, CEO at Google); "Latest From Our Blog" (4 cards
with black date badges, gradient-text title hover, likes/comments meta); and
a dark `#222222` three-column footer (Top Products links, Newsletter form
with validation + success state, 8-thumb Instagram feed, copyright bar with
the Component Dock credit and 4 social squares).

## Design reference (replication findings)

Inherited from the React prep's spec
(`/root/free-react-templates/openspec/specs/template-imagine/spec.md`),
which analyzed the screenshot and a cross-verified live theme:

- **Original:** ColorLib "Creative Agency 2" — creative-agency Bootstrap
  HTML template (page title "Creative Agency"; source:
  https://colorlib.com/wp/template/creative-agency-2/). Listed in
  TEMPLATES.md three times (line 372 claimed this run; dup rows at lines
  1023 and 1538 — dup-row trap, do not re-claim).
- **Live preview UNREACHABLE at the canonical URL:**
  `https://preview.colorlib.com/theme/creative-agency-2/` returns HTTP 404;
  the portal hash fallback `preview.colorlib.com/#creative-agency-2`
  redirects to an UNRELATED theme ("Rea"). No wayback snapshot exists for
  the preview path.
- **Reference used instead (cross-verified by the React prep):** the
  TEMPLATES.md screenshot (`agency-free-agency-website-template.jpg`,
  1200×935) reviewed in the browser, matching 1:1 the LIVE theme at
  `https://preview.colorlib.com/theme/creativeagency/` (HTTP 200, ~28KB
  HTML, page title "Creative Agency"). Its DOM + `css/main.css` (36KB,
  Bootstrap + owl-carousel based) were extracted; all tokens below come
  from that stylesheet. Cross-check: hero headline, "Hire Us Now!",
  "Latest News from all categories" and the four service titles are all
  present in that DOM verbatim.
- **Do NOT confuse with sibling templates** (ColorLib's slug → preview
  mapping for this family is scrambled):
  - "Creative Agency 2 2" (`creative-agency-2-2`, TEMPLATES.md line 373)
    is a DIFFERENT template whose live preview IS reachable at
    `https://preview.colorlib.com/theme/creativeagency2/` (claimed
    separately as `axiom`) — do not use that preview here.
  - "Creative Agency" v1 (`creative-agency`) is the green "DIGILAB"
    design — also not this reference.
- **Section order (1:1), preserved by the React twin and by this port:**
  1. Header (`header`): light sticky navbar — "Imagine" wordmark left;
     right-aligned links Home (`aria-current=page`) / Service / Project /
     Blog / Team + a Pages dropdown (Generic, Elements); mobile hamburger
     toggles the nav.
  2. Hero (`#home`): cover photo + black 0.4 overlay, right-aligned
     (centered ≤991px) thin/bold 72px headline "We Provide
     <br> Solutions that <br> Brings Joy" and a gradient pill "Hire Us
     Now!" → `#service`.
  3. Services (`#service`): centered "Latest News from all categories" +
     lorem subtext; 4 icon cards (lucide Rocket / Wand2 / Gift / Phone),
     `#777777` icons with gradient hover, outline pill "View Details".
  4. About (`#about`): photo background + black 0.5 overlay; left column
     heading "We can be your digital Problems Solution Partner", paragraph,
     two white outline circle buttons ("What we offer", "Get a free
     quote"); right column photo; stacks on narrow viewports.
  5. Projects (`#project`): centered "Latest Project on the go" + 4 cards
     (image, uppercase label, caption) — the twin's carousel becomes a
     responsive grid.
  6. Skills (`#skills`): black section; left heading "Our Fields of
     Expertness" + lorem; right 3 conic-gradient progress rings
     (Wireframing 83%, User Research 90%, User Experience 75%).
  7. Team (`#team`): centered "About Creative Agency Team" + tagline "Who
     are in extremely love with eco friendly system."; 4 portrait cards
     with hover social overlay (Facebook / Twitter / LinkedIn) and
     name + role (Ethel Davis, Rodney Cooper, Dora Walker, Lena Keller).
  8. Testimonials (`#testimonials`): cover photo + brand-gradient overlay
     at 60% opacity; Quote icon, blockquote, "Mark Alviro Wiens", "CEO at
     Google".
  9. Blog (`#blog`): centered "Latest From Our Blog" + 4 cards (image,
     black date badge, gradient-text title link, excerpt, ♥/💬 meta).
  10. Footer (`#222222`): Top Products links (hover `#8490ff`) ·
      Newsletter (trust line, email input, gradient "Subscribe" pill with
      arrow, validation error + success state) · Instagram Feed (8 thumbs)
      · bottom bar: copyright with the ♥ Component Dock link + 4 social
      squares (`#111111`, gradient hover).
- **Recreation decisions (carried from the React twin):** brand renders as
  a text wordmark (original uses a logo image); the hero parallax effect is
  not recreated (a fixed cover photo preserves the look); carousels become
  static responsive grids; newsletter form is a controlled input with
  validation + success state (the input unmounts on success); social icons
  are inline SVGs; footer credits Component Dock, never the source site.

Imagine lives in `apps/imagine` and uses shared components from
`packages/ui` (`cn`).

## Design tokens (extracted from `css/main.css` of the reference theme)

- Fonts (Google Fonts `<link>`): **Poppins** — body and headings
  (100/300/400/500/600/700). Hero `h1`: 72px, weight 100, spans weight
  700, white, line-height 1em (36px ≤991px, 45px ≤1199px).
- Brand gradient: **`#908ced → #b56fe8`** (lavender-purple) — hero CTA,
  Subscribe button, icon/title hovers, donut segments, testimonial overlay,
  footer social hover.
- Periwinkle **`#8490ff`** — footer nav link hover.
- Ink **`#000`** — hero overlay (0.4), skills background, blog date
  badges.
- **`#222222`** footer background · **`#111111`** social squares (40×40) ·
  **`#777777`** muted icons/text · **`#f4f4f4`** outline-button border.
- Buttons: `.primary-btn` filled pill (gradient, white, uppercase,
  radius 25px); `.primary-btn2` outline pill (black text, 1px `#f4f4f4`,
  radius 20px; hover = gradient fill); `.primary-border` = white outline
  variant on photo backgrounds.
- Section rhythm: 120px top/bottom; footer padding-top 100px.

## Requirements

### Requirement: Header

The system SHALL render a light navbar with a wordmark, nav links including
a dropdown, and a mobile toggle.

#### Scenario: Navbar

- **GIVEN** the Imagine page is rendered
- **WHEN** the header is displayed
- **THEN** it SHALL show the "Imagine" wordmark on the left
- **AND** it SHALL show the links Home, Service, Project, Blog, Team, and a
  Pages dropdown (Generic, Elements), with Home marked active
- **AND** on a narrow viewport the links SHALL collapse behind a toggle
  with `aria-expanded` and an accessible label

#### Scenario: Dropdown interaction

- **GIVEN** the Pages dropdown is closed
- **WHEN** the Pages menu button is activated
- **THEN** the menu SHALL open with `aria-expanded="true"` and expose the
  Generic and Elements menu items
- **AND** activating the button again or a menu item SHALL close it

#### Scenario: Mobile menu

- **GIVEN** the mobile menu is open
- **WHEN** the close button, the dismiss backdrop, a nav link, or the
  Escape key is activated
- **THEN** the menu SHALL close
- **AND** pressing any other key SHALL keep it open

### Requirement: Hero

The system SHALL render a full-width photo hero with a right-aligned
thin/bold headline and a gradient CTA button.

#### Scenario: Hero content

- **GIVEN** the hero section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL sit on a full-width background photo with a dark
  overlay
- **AND** it SHALL show the headline "We Provide Solutions that Brings
  Joy" with "Solutions" and "Joy" emphasized (bold spans)
- **AND** it SHALL show a "Hire Us Now!" button filled with the brand
  gradient
- **AND** on a wide viewport the content SHALL be right-aligned, and on a
  narrow viewport centered

### Requirement: Services strip

The system SHALL render a centered heading and four icon cards with outline
buttons.

#### Scenario: Icon cards

- **GIVEN** the services strip is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the centered heading "Latest News from all
  categories" with a short subtext
- **AND** it SHALL show four cards titled "Easy Flight Search", "Get Hotel
  Offers", "Holiday Packages", and "Dedicated Support"
- **AND** each card SHALL show an icon, a short paragraph, and a "View
  Details" outline pill button

### Requirement: About section

The system SHALL render a split section on a photo background with white
text and two outline buttons.

#### Scenario: About layout

- **GIVEN** the about section is displayed
- **WHEN** it is rendered on a wide viewport
- **THEN** the left column SHALL show the heading "We can be your digital
  Problems Solution Partner", a paragraph, and two outline buttons ("What
  we offer", "Get a free quote")
- **AND** the right column SHALL show an image
- **AND** on a narrow viewport the columns SHALL stack vertically

### Requirement: Projects

The system SHALL render a centered heading with a row of project cards.

#### Scenario: Project cards

- **GIVEN** the projects section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the centered heading "Latest Project on the go"
  with a short subtext
- **AND** it SHALL show at least four project cards, each with an image, an
  uppercase label (e.g. "Vector Illustration"), and a caption paragraph

### Requirement: Skills

The system SHALL render a black section with a heading and three progress
rings.

#### Scenario: Skills layout

- **GIVEN** the skills section is displayed
- **WHEN** it is rendered on a wide viewport
- **THEN** the left column SHALL show the white heading "Our Fields of
  Expertness" and a paragraph
- **AND** the right column SHALL show three labeled progress rings:
  "Wireframing", "User Research", and "User Experience"

### Requirement: Team

The system SHALL render a grid of four team member cards with hover social
icons.

#### Scenario: Team cards

- **GIVEN** the team section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the centered heading "About Creative Agency Team"
  with the tagline "Who are in extremely love with eco friendly system."
- **AND** it SHALL show four cards, each with a photo, a name, and a role
  (e.g. Ethel Davis — Managing Director (Sales))
- **AND** hovering a card SHALL reveal social icon links (Facebook,
  Twitter, LinkedIn)

### Requirement: Testimonials

The system SHALL render a testimonial section on a photo background.

#### Scenario: Testimonial

- **GIVEN** the testimonials section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL sit on a background photo with a brand-gradient overlay
- **AND** it SHALL show a quote, a name (e.g. "Mark Alviro Wiens"), and a
  role line (e.g. "CEO at Google")

### Requirement: Blog

The system SHALL render a centered heading and four blog post cards with
meta info.

#### Scenario: Blog cards

- **GIVEN** the blog section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the centered heading "Latest From Our Blog" with a
  short subtext
- **AND** it SHALL show four cards, each with an image, a date badge, a
  title link (e.g. "Addiction When Gambling Becomes A Problem"), an
  excerpt, and a likes/comments meta line (e.g. "15 Likes", "02 Comments")

### Requirement: Footer

The system SHALL render a dark three-column footer with a newsletter form,
link list, Instagram feed, and a copyright bar.

#### Scenario: Footer columns

- **GIVEN** the footer is displayed
- **WHEN** the first column is rendered
- **THEN** it SHALL show a "Top Products" heading with the links Managed
  Website, Manage Reputation, Power Tools, and Marketing Service
- **WHEN** the newsletter column is rendered
- **THEN** it SHALL show a short trust line, an email input, and a
  "Subscribe" button with an arrow
- **WHEN** the user submits an invalid email
- **THEN** the form SHALL show a validation error and not submit
- **WHEN** the user submits a valid email
- **THEN** the form SHALL show a success state
- **WHEN** the third column is rendered
- **THEN** it SHALL show an "Instagram Feed" heading with eight thumbnails

#### Scenario: Copyright bar

- **GIVEN** the footer bottom bar is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show a copyright line with a ♥ credit on the left and
  social icon links (Facebook, Twitter, Dribbble, Behance) on the right
- **AND** it SHALL link to https://www.componentdock.com/ (Component Dock,
  per repo conventions — no source attribution anywhere in app code)

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/imagine/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/imagine/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (React twin → this app)

1. `src/App.tsx` → `src/app/page.tsx` (server component) with the same
   10-section order; the twin's `useEffect(document.title = …)` moves to
   the `metadata` export of `src/app/layout.tsx` (static export has no
   runtime document title) — title stays "Imagine — Creative Agency" and
   the meta description carries the twin's `index.html` copy with the
   framework named Next.js.
2. Fonts: the twin's `index.html` Google Fonts `<link>` (Poppins
   100/300/400/500/600/700) moves into the root layout's `<head>` (React
   19 hoists it; verified present in `out/index.html`). `next/font` is not
   used — its bundler-only loader does not run under vitest.
3. Client split: `'use client'` on exactly 2 files — `Navbar` (dropdown +
   mobile menu + Escape listener) and `Footer` (newsletter form state);
   `page`, `layout` and the other 8 components render at build time.
4. `cn` import swap: `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (Navbar — the twin's only ui import).
5. Vite/React-router APIs: none present in the twin (plain `<a>` hash
   anchors, no `import.meta`, no `injectUiSource`, no router) — nothing to
   convert beyond dropping `main.tsx` / `index.html` / `vite.config.ts`;
   `vitest.config.ts` keeps the app-level
   `oxc: { jsx: { runtime: 'automatic' } }` override (the app tsconfig
   sets `jsx: "preserve"`).
6. `App.test.tsx` → `page.test.tsx` (the `document.title` assertion moves
   out; the 6 h2 assertions, the h1 check and the footer-column checks
   keep) + `layout.test.tsx` (title / description / Poppins stylesheet /
   `lang`).
7. `test/setup.ts` is the Next-minimal jest-dom line (the twin's
   `setup.ts` is the same single line).
8. Plain `<img>` (no `next/image`; static export keeps
   `images: { unoptimized: true }`).
9. `globals.css` keeps the twin's `@theme` tokens (gradient `#908ced →
#b56fe8`, periwinkle, ink, footer, social, icon, outline) plus the
   repo's `@source` lines and `@custom-variant dark` (parity with the
   twin; no toggle in this template).
10. No deploy config (open decision carried in PIPELINE.md); package name
    `@free-nextjs-templates/imagine`, workspace registered in
    `package-lock.json` (npm-managed repo).

## Verification checklist

- [x] `apps/imagine` scaffolded from the Next reference app; package
      renamed `@free-nextjs-templates/imagine`; workspace registered in
      `package-lock.json` via `npm install`
- [x] `src/app/layout.tsx` loads Poppins via Google Fonts `<link>`;
      metadata title "Imagine — Creative Agency"
- [x] `src/app/globals.css` `@theme` tokens: `--color-brand-start:
#908ced`, `--color-brand-end: #b56fe8`, `--color-periwinkle:
#8490ff`, `--color-ink: #000000`, `--color-footer: #222222`,
      `--color-social: #111111`, `--color-icon: #777777`,
      `--color-outline: #f4f4f4`; `--font-sans: 'Poppins'`; repo
      `@source` lines + the twin's `@custom-variant dark` KEPT
- [x] Components (one per section, colocated Vitest tests, 100%
      coverage): Navbar (Pages dropdown + slide-in mobile menu + Escape),
      Hero, Services (4 icon cards), About, Projects (4 cards), Skills (3
      conic-gradient rings), Team (hover social overlay), Testimonials,
      Blog, Footer (newsletter validation + success, Instagram feed,
      Component Dock credit), SocialIcons (inline SVGs)
- [x] `src/app/page.tsx` composes all 9 sections in the DOM order above
- [x] All images `https://picsum.photos/seed/imagine-<n>/<w>/<h>` (grow
      hero, about-bg / about, project-1..4, team-1..4, testimonial-bg,
      blog-1..4, insta-1..8); no source assets copied; icons from
      lucide-react + inline-SVG socials
- [x] Light sticky navbar; Pages dropdown with the `aria-expanded`
      toggle; Home link `aria-current="page"`; mobile menu closes on close
      button / backdrop / link / Escape
- [x] Hero: photo + `bg-black/40` overlay, thin headline with two bold
      spans, gradient "Hire Us Now!" pill, right-aligned on wide /
      centered on narrow
- [x] Skills: black section with 3 conic-gradient rings (83% / 90% /
      75%); Team hover overlay reveals Facebook / Twitter / LinkedIn
- [x] Footer `#222222`; newsletter form error + success states; social
      squares `#111111` with inline SVGs
- [x] Dark-mode `.dark` variants kept from the twin (parity; no toggle)
- [x] `bash scripts/verify-app.sh imagine` passes (typecheck + lint +
      vitest 100% coverage + static-export build)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
- [x] ALL THREE TEMPLATES.md "Creative Agency 2" rows (lines 372, 1023, 1538) marked `[x]` at bookkeeping time (one recreation covers all
      dup rows)
