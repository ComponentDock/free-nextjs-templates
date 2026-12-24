# Template: Shanti (Yoga & Wellness)

## Purpose

Shanti is a single-page yoga & wellness template in the free-nextjs-templates
monorepo. It is a Next.js recreation of the ColorLib free "Yogalax" design
(see TEMPLATES.md — lines 240 Beauty, 1821 Fashion, 1976 Health Fitness; the
first unchecked item, all three rows map to `shanti`), built under the
monorepo stack: Next.js App Router + static export (`output: 'export'`) +
React 19 + Tailwind CSS 4 + TypeScript.

The original is a soft, airy wellness landing page: a transparent navbar over
a full-viewport hero (mauve gradient wash left, photo) with a rotating
typewriter headline and a pill CTA, an image-backed intro section with a
5-item benefit checklist, a light services row of four 100px circular mauve
icons, a 6-card program grid whose photos tint mauve and reveal white text on
hover, a 3-column membership pricing row, a testimonial carousel with circular
quote badges, a dark parallax counter band, a 3-post blog row with overlapping
white date cards, an Instagram-style gallery strip with hover circles, and a
**signature mauve footer** (the footer background is the brand color).
Shanti recreates that structure section-for-section with matching layout,
colors, typography, and content types (no ColorLib assets copied).

The React twin (`/root/free-react-templates/apps/shanti`) is the primary
reference: every section below is ported from it 1:1, converting its Vite /
react-router-era conventions to Next.js App Router conventions (documented in
the "Next.js port deltas" section at the end).

## Design reference (replication findings)

- **Original:** ColorLib "Yogalax" — free Bootstrap 4 yoga / wellness website
  template (source: https://colorlib.com/wp/template/yogalax/). New name:
  **shanti** (Sanskrit for "peace", a common yoga/wellness term; single word,
  no collision with `ls apps/` or existing spec folders).
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/yogalax/`
  (HTTP 200, ~37KB; page title "Yogalax - Free Bootstrap 4 Template by
  Colorlib"). The CSS declares **"Work Sans"** as the font — in this
  recreation it is loaded from Google Fonts `<link>` tags in the App Router
  root layout (the same approach as the React twin's `index.html`; `next/font`
  was avoided because its bundler-only loader does not run under vitest).
- **Section order (1:1):**
  1. Navbar — transparent over the hero, brand "Shanti" with a lotus-style
     icon, links Home (active, mauve + underline) / Classes / Schedule /
     About / Blog / Contact; on scroll → fixed white bar with soft shadow;
     mobile → dark `#090808` panel with white links, accessible toggler
     (`aria-expanded`), closes on link click / Escape.
  2. Hero — full-viewport cover photo + 45deg `#d291bc → transparent`
     gradient wash (68% width, opacity .3); typewriter h1 (weight 200)
     rotating the phrases "Inspiration For Joyful Living.", "Effective
     Therapy Against Stress.", "Flexibility is A Second Power."; h2 "Do Yoga
     today for a better tomorrow"; pill mauve "15 Day Free Trial" → `#classes`.
  3. Intro — full-width cover photo band, right-aligned h2 "Why You Should Go
     To Yoga" + paragraph + 5 checkmark benefits (lucide CheckCircle2, mauve).
  4. Services — `#f8f9fa` band, no header, 4 cards (Healthy Lifestyle /
     Body & Mind Balance / Meditation Practice / Edeology) with 100px
     `#f7ebf3` circles and 44px mauve lucide icons.
  5. Programs — "Yoga Classes" subheading + h2 "Choose Your Level & Focus",
     6 photo cards (Group Lessons / Yoga For Beginners / Yoga For Pregnant /
     Yoga For Couples / Bikram Yoga / Yoga Barre), 400px, mauve hover
     overlay (opacity .5) + white text reveal.
  6. Pricing — `#f8f9fa` band, "Pricing Tables" subheading + h2 "Membership
     Cards", 3 white shadowed cards (Year Card $449 / Monthly Card $200 /
     Weekly Card $85) with mauve `$`, excerpts, "Enjoy All The Features",
     4-item lists, full-width pill "Get Started".
  7. Testimonials — "Testimony" subheading + h2 "Successful Stories", 5-slide
     carousel (Sarah Mitchell / David Chen / Amelia Rodriguez / James
     Thompson / Emily Watson), 40px mauve quote badge offset left, 110px
     round avatar, prev/next + dots with aria labels, wrap-around.
  8. Counter — `#090808` band with cover photo + mauve gradient overlay,
     count-up stats (5000 Happy Customers / 4560 Yoga Workshops / 570 Years
     of Experience / 900 Lesson Conducted) triggered by IntersectionObserver.
  9. Blog — `#f8f9fa` band, "Blog" subheading + h2 "Recent Posts", 3 cards:
     270px photo + overlapping white card (day 58px mauve 31/27/26, December
     2018, title "Young Women Doing Yoga", blurb).
  10. Gallery — "Gallery" subheading + h2 "See the latest photos", 4 photo
      tiles (270px) with hover 60px mauve circle + white inline-SVG Instagram
      icon.
  11. Footer — **signature mauve `#d291bc`** background: Flower2 icon +
      "Shanti" wordmark, address "203 Fake St. Mountain View, San Francisco,
      California, USA", 3 social circles (Twitter / Facebook / Instagram,
      inline SVGs), bottom bar "© {year} Shanti. All rights reserved." +
      "More templates at Component Dock" → `https://www.componentdock.com/`.
