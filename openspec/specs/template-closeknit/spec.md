# Template: Closeknit (Social network — private groups product landing)

## Purpose

Closeknit is a single-page subscription landing for a **deliberately small
social network** in the free-nextjs-templates monorepo: a Next.js App Router
recreation of the ColorLib free "Circles" website template design (see
TEMPLATES.md), built under a different name with the monorepo stack: Next.js 16
(App Router, `output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript. The
app ships as **Closeknit** (`apps/closeknit`) — the assigned name from the
React pipeline; the source design's own name is never reused as the app folder,
package or brand.

The whole page argues one idea — posts go to a circle you choose, nothing is
ranked, nothing is public, and there is no advertising business to protect.
Every band is built to _prove_ that claim: a typewriter headline, a four-cell
counter strip, a masonry feed of five invented posts that each name the circle
they went to, six circle cards, four member cards with "in N circles with you",
a privacy band that reads as a spec sheet of defaults, three subscription tiers
with a monthly/yearly switch, three testimonials, five FAQs about what the
product refuses to do, and a blue closing call-to-action.

This app is ported section-for-section from the React pipeline's finished app
at `/root/free-react-templates/apps/closeknit` (layout, copy, colors, fonts,
responsive behaviour), converting its Vite idioms to Next.js App Router
conventions: the Vite `index.html` entry → `app/layout.tsx` + `app/page.tsx`;
`document.title`-style concerns → `metadata` export in `layout.tsx`; plain
anchor links (`#section`) stay `<a>` tags (static export, no router navigation
needed). The stateful components (Header, Hero, CounterBand, People, Pricing,
Testimonials, Faq, Footer, Chrome) are `'use client'`; SectionHead, Wordmark,
Feed, Circles, Privacy and ClosingCta stay server components.

### Naming

The source design is called "Circles"; this recreation ships as **Closeknit**
(`apps/closeknit`, `@free-nextjs-templates/closeknit`) so the app folder,
package and brand never reuse the source name. Provenance (the source name and
its domain) appears only here, in `TEMPLATES.md` and in the commit/PR text.
The noun **circle** — the product's own word for a group, i.e. the band id
`#circles`, the pill label `Circles`, the phrases "in N circles with you" /
"circles created" — is ordinary product vocabulary and is retained; the brand,
the copyright line and every identity string say **Closeknit**.

## Design reference (replication findings)

- **Original:** ColorLib "Circles" — social network website template
  (source: https://colorlib.com/wp/template/circles/).
- **Live preview:** `https://preview.colorlib.com/theme/circles/` was the
  secondary reference; the React pipeline analyzed it first, so this port
  follows the React app as primary reference.
- **Structure (1:1, section order):** chrome (skip link, scroll progress,
  preloader, back-to-top) → sticky Header → Hero → CounterBand → Feed →
  Circles → People → Privacy → Pricing → Testimonials → Faq → ClosingCta →
  Footer → MobileCta → CookieConsent.
- **Design tokens (from the React app's stylesheet, which follows the
  original):**
  - Brand **sky** ramp — `--color-primary-600: #0284c7` (every solid button,
    pricing ring, toggle-fill, progress bar), `primary-700 #0369a1` (hover,
    pill text), `primary-800 #075985` (closing-CTA gradient end),
    `primary-400 #38bdf8` (typewriter gradient end, stars), `primary-50
#f0f9ff` (hero gradient start), `primary-100 #e0f2fe` (eyebrow pills),
    `primary-200 #bae6fd` (badge border), `primary-500 #0ea5e9` (focus
    rings).
  - Second brand hue **fuchsia** — `--color-accent-500: #d946ef` (hearts,
    avatar gradient end), `accent-100 #fae8ff` (feed/people eyebrow grounds),
    `accent-700 #a21caf` (eyebrow text).
  - Grays: body ink `#111827`, band grounds `gray-50 #f9fafb`, borders
    `gray-200`, ledes `gray-600`, footer ground `gray-900`.
  - Radii `.5 / .75 / 1 / 1.5 rem`; shadows `shadow-soft 0 4px 16px -4px
#0000001a` and `shadow-soft-lg 0 12px 32px -8px #00000024`.
  - Fonts: **"Manrope"** (300–800) via Google Fonts `<link>` in
    `layout.tsx`'s `<head>` (React 19 hoists them — verified in
    `out/index.html`); `next/font` avoided because its bundler-only loader
    does not run under vitest.
