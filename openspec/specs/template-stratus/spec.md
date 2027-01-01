# Template: Stratus (Hosting & Cloud Services)

## Purpose

Stratus is a single-page web-hosting template in the free-nextjs-templates
monorepo. It is a Next.js App Router recreation of the React pipeline's
`apps/stratus` app, which itself is an original recreation of the ColorLib
free "Cloud83" design (see TEMPLATES.md — the source is listed THREE times:
Bootstrap line 364, Landing Page line 2111 and Web Hosting line 3136 — all
three rows flip `[x]` at bookkeeping), built under the monorepo stack:
Next.js 16 App Router with static export (`output: 'export'`) + React 19 +
Tailwind CSS 4 + TypeScript.

The original is a corporate hosting landing page: a semi-transparent dark
header with a green bottom border, a full-width hero slider with a
photographic background and a "Read More" CTA, a white 3-column feature row
(icon + title + blurb), a dark image-backed services section with six
hosting offerings arranged around a circular graphic, a light "We Generate
Trust" about block with a checklist, a solid slate-blue milestones band with
four stats, a compact "get started" CTA band, and a two-tone dark footer with
four link columns. Stratus recreates that structure section-for-section with
matching layout, colors, typography, and content types (no source assets
copied).

## Design reference (replication findings)

Inherited from the React prep (`free-react-templates` spec
`template-stratus`) — the React twin is the PRIMARY reference for this port:

- **Original:** ColorLib "Cloud83" — free Bootstrap 4 web-hosting website
  template (source: `https://colorlib.com/wp/template/cloud83/`). Assigned
  name: **stratus** (stratus clouds — a layered cloud formation, fits the
  hosting theme; the source name is forbidden as the app name).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/cloud83/`
  (HTTP 200, ~21KB; page title "Cloud 83 - Hosting Template"). Stylesheets:
  `css/style.css` (~29KB — custom template styles) plus bootstrap.min,
  font-awesome.min, magnific-popup, owl.carousel.min, animate.css. JS: jquery,
  bootstrap, owl.carousel (hero slider), main.js. The CSS declares
  **"Poppins"** (loaded via cf-fonts @font-face 400/500/600/700 — in the
  recreation loaded from Google Fonts `<link>` in the root layout). Hero /
  service backgrounds are set via `data-setbg` attributes resolved by main.js
  — the rendered DOM is the reference below.
- **Screenshot:** `cloud83-free-template.jpg` (TEMPLATES.md) — dark navy
  hosting hero with a blurred server-room photo and green-accented slider
  dots, white feature row with teal-green line icons, dark services section
  with a circular graphic in the middle and white text, slate-blue stats
  band, and a dark footer with green accents.
- **Section order (1:1):**
  1. Header — semi-transparent dark bar (`rgba(0,0,0,0.63)`,
     `border-bottom: 2px solid #25ae88`) over the hero: left brand
     (Cloud icon + "Stratus"); center nav links **Home, About us, Services,
     News, Contact**; right "Support 24/7" text + **Login** (`#7fabda`) +
     **Register** (`#25ae88`) square buttons. Mobile = accessible toggler
     (`aria-expanded`) collapsing to a dark menu (Escape closes it).
  2. Hero — full-width slider with **2 identical slides**; each slide a dark
     server-room cover photo: `h2` **"The Best Hosting"** + two lorem
     paragraphs + **Read More** (`#556080`). Slider dots bottom-center,
     active dot **#25ae88**. The recreation keeps both slides switchable via
     the dots so the active dot is meaningful.
  3. Feature row — white, three cards: icon + `h4` + lorem: **Worldwide
     Support / Safe & Secure / Cloud Hosting**.
  4. Services — dark image-backed band: white section title (small
     **"The only ones"** + `h2` **"Our Best Services"**); center circular
     graphic; six service items (3 left / 3 right on desktop, stacked on
     mobile): **Free Domains / Shared Hosting / Reseller Hosting / VPS
     Hosting / Dedicated Hosting / Cloud Hosting**.
  5. Trust — light `#f4f7fa` block: small "The only ones" + `h2` **"We
     Generate Trust"**, photo, intro paragraph, 4-item checklist (**Mauris
     dignissim**, **Nullam lorem sem, viverra a rutrum**, **Etiam lobortis
     erat vel ullamcorper**, **Sed ultrices interdum libero, laoreet**) with
     brand-green check icons.
  6. Milestones — solid slate-blue `#556080` band (`padding: 125px 0`), four
     stats: **31k Clients / 98k Domains / 14k Awards / 362 VPS** (icon +
     large number + label).
  7. CTA — `h2` **"We are here to help you get started"** + lorem subtext +
     **Start** (`#25ae88`) square button.
  8. Footer top — dark `#1f2430` (`padding: 127px 0 50px`): brand + about +
     four social circles, then four `h5` link columns: **Our Products**
     (8 links), **Our Solutions** (8), **Our Products** (3), **Company** (2).
  9. Footer bar — darkest `#171b26` (`padding: 19px 0`): copyright line +
     footer nav (Home / About us / Services / News / Contact) + the
     repo-standard Component Dock credit.
