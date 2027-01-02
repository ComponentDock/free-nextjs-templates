# Template: Barbell (Health & Fitness)

## Purpose

Barbell is a single-page gym/fitness website template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "Crossfit 2" website template (see TEMPLATES.md — the
slug repeats twice: **line 374** (Fitness/Bootstrap area, claimed `[~]`
this run) and **line 1915** (Health Fitness) — one recreation covers both
checklist rows), built under a different name with the monorepo stack:
Next.js (App Router, static export) + React 19 + Tailwind CSS 4 +
TypeScript. The design was first ported faithfully in the React pipeline
(`/root/free-react-templates/apps/barbell`); that app is the PRIMARY
reference for this port, section for section.

> NOTE (prep-stream 2026-08-10, inherited from the React prep): the
> preview URL with the TEMPLATES.md slug
> `https://preview.colorlib.com/theme/crossfit-2/` returns HTTP 404, but
> the product map (`preview.colorlib.com/assets/js/products.js`) lists
> the demo slug as `crossfit2` (no hyphen), and
> `https://preview.colorlib.com/theme/crossfit2/` returns HTTP 200 — that
> is the live demo analyzed below (25 KB HTML + `css/style.css`, 33 KB).
> The TEMPLATES.md screenshot (`crossfit2-free-template.jpg`, 1200×946)
> matches the live render 1:1 (layout, colors, section order).

The reference is an energetic dark-and-lime CrossFit gym template: a
transparent header (logo + uppercase Oswald nav Home / About us / Classes
/ Blog / Contact + phone pill + lime search button) over a full-width
3-slide hero carousel (photo backgrounds, 90px white "What is Crossfit?"
headline, lorem paragraph, lime uppercase "Read More" button, 84×84 dark
square carousel arrows); a split "Book Your First Class" booking strip
(left lime photo panel with 48px white headline, right light-grey
`#F3F4FF` form panel with Name / Phone / E-mail inputs and a lime
"Submit" button); a white "Join Our Gym Today" services section with 4
lime tiles (icon + label: Crossfit, Fitness, Climbing, Cardio +
Streching); a full-width photo quote section ("During the hard times,
it's important to focus on the things you can change..." — Annie
Thorisdottir, Crossfit athlete); a split "Lifestyle & Diet" section
(text left with Read More, photo right); a 3-column full-bleed photo
boxes row with giant bottom-centered labels (Crossfit, WOD, Kids &
Teens); a lime "Come & Train With Us" call-to-action band with a dark
"Join Now" button; a full-width Google Map (585px) with a dark
translucent address card (street + phone/email); and a `#081624` footer
with a small copyright line left and 5 social circles right (hover
reveals a lime disc). Typography is Oswald (headings, nav, buttons —
uppercase) + PT Sans (body). Barbell recreates that structure
section-for-section with matching layout, colors, typography, and content
types (no source assets — seeded picsum photos, Google Fonts,
lucide-react icons).

## Design reference (replication findings)

- **Original:** ColorLib "Crossfit 2" — free gym/CrossFit website template
  (meta description "Yoga Studio Template", page title "CrossFit |
  Template"; TEMPLATES.md rows: **line 374** (this run's claim) and
  **line 1915** — same source, one item). The recreation brands itself
  **Barbell** but keeps the same section structure, copy kinds and
  interaction patterns.
- **Live preview DOM analyzed (verified 2026-08-10):**
  `https://preview.colorlib.com/theme/crossfit2/` (HTTP 200, 25 KB).
  Bootstrap-based single page (no subpages in the demo besides nav
  links).
- **Visual design (TEMPLATES.md screenshot `crossfit2-free-template.jpg`,
  1200×946 + live render):** dark navy `#081624` + lime green `#82D026`
  palette on white/`#F3F4FF`; square (0-radius) buttons; hero =
  kettlebell lifter photo over snowy mountains with big white headline;
  booking strip half lime photo / half light-grey form; 4 lime service
  tiles; photo quote band; Lifestyle & Diet split; 3 photo boxes with
  huge labels; lime CTA band; map + dark address card; dark footer.
  Sporty, high-contrast, flat Bootstrap-era aesthetic.
