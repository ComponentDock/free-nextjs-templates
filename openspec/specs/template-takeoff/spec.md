# Template: Takeoff (App landing page)

## Purpose

Takeoff is a single-page **app landing** in the free-nextjs-templates monorepo:
a Next.js App Router recreation of the ColorLib free "Appson" website template
design (see TEMPLATES.md), built under a different name with the monorepo
stack: Next.js 16 (App Router, `output: 'export'`) + React 19 + Tailwind CSS 4

- TypeScript. The app ships as **Takeoff** (`apps/takeoff`) — the assigned
  name from the React pipeline; the source design's own name is never reused as
  the app folder, package or brand.

The page sells one thing — a mobile app — through the classic app-landing
sequence: a gradient hero with a phone mockup, an about split with a checked
feature list, a six-tile feature band on the brand orange, a four-up
screenshot grid, a download band with store buttons, three pricing plans, a
team grid with a stats row, a single testimonial, a three-post blog row, and a
contact section that pairs a message form with a newsletter panel. The header
carries a class-based dark-mode toggle that flips the whole page.

This app is ported section-for-section from the React pipeline's finished app
at `/root/free-react-templates/apps/takeoff` (layout, copy, colors, fonts,
responsive behaviour), converting its Vite idioms to Next.js App Router
conventions: the Vite `index.html` entry → `app/layout.tsx` + `app/page.tsx`;
the `document.title` `useEffect` → `metadata` export in `layout.tsx`; plain
anchor links (`#section`) stay `<a>` tags (static export, no router navigation
needed). The two stateful components (Navbar dark-mode toggle, Contact
newsletter) are `'use client'`; every other section is a server component.

### Naming

The source design is called "Appson"; this recreation ships as **Takeoff**
(`apps/takeoff`, `@free-nextjs-templates/takeoff`) so the app folder, package
and brand never reuse the source name. Provenance (the source name) appears
only here, in `TEMPLATES.md` and in the commit/PR text.

## Design reference (replication findings)

- **Original:** ColorLib "Appson" — app landing page template
  (source: https://colorlib.com/wp/template/appson/).
- **Live preview:** `https://preview.colorlib.com/theme/appson/` is the
  secondary reference; the React pipeline analyzed it first, so this port
  follows the React app as primary reference.
- **Structure (1:1, section order):** Navbar (banner, absolute over the hero)
  → Hero → About → Features → Screenshots → Download → Pricing → Team →
  Testimonials → Blog → Contact → Footer (contentinfo).
- **Design tokens (from the React app's stylesheet, which follows the
  original):**
  - Brand **orange** ramp — `--color-primary-600: #ff6818` (the reference's
    `.bg-theme`, every solid button, prices, section ground), `primary-700
#e0550c` (hover), `primary-500 #ff6f26` / `primary-400 #ff8340` (hero
    gradient start), `primary-100 #ffe6d5` / `primary-900 #93390f` (check
    chips, dark-mode tints).
  - Supporting blue accent **azure** `--color-azure: #00b0ff` (social hover,
    store-button gradient end).
  - Darks: `--color-ink: #272727` (headings), `--color-night: #1a1a1a`
    (footer, dark buttons). Light grounds: `--color-paper: #f3f3f3`,
    muted body text `#666666`.
  - Class-based dark mode: `@custom-variant dark (&:where(.dark, .dark *))`
    toggled on `<html>` by the Navbar (not `prefers-color-scheme`).
  - Font: **"Montserrat"** (400–800) via Google Fonts `<link>` in
    `layout.tsx`'s `<head>` (React 19 hoists them — verified in
    `out/index.html`); `next/font` avoided because its bundler-only loader
    does not run under vitest.
