# Template: Veranda (Community — membership landing page for a build-in-public community)

## Purpose

Veranda is a single-page subscription landing for a **moderated community that
sells belonging, not software**, in the free-nextjs-templates monorepo: a
Next.js App Router recreation of the ColorLib free "Commons" website template
design (see TEMPLATES.md), built under a different name with the monorepo
stack: Next.js 16 (App Router, `output: 'export'`) + React 19 + Tailwind CSS 4

- TypeScript. The app ships as **Veranda** (`apps/veranda`) — the assigned name
  from the React pipeline; the source design's own name is never reused as the
  app folder, package or brand.

The page is built on one promise it keeps repeating in different shapes:
_every discussion is public to read, membership is what pays the moderators_ —
so the whole argument is **transparency about what the money buys**. A
typewriter headline rotates three phrasings of the same idea inside an indigo
gradient, four counters prove the room is busy, six channel cards name the
rooms and their cultures, a five-row discussion list shows the actual product
(threads with votes, tags, answered marks and reply counts), three spotlight
members prove contribution is measured in helpful answers, four dated event
cards show the calendar is real, three tiers with a monthly/yearly switch price
the membership in public, three testimonials, five FAQ rows about what the
product refuses to do, and a full-bleed indigo closing band over a near-black
four-block footer.

This app is ported section-for-section from the React pipeline's finished app
at `/root/free-react-templates/apps/veranda` (layout, copy, colors, fonts,
responsive behaviour), converting its Vite idioms to Next.js App Router
conventions: the Vite `index.html` entry → `app/layout.tsx` + `app/page.tsx`;
`document.title` concerns → the `metadata` export in `layout.tsx`; the
`App` component's cookie state → the client `BottomBars` component; plain
anchor links (`#section`) stay `<a>` tags (static export, no router navigation
needed). The stateful components (`Chrome`, `ScrollProgress`, `Preloader`,
`BackToTop`, `Header`, `Hero`, `VideoModal`, `CounterBand`, `Pricing`,
`Testimonials`, `Faq`, `Footer`, `Reveal`) are `'use client'`;
`MobileCta`, `CookieStrip`, `Channels`, `Discussions`, `Members`, `Events`,
`ClosingCta`, `SectionHead` and `Wordmark` stay server components (they render
the client `Reveal` with server-created children, which React Server
Components pass straight through).

### Naming

The source design is called "Commons"; this recreation ships as **Veranda**
(`apps/veranda`, `@free-nextjs-templates/veranda`) so the app folder, package
and brand never reuse the source name. Provenance (the source name and its
domain) appears only here, in `TEMPLATES.md` and in the commit/PR text. The
noun **community** — the product's own word, i.e. the band copy "Join the
Community", "the community is working through today" — is ordinary product
vocabulary and is retained; the brand, the copyright line and every identity
string say **Veranda**.

## Design reference (replication findings)

