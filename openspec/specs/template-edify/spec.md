# Template: Edify (Courses / Online Learning)

## Purpose

Edify is a single-page online-learning / education template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Courses" website design (see TEMPLATES.md — the slug repeats
twice: **Bootstrap line 370** (claimed `[~]` this run) and **Education line
1709** — one recreation covers both checklist rows), built under a different
name with the monorepo stack: Next.js (App Router, static export) + React 19
+ Tailwind CSS 4 + TypeScript. The design was first ported faithfully in the
React pipeline (`/root/free-react-templates/apps/edify`); that app is the
PRIMARY reference for this port, section for section.

The original is an online-learning platform landing page: a **transparent
header over a violet-gradient hero** (open-book logo + "Edify" wordmark,
centered links Home / Courses / About / Blog / Contact, orange "Join Now" +
outlined "Log in" actions; sticky violet→indigo gradient on scroll, mobile
slide-in menu), a **purple-gradient hero** (white headline "Online learning
platform", subtext, orange "Join for Free" button, illustration right), then:
three white rounded **service cards** ("60+ UX courses" / "Expert
instructors" / "Life time access"), **"Our featured courses"** — 4 course
cards (image, category, title, blurb, 5-star rating, "Find out more", price),
a **"Learn new skills" split** (80px gradient icon block, heading, 3 bullet
rows, image with orange circular play button), **"Explore top subjects"** —
8 image cards with uppercase overlays + indigo hover wash + "View More
Subjects" button, a flipped **"Learner outcomes" split** (image left, 3 bullet
rows right), **"Community experts"** — 5 expert cards, a **"Take the next
step" CTA split**, and an **indigo multi-column footer** (wordmark + blurb +
4 inline-SVG socials, "Our solutions" / "Support" / "Company" columns, © bar
with the Component Dock credit). Signature look: Josefin Sans headings +
Mulish body, brand violet `#c86fff`, indigo `#4255a4` (headings/footer),
orange `#ff9f67` CTAs, violet→indigo `#c054ff → #5274ff` sticky-header
gradient, light lavender `#f9f9ff` / `#f0e9ff` surfaces.

## Design reference (replication findings)

- **Original:** ColorLib "Courses" — online-learning platform landing page
  (source: https://colorlib.com/wp/template/courses/). New name: **edify**
  (verb "to instruct or improve" — education-adjacent, short, brandable; no
  collision with `ls apps/`, `openspec/specs/`, or `docs/templates/`).
- **Live preview (from the React prep, re-probed for this port):**
  `https://preview.colorlib.com/theme/courses/` — HTTP 200, ~40KB HTML;
  DOM + `assets/css/style.css` (65KB, Bootstrap-based with custom
  overrides) extracted and analyzed; tokens below come from that stylesheet.
  Screenshot `courses-free-template.jpg` (1200×946) in TEMPLATES.md, viewed
  in the React prep.
- **Visual design (from screenshot + live preview):** modern e-learning
  aesthetic — vibrant purple/violet hero gradient, flat illustration right,
  warm orange `#ff9f67` CTA buttons, indigo `#4255a4` headings/footer, white
  rounded cards on lavender sections. Header transparent over hero, sticky
  gradient `#c054ff → #5274ff` past 50px scroll. Course cards: photo top,
  category `#c86fff`, title + price `#4255a4`, stars `#ff7b2e`.
  Typography: **Josefin Sans** headings + **Mulish** body (Google Fonts
  300–700 each).
- **Section order (1:1), preserved by the React twin and by this port:**
  1. Header — open-book logo + "Edify" wordmark left; centered links Home
     (`aria-current=page`) / Courses / About / Blog / Contact; right: orange
     "Join Now" + outlined "Log in"; transparent → violet→indigo gradient
     sticky on scroll; mobile hamburger → white slide-in panel (dismiss
     backdrop + close button, links close on click, `aria-expanded`).
  2. Hero (`#home`) — violet→indigo gradient, white Josefin h1 "Online
     learning platform", subtext "Build skills with courses, certificates,
     and degrees online from world-class universities and companies", orange
     "Join for Free" button; picsum `edify-hero/640/520` rounded photo right
     (stacks below on narrow).
  3. Services — 3 white rounded cards (radius 20px, lavender shadow):
     BookOpen "60+ UX courses" / Users "Expert instructors" / Clock "Life
     time access", distinct blurbs, lucide icons in brand violet.
  4. FeaturedCourses (`#courses`) — centered h2 "Our featured courses"; 4
     cards (`edify-course-1..4` 600/400): category (User Experience /
     Design / Development / Data Science), title, blurb, 5 orange stars +
     "(4.5) based on 120" style rating, price ($135 / $95 / $149 / $120),
     outlined "Find out more" link (hover → orange fill).
  5. LearnNewSkills (`#about`) — left: 80px rounded gradient icon block
     (`#eae2fe → #ec7dfe`) with lucide Rocket, h2 "Learn new skills online
     with top educators", 3 bullet rows (Courses for every step / Learn
     from the best / Achieve your goals); right: picsum `edify-educator`
     image with centered 64px orange circular Play link (accessible label
     "Watch how learning works").
  6. Topics (`#topics`) — centered h2 "Explore top subjects"; 8 image cards
     (`edify-topic-1..8` 400/300): Programing / Design / Marketing /
     Photography / Music / Data Science / Language / Business, white
     uppercase title overlay, `bg-black/25` → `group-hover:bg-indigo/70`
     indigo wash; full-width outlined "View More Subjects" button below.
  7. LearnerOutcomes — flipped split: picsum `edify-outcomes` image left
     (order swap below lg), right: h2 "Learner outcomes on courses you will
     take" + 3 bullet rows (Certified learning / Track your progress /
     Recognized results).
  8. Team — centered h2 "Community experts"; 5 cards (`edify-team-1..5`
     240/240 round avatars): Mr. Urela / Mr. Uttom / Mr. Shakil / Mr.
     Arafat / Mr. Saiful with distinct blurbs.
  9. CtaBanner — split: h2 "Take the next step toward your personal and
     professional goals with us." + paragraph + orange "Join now for Free"
     button; picsum `edify-next-step/560/420` right.
  10. Footer — indigo `#4255a4`: wordmark + blurb "The automated process
      starts as soon as your clothes go into the machine." + 4 inline-SVG
      socials (Facebook / Twitter / LinkedIn / Instagram); "Our solutions"
      (Design & creatives, Telecommunication, Restaurant, Programing,
      Architecture), "Support" (Support Center, FAQ, Terms of Service,
      Privacy Policy), "Company" (About Us, Careers, Press, Contact)
      columns; © bar "© <year> Edify. Made with ♥ by the Edify team." +
      **the Component Dock credit**.
