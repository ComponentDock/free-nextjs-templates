# Template: Altruist (Charity / Nonprofit Landing)

## Purpose

Altruist is a single-page charity / nonprofit donation website template in
the free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the React pipeline's `apps/altruist` app, which itself is an original
recreation of the ColorLib free "Cause" design (see TEMPLATES.md — listed
under Bootstrap line 362 and Charity line 1333), built under the monorepo
stack: Next.js 16 App Router with static export (`output: 'export'`) +
React 19 + Tailwind CSS 4 + TypeScript.

The original is a light charity landing page: a fixed transparent header
(logo + nav with Blog/Pages dropdowns) that gains a dark translucent
background on scroll, a white hero split between copy ("New way to give
back", lorem, "Watch our intro video" play link opening a video modal) and
a photo with a white donation box overlay ("Enter Monthly Donation Amount" —
USD select, amount input, green "Donate Now" button), an "Our Major Causes"
section with three cause cards (image, title, blurb, 76% progress bar,
Funded/Pledged/Days stats, "View Details" + "Donate Here"), a light-grey
"Experience / How your Donation Reach Over Years" stats band (USD 21M/15M/
23M/25M over 2015–2018 in colored numerals), a "condition" section (photo +
"New way to give back" copy with teal check bullets, two alternating
slides), a full-width donation banner ("Donate to help People Around the
World" on a photo background) with an overlapping white donation form (USD,
amount, One Time/Ongoing radios, green "Donate Now"), a brand logo strip,
an "Upcoming Events" row (three date + title cards), and a dark navy footer
(About Us, Newsletter, Follow Us). The brand accent is **green `#61c524`**
with a **teal `#46dbb7`** secondary, a two-font system (**Playfair Display**
headings + **Roboto** body), square (radius-0) buttons, and a large `150px`
vertical section rhythm. Altruist recreates that structure section-for-
section with matching layout, colors, typography, and content types (no
ColorLib assets copied).

## Design reference (replication findings)

Inherited from the React prep (`free-react-templates` spec
`template-altruist`) — the React twin is the PRIMARY reference for this
port:

- **Original:** ColorLib "Cause" — `https://colorlib.com/wp/template/cause/`
  (Bootstrap category item, charity/nonprofit donation style). TEMPLATES.md
  has **TWO copies** of this item (Bootstrap line 362, Charity line 1333 —
  BOTH flip `[x]` at bookkeeping).
- **Preview URL:** `https://preview.colorlib.com/theme/cause/` — HTTP 200
  (41.5 KB), structure + tokens taken from that live DOM and its
  `css/main.css` (65.4 KB).
- **Screenshot:** `cause-free-template-1.jpg` (1200×946): logo = leaf icon +
  serif "Cause" wordmark; nav HOME / ABOUT / CAUSES / EVENTS / BLOG▾ /
  PAGES▾ / CONTACT (the search bar in the screenshot is preview chrome, NOT
  part of the template); hero split-screen: left serif headline "New way to
  give back" + lorem + teal circular video-play button "Watch our intro
  video"; right a photo with a semi-transparent WHITE donation box overlaid
  ("Enter Monthly Donation Amount", USD dropdown, "125.00" input, green
  "Donate Now"); below, centered carousel arrows; then centered "Our Major
  Causes" serif heading. Clean, airy, minimalist; white background, dark
  text, green + teal accents, natural photo imagery.
- **Section structure (1:1, from the live DOM):** fixed `header#header`
  (transparent over the hero, scrolled state `rgba(0,0,0,0.8)`, mobile
  `#222`; leaf-icon + serif wordmark logo; nav Home (active) / About /
  Causes / Events / Blog ▾ (Blog Home, Blog Single) / Pages ▾ (Donation,
  Event Details, Elements) / Contact; 12px `#333` links, hover + active
  green `#61c524`) → white hero (left: Playfair h1 "New way to give back",
  lorem, teal 60px circular play button + "Watch our intro video" → youtube
  modal; right: photo + white `.donation-box` overlay, shadow
  `0px 20px 50px 0 rgba(153,153,153,0.2)`: label "Enter Monthly Donation
  Amount", USD select, amount input placeholder "125.00" bg `#f9f9ff` border
  `#ddd`, green square "Donate Now") → "Our Major Causes" (centered serif h2
  - blurb; 3 `.single-cause` cards `border: 1px solid #eee`: photo, title
    21px green-on-hover, lorem, 10px progress bar filled 76% green, stats
    **76% Funded · $7,689 Pledged · 29 Days Remaining**, "View Details" link +
    green "Donate Here" button) → "Experience" stats band (bg `#f9f9ff`, h2 +
    "How your Donation Reach Over Years" subline + blurb; 4 white stat boxes:
    USD 21 M 2015 orange `#f9a22b`, USD 15 M 2016 black, USD 23 M 2017 green
    `#61c524`, USD 25 M 2018 purple `#a978e0` — 36px numbers, year below,
    teal hover effect) → condition section (white, two alternating photo/copy
    slides: `h1` "New way to give back" + 2 lorem paragraphs + checklist with
    teal `#46dbb7` square bullets) → donation banner (full-width photo bg +
    `bg-black/60` overlay, white centered `h1` "Donate to help People Around
    the World" + subtext, `pb-[280px]` for the overlap) → overlapping white
    donation form (`mt-[-170px]`, shadow: USD select + amount input + **One
    Time / Ongoing** radios with the caption "Donate your amount for this
    session only" + green "Donate Now", validation + `role="status"`
    confirmation) → brand strip (5 text wordmarks NOVAPLEX / Vertex / Orbitly
    / Alterra / Boltline) → "Upcoming Events" (centered h2 + blurb; 3
    `#f9f9ff` cards: date "12th September, 2018" + serif title link green on
    hover) → `#04091e` dark navy footer (3 columns: About Us lorem + copyright
    credit line; Newsletter "Stay update with our latest" + `#14192c` email
    input + teal `#46dbb7` "Go" button, validated; Follow Us "Let us be social"
  - 4 social icon links turning teal on hover) + the repo-standard Component
    Dock credit band.
- **Behavior notes:** header fixed/transparent → dark translucent on scroll;
  the original's hero/condition/events owl carousels are recreated in the
  twin as static grids (two alternating condition rows; 3 event cards); the
  video play link opens a youtube-nocookie embed modal (Escape / backdrop /
  X close); the donation forms validate client-side with a success
  confirmation and no page reload; the original's Mailchimp newsletter is a
  client-side validated form here. The original is a multi-page demo; the
  recreation is ONE page with in-page anchor nav.

## Design tokens (extracted from `css/main.css` in the React prep)

- Brand primary: **#61c524** (bright green — `.primary-btn` bg, logo,
  nav hover/active, `.single-cause:hover h3`, `.collection-box
h3.color3`, progress-bar fill, donation input focus border).
- Brand secondary: **#46dbb7** (mint teal — `.collection-box:hover`
  border/effect, `.condition-right li:before` bullets, footer `.click-btn`,
  `.footer-social a:hover i`, owl up-arrow).
