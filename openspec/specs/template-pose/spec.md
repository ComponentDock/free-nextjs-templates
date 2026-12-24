# Template: Pose (Model Agency)

## Purpose

Pose is a single-page model-agency template in the `free-nextjs-templates`
monorepo. It is a Next.js recreation of the free-react-templates app of the
same name (itself an original recreation of the ColorLib "Stylistic" free
website template), built under a DIFFERENT name (Pose — the stance a model
holds on the runway), per the monorepo naming mandate (never reuse the
ColorLib source name), with the monorepo stack: Next.js App Router + static
export + React 19 + Tailwind CSS 4 + TypeScript.

- **Source design:** ColorLib "Stylistic" — https://colorlib.com/wp/template/stylistic/
- **Primary reference implementation:** `/root/free-react-templates/apps/pose`
  (React/Vite twin — ported section-for-section)

The source appears THREE times in `TEMPLATES.md` (rows 235 — Beauty,
1268 — Business, 1814 — Fashion — all lines of the same template). ONE
implementation covers all three rows; they are flipped `[x]` at bookkeeping
time.

## Design reference (replication findings)

- **Original:** ColorLib "Stylistic" — a dark, cinematic model-agency page:
  sticky ink navbar with a pink circular brand mark, full-bleed hero photo
  under a dark wash, featured model cards with measurements, an about split,
  a dark services band with circular pink icons, a top-models tile grid, a
  light blog band, a photo-backed testimony quote, a night contact band, a
  quote CTA band and a four-column footer.
- **Primary reference (React twin):** `/root/free-react-templates/apps/pose`
  — section order, copy, tokens, picsum seeds and tests all taken from it.
- **Live preview (secondary):** https://preview.colorlib.com/theme/stylistic/
- **Screenshot:** `stylistic-free-template.jpg` in `TEMPLATES.md`.

### Tokens (from the reference `css/style.css`, via the twin's `index.css`)

| token | value     | used for                                   |
| ----- | --------- | ------------------------------------------ |
| brand | `#f34573` | buttons, icons, links, active nav, accents |
| ink   | `#212529` | navbar/footer background, headings         |
| night | `#191919` | appointment (contact) band                 |
| dark  | `#343a40` | services band, quote band                  |
| mist  | `#6c757d` | body copy                                  |
| cloud | `#f8f9fa` | blog band, top-model tiles                 |

Fonts: `Vidaloka` (serif display headings) + `Poppins` (body), both loaded
via the twin's exact Google Fonts `<link>` with `display=swap`.

### Section order (1:1, from the React twin `App.tsx`)

1. `header` — sticky ink navbar (Sparkles badge + "Pose / MODEL AGENCY"
   wordmark, 5 uppercase links Home / Models / Services / Blog / Contact
   with Home in brand pink, dark-mode toggle persisting `pose-dark`,
   hamburger → mobile panel closing on link / Escape).
2. `#home` — photo hero (`pose-hero`, `bg-ink/70` wash): "Welcome to"
   eyebrow, `h1` "Pose", "A Professional Model Agency" tagline, pink pill
   "Become A Model" → `#appointment`.
3. `#models` — white "A Professional Model Agency" 4-card grid (Andrea
   Smith, Nicole Wall, Cindy Smith, Jannah Doe; seeds `pose-featured-1…4`;
   Height 185 / Bust 79 / Waist 40 / Hips 87 / Shoe 40).
4. `#about` — white split: `pose-about` photo + "Hello! Pose", pink
   tagline, two lorem paragraphs.
5. `#services` — `bg-dark` band: "What We Do" / "Services" 4 cards
   (Fashion Shows, Corporate Events, Commercial Photo Shots,
   Exhibitions/Trade Shows) each with a pink `icon-circle` lucide icon.
6. `#top-models` — white "Our Talents" / "Our Tops Model's" 10-tile grid
   (Andrea, Cassy, Angela, May, Nicole, Jannah, Mariel, Maria, Ozawa,
   Maine; seeds `pose-top-1…10`).
7. `#blog` — `bg-cloud` "Journal" / "Recent Blog" 3 cards (seeds
   `pose-blog-1…3`, "May 17 / 12 / 8, 2019 · Admin · 3", Read More).