- **Original:** ColorLib "Commons" — community website template
  (source: https://colorlib.com/wp/template/commons/).
- **Live preview:** `https://preview.colorlib.com/theme/commons/` was the
  secondary reference; the React pipeline analyzed it first, so this port
  follows the React app as primary reference.
- **Structure (1:1, section order):** chrome (skip link, scroll progress,
  preloader) → sticky Header → Hero → CounterBand → Channels → Discussions →
  Members → Events → Pricing → Testimonials → Faq → ClosingCta → Footer →
  fixed bottom surfaces (MobileCta, CookieStrip, BackToTop).
- **Design tokens (from the React app's stylesheet, which follows the
  original):**
  - Brand **indigo** ramp — `--color-primary-600: #4f46e5` (every solid
    button, scroll-progress bar, preloader arc, date tiles, `Most Popular`
    pill, `ring-2` on that tier, back-to-top disc), `primary-700 #4338ca`
    (hover, eyebrow text), `primary-800 #3730a3` (closing-band gradient end),
    `primary-400 #818cf8` (text-gradient end, stars), `primary-50 #eef2ff`
    (hero gradient start, pill grounds), `primary-100 #e0e7ff` (eyebrow
    grounds), `primary-200 #c7d2fe` (badge border, hero blob), `primary-500
#6366f1` (badge dot, avatar gradient start).
  - Counter-colour **rose** — `--color-accent-50: #fff1f2` (`Live now` /
    `Events` / badge pills), `accent-100 #ffe4e6` (accent channel tiles),
    `accent-500 #f43f5e` (avatar gradient end), `accent-700 #be123c`
    (accent eyebrow text).
  - Grays: body ink `#4b5563` on white, band grounds `gray-50 #f9fafb`,
    borders `gray-200`, ledes `gray-600`, footer ground `gray-900 #111827`.
  - Status: emerald `Answered` chip, green `Save 20%` chip (Tailwind
    defaults, as in the React app).
  - Radii `.5 / .75 / 1 rem`; shadow `shadow-soft 0 4px 16px -4px #0000001a`.
- **Typography:** one face for the whole page — **Outfit** 300/400/500/600/
  700/800, loaded from Google Fonts via `<link>` tags in `layout.tsx`'s
  `<head>` (React 19 hoists them into the head during SSR — verified present in
  `out/index.html`). `next/font` is avoided because its bundler-only loader
  does not run under vitest. `tabular-nums` on every number.
- **Custom utilities** (in `globals.css`): `.btn` / `.btn-primary` /
  `.btn-secondary`, `.nav-active`, `.text-gradient` (`#4f46e5 → #818cf8`,
  `background-clip: text`), `.animate-hero-float` / `-reverse` (8 s / 10 s),
  `.animate-phrase-swap` (300 ms fade-and-rise), `.animate-slide-up`.

## Requirements

### Requirement 1: Page chrome (skip link, scroll progress, preloader, back to top, cookie strip, sticky mobile CTA)

The app SHALL render a skip link as the first focusable element, a 2 px
scroll-progress bar under the sticky header, a 48 px back-to-top disc that
appears past 300 px, a cookie strip that slides up 1.5 s after load and
dismisses into component state, and a two-button sticky action bar that is
visible only below `lg` and hidden while the cookie strip owns the bottom of
the screen. The preloader overlay SHALL NOT be present in the shipped static
HTML.

#### Scenario: Visitor loads the page

- **GIVEN** the static export has loaded
- **WHEN** the page is inspected before the document reports `complete`
- **THEN** the white overlay with the 40 px indigo-topped spinner is rendered
  only client-side while `document.readyState` is not `complete`
- **AND** the shipped HTML carries no overlay (the preloader's server snapshot
  is "loaded"), so a visitor with JavaScript disabled reads the page directly

#### Scenario: Visitor scrolls

- **GIVEN** the page is at the top
- **WHEN** the visitor scrolls past 300 px
- **THEN** the progress bar's width equals `scrollY / (scrollHeight - innerHeight)`
  as a percentage, clamped to 100
- **AND** the back-to-top disc fades in (`opacity 1`) and returns the page to
  the top when activated
- **AND** below 300 px it is `opacity: 0` with `pointer-events: none`

#### Scenario: Visitor answers the cookie strip

- **GIVEN** 1.5 s have passed since mount
- **WHEN** the strip is visible and either `Decline` or `Accept All` is
  activated
- **THEN** the strip leaves the document and the choice is held in component
  state (no invented storage key)
- **AND** the strip is a `role="dialog"` with an accessible name

#### Scenario: Visitor on a phone with the cookie strip up

- **GIVEN** the viewport is below `lg` and the cookie strip is visible
- **WHEN** the page is inspected
- **THEN** the sticky action bar is not mounted, so the two fixed bottom
  surfaces never overlap
- **AND** once the strip is dismissed the bar returns with its two controls
  (`Read the threads` → discussions band, `Join the Community` → pricing band)

### Requirement 2: Header and mobile disclosure

The app SHALL render a sticky translucent header with **nine** navigation
labels at `lg` and a disclosure menu below `lg`.

#### Scenario: Visitor inspects the header at desktop width

- **GIVEN** the page is rendered at ≥1024 px
- **WHEN** the header is inspected
- **THEN** it reads the wordmark, then `About`, `Channels`, `Discussions`,
  `Events`, `Members`, `Membership`, `Guidelines`, `Blog`, `Contact`, and the
  solid `Join the Community`
- **AND** it is `position: sticky`, `top: 0`, `z-50`, `bg-white/80` with
  `backdrop-blur-lg`, 64 px tall rising to 80 px at `lg`, and gains `shadow-lg`
  only once `scrollY > 50`

#### Scenario: Visitor opens the mobile menu

- **GIVEN** the viewport is below `lg`
- **WHEN** the visitor activates the menu control
- **THEN** the control reports `aria-expanded="true"`, its glyph swaps to a
  close icon, and the panel lists the same nine links as full-width rows plus
  a `Join the Community` button
- **AND** activating a link or the button again closes the panel

#### Scenario: Visitor scrolls through the page

- **GIVEN** the header is rendered at a desktop width
- **WHEN** each of `Channels`, `Discussions`, `Members` and `Events` passes the
  upper third of the viewport
- **THEN** the matching nav link carries `.nav-active` and
  `aria-current="true"`
- **AND** `About`, `Membership`, `Guidelines`, `Blog` and `Contact` never take
  the active style, because their targets are not spy bands on this page

### Requirement 3: Hero

The app SHALL render the gradient hero with the pulsing badge, the two-line
`h1` whose second line is gradient-filled and typed, three controls, the
four-stat row and the single photograph, in the reference order.

#### Scenario: Visitor lands on the page

- **GIVEN** the page has loaded
- **WHEN** the hero is in view
- **THEN** the ground runs from `#eef2ff` at the top to white, with two blurred
  blobs that drift (`8s` and `10s` float animations) and follow the scroll
  (`0.15` and `-0.1` factors)
- **AND** the badge pill reads `14,000 builders, one front porch` with a
  pulsing `primary-500` dot
- **AND** the only `h1` is `Every good idea starts` in `gray-900` followed by
  a line break and a `text-gradient` span

#### Scenario: Visitor waits on the hero

- **GIVEN** the hero is visible and the visitor has no reduced-motion
  preference
- **WHEN** 3 seconds pass
- **THEN** the gradient span swaps to the next of the three phrases
  (`as a conversation`, `as a half-formed question`, `with someone else's
reply`) with a 300 ms fade-and-rise, and keeps cycling
- **AND** the first phrase is the one present in the markup, so a visitor with
  JavaScript disabled reads a complete sentence
- **AND** under `prefers-reduced-motion: reduce` the phrase stays fixed

#### Scenario: Visitor uses the hero controls

- **GIVEN** the hero is in view
- **WHEN** the three controls are inspected
- **THEN** the solid control reads `Join the Community` with a right arrow and
  targets the pricing band, the ghost control reads `Browse Discussions` and
  targets the discussions band
- **AND** the third control is a 48 px circular play disc labelled
  `Watch Demo` that opens the video modal (Requirement 4)

#### Scenario: Visitor reads the hero proof row

- **GIVEN** the hero is in view
- **WHEN** the stat row is inspected
- **THEN** it reads `14.2k Members`, `38 Channels`, `1.4k Posts a week`,
  `92% Questions answered` in `text-3xl lg:text-4xl gray-900` with
  `text-sm gray-600` labels, in a `grid-cols-2 sm:grid-cols-4` over a
  `border-t border-gray-200 pt-10`
- **AND** the photograph below it is `rounded-2xl` with
  `shadow-2xl ring-1 ring-gray-200`, uses a seeded placeholder image
  (`https://picsum.photos/seed/veranda-1/1600/900`) and carries descriptive
  alt text

### Requirement 4: Video modal

The app SHALL open an accessible modal from the `Watch Demo` control and close
it on the close button, a backdrop click or `Escape`.

#### Scenario: Visitor opens and closes the demo

- **GIVEN** the hero is in view
- **WHEN** `Watch Demo` is activated
- **THEN** a `fixed inset-0` overlay at `bg-black/80` with `backdrop-blur`
  fades in containing a 16:9 video frame and a close control above its
  top-right corner
- **AND** `Escape`, the close control, and a backdrop click each dismiss it,
  returning focus to the `Watch Demo` button
- **AND** the modal points at the recreation's own demo source, never at the
  reference's placeholder embed id, and no third-party request is made before
  the modal opens (the iframe is mounted only while open)

### Requirement 5: Counter band

The app SHALL render four counters that animate once when half-visible and
land on the exact literal values from the reference, including the one value
that is not a number.

#### Scenario: Visitor scrolls the counter band into view

- **GIVEN** the counter band is below the fold and the visitor has no
  reduced-motion preference
- **WHEN** it reaches 50 % visibility
- **THEN** each counter animates from `0` over 2,000 ms with a cubic ease-out
  and settles on `14,200`, `92%`, `< 3h` and `240`
- **AND** `92%` keeps its percent sign while counting and `< 3h` is written as
  its literal string on the final frame (the `3` is what animates)
- **AND** each number is `text-4xl lg:text-5xl font-bold primary-600` with a
  `text-sm font-medium` `gray-600` label beneath and `tabular-nums`

#### Scenario: A returning visitor scrolls back up

- **GIVEN** the counters have finished
- **WHEN** the band leaves and re-enters the viewport
- **THEN** the animation does not restart (the observer disconnects after the
  first intersection)
- **AND** the markup ships the settled literal, so the values are readable
  with JavaScript disabled or under reduced motion, and the band renders its
  final strings even when the environment has no `IntersectionObserver`

### Requirement 6: Channels

The app SHALL render six channel cards with the reference's glyph-and-colour
rhythm and its two numbers per card.

#### Scenario: Visitor scans the channels

- **GIVEN** the channels band is in view
- **WHEN** the cards are inspected
- **THEN** they appear in this order — `Design Critique` (`◇`, primary), `Show
& Tell` (`◈`, accent), `Ask the Room` (`?`, primary), `Hiring & Gigs`
  (`◆`, neutral), `Reading Group` (`❋`, accent), `Off Topic` (`◉`, neutral) —
  in `gap-5 sm:grid-cols-2 lg:grid-cols-3`
- **AND** each card is `rounded-2xl border border-gray-200 bg-white p-6` and
  lifts on hover
- **AND** each carries a blurb and a `border-t` footer reading `<members>
members` and `<posts> posts/wk`, both `tabular-nums` with the unit in
  `gray-500`
- **AND** the eyebrow pill reads `Channels` and the heading reads `Find the
room where your problem is normal`

### Requirement 7: Discussions

The app SHALL render five thread rows in one bordered list, each with a vote
count, a channel tag, an optional answered mark, a title, an author and a
reply/time meta line.

#### Scenario: Visitor reads the thread list

- **GIVEN** the discussions band is in view
- **WHEN** the list is inspected
- **THEN** the rows are, in order: `128` · `Ask the Room` · Answered · `How do
you price a redesign when the client has no brief?` · NF Nadia Ferreira · 34
  replies · 2 hours ago; `214` · `Show & Tell` · `Six months of building in
public — what actually moved the needle` · TL Tomas Lindqvist · 61 replies ·
  5 hours ago; `76` · `Design Critique` · Answered · `Critique wanted:
onboarding flow for a two-sided marketplace` · PR Priya Raman · 18 replies ·
  Yesterday; `143` · `Off Topic` · `Is anyone else finding async standups
worse than the meeting?` · DW Dan Whitfield · 92 replies · Yesterday; `88` ·
  `Hiring & Gigs` · Answered · `Contract template for a three-month retainer —
what am I missing?` · Amara Osei · 27 replies · 2 days ago
- **AND** the three rows with `Answered` carry the emerald tick chip and the
  other two do not
- **AND** every row is `p-5 sm:p-6` inside one `rounded-2xl border` list,
  separated by `border-t border-gray-100` on rows 2–5, and the vote column is
  `aria-hidden` decoration whose number is also stated in the row's
  accessible name
- **AND** the band's eyebrow is the accent pill `Live now`, the heading is
  `What the community is working through today`, and the `See all
discussions` control is a `.btn-secondary`

### Requirement 8: Member spotlight

The app SHALL render three member figures with gradient initial discs,
verbatim-scale quotes, an answer count and a role badge where the reference
has one.

#### Scenario: Visitor reads the spotlight

- **GIVEN** the members band is in view
- **WHEN** the three figures are inspected
- **THEN** they are `Priya Raman` (Product designer, Bangalore — 312 helpful
  answers, `Top contributor`), `Tomas Lindqvist` (Indie founder, Malmö — 198
  helpful answers, `Channel moderator`), `Amara Osei` (Freelance developer,
  Accra — 147 helpful answers, no badge)
- **AND** each is a `<figure>` with a 48 px `rounded-full bg-gradient-to-br
from-primary-500 to-accent-500` initials disc, a `<blockquote>` at
  `text-sm leading-relaxed`, and a `border-t` footer with the count in
  `tabular-nums` and the badge in an `accent-50`/`accent-700` pill
- **AND** the band is `md:grid-cols-3` and the eyebrow reads `Member spotlight`

### Requirement 9: Events

The app SHALL render four dated event cards with a date tile, an event type, a
time-and-host line and a seat chip.

#### Scenario: Visitor checks the calendar

- **GIVEN** the events band is in view
- **WHEN** the four cards are inspected
- **THEN** they read `12 Mar` · `Critique session` · `Portfolio teardown, live
and unedited` · `18:00 GMT · 90 min · hosted by Design Critique moderators`
  · `12 of 40 seats left`; `19 Mar` · `Member talk` · `How we priced
ourselves out of a bad market` · `16:00 GMT · 45 min · hosted by Tomas
Lindqvist` · `Open to all members`; `26 Mar` · `Reading group` · `Reading
group — Working in Public, chapters 4–6` · `19:00 GMT · 60 min · hosted by
Reading Group channel` · `8 of 25 seats left`; `02 Apr` · `Open session` ·
  `Office hours with the moderator team` · `15:00 GMT · 60 min · hosted by
the moderator team` · `Drop in any time`
- **AND** each date tile is a 64 px `rounded-xl bg-primary-600 text-white`
  square with the day in `text-xl font-bold tabular-nums` over a
  `text-[10px] uppercase tracking-wider` month
- **AND** the seat chip is `rounded-md bg-gray-100 px-2 py-0.5 text-xs
font-medium text-gray-600`
- **AND** the band ends with a centred `.btn-primary` `View the full calendar`
  and the eyebrow reads `Events` in the accent pill

### Requirement 10: Pricing and the billing switch

The app SHALL render three tiers with a `role="switch"` monthly/yearly control
that rewrites every price and every billing note without a reload.

#### Scenario: Visitor inspects the default (monthly) state

- **GIVEN** the pricing band is in view
- **WHEN** it is inspected before any interaction
- **THEN** `Reader` reads `$0` `/month` with `Billed monthly`, a `gray-50`
  ground and a `bg-gray-200` `Start reading` button, and two of its five
  features (`Post and reply in channels`, `Member directory`) are struck
  through with cross icons
- **AND** `Member` reads `$9` `/month` with `Billed monthly`, a white ground,
  `ring-2 ring-primary-600` and the `Most Popular` pill straddling its top
  edge, all five features ticked, and a `bg-primary-600` `Join the Community`
  button
- **AND** `Patron` reads `$29` `/month` with `Billed monthly`, a
  `bg-primary-50` ground and a `bg-primary-100 text-primary-700` `Become a
patron` button
- **AND** the switch reports `aria-checked="false"` with the knob at the left
  and the yearly label carrying the green `Save 20%` chip

#### Scenario: Visitor switches to yearly

- **GIVEN** the switch is off
- **WHEN** the visitor activates it
- **THEN** it reports `aria-checked="true"`, the track turns `#4f46e5`, the
  knob moves 28 px right and the two label colours swap
- **AND** the prices become `$0`, `$90` and `$290` and the notes become
  `Billed annually ($0/year)`, `Billed annually ($90/year)` and `Billed
annually ($290/year)` — the reference prints `$1080` and `$3480`, a 10×
  arithmetic error (Deviation 5); the recreation states the real annual
  totals, which are the same two numbers the switch itself computes
- **AND** the `/month` suffix stays as the reference renders it (the yearly
  figure is a whole-year total displayed with the monthly suffix)

### Requirement 11: Testimonials carousel

The app SHALL render a three-slide carousel with per-view 3/2/1, dot
navigation, arrows where a page exists and a 5-second autoplay that respects
reduced motion and hover.

#### Scenario: Visitor scrolls the testimonials

- **GIVEN** the testimonials band is in view
- **WHEN** the carousel is inspected
- **THEN** each slide is a `rounded-2xl bg-white p-8 shadow-soft` card with
  five `primary-400` stars, a `text-lg font-medium gray-900` quote, and a
  48 px `bg-primary-100 text-primary-600` initial disc beside a name and a
  role
- **AND** the three quotes are Dan Whitfield (Engineering lead, Northgate),
  Nadia Ferreira (Independent consultant) and Marcus Hale (Founder, Hale & Co)
- **AND** at ≥1024 px three cards are visible and the arrows are hidden
  (nothing to page to); at 640–1023 px two are visible, at <640 px one, and in
  both narrower cases the arrows appear and the dots track the page
- **AND** the per-view count is read from the viewport after mount (the
  prerender ships the single-column layout so hydration agrees), and a
  viewport resize re-lays-out and returns to the first page

#### Scenario: Visitor leaves the carousel alone

- **GIVEN** the carousel is visible with more than one page
- **WHEN** 5 seconds pass
- **THEN** it advances one page, wrapping to the start after the last
- **AND** hovering pauses the advance and leaving resumes it
- **AND** under `prefers-reduced-motion: reduce` autoplay does not start

### Requirement 12: FAQ accordion (exclusive)

The app SHALL render five exclusive rows whose panels animate open and close
and whose icon rotates 45° while open.

#### Scenario: Visitor opens a question

- **GIVEN** the FAQ band is in view
- **WHEN** `Is the community public or private?` is activated
- **THEN** its panel fades in, the button reports `aria-expanded="true"` and
  controls a labelled region, and the plus icon rotates 45°
- **AND** activating a second question closes the first, so exactly one is
  open at a time
- **AND** the five questions are, in order: `Is the community public or
private?`, `How is this different from a Slack or Discord group?`, `What
does moderation actually look like?`, `Can I cancel at any time?`, `Do you
sell ads or member data?` — each with the reference's answer text

#### Scenario: Visitor uses the keyboard

- **GIVEN** the FAQ is in view
- **WHEN** the visitor tabs to a question and presses `Enter` or `Space`
- **THEN** the panel toggles exactly as a click does and focus stays on the
  question button

### Requirement 13: Closing band

The app SHALL render the full-bleed indigo gradient band with its dot grid, a
white solid control and a 2 px white/30 outline control.

#### Scenario: Visitor reaches the end of the page

- **GIVEN** the closing band is in view
- **WHEN** it is inspected
- **THEN** its ground runs `#4f46e5` → `#3730a3` on the diagonal, with two
  `bg-white/10 blur-3xl` discs and a 40 px radial dot pattern at `opacity-10`
  behind the content
- **AND** the `h2` reads `The room is already talking` in white at 36 px →
  48 px at `lg`, the lede reads `Read anything you like for free. When you
want to join in, membership is nine dollars a month.` in `primary-100`
- **AND** the solid control is white with `text-primary-700` and targets the
  pricing band, and the outline control is `border-2 border-white/30` and
  targets the discussions band

### Requirement 14: Footer

The app SHALL render the four-block `gray-900` footer in the reference order
and SHALL add the house Component Dock credit.

#### Scenario: Visitor reads the footer

- **GIVEN** the footer is in view
- **WHEN** it is inspected
- **THEN** the columns are the brand block (light wordmark, blurb, three
  social tiles, `210 Union Street, Portland, OR 97204`, `(555) 214-0980`,
  `hello@veranda.example`), a four-link channel column, `Company` (`About`,
  `Blog`), `Support` (`Contact`, `Terms`) and `Stay Updated` with an email
  field and `Subscribe`
- **AND** the channel column lists four real channel names and targets the
  channels band (the reference's leftover `Spaces` coworking column and its
  broken `#spaces` fragments are not reproduced — Deviation 6)
- **AND** the bottom bar holds `© 2026 Veranda. All rights reserved.`, the
  legal links, **and a `Component Dock` link to
  `https://www.componentdock.com/`** (house rule; the reference has no such
  link)
- **AND** the newsletter field is `type="email"` and `required`, and
  submitting it shows a confirmation without navigating

### Requirement 15: Navigation mapping (single page)

The app SHALL resolve the reference's nine nav labels against bands that exist
on the page, and SHALL NOT introduce a band the landing page does not have.

#### Scenario: Visitor uses the navigation

- **GIVEN** the header is rendered at a desktop width
- **WHEN** each nav item is followed
- **THEN** `Channels` targets the channels band, `Discussions` the
  discussions band, `Events` the events band, `Members` the member band,
  `Membership` the pricing band, `Contact` the closing band, `Guidelines` the
  FAQ band, `About` the member band and `Blog` the discussions band
- **AND** every target id exists, no anchor is left pointing at `#`, and the
  scroll-spy highlights the band in view
- **AND** every in-page band scrolls clear of the sticky header
  (`scroll-mt-24`)

### Requirement 16: Accessibility and provenance

The app SHALL meet the house accessibility baseline and SHALL NOT reference
the source design anywhere in `apps/veranda`.

#### Scenario: Keyboard and screen-reader use

- **GIVEN** a keyboard-only visitor
- **WHEN** they tab from the top
- **THEN** the first stop is the skip link; the disclosure, the billing
  switch, the carousel, the video modal and every FAQ row are operable from
  the keyboard, and focus is visible against both the light grounds and the
  indigo closing band
- **AND** the switch exposes `role="switch"` + `aria-checked`, the carousel's
  arrows have names, the counters do not announce on every frame, decorative
  blobs/dots/glyph tiles are `aria-hidden`, and no text sits below 4.5:1
  against its ground
- **AND** the video modal restores focus to its trigger on close and never
  autoplays audio

#### Scenario: Provenance audit

- **GIVEN** the implementation is complete
- **WHEN** `grep -ri -e <source design name> -e <source brand> apps/veranda`
  runs over sources, configs and the static export
- **THEN** it prints nothing
- **AND** no file contains the source brand or its stylesheet, and the footer
  links `https://www.componentdock.com/`

## Deliberate deviations from the reference

1. **Multi-page → one page.** The preview is a multi-route site (`/about`,
   `/pricing`, `/guidelines`, `/blog`, `/contact`, `/privacy`, `/terms`,
   `/elements` and `/`). The recreation is the single landing page described
   here. Route links become in-page fragments per Requirement 15; `/pricing`
   folds into the pricing band, `/guidelines` into the FAQ, and
   `/privacy`/`/terms`/`/elements` into the closing band. The deeper content
   of those pages is deliberately **not** rebuilt.
2. **Dark mode dropped.** The source compiles a complete dark palette plus a
   `localStorage` theme toggle. The recreation is light-only (house
   convention) and drops the toggle, so the header cluster is the nav plus the
   `Join the Community` button.
3. **Cookie persistence.** The source stores `cookie-consent` in
   `localStorage`; the recreation keeps the dismissed state in component state
   so no test depends on an invented storage key.
4. **Copy and identity re-branded.** Veranda replaces the source brand
   everywhere: the wordmark (redrawn from the same three-overlapping-speech-
   marks idea), the `© 2026` line, the mailbox (`hello@veranda.example`), the
   document title and the meta set. The fictional Portland address, the
   `(555) …` numbers, the member names/towns and the channel cultures are
   kept — they are already fictional and they are the page's content.
5. **The pricing arithmetic is corrected.** The reference's yearly notes read
   `Billed annually ($1080/year)` for a `$9`-per-month tier whose own switch
   computes `$90`, and `($3480/year)` for `$29` → `$290` — both off by a
   factor of ten. The recreation states `$90` and `$290`. The switch's own
   computed values are the single source of truth for both the price and the
   note.
6. **Leftover coworking copy is replaced.** The footer's `Spaces` column
   (`Hot Desk`, `Dedicated Desk`, `Private Office`, `Meeting Rooms`, all
   pointing at a non-existent `#spaces`) and the sticky mobile bar's `Book a
Tour` are content from a different template. The footer column becomes four
   real channel links pointing at the channels band, and the mobile bar keeps
   its two-button shape with community labels.
7. **Placeholder imagery.** The hero photograph is
   `https://picsum.photos/seed/veranda-1/1600/900` (deterministic per
   template). Nothing else on the page is photographic — every other visual is
   an inline SVG glyph, an initials disc or a gradient.
