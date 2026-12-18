# Template: Congregate (Church Community Template)

## Purpose

Congregate is a single-page church community landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib free
"Hopefoundation" website template design (see TEMPLATES.md — THREE copies:
lines 151, 1351, 3003; mark ALL `[x]` when done), built under a different name
with the monorepo stack: Next.js App Router (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "Hopefoundation" — church / faith community website
  template (source: https://colorlib.com/wp/template/hopefoundation/). The
  ColorLib template page describes it as an Astro + Tailwind 4.x design for a
  welcoming church ("Hope City Church") with service times, what-to-expect
  features, recent messages, ways to connect, member stories, a stats CTA and
  dark mode.
- **Preview URL:** `https://preview.colorlib.com/theme/hopefoundation/` — the
  design was mirrored at prep time and re-verified live (HTTP 200; stylesheet
  carries all 16 hex tokens recorded below, font **Outfit**). The TEMPLATES.md
  screenshot (`hopefoundation-template-1770211243073.jpg`, 2400×1892) matches
  the rendered demo 1:1: dark charcoal hero with the blurred Bible-in-hands
  photo, "Everyone is welcome here." white headline, solid amber "Plan Your
  Visit" + outlined "Watch Online" CTAs, SCROLL indicator, amber logo mark in
  the nav.
- **Visual design (from screenshot + live demo):** cinematic, welcoming church
  landing. Hero = full-viewport dark photo background
  (`section.relative.min-h-screen.overflow-hidden.bg-charcoal-900`, close-up
  of hands holding an open Bible) with a large white bold headline "Everyone
  is welcome here.", grey sub-paragraph, a solid amber `rounded-lg` "Plan Your
  Visit" button (arrow icon) and a `border-2 border-white/30` outlined "Watch
  Online" button (play icon), and a bottom-center SCROLL indicator. Signature
  look: **warm amber primary** (`#f59e0b`) for the logo mark, primary CTAs and
  icon tiles; **dark charcoal** surfaces (`#1a1a1a` hero/stories/footer,
  `#383838` dark cards) alternating with **cream** (`#fefdfb`) light sections;
  **Outfit** sans for everything (300–800); `rounded-lg` buttons/cards,
  `rounded-xl` icon tiles; full dark mode (`dark:` variants, `.dark` class
  toggle with `aria-label="Toggle dark mode"`). Sections: header → hero →
  service times → what to expect → watch & listen → get involved → stories →
  CTA/stats → footer.
- **Section order (1:1):**
  1. Header (`header`): brand left — amber logo mark (square `bg-amber-500`
     with a white church icon) + wordmark "Congregate" (`font-semibold`);
     center links About, Watch, Connect, Give (`text-sm` dark charcoal, hover
     amber); right: dark-mode toggle (icon-only, `aria-label="Toggle dark
mode"`) + amber pill button "Plan Your Visit"
     (`rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-white
hover:bg-amber-600`); mobile hamburger revealing a drawer with the same
     links stacked and the full-width "Plan Your Visit" CTA. Fixed header
     switches `data-variant` transparent → solid on `scrollY > 10`.
  2. Hero (`section#home.relative.min-h-screen.overflow-hidden.bg-charcoal-900`):
     full-bleed dark photo background (`<img>` absolute inset-0 object-cover,
     picsum seed `congregate-1/1920/1080`, `bg-black/40` overlay), centered
     content — H1 `text-4xl sm:text-5xl lg:text-6xl font-bold text-white`
     "Everyone is welcome here.", sub-paragraph `text-charcoal-300`, CTA row —
     "Plan Your Visit" (amber solid, ArrowRight) + "Watch Online" (`border-2
border-white/30`, Play), bottom-center scroll indicator ("Scroll" +
     ArrowDown, `text-white/60 hover:text-white`).
  3. Service Times (`section#service-times.bg-cream-50.py-20.lg:py-28`, dark:
     `dark:bg-charcoal-900`): eyebrow "Join Us", H2 "Service Times", sub
     "Whether in person or online, we'd love to worship with you. Join us this
     weekend!"; three cards — **Sunday** ("9:00 AM & 11:00 AM", "In-person &
     Online", Clock icon), **Wednesday** ("7:00 PM", "Midweek Service",
     CalendarDays icon), **Our Location** (1200 Grace Avenue, Austin, TX
     78701 + "Get Directions" external maps link, MapPin icon); each card a
     white `rounded-lg` with an amber `rounded-xl` icon tile.
  4. What to Expect (`section#about.py-20.lg:py-28`): eyebrow "What to
     Expect", H2 "You're Invited", sub paragraph about the best hour of your
     week; 4 feature cards, each with an amber icon tile (`rounded-xl
bg-amber-100 text-amber-600`, dark: `dark:bg-amber-900/30
dark:text-amber-400`) + H3 + blurb — **Welcoming Community**, **Engaging
     Worship**, **Relevant Teaching**, **Great Kids Programs**.
  5. Watch & Listen (`section#watch.bg-charcoal-50.py-20.lg:py-28`, dark:
     `dark:bg-charcoal-900`): eyebrow "Watch & Listen", H2 "Recent Messages"
     - "View All Messages" link; grid of 4 message cards — image (picsum
       `congregate-2..5/800/450`), duration badge (`rounded bg-charcoal-900/80
text-white`), H3 title, meta — **Unshakeable Peace in the Storm**
       (38:24), **Unshakeable Faith Over Fear** (35:52), **Unshakeable Built to
       Last** (32:10), **The Gift of Hope** ("Christmas", Pastor Sarah
       Mitchell); "Watch Live Every Sunday" amber CTA below.
  6. Get Involved (`section#connect.py-20.lg:py-28`): eyebrow "Get
     Involved", H2 "Ways to Connect", sub "No matter where you are in your
     faith journey…"; 4 cards (`bg-charcoal-50 dark:bg-charcoal-800`) with
     icon tiles + H3 + blurb + chevron link — **Plan Your Visit** ("Plan
     Visit"), **Join a Group** ("Find a Group"), **Serve with Us** ("Start
     Serving"), **Next Steps** ("Explore Next Steps").
  7. Stories (`section.bg-charcoal-900.py-20.lg:py-28`): eyebrow "Stories",
     H2 "Real People. Real Hope."; 3 testimonial cards on dark (`figure` with
     `blockquote` quote, round avatar picsum `congregate-6..8/200/200`,
     author + membership meta) — The Martinez Family (Members since 2019),
     James K. (Member since 2022), Michelle T. (Member since 2021).
  8. CTA (`section#give.relative.overflow-hidden.py-20.lg:py-28`): centered
     H2 "Your story isn't over." + sub about hope; two buttons — "Plan Your
     Visit" (amber solid) + "Watch a Message" (secondary outline); stats row
     (`dl`, flex-col-reverse): **10+ Years Serving Austin**, **500+ Weekly
     Attendance**, **50+ Small Groups** (amber `text-4xl font-bold` values).
  9. Footer (`footer.bg-charcoal-900`): brand (amber logo mark + "Congregate"
     → `#home`) + blurb "A welcoming community in Austin, TX…"; 3 social
     icons (Facebook, Instagram, YouTube — inline SVG) in round `bg-white/10`
     buttons; 3 link columns — **Visit**, **Connect**, **Resources**; contact
     block — email `hello@congregate.church` (mailto), phone `(555)
234-5678` (tel), address "1200 Grace Avenue, Austin, TX 78701"; bottom
     bar "© 2026 Congregate. All rights reserved." + Privacy Policy / Terms
     of Use; Component Dock credit line below.
- **Design tokens extracted from the demo CSS (Tailwind v4 utilities —
  `bg-charcoal-*`, `bg-cream-*`, `bg-amber-*` scales):**
  - Brand primary (Tailwind **amber** scale in `@theme` as
    `--color-primary-*`): **primary-50 #fffbeb**, **primary-100 #fef3c7**
    (icon-tile backgrounds), **primary-400 #fbbf24** (icon-tile text in dark),
    **primary-500 #f59e0b** (solid primary buttons, logo mark, CTA),
    **primary-600 #d97706** (hover states), **primary-700 #b45309** (deep
    accent text).
  - Brand neutral (custom **charcoal** scale in `@theme`):
    **charcoal-50 #f7f7f7** (light section bg), **charcoal-100 #e3e3e3**,
    **charcoal-200 #c8c8c8**, **charcoal-300 #a4a4a4** (muted text, hero sub),
    **charcoal-400 #818181**, **charcoal-500 #666666**, **charcoal-600
    #515151** (secondary text), **charcoal-700 #434343**, **charcoal-800
    #383838** (dark card bg), **charcoal-900 #1a1a1a** (hero, stories,
    footer).
  - Light section tint (custom **cream** scale): **cream-50 #fefdfb**
    (service-times section bg).
  - Base: **white #ffffff**, **black #000000** (hero photo overlay, duration
    badges).
  - Font (Google Fonts `<link>` in the root layout): **Outfit** (weights
    300–800) for everything — `--font-sans: 'Outfit', …`; headings
    `font-bold`, body `font-normal`/`font-medium`, buttons `font-semibold`.
  - Radii: **rounded-lg** (buttons, cards), **rounded-xl** (icon tiles).
    Buttons `px-8 py-4 text-lg` (hero), `px-5 py-2.5 text-sm` (header),
    `px-6 py-3` (default).
  - Section backgrounds alternate `bg-cream-50` / transparent with
    `py-20 lg:py-28` (dark: `dark:bg-charcoal-900`); watch & listen
    `bg-charcoal-50 dark:bg-charcoal-900`; stories + footer
    `bg-charcoal-900`.
  - Container: `mx-auto max-w-7xl px-4 lg:px-8`.