- **Section order (1:1, verified from live DOM):**
  1. `header.header-section` — transparent over hero; logo left; right
     `.main-menu` (uppercase Oswald 15px 500 links `#081624`, active
     link = lime bg + white text): Home (active), About us, Classes,
     Blog, Contact; `.phone-num` pill (bg `#F3F4FF`, lime 34px circle
     phone icon + number "+546 990221 123"); `.search-btn` (lime bg
     `#82D026`, white search icon).
  2. `.hero-slider` — 3 identical-structure slides (photo, height 703px,
     padding-top 220px): h1 "What is Crossfit?" (90px white, weight 700)
     - lorem paragraph + `a.primary-btn` "Read More". Nav arrows: 84×84
       `#081624` squares, white glyphs, hover `#82D026`.
  3. `.booking-classes` — 2 columns: left lime photo panel (height
     280px) with h2 "Book Your First Class" (48px white) + p; right
     `#F3F4FF` form panel (height 265px, 48px-tall borderless Oswald
     16px inputs, `#858585` placeholders): "Your Name", "Your Phone",
     "E-mail Address", lime "Submit".
  4. `section.services-section` — centered section title h2 "Join Our
     Gym Today" (48px/50px weight 500 `#081624`, centered 52×7 lime
     underline bar above) + lorem p; 4 lime `#82D026` tiles — "Crossfit",
     "Fitness", "Climbing", "Cardio + Streching".
  5. `section.client-says` (photo bg, padding 200/195) — h2 (48px/60px
     white) quote "During the hard times, it's important to focus on the
     things you can change in that moment instead of what you should have
     or could have done differently." + h4 "Annie Thorisdottir," + span
     "Crossfit athlete".
  6. `section.lifestyle-section` — 2 columns: left text (margin-top
     88px): h2 "Lifestyle & Diet" + 2 lorem paragraphs + "Read More";
     right photo.
  7. `.boxes-section` — 3 equal photo columns, giant h1 (110px white,
     line-height 90%) bottom-center — "Crossfit", "WOD", "Kids & Teens".
  8. `section.callto-section` (lime `#82D026`) — h2 "Come & Train With
     Us" (48px/50px white) + p + dark `#081624` "Join Now" button
     (padding 18px 45px).
  9. `.map` (height 585px) — full-width Google Maps iframe (NYC embed,
     lazy) + `.map-address` overlay card (`#081624`, 364×385, opacity
     0.75, left-arrow notch): "Main Str, no 23, NY, New York PK 23589"
     and "+546 990221 123 contact@industryalinc.com".
  10. `footer.footer-section` (`#081624`) — copyright line left (Oswald
      14px 500 white, opacity 0.37) and 5 social icon links right
      (pinterest, facebook, twitter, dribbble, behance) with a 48px lime
      circle revealed on hover.
  11. `.search-model` — hidden overlay (fade in) with a close switch and
      a single "Search here....." input (toggled by the header search
      button).
- **Design tokens extracted from the live CSS (`css/style.css`, verified
  2026-08-10):**
  - Brand color: **lime green `#82D026`** — primary buttons, active nav
    link bg, search button bg, phone icon circle, section-title underline
    bar, service tile bg, booking panel bg, CTA band bg, owl-nav hover,
    social circle hover.
  - Dark navy: **`#081624`** — nav link text, section-title h2 text,
    hero arrows, "Join Now" bg, address card bg, footer bg.
  - Light background: **`#F3F4FF`** — phone pill bg, booking form bg.
  - Muted/placeholder grey: **`#858585`**.
  - Fonts: **Oswald** (nav, buttons, headings, inputs, footer copyright;
    weights 400/500/700, uppercase) + **PT Sans** (body; 400/700).
  - Buttons: 14px weight 500, padding 22px 55px, uppercase, letter-
    spacing 0.5px, **0 border-radius**; `.callto-btn` variant bg
    `#081624`, padding 18px 45px.
  - Hero: height 703px, h1 90px white weight 700; arrows 84×84.
  - Section titles: h2 48px/50px weight 500 `#081624`, centered 52×7
    lime bar above.
  - Boxes labels: 110px white, line-height 90%.
  - Booking inputs: 48px tall, borderless, Oswald 400 16px, `#858585`
    placeholders.
  - Address card: `#081624`, 364×385, opacity 0.75, padding-left 83px,
    30px left arrow notch.
  - Footer: `#081624`; copyright Oswald 14px 500 white opacity 0.37;
    social 48px lime circle on hover.
