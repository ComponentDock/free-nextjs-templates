# Template: Sanctuary (Church Template)

## Purpose

Sanctuary is a single-page church landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Faithcommunity" website template design (see TEMPLATES.md —
THREE copies: lines 146, 1377, 2998; mark ALL `[x]` when done), built under
a different name with the monorepo stack: Next.js App Router with static
export (`output: 'export'`), React 19, Tailwind CSS 4, TypeScript strict.

## Design reference (replication findings)

- **Original:** ColorLib "Faithcommunity" — church/faith template
  (source: https://colorlib.com/wp/template/faithcommunity/). The design is
  an Astro + Tailwind 4.x page with service times, sermon archive, event
  calendar, ministry signups, online giving, prayer requests and dark mode.
- **Primary reference (this port):** the finished React twin
  `/root/free-react-templates/apps/sanctuary`, ported section-for-section.
- **Secondary reference:** TEMPLATES.md screenshot
  (`faithcommunity-template-1770211119687.jpg`) — dark congregation-photo
  hero, "A Place to Belong" serif headline, purple "Plan Your Visit" pill,
  gold schedule times, glass "Join Us This Week" card, cross-in-circle
  logo with "Love God. Love People." tagline. The twin matches it 1:1.
- **Section order (1:1, as implemented by the twin):**
  1. Header (`fixed top-0 z-50` with a `data-variant` attribute —
     `transparent` over the dark hero, `solid` once `window.scrollY > 10`):
     brand left — Cross icon in a circle + "Sanctuary" wordmark + tagline
     "Love God. Love People."; center links About (`#about`), Services
     (`#services`), Events (`#events`), Ministries (`#ministries`), Sermons
     (`#sermons`), Contact (`#contact`); right: "Give" outline pill →
     `#contact`, "Plan Your Visit" white pill → `#contact`, dark-mode
     toggle (`aria-label="Toggle dark mode"`, Moon/Sun swap), hamburger
     (`aria-expanded` + `aria-controls="mobile-menu"`) revealing a drawer
     with the same links (each closes the menu) and two full-width CTAs
     ("Plan Your Visit" solid primary, "Give" outline — both close the
     menu).
  2. Hero (`relative min-h-screen bg-gray-900`): congregation photo
     (`picsum.photos/seed/sanctuary-1/1600/900`, `loading="eager"`,
     `object-cover opacity-40`), centered H1 "A Place to Belong" (serif,
     white), sub-paragraph ("Whether you're exploring faith for the first
     time…"), two CTAs — white pill "Plan Your Visit" → `#contact` and
     outline "Watch Online" with a Play icon → `#contact`.
  3. "Join Us This Week" glass card inside the hero (`border-white/20
bg-white/10 backdrop-blur-sm`): three columns — Sunday Worship
     "9:00 AM & 11:00 AM", Wednesday Bible Study "7:00 PM", Youth Group
     "6:30 PM", times rendered in the gold accent `#facc15`
     (`text-gold`).
  4. Services `#services` (`bg-white dark:bg-gray-950`): H2 "Service
     Times" + intro + 3 cards (`bg-gray-50 dark:bg-gray-800`, day badge,
     serif title, gold time, description) + centered white-pill → solid
     primary "Plan Your Visit" button.
  5. About `#about` (`bg-gray-50 dark:bg-gray-900`): eyebrow "Our Story",
     H2 "Who We Are", three story paragraphs (founded 1985 … "all walks of
     life…"), "Learn More About Us" link → `#services`, and a white card
     "What We Believe" with 4 beliefs (The Bible, Jesus Christ, Salvation,
     Community) each with a Check chip.
  6. Events `#events` (`bg-white dark:bg-gray-950`): H2 "Upcoming Events"
     - intro, featured card (picsum `sanctuary-2/800/600` under a
       `bg-primary-900/70` wash, "Featured Event" badge, "Easter Sunday
       Celebration" + April 20, 2025 · 9:00 AM & 11:00 AM · Main Sanctuary +
       description + "Learn More" → `#contact`), then a divided list of 3
       events (Community Service Day, Marriage Enrichment Workshop,
       Vacation Bible School) with date/time on the right, "View All Events"
       → `#events`.
  7. Ministries `#ministries` (`bg-white dark:bg-gray-950`): H2 "Get
     Connected" + 6 cards (Children's Ministry, Youth Ministry, Small
     Groups, Worship Team, Outreach & Missions, Care Ministry) with lucide
     icon chips, optional Leader/When rows, "Learn More" → `#ministries`,
     "View All Ministries" → `#ministries`.
  8. Sermons `#sermons` (`bg-gray-50 dark:bg-gray-900`): H2 "Recent
     Sermons" + 4 cards (picsum `sanctuary-3..6/800/600`), series badge,
     title, speaker, date; "View All Sermons" → `#sermons`.
  9. Stories `#stories` (`bg-primary-50 dark:bg-gray-900`): H2 "Stories of
     Faith" + 3 figure cards (The Martinez Family, Michael Chen, Jennifer
     Wilson) with round picsum avatars `sanctuary-7..9/100/100`.
  10. CTA banner `#contact` (`bg-primary-700`): H2 "You're Welcome Here" +
      sub-copy, white pill "Plan Your Visit" → `#contact` and outline
      "Contact Us" → `#contact`.
  11. Footer (`bg-gray-900 text-white`): brand (Cross tile + serif
      "Sanctuary" → `#home`), blurb, 3 inline-SVG socials (Facebook /
      Instagram / YouTube → `#home`), Connect (Plan Your Visit, Service
      Times, Small Groups, Contact Us), Grow (Sermons, Events, Ministries,
      Give Online), Resources (About Us, Our Beliefs, Leadership, Prayer
      Request) all → `#home`, Service Times recap, Contact block
      (`info@gracecommunity.church`, `(512) 555-1234`, "1200 Faith Avenue,
      Austin, TX 78701"), © 2026 Sanctuary + Privacy Policy / Terms of
      Service → `#home`, Component Dock credit line.
- **Design tokens (from the twin's `index.css`, measured from the
  reference):** Tailwind **purple** scale as `--color-primary-*` (50
  `#faf5ff` … 600 `#9333ea`, 700 `#7e22ce`, 900 `#581c87`); gold accent
  `--color-gold: #facc15`; grays straight from Tailwind (hero/footer
  `gray-900`, dark sections `gray-950`/`gray-900`, light sections
  `white`/`gray-50`); **Lora** serif headings + **Inter** body via one
  Google Fonts `<link>` in the root layout; `rounded-full` buttons,
  `rounded-2xl` cards; container `mx-auto max-w-7xl px-4 lg:px-8`.
- **Recreation decisions:** brand wordmark "Sanctuary" with a lucide
  `Cross` icon in a circle instead of the source's church name; copy keeps
  the same kind of content (service times, ministries, sermons,
  testimonials, contact details). Photos → seeded picsum. Brand social
  icons are inline SVGs (not in lucide-react). The source demo's
  multi-page routes collapse to single-page anchors (as in the twin).
  Purple primary `#9333ea`/`#7e22ce` kept as the `primary` scale in
  `@theme`. No assets copied.

Sanctuary lives in `apps/sanctuary` and uses shared components from
`packages/ui` (ButtonLink, cn).

## Next.js deltas from the React twin

- The twin sets `document.title` in an `App` effect → the `metadata`
  export in `src/app/layout.tsx` (`title: 'Sanctuary — Church Template'`).
- The twin's `useState(() => window.localStorage.getItem(...))` initializer
  is unguarded `window` access, which would throw during static-export
  prerender → guarded with `typeof window !== 'undefined'` (behaviour in
  the browser is identical: the persisted preference restores on load).
- `src/test/setup.ts` carries jest-dom plus the twin's in-memory
  `Storage` polyfill (jsdom 30 removed `localStorage`; the persistence
  tests exercise it).
- No `<html>` classes (matches the twin's plain `index.html`); the dark
  class is toggled on `document.documentElement` exactly as in the twin.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the brand wordmark,
section links, a "Give" pill, a "Plan Your Visit" pill, a dark-mode toggle
and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Sanctuary page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the wordmark "Sanctuary" with the
  "Love God. Love People." tagline on the left
- **AND** SHALL show links for About, Services, Events, Ministries, Sermons
  and Contact pointing at `#about`, `#services`, `#events`, `#ministries`,
  `#sermons` and `#contact`
- **AND** SHALL show a "Plan Your Visit" white pill and a "Give" outline
  pill on the right, both pointing at `#contact`

#### Scenario: Solid on scroll

- **GIVEN** the page is rendered
- **WHEN** `window.scrollY` crosses 10
- **THEN** the header SHALL switch `data-variant` from `transparent` to
  `solid` and paint `bg-white/95 shadow-sm backdrop-blur-sm` (dark:
  `dark:bg-gray-950/95`)
- **AND** scrolling back to the top SHALL restore `data-variant="transparent"`
- **AND** the scroll listener SHALL be removed on unmount

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the toggle (`aria-label="Toggle dark mode"`)
- **THEN** the `.dark` class SHALL be toggled on `document.documentElement`
- **AND** the choice SHALL be persisted as `sanctuary-dark` in
  `localStorage` (`'1'` / `'0'`)
- **AND** a previously persisted preference SHALL restore on load
- **AND** unmounting SHALL remove the `.dark` class

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** a drawer (`#mobile-menu`) SHALL show the same nav links and the
  two CTAs
- **AND** the toggle SHALL expose the state via `aria-expanded`
- **AND** clicking a drawer link or either drawer CTA SHALL close the
  drawer

### Requirement: Hero section

The system SHALL render a full-screen dark hero with a congregation photo
background, a serif headline, a sub-paragraph, two CTAs and the "Join Us
This Week" schedule card.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the headline "A Place to Belong" in white serif
  text over the dark photo background
- **AND** SHALL show the sub-paragraph welcoming visitors ("Whether you're
  exploring faith for the first time…")
- **AND** SHALL show a white pill "Plan Your Visit" and an outline "Watch
  Online" button with a play icon, both → `#contact`
- **AND** the photo SHALL be a seeded picsum image (`sanctuary-1/1600/900`)

#### Scenario: Join Us This Week card

- **GIVEN** the hero is displayed
- **WHEN** the schedule card is visible
- **THEN** it SHALL show the title "Join Us This Week"
- **AND** SHALL show three services: Sunday Worship (9:00 AM & 11:00 AM),
  Wednesday Bible Study (7:00 PM) and Youth Group (6:30 PM)
- **AND** the service times SHALL be rendered in the gold accent
  (`text-gold`, `#facc15`)

### Requirement: Services section

The system SHALL render a "Service Times" section with three service cards,
each with a title, a gold time and a description.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Service Times"
- **AND** SHALL show three cards: Sunday Worship, Wednesday Bible Study and
  Youth Group
- **AND** each card SHALL show its time and a description of the service
- **AND** a "Plan Your Visit" button SHALL link to `#contact`

### Requirement: About section

The system SHALL render a "Who We Are" section with story paragraphs and a
beliefs list.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the eyebrow "Our Story" and the heading "Who We Are"
- **AND** SHALL show the story paragraphs (founded in 1985 … "all walks of
  life, united by our common faith…")
- **AND** SHALL show a "What We Believe" card listing four beliefs: The
  Bible, Jesus Christ, Salvation and Community
- **AND** a "Learn More About Us" link SHALL point at `#services`

### Requirement: Events section

The system SHALL render an "Upcoming Events" section with a featured event
card and a list of additional events.

#### Scenario: Events content

- **GIVEN** the page is rendered
- **WHEN** the events section is displayed
- **THEN** it SHALL show the heading "Upcoming Events"
- **AND** SHALL show the featured event "Easter Sunday Celebration" with
  its date/time/location line and description over a seeded photo
- **AND** SHALL show three more events (Community Service Day, Marriage
  Enrichment Workshop, Vacation Bible School) with date and time
- **AND** SHALL show a "View All Events" link

### Requirement: Ministries section

The system SHALL render a "Get Connected" section with six ministry cards.

#### Scenario: Ministries content

- **GIVEN** the page is rendered
- **WHEN** the ministries section is displayed
- **THEN** it SHALL show the heading "Get Connected"
- **AND** SHALL show six ministries: Children's Ministry, Youth Ministry,
  Small Groups, Worship Team, Outreach & Missions and Care Ministry
- **AND** each card SHALL show its description and, where present, its
  leader and meeting time
- **AND** SHALL show a "View All Ministries" link

### Requirement: Sermons section

The system SHALL render a "Recent Sermons" section with four sermon cards.

#### Scenario: Sermons content

- **GIVEN** the page is rendered
- **WHEN** the sermons section is displayed
- **THEN** it SHALL show the heading "Recent Sermons"
- **AND** SHALL show four sermons: Finding Peace in Uncertain Times, The
  Power of Community, Living with Purpose and Grace That Changes Everything
- **AND** each card SHALL show a seeded picsum image, a series badge, the
  speaker and the date
- **AND** SHALL show a "View All Sermons" link

### Requirement: Stories of Faith section

The system SHALL render a "Stories of Faith" testimonial section with round
avatar images.

#### Scenario: Stories content

- **GIVEN** the page is rendered
- **WHEN** the stories section is displayed
- **THEN** it SHALL show the heading "Stories of Faith" on the
  `bg-primary-50` background (dark: `dark:bg-gray-900`)
- **AND** SHALL show three testimonials with round picsum avatars (The
  Martinez Family, Michael Chen, Jennifer Wilson)

### Requirement: CTA banner

The system SHALL render a purple "You're Welcome Here" banner with a
"Plan Your Visit" action.

#### Scenario: CTA banner content

- **GIVEN** the page is rendered
- **WHEN** the CTA banner is displayed
- **THEN** it SHALL show the headline "You're Welcome Here" in white serif
  text on the `bg-primary-700` background
- **AND** SHALL show a white pill "Plan Your Visit" and an outline
  "Contact Us" button, both → `#contact`

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, three link
columns, contact details and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand blurb ("A welcoming community of
  faith…") and three social icon links (Facebook, Instagram, YouTube)
- **AND** SHALL show Connect links (Plan Your Visit, Service Times, Small
  Groups, Contact Us)
- **AND** SHALL show Grow links (Sermons, Events, Ministries, Give Online)
- **AND** SHALL show Resources links (About Us, Our Beliefs, Leadership,
  Prayer Request)
- **AND** SHALL show the service-times recap and the contact email, phone
  and address
- **AND** SHALL show a copyright line with Privacy Policy and Terms of
  Service links

### Requirement: Dark mode

The system SHALL support a class-based dark mode that toggles `.dark` on the
document root, persists the choice and cleans up on unmount.

#### Scenario: Dark mode behaviour

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** section backgrounds and cards SHALL switch to the dark variants
- **AND** the preference SHALL persist across reloads via
  `localStorage['sanctuary-dark']`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner, a
main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Sanctuary page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the section ids inside main SHALL be, in order: `null` (hero),
  `services`, `about`, `events`, `ministries`, `sermons`, `stories`,
  `contact`
- **AND** every in-page anchor SHALL resolve to an id except the twin's
  decorative `#home` links
- **AND** the document title SHALL be "Sanctuary — Church Template" via the
  `metadata` export

#### Scenario: Heading structure

- **GIVEN** the Sanctuary page is rendered
- **WHEN** the headings are collected
- **THEN** there SHALL be exactly one level-1 heading ("A Place to Belong")
- **AND** the level-2 headings SHALL be the hero card plus Service Times,
  Who We Are, Upcoming Events, Get Connected, Recent Sermons, Stories of
  Faith and You're Welcome Here
- **AND** the counts of level-3 and level-4 headings SHALL match the
  pinned values in `src/app/page.test.tsx`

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

The application SHALL NOT carry the source design's provenance: no file under
`apps/sanctuary/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or
the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/sanctuary/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx tsc --noEmit` passes for `apps/sanctuary`
- [x] `npx eslint .` passes
- [x] `bash scripts/verify-app.sh sanctuary` passes (typecheck + lint +
      100% coverage tests + static-export build)
- [x] Navbar: wordmark + tagline, 6 links, "Plan Your Visit" white pill +
      "Give" outline pill, dark-mode toggle (persist + unmount cleanup),
      solid-on-scroll, mobile drawer with CTAs
- [x] Hero: `bg-gray-900` + congregation photo overlay (opacity-40), serif
      "A Place to Belong" headline, sub-paragraph, 2 pill CTAs; "Join Us
      This Week" glass card with 3 services, gold (`#facc15`) times
- [x] Services: "Service Times" + 3 cards (Sunday Worship, Wednesday Bible
      Study, Youth Group) with gold times and descriptions
- [x] About: "Who We Are" + story paragraphs + "What We Believe" list of 4
- [x] Events: "Upcoming Events" — featured Easter Sunday Celebration + 3
      list events
- [x] Ministries: "Get Connected" — 6 ministry cards with leaders/when
- [x] Sermons: "Recent Sermons" — 4 sermon cards with seeded images
- [x] Stories of Faith: `bg-primary-50`, 3 testimonials with round avatars
- [x] CTA banner: `bg-primary-700`, "You're Welcome Here" + 2 actions
- [x] Footer: `bg-gray-900`, brand blurb + 3 socials, Connect/Grow/Resources
      columns, service times + contact info, copyright + legal links
- [x] Dark mode toggles `.dark`, persists and cleans up on unmount
- [x] Placeholder images via seeded picsum (`seed/sanctuary-<n>/<w>/<h>`)
- [x] Brand purple scale + gold accent in `@theme`; Lora + Inter via one
      Google Fonts `<link>`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