8. **The demo modal gets a real source.** The reference's video modal points
   at a placeholder embed id. The recreation ships its own demo source, and no
   third-party iframe is created before the modal opens.
9. **The typewriter honours reduced motion.** The reference cycles forever
   regardless of the visitor's motion preference; the recreation renders the
   first phrase statically under `prefers-reduced-motion: reduce`.
10. **The two fixed bottom bars are de-conflicted.** The reference stacks the
    sticky mobile CTA and the cookie strip at the same `bottom-0`, so the
    strip covers the bar. The recreation hides the CTA while the strip is up
    (one client component owns both).
11. **Reference defects not reproduced.** The three `href="#"` social tiles
    get real external hrefs with `rel="noreferrer"`; the footer's malformed
    `tel:(555) 214-0980` becomes `tel:5552140980`; the mobile bar's second
    phone number becomes the footer number; the `#spaces` fragments point at
    ids that exist.
12. **Next.js port specifics (no visual change).** Fonts load from Google
    Fonts via `<link>` tags in `layout.tsx`'s `<head>` rather than the Vite
    `index.html` (`next/font` is not used because its bundler-only loader does
    not run under vitest); the page title and description live in the
    `metadata` export; the carousel's per-view count ships as the
    single-column prerender value and is re-read from the viewport after
    mount so hydration agrees; the track offset is computed as
    `translateX(${-page * 100}%)` (page 0 serialises as `0%` rather than
    `-0%`, which the test environment normalises).