- **Recreation decisions:** brand wordmark "Congregate" (lucide `Church`
  icon in an amber square mark) instead of "Hope City Church";
  `hello@congregate.church`. Copy keeps the same _kind_ of content. Unsplash
  images → seeded picsum (`picsum.photos/seed/congregate-<n>/<w>/<h>`: hero
  1920×1080, message cards 800×450, avatars 200×200). Icons → lucide-react
  (Church, Clock, CalendarDays, MapPin, ArrowRight, ArrowDown, Play, Menu, X,
  Moon, Sun, Users, Heart, BookOpen, Music, Sparkles, ChevronRight, Mail,
  Phone); brand social icons (Facebook, Instagram, YouTube) are NOT in
  lucide-react → inline SVG paths. The demo's multi-page routes (About /
  Watch / Connect / Give) collapse to single-page anchors (`#about`, `#watch`,
  `#connect`, `#give`). No assets copied; brand amber #f59e0b → #d97706 hover
  in `@theme` as the `primary` scale.

Congregate lives in `apps/congregate` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, Card, cn).

## Design tokens

<!-- brand-claim:2026-10-23 -->

| Token                       | Value     | Evidence in the reference                                                                                                                                                |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Brand (stated in this prep) | `#f59e0b` | live sheet paints it ×13 — `outline-color` on `:focus-visible`; Base.CWHfKze-.css (45,227 B, sha256 fb595f78cd33) · <https://preview.colorlib.com/theme/hopefoundation/> |