- Stat number colors (`.collection-box h3`): color1 **#f9a22b** (orange),
  color2 default black, color3 **#61c524** (green), color4 **#a978e0**
  (purple).
- Fonts: headings h1–h6 **"Playfair Display", sans-serif** 600 color
  `#000000`; body **"Roboto", sans-serif** 16px weight 500 color `#777777`
  line-height 1.625em; section h2 36px, card h3 21px, stat h3 36px, event
  h4 21px, nav links 12px.
- Buttons (`.primary-btn`): bg `#61c524`, white, 14px, weight 500,
  uppercase, padding `0 35px`, line-height 47px, **border-radius 0**;
  hover = transparent bg + green border/text. Small variant (cause cards)
  13px padding `0 30px`. Footer `.click-btn`: bg `#46dbb7`, white, radius
  0, padding `8px 12px`.
- Section backgrounds: hero white; causes white; collection **#f9f9ff**;
  condition white; donation = photo bg + dark overlay, white text; donation
  form white (overlaps banner by -170px); brand white; events white with
  `#f9f9ff` cards; footer **#04091e** (newsletter input bg **#14192c**).
- Section rhythm: `.section-gap` = `padding: 150px 0`; `.section-title` =
  text-center, `padding-bottom: 95px`.
- Cause card progress bar: height 10px, radius 0, track `#fff`, fill
  `#61c524` at 76%.
- `.donation-box`: white, padding 50px, shadow `0px 20px 50px 0
rgba(153,153,153,0.2)`; inner controls bg `#f9f9ff`, border `1px solid
#dddddd`, height 50px, radius 0.
- `.donation-type`: padding 20px, border `1px solid #dddddd`; labels
  Playfair Display 14px bold black.
- `.single-event`: bg `#f9f9ff`, padding `30px 40px`, margin-top 45px.
- Header: fixed, transparent over hero, scrolled `rgba(0,0,0,0.8)`, mobile
  bg `#222222`; links `#333` 12px, active/hover green.
