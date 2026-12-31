# Template: Arena (Gaming / Esports Landing)

## Purpose

Arena is a single-page gaming/esports landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the
ColorLib free "Beko" design (see TEMPLATES.md, line 350), built under
the React pipeline's assigned name (**Arena**) per the monorepo naming
mandate (never reuse the ColorLib source name), with the monorepo
stack: Next.js App Router (static export) + React 19 + Tailwind CSS 4 +
TypeScript.

The reference is a dark, neon gaming page with a red→magenta gradient
accent: a fixed navbar with brand + section links and an "Install Now"
button, a "Best Highlights of the Latest" hero over a dark background
with a round ringed graphic, a client-logo strip, an "about us in
history" split, a "live stareams" row of match cards (score, date,
play overlay), a "Latest War Fight" feature banner, an "All Fighter"
gallery grid, an "Upcoming Fighter" countdown section, a dark "Pricing
plans" row (Silver/Gold/Platinum), and a dark footer with Important
Link / Contact Info / Newsletter columns. Arena recreates that
structure section-for-section with matching layout, colors,
typography, and content types (no ColorLib assets copied).

Brand palette: red `#ff0000` → magenta `#c6019a` brand gradient
(`linear-gradient(to left, #ff0000 0%, #c6019a 51%, #ff0000 100%)`)
on primary buttons, nav underlines and card overlays; near-black page
`#05070d`, dark navy cards `#0b111f`/`#182031`, white headings; body
Poppins, display Aclonica.

> NAMING NOTE: the ColorLib source name / slug is FORBIDDEN as the app
> name. **Arena** is the React pipeline's assigned name for this row,
> reused 1:1 — no collision with `apps/`, `openspec/specs/` or
> TEMPLATES.md. Source slug + preview URL are recorded below.

## Design reference (replication findings)

- **Original:** ColorLib "Beko" — free gaming website template
  (source: https://colorlib.com/wp/template/beko/). Categories in
  TEMPLATES.md: **Bootstrap (350)** and **Gaming (1898)** — TWO
  `- [ ] **Beko**` duplicate rows, both pointing at
  https://colorlib.com/wp/template/beko/ (claim flips line 350 `[~]`
  early; both flip `[x]` together at bookkeeping — same duplicate-row
  pattern as `canvas`/`settle`/`atelier`).
- **Live preview DOM analyzed** in the React prep:
  `https://preview.colorlib.com/theme/beko/` (HTTP 200, 37.9KB) +
  stylesheet `css/style.css` (161.4KB). The TEMPLATES.md screenshot
  (`beko-free-template.jpg`) confirms the visual design: near-black
  background, stark white text, hot pink/magenta→red gradient CTA
  buttons ("Install Now", "Watch Tutorial"), white bold uppercase
  wordmark, hero with a 3D red gaming headset/helmet graphic glowing
  with orange rim light, condensed heavy sporty headings.