- **Design tokens extracted from `css/style.css` (React prep):**
  - Brand green **#25ae88** — header bottom border, Register/Start buttons,
    active slider dot, checklist icons.
  - Slate blue **#556080** — Read More buttons AND the whole milestones
    band.
  - Soft blue **#7fabda** — Login button.
  - Dark sections: **#1f2430** (footer top), **#171b26** (footer bar /
    mobile menu), header overlay `rgba(0,0,0,0.63)`.
  - Light band **#f4f7fa**; headings **#151414**; body **#7c7c7c**;
    secondary **#636363**.
  - Fonts: **Poppins** 400/500/600/700 (Google Fonts `<link>` in the root
    layout); buttons square (`border-radius: 0`, `min-width: 110px`,
    `padding: 14px 25px`, white 16px text; hero button `min-width: 146px`).
  - Rhythm: `py-24` sections, section-title `margin-bottom: 87px`,
    milestones `125px`, footer top `127px`, footer bar `19px`.
- **Recreation decisions (carried over):** images are
  `picsum.photos/seed/stratus-N/w/h`; icons are lucide-react (Cloud, Globe,
  ShieldCheck, Server, Database, Gift, Repeat, Users, Award, CheckCircle2,
  Menu, X) with brand social icons as inline SVGs (`components/icons.tsx`);
  the hero keeps both identical slides so the green active dot is meaningful;
  the central services graphic is a circular picsum image hidden below the
  `lg` breakpoint.