- **Recreation decisions (inherited from the React prep):** hero
  illustration → picsum photo; course/topic/team images →
  `https://picsum.photos/seed/edify-<n>/<w>/<h>`; carousels → responsive
  grids (layout must not depend on animation); video play button is a
  decorative accessible link (no lightbox); footer socials inline SVGs
  (lucide dropped brand icons); dark-mode `.dark` variants per conventions.

## Design tokens (extracted from `assets/css/style.css`)

- Fonts: **"Josefin Sans", sans-serif** for headings (`--font-display`) and
  **"Mulish", sans-serif** for body (`--font-sans`); loaded via Google Fonts
  `<link>` in `src/app/layout.tsx` (Josefin Sans 300–700, Mulish 300–700).
- Brand violet: **`#C86FFF`** (`--color-brand`) — course category text,
  feature icons, boxed buttons. Companion **`#AE59FF`** (`--color-brand-deep`
  hover), gradient stops `#C054FF` (`--color-grad-a`) → `#5274FF`
  (`--color-grad-b`) for the sticky header + hero.
- Indigo: **`#4255A4`** (`--color-indigo`) — headings, footer bg, course
  title/price, topic hover overlay `rgba(66,85,164,0.7)`; darker `#415094`
  (`--color-indigo-deep`).
- Accent orange: **`#FF9F67`** (`--color-accent`) — CTA buttons, play
  button; star rating **`#FF7B2E`** (`--color-star`).
- Surfaces: lavender `#F9F9FF` (`--color-lavender`), border `#F0E9FF`
  (`--color-lavender-line`), widget `#FBF9FF` (`--color-widget`); dark navy
  `#1F2B7B` (`--color-navy`).
- Text: body `#10285D` (`--color-body`), muted `#6E7697` (`--color-muted`),
  team blurb `#57667E` (`--color-team-muted`).
- Buttons: `.btn` orange bg, radius 5px, weight 600 (→ `rounded bg-accent`);
  `.border-btn2` full width, 1px `#E2E4FF`, indigo text, hover fill orange.
- Cards: service cards radius 20px, shadow `0 25px 60px rgba(66,85,164,.06)`;
  course cards radius 10px, shadow `0 6px 6px rgba(2,25,65,.08)`; topic
  cards rounded-xl; section rhythm `py-20`.

## Requirements

### Requirement: Header

The system SHALL render a transparent navbar over the hero with a logo, nav
links, and Join / Log in actions, becoming a sticky gradient bar on scroll.

#### Scenario: Navbar content

- **GIVEN** the Edify page is rendered at the top of the page
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the "Edify" wordmark with an open-book logo on the
  left
- **AND** it SHALL show the links Home, Courses, About, Blog, and Contact
- **AND** it SHALL show an orange "Join Now" button and an outlined "Log
  in" button on the right