- Imagery: placeholders `https://picsum.photos/seed/altruist-<n>/<w>/<h>`;
  icons from `lucide-react` (Play, X, Leaf, Menu, ChevronDown; check/mail/
  phone/map-pin/calendar as needed) + inline-SVG brand socials; no ColorLib
  assets.

## Requirements

### Requirement: Header

The system SHALL render a fixed header with a logo and the full navigation
menu.

#### Scenario: Header renders on desktop

- **GIVEN** the Altruist app is rendered at a desktop viewport
- **WHEN** the page is displayed
- **THEN** a fixed header SHALL render at the top with a logo ("Altruist"
  wordmark + leaf icon) on the left
- **AND** the menu SHALL list Home, About, Causes, Events, Blog (dropdown:
  Blog Home, Blog Single), Pages (dropdown: Donation, Event Details,
  Elements) and Contact
- **AND** the active link and link hover SHALL use the `#61c524` green
  accent
- **AND** the header SHALL be transparent over the hero and gain a dark
  translucent background (`rgba(0,0,0,0.8)`) once the page is scrolled

#### Scenario: Mobile menu

- **GIVEN** the Altruist app is rendered at a mobile viewport
- **WHEN** the hamburger toggle is activated
- **THEN** a slide-in menu SHALL open with the same links (including the
  Blog and Pages submenus)
- **AND** the toggle SHALL expose `aria-expanded` and the menu SHALL be
  keyboard-operable (close via toggle / Escape)

### Requirement: Hero with donation box

The system SHALL render a white hero split between copy and a photo with an
overlaid donation box.

#### Scenario: Hero renders

- **GIVEN** the Altruist app is rendered
- **WHEN** the hero section is displayed
- **THEN** a white hero SHALL render with a left column containing the
  Playfair Display `h1` "New way to give back", a lorem paragraph, and a
  "Watch our intro video" play link
- **AND** a right column SHALL render a photo with a white `.donation-box`
  overlay (shadow `0px 20px 50px 0 rgba(153,153,153,0.2)`)
- **AND** the box SHALL contain the label "Enter Monthly Donation Amount",
  a USD select, an amount input (placeholder "125.00"), and a green
  square "Donate Now" button

#### Scenario: Video link opens a modal

- **GIVEN** the hero play link is displayed
- **WHEN** the user activates it
- **THEN** a video modal SHALL open (`role="dialog"`, youtube-nocookie
  embed) with Escape / backdrop / X close

#### Scenario: Hero donation box submits

- **GIVEN** the hero donation box is displayed
- **WHEN** the user submits an amount
- **THEN** the form SHALL submit without a page reload and SHALL show a
  `role="status"` success confirmation

### Requirement: Major Causes cards

The system SHALL render a white section with three cause cards showing a
progress bar and stats.

#### Scenario: Cause cards render

- **GIVEN** the Altruist app is rendered
- **WHEN** the Our Major Causes section is displayed
- **THEN** the centered heading "Our Major Causes" with a blurb SHALL
  render
- **AND** three cards SHALL render (each with a `1px #eeeeee` border), each
  with a photo, the title "Help Restoring Uganda's Water Pipelines
  Construction" (21px, green on hover), a lorem paragraph, and a 10px
  progress bar filled 76% in green
- **AND** each card SHALL show the stats 76% Funded, $7,689 Pledged and 29
  Days Remaining
- **AND** each card SHALL render a "View Details" link and a green "Donate
  Here" button

### Requirement: Experience stats band

The system SHALL render a light-grey stats section with four colored
donation totals.

#### Scenario: Stats render

- **GIVEN** the Altruist app is rendered
- **WHEN** the Experience section is displayed
- **THEN** the section SHALL use the `#f9f9ff` background with the heading
  "Experience" and subline "How your Donation Reach Over Years"
- **AND** four white stat boxes SHALL render: USD 21 M (2015), USD 15 M
  (2016), USD 23 M (2017), USD 25 M (2018)
- **AND** the numbers SHALL be 36px and colored — `#f9a22b`, black,
  `#61c524`, `#a978e0` respectively — with the year below
- **AND** hovering a box SHALL apply the teal `#46dbb7` effect

### Requirement: Condition section

The system SHALL render a white section with photos and "New way to give
back" copy with a teal checklist.

#### Scenario: Condition section renders

- **GIVEN** the Altruist app is rendered
- **WHEN** the condition section is displayed
- **THEN** two alternating photo/copy rows SHALL render (the original's
  two-slide owl carousel recreated as a static grid), each with the `h1`
  "New way to give back", two lorem paragraphs, and a checklist with teal
  `#46dbb7` square bullets