Stratus lives in `apps/stratus` and uses shared components from
`packages/ui` (`cn` — the twin's only ui import).

## Requirements

### Requirement: Semi-transparent header bar

The system SHALL render a semi-transparent dark header over the hero with the
brand, primary links, and action buttons.

#### Scenario: Header content

- **GIVEN** the Stratus page is rendered
- **WHEN** the header is displayed
- **THEN** it SHALL have a semi-transparent dark background (`bg-black/63`)
- **AND** it SHALL have a 2px brand-green (`#25ae88`) bottom border
- **AND** it SHALL show the brand "Stratus" with a cloud icon on the left
- **AND** it SHALL show the links Home, About us, Services, News, and Contact
- **AND** it SHALL show the text "Support 24/7" and two square buttons:
  Login (soft blue `#7fabda`) and Register (brand green `#25ae88`)

#### Scenario: Mobile navigation

- **GIVEN** the header is displayed on a narrow viewport
- **WHEN** the user activates the toggler
- **THEN** the menu SHALL open/collapse with the correct `aria-expanded`
  state
- **AND** the open menu SHALL use the darkest header styling (`bg-darkbar`)
- **AND** pressing Escape SHALL close the menu
- **AND** clicking a mobile link SHALL close the menu

### Requirement: Full-width hero slider

The system SHALL render a full-width hero with a photographic background, a
headline, supporting copy, a "Read More" CTA, and slider dots.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show a full-width dark cover background image with a
  `bg-black/60` overlay
- **AND** it SHALL show the heading "The Best Hosting"
- **AND** it SHALL show two short supporting paragraphs
- **AND** it SHALL show a square "Read More" button in slate blue (`#556080`)

#### Scenario: Slider dots

- **GIVEN** the hero slider is displayed
- **WHEN** the section renders
- **THEN** a set of slider dots SHALL be visible at the bottom of the hero
- **AND** the active dot SHALL be brand green (`#25ae88`) with
  `aria-current="true"`
- **AND** clicking a dot SHALL switch the active slide

### Requirement: Feature row

The system SHALL render a white row of three feature cards with icon, title,
and description.

#### Scenario: Feature cards

- **GIVEN** the features section is displayed
- **WHEN** the three cards render
- **THEN** each card SHALL show a line icon, a bold heading, and a short
  description
- **AND** the headings SHALL be Worldwide Support, Safe & Secure, and Cloud
  Hosting

### Requirement: Dark services section

The system SHALL render a dark image-backed services section with a white
title and six hosting offerings around a central graphic.

#### Scenario: Section header

- **GIVEN** the services section is displayed
- **WHEN** its heading area renders
- **THEN** it SHALL show the small text "The only ones" and the heading "Our
  Best Services" in white

#### Scenario: Service items

- **GIVEN** the services section is displayed
- **WHEN** the six service items render
- **THEN** each item SHALL show an icon, a heading, and a short description
  in white
- **AND** the headings SHALL be Free Domains, Shared Hosting, Reseller
  Hosting, VPS Hosting, Dedicated Hosting, and Cloud Hosting

#### Scenario: Central graphic

- **GIVEN** the services section is displayed
- **WHEN** the section renders on a desktop viewport
- **THEN** a circular graphic SHALL be displayed in the center of the section
  with three service items on each side

### Requirement: Trust section

The system SHALL render a light about/trust section with a heading, photo,
paragraph, and a four-item checklist.

#### Scenario: Trust content

- **GIVEN** the trust section is displayed
- **WHEN** the section renders
- **THEN** it SHALL show the small text "The only ones" and the heading "We
  Generate Trust"
- **AND** it SHALL show a photo, an intro paragraph, and a four-item
  checklist with brand-green check icons (Mauris dignissim; Nullam lorem sem,
  viverra a rutrum; Etiam lobortis erat vel ullamcorper; Sed ultrices
  interdum libero, laoreet)

### Requirement: Milestones band

The system SHALL render a solid slate-blue (`#556080`) statistics band with
four stats.

#### Scenario: Milestone stats

- **GIVEN** the milestones section is displayed
- **WHEN** the band renders
- **THEN** it SHALL have the slate-blue (`#556080`) background
- **AND** it SHALL show four stats, each with an icon, a large number, and a
  label: 31k Clients, 98k Domains, 14k Awards, and 362 VPS

### Requirement: Get-started CTA

The system SHALL render a compact call-to-action band with a heading,
subtext, and a green "Start" button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL show the heading "We are here to help you get started"
- **AND** it SHALL show a short subtext line
- **AND** it SHALL show a square "Start" button in brand green (`#25ae88`)

### Requirement: Dark footer

The system SHALL render a two-tone dark footer with brand info, social links,
four link columns, and the bottom credit bar.

#### Scenario: Footer top

- **GIVEN** the page is rendered
- **WHEN** the footer top is displayed
- **THEN** it SHALL have the dark background `#1f2430`
- **AND** it SHALL show the brand, a short about paragraph, and four social
  icon links (Twitter, Facebook, Instagram, LinkedIn)
- **AND** it SHALL show four link columns with headings Our Products, Our
  Solutions, Our Products, and Company, listing 8 + 8 + 3 + 2 hosting-plan
  links

#### Scenario: Footer bar

- **GIVEN** the page is rendered
- **WHEN** the bottom footer bar is displayed
- **THEN** it SHALL have the darkest background `#171b26`
- **AND** it SHALL carry the copyright line, the footer nav (Home, About us,
  Services, News, Contact), and the repo-standard Component Dock credit

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and page metadata carrying the document title.

#### Scenario: Full page render

- **GIVEN** the Stratus app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose header, hero, features, services, trust,
  milestones, CTA, and footer inside the main landmark in the original's
  order (ids `home-section`, `features-section`, `services-section`,
  `about-section`, `milestones-section`, `cta-section`)
- **AND** the layout metadata SHALL set the title "Stratus — Hosting & Cloud
  Services" (static export has no runtime `document.title`)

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
`apps/stratus/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/stratus/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

1. `src/App.tsx` → `src/app/page.tsx`: the `useEffect` that set
   `document.title` is dropped — static export has no runtime title; the
   title/description live in the `metadata` export of `src/app/layout.tsx`
   (ported from the twin's `index.html` `<title>` / meta description).
2. `src/index.css` → `src/app/globals.css`: adds the conventions-required
   `@source '../..'` and `@source '../../../../packages/ui/src'` lines; the
   class-based `@custom-variant dark` and the whole `@theme` token table are
   kept 1:1 (light-only template, kept for shared-ui parity).
3. Google Fonts `<link>` tags move from `index.html` into the root layout's
   `<head>` (React 19 hoists them into `document.head`; verified present in
   `out/index.html`); `next/font` is not used because its bundler-only loader
   does not run under vitest.
4. `'use client'` on exactly 2 files: `Header` (menu state + Escape
   listener) and `Hero` (slide state). The other 7 components, `icons`,
   `data`, `page` and `layout` stay server components (footer year renders
   once at build).
5. ui-import swap: `@free-react-templates/ui` → `@free-nextjs-templates/ui`
   (`cn` in Header + Footer — the twin's only ui imports).
6. `App.test.tsx` → `page.test.tsx` (the `document.title` assertion moves
   out; the 6-id section order, the 4 section headings, and the
   header/main/contentinfo landmarks keep) + a new `layout.test.tsx`
   (title / description / Poppins stylesheet / `lang`).
7. `main.tsx`, `index.html`, `vite.config.ts`, `vitest.config.ts` (Vite) are
   replaced by `next.config.mjs` (`output: 'export'`, `images.unoptimized`),
   `postcss.config.mjs`, `vitest.config.ts` (jsdom + automatic JSX runtime)
   and `src/test/setup.ts`.
8. Copy deltas: **NONE** — every string in the port is byte-identical to the
   React twin (strict `diff` on the shared files).
9. Assets: `img/*` placeholders → picsum seeds (already picsum in the twin);
   no source-site assets anywhere.
10. Package: `package.json` mirrors the twin minus Vite/`@vitejs/plugin-react`
    plus `next`, `@tailwindcss/postcss`, `@testing-library/*`, `jsdom`;
    committed `package-lock.json` (npm, not bun).
11. The footer year (`new Date().getFullYear()`) renders at build time under
    static export — same output as the twin's client render for the current
    year.

## Verification checklist

- [ ] `npx openspec validate --specs` passes (299 specs, 0 failed).
- [ ] `bash scripts/verify-app.sh stratus` passes: typecheck → lint → vitest
      (100% coverage) → build (`out/index.html` produced).
- [ ] Section order matches the original 1:1 (header → hero → features →
      services → trust → milestones → CTA → footer).
- [ ] Design tokens applied: brand green #25ae88 (header bottom border,
      Register/Start buttons, active slider dot, checklist icons), slate
      #556080 (Read More + milestones band), soft blue #7fabda (Login), dark
      #1f2430 footer top / #171b26 footer bar, header `bg-black/63`, light
      #f4f7fa, headings #151414, body #7c7c7c, Poppins 400–700, square
      buttons.
- [ ] Header is a semi-transparent dark bar with 2px green bottom border,
      brand, five nav links, "Support 24/7", Login/Register square buttons;
      mobile toggler has `aria-expanded` + Escape + link-click close.
- [ ] Hero is full-width with a dark cover photo + `bg-black/60` overlay,
      "The Best Hosting" heading, two paragraphs, square slate "Read More"
      button, two dots with the active one green (`aria-current="true"`).
- [ ] Features row renders three white cards (Worldwide Support / Safe &
      Secure / Cloud Hosting) with icon + heading + description.
- [ ] Services section is a dark cover-photo band with white "The only ones /
      Our Best Services" title, central circular graphic, and six white
      service items (3 left / 3 right on desktop).
- [ ] Trust section renders "We Generate Trust", a photo, paragraph, and
      four green-check list items.
- [ ] Milestones band is solid #556080 with four stats (31k Clients, 98k
      Domains, 14k Awards, 362 VPS).
- [ ] CTA renders "We are here to help you get started" with subtext and a
      square green "Start" button.
- [ ] Footer is two-tone dark (#1f2430 top with brand/social/four link
      columns, #171b26 bar with copyright + footer nav + Component Dock
      credit).
- [ ] All images are picsum-seeded placeholders (no source-site assets).
- [ ] `metadata.title` is "Stratus — Hosting & Cloud Services" and the
      Poppins 400–700 stylesheet is present in `out/index.html`.
- [ ] Footer credits Component Dock with a link to
      `https://www.componentdock.com/`.
- [ ] No references to the source site (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and the
      commit text.