- **Recreation decisions (inherited from the React twin):** Tailwind
  re-implementation of the Bootstrap-era grid (NO Bootstrap dependency);
  hero carousel = a small stateful slider (useState index, prev/next
  84×84 square dark buttons); flaticon fitness icons → lucide equivalents
  (Dumbbell / Flame / Mountain / HeartPulse); photos → seeded picsum
  placeholders (source images must not be copied); Google Fonts Oswald +
  PT Sans via `<link>` in the root layout; Google Maps iframe kept as a
  lazy-loading embed with the dark address card overlaid; search overlay =
  click-to-toggle hidden search input; brand text "CrossFit"/"Crossfit" →
  "Barbell" (logo = styled text logo with a lucide Dumbbell icon — the
  source logo.png is an asset that must not be copied); title "Barbell —
  Gym & CrossFit Template"; nav links render as the twin's plain `<a>`
  hash anchors (one-page layout only).
- **Verified placeholder seeds (screened 2026-08-12, inherited):** hero
  slides `barbell-training` (dark snowy peaks), `barbell-lift`
  (ocean wave), `barbell-summit` (moody mountain lake); booking panel
  `barbell-box2`; quote band reuses `barbell-training`; lifestyle photo
  `barbell-food` (cyclist); boxes `barbell-lift` / `barbell-summit` /
  `barbell-box2` (dark-bottom dramatic scenes suit giant white labels).
  Dark hero/quote photos get a subtle ink overlay so white text stays
  readable (documented deviation — the source's hero photo is a bright
  snow scene).

Barbell lives in `apps/barbell` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Design tokens (measured, as rendered by this app)

| Token                | Value                      | Where                                                           |
| -------------------- | -------------------------- | --------------------------------------------------------------- |
| `--color-brand`      | `#82d026`                  | buttons, active nav, tiles, CTA band, phone circle, hover discs |
| `--color-brand-dark` | `#6da81f`                  | hover states                                                    |
| `--color-ink`        | `#081624`                  | headings, arrows, Join Now, address card, footer                |
| `--color-ink-dark`   | `#050e17`                  | Join Now hover                                                  |
| `--color-mist`       | `#f3f4ff`                  | phone pill, booking form                                        |
| `--color-muted`      | `#858585`                  | body/placeholder text                                           |
| primary scale 50–900 | lime ramp around `#82d026` | shared ui `primary` variants                                    |
| `--font-sans`        | PT Sans                    | body                                                            |
| `--font-display`     | Oswald                     | headings, nav, buttons, inputs, footer                          |

## Requirements

### Requirement: Header

The system SHALL render a transparent header over the hero with a logo,
the main navigation, a phone pill, and a search button.

#### Scenario: Header layout

- **GIVEN** the Barbell page is rendered
- **WHEN** the page loads
- **THEN** a header SHALL be shown at the top with the logo on the left
- **AND** the nav SHALL show uppercase links Home (active), About us,
  Classes, Blog, Contact
- **AND** the active Home link SHALL have a lime `#82D026` background
  with white text while the other links are dark `#081624`
- **AND** a phone pill (`#F3F4FF` background) SHALL show a lime circular
  phone icon and the number "+546 990221 123"
- **AND** a lime square search button SHALL be shown at the far right

