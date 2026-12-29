# Template: Lodgely (Luxury Hotel Landing)

## Purpose

Lodgely is a luxury hotel landing template in the free-nextjs-templates
monorepo. It is a Next.js App Router recreation of the ColorLib free
"Colorlib Booking 16" / "Sogo" website template (sources:
https://colorlib.com/wp/template/colorlib-booking-16/ and
https://colorlib.com/wp/template/sogo/), built under a DIFFERENT name
(**Lodgely** — "lodge" + "-ly", the Booking-family convention: Reservly,
Roomzy, Roostly, Stayly, Ridely, Triply, Innly; re-branded) per the monorepo
naming mandate (never reuse the ColorLib source name), with the monorepo
stack: Next.js App Router with static export, React 19, Tailwind CSS 4 +
TypeScript.

React twin (PRIMARY reference): `/root/free-react-templates/apps/lodgely`

> NOTE (inherited from the React prep): the React pipeline maps THREE
> TEMPLATES.md rows to `lodgely` — `Colorlib Booking 16` (Booking Forms) and
> both `Sogo` rows (Hotel + One Page categories). The React spec's header
> identifies the design as the ColorLib "Sogo" luxury-hotel landing while its
> Purpose records the `colorlib-booking-16` slug as the TEMPLATES.md source;
> both rows ship the same React demo, so this spec treats them as one design.
> The React twin is the governing implementation reference per
> docs/replication.md; the TEMPLATES.md screenshot (`colorlib-booking-16.jpg`)
> and the source page's LIVE PREVIEW (the authoritative preview button target,
> not the slug-only `preview.colorlib.com/theme/<slug>` path, which 404s for
> this classic family) are the secondary references.

## Design reference (replication findings, measured on the React twin)

- **Font pairing:** Playfair Display (headings, serif) + Roboto (body,
  sans-serif) — Google Fonts `Playfair+Display:wght@400;500;600;700` +
  `Roboto:wght@300;400;500;700`, `display=swap`.
- **Primary accent:** `#ffba5a` (golden amber) — CTA/pill buttons, price
  text, eyebrow labels, icon accents, hover states; dark partner `#e5a44e`.
- **Body text:** `#6c757d` (muted gray, `ink`); dark partner `#495057`.
- **Headings:** `#000000` (black, `dark`).
- **Light background:** `#f2f4fb` (`paper`) — booking-form and welcome /
  photos / events section grounds.
- **Muted text:** `#adb5bd` (`mist`).
- **Overlay:** hero/restaurant use photo backgrounds at `opacity-45` /
  `opacity-30`; the CTA banner uses a `bg-black/45` full-bleed scrim.
- **Button:** `rounded-full` (pill), `primary-500`/`primary-400` bg, white
  text, uppercase tracking-wider, hover to the next scale step.
- **Primary scale (ui parity):** 50 `#fff9eb`, 100 `#ffefc6`, 200 `#ffdd88`,
  300 `#ffcc4a`, 400 `#ffba5a`, 500 `#ffba5a`, 600 `#e5a44e`, 700 `#cc8e42`,
  800 `#b37836`, 900 `#99622a`.
- **Section padding:** `py-16`/`py-20`/`py-24` (5rem-class vertical rhythm),
  content in `max-w-7xl px-4 sm:px-6`.
- **Layout chrome:** sticky translucent white navbar (`bg-white/95
backdrop-blur`), dark `#6c757d`-ground footer with a 4-column grid and a
  border-t copyright bar.

## Sections (in order, 1:1 with the React twin's `App.tsx`)

1. **Navbar** (`header#home`, sticky top, z-50, translucent white) — brand
   "Lodgely" (`font-display text-2xl font-bold`); links Home `#home`, Rooms
   `#rooms`, Restaurant `#restaurant`, Events `#events`, Contact `#contact`;
   pill "Booking Now" → `#booking`; hamburger below `md` toggling a
   "Mobile navigation" panel (aria-expanded/aria-label swap, closes on link
   or Booking Now click).
2. **Hero** (`section`, `bg-ink text-white`) — full-bleed seeded picsum
   photo `lodgely-hero/1600/900` at `opacity-45`; centered eyebrow "Welcome
   To 5 Star Hotel" (primary-400, uppercase tracking-widest), `h1` "A Best
   Place To Stay" (`font-display`, up to `text-6xl`), pill "Book Now" →
   `#booking`, "Scroll Down" link → `#about` with `aria-label="Scroll down"`;
   content `min-h-[80vh]`.