- **Confirmed copy (from the React app):** badge "No public feed. No follower
  count. No algorithm."; h1 "Share with the people" + typewriter ("you
  actually meant" / "who were there" / "who will care"); hero stats
  `9 avg / 0 / 100% / 2.8k`; counters `9 avg / 100% / 0 / 31 sec`; feed
  heading "Everything, in the order it happened" with five posts (Léa Moreau /
  Idris Bello / Hana Petrova / Marcus Reid / Nour Haddad); circles heading "A
  circle for each part of your life" (Sunday Climbers, Flat 3B, Book Club,
  Extended Family, Allotment Plot 14, Old Course Mates); people heading "Real
  connections, not a follower count"; privacy heading "The settings other
  networks bury" (six defaults + call-out); pricing "You are the customer, so
  there is a price" (Free $0 / Member $5 / Family $12, Monthly/Yearly switch,
  Save 20%); testimonials "Smaller turned out to be the feature"; FAQ "The
  things people check first" (five exclusive rows); closing CTA "Start with one
  circle"; footer columns Product / Company / Support + "Stay Updated"
  newsletter.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/closeknit-<n>/<w>/<h>`); icons → lucide-react; the
  wordmark → three inline circles drawn in JSX (no SVG copied); the demo
  video → a locally drawn placeholder panel (modal mechanics kept); cookie
  strip state lives in component state (no storage key); light-only (the
  source's dark palette dropped, house convention).

Closeknit lives in `apps/closeknit` and uses shared utilities from
`packages/ui` (`cn`).

## Requirements

### Requirement: Page chrome

The system SHALL render a skip link as the first focusable element, a 2 px top
scroll-progress bar, a preloader overlay that never blocks a ready document,
and a 48 px back-to-top control that appears past 300 px.

#### Scenario: Visitor loads the page

- **GIVEN** the page is loading
- **WHEN** the document reaches `readyState === "complete"` (or the `load`
  event fires)
- **THEN** the overlay SHALL be gone and the content behind it interactive
- **AND** no overlay SHALL be left at `opacity: 1` when JavaScript is
  unavailable (the static export prerenders without it)

#### Scenario: Visitor scrolls

- **GIVEN** the page is at the top
- **WHEN** the visitor scrolls past 300 px
- **THEN** the progress bar width SHALL equal
  `scrollY / (scrollHeight - innerHeight)` as a percentage
- **AND** the back-to-top control SHALL become visible and return the page to
  the top when activated

### Requirement: Header and navigation

The system SHALL render a sticky translucent header carrying the wordmark,
eight navigation items and one solid CTA, collapsing to a disclosure below
`lg`. The header SHALL gain a shadow past 50 px of scroll, and the in-page
nav item for the band in view SHALL be emphasised.

#### Scenario: Visitor navigates from the header

- **GIVEN** the header is rendered
- **WHEN** the header is inspected
- **THEN** it SHALL be a `banner` landmark containing a navigation landmark
  with eight links — `Feed`, `Circles`, `People`, `Privacy`, `About`,
  `Plans`, `Blog`, `Contact`
- **AND** each link SHALL target an id that exists on the page

#### Scenario: Visitor opens the mobile navigation

- **GIVEN** the header is rendered below `lg`
- **WHEN** the visitor activates the menu control
- **THEN** the control SHALL report `aria-expanded="true"` and the panel
  SHALL list the same eight links and the CTA
- **AND** activating it again, following a link, or pressing `Escape` SHALL
  close the panel

#### Scenario: Visitor scrolls a band into view

- **GIVEN** the `circles` band is scrolled into the middle of the viewport
- **WHEN** the observer fires
- **THEN** exactly one nav item SHALL carry `aria-current="page"`
- **AND** the header SHALL add its shadow only once `scrollY > 50`

### Requirement: Hero

The system SHALL render a centre-aligned gradient hero whose badge, `h1`,
lede, three controls, four statistics and framed figure follow the reference
order. The `h1`'s second line SHALL cycle through three phrases on a 3 s
interval and SHALL NOT animate under `prefers-reduced-motion: reduce`.

#### Scenario: Visitor lands on the page

- **GIVEN** the page has loaded
- **WHEN** the hero is in view
- **THEN** the `h1` SHALL be the only level-1 heading, reading
  `Share with the people` followed by the active typewriter phrase
- **AND** the phrase SHALL be real text painted with the
  `#0284c7 → #38bdf8` gradient clipped to the glyphs