- **AND** the Home link SHALL be marked active (`aria-current="page"`)

#### Scenario: Sticky state

- **GIVEN** the user scrolls past the hero
- **WHEN** the navbar enters its sticky state
- **THEN** it SHALL stick to the top with a violet→indigo gradient
  background (`#c054ff` → `#5274ff`) and keep white links and actions
  visible
- **AND** scrolling back to the top SHALL restore the transparent state

#### Scenario: Mobile toggle

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user activates the menu toggle
- **THEN** a slide-in panel SHALL open with the nav links and the Join /
  Log in actions
- **AND** the toggle SHALL expose `aria-expanded` and an accessible label
- **AND** the close button, the dismiss backdrop, and any link activation
  SHALL close the panel

### Requirement: Hero

The system SHALL render a full-width hero with a violet-gradient background,
headline, subtext, and an orange CTA.

#### Scenario: Hero content

- **GIVEN** the hero is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the headline "Online learning platform" in large
  white bold text
- **AND** it SHALL show the subtext "Build skills with courses,
  certificates, and degrees online from world-class universities and
  companies"
- **AND** it SHALL show an orange "Join for Free" button
- **AND** a rounded image SHALL appear beside the text on wide viewports and
  stack below it on narrow ones

### Requirement: Services

The system SHALL render three white rounded cards with icon, title, and
blurb.

#### Scenario: Service cards

- **GIVEN** the services section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show three cards titled "60+ UX courses", "Expert
  instructors", and "Life time access"
- **AND** each card SHALL show an icon and a short blurb

### Requirement: Featured courses

The system SHALL render a responsive grid of course cards with category,
title, rating, price, and a button.

#### Scenario: Course cards

- **GIVEN** the featured-courses section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the centered heading "Our featured courses"
- **AND** it SHALL show four course cards, each with an image, a category
  label, a title, a blurb, a 5-star rating with a count, and a price
- **AND** each card SHALL show a "Find out more" link

### Requirement: Learn new skills

The system SHALL render a split section with an icon block, heading, three
bullet rows, and an image with a video play link.

#### Scenario: Split content

- **GIVEN** the "Learn new skills" section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Learn new skills online with top
  educators"
- **AND** it SHALL show three bullet rows, each with an icon and a caption
- **AND** an image with a circular orange play link SHALL appear beside the
  text on wide viewports and stack below on narrow ones
- **AND** the play link SHALL be accessible with a label

### Requirement: Explore top subjects

The system SHALL render a grid of subject image cards with a hover overlay
and a "View More Subjects" button.

#### Scenario: Subject grid

- **GIVEN** the subjects section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the centered heading "Explore top subjects"
- **AND** it SHALL show eight subject cards, each with an image and a white
  uppercase title overlaid
- **WHEN** the user hovers a subject card
- **THEN** the card SHALL show a semi-transparent indigo overlay
- **AND** a "View More Subjects" button SHALL appear below the grid

### Requirement: Learner outcomes

The system SHALL render a flipped split section with an image and three
bullet rows.

#### Scenario: Outcomes content

- **GIVEN** the learner-outcomes section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Learner outcomes on courses you will
  take"
- **AND** it SHALL show three bullet rows, each with an icon and a caption
- **AND** an image SHALL appear on the opposite side from the "Learn new
  skills" section image

### Requirement: Community experts

The system SHALL render a grid of expert team members.

#### Scenario: Team cards

- **GIVEN** the team section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the centered heading "Community experts"
- **AND** it SHALL show five members, each with an avatar, a name, and a
  short blurb

### Requirement: Call to action

The system SHALL render a split CTA section with a heading and an orange
button.

#### Scenario: CTA content

- **GIVEN** the CTA section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Take the next step toward your
  personal and professional goals with us."
- **AND** it SHALL show a short paragraph and an orange "Join now for Free"
  button
- **AND** an image SHALL appear beside the text on wide viewports

### Requirement: Footer

The system SHALL render an indigo multi-column footer with brand blurb,
link columns, social icons, and a copyright bar.

#### Scenario: Footer columns

- **GIVEN** the footer is displayed
- **WHEN** it is rendered
- **THEN** the first column SHALL show the "Edify" wordmark, a short blurb,
  and social icon links (Facebook, Twitter, LinkedIn, Instagram)
- **AND** the "Our solutions", "Support", and "Company" columns SHALL show
  link lists (Design & creatives, Telecommunication, Restaurant, Programing,
  Architecture)
- **AND** the footer background SHALL be the indigo brand color `#4255a4`

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom bar is rendered
- **THEN** it SHALL show a copyright notice "© <year> Edify. Made with ♥ by
  the Edify team." (no source-site attribution)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/edify/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the
commit/PR text; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/edify/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (React twin → this app)