## Verification checklist

- [x] Spec validates: `npx openspec validate --specs` prints
      `✓ spec/template-veranda`
- [x] `apps/veranda` scaffolded with the monorepo stack, package
      `@free-nextjs-templates/veranda`, `next.config.mjs` with
      `output: 'export'`, no deploy/CNAME config (deploy target undecided —
      recorded in PIPELINE.md)
- [x] Tokens: `primary` indigo `#eef2ff` → `#312e81` with `#4f46e5` as the
      brand, `accent` rose `#fff1f2` / `#ffe4e6` / `#f43f5e` / `#be123c`,
      neutrals `#f9fafb` → `#111827`; radii `.5/.75/1 rem`;
      `shadow-soft 0 4px 16px -4px #0000001a`
- [x] Fonts: **Outfit 300–800** via `<link>` in `layout.tsx`; no second
      family anywhere; `tabular-nums` on every number
- [x] Custom utilities: `.text-gradient` (`#4f46e5 → #818cf8`,
      `background-clip:text`), the two float animations (8 s / 10 s reverse),
      `.btn*`, `.nav-active`, `.animate-phrase-swap`, `.animate-slide-up`
- [x] Header: sticky, `white/80` + blur, 64/80 px, nine links at `lg`,
      hamburger below, `shadow-lg` past 50 px, scroll-spy `.nav-active` on the
      four in-page targets