- **Confirmed copy (from the React app):** h1 "Perfect Landing Page"; lede
  "The Best Template For Your Mobile App To Showcase And Acquire New Customers
  All around the globe."; About heading "Work the way you live"; Features
  heading "Best Features"; Screenshots heading "Screenshots"; Download heading
  "Download Takeoff"; Pricing heading "Pricing Plan" (Basic `$50/m`, Premium
  `$150/m` "Popular", Unlimited `$250/m`); Team heading "Meet my team" with
  stats `20K / 5K / 30K / 50`; Testimonial heading with quote "Takeoff helped
  us ship our product weeks ahead of schedule…" by John Deo, "CEO Of iphone";
  Blog heading "Our Latest Blog" (three "Work For Success" cards); Contact
  heading "Contact US" with the newsletter panel "Subscribe to our Newsletter";
  footer copyright `Copyright © <year> Takeoff. All rights reserved.`.
- **Images:** seeded `picsum.photos` placeholders (`takeoff-phone`,
  `takeoff-about`, `takeoff-screen-1..4`, `takeoff-team-1..4`,
  `takeoff-customer`, `takeoff-blog-1..3`) — never copied from the reference.
- **Icons:** `lucide-react` (Moon/Sun, Check, feature glyphs, Apple,
  Smartphone, Quote) and three inline SVG brand paths (GitHub, X, LinkedIn).

## Requirements

### Requirement: Spec-first, test-first delivery

No implementation file under `apps/takeoff/src/` SHALL exist before this spec
and the test files that describe it. Tests are written from this spec and the
React reference, then the implementation is written to make them pass.

#### Scenario: Pipeline order

- **GIVEN a fresh checkout of this spec
- **WHEN the app directory is inspected in commit order
- **THEN `spec.md` SHALL land before the tests, and the tests before the
  implementation

### Requirement: Root layout and metadata

The app SHALL export a root layout rendering `<html lang="en">`, a `<head>`
preloading Google Fonts and loading the Montserrat stylesheet, and a
`metadata` export whose title is `Takeoff — App Landing Template`.

#### Scenario: Metadata and font link

- **GIVEN the Takeoff app is built
- **WHEN `out/index.html` is inspected
- **THEN it SHALL contain the Montserrat stylesheet URL with
  `wght@400;500;600;700;800` and the title `Takeoff — App Landing Template`

### Requirement: Navbar (banner)

The banner SHALL be absolutely positioned over the hero with the brand word
"Takeoff" (border-l accent, links to `#home`), seven section links
(Home, About, Features, Screenshot, Pricing, Review, Contact) hidden below
`lg`, and a dark-mode toggle button whose `aria-label` alternates between
"Switch to dark mode" and "Switch to light mode". Pressing it SHALL toggle
the `dark` class on `document.documentElement` and remove it on unmount.

#### Scenario: Visitor toggles dark mode

- **GIVEN the page is in light mode
- **WHEN the toggle is activated
- **THEN `document.documentElement` SHALL carry the `dark` class and the
  button label SHALL read "Switch to light mode"
- **AND activating it again SHALL remove the class

### Requirement: Hero

The hero SHALL be the page's only `h1` ("Perfect Landing Page"), the lede, a
`Download Now` link to `#download` styled as a dark pill, and a seeded phone
mockup image (`takeoff-phone`, 600×900), on an orange gradient from
`primary-400` to `primary-600`.

#### Scenario: Visitor lands on the hero

- **GIVEN the page renders
- **WHEN the hero is inspected
- **THEN exactly one `h1` SHALL exist, its text SHALL be "Perfect Landing
  Page", and the CTA SHALL link to `#download`

### Requirement: About split

The about band SHALL pair a seeded phone-screen image (`takeoff-about`,
500×900) with the heading "Work the way you live", two paragraphs, a three
item checked list (Fully Responsive Design, Android Platform, Strategy
Solutions) with orange check chips, and a `Download Now` link to `#download`.

#### Scenario: Visitor reads the about band

- **GIVEN the about band renders
- **WHEN it is inspected
- **THEN the heading, both paragraphs, the three checked features and the
  `Download Now` link to `#download` SHALL be present with the seeded
  `takeoff-about` image