- **Section order (1:1, as implemented by the React twin's
  `App.tsx`):**
  1. Navbar (fixed): brand "Arena" (Gamepad2 icon + wordmark), links
     Home / Fighter / Team / Streams / Pricing / Contact, dark-mode
     toggle, "Install Now" gradient button; mobile burger menu.
  2. Hero (`#home`): eyebrow "Live gaming arena" pill, H1 "Best
     Highlights **of the Latest**" (magenta span), paragraph,
     "Install Now" (gradient) + "Watch Tutorial" (white) CTAs, right
     round picsum graphic with magenta ring.
  3. Client logos: 5 grayscale logo images (picsum), hover to full
     opacity.
  4. About (`#team`): left picsum image, "Our story" overline, H2
     "Find out about us in history", paragraph, both CTAs.
  5. Live streams (`#streams`): H2 "live stareams" ("live" in red) +
     "Install Now"; 3 match cards — image, gradient hover overlay,
     white play button (YouTube link), score "190 / 189", date "27
     june 2020", title "Open War Challenge".
  6. Latest War (`#war`): "Featured fight" overline + H2 "Latest War
     Fight"; full-width feature banner (picsum bg + gradient overlay)
     with "Open War Challenge", date "27 june, 2020", score "190 189"
     in huge display type, "view fight" underline link + white "Watch
     Tutorial" button.
  7. Gallery (`#fighter`): "Gallery" overline + H2 "All Fighter";
     6-tile grid with gradient hover overlay + caption.
  8. Upcoming Fighter (`#upcoming`): "Get ready" overline + H2
     "Upcoming Fighter" + H3 "Dark Dragon"; 4 countdown blocks
     (Day/Hour/Minute/Second, 1s tick) + "Open" gradient button.
  9. Pricing (`#pricing`): "Membership" overline + H2 "Pricing plans";
     3 dark navy cards (Silver $50.00 / Gold $60.00 / Platinum
     $80.00) with Check-icon feature lists + white "Choose Plane"
     button.
  10. Footer (`#contact`): brand blurb, "Important Link" /
      "Contact Info" / "Newsletter" columns; newsletter form with
      inline email validation (error `role=alert`, success `role=status`
      replacing the form); copyright bar "© {year} Arena. All rights
      reserved | This template is made with Next.js & Tailwind CSS.";
      Component Dock credit band.
- The design's inner pages are NOT required; recreate the index single
  page only.
- Provenance: the design's own copy names the gaming domain ("Arena",
  "Dark Dragon", "Open War Challenge") — that is content ported 1:1
  from the twin, not provenance; provenance strings (the source site's
  name/domain) appear nowhere under `apps/arena/`.

## Design tokens

Carried over from the React prep's measurement of the live theme
stylesheet (`css/style.css`, 161,382 B, sha256 5bc3d287e4c7) and
shipped 1:1 as the `@theme` tokens in `src/app/globals.css`:

<!-- brand-claim:2026-10-23 -->

| Token                            | Value                                         | Evidence in the reference                                                                                                                                                         |
| -------------------------------- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand (stated in the React prep) | `#c6019a`                                     | live sheet paints it ×13 — `background-image` on `gallery_item_iner:after`, `.footer_part .single_footer_part .mail_part .email_icon`; <https://preview.colorlib.com/theme/beko/> |
| Ember 400 / 500 / 600            | `#ff4040` / `#ff0000` / `#d10000`             | brand gradient endpoint + red accents ("live" label, check icons, error text)                                                                                                     |
| Magenta 500 / 600                | `#c6019a` / `#a1017d`                         | gradient midpoint + nav/heading accents                                                                                                                                           |
| Navy 700 / 800 / 900 / 950       | `#182031` / `#0b111f` / `#070a13` / `#05070d` | card / pricing / footer / page backgrounds                                                                                                                                        |
| Font sans                        | Poppins 300–700                               | body + nav + paragraphs                                                                                                                                                           |
| Font display                     | Aclonica                                      | headings, buttons, wordmark                                                                                                                                                       |

Brand gradient: `linear-gradient(to left, #ff0000 0%, #c6019a 51%,
#ff0000 100%)` — applied to `.btn_1` primary buttons, card overlays
and the newsletter submit (as `bg-gradient-to-l from-ember-500
via-magenta-500 to-ember-500` with a 200% background-size hover
shift, matching the reference `.btn_1` hover).

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name
"Arena", a "Home" link, a dark-mode toggle button, section links, and
an "Install Now" button.

#### Scenario: Navbar content

- **GIVEN** the Arena page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Arena" (Gamepad2 icon
  - wordmark) and a "Home" link pointing to `#home`
- **AND** the nav SHALL list Home · Fighter · Team · Streams · Pricing
  · Contact in that order
- **AND** the navbar SHALL show a dark-mode toggle button and an
  "Install Now" link to `#pricing`

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode
- **AND** the preference SHALL persist under the `theme` key of
  `localStorage` (default: dark)