- [x] Hero: `from-primary-50 to-white` gradient, two parallax blobs, pulsing
      badge pill, two-line `h1` with a gradient typewriter span (3 phrases,
      3 s, reduced-motion static), lede, three controls, four-stat row over a
      hairline, `rounded-2xl shadow-2xl ring-1` photo
- [x] Video modal: opens from `Watch Demo`, 16:9 frame, closes on X /
      backdrop / `Escape`, focus returns to the trigger, iframe mounted only
      while open
- [x] Counter band: `gray-50` + `border-y`, `grid-cols-2 sm:grid-cols-4`,
      four values animating over 2 s at 50 % visibility with the literal
      `< 3h` land
- [x] Channels: six cards in the exact order with the
      primary/accent/neutral glyph rhythm, blurbs, `members` / `posts/wk`
      footer, hover lift, `sm:grid-cols-2 lg:grid-cols-3`
- [x] Discussions: five rows, one bordered list with `border-t` separators,
      vote + tag + `Answered` chip on the right three rows, initial disc +
      name + replies + relative time, `See all discussions` as
      `.btn-secondary`
- [x] Members: three figures, gradient initials discs, quotes, counts, two
      badges
- [x] Events: four dated cards with 64 px indigo date tiles, type labels,
      host lines, seat chips, and the `.btn-primary` calendar CTA