### Requirement: Feature band

The features band SHALL sit on the solid brand orange with the heading "Best
Features", the lede "Every feature your app needs, ready out of the box.", and
six white-on-glass tiles (Unlimited Features, Cloud Storage, Modern Design,
Android Platform, Strategy Solutions, Fully Responsive Design), each with a
lucide icon, an `h3` title and a one-line blurb, in a 1/2/3-column responsive
grid.

#### Scenario: Visitor scans the feature tiles

- **GIVEN the feature band renders
- **WHEN the six tiles are read
- **THEN each SHALL carry an `h3` title, a blurb and a lucide icon on the
  solid brand-orange ground

### Requirement: Screenshot grid

The screenshots band SHALL sit on `paper`, with the heading "Screenshots", a
lede, and four seeded images (`takeoff-screen-1..4`, 400×800) in a
2/4-column grid.

#### Scenario: Visitor browses the screenshots

- **GIVEN the screenshot band renders
- **WHEN the grid is inspected
- **THEN four images named `Takeoff screen 1`…`4` SHALL be present, each
  seeded `takeoff-screen-<n>` at 400×800

### Requirement: Download band and store buttons

The download band SHALL sit on the solid brand orange with the heading
"Download Takeoff", the lede "Available for iOS and Android, ready when you
are.", and two store buttons ("Available on App Store", "Available on
Play Store") linking to `#contact`, each with a lucide icon and a
night/azure gradient hover.

#### Scenario: Visitor opens a store button

- **GIVEN the download band renders
- **WHEN the two store controls are inspected
- **THEN both SHALL be links to `#contact` labelled "Available on App
  Store" and "Available on Play Store"

### Requirement: Pricing

The pricing band SHALL render three plans — Basic `$50/m`, Premium `$150/m`
(popular), Unlimited `$250/m` — each with the same six features (10 User, 50
Email Accounts, 100 MB Disk Space, 2 Subdomains, Free Updates, Support 24/7),
an orange price, a "Popular" pill on the featured card, and a `Purchase`
link to `#contact` (primary variant for the featured plan, outline
otherwise).

#### Scenario: Visitor compares plans

- **GIVEN the pricing band renders
- **WHEN the three cards are inspected
- **THEN each SHALL show its name, price, blurb and six features, and three
  `Purchase` links SHALL exist

### Requirement: Team and stats

The team band SHALL render four member cards with seeded round avatars
(`takeoff-team-1..4`, 300×300), name and role, plus a four-cell `dl` stats
row (`20K` Happy Clients, `5K` Projects Done, `30K` Cups of Coffee, `50` Team
Members) with `sr-only` `dt` labels and orange `dd` values.

#### Scenario: Visitor meets the team

- **GIVEN the team band renders
- **WHEN the cards and stats row are inspected
- **THEN four avatar cards with name and role SHALL appear, and the `dl`
  SHALL show `20K`, `5K`, `30K` and `50` with `sr-only` labels

### Requirement: Testimonial

The testimonial band SHALL render a Quote glyph, the heading "Testimonial",
a blockquote, a seeded avatar (`takeoff-customer`, 96×96), the author "John
Deo" and "CEO Of iphone".

#### Scenario: Visitor reads the testimonial

- **GIVEN the testimonial band renders
- **WHEN it is inspected
- **THEN the heading, blockquote, seeded avatar and both author lines SHALL
  be present

### Requirement: Blog row

The blog band SHALL render three seeded cards (`takeoff-blog-1..3`,
600×400) each with the title "Work For Success", a blurb, and a `Read More`
link to `#blog`.

#### Scenario: Visitor scans the blog row

- **GIVEN the blog band renders
- **WHEN the cards are inspected
- **THEN three posts SHALL appear, each with the seeded image, the title
  "Work For Success" and a `Read More` link to `#blog`

### Requirement: Contact section