8. `#testimony` — `bg-ink` photo band (`pose-testimony`, opacity-30):
   Vokalia/Consonantia quote, Mike Lewis / Architect.
9. `#appointment` — `bg-night` "Get In Touch" / "Contact Us": Agency
   Details (198 West 21th Street, Suite 721, New York NY 10016 / + 1235
   2355 98 / info@yoursite.com / yoursite.com) + "Become A Model?" and
   "Model Courses" blocks.
10. `#quote` — `bg-dark` "Request a Quote" + Model Courses callout +
    pink pill "Know more" → `#appointment`.
11. `footer` — `bg-ink`: "Pose" + blurb + 3 inline-SVG socials (BrandIcon
    facebook / twitter / instagram), Recent Blog column (3 links), Site
    Links column (Home / Models / Services / Blog / Contact), "Have a
    Questions?" contact rows, copyright line, "More templates at Component
    Dock" attribution link to `https://www.componentdock.com/`.

## Requirements

### Requirement: Navbar

The system SHALL render a sticky ink navbar with a pink circular Sparkles
badge, a "Pose / MODEL AGENCY" wordmark, five uppercase desktop links, a
dark-mode toggle that persists `pose-dark`, and a hamburger that reveals a
mobile panel.

#### Scenario: Desktop navbar content

- **GIVEN** the Pose page is rendered
- **WHEN** the navbar is read
- **THEN** the wordmark link SHALL point to `#home` and carry the accessible
  name "Pose"
- **AND** "MODEL AGENCY" SHALL be shown under the wordmark in uppercase
  brand-pink small caps
- **AND** the menu SHALL list Home, Models, Services, Blog, Contact
- **AND** the Home link SHALL be rendered in the brand color, the rest in
  `text-gray-300`, hovering to brand

#### Scenario: Dark-mode toggle

- **GIVEN** the navbar is rendered
- **WHEN** the "Toggle dark mode" button is activated
- **THEN** the `dark` class SHALL be applied to `<html>` and `pose-dark`
  SHALL be persisted as `1`
- **AND** activating it again SHALL remove the class and persist `0`
- **AND** on load a persisted `pose-dark=1` preference SHALL restore the
  dark class
- **AND** unmounting the navbar SHALL remove the `dark` class

#### Scenario: Mobile menu toggle

- **GIVEN** the navbar is rendered at a narrow viewport
- **WHEN** the menu button is activated
- **THEN** `aria-expanded` SHALL become `true` and the mobile links SHALL
  appear alongside the desktop links
- **AND** activating it again SHALL close it with `aria-expanded="false"`
- **AND** following a mobile link SHALL close the menu
- **AND** pressing Escape SHALL close the menu, while other keys SHALL not

### Requirement: Hero

The system SHALL render a full-bleed `#home` hero: a seeded photo under a
`bg-ink/70` wash with a centered eyebrow, the `h1` "Pose" and a pink pill
CTA.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is shown
- **THEN** the eyebrow SHALL read "Welcome to" in uppercase
  letter-spacing .35em
- **AND** the single `h1` SHALL read "Pose" in the Vidaloka display face,
  uppercase, extrabold, white
- **AND** the tagline SHALL read "A Professional Model Agency"
- **AND** the "Become A Model" link SHALL be a brand-pink full-round pill
  pointing to `#appointment`

#### Scenario: Hero background

- **GIVEN** the hero is rendered
- **WHEN** its layers are inspected
- **THEN** the background image SHALL use the seeded URL
  `https://picsum.photos/seed/pose-hero/1600/900` and be marked
  `aria-hidden`
- **AND** a `bg-ink/70` wash SHALL sit above it

### Requirement: Featured models

The system SHALL render the `#models` section with the heading "A
Professional Model Agency" and four model cards, each with a seeded photo,
a name and five measurement rows.

#### Scenario: Model cards

- **GIVEN** the page is rendered
- **WHEN** the featured models section is shown
- **THEN** four cards SHALL be listed for Andrea Smith, Nicole Wall, Cindy
  Smith and Jannah Doe