Recorded so the palette is machine-readable: the prep already states this
colour in its design notes, and this row carries the same value with the
live-sheet evidence.

## Requirements

### Requirement: Navigation bar

The system SHALL render a header with the brand wordmark, section links, a
dark-mode toggle, a "Plan Your Visit" button and a mobile menu.

#### Scenario: Header content

- **GIVEN** the Congregate page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the brand (amber logo mark with a church
  icon + wordmark "Congregate") on the left
- **AND** SHALL show links for About, Watch, Connect and Give
- **AND** SHALL show a dark-mode toggle and an amber "Plan Your Visit"
  button on the right
- **AND** SHALL switch from the transparent variant to the solid variant
  once the page is scrolled (`data-variant` on the header landmark)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** a collapsible drawer SHALL show the same nav links and the "Plan
  Your Visit" CTA
- **AND** the toggle SHALL expose the menu state via aria-expanded
- **AND** clicking a drawer link or the drawer CTA SHALL close the menu

### Requirement: Hero section

The system SHALL render a full-viewport dark photo hero with a headline,
sub-paragraph, two CTAs and a scroll indicator.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a dark charcoal background with a full-bleed photo
  and dark overlay
- **AND** SHALL show the headline "Everyone is welcome here." in large white
  bold text
- **AND** SHALL show the sub-paragraph about exploring faith and finding a
  church home