#### Scenario: Search overlay toggle

- **GIVEN** the header is rendered
- **WHEN** the user clicks the search button
- **THEN** a full-screen search overlay SHALL appear with a "Search
  here....." input and a close switch
- **AND** clicking the close switch SHALL hide the overlay again

#### Scenario: Mobile menu

- **GIVEN** the header is rendered on a narrow viewport
- **WHEN** the user clicks the hamburger button (`aria-expanded="false"`)
- **THEN** a mobile navigation panel SHALL open with the same five links
- **AND** clicking a link SHALL close the panel

### Requirement: Hero carousel

The system SHALL render a full-width hero carousel with three slides,
each with a photo background, headline, paragraph, and CTA button.

#### Scenario: Hero slide content

- **GIVEN** the hero carousel is rendered
- **WHEN** a slide is displayed
- **THEN** it SHALL show a full-bleed photo background (height ~703px)
- **AND** a 90px white headline "What is Crossfit?" SHALL be shown
- **AND** a paragraph of body copy SHALL be shown below the headline
- **AND** a lime uppercase "Read More" button SHALL be shown

#### Scenario: Slide navigation

- **GIVEN** the hero carousel is displayed
- **WHEN** the user clicks the left or right dark square arrow
- **THEN** the carousel SHALL move to the previous or next slide
- **AND** all three slides SHALL have the same structure (headline,
  copy, button) with distinct photo backgrounds

### Requirement: Class booking strip

The system SHALL render a two-column booking strip: a lime photo panel
with a booking headline on the left and a light-grey booking form on the
right.

#### Scenario: Booking panel and form

- **GIVEN** the page is scrolled to the booking section
- **THEN** the left column SHALL show a photo panel on a lime `#82D026`
  background with the headline "Book Your First Class" (48px white) and
  a short paragraph
- **AND** the right column SHALL show a `#F3F4FF` form panel with the
  inputs "Your Name" and "Your Phone" in the first column and "E-mail
  Address" plus a lime "Submit" button in the second column
- **AND** all inputs SHALL be 48px tall, borderless, with `#858585`
  placeholders

#### Scenario: Booking form submit

- **GIVEN** the booking form is displayed
- **WHEN** the user fills all fields and clicks Submit
- **THEN** the form SHALL validate the inputs (name, phone, valid email
  required)
- **AND** on valid input the form SHALL show a confirmation message
- **AND** on missing/invalid input the form SHALL show inline errors and
  not submit

### Requirement: Services section

The system SHALL render a "Join Our Gym Today" section with four lime
service tiles.

#### Scenario: Service tiles

- **GIVEN** the services section is rendered
- **THEN** a centered section title "Join Our Gym Today" (48px
  `#081624`) SHALL be shown with a short paragraph below
- **AND** the title SHALL have a centered 52×7px lime underline bar
  above it
- **AND** four lime `#82D026` tiles SHALL be shown in a row (stacking on
  mobile), each with a white icon and white label: "Crossfit",
  "Fitness", "Climbing", "Cardio + Streching"

### Requirement: Client quote band

The system SHALL render a full-width photo section with an athlete
quote.

#### Scenario: Quote content

- **GIVEN** the client quote section is rendered
- **THEN** a full-bleed photo background SHALL be shown
- **AND** a 48px white quote SHALL be shown: "During the hard times,
  it's important to focus on the things you can change in that moment
  instead of what you should have or could have done differently."
- **AND** the attribution "Annie Thorisdottir," with "Crossfit athlete"
  in a distinct span SHALL be shown below the quote

### Requirement: Lifestyle & Diet section

The system SHALL render a two-column lifestyle section with text on the
left and a photo on the right.

#### Scenario: Lifestyle split

- **GIVEN** the lifestyle section is rendered
- **THEN** the left column SHALL show the section title "Lifestyle &
  Diet" with its lime underline bar, two body paragraphs, and a lime
  "Read More" button
- **AND** the right column SHALL show a full photo