#### Scenario: Mobile menu

- **GIVEN** a viewport narrower than the desktop breakpoint
- **WHEN** the menu is collapsed
- **THEN** a hamburger toggle SHALL be shown with `aria-expanded`
  reflecting the menu state
- **AND** activating it SHALL reveal the nav links stacked vertically
  in a "Mobile" navigation landmark
- **AND** choosing a link SHALL close the menu

### Requirement: Hero

The system SHALL render a full-width dark hero with a level-1
headline, supporting copy, two call-to-action buttons, and a graphic.

#### Scenario: Hero content

- **GIVEN** the hero section is rendered
- **WHEN** the section loads
- **THEN** an eyebrow pill SHALL read "Live gaming arena"
- **AND** the level-1 headline SHALL read "Best Highlights of the
  Latest" with "of the Latest" in magenta `#c6019a` (Aclonica,
  uppercase)
- **AND** supporting copy SHALL read "Join the arena's best fighters
  in epic battles, live matches, and non-stop action. Watch every
  clash and rise through the ranks."
- **AND** two CTA buttons SHALL be present — a gradient "Install Now"
  and a white "Watch Tutorial"
- **AND** a round picsum image with a magenta ring SHALL sit on the
  opposite side

### Requirement: Client logos

The system SHALL render a client-logo strip with five logo images.

#### Scenario: Logo strip

- **GIVEN** the page is rendered
- **WHEN** the client-logo section is displayed
- **THEN** it SHALL render five grayscale logo images (picsum
  placeholders) that become opaque on hover

### Requirement: About section

The system SHALL render an about section with a heading, supporting
copy, two call-to-action buttons, and an image.

#### Scenario: About content

- **GIVEN** the about section is rendered
- **WHEN** the section loads
- **THEN** the overline SHALL read "Our story"
- **AND** the heading SHALL read "Find out about us in history"
- **AND** a paragraph SHALL describe the arena's founding
- **AND** the gradient "Install Now" + white "Watch Tutorial" CTAs
  SHALL be present beside a picsum image

### Requirement: Live streams

The system SHALL render a live-streams section with a heading, an
"Install Now" button, and three match cards.

#### Scenario: Match cards

- **GIVEN** the live-streams section is rendered
- **WHEN** the section loads
- **THEN** the heading SHALL read "live stareams" with "live" in red
- **AND** three match cards SHALL be shown, each with an image, a
  gradient hover overlay, a white play button linking to the stream's
  video, a score (e.g. "190 / 189"), a date (e.g. "27 june 2020"),
  and a title (e.g. "Open War Challenge")

### Requirement: Latest war banner

The system SHALL render a feature banner section with a heading and a
full-width war-match card.

#### Scenario: Latest war content

- **GIVEN** the latest-war section is rendered
- **WHEN** the section loads
- **THEN** the overline SHALL read "Featured fight" and the heading
  "Latest War Fight"
- **AND** the feature card SHALL show the match title "Open War
  Challenge", the date "27 june, 2020", the score split into huge
  display digits ("190" / "189"), a "view fight" underline link and a
  white "Watch Tutorial" button over a gradient-overlaid image

### Requirement: Gallery

The system SHALL render a gallery section with a heading and a grid
of six image tiles with hover overlay captions.

#### Scenario: Gallery content

- **GIVEN** the gallery section is rendered
- **WHEN** the section loads
- **THEN** the overline SHALL read "Gallery" and the heading "All
  Fighter"
- **AND** six image tiles SHALL be shown, each revealing a gradient
  overlay + caption ("Fighter N — arena showdown") on hover

### Requirement: Upcoming fighter

The system SHALL render an upcoming-event section with a heading, a
fighter name, a countdown timer, and an "Open" button.

#### Scenario: Upcoming fighter content

- **GIVEN** the upcoming-fighter section is rendered
- **WHEN** the section loads
- **THEN** the overline SHALL read "Get ready" and the heading
  "Upcoming Fighter"