The contact band SHALL pair a message form (Your Name, Your Email address,
Your Subject, Your Message — labelled inputs with matching placeholders — and
a `Send Message` button) with an orange newsletter panel ("Subscribe to our
Newsletter") whose email input is controlled and cleared on submit without a
page reload or network request. This component is `'use client'`.

#### Scenario: Visitor signs up for the newsletter

- **GIVEN the contact band renders
- **WHEN the visitor types an address and activates `Sign Up`
- **THEN the input SHALL clear and no navigation SHALL occur

### Requirement: Footer

The footer SHALL sit on `--color-night` with the brand "Takeoff", the line
"Recreated from scratch with React, Tailwind CSS, and TypeScript.", three
social links (GitHub, X, LinkedIn — inline SVG, `target="_blank"`,
`rel="noreferrer"`, azure hover), the copyright line
`Copyright © <year> Takeoff. All rights reserved.` (build-time year under
static export), and a Component Dock credit linking to
`https://www.componentdock.com/` branded "Component Dock".

#### Scenario: Marketplace credit

- **GIVEN the footer renders
- **WHEN it is read
- **THEN a link to `https://www.componentdock.com/` with the visible text
  "Component Dock" SHALL be present

### Requirement: Page composition and landmarks

The page SHALL compose banner, `main` (all ten bands in the reference order)
and `contentinfo`, exactly one `h1`, sequential `h2` headings, and no
client-only APIs at prerender time.

#### Scenario: Full page render

- **GIVEN the Takeoff page renders
- **WHEN the landmark and heading structure is read
- **THEN one `banner`, one `main`, one `contentinfo` and one `h1` SHALL
  exist, and every band heading SHALL appear as `h2` in DOM order

### Requirement: Accessibility and provenance

The app SHALL provide labelled controls, one `h1`, `sr-only` list labels for
the stats, and visible focus behaviour from the shared UI kit. No asset,
stylesheet or font file SHALL be copied from the reference.

#### Scenario: Structure is accessible

- **GIVEN the page renders
- **WHEN the landmarks and headings are read by assistive technology
- **THEN one `banner`, one `main`, one `contentinfo` and one `h1` SHALL
  exist, all form controls SHALL be labelled, and the stats SHALL carry
  `sr-only` labels
- **AND no asset, font or stylesheet SHALL be copied from the reference

### Requirement: No source-site references in the app

No file under `apps/takeoff/` may contain the source design's site name, its
domain, or a URL pointing at it — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; the footer SHALL credit Component Dock instead.

#### Scenario: Clean provenance

- **GIVEN the template is implemented from this spec
- **WHEN every file under `apps/takeoff/` is inspected (excluding build
  output)
- **THEN none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Navbar — banner over the hero, seven section links, dark-mode toggle flips the `dark` class on `<html>` and cleans up on unmount
- [x] Hero — only h1 "Perfect Landing Page", lede, dark-pill Download Now, seeded phone mockup
- [x] About — heading, two paragraphs, three checked features, Download Now
- [x] Features — orange band, six icon tiles with h3 titles
- [x] Screenshots — four seeded screens in a 2/4 grid
- [x] Download — heading, lede, App Store + Play Store buttons to `#contact`
- [x] Pricing — three plans with prices/features/Purchase links, Popular pill on Premium
- [x] Team — four avatar cards + 20K/5K/30K/50 stats row with sr-only dt
- [x] Testimonial — quote, avatar, John Deo / CEO Of iphone
- [x] Blog — three "Work For Success" cards with Read More links
- [x] Contact — labelled message form, controlled newsletter cleared on submit
- [x] Footer — brand, tagline, three socials, copyright with build-time year, Component Dock credit
- [x] Page composition — `metadata` title "Takeoff — App Landing Template", one banner/main/contentinfo/h1, h2s in DOM order
- [x] `bash scripts/verify-app.sh takeoff` green (tsc, eslint, 100% coverage, static export)
