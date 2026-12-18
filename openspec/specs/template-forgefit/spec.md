# Template: Forgefit (Fitness / Gym Landing)

## Purpose

Forgefit is a single-page fitness/gym landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib free
"Ironforge" website template design
(source: https://colorlib.com/wp/template/ironforge/), built under a DIFFERENT
name (Forgefit — forge/iron + fitness) per the monorepo naming mandate, with
the monorepo stack: Next.js App Router (static export `output: 'export'`) +
React 19 + Tailwind CSS 4 + TypeScript (strict), 100% test coverage. The
React/Vite twin that this app ports section-for-section lives at
`/root/free-react-templates/apps/forgefit`.

## Design reference (replication findings)

- **Original:** ColorLib "Ironforge" — fitness center / gym website template
  (source: https://colorlib.com/wp/template/ironforge/).
- **Screenshot:** the TEMPLATES.md preview
  (`ironforge-template-1771943626586.jpg`) — dark gym-interior photo hero with
  burnt-orange accents.
- **Live preview:** `https://preview.colorlib.com/theme/ironforge/` (the React
  twin was built from the preview host's tokens; per its spec all 17 hex
  tokens below came from the real render of the demo stylesheet).
- **Visual design:** dark photo hero with a heavy gradient overlay, burnt-orange
  primary CTAs, pill buttons, light gray/white section rhythm, dark footer,
  class-based dark mode (`.dark` on `<html>`), display + body font pairing.
- **Section order (1:1, from the React twin):**
  1. Navbar — fixed, transparent until scrolled (`data-variant`
     transparent → solid), "Forgefit" brand (Dumbbell tile + wordmark), links
     About `#home` / Programs `#programs` / Schedule `#schedule` / Trainers
     `#trainers` / Pricing `#pricing` / Blog `#` / Contact `#contact`,
     dark-mode toggle, "Join Now" pill → `#pricing`, hamburger →
     `#mobile-menu` (closes on link / CTA).
  2. Hero (`#home`) — dark gym photo + gradient overlay, pulsing "Now Open
     24/7" badge, H1 "Push Beyond Your **Limits**" (orange second word),
     blurb, three CTAs "Start Free Trial" `#pricing` / "View Programs"
     `#programs` / "Watch Demo" `#trainers` (Play icon), stats row 5,000+
     Members / 50+ Classes/Week / 15+ Expert Trainers / 24/7 Access.
  3. Counters band — animated count-up 0→N (ease-out cubic, 1600 ms) for
     Active Members 5,000+ / Weekly Classes 50+ / Expert Trainers 15+ /
     Years Open 12.
  4. Programs (`#programs`) — "Training Programs for Every Goal": 6 cards
     (Strength Training, HIIT, Yoga & Flexibility, Boxing & MMA, CrossFit,
     Personal Training) with icon tile + blurb.
  5. Schedule (`#schedule`) — "This Week's Classes": Monday–Friday day cards,
     5 classes/day with time, class name, coach, level pill (Beginner green /
     Intermediate amber / Advanced red).
  6. Trainers (`#trainers`) — "Expert Trainers": 4 cards (Marcus Johnson 12
     yrs, Sarah Chen 8 yrs, Diego Reyes 10 yrs, Emily Park 7 yrs) with photo,
     Twitter/Instagram icon links, specialty + bio.
  7. Pricing (`#pricing`) — "Choose Your Plan": Monthly⇄Yearly `role="switch"`
     - "Save 20%", 3 tiers Basic $29 / Pro $59 "Most Popular" (dark card) /
       Elite $99; yearly billing notes $276 / $564 / $948 per year.
  8. Testimonials — "Real Results, Real People": carousel of 6 quotes with
     prev/next round buttons + slide dots (active dot is a wide pill).
  9. FAQ (`#faq`) — "Frequently Asked Questions": 5 accordion items, first
     open initially, single-open `h3 > button` with `aria-expanded` +
     `aria-controls`, ChevronDown rotates when open.
  10. CTA — dark `bg-gray-950` band "Your Transformation Starts Today" +
      "Claim Free Week" `#pricing` / "Talk to a Trainer" `#contact`.
  11. Footer (`#contact`) — brand + blurb + Twitter/Instagram/YouTube socials,
      PROGRAMS / COMPANY / SUPPORT columns, "Stay Updated" newsletter
      (email input + Subscribe → confirmation message), copyright + Privacy
      Policy / Terms of Service / Style Guide, Component Dock credit.
- **Design tokens (from the demo stylesheet, ported into `@theme`):**
  - **Brand orange (primary scale IS orange-600):** `--color-primary-50
#fff7ed` … `--color-primary-600 #ea580c` … `--color-primary-900
#7c2d12` (steps 100 `#ffedd5`, 200 `#fed7aa`, 300 `#fdba74`, 400
    `#fb923c`, 500 `#f97316`, 700 `#c2410c`, 800 `#9a3412`).
  - **Neutrals:** Tailwind's built-in gray scale (dark hero/footer
    `gray-950`, light sections `white` / `gray-50` / `gray-900`).
  - **Fonts** (Google Fonts `<link>` in the root layout): display
    **"Space Grotesk"** (300–700) → `--font-display`, body **"DM Sans"**
    (400–700) → `--font-sans`.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/forgefit-<n>/<w>/<h>`); icons → lucide-react +
  inline SVG brand icons; Space Grotesk + DM Sans via Google Fonts; pill
  buttons; testimonial carousel + count-up animation with no extra
  dependencies.
- **Provenance delta vs the React twin:** the React twin's pricing feature
  list contains a feature line naming the source template's app (case-shifted);
  this port renders that line as "Forgefit app access" so no file under
  `apps/forgefit/` carries the source template's name in any casing (rule 6).

Forgefit lives in `apps/forgefit` and uses the shared `packages/ui` `cn`
helper.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Forgefit", anchor links to the page's sections, a "Join Now" CTA, a
dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Forgefit page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Forgefit" and links to
  Programs, Schedule, Trainers, and Pricing
- **AND** the navbar SHALL show a "Join Now" button and a dark-mode toggle
  button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL persist the choice under `forgefit-dark`
  (`'1'` / `'0'`) and restore it on mount

#### Scenario: Scroll-aware background

- **GIVEN** the page is rendered at scroll position 0
- **WHEN** the header is inspected
- **THEN** its `data-variant` SHALL be `transparent`
- **AND** after a scroll event past 10 px it SHALL become `solid`

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the hamburger button is pressed
- **THEN** `#mobile-menu` SHALL become visible and the toggle SHALL report
  `aria-expanded="true"`
- **AND** selecting a menu link or the Join Now CTA SHALL close the menu

### Requirement: Hero section

The system SHALL render a full-width dark hero with a badge, a headline, a
blurb, three CTAs, and a stats row.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a badge "Now Open 24/7" and a level-1 heading
  "Push Beyond Your Limits"
- **AND** it SHALL show "Start Free Trial", "View Programs", and
  "Watch Demo" buttons
- **AND** it SHALL show gym stats including 5,000+ Members and 24/7 Access

### Requirement: Counters band

The system SHALL render an animated stats band with four counters.

#### Scenario: Counters content

- **GIVEN** the page is rendered
- **WHEN** the counters band is displayed
- **THEN** it SHALL show counters for Active Members, Weekly Classes,
  Expert Trainers, and Years Open
- **AND** the counters SHALL animate from zero to their target values

### Requirement: Programs section

The system SHALL render a programs section with at least six program cards.

#### Scenario: Programs content

- **GIVEN** the page is rendered
- **WHEN** the programs section is displayed
- **THEN** it SHALL contain a heading "Training Programs for Every Goal"
- **AND** it SHALL show cards for Strength Training, HIIT, Yoga &
  Flexibility, Boxing & MMA, CrossFit, and Personal Training

### Requirement: Schedule section

The system SHALL render a weekly class schedule section.

#### Scenario: Schedule content

- **GIVEN** the page is rendered
- **WHEN** the schedule section is displayed
- **THEN** it SHALL contain a heading "This Week's Classes"
- **AND** it SHALL show class days including Monday and Friday
- **AND** each day SHALL list classes with time, class name, coach, and
  level

### Requirement: Trainers section

The system SHALL render a trainers section with at least four trainer cards.

#### Scenario: Trainers content

- **GIVEN** the page is rendered
- **WHEN** the trainers section is displayed
- **THEN** it SHALL contain a heading "Expert Trainers"
- **AND** it SHALL show cards for Marcus Johnson, Sarah Chen, Diego Reyes,
  and Emily Park
- **AND** each card SHALL show the trainer's specialty and years of
  experience

### Requirement: Pricing section

The system SHALL render a pricing section with a billing toggle and at
least three tiers.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Choose Your Plan"
- **AND** it SHALL show Basic, Pro, and Elite tiers
- **AND** it SHALL show a monthly/yearly billing toggle with a "Save 20%"
  hint

### Requirement: Testimonials section

The system SHALL render a testimonial carousel with at least one quote.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "Real Results, Real People"
- **AND** it SHALL show at least one testimonial quote
- **AND** the user SHALL be able to move between slides with previous/next
  controls or slide dots

### Requirement: FAQ section

The system SHALL render an FAQ section with at least three accordion
questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show at least three question buttons

### Requirement: Call to action

The system SHALL render a closing CTA with a headline and buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain a heading "Your Transformation Starts Today"
- **AND** it SHALL show "Claim Free Week" and "Talk to a Trainer" buttons

### Requirement: Footer

The system SHALL render a footer with link columns, a newsletter signup,
and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns PROGRAMS, COMPANY, and SUPPORT
- **AND** it SHALL show a newsletter signup with a Subscribe button
- **AND** it SHALL show a copyright line and legal links

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark, banner/contentinfo landmarks, and a document title delivered by
the static-export `metadata` export.

#### Scenario: Full page render

- **GIVEN** the Forgefit app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the exported document title SHALL be "Forgefit — Fitness Template"

#### Scenario: Static export validity

- **GIVEN** `next build` runs with `output: 'export'`
- **WHEN** the build finishes
- **THEN** it SHALL emit `apps/forgefit/out/index.html` containing the title
- **AND** the page SHALL use no server-only APIs and no dynamic routes

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (AGENTS.md rule 5). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/forgefit/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included, any casing. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/forgefit/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing
  at it (case-insensitive)
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] `bash scripts/verify-app.sh forgefit` passes: typecheck + lint + vitest
      with 100% coverage + static-export build
- [x] Section order matches the React twin 1:1 (navbar, hero, counters,
      programs, schedule, trainers, pricing, testimonials, faq, cta, footer)
- [x] Design tokens in `@theme`: brand orange `#ea580c` (+ scale #f97316,
      #fb923c, #fdba74, #ffedd5, #c2410c), gray neutrals, near-black dark
      surfaces
- [x] Fonts: Space Grotesk + DM Sans via Google Fonts `<link>` in the root
      layout
- [x] Buttons: pill (fully rounded), orange primary with white text
- [x] Hero on dark gym photo with gradient overlay; footer dark
- [x] Testimonial carousel + count-up animation without extra dependencies
- [x] Placeholder images seeded (`picsum.photos/seed/forgefit-<n>/<w>/<h>`);
      no copied assets
- [x] Navbar `localStorage` read is `typeof window` guarded (static-export
      prerender safety)
- [x] `TEMPLATES.md` updated by the implementer (all three `Ironforge` lines
      `[~]` → `[x]`) — NOT by the prep stream
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