- **Design tokens extracted (Bootstrap 4.1 base + custom ftco styles):**
  brand mauve **#d291bc** (links, buttons, active nav, service icons,
  checkmarks, blog day, price sup, quote badge, carousel dot, gallery hover
  icon, gradient overlays, footer background); light mauve circle **#f7ebf3**;
  dark **#090808** (counter band); body grey **#b3b3b3**; pricing list
  **#4d4d4d**; light **#f8f9fa** (alternating sections); headings **#000**;
  "Work Sans" (hero h1 weight 200, headings weight 300, body 400);
  pill buttons (`border-radius: 30px`, 1px mauve border, hover → transparent
  bg + mauve text); `body { border-top: 2px solid #dee2e6 }`.
- **Recreation decisions:** identical to the React twin — see its component
  source for the exact class-level markup; this port changes only the
  framework wiring documented in the deltas section.

Shanti lives in `apps/shanti` and uses shared components from `packages/ui`
(Button, ButtonLink, cn).

## Design tokens

<!-- token-extra:2026-10-23 -->

| Token              | Value     | Evidence in the reference                                                                                                                      |
| ------------------ | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Surface (measured) | `#78d5ef` | paints it ×9 — `background-color` on `.btn-primary`; style.css (69,864 B, sha256 da8f87f5e153) · <https://preview.colorlib.com/theme/yogalax/> |

Measured from the live theme stylesheet (not sampled from the screenshot): the
leading chromatic colour that paints a surface, kept as a surface token so the
palette record is complete. It is not a brand claim — the prep's own brand row
above still governs the brand axis.

## Requirements

### Requirement: Transparent navigation bar

The system SHALL render a transparent navbar over the hero with the site
brand, primary links, and a scroll state that turns it into a fixed white bar.

#### Scenario: Navbar content

- **GIVEN** the Shanti page is rendered
- **WHEN** the navbar is displayed at the top of the page
- **THEN** it SHALL be transparent over the hero
- **AND** it SHALL show the brand "Shanti" with a lotus-style icon on the left
- **AND** it SHALL show the links Home (active), Classes, Schedule, About,
  Blog, and Contact