- **AND** each card SHALL show Height 185, Bust 79, Waist 40, Hips 87 and
  Shoe 40 in a definition list
- **AND** every photo SHALL come from `https://picsum.photos/seed/pose-…`

### Requirement: About

The system SHALL render the `#about` split: a seeded portrait beside the
"Hello! Pose" heading, a pink tagline and two paragraphs.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is shown
- **THEN** the heading SHALL read "Hello! Pose"
- **AND** the tagline SHALL read "A Professional Model Agency"
- **AND** the two paragraphs SHALL carry the reference lorem copy
  ("Far far away, behind the word mountains…" and "Even the all-powerful
  Pointing…")

### Requirement: Services

The system SHALL render the `#services` dark band with the "What We Do" /
"Services" heading and four centered cards, each with a pink circular
lucide icon.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services band is shown
- **THEN** the band SHALL carry the `bg-dark` background
- **AND** four cards SHALL be listed: Fashion Shows, Corporate Events,
  Commercial Photo Shots, Exhibitions/Trade Shows
- **AND** each card SHALL render exactly one `.icon-circle` element with a
  pink circular background

### Requirement: Top models

The system SHALL render the `#top-models` grid of ten named model tiles
with seeded photos.

#### Scenario: Top model tiles

- **GIVEN** the page is rendered
- **WHEN** the section is shown
- **THEN** the heading SHALL read "Our Tops Model's" under the "Our
  Talents" eyebrow
- **AND** ten tiles SHALL be listed for Andrea, Cassy, Angela, May, Nicole,
  Jannah, Mariel, Maria, Ozawa and Maine
- **AND** each tile SHALL render one photo (`pose-top-1…10` seeds) with
  the name as its caption

### Requirement: Blog

The system SHALL render the `#blog` band with three post cards carrying an
image, date/author/comment meta, a title, an excerpt and a "Read More"
link.

#### Scenario: Blog cards

- **GIVEN** the page is rendered
- **WHEN** the blog band is shown
- **THEN** three posts SHALL be listed: "Asia's Next Top Model" (May 17,
  2019), "Backstage Moments" (May 12, 2019) and "Runway Trends 2019"
  (May 8, 2019)
- **AND** the meta row SHALL show the date, "Admin" and "3"
- **AND** the band SHALL sit on `bg-cloud` with a "Journal" eyebrow

### Requirement: Testimony

The system SHALL render the `#testimony` photo band with a blockquote and
attribution.

#### Scenario: Quote and attribution

- **GIVEN** the page is rendered
- **WHEN** the testimony band is shown
- **THEN** it SHALL show the Vokalia/Consonantia quote in quotation marks
- **AND** the attribution SHALL be "Mike Lewis" with the role "Architect"
- **AND** the background SHALL use the `pose-testimony` seed at opacity-30
  over `bg-ink`

### Requirement: Appointment (contact) band

The system SHALL render the `#appointment` night band with the "Get In
Touch" / "Contact Us" heading, an Agency Details list and two text blocks.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact band is shown
- **THEN** the band SHALL carry the `bg-night` background
- **AND** Agency Details SHALL list Address (198 West 21th Street, Suite
  721, New York NY 10016), Phone (+ 1235 2355 98), Email
  (info@yoursite.com) and Website (yoursite.com) with brand-pink icons
- **AND** the "Become A Model?" and "Model Courses" blocks SHALL each show
  a heading, copy and a pink icon

### Requirement: Quote band

The system SHALL render the `#quote` dark band with the "Request a Quote"
heading, supporting copy, a "Model Courses" callout and a pink pill link.

#### Scenario: Quote band content

- **GIVEN** the page is rendered
- **WHEN** the quote band is shown
- **THEN** the heading SHALL read "Request a Quote"
- **AND** the copy SHALL begin "Become A Model? Call us now to know how!"
- **AND** the "Know more" link SHALL be a brand pill pointing to
  `#appointment`

### Requirement: Footer and attribution

The system SHALL render the four-column `bg-ink` footer (brand + socials,
Recent Blog, Site Links, Have a Questions?) above the copyright lines that
credit Component Dock.

#### Scenario: Footer blocks

- **GIVEN** the page is rendered
- **WHEN** the footer is shown
- **THEN** the brand block SHALL show the "Pose" heading, the reference
  blurb and three social links named "Pose on facebook", "Pose on twitter"
  and "Pose on instagram"
- **AND** the Recent Blog column SHALL link the three post titles
- **AND** the Site Links column SHALL list Home, Models, Services, Blog,
  Contact
- **AND** the "Have a Questions?" column SHALL show the address, phone and
  email rows

#### Scenario: Component Dock attribution

- **GIVEN** the footer is rendered
- **WHEN** the attribution line is read
- **THEN** it SHALL contain a link to `https://www.componentdock.com/`
  labelled "Component Dock"
- **AND** no external attribution link SHALL be rendered

### Requirement: Page composition

The system SHALL compose the page from the navbar, a `main` landmark
holding the nine sections in reference order, and the footer landmark; the
document title SHALL come from the Next.js `metadata` export of
`layout.tsx`.

#### Scenario: Landmarks and section order

- **GIVEN** the page is rendered
- **WHEN** the landmarks are read
- **THEN** a banner (header), a main and a contentinfo (footer) SHALL exist
- **AND** the `main` sections SHALL have ids, in order: `home`, `models`,
  `about`, `services`, `top-models`, `blog`, `testimony`, `appointment`,
  `quote`

#### Scenario: Document title via metadata

- **GIVEN** the app is built with `output: 'export'`
- **WHEN** the exported document is produced
- **THEN** the title SHALL be "Pose — Model Agency" via the `metadata`
  export (no runtime `document.title` effect)

### Requirement: Source hygiene

The app SHALL NOT reference the source site anywhere in its code.

#### Scenario: No provenance strings in app source

- **GIVEN** the app source tree `apps/pose`
- **WHEN** it is searched for the source site's name or domain
- **THEN** no match SHALL be found (provenance lives in this spec,
  `TEMPLATES.md` and the commit text only)

### Requirement: Responsive behavior

The system SHALL remain usable from 320px to 1440px: the featured/about
splits SHALL stack, grids SHALL collapse to two columns then one, and the
mobile menu SHALL replace the desktop menu below the `lg` breakpoint.

#### Scenario: Narrow viewport

- **GIVEN** a 375px-wide viewport
- **WHEN** the page is rendered
- **THEN** the desktop nav SHALL be hidden in favour of the menu button
- **AND** the multi-column grids SHALL reflow to one or two columns without
  horizontal overflow

## Next.js port deltas

1. `index.html` / `main.tsx` / `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx` (App Router, static export).
2. The twin's `<title>` + `<meta name="description">` → the `metadata`
   export ("Pose — Model Agency"; description copy kept verbatim from the
   twin's `index.html`).
3. Poppins + Vidaloka via `<link>` tags in the layout `<head>` (the twin's
   exact Google Fonts URL, `display=swap`).
4. All navigation is same-page anchors → plain `<a href="#...">` (no
   `next/navigation` / `next/link` needed).
5. `'use client'` on exactly 1 (Navbar — mobile-menu state + persisted
   dark-mode state); the other 10 components are server components.
6. The twin's `useState(() => window.localStorage.getItem('pose-dark') ===
'1')` initializer is guarded with `typeof window !== 'undefined'`
   (static-export prerender runs it on the server; key, persistence and
   `.dark` behaviour identical, no pre-hydration script).
7. `index.css` → `globals.css` with the Tailwind v4 `@source` lines and the
   twin's `@custom-variant dark`.
8. ui package import `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (`cn`, `ButtonLink`).
9. `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted via
   `metadata`); component tests ported 1:1.
10. `src/test/setup.ts` = jest-dom + the twin's in-memory `localStorage`
    polyfill (needed for the dark-mode persistence tests).

## Verification checklist

- [x] React twin ported section-for-section (sections, copy, tokens, seeds)
- [x] Tests written before implementation (one `describe` per component)
- [x] 100% lines/functions/branches/statements for `apps/pose`
- [x] `bash scripts/verify-app.sh pose` green
- [x] Footer links Component Dock, no source-site strings in the app
- [x] `npx openspec validate --specs` passes