3. **Booking form** (`section`, `bg-light-bg py-16`) — white `rounded-lg`
   card (`shadow-lg`, row layout `lg:flex-row lg:items-end`): Check In (date,
   `Calendar` icon) · Check Out (date, `Calendar`) · Adults (select 1/2/3/4+,
   `Users`) · Children (select 1/2/3/4+, `Baby`) — bold labels with golden
   inline lucide icons above `border-2 border-gray-200` boxed controls →
   `focus:border-primary-400`; pill "Check Availability" submit that
   `preventDefault`s (no navigation, no validation — the source form is
   static).
4. **Welcome / About** (`section#about` anchor target of "Scroll Down",
   `bg-light-bg py-20`) — split layout: large photo `lodgely-about/800/600`
   with an overlapping `-bottom-6 -right-6` inset photo `lodgely-food/400/400`
   (`shadow-lg`); `h2` "Welcome!" (`font-display text-4xl/5xl`), the Vokalia
   paragraph, pill "Learn More" → `#rooms` + italic serif "or" + "See video"
   link.
5. **Rooms & Suites** (`section#rooms`, `bg-white py-20`) — eyebrow "Rooms &
   Suites" + `h2` "Our Rooms & Suites"; 3-column grid (2 on sm) of
   `rounded-lg` cards: photo (`lodgely-room-1/2/3`, 400×300, `h-72
object-cover`, `group-hover:scale-105`) under a
   `bg-gradient-to-t from-ink/80` overlay with name, golden price `$90 /
$120 / $250` + "/ Per night", and a golden-underlined "More Details" →
   `#booking`.
6. **Photos gallery** (`section`, `bg-light-bg py-20`) — `h2` "Photos" + the
   short Vokalia paragraph; 3-column grid (2 on sm) of six 600×400 seeded
   picsum images `lodgely-photo1…6` (alts "Hotel photo 1…6"), lazy, hover
   `scale-105`.
7. **Restaurant menu** (`section#restaurant`, photo ground
   `lodgely-restaurant/1600/900` at `opacity-30`) — eyebrow "Our
   Restaurant" + `h2` "Our Restaurant Menu"; pill tab row Mains · Desserts ·
   Drinks (`bg-primary-500 text-white` active vs `bg-white` inactive,
   client-side switching); 2-column grid of white `shadow-sm` item cards —
   name (`font-display`), description, golden price right-aligned; menu data
   is the twin's 4+4+4 items (Grilled Salmon $24 … Sparkling Water $4).
8. **Testimonials** (`section`, `py-20`) — `h2` "People Says" + the short
   Vokalia paragraph; 3 white `shadow-md` cards: quoted copy, 48px round
   avatar (`lodgely-avatar1/2/3`, 100×100), author name (Sarah Johnson,
   Michael Chen, Emily Davis).