#### Scenario: The typewriter cycles

- **GIVEN** the hero has been visible for three seconds
- **WHEN** the interval fires
- **THEN** the phrase SHALL become the next of `you actually meant` →
  `who were there` → `who will care` and wrap back to the first
- **AND** under `prefers-reduced-motion: reduce` the phrase SHALL stay
  `you actually meant` for the whole session

#### Scenario: Visitor opens the demo panel

- **GIVEN** the hero is in view
- **WHEN** the visitor activates `Watch Demo`
- **THEN** a modal panel SHALL open, lock body scroll and close on `Escape`,
  its close control, or its backdrop
- **AND** it SHALL render a locally drawn placeholder, not an external video

### Requirement: Counter band

The system SHALL render a bordered `gray-50` band of four counters that
animate from zero to `9`, `100%`, `0` and `31 sec` when the band enters the
viewport (threshold 0.5), leaving the exact final string in the DOM.

#### Scenario: Visitor scrolls the band into view

- **GIVEN** the band is below the fold and the counters show `0`
- **WHEN** the band becomes half visible
- **THEN** each counter SHALL run once for ~2 s and settle on `9`, `100%`,
  `0`, `31 sec`
- **AND** the labels SHALL read `Average circle size`, `Chronological feed`,
  `Ads, ever`, `Median export time` in that order

#### Scenario: Reduced-motion visitor loads the page

- **GIVEN** `prefers-reduced-motion: reduce` matches
- **WHEN** the band is reached
- **THEN** the final values SHALL render immediately with no animation frame
  loop

### Requirement: Feed band (masonry)

The system SHALL render five invented posts in a one-column list that becomes
a two-column masonry at `sm`, each post an article with initials avatar,
author, the circle it was posted to, a timestamp, an optional `Photo`/`Poll`
badge, body copy, an optional 4:3 image, and a footer with a heart count and a
comment count.

#### Scenario: Visitor reads the feed

- **GIVEN** the feed band is in view
- **WHEN** the visitor counts the posts
- **THEN** exactly five articles SHALL render in the reference order with
  heart/comment counts `24/7`, `5/11`, `18/22`, `12/4`, `63/29`
- **AND** every article SHALL name its circle inside its meta line

#### Scenario: Visitor reads a post image

- **GIVEN** a post carries an image
- **WHEN** the image is read by assistive technology
- **THEN** it SHALL be marked decorative (`alt=""`)
- **AND** the image SHALL be a deterministic placeholder, never the source
  photograph

### Requirement: Circles band

The system SHALL render six circle cards in one column, two at `sm` and three
at `lg`, each with a 128 px image, a white `Private` or `Invite only` pill
over it, the circle name, a blurb, and a hairline footer pairing the member
count with an activity string.

#### Scenario: Visitor browses the circles

- **GIVEN** the circles band is in view
- **WHEN** the visitor reads the cards
- **THEN** six cards SHALL render in the reference order (Sunday Climbers /
  Flat 3B / Book Club / Extended Family / Allotment Plot 14 / Old Course
  Mates) with their access pills, member counts and activity strings
- **AND** each card SHALL be one keyboard-reachable link target resolving to
  `#circles`

### Requirement: People band

The system SHALL render four member cards in one column, two at `sm` and four
at `lg`, each with a 64 px gradient initials avatar, name, `@handle`, blurb,
circle chips, an "In N circles with you" line and a full-width `Follow`
button that toggles to `Following` locally.

#### Scenario: Visitor reads a member card

- **GIVEN** the people band is in view
- **WHEN** the visitor reads the first card
- **THEN** it SHALL show `LM`, `Léa Moreau`, `@lea`, the chips
  `Sunday Climbers` and `Book Club`, `In 2 circles with you`, and a `Follow`
  control
- **AND** no follower count, friend count or popularity number SHALL appear
  anywhere

#### Scenario: Visitor follows a member

- **GIVEN** a `Follow` button is idle
- **WHEN** the visitor activates it
- **THEN** it SHALL report `aria-pressed="true"` as `Following` without
  navigating
- **AND** activating it again SHALL return it to `Follow`

### Requirement: Privacy band

The system SHALL render six privacy defaults in a one-column list that becomes
two at `sm`, each with a static switch glyph whose accessible name mirrors the
status line, a title, an explanation and a status line, followed by a
bordered call-out explaining why no targeted advertising exists.

#### Scenario: Visitor audits the defaults