- **AND** SHALL show a solid amber "Plan Your Visit" button and an outlined
  "Watch Online" button
- **AND** SHALL show a Scroll indicator at the bottom center

### Requirement: Service Times section

The system SHALL render a "Service Times" section with service cards and a
location card.

#### Scenario: Service times content

- **GIVEN** the page is rendered
- **WHEN** the service times section is displayed
- **THEN** it SHALL show the heading "Service Times" on a cream background
- **AND** SHALL show a Sunday card (9:00 AM and 11:00 AM, In-person &
  Online) and a Wednesday card (7:00 PM, Midweek Service)
- **AND** SHALL show an "Our Location" card with the address 1200 Grace
  Avenue, Austin, TX 78701 and a "Get Directions" link

### Requirement: What to Expect section

The system SHALL render a "You're Invited" section with four feature cards.

#### Scenario: Feature cards

- **GIVEN** the page is rendered
- **WHEN** the what-to-expect section is displayed
- **THEN** it SHALL show the heading "You're Invited"
- **AND** SHALL show four cards with amber icon tiles, titles and blurbs:
  Welcoming Community, Engaging Worship, Relevant Teaching and Great Kids
  Programs

### Requirement: Watch & Listen section

The system SHALL render a "Watch & Listen" section with four message cards
and a view-all link.

#### Scenario: Messages content

- **GIVEN** the page is rendered
- **WHEN** the watch & listen section is displayed
- **THEN** it SHALL show the heading "Watch & Listen" and a "View All
  Messages" link
- **AND** SHALL show four message cards, each with an image, duration badge,
  title and pastor/date meta: Unshakeable Peace in the Storm, Unshakeable
  Faith Over Fear, Unshakeable Built to Last and The Gift of Hope
- **AND** SHALL show a "Watch Live Every Sunday" CTA

### Requirement: Get Involved section

The system SHALL render a "Ways to Connect" section with four action cards.

#### Scenario: Connect cards

- **GIVEN** the page is rendered
- **WHEN** the get involved section is displayed
- **THEN** it SHALL show the heading "Ways to Connect"
- **AND** SHALL show four cards with icon tiles, titles, blurbs and links:
  Plan Your Visit, Join a Group, Serve with Us and Next Steps

### Requirement: Stories section

The system SHALL render a dark "Real People. Real Hope." section with
testimonial cards.

#### Scenario: Testimonials

- **GIVEN** the page is rendered
- **WHEN** the stories section is displayed
- **THEN** it SHALL show the heading "Real People. Real Hope." on a dark
  charcoal background
- **AND** SHALL show at least three testimonial cards, each with a quote,
  author name, membership meta and round avatar

### Requirement: CTA and stats section

The system SHALL render a "Your story isn't over." CTA with two buttons and
a stats row.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL show the heading "Your story isn't over." and a
  sub-paragraph about hope
- **AND** SHALL show "Plan Your Visit" and "Watch a Message" buttons
- **AND** SHALL show three stats: 10+ Years Serving Austin, 500+ Weekly
  Attendance, 50+ Small Groups

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, three link
columns, social icons, contact details and a bottom bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand wordmark "Congregate", a blurb and
  contact details (email, phone, address)
- **AND** SHALL show social icon links (Facebook, Instagram, YouTube)
- **AND** SHALL show the columns Visit, Connect and Resources with their
  links
- **AND** SHALL show a bottom bar with the copyright line

### Requirement: Dark mode

The system SHALL support a class-based dark mode that toggles `.dark` on the
document root and persists the choice.

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the choice SHALL be persisted in `localStorage` under
  `congregate-dark` (`'1'` / `'0'`)