9. **Events** (`section#events`, `bg-paper py-20`) — `h2` "Events" + the
   short Vokalia paragraph; 3 white `shadow-md` cards: 600×400 photo
   (`lodgely-event1/2/3`), golden uppercase date (August 15 / September 20 /
   December 31, 2026), `h3` title, excerpt (Summer Gala Dinner, Wine Tasting
   Night, New Year's Eve Celebration).
10. **CTA banner** (`section#contact`, photo ground `lodgely-cta/1600/500`
    - `bg-black/45` scrim) — `h2` "A Best Place To Stay. Reserve Now!" and a
      white-outline pill "Reserve Now" link; row layout stacks below `lg`.
11. **Footer** (`footer`, `bg-ink text-gray-400`) — 4-column grid: Quick
    Links (About Us, Terms & Conditions, Privacy Policy, Rooms), More Links
    (The Rooms & Suites, About Us, Contact Us, Restaurant), Contact (MapPin /
    Phone / Mail lucide icons: "198 West 21th Street, Suite 721 New York NY
    10016", "(+1) 435 3533", `mailto:info@lodgely.com`), Newsletter ("Sign up
    for our newsletter" + required email input `footer-email` with sr-only
    label "Email address" + golden `Send` submit button labelled
    "Subscribe" — submit clears the input). Copyright bar (`border-t
border-gray-800`): `© <year> All rights reserved. More templates at`
    - the **Component Dock** link (`https://www.componentdock.com/`,
      `target="_blank" rel="noopener noreferrer"`, golden) + four labelled
      social links (Facebook, Twitter, LinkedIn, Instagram — inline SVG).

## Requirements

### Requirement: Navbar

The system SHALL render a sticky translucent header with the "Lodgely"
brand, five anchor links (Home, Rooms, Restaurant, Events, Contact), a pill
"Booking Now" link to `#booking`, and a hamburger below the `md` breakpoint
that toggles an accessible mobile navigation panel.

#### Scenario: Brand and navigation links

- **GIVEN** the Lodgely page is rendered
- **WHEN** the header is displayed
- **THEN** the brand text "Lodgely" SHALL be shown in the display font
- **AND** a navigation landmark labelled "Main navigation" SHALL contain
  links Home, Rooms, Restaurant, Events and Contact
- **AND** a "Booking Now" link pointing to `#booking` SHALL be present

#### Scenario: Mobile menu toggle

- **GIVEN** the page is rendered at a mobile width
- **WHEN** the hamburger button (aria-label "Open menu", `aria-expanded`
  false) is clicked
- **THEN** a navigation landmark labelled "Mobile navigation" SHALL appear
- **AND** the button's aria-label SHALL swap to "Close menu" with
  `aria-expanded` true
- **AND** clicking a link inside the mobile panel (or "Booking Now") SHALL
  close it again

### Requirement: Hero

The system SHALL render a full-bleed hero section with a darkened seeded
background photograph, the "Welcome To 5 Star Hotel" eyebrow, the "A Best
Place To Stay" headline, a "Book Now" pill CTA and a "Scroll Down" link.

#### Scenario: Hero headline and background

- **GIVEN** the Lodgely page is rendered
- **WHEN** the hero section is displayed
- **THEN** an `h1` reading "A Best Place To Stay" SHALL be rendered
- **AND** the eyebrow "Welcome To 5 Star Hotel" SHALL appear above it in the
  golden accent color
- **AND** the section SHALL carry a seeded picsum background
  (`lodgely-hero/1600/900`) at 45% opacity
- **AND** a "Book Now" link to `#booking` and an `aria-label="Scroll down"`
  link to `#about` SHALL be present

### Requirement: Booking form

The system SHALL render a booking form on the light ground with Check In
and Check Out date inputs, Adults and Children selects (options 1/2/3/4+),
golden inline icons on the labels, and a pill "Check Availability" submit
button whose submission is prevented (no navigation).

#### Scenario: Booking form field set

- **GIVEN** the Lodgely page is rendered
- **WHEN** the booking form is displayed
- **THEN** labelled date inputs "Check In" and "Check Out" SHALL be present
- **AND** labelled selects "Adults" and "Children" SHALL each offer options
  1, 2, 3 and 4+
- **AND** a "Check Availability" submit button SHALL be present
- **AND** each label SHALL carry a golden lucide icon (Calendar/Users/Baby)

#### Scenario: Submitting the form does not navigate

- **GIVEN** the booking form is displayed
- **WHEN** the user clicks "Check Availability"
- **THEN** the form SHALL prevent the default submission
- **AND** the page SHALL NOT navigate away or show validation UI

### Requirement: Welcome section

The system SHALL render a split welcome section with an overlapping image
pair, the "Welcome!" heading, the body paragraph and a "Learn More" pill
link next to an italic "or" and a "See video" link.

#### Scenario: Welcome content

- **GIVEN** the Lodgely page is rendered
- **WHEN** the welcome section is displayed
- **THEN** an `h2` reading "Welcome!" SHALL be present
- **AND** the paragraph beginning "Far far away, behind the word mountains"
  SHALL be shown
- **AND** a "Learn More" link to `#rooms` and a "See video" link SHALL be
  present
- **AND** the section SHALL show the seeded `lodgely-about/800/600` photo
  with the overlapping `lodgely-food/400/400` inset

### Requirement: Rooms & Suites

The system SHALL render the rooms section with the eyebrow "Rooms & Suites",
the "Our Rooms & Suites" heading and three room cards (image, name, price
per night, "More Details" link).

#### Scenario: Three room cards

- **GIVEN** the Lodgely page is rendered
- **WHEN** the rooms section (`#rooms`) is displayed
- **THEN** an `h2` reading "Our Rooms & Suites" SHALL be present
- **AND** cards for Single Room ($90), Family Room ($120) and Presidential
  Room ($250) SHALL be rendered with "/ Per night"
- **AND** each card SHALL show its seeded image (`lodgely-room-1/2/3`) and
  a "More Details" link to `#booking`

### Requirement: Photos gallery

The system SHALL render a photos section with the "Photos" heading and a
six-image gallery of seeded placeholders with descriptive alt text.

#### Scenario: Six-image gallery

- **GIVEN** the Lodgely page is rendered
- **WHEN** the photos section is displayed
- **THEN** an `h2` reading "Photos" SHALL be present
- **AND** exactly six images SHALL be rendered
- **AND** their alt texts SHALL be "Hotel photo 1" through "Hotel photo 6"

### Requirement: Restaurant menu

The system SHALL render the restaurant section with the "Our Restaurant
Menu" heading, three pill tabs (Mains, Desserts, Drinks) and a two-column
menu-item grid that switches with the active tab; Mains is active by
default.

#### Scenario: Tabs with Mains active by default

- **GIVEN** the Lodgely page is rendered
- **WHEN** the restaurant section (`#restaurant`) is displayed
- **THEN** an `h2` reading "Our Restaurant Menu" SHALL be present
- **AND** buttons "Mains", "Desserts" and "Drinks" SHALL be rendered
- **AND** the Mains items (e.g. Grilled Salmon $24, Filet Mignon $38) SHALL
  be visible by default

#### Scenario: Tab switching

- **GIVEN** the restaurant menu shows Mains
- **WHEN** the user clicks the "Desserts" tab
- **THEN** the Desserts items (e.g. Tiramisu, Crème Brûlée) SHALL be shown
- **AND** the Mains items SHALL disappear
- **AND** clicking "Drinks" SHALL show the drinks items instead

### Requirement: Testimonials

The system SHALL render the testimonials section with the "People Says"
heading and three quote cards carrying avatar, quote and author.

#### Scenario: Three testimonials

- **GIVEN** the Lodgely page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** an `h2` reading "People Says" SHALL be present
- **AND** the authors Sarah Johnson, Michael Chen and Emily Davis SHALL be
  shown with their quotes
- **AND** each card SHALL render its seeded avatar (`lodgely-avatar1/2/3`)

### Requirement: Events

The system SHALL render the events section on the light paper ground with
the "Events" heading and three event cards (photo, date, title, excerpt).

#### Scenario: Three event cards

- **GIVEN** the Lodgely page is rendered
- **WHEN** the events section (`#events`) is displayed
- **THEN** an `h2` reading "Events" SHALL be present
- **AND** cards for Summer Gala Dinner, Wine Tasting Night and New Year's
  Eve Celebration SHALL be rendered
- **AND** each card SHALL show its date (August 15, 2026 / September 20,
  2026 / December 31, 2026), seeded image and excerpt

### Requirement: CTA banner

The system SHALL render the contact CTA banner over a darkened photo with
the "A Best Place To Stay. Reserve Now!" heading and a white-outline pill
"Reserve Now" link.

#### Scenario: Reserve Now banner

- **GIVEN** the Lodgely page is rendered
- **WHEN** the CTA section (`#contact`) is displayed
- **THEN** the heading "A Best Place To Stay. Reserve Now!" SHALL be shown
- **AND** a "Reserve Now" link SHALL be present
- **AND** the section SHALL carry a seeded picsum background
  (`lodgely-cta/1600/500`) behind a 45% black scrim

### Requirement: Footer

The system SHALL render the dark footer with Quick Links and More Links
columns, contact info with lucide icons, a Newsletter form that clears the
email input on submit, a copyright bar crediting Component Dock, and four
labelled social links.

#### Scenario: Link columns and contact info

- **GIVEN** the Lodgely page is rendered
- **WHEN** the footer is displayed
- **THEN** the Quick Links column SHALL contain About Us, Terms &
  Conditions, Privacy Policy and Rooms
- **AND** the Contact column SHALL show "198 West 21th Street, Suite 721 New
  York NY 10016", "(+1) 435 3533" and a `mailto:info@lodgely.com` link

#### Scenario: Newsletter form clears on submit

- **GIVEN** the footer newsletter form is displayed
- **WHEN** the user types an email into the input labelled "Email address"
  and clicks the "Subscribe" button
- **THEN** the input value SHALL be cleared

#### Scenario: Component Dock attribution

- **GIVEN** the footer is displayed
- **WHEN** the copyright bar is inspected
- **THEN** it SHALL contain a link with text "Component Dock" pointing to
  `https://www.componentdock.com/` (`target="_blank"`, `rel="noopener
noreferrer"`)
- **AND** labelled links Facebook, Twitter, LinkedIn and Instagram SHALL be
  present

### Requirement: Page composition and document title

The system SHALL compose the page as `div > Navbar + main (Hero,
BookingForm, Welcome, Rooms, Photos, RestaurantMenu, Testimonials, Events,
CtaBanner) + Footer` and SHALL set the document title "Lodgely — Luxury
Hotel Template" through the layout `metadata` export (static export has no
runtime `document.title` effect).