### Requirement: Donation banner with form

The system SHALL render a photo-backed donation banner with an overlapping
white donation form.

#### Scenario: Donation banner renders

- **GIVEN** the Altruist app is rendered
- **WHEN** the donation area is displayed
- **THEN** a full-width photo background with a `bg-black/60` overlay SHALL
  render with white text: `h1` "Donate to help People Around the World" and
  a lorem paragraph

#### Scenario: Donation form renders

- **GIVEN** the donation area is displayed
- **WHEN** the overlapping form is shown
- **THEN** a white `.donation-box` SHALL render overlapping the banner's
  bottom edge (~170px)
- **AND** it SHALL contain a USD select, an amount input (placeholder
  "125.00"), and two radio options "One Time" and "Ongoing" with the
  caption "Donate your amount for this session only"
- **AND** a green square "Donate Now" button SHALL submit with a
  `role="status"` success confirmation and no page reload

### Requirement: Brand logo strip

The system SHALL render a row of partner logos.

#### Scenario: Brand logos render

- **GIVEN** the Altruist app is rendered
- **WHEN** the brand section is displayed
- **THEN** five partner logo marks SHALL render (text wordmarks NOVAPLEX /
  Vertex / Orbitly / Alterra / Boltline)

### Requirement: Upcoming Events

The system SHALL render an events section with three date-and-title cards.

#### Scenario: Event cards render

- **GIVEN** the Altruist app is rendered
- **WHEN** the Upcoming Events section is displayed
- **THEN** the centered heading "Upcoming Events" with a blurb SHALL
  render
- **AND** three `#f9f9ff` cards SHALL render, each with the date "12th
  September, 2018" and the title link "Help Restoring Uganda's Water
  Pipelines Construction" (21px, green on hover)

### Requirement: Footer

The system SHALL render a dark navy three-column footer.

#### Scenario: Footer renders

- **GIVEN** the Altruist app is rendered
- **WHEN** the page is scrolled to the bottom
- **THEN** a `#04091e` footer SHALL render with three columns: About Us
  (lorem paragraph + copyright credit line), Newsletter ("Stay update with
  our latest" + `#14192c` email input with a teal `#46dbb7` "Go" button),
  and Follow Us ("Let us be social" + social icon links that turn teal on
  hover)

#### Scenario: Newsletter validates the email

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user submits an invalid email
- **THEN** a per-field error SHALL show and the form SHALL NOT submit
- **AND** submitting a valid email SHALL show a `role="status"` success
  message

### Requirement: Page composition

The system SHALL compose all sections in the original's order in a single
page.

#### Scenario: Full page render

- **GIVEN** the Altruist app is rendered
- **WHEN** the page loads
- **THEN** the sections SHALL appear in order: header → hero (copy +
  photo/donation box) → Major Causes → Experience stats → condition →
  donation banner → donation form → brand logos → Upcoming Events → footer
- **AND** the page metadata title SHALL be "Altruist — Charity & Donation"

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
under `apps/altruist/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the PR; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/altruist/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

1. `index.html` `<title>`/`<meta name="description">` → the `metadata`
   export of `src/app/layout.tsx` (title "Altruist — Charity & Donation";
   description ported with "built with React" → "built with Next.js").
2. `index.html` Playfair Display `600;700` + Roboto `400;500;700`
   `css2?family=` `<link>` + both preconnects → the root layout `<head>`
   (verbatim).
3. Vite `src/index.css` → `src/app/globals.css`: `@import 'tailwindcss'` +
   the conventions-required `@source` lines (`../..` and
   `../../../../packages/ui/src`); the twin's class-based
   `@custom-variant dark` KEPT 1:1 (light-only template, kept for
   shared-ui parity); `@theme` tokens ported 1:1 (accent #61c524,
   accent-dark #54ab1f, teal #46dbb7, ink #000000, body #777777, light
   #f9f9ff, footer #04091e, footer-input #14192c, stat-orange #f9a22b,
   stat-purple #a978e0, Roboto `--font-sans` + Playfair Display
   `--font-display`, `html { scroll-behavior: smooth }`); the font comment
   reworded for the root layout.
4. `main.tsx` / `App.tsx` → `src/app/page.tsx` (server component; the
   twin's `useEffect(document.title)` is dropped — the title lives in
   `metadata` — everything else, including the `flex min-h-screen flex-col
bg-white font-sans text-body` wrapper and the `main flex-1` landmark
   holding all 9 sections in the exact order, is kept 1:1).
5. **`'use client'` on exactly 4 files** — every file that itself uses a
   hook or an event handler: `Header` (scroll listener + dropdowns + mobile
   menu + Escape), `Hero` (video modal state + VideoModal Escape effect),
   `DonationForm` (form state, used by both the hero box and the banner
   box), `Footer` (newsletter state). The other 7 components, `icons`,
   `data`, `lib/forms`, `page` and `layout` stay server components (the
   footer's `new Date().getFullYear()` renders once at build time under
   static export).
6. ui-import swap: `@free-react-templates/ui` → `@free-nextjs-templates/ui`
   (`cn` in Header + CollectionSection, `Button` in CausesSection +
   DonationForm + Footer — the twin's only ui imports).
7. ONE recorded copy delta: the footer line "a free React template, made
   with ❤ in the free-react-templates monorepo" → "a free Next.js template,
   made with ❤ in the free-nextjs-templates monorepo", with a matching
   `Footer.test.tsx` assertion added for the new literal (same guarantee,
   no assertion weakened).
8. `App.test.tsx` → `page.test.tsx` (the `document.title` assertion moves
   out; the 6-id section order + the 3 "New way to give back" h1s + the
   section headings + the 2 "Donate Now" buttons + 2 radios + landmarks
   stay) + `layout.test.tsx` (title / description / Playfair Display +
   Roboto stylesheet / `lang`).
9. App-level `vitest.config.ts` carries the `oxc: { jsx: { runtime:
'automatic' } }` override (the tsconfig's `jsx": "preserve"` would emit
   raw JSX in the test pipeline) — same as every other app here.