- **AND** section backgrounds and cards SHALL switch to the dark variants
  (cream/light sections become charcoal-900, cards become charcoal-800)
- **AND** the `.dark` class SHALL be removed from the root element when the
  navbar unmounts

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner, a main
landmark and a contentinfo landmark, and SHALL declare the document title
through the Next.js `metadata` export (static export — no runtime
`document.title` writes).

#### Scenario: Full page render

- **GIVEN** the Congregate page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header in the banner landmark, all
  sections in the main landmark, and the footer in the contentinfo landmark
- **AND** the exported metadata title SHALL be "Congregate — Church
  Community Template"

#### Scenario: Static export

- **GIVEN** `next build` runs with `output: 'export'`
- **WHEN** the build completes
- **THEN** it SHALL emit `apps/congregate/out/index.html`
- **AND** the page SHALL use no server-only APIs and no dynamic routes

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
`apps/congregate/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/congregate/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Port deltas (React twin → Next.js)

- `document.title` effect in `App.tsx` → `metadata` export in
  `src/app/layout.tsx`.
- `src/App.tsx` + `src/main.tsx` → `src/app/page.tsx` (composition) +
  `src/app/layout.tsx` (html/head/body, Outfit `<link>`, language).
- `src/index.css` → `src/app/globals.css`, keeping the `@theme` tokens,
  `@custom-variant dark` and adding `@source` lines for the app root and
  `packages/ui/src`.
- Unguarded `useState(() => window.localStorage…)` read in `Navbar` →
  `typeof window` guard so static-export prerender does not touch `window`;
  the client hydration pass still restores the persisted preference.
- `@free-react-templates/ui` → `@free-nextjs-templates/ui`.
- Plain `<a>` anchors stay plain anchors (no in-page `next/link` needed);
  no `next/navigation` usage in this app.

## Verification checklist

- [x] `npx tsc --noEmit` passes for the repo
- [x] `npx eslint .` passes for the repo
- [x] `bash scripts/verify-app.sh congregate` passes (typecheck + lint +
      100% coverage tests + static-export build)
- [x] Full `npx vitest run --coverage` passes with 100% thresholds
- [x] Full `npm run build` produces `apps/congregate/out/index.html`
- [x] Header: amber logo mark + "Congregate" wordmark, About/Watch/Connect/
      Give links, dark-mode toggle, amber "Plan Your Visit" button, mobile
      drawer with CTA, transparent → solid scroll variant
- [x] Hero: min-h-screen charcoal bg + full-bleed photo + overlay, "Everyone
      is welcome here." headline, sub-paragraph, amber "Plan Your Visit" +
      outlined "Watch Online" CTAs, Scroll indicator
- [x] Service Times: cream section, Sunday (9:00 AM / 11:00 AM) + Wednesday
      (7:00 PM) cards, Our Location card + Get Directions
- [x] What to Expect: "You're Invited" + 4 feature cards (Welcoming
      Community, Engaging Worship, Relevant Teaching, Great Kids Programs)
- [x] Watch & Listen: "Recent Messages" + 4 message cards (image, duration,
      title, pastor/date) + View All Messages + Watch Live Every Sunday CTA
- [x] Get Involved: "Ways to Connect" + 4 cards (Plan Your Visit, Join a
      Group, Serve with Us, Next Steps)
- [x] Stories: dark section "Real People. Real Hope." + 3 testimonial cards
      (quote, author, meta, avatar)
- [x] CTA: "Your story isn't over." + Plan Your Visit / Watch a Message +
      stats (10+ Years, 500+ Weekly, 50+ Small Groups)
- [x] Footer: charcoal-900, brand + blurb + contact, 3 link columns, social
      icons, bottom bar
- [x] Dark mode toggles `.dark`, persists under `congregate-dark`, and flips
      cream sections to charcoal-900
- [x] Placeholder images via seeded picsum (`seed/congregate-<n>/<w>/<h>`)
- [x] Outfit loaded via Google Fonts `<link>` in the root layout
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