#### Scenario: Section order and metadata title

- **GIVEN** the Lodgely page is rendered
- **WHEN** the document is inspected
- **THEN** the `main` element SHALL contain the nine sections in the twin's
  order
- **AND** a `contentinfo` landmark (the footer) SHALL be present
- **AND** the layout `metadata.title` SHALL be "Lodgely — Luxury Hotel
  Template"

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/lodgely/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/lodgely/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (this repo vs. the React twin)

1. Vite `document.title` effect in `App.tsx` → `metadata` export of
   `src/app/layout.tsx` (title "Lodgely — Luxury Hotel Template";
   description from the twin's `index.html` with "React" → "Next.js").
2. `index.html` Google Fonts `<link>` (Playfair Display 400–700 + Roboto
   300–700) → root layout `<head>` (React 19 hoists the tags into the head;
   `next/font` avoided because its bundler-only loader does not run under
   vitest).
3. Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` +
   2 `@source` lines for the app root and `packages/ui` + the class-based
   `@custom-variant dark` + the `@theme` tokens ported 1:1 — brand
   `#ffba5a`, brand-dark `#e5a44e`, ink `#6c757d`, ink-dark `#495057`, paper
   `#f2f4fb`, mist `#adb5bd`, dark `#000000`, primary 50–900 amber scale,
   Roboto `--font-sans`, Playfair Display `--font-display`).
