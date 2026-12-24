# Template: Wedlock (Wedding & Event Planner)

## Purpose

Wedlock is a single-page wedding / event-planner template in the
`free-nextjs-templates` monorepo. It is the Next.js recreation of the
free-react-templates app of the same name (itself an original recreation of
the ColorLib "Wordpress Wedding Themes" roundup item), built with the
monorepo stack: Next.js App Router + static export + React 19 + Tailwind
CSS 4 + TypeScript.

- **Source design:** ColorLib "Wordpress Wedding Themes" —
  https://colorlib.com/wp/template/wordpress-wedding-themes/
- **Primary reference implementation:** `/root/free-react-templates/apps/wedlock`
  (React/Vite twin — ported section-for-section)

The source appears TWICE in `TEMPLATES.md` (Beauty line 239, Wedding line
3194). One implementation covers both rows; every row is flipped `[x]` at
bookkeeping time.

## Design reference (replication findings)

- **Original:** ColorLib "Wordpress Wedding Themes" — a _category/roundup_
  item, not a demo-hosting template. The source link does NOT resolve to a
  demo (301 → the roundup article "10+ Best Wedding WordPress Themes…"); the
  roundup's featured theme ("Veil – Wedding Event & Photographer WordPress
  Theme") is the design in the TEMPLATES.md screenshot, and
  `https://preview.colorlib.com/theme/wordpress-wedding-themes/` returns 404.
  Per the replication fallback rule the React twin was built from the
  screenshot + the featured theme's live demo, and THAT twin is now the
  primary reference for this port.
- **Primary reference (React twin):** `/root/free-react-templates/apps/wedlock`
  — section order, copy, tokens, picsum seeds and tests all taken from it.
- **Screenshot:** `wedding-wordpress-themes.jpg` in `TEMPLATES.md` (full-screen
  confetti-couple photo hero with a transparent overlay nav, white
  high-contrast serif headline).
- **Structure:** transparent-over-photo header (fixed + solid after scroll)
  with a circular monogram logo and anchor menu → full-bleed photo hero →
  services ("We arrange the perfect weddings") → photo gallery ("Your
  memories") → dark preparation strip ("Get ready with us") → testimonials
  ("Feedback from our happy couples") → wedding stories → dark newsletter
  band ("Subscribe for the updates!") → footer with office address, link
  columns and a newsletter widget.

### Tokens (from the twin's `src/index.css`)

| token           | value                         | used for                                                               |
| --------------- | ----------------------------- | ---------------------------------------------------------------------- |
| accent-500      | `#e74923`                     | CTAs, links, icons, hovers (hover-700 `#c9320e`)                       |
| accent-100…900  | orange-red scale              | shared `ui` Button/ButtonLink `primary` variants                       |
| magenta-500     | `#d60058`                     | secondary accent — teaser italic, story category (hover-700 `#bd004d`) |
| ink-900/700/500 | `#0e0d0e`/`#3c3b3b`/`#3f3d47` | headings and body text                                                 |
| night-900/800   | `#040817`/`#000912`           | dark section bands (preparation strip, footer, newsletter)             |
| cream-100/200   | `#f3ebe3`/`#e3d7cc`           | warm light section backgrounds (services)                              |
| mauve-100/200   | `#ece6ea`/`#ded4d9`           | testimonial band                                                       |

Fonts: body **DM Sans** (400/500/600/700) + headings **Playfair Display**
(400/600/700), loaded via the twin's exact Google Fonts `<link>` with
`display=swap`. Buttons are sharp (`rounded`, 4px-class radii) with solid
accent fill; the hero PLAY control is a round glass pill.

### Section order (1:1, from the React twin `App.tsx`)

1. `header` — fixed transparent-over-photo (solid `bg-white/95
backdrop-blur-lg` after scrolling past 24px): compact top contact row
   (phone `+1 840 841 25 69`, `hello@wedlock.example`), circular monogram
   "W" + "Wedlock" wordmark → `#home`, 4 anchors (Our story → `#story`,
   Photos → `#photos`, When & Where → `#when-where`, Events → `#events`),
   "Pages" dropdown (About Us / Our Story / RSVP Page / Location /
   Services / Our Team / FAQ / Pricing / Contacts, all → `#home`,
   `aria-expanded`), hamburger → dropdown mobile menu (anchors + all page
   links, closes on link click or Escape).
2. `#home` — full-bleed photo hero (seed `wedlock-1`, `bg-black/50`
   wash): tracked "Creative director" eyebrow, serif h1 "We believe that
   love is a celebration to be cherished, and we are honored to create
   your dream wedding.", buttons **About Us** (accent `#e74923`, hover
   `#c9320e` → `#story`), **View More** (white outline → `#photos`), round
   glass **PLAY** button (`aria-label` "Play the wedding film").