### Requirement: Photo boxes row

The system SHALL render three full-bleed photo columns with giant
centered labels.

#### Scenario: Boxes

- **GIVEN** the boxes section is rendered
- **THEN** three equal-width photo columns SHALL be shown edge to edge
- **AND** each photo SHALL have a giant (110px) white label centered at
  its bottom: "Crossfit", "WOD", "Kids & Teens"

### Requirement: Call-to-action band

The system SHALL render a lime call-to-action band with a dark Join Now
button.

#### Scenario: CTA band

- **GIVEN** the page is scrolled to the call-to-action section
- **THEN** a lime `#82D026` band SHALL be shown with the 48px white
  headline "Come & Train With Us"
- **AND** a white paragraph SHALL be shown
- **AND** a dark `#081624` "Join Now" button SHALL be shown

### Requirement: Map with address card

The system SHALL render a full-width map with an overlaid dark address
card.

#### Scenario: Map and address

- **GIVEN** the map section is rendered
- **THEN** a full-width map embed (~585px tall) SHALL be shown
- **AND** a dark translucent `#081624` address card SHALL be overlaid on
  the map showing the street address "Main Str, no 23, NY, New York PK
  23589" and the contact line "+546 990221 123
  contact@industryalinc.com"

### Requirement: Footer

The system SHALL render a dark footer with a copyright line and social
links.

#### Scenario: Footer content

- **GIVEN** the footer is rendered
- **THEN** a `#081624` footer SHALL be shown with the copyright line on
  the left ("© <year> All rights reserved | This template is made with
  ♥ by Barbell")
- **AND** five social icon links SHALL be shown on the right (Pinterest,
  Facebook, Twitter, Dribbble, Behance)
- **AND** hovering a social icon SHALL reveal a lime circular background
  behind it

### Requirement: Page composition

The system SHALL compose the whole page in one route: header → hero
carousel (3 slides) → booking strip → services (4 tiles) → client quote
→ lifestyle split → photo boxes (3) → CTA band → map + address card →
footer, inside the `banner` / `main` / `contentinfo` landmarks.

#### Scenario: Full page render

- **GIVEN** the root page is rendered
- **THEN** the banner, main and contentinfo landmarks SHALL all be
  present
- **AND** the section headings SHALL appear in the source order listed
  above (headline "What is Crossfit?", "Book Your First Class", "Join
  Our Gym Today", "Lifestyle & Diet", "Come & Train With Us", plus the
  three giant box labels as h1s)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/`
in the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/barbell/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/barbell/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (React twin → this app)

1. `src/App.tsx` → `src/app/page.tsx` (server component) with the same
   section order (header + 9 main sections + footer); the twin's
   `useEffect(document.title = …)` moves to the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime document title) —
   title stays "Barbell — Gym & CrossFit Template" and the meta
   description carries the framework named Next.js.
2. Fonts: Oswald + PT Sans (Google Fonts `<link>`, same URL as the
   twin's `index.html`) live in the root layout's `<head>` (React 19
   hoists it; verified present in `out/index.html`). `next/font` is not
   used — its bundler-only loader does not run under vitest.
3. Client split: `'use client'` on exactly 3 files — `Header` (mobile
   menu + search overlay + body-overflow effect), `Hero` (carousel
   index), `Booking` (form state); `page`, `layout` and the other 7
   components render at build time (the footer year renders once at
   export).
4. `ButtonLink` / `cn` import swap: `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (Hero, Lifestyle, CallToAction use
   `ButtonLink`; the twin uses no `cn` — knip still satisfied by the
   `ButtonLink` imports).
5. Vite/React-router APIs: none present in the twin (plain `<a>` hash
   anchors, no `import.meta`, no `injectUiSource`, no router) — nothing
   to convert beyond dropping `main.tsx` / `index.html` / `vite.config.ts`
   / `vitest.config.ts` (root-level app config keeps the
   `oxc: { jsx: { runtime: 'automatic' } }` override because the app
   tsconfig sets `jsx: "preserve"`).
6. `App.test.tsx` → `page.test.tsx` (the `document.title` assertion
   moves out; banner/main/contentinfo, the 5 section headings and the
   3 giant h1 labels keep) + `layout.test.tsx` (title / description /
   Oswald + PT Sans stylesheet / `lang`).
7. `test/setup.ts` is the Next-minimal jest-dom line (the twin's
   `setup.ts` is the same single line).
8. Plain `<img>` (no `next/image`; static export keeps
   `images: { unoptimized: true }`); the Google Maps iframe stays a
   plain `<iframe loading="lazy">`.
9. `globals.css` keeps the twin's `@theme` tokens (brand, brand-dark,
   ink, ink-dark, mist, muted, primary scale, font-sans, font-display)
   plus the repo's `@source` lines and `@custom-variant dark` (parity
   with the twin; no toggle in this template).