- **AND** the fighter name SHALL be "Dark Dragon"
- **AND** a countdown SHALL show Day / Hour / Minute / Second blocks
  computed from `2026-09-01T00:00:00Z` and tick every second
- **AND** an "Open" gradient button linking to `#pricing` SHALL be
  present

#### Scenario: Countdown ticks

- **GIVEN** the countdown is rendered with fake timers
- **WHEN** one second elapses
- **THEN** the seconds block SHALL decrement by one

### Requirement: Pricing

The system SHALL render a pricing section with a heading and three
pricing cards.

#### Scenario: Pricing cards

- **GIVEN** the pricing section is rendered
- **WHEN** the section loads
- **THEN** the overline SHALL read "Membership" and the heading
  "Pricing plans"
- **AND** three cards SHALL be shown — "Silver Package" $50.00,
  "Gold Package" $60.00, "Platinum Package" $80.00 — each with a
  Check-icon feature list and a white "Choose Plane" button
- **AND** the cards SHALL be styled on dark navy `#0b111f`

### Requirement: Footer

The system SHALL render a dark footer with link/info columns, a
newsletter form, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the footer is rendered
- **WHEN** the footer loads
- **THEN** it SHALL show the "Arena" wordmark + blurb, the columns
  "Important Link" (WHMCS-bridge, Search Domain, My Account, Shopping
  Cart, Our Shop) and "Contact Info" (Address / Phone: +8880 44338899 /
  Email: info@arena.gg), and a "Newsletter" column
- **AND** a copyright line SHALL read "© {year} Arena. All rights
  reserved | This template is made with Next.js & Tailwind CSS."

#### Scenario: Newsletter submit

- **GIVEN** the footer is rendered
- **WHEN** the user submits the newsletter form with a valid email
- **THEN** a success message SHALL appear in a `role="status"` region
  and the email input SHALL no longer be present
- **WHEN** the user submits an invalid email
- **THEN** an error SHALL appear in a `role="alert"` region and the
  input SHALL remain

### Requirement: Page composition

The system SHALL compose all sections in a single page with proper
landmarks and page metadata.

#### Scenario: Full page render

- **GIVEN** the Arena app is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be in the banner landmark, all sections in
  the main landmark (behind a "Skip to content" link), and the footer
  in the contentinfo landmark