- **GIVEN** the privacy band is in view
- **WHEN** the visitor reads the six items
- **THEN** they SHALL appear in the reference order with statuses
  `On by default` ×3, `Permanently off`, `Off by default`, `Always available`
- **AND** each switch glyph SHALL expose `role="img"` named by its status —
  never a focusable control

### Requirement: Pricing band with a billing switch

The system SHALL render three tiers with a `role="switch"` control that
toggles monthly/yearly pricing, rewriting each price and swapping the billing
note. Tiers SHALL be `Free $0`, `Member $5` (featured, `Most Popular` ribbon,
2 px brand ring) and `Family $12`, each with five features where included
items carry a brand `✓` and excluded items a grey `×`.

#### Scenario: Visitor toggles to yearly billing

- **GIVEN** the switch is off and the prices read `$0`, `$5`, `$12`
- **WHEN** the visitor activates the switch
- **THEN** it SHALL report `aria-checked="true"` and the prices SHALL read
  `$0`, `$50`, `$120`
- **AND** each card's note SHALL switch from `Billed monthly` to
  `Billed annually ($0/year)`, `($50/year)`, `($120/year)`
- **AND** the switch SHALL return to monthly with the same control

#### Scenario: Visitor reads the Free tier

- **GIVEN** the pricing band is in view
- **WHEN** the visitor reads the first tier
- **THEN** it SHALL list five features in order — `Up to 3 circles`,
  `Unlimited posts and photos`, `Full privacy controls` (included) then
  `Unlimited circles`, `Original-quality photo storage` (excluded, grey `×`)
- **AND** its CTA SHALL read `Start free`

### Requirement: Testimonials carousel

The system SHALL render a three-card carousel of quotations with five stars,
an initial disc, a name and a role, showing three cards at `lg`, two at `sm`
and one below, with dot controls, prev/next discs from `sm`, a 5 s autoplay
and pause-on-hover, and no autoplay under reduced motion.

#### Scenario: Visitor advances the carousel

- **GIVEN** three cards fill a desktop viewport
- **WHEN** the visitor inspects the controls
- **THEN** the arrows and dots SHALL NOT render (there is no second position)
- **AND** below `lg` the same controls SHALL advance by one card and the
  active dot SHALL widen

#### Scenario: Visitor reads a quote with assistive technology

- **GIVEN** a testimonial card is in view
- **WHEN** it is read
- **THEN** the five stars SHALL be exposed as one labelled rating
- **AND** the initial SHALL be `aria-hidden` with the name and role as text

### Requirement: FAQ band (exclusive accordion)

The system SHALL render five hairline-divided questions, each a button
reporting its expanded state with a `+` disc that rotates 45° when open.
Opening a question SHALL close any other open question.

#### Scenario: Visitor opens a second question

- **GIVEN** all five rows are collapsed
- **WHEN** the visitor activates the second row
- **THEN** its answer SHALL be visible with `aria-expanded="true"`
- **AND** activating a third row SHALL collapse the second

#### Scenario: Visitor closes a question

- **GIVEN** a row is open
- **WHEN** the visitor activates it again
- **THEN** it SHALL collapse and the disc SHALL return to `+`
- **AND** every row SHALL stay keyboard reachable with a visible focus ring

### Requirement: Closing call-out and footer

The system SHALL render a full-bleed gradient call-out (`#0284c7 →
#075985`) with a white heading, one line of copy, a white solid CTA and a
2 px white/30 outline CTA, followed by a `gray-900` footer with a brand
column, three link columns, a newsletter field with inline validation, a legal
bar and a dismissible cookie strip. The footer SHALL link
`https://www.componentdock.com/` labelled "Component Dock".

#### Scenario: Visitor follows the closing call-out

- **GIVEN** the call-out is in view
- **WHEN** the visitor reads it
- **THEN** the heading SHALL be `Start with one circle` and both controls
  SHALL be well-formed in-page links (`#pricing`, `#privacy`)

#### Scenario: Visitor subscribes to the newsletter

- **GIVEN** the footer is in view
- **WHEN** the visitor submits an empty or malformed address
- **THEN** validation SHALL block the submit and an inline message SHALL name
  the problem
- **AND** a valid address SHALL show an inline confirmation without a page
  reload or a network request

#### Scenario: Visitor dismisses the cookie strip

- **GIVEN** the strip is visible after its 1.5 s delay
- **WHEN** the visitor activates `Decline` or `Accept All`
- **THEN** the strip SHALL leave the document and not return during the
  session