- **AND** the active link SHALL be in the brand mauve (#d291bc) color

#### Scenario: Scrolled navbar

- **GIVEN** the navbar is displayed
- **WHEN** the user scrolls down the page
- **THEN** the navbar SHALL become a fixed bar with a white background and a
  soft shadow
- **AND** its links SHALL remain readable with the active link in mauve

#### Scenario: Mobile navigation

- **GIVEN** the navbar is displayed on a narrow viewport
- **WHEN** the user activates the toggler
- **THEN** the navigation links SHALL be revealed/collapsed with the
  appropriate aria-expanded state
- **AND** the collapsed bar SHALL use a dark background with white links
- **AND** the menu SHALL close when a link is clicked or the Escape key is
  pressed

### Requirement: Full-viewport typewriter hero

The system SHALL render a full-height hero with a photographic background,
mauve gradient overlay, rotating typewriter headline, subheading, and a pill
CTA button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL be full-viewport height with a cover background image and
  a 45-degree mauve (#d291bc) gradient overlay on the left side
- **AND** it SHALL show a large thin headline (weight ~200) that types out
  and rotates between the phrases "Inspiration For Joyful Living.",
  "Effective Therapy Against Stress.", and "Flexibility is A Second Power."
- **AND** it SHALL show the subheading "Do Yoga today for a better tomorrow"
- **AND** it SHALL show a pill-shaped "15 Day Free Trial" button in the brand
  mauve color

### Requirement: Intro section with checklist

The system SHALL render an image-backed intro section with a right-aligned
heading, paragraph, and a five-item benefit checklist.

#### Scenario: Intro content

- **GIVEN** the intro section is displayed
- **WHEN** the section renders
- **THEN** it SHALL use a full-width cover background image
- **AND** it SHALL show the heading "Why You Should Go To Yoga"
- **AND** it SHALL show five checklist items with mauve check icons: "Yoga
  boosts brain power", "Yoga helps you to breathe better", "Yoga improves
  your strength", "Yoga helps you to focus", and "Yoga helps give meaning to
  your day"

### Requirement: Services row

The system SHALL render a light-background services row of four cards with
circular mauve icons.

#### Scenario: Service cards

- **GIVEN** the services section is displayed
- **WHEN** the four cards render
- **THEN** each card SHALL show a 100px circular icon background (#f7ebf3)
  with a mauve (#d291bc) icon, a heading, and a short description
- **AND** the headings SHALL be Healthy Lifestyle, Body & Mind Balance,
  Meditation Practice, and Edeology

### Requirement: Program grid with hover reveal

The system SHALL render a "Choose Your Level & Focus" grid of six photo cards
that reveal a mauve tint and white text on hover.

#### Scenario: Section header

- **GIVEN** the programs section is displayed
- **WHEN** its heading area renders
- **THEN** it SHALL show the small uppercase subheading "Yoga Classes" and the
  heading "Choose Your Level & Focus"

#### Scenario: Program cards

- **GIVEN** the programs grid is displayed
- **WHEN** the six cards render
- **THEN** each card SHALL be a tall photo (400px) with a title: Group
  Lessons, Yoga For Beginners, Yoga For Pregnant, Yoga For Couples, Bikram
  Yoga, and Yoga Barre

#### Scenario: Hover reveal

- **GIVEN** a program card is displayed
- **WHEN** the user hovers or focuses it
- **THEN** a semi-transparent mauve overlay SHALL cover the photo
- **AND** the white centered title and description SHALL fade in

### Requirement: Membership pricing cards

The system SHALL render a "Membership Cards" section with three white pricing
cards.

#### Scenario: Pricing cards content

- **GIVEN** the pricing section is displayed
- **WHEN** the three cards render
- **THEN** each card SHALL show an uppercase title (Year Card / Monthly Card /
  Weekly Card), a price with a mauve dollar sign (449 / 200 / 85), a "For 1
  Year" / "For 1 Month" / "For 1 Week" excerpt, the label "Enjoy All The
  Features", a four-item feature list, and a full-width pill "Get Started"
  button

#### Scenario: Feature lists

- **GIVEN** a pricing card is displayed
- **WHEN** its feature list renders
- **THEN** the Year Card SHALL list Onetime Access To All Club, Group
  Trainer, Book A Group Class, and Fitness Orientation
- **AND** the Monthly and Weekly cards SHALL list Group Classes, Discuss
  Fitness Goals, Group Trainer, and Fitness Orientation

### Requirement: Testimonial carousel

The system SHALL render a "Successful Stories" carousel of testimonial cards
with circular quote badges and avatars.

#### Scenario: Testimonial content

- **GIVEN** the testimonial section is displayed
- **WHEN** the carousel renders
- **THEN** it SHALL show the small uppercase subheading "Testimony" and the
  heading "Successful Stories"
- **AND** each slide SHALL show a quote with a 40px mauve circular quote
  badge, a circular avatar photo, a name, and a "Customer" label
- **AND** the carousel SHALL advance between slides via accessible controls
  (dots and prev/next arrows) with wrap-around

### Requirement: Dark counter band

The system SHALL render a dark parallax counter band with four animated
statistics.

#### Scenario: Counter content

- **GIVEN** the counter section is displayed
- **WHEN** the band renders
- **THEN** it SHALL have a near-black (#090808) background with a cover photo
  and a mauve gradient overlay
- **AND** it SHALL show four stats: 5000 Happy Customers, 4560 Yoga
  Workshops, 570 Years of Experience, and 900 Lesson Conducted
- **AND** the numbers SHALL count up when they enter the viewport (and render
  the final values when IntersectionObserver is unavailable)

### Requirement: Blog posts row

The system SHALL render a "Recent Posts" row of three blog cards with an
overlapping date card.

#### Scenario: Blog card content

- **GIVEN** the blog section is displayed
- **WHEN** the three cards render
- **THEN** each card SHALL show a 270px cover photo with a white text card
  overlapping it
- **AND** the date SHALL show a large mauve day number (58px), the year, and
  the month
- **AND** each card SHALL show the title "Young Women Doing Yoga" and a short
  description

### Requirement: Photo gallery strip

The system SHALL render a "See the latest photos" gallery of four photo tiles
with hover-revealed Instagram icons.

#### Scenario: Gallery tiles

- **GIVEN** the gallery section is displayed
- **WHEN** the four tiles render
- **THEN** each tile SHALL be a cover photo (270px tall)
- **AND** hovering or focusing a tile SHALL reveal a 60px mauve circle with a
  white Instagram icon

### Requirement: Mauve footer

The system SHALL render the signature mauve footer with logo, address, social
links, and the bottom credit bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL have the brand mauve (#d291bc) background with white text
- **AND** it SHALL show the brand name "Shanti" (30px, weight 300)
- **AND** it SHALL show the address line "203 Fake St. Mountain View, San
  Francisco, California, USA"
- **AND** it SHALL show three circular social icon links (Twitter, Facebook,
  Instagram)
- **AND** the bottom bar SHALL show "© {year} Shanti. All rights reserved."
  and the repo-standard Component Dock credit

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title delivered by the App Router `metadata` export.

#### Scenario: Full page render

- **GIVEN** the Shanti app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose navbar, hero, intro, services, programs,
  pricing, testimonial, counter, blog, gallery, and footer inside the main
  landmark in the original's order
- **AND** the root layout SHALL export `metadata` whose title is "Shanti —
  Yoga & Wellness" (static-export-safe: no `document.title` effect)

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
`apps/shanti/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/shanti/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

Differences from the React twin (`/root/free-react-templates/apps/shanti`),
all deliberate and framework-driven:

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx` (App Router); `App` held no shared state (only the
   `document.title` effect), so `page.tsx` is a plain server component.
2. The twin's `document.title = 'Shanti — Yoga & Wellness'` effect →
   `export const metadata: Metadata` in `layout.tsx` with the title and the
   description copied verbatim from the twin's `index.html`.
3. Work Sans 200/300/400/500/600 loads from Google Fonts `<link>` tags in the
   layout `<head>` (twin's exact Google Fonts URL, `display=swap`); `next/font`
   is not used because its loader does not run under vitest.
4. All navigation is same-page anchors, so no `next/navigation` / `next/link`
   is needed — plain `<a href="#…">` everywhere (same as the twin).
5. `'use client'` on exactly 4 files: Navbar (scroll/menu state), Hero
   (typewriter state), Testimonials (carousel state), Counter
   (IntersectionObserver state); Intro, Services, Programs, Pricing, Blog,
   Gallery, Footer and `page`/`layout` stay server components.
6. `src/index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines pointing at the app root and `packages/ui/src`; the `@theme` mauve /
   night / body / soft tokens, `@custom-variant dark` (the twin has no
   toggle, but `dark:` classes must compile identically) and the
   `body { border-top: 2px solid #dee2e6 }` base rule port unchanged.
7. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in Navbar +
   Testimonials, `ButtonLink` in Hero + Pricing).
8. Footer copyright: the twin's
   "© {year} Shanti — a free React template from the free-react-templates
   collection." → the repo convention "© {year} Shanti. All rights reserved."
   followed by the same "More templates at Component Dock" credit line.
9. No `localStorage`, no prerender guards; `src/test/setup.ts` = jest-dom
   only (identical to the twin).
10. `App.test.tsx` → `src/app/page.test.tsx` (composition + attribution) +
    `src/app/layout.test.tsx` (title asserted via the `metadata` export);
    component tests ported 1:1 (same assertions, same fake-timer and
    IntersectionObserver stubs).

## Verification checklist

- [x] `npx openspec validate --specs` passes (spec committed before any
      implementation code).
- [x] `bash scripts/verify-app.sh shanti` passes: typecheck → lint → vitest
      (100% coverage) → static-export build.
- [x] Section order matches the React twin 1:1 (navbar → hero → intro →
      services → programs → pricing → testimonial → counter → blog → gallery
      → footer).
- [x] Design tokens applied: brand mauve #d291bc (links, buttons, active nav,
      service icons, checkmarks, blog day, price sup, quote badge, carousel
      dot, gallery hover icon, overlays, footer bg), circle bg #f7ebf3, dark
      #090808 counter, light #f8f9fa section alternation, headings #000, body
      #b3b3b3, Work Sans (headings weight 300/200, body 400), pill buttons
      (radius 30px, 1px mauve border, hover = transparent + mauve text).
- [x] Navbar transparent over the hero → fixed white on scroll (active link
      mauve), dark panel with white links on mobile (`aria-expanded`
      toggler).
- [x] Hero full-viewport with cover photo, 45deg mauve gradient overlay,
      rotating typewriter headline (weight 200), subheading, pill "15 Day
      Free Trial" button; intro band with cover image + five mauve-check
      benefits; services row with four 100px #f7ebf3 circles.
- [x] Programs grid six 400px photo cards with mauve hover reveal; pricing
      three white shadowed cards with mauve $, feature lists and full-width
      pill "Get Started"; testimonial carousel with quote badge, avatar and
      accessible controls; counter band dark with four count-up stats; blog
      three cards with overlapping date cards; gallery four tiles with
      hover-revealed mauve Instagram circles.
- [x] Footer mauve #d291bc with brand, address, three social circles and the
      repo-standard bottom credit; all images picsum-seeded; no ColorLib
      reference in any app file or filename; title via `metadata`.