1. `index.html` entry + the `document.title` effect collapse into
   `src/app/layout.tsx` (`metadata` export: title "Edify — Online Learning
   Platform", description from the twin's meta with the recorded swap "built
   with React" → "built with Next.js"; Google Fonts `<link>` for Josefin
   Sans + Mulish in the layout `<head>`) and `src/app/page.tsx` (the twin's
   `App` body, minus the title effect).
2. `src/index.css` → `src/app/globals.css`, gaining the conventions-required
   `@source '../..'` and `@source '../../../../packages/ui/src'` lines;
   `@theme` tokens and the class-based `@custom-variant dark` KEPT 1:1
   (the twin ships the variant for shared-ui parity; this template has no
   dark-mode toggle).
3. `App.tsx` → `src/app/page.tsx` (server component; the 10-section order
   unchanged).
4. Client boundary: `'use client'` on exactly 1 file — `Header` (scroll
   listener + mobile-menu state). The other 9 components (`Hero`,
   `Services`, `FeaturedCourses`, `LearnNewSkills`, `Topics`,
   `LearnerOutcomes`, `Team`, `CtaBanner`, `Footer`), `page` and `layout`
   stay server components (footer year renders once at build).
5. `cn` ui import swap: `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (Header — the twin's only ui import).
6. React-router/Vite APIs: none present in the twin (plain `<a>` hash
   anchors, no `import.meta`, no `injectUiSource`) — nothing to convert
   beyond dropping `main.tsx`/`index.html`/`vite.config.ts`;
   `vitest.config.ts` keeps the app-level `oxc: { jsx: { runtime:
   'automatic' } }` override (the tsconfig `jsx: preserve`).
7. `App.test.tsx` → `page.test.tsx` (the `document.title` assertion moves
   out; the 6 h2 assertions, the h1 check and the footer-column checks
   keep) + `layout.test.tsx` (title / description / Josefin Sans + Mulish
   stylesheet / `lang`).
8. `test/setup.ts` is the Next-minimal jest-dom line (the twin's `setup.ts`
   is the same single line).
9. Plain `<img>` (no `next/image`, static export keeps `images: {
   unoptimized: true }`).
10. No deploy config (open decision carried in PIPELINE.md); package name
    `@free-nextjs-templates/edify`, workspace registered in
    `package-lock.json`.

## Verification checklist

- [x] `apps/edify` scaffolded from the Next reference app; package renamed
      `@free-nextjs-templates/edify`; workspace registered in
      `package-lock.json` via `npm install` (npm-managed repo)
- [x] `src/app/layout.tsx` loads Josefin Sans + Mulish via Google Fonts
      `<link>`; metadata title "Edify — Online Learning Platform"
- [x] `src/app/globals.css` `@theme` tokens: `--color-brand: #c86fff`,
      `--color-brand-deep: #ae59ff`, `--color-indigo: #4255a4`,
      `--color-indigo-deep: #415094`, `--color-navy: #1f2b7b`,
      `--color-accent: #ff9f67`, `--color-star: #ff7b2e`,
      `--color-lavender: #f9f9ff`, `--color-lavender-line: #f0e9ff`,
      `--color-widget: #fbf9ff`, `--color-body: #10285d`,
      `--color-muted: #6e7697`, `--color-team-muted: #57667e`,
      `--color-grad-a: #c054ff`, `--color-grad-b: #5274ff`;
      `--font-sans: 'Mulish'`, `--font-display: 'Josefin Sans'`;
      conventions `@source` lines + the twin's `@custom-variant dark` KEPT
- [x] Components (one per section, colocated Vitest tests, 100% coverage):
      Header (scroll state + slide-in mobile menu), Hero, Services (3
      cards), FeaturedCourses (4 cards), LearnNewSkills (bullet rows +
      play link), Topics (8 cards + button), LearnerOutcomes (flipped
      split), Team (5 members), CtaBanner, Footer (columns + credit bar)
- [x] `src/app/page.tsx` composes all 10 sections in the DOM order above
- [x] All images `https://picsum.photos/seed/edify-<n>/<w>/<h>`
      (edify-hero, edify-course-1..4, edify-educator, edify-topic-1..8,
      edify-outcomes, edify-team-1..5, edify-next-step); no source assets
      copied; icons from lucide-react + inline-SVG socials
- [x] Header transparent → sticky violet→indigo gradient on scroll;
      mobile toggle with `aria-expanded`; Home link `aria-current="page"`
- [x] Topics grid: 8 image cards, indigo hover overlay, "View More
      Subjects" button; play link is an accessible decorative link
- [x] Footer indigo `#4255a4`; social icons are inline SVGs
- [x] Dark-mode `.dark` variants kept from the twin (parity; no toggle)
- [x] `bash scripts/verify-app.sh edify` passes (typecheck + lint + vitest
      100% + static-export build)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