- **AND** the choice SHALL live in component state, not a made-up storage key

#### Scenario: Visitor follows the marketplace credit

- **GIVEN** the footer legal bar is in view
- **WHEN** the visitor reads it
- **THEN** it SHALL render the copyright line, `Privacy Policy`,
  `Terms of Service`, `Style Guide` and the `Component Dock` link to
  `https://www.componentdock.com/`

### Requirement: Mobile action bar

The system SHALL render a fixed bottom action bar below `lg` with two equal
controls: a secondary `Call Now` (`tel:5035550142`, digits only) and a
primary link into the closing call-out.

#### Scenario: Visitor on a phone reaches the bar

- **GIVEN** the viewport is below `lg`
- **WHEN** the bar is inspected
- **THEN** both controls SHALL be at least 44 px tall and the phone control
  SHALL be a well-formed `tel:` URI

### Requirement: Page composition and metadata

The system SHALL compose all bands into a single page with `banner`, `main`
(`#main-content`) and `contentinfo` landmarks, exactly one `h1`, sequential
`h2` headings, and a `metadata` export carrying the document title.

#### Scenario: Full page render

- **GIVEN** the Closeknit app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Header in the banner landmark, all
  bands in the main landmark, and the Footer in the contentinfo landmark
- **AND** the metadata title SHALL be `Closeknit — Social Network Website
Template`

### Requirement: Accessibility and provenance

The app SHALL provide one `banner`, one `main`, one `contentinfo`, exactly one
`h1`, labelled controls, visible focus rings (`2px #0ea5e9`), and
`aria-expanded` / `aria-checked` states that mirror what is visible. Every
animation SHALL resolve to visible content under
`prefers-reduced-motion: reduce`. No asset, stylesheet or font file SHALL be
copied from the reference.

#### Scenario: Assistive technology reads the page

- **GIVEN** the page is loaded
- **WHEN** the landmark and heading structure is read
- **THEN** exactly one `banner`, one `main`, one `contentinfo` and one `h1`
  SHALL exist
- **AND** the band headings SHALL appear as `h2` in DOM order

#### Scenario: Reduced-motion visitor browses

- **GIVEN** `prefers-reduced-motion: reduce` matches
- **WHEN** the page renders and is scrolled end to end
- **THEN** nothing SHALL be left at `opacity: 0`, the typewriter SHALL NOT
  cycle, the counters SHALL show final values, and the carousel SHALL NOT
  autoplay

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/closeknit/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or
the source template's name as a brand — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead. The common
noun **circle** / the `#circles` anchor is product vocabulary and is allowed.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/closeknit/` is inspected (excluding build
  output)
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Page chrome — skip link, scroll-progress bar, non-blocking preloader, back-to-top past 300 px
- [x] Header — banner with eight nav links targeting real ids, mobile disclosure with `aria-expanded`, shadow past 50 px, `aria-current` on the band in view
- [x] Hero — only h1, badge, lede, three controls, four stats, framed figure; typewriter cycles every 3 s and is inert under reduced motion
- [x] Counter band — four counters settle on `9`, `100%`, `0`, `31 sec`
- [x] Feed — five posts in a `columns-1 sm:columns-2` masonry in the reference order with heart/comment counts
- [x] Circles — six cards with access pills, member counts and activity strings, one link target each
- [x] People — four cards with gradient avatars, chips, `In N circles with you`, toggleable `Follow`
- [x] Privacy — six items with `role="img"` switches named by their status lines plus the bordered call-out
- [x] Pricing — three tiers, `role="switch"` rewriting `$0/$5/$12` ↔ `$0/$50/$120` and the notes, featured ring on Member
- [x] Testimonials — three quotes with one labelled 5-star rating each, dots/arrows only below `lg`, autoplay paused on hover
- [x] FAQ — five rows, exclusive expansion, `aria-expanded` toggles, disc rotates 45°
- [x] Closing CTA — gradient band with white solid + 2 px outline in-page links
- [x] Footer — brand column, three link columns, newsletter with inline validation, legal bar, cookie strip dismisses into state
- [x] Mobile action bar — digits-only `tel:` and an in-page primary link below `lg`
- [x] Page composition — `metadata` title "Closeknit — Social Network Website Template", one banner/main/contentinfo/h1, h2s in DOM order
- [x] `bash scripts/verify-app.sh closeknit` green (tsc, eslint, 100% coverage, static export)