- [x] Pricing: billing switch with `role="switch"`, `aria-checked`, knob
      travel 28 px, price and note swapping; `$0`/`$9`/`$29` monthly and
      `$90`/`$290` yearly with **corrected** annual notes; tier 2 ringed with
      the `Most Popular` pill; two features struck through on `Reader`
- [x] Testimonials: 3 slides, 3/2/1 per view, dots `w-8` when active, arrows
      only when paged, 5 s autoplay paused on hover and off under reduced
      motion
- [x] FAQ: five rows, **exclusive**, `aria-expanded`/`aria-controls`, icon
      rotates 45°
- [x] Closing band: `#4f46e5 → #3730a3` diagonal, dot grid + two blurred
      discs, white solid CTA with `text-primary-700` and a 2 px `white/30`
      ghost outline
- [x] Footer: four blocks + `Stay Updated`, four real channel links (no
      `Spaces` leftovers), social tiles with real hrefs, address/phones/mail
      coherent, legal bar with the `Component Dock` link to
      `https://www.componentdock.com/`
- [x] Chrome: skip link first, progress bar, preloader absent from the export,
      back-to-top past 300 px, cookie strip in state, sticky mobile bar hidden
      while the strip is up
- [x] No source-design string under `apps/veranda` (sources, configs and
      `out/index.html` grep-checked); the wordmark is redrawn
- [x] `TEMPLATES.md` `Commons` row flipped to `[x]` with the bookkeeping
      commit
- [x] `npx openspec validate --specs`, `bash scripts/verify-app.sh veranda`
      and the full repo gates are green