10. No deploy config (open decision carried in PIPELINE.md); package name
    `@free-nextjs-templates/barbell`, workspace registered in
    `package-lock.json` (npm-managed repo).

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `apps/barbell` scaffolded from the Next reference app; package
      renamed `@free-nextjs-templates/barbell`; workspace registered in
      `package-lock.json` via `npm install`
- [x] `src/app/layout.tsx` loads Oswald + PT Sans via Google Fonts
      `<link>`; metadata title "Barbell — Gym & CrossFit Template"
- [x] `src/app/globals.css` `@theme` tokens: `--color-brand: #82d026`,
      `--color-brand-dark: #6da81f`, `--color-ink: #081624`,
      `--color-ink-dark: #050e17`, `--color-mist: #f3f4ff`,
      `--color-muted: #858585`, primary-50..900 lime ramp,
      `--font-sans: 'PT Sans'`, `--font-display: 'Oswald'`; repo
      `@source` lines + the twin's `@custom-variant dark` KEPT
- [x] Components (one per section, colocated Vitest tests, 100%
      coverage): Header (transparent over hero, active lime Home link,
      phone pill, lime search square + overlay, mobile menu), Hero
      (3-slide carousel, 90px h1, 84×84 arrows), Booking (lime photo
      panel + `#F3F4FF` zod-free manual validation form), Services (4
      lime tiles), Quote (photo band + attribution), Lifestyle (split),
      Boxes (3 giant labels), CallToAction (lime band + dark Join Now),
      MapSection (lazy iframe + address card), Footer (copyright +
      5 socials + Component Dock credit), BrandIcon (inline SVGs)
- [x] `src/app/page.tsx` composes header → hero → booking → services →
      quote → lifestyle → boxes → CTA → map → footer in the DOM order
      above, inside banner/main/contentinfo
- [x] All images `https://picsum.photos/seed/barbell-<seed>/<w>/<h>`
      (training/lift/summit 1920×703, box2 900×420, food 800×600,
      boxes 700×600, quote 1920×700); no source assets copied; icons
      from lucide-react + inline-SVG socials
- [x] Hero: 3-slide carousel with prev/next wrap-around, dark 84×84
      arrows (hover lime); Booking: 48px borderless inputs + `#858585`
      placeholders + lime Submit, inline errors + `role="status"`
      confirmation; Services: 52×7 lime bar + 4 lime tiles (2×2 tablet,
      stacked mobile); Quote: photo band, 48px white quote, athlete
      attribution; Lifestyle: text left / photo right; Boxes: 3
      full-bleed photos, 110px labels; CTA: lime band, dark Join Now;
      Map: lazy iframe + `#081624`/75% address card; Footer `#081624`:
      copyright left, 5 socials with lime hover disc
- [x] Square buttons (radius 0): primary lime 14px uppercase Oswald
      padding 22px 55px; Join Now dark `#081624` padding 18px 45px
- [x] `bash scripts/verify-app.sh barbell` passes (typecheck + lint +
      vitest 100% coverage + static-export build)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit/PR text