- **AND** the page metadata title SHALL be "Arena — Gaming Template"
- **AND** the page SHALL be fully responsive from 320px to 1920px
  (nav collapses to a burger, grids stack on mobile)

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
under `apps/arena/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or a provenance filename — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead. The design's own gaming
copy (which names the fictional arena in headings) is content, ported
1:1 from the twin, and is not provenance.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/arena/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

The React twin (`/root/free-react-templates/apps/arena`) is the primary
reference; the port converts its Vite conventions to Next.js App Router
conventions and nothing else:

- [x] `index.html` `<title>`/description → `metadata` export in
      `src/app/layout.tsx` ("Arena — Gaming Template"; the description
      is ported verbatim except "built with React" → "built with
      Next.js") — static export has no runtime `document.title` (the
      twin's `App.tsx` `document.title` effect is dropped)
- [x] `index.html` Aclonica + Poppins `300;400;500;600;700` Google
      Fonts `<link>` → root layout `<head>` (preconnect ×2 +
      stylesheet)
- [x] Vite `src/index.css` → `src/app/globals.css` (the Tailwind
      `@import` + the conventions-required `@source` lines; the
      class-based `@custom-variant dark` KEPT — this template has a
      dark-mode toggle; the `@theme` tokens ported 1:1, the font
      comment reworded for the root layout, no source name in the
      tree)
- [x] `main.tsx`/`App.tsx` → `src/app/page.tsx` (server component:
      skip link + Navbar + main (Hero → ClientLogos → About →
      LiveStreams → LatestWar → Gallery → UpcomingFighter → Pricing) +
      Footer)
- [x] `'use client'` on exactly 3 files (`Navbar.tsx` — mobile menu +
      dark-mode state + `localStorage` persistence; `Footer.tsx` —
      newsletter form state; `UpcomingFighter.tsx` — countdown
      interval); the other 7 components, `page` and `layout` stay
      server components
- [x] SSR guard on the dark-mode initializer (static export prerenders
      client components): `useState(() => typeof window === 'undefined'
    || window.localStorage.getItem(DARK_KEY) !== 'light')` — same
      default-dark semantics as the twin, `window` access guarded
- [x] ui import swap `@free-react-templates/ui` →
      `@free-nextjs-templates/ui` (`cn` in Navbar — the twin's only ui
      import)
- [x] ONE copy delta (stack attribution, no assertion weakened): the
      footer copyright "This template is made with React & Tailwind
      CSS." → "…Next.js & Tailwind CSS." (the twin's
      `Footer.test.tsx` asserts `/All rights reserved/i` only, so no
      test changes)
- [x] `App.test.tsx` → `page.test.tsx` (landmark + section-heading
      assertions; the `document.title` assertion moves to
      `layout.test.tsx`) + `layout.test.tsx` (title/description/Aclonica + Poppins stylesheet/`lang`); the 10 component test files port
      1:1
- [x] app-level `vitest.config.ts` carries the vitest `oxc` jsx
      automatic-runtime override (the tsconfig sets `"jsx": "preserve"`)
- [x] plain `<img>` tags + hash anchors (static-export-safe); no
      react-router or Vite APIs (`import.meta.env`, plugins) anywhere
- [x] NO deploy config (next-demo deploy target is an open decision)

## Verification checklist

- [ ] `bash scripts/verify-app.sh arena` passes (typecheck + lint +
      100% coverage + build)
- [ ] `npx tsc --noEmit` exit 0, 0 errors
- [ ] `npx eslint .` exit 0, 0 errors
- [ ] `npx vitest run apps/arena` all pass, coverage 100%
      lines/functions/branches/statements
- [ ] `npm run build` static export produces `apps/arena/out/index.html`
      (title, Aclonica + Poppins stylesheet, componentdock.com credit,
      0 provenance strings, all picsum seeds)
- [ ] TEMPLATES.md rows 350 (Bootstrap) and 1898 (Gaming) marked
      `[x]` at bookkeeping; README status counts regenerated
- [ ] `'use client'` on exactly 3 non-test files (Navbar, Footer,
      UpcomingFighter)
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and the
      commit text
- [ ] Navbar — "Arena" wordmark + Gamepad2 icon, Home / Fighter / Team
      / Streams / Pricing / Contact, dark-mode toggle, "Install Now",
      mobile burger
- [ ] Hero — "Live gaming arena" pill, "Best Highlights of the
      Latest" headline with magenta span, paragraph, both CTAs, round
      ringed picsum graphic
- [ ] ClientLogos — five grayscale picsum logos
- [ ] About — "Our story" + "Find out about us in history" + paragraph + both CTAs, left image
- [ ] LiveStreams — "live stareams" heading + three match cards
      (image, gradient hover, play link, score, date, title)
- [ ] LatestWar — "Featured fight" / "Latest War Fight" banner with
      title, date, split score, "view fight" + "Watch Tutorial"
- [ ] Gallery — "Gallery" / "All Fighter" + six hover-caption tiles
- [ ] UpcomingFighter — "Get ready" / "Upcoming Fighter" / "Dark
      Dragon" + 1s countdown blocks + "Open" button
- [ ] Pricing — "Membership" / "Pricing plans" + Silver/Gold/Platinum
      cards with feature lists + "Choose Plane"
- [ ] Footer — blurb + Important Link / Contact Info / Newsletter
      columns + inline validation (error/success) + copyright +
      Component Dock credit band
- [ ] Page composition — skip link, Navbar in banner, sections in
      main, Footer in contentinfo; metadata title "Arena — Gaming
      Template"