4. `App.tsx` body → `src/app/page.tsx` (server component, same DOM tree —
   `div.flex.min-h-screen.flex-col` wrapping `Navbar` + `main` with the
   nine sections + `Footer`); `main.tsx` is dropped (the root layout
   replaces it).
5. Components are byte-identical to the twin (this app imports no shared
   `packages/ui` components — only `lucide-react` icons and React hooks);
   `lucide-react` becomes an app dependency.
6. `'use client'` prepended to exactly **4 files** (`Navbar.tsx` — mobile
   menu state; `BookingForm.tsx` — the submit handler; `RestaurantMenu.tsx`
   — tab state; `Footer.tsx` — newsletter state + submit). `page`,
   `layout`, `Hero`, `Welcome`, `Rooms`, `Photos`, `Testimonials`, `Events`
   and `CtaBanner` stay server components.
7. `src/test/setup.ts` is the jest-dom vitest import.
8. Test split: the twin's `App.test.tsx` `document.title` assertion moves to
   `layout.test.tsx` (metadata + both font stylesheets + `lang`); the
   "renders all major sections" assertions move to `page.test.tsx`. The 11
   component test files port 1:1 (48 tests, no assertion deltas).
9. Static export (`output: 'export'`) — no server-only APIs, no dynamic
   routes; all interactive state (mobile menu, tabs, newsletter) stays
   client-side exactly as in the twin.
10. `next-env.d.ts` / `.next` / `out` are build artifacts (gitignored);
    coverage counts only `apps/lodgely/src/**`.

## Verification checklist

- [x] `npx openspec validate --specs` passes for
      `openspec/specs/template-lodgely`
- [ ] TDD: tests written before components, one `describe` per component,
      scenario `it` blocks mirroring the spec scenarios (left open — tests
      are ported alongside the implementation, not red-first)
- [x] `bash scripts/verify-app.sh lodgely` passes (typecheck + lint + 100%
      coverage tests + static-export build)
- [x] Fidelity: sticky translucent navbar; hero photo `lodgely-hero` at 45%
      opacity with eyebrow/`h1`/CTA; light booking-form row with golden
      lucide label icons and pill submit; split welcome with overlapping
      inset photo; 3 room cards ($90/$120/$250) under the ink gradient;
      6-image gallery; restaurant photo ground at 30% with pill tabs
      (Mains default); 3 testimonial cards; 3 event cards on paper; CTA
      banner with `bg-black/45` scrim; dark 4-column footer with copyright
      bar; brand tokens from this spec (`#ffba5a` brand, `#6c757d` ink,
      `#f2f4fb` paper, `#adb5bd` mist, Roboto + Playfair Display) in
      `@theme`
- [x] Placeholder images via `picsum.photos/seed/lodgely-<n>/<w>/<h>`, no
      copied assets
- [x] Both fonts via Google Fonts `<link>` in the root layout; document
      title via `metadata`
- [x] `'use client'` on exactly 4 files (`Navbar.tsx`, `BookingForm.tsx`,
      `RestaurantMenu.tsx`, `Footer.tsx`); `page` and `layout` stay server
      components
- [x] Booking form submit prevented (no navigation); restaurant tab
      switching; newsletter clears on submit
- [x] After merge: `[~]` → `[x]` on all three TEMPLATES.md rows + README
      status counts + `PIPELINE.md`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/ (`target="_blank"`)
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
      text