3. `#story` — cream services band: magenta italic h3 "We make any idea and
   wish come true", serif h1 "We arrange the perfect weddings" + blurb, 4
   cards (Wedding Planning / Event Styling / Photography / Music & Dance)
   with accent circular lucide icons, hover lift + accent border.
4. `#photos` — white gallery band: h1 "Your memories" + blurb, 6 seeded
   photos (`wedlock-2…7`, `aspect-[4/3]`, hover scale + accent wash).
5. `#when-where` — `bg-night-900` preparation band: h1 "Get ready with
   us" + blurb, 6 items (The Dress / The Venue / The Cake / Photography /
   Music / Honeymoon) with accent icon circles and blurbs.
6. Testimonials — `bg-mauve-100` band: h1 "Feedback from our happy
   couples", 3 white quote cards (Quote icon, Emma & James / Sofia &
   Daniel / Mia & Oliver).
7. `#events` — white stories band: h1 "Wedding stories" + blurb, 3 story
   cards (seeds `wedlock-8…10`, magenta category, serif title, excerpt,
   accent "Read more" → `#events`).
8. Newsletter — `bg-night-800` band: h2 "Subscribe for the updates!" +
   blurb, email form → `role="status"` thank-you; invalid email →
   `role="alert"` per-field error, no submit.
9. `footer` — `bg-night-900`: monogram + "Wedlock" wordmark → `#home`,
   blurb, office block (Germany — 785 15h Street, Office 478 Berlin, De
   81566 · `hello@wedlock.example` · `+1 840 841 25 69`), Links column
   (Home / Services / About Us / Portfolio / Contacts), Newsletter widget
   (email input), copyright strip "© {year} Wedlock. All rights
   reserved." + "More templates at Component Dock" →
   `https://www.componentdock.com/`.

## Requirements

### Requirement: Header — top row and navigation

The system SHALL render a transparent-over-photo (then fixed-on-scroll)
header with the brand logo and the anchor menu, plus a compact
contact/social top row.

#### Scenario: Header renders over the hero

- **GIVEN** the Wedlock app is rendered
- **WHEN** the top of the page is displayed
- **THEN** a transparent fixed header SHALL overlay the hero photo with the
  circular monogram mark ("W") + "Wedlock" wordmark linking to `#home`
- **AND** the top row SHALL show the phone `+1 840 841 25 69` and
  `hello@wedlock.example`
- **AND** the menu SHALL show Our story / Photos / When & Where / Events
  plus a "Pages" dropdown (About Us, Our Story, RSVP Page, Location,
  Services, Our Team, FAQ, Pricing, Contacts)
- **AND** the header SHALL become solid (`bg-white/95 backdrop-blur-lg`)
  after scrolling past the hero

#### Scenario: Mobile menu

- **GIVEN** the Wedlock app is rendered at a mobile viewport
- **WHEN** the hamburger toggle is activated
- **THEN** a dropdown menu SHALL show the anchors and all page links
- **AND** the toggle SHALL expose `aria-expanded`, the menu SHALL close on
  link click and on Escape, and the Pages dropdown SHALL be
  keyboard-operable (`aria-expanded`, Escape closes it)

### Requirement: Hero section

The system SHALL render a full-width photo hero with a serif headline,
eyebrow, and CTA buttons over a dark overlay.

#### Scenario: Hero renders

- **GIVEN** the Wedlock app is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a full-bleed wedding photo (confetti couple
  placeholder, seed `wedlock-1`) with a `bg-black/50` overlay
- **AND** the tracked eyebrow SHALL read "Creative director"
- **AND** the large white serif headline SHALL read "We believe that love
  is a celebration to be cherished, and we are honored to create your
  dream wedding."