10. Plain `<img>` tags (no `next/image`), hash anchors via plain `<a>` (no
    `next/link` needed for same-page anchors), `next.config.mjs` with
    `output: 'export'` + `images.unoptimized`.
11. No react-router, no `import.meta.env`, no Vite plugin, no
    `document.title` effect, no deploy config (Next demo deploy target is
    an open decision — see PIPELINE.md).

## Verification checklist

- [ ] `npx openspec validate --specs` passes.
- [ ] `bash scripts/verify-app.sh altruist` passes: typecheck → lint →
      vitest (100% coverage) → build.
- [ ] Section order matches the original 1:1 (header → hero → causes →
      experience → condition → donation banner → donation form → brand
      logos → events → footer).
- [ ] Design tokens applied: accent `#61c524`, accent-dark `#54ab1f`, teal
      `#46dbb7`, stat colors `#f9a22b` / black / `#61c524` / `#a978e0`,
      body Roboto 16px `#777777`, headings Playfair Display 600 black,
      `bg-light #f9f9ff` (collection + cause-card middle + event cards),
      footer `#04091e` (input `#14192c`), 150px section rhythm with
      95px-padded centered titles.
- [ ] Buttons are square (radius 0) green primary with outline hover;
      footer "Go" button teal.
- [ ] Header: fixed transparent → dark translucent on scroll, leaf + serif
      logo, the 7 nav entries with Blog/Pages dropdowns, mobile slide-in
      menu with `aria-expanded` + Escape close.
- [ ] Hero: split copy/photo, teal 60px play button → dialog modal, white
      donation box with USD select + "125.00" amount + green "Donate Now"
      (zod validation, `role="status"` confirmation).
- [ ] Cause cards: 10px green progress bar at 76%, stats 76% Funded /
      $7,689 Pledged / 29 Days Remaining, "View Details" + "Donate Here".
- [ ] Experience band: 4 stat boxes USD 21/15/23/25 M over 2015–2018 in
      orange/black/green/purple.
- [ ] Condition: two alternating photo/copy rows with the teal-square
      checklist; donation banner photo + `bg-black/60` + white copy;
      overlapping banner form with One Time/Ongoing radios, validation and
      `role="status"` success; brand strip 5 wordmarks; 3 event cards.
- [ ] Footer is `#04091e` with 3 columns, validated newsletter
      (`role="status"` success), socials teal on hover, copyright line with
      the recorded Next.js copy delta, and the repo-standard Component Dock
      credit.
- [ ] `metadata` title and description ported from the twin's index.html
      (React → Next.js in the description) and asserted in
      `layout.test.tsx`.
- [ ] `'use client'` on exactly the 4 hook/handler files listed above; all
      other components, `page` and `layout` stay directive-free.
- [ ] All images are picsum-seeded placeholders (no ColorLib assets).
- [ ] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [ ] No references to ColorLib (name, domain or URL) or the source
      template name in any app file or filename — provenance stays in this
      spec, TEMPLATES.md and the PR.