- **AND** the buttons **About Us** (→ `#story`), **View More** (→
  `#photos`) and a round **PLAY** control (`aria-label` "Play the wedding
  film") SHALL render over the photo
- **AND** the About Us button SHALL use the `#e74923` accent (hover
  `#c9320e`)

### Requirement: Services section

The system SHALL render a services teaser and a "We arrange the perfect
weddings" services block.

#### Scenario: Services render

- **GIVEN** the Wedlock app is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the magenta italic h3 teaser "We make any idea
  and wish come true"
- **AND** an h1 "We arrange the perfect weddings" with a supporting
  paragraph
- **AND** 4 service cards (Wedding Planning / Event Styling / Photography
  / Music & Dance) with icon + title + blurb and accent hover treatment

### Requirement: Gallery and preparation strip

The system SHALL render a "Your memories" photo gallery and a "Get ready
with us" preparation band.

#### Scenario: Gallery renders

- **GIVEN** the Wedlock app is rendered
- **WHEN** the gallery band is displayed
- **THEN** it SHALL show the h1 "Your memories" with 6 seeded wedding
  photo placeholders (`wedlock-2` … `wedlock-7`) each with descriptive
  alt text
- **AND** each photo SHALL have a hover treatment (scale + accent wash)

#### Scenario: Preparation strip renders

- **GIVEN** the Wedlock app is rendered
- **WHEN** the preparation band is displayed
- **THEN** it SHALL show the h1 "Get ready with us" on the `#040817`
  background
- **AND** exactly six items (The Dress, The Venue, The Cake, Photography,
  Music, Honeymoon) SHALL render with title + blurb

### Requirement: Testimonials

The system SHALL render a "Feedback from our happy couples" testimonial
section.

#### Scenario: Testimonials render

- **GIVEN** the Wedlock app is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the h1 "Feedback from our happy couples"
- **AND** three quote cards (Emma & James / Sofia & Daniel / Mia & Oliver)
  SHALL render with quote styling on the light-mauve band

### Requirement: Wedding stories

The system SHALL render a "Wedding stories" blog row.

#### Scenario: Stories render

- **GIVEN** the Wedlock app is rendered
- **WHEN** the stories section is displayed
- **THEN** it SHALL show the h1 "Wedding stories"
- **AND** three story cards (photo seeds `wedlock-8…10`, category, serif
  title, excerpt, "Read more" link) SHALL render

### Requirement: Newsletter band

The system SHALL render a dark "Subscribe for the updates!" newsletter
band with an email form.

#### Scenario: Newsletter renders

- **GIVEN** the Wedlock app is rendered
- **WHEN** the newsletter band is displayed
- **THEN** it SHALL show the h2 "Subscribe for the updates!" on the
  `#000912` background
- **AND** an email input with a Subscribe button SHALL render
- **AND** submitting a valid email SHALL show a success message
  (`role="status"`); an invalid email SHALL show a `role="alert"` error
  and SHALL NOT submit

### Requirement: Footer

The system SHALL render a footer with office contact info, link columns,
and a newsletter widget.

#### Scenario: Footer renders

- **GIVEN** the Wedlock app is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the office block ("Germany — 785 15h Street,
  Office 478 Berlin, De 81566", `hello@wedlock.example`, `+1 840 841 25
69`)
- **AND** a Links column SHALL show Home / Services / About Us /
  Portfolio / Contacts
- **AND** a newsletter input SHALL render
- **AND** a bottom strip SHALL render "© {year} Wedlock. All rights
  reserved."

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Wedlock app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose header (with the anchor links Our
  story / Photos / When & Where / Events), hero, services, gallery,
  preparation strip, testimonials, wedding stories, and newsletter inside
  the main landmark, with the footer outside it, in the original's order
- **AND** the document title SHALL be "Wedlock — Wedding & Event Planner"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/wedlock/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit/PR
text; where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/wedlock/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas

1. `index.html` / `main.tsx` / `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx` (App Router, static export).
2. The twin's `<title>` + `<meta name="description">` → the `metadata`
   export ("Wedlock — Wedding & Event Planner"; description copy kept
   verbatim from the twin's `index.html`).
3. DM Sans + Playfair Display via `<link>` tags in the layout `<head>`
   (the twin's exact Google Fonts URL, `display=swap`).
4. All navigation is same-page anchors → plain `<a href="#...">` (no
   `next/navigation` / `next/link` needed).
5. `App.tsx` held no shared state (its only effect set the document
   title), so `page.tsx` stays a plain server component; `'use client'` on
   exactly 2 files (Navbar — scroll/menu/dropdown state, Newsletter — form
   state), 7 plain server modules (Hero, Services, Gallery, GetReady,
   Testimonials, Stories, Footer).
6. The twin's `document.title` effect in `App` is dropped — the title
   lives in `metadata` (static export has no runtime effect).
7. The twin has no dark-mode toggle (only `dark:` classes that never
   activate) → none added; `@custom-variant dark` kept so the classes
   compile identically; no `localStorage`, `src/test/setup.ts` = jest-dom
   only.
8. `index.css` → `globals.css` with the Tailwind v4 `@source` lines (app
   root + `packages/ui/src`).
9. `@free-react-templates/ui` → `@free-nextjs-templates/ui` (`cn` in
   Navbar, `ButtonLink` + `Button` in Hero, `Button` in Newsletter).
10. `App.test.tsx` → `page.test.tsx` (composition + attribution) +
    `layout.test.tsx` (title asserted via `metadata`); component tests
    ported 1:1.

## Verification checklist

- [x] React twin ported section-for-section (sections, copy, tokens, seeds)
- [x] Tests written before implementation (one `describe` per component)
- [x] 100% lines/functions/branches/statements for `apps/wedlock`
- [x] `bash scripts/verify-app.sh wedlock` green
- [x] Footer links Component Dock, no source-site strings in the app
- [x] `npx openspec validate --specs` passes
