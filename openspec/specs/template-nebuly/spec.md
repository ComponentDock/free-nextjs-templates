# Template: Nebuly (Cloud Services)

## Purpose

Nebuly is a single-page cloud-hosting / domain-services template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Cloudtemplate" website template design (see TEMPLATES.md,
Bootstrap category, line 365; duplicate row at line 3138), built under a
different name with the monorepo stack: Next.js (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

<!-- type-rhythm-reverify:2026-10-22 -->

> **Type-rhythm re-verify (2026-10-22).** The reference now serves a REBUILT kit (`?v=3`/`?v=4` restyle at https://preview.colorlib.com/theme/cloudtemplate/), so the line-height / letter-spacing values below no longer match the rules the live sheet paints. Compare with the screenshot before copying a number.
>
> Drift found (prep vs the live sheet today):
>
> - `body` `line-height` — the prep states **1.8**, the live sheet paints **1.6**
> - `h1` `letter-spacing` — the prep states **2px**, the live sheet paints **-2.6px, -2px**
>
> Status: the app has shipped (in the React pipeline), so these numbers remain
> the design-of-record for the built template. Re-check the screenshot before
> copying any of these numbers.

<!-- /type-rhythm-reverify -->

- **Original:** ColorLib "Cloudtemplate" — modern SaaS/cloud-services landing
  page: royal-blue hero with a flat illustration + headline and green CTA,
  grayscale partner logo strip, a domain-name search band with TLD price
  table, 6 icon service cards, 5 feature cards, a royal-blue counter band, a
  small CTA strip, an FAQ accordion with an image panel, a 4-tier pricing
  grid, testimonial carousel, 3 blog cards, and a purple-dark multi-column
  footer (source: https://colorlib.com/wp/template/cloudtemplate/).
- **Live preview REACHABLE:** `https://preview.colorlib.com/theme/cloudtemplate/`
  (HTTP 200, ~42KB HTML). DOM + `css/style.css` (78KB, Bootstrap-based with
  custom ftco overrides) extracted and analyzed; tokens below come from that
  stylesheet. Screenshot `cloudtemplate-free-template.jpg` (1200×946) viewed
  in the browser and visually inspected (in the React prep).
- **Visual design (from screenshot + live preview):** high-contrast SaaS
  aesthetic — royal indigo `#3f52e3` hero/counter/footer-adjacent brand color,
  vibrant green `#21bf73` for CTAs and icon accents. Hero: full royal-blue
  background with a flat vector illustration on the LEFT (two people at a
  desk with monitors and a potted plant) and right-aligned white text: small
  uppercase subheading "CLOUD TEMPLATE" (letter-spaced), big bold headline
  "Cloud, Management, Template" (white, ~60px, weight 700), lorem subtext
  (white at 80% opacity) with a green highlighted number inline, and a solid
  green "Get in touch" button. Navbar (transparent over hero): white wordmark
  left, centered links (Home, Company, Pricing, Leadership, Blog, Contact),
  green rounded "Get started" CTA right. Below: white strip of 5 grayscale
  partner logos (Microsoft, Android, Java, Google, Adobe vibe — use
  text placeholders), then a domain-search band (heading "Search Your Domain
  Name", TLD pills .com/.net/.biz/.co/.me, price rows $9.75/$9.50/$8.95/
  $7.80/$7.95), a light-gray "Cloud Services" section with 6 icon cards
  (green icons), a white "What Our Software Can Do For You" feature row, the
  royal-blue counter band ("We Always Try To Understand Users Expectation" +
  4 stats: Download, Awards Won, Contributors, Satisfied Customers), a light
  CTA strip ("Have any question about us?" + green "Get in Touch"), the FAQ
  accordion (image panel + 4 questions, active item filled royal-blue with
  white text, pill-shaped toggle rows), 4 pricing plans (Basic $0, Advance
  $19, Expert $49, Pro $99 — "Choose Plan" buttons), testimonials with
  user avatar + green quote icon, 3 blog cards with meta row, and a purple
  `#421b9b` footer (brand blurb + social icons, Useful Links, Navigational,
  Office contact info) with copyright bar. Typography: **Work Sans** for
  body and headings.
- **Section order (1:1) from the DOM:**
  1. Navbar (`nav#ftco-navbar.ftco-navbar-light`): brand wordmark left, nav
     links Home / Company / Pricing / Leadership / Blog / Contact, green CTA
     "Get started" right (`.nav-item.cta > a`: 1px `#21bf73` border, padding
     0.5rem 20px). Navbar `scrolled` state: white bg with dark links, cta
     button filled `#3f52e3` on white.
  2. Hero (`div.hero-wrap.js-fullheight`): royal-blue flat illustration left
     (placeholder art or picsum), right column: uppercase subheading
     "CLOUD TEMPLATE" (`letter-spacing: 2px`, `rgba(255,255,255,0.8)`), `h1`
     "Cloud, Management, Template" (white, 60px, weight 700), paragraph
     (white 80%) with a green-highlighted number, green "Get in touch"
     button (`.btn.btn-secondary`: bg `#21bf73`, hover `#1da966`, padding
     1rem 1.5rem). Dark overlay `rgba(0,0,0,0)`→blue `#3f52e3` overlay behind.
  3. Partner strip (`section.ftco-section.ftco-partner`): 5 grayscale
     partner logos (`.partner img` opacity 0.2, hover 1.0). Use text
     wordmarks (e.g. Microsoft, Android, Java, Google, Adobe) as styled text
     placeholders.
  4. Domain search (`section.ftco-domain`): heading "Search Your Domain
     Name", subtext, domain input + TLD pills (.com, .net, .biz, .co, .me),
     price table: .com $9.75 / .net $9.50 / .biz $8.95 / .co $7.80 / .me
     $7.95.
  5. Cloud Services (`section.ftco-section.services-section.bg-light`):
     heading "Cloud Services" + 6 icon cards — Cloud databases, Website
     Hosting, File Storage, Forex Trading, File Backups, Remote Desktop —
     each with a green icon and lorem blurb.
  6. Feature row (`section.ftco-section`): heading "What Our Software Can Do
     For You" + 5 bordered icon cards — Responsive Design, Android Apps
     Development, iOS Apps Development, UX/UI Design, Print Ready Design.
  7. Counter band (`section.ftco-section.ftco-counter.img`): bg `#3f52e3`,
     heading "We Always Try To Understand Users Expectation" + 4 counters:
     Download, Awards Won, Contributors, Satisfied Customers (number 40px
     weight 700 white, label `rgba(255,255,255,0.7)`).
  8. CTA strip (`section.ftco-section.ftco-no-pt.ftco-no-pb.bg-light`):
     "Have any question about us?" + lorem + green "Get in Touch" button.
  9. FAQ (`section.ftco-section.ftco-no-pb.bg-light.ftco-faqs`): image panel
     left (`.img-faqs`, 700px tall, rounded, soft shadow), right accordion
     "Frequently Asks Questions" with 4 items: "How to Make an Account?",
     "How to manage your Dashboard?", "How to grow your investments funds?",
     "What are those requirements for businesses?" — active button bg
     `#3f52e3` white text, pill rows (radius 40px), chevron rotates.
  10. Pricing (`section.ftco-section.bg-light`): heading "Our Best Pricing" +
      4 plans (`.block-7`): Basic Plan $0/mo ("100% free. Forever"), Advance
      Plan $19/mo, Expert Plan $49/mo, Pro Plan $99/mo — each with 3 feature
      rows (Bandwidth, Storage, Overages) and a "Choose Plan" button.
  11. Testimonials (`section.ftco-section.testimony-section`): heading "What
      Users Saying" + carousel: quote text, avatar with green quote icon,
      author name + role (e.g. "Mark Web — Marketing Manager").
  12. Blog (`section.ftco-section.bg-light`): heading "Recent Blog" + 3 blog
      cards: meta row (May 17, 2020 · Admin · 3), title link, image, lorem.
  13. Footer (`footer.ftco-footer.ftco-bg-dark.ftco-section`, bg `#421b9b`):
      brand wordmark + blurb + green social icons; Useful Links (Company,
      Pricing, Leadership, Blog, Contact); Navigational (Join Us, Blog,
      Privacy & Policy, Terms & Condition); Office (203 Fake St. Mountain
      View, San Francisco, California, USA · +2 392 3929 210 ·
      info@yourdomain.com); copyright bar (paraphrase the "made with ♥"
      credit per repo conventions, drop the Colorlib attribution).
- **Recreation decisions:** new name **Nebuly** (adjective "of a nebula" —
  cloud-adjacent, fits a cloud-hosting brand; no collision with `apps/`,
  `openspec/specs/`, or `docs/templates/`). Hero illustration: picsum photo
  in a rounded panel instead of copying the flat vector art. Partner logos:
  styled text wordmarks (grayscale, opacity 0.2 hover 1.0). Domain form:
  client-side only (input + TLD pills + fake price table); form validates
  and shows a success state. FAQ accordion: one open item at a time (first
  open by default), chevron rotation, `aria-expanded`. Counter band: static
  numbers (layout does not depend on animation). Testimonial carousel: 3
  quotes with prev/next controls. Social icons: inline SVGs (lucide-react
  removed brand icons). Footer contact data is placeholder text. Dark-mode
  `.dark` variants per repo conventions.

Nebuly lives in `apps/nebuly` and uses shared components from `packages/ui`
(`cn`).

## Design tokens (extracted from `css/style.css`)

- Fonts: **"Work Sans", Arial, sans-serif** — the `body` font (16px,
  line-height 1.8) and headings. Load via Google Fonts `<link>` in the root
  layout `<head>` (400/500/600/700).
- Brand indigo: **`#3f52e3`** — dominant brand color: hero overlay, counter
  band background, link color, primary buttons, FAQ active toggle background,
  hover/active accents everywhere. Darker hover shade `#293ee0`.
- Accent green: **`#21bf73`** — hero "Get in touch" button, nav CTA border +
  scrolled fill, service icon backgrounds, quote icon, footer social icon
  hover, green highlighted number in hero. Hover shade `#1da966`.
- Accent pink: **`#ff8ba7`** — tertiary highlights / carousel dots.
- Purple-dark footer: **`#421b9b`** (`padding: 5em 0`).
- Surfaces: white `#ffffff`; light gray `#f8f9fa` (`bg-light` sections);
  navy `#203d67` (headings); muted text `rgba(255,255,255,0.7)` on dark,
  `rgba(0,0,0,0.8)` body copy, `#6c757d` / `#495057` grays.
- Buttons: `font-weight: 500`, **border-radius 5px** (live sheet re-verify:
  `.button{border-radius:7px}` — the CTA is rounded, not a pill), soft
  shadow `0px 15px 30px -12px rgba(0,0,0,0.2)`; primary bg `#3f52e3`
  white text; secondary bg `#21bf73`; hero CTA padding `1rem 1.5rem`;
  FAQ accordion toggle rows `border-radius: 40px` (pill), weight 600.
- Section headings: 40px, weight 700 (30px on mobile); subheading 14px,
  uppercase, letter-spaced.
- Hero: `h1` 60px white weight 700, line-height 1.2 (50px → 40px on smaller
  screens); subheading 16px weight 600 uppercase `letter-spacing: 2px`,
  `rgba(255,255,255,0.8)`.
- Counter band: bg `#3f52e3`, `padding: 5em 0`; number 40px weight 700
  white; label 16px `rgba(255,255,255,0.7)`.
- Layout rhythm: container max-width ~1140px; sections `padding: 5em 0`;
  partner strip `padding: 5em 0`; hero height 750px.
- FAQ image panel: height 700px, `border-radius: 4px`, shadow
  `17px 25px 56px -22px rgba(0,0,0,0.38)`.

## Requirements

### Requirement: Header

The system SHALL render a transparent navbar over the hero with a wordmark,
nav links, and a green CTA button.

#### Scenario: Navbar content

- **GIVEN** the Nebuly page is rendered at the top of the page
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the "Nebuly" wordmark on the left
- **AND** it SHALL show the links Home, Company, Pricing, Leadership, Blog,
  and Contact
- **AND** it SHALL show a green, rounded "Get started" button on the right
- **AND** the Home link SHALL be marked active

#### Scenario: Scrolled state

- **GIVEN** the user scrolls past the hero
- **WHEN** the navbar is in its scrolled state
- **THEN** the navbar SHALL gain a solid light background with dark links
- **AND** the "Get started" button SHALL be filled with the brand indigo

#### Scenario: Mobile toggle

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user activates the menu toggle
- **THEN** the collapsed menu SHALL expand showing the nav links and the
  CTA button
- **AND** the toggle SHALL expose `aria-expanded` and an accessible label

### Requirement: Hero

The system SHALL render a full-width royal-blue hero with illustration,
headline, subtext, and a green CTA.

#### Scenario: Hero content

- **GIVEN** the hero is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the uppercase subheading "Cloud Services" in
  letter-spaced white
- **AND** it SHALL show the headline "Cloud, Management, Template"
- **AND** it SHALL show a short subtext paragraph with a green-highlighted
  number
- **AND** it SHALL show a green "Get in touch" button
- **AND** the layout SHALL place an illustration on the left and the text on
  the right on wide viewports, stacking vertically on narrow ones

### Requirement: Partner strip

The system SHALL render a row of grayscale partner logos.

#### Scenario: Logo row

- **GIVEN** the partner strip is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show five partner wordmarks in grayscale at reduced
  opacity
- **AND** each wordmark SHALL become fully opaque on hover

### Requirement: Domain search

The system SHALL render a domain search band with TLD pills and a price
table.

#### Scenario: Search band

- **GIVEN** the domain section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Search Your Domain Name" and a subtext
- **AND** it SHALL show a domain input with TLD pills (.com, .net, .biz,
  .co, .me)
- **AND** it SHALL show price rows: .com $9.75, .net $9.50, .biz $8.95, .co
  $7.80, .me $7.95

#### Scenario: Domain submit

- **GIVEN** the domain input contains a value
- **WHEN** the user submits the search
- **THEN** the form SHALL show a success/availability message
- **WHEN** the user submits an empty or invalid value
- **THEN** the form SHALL show a validation error and SHALL NOT submit

### Requirement: Cloud services

The system SHALL render six icon service cards on a light-gray background.

#### Scenario: Service grid

- **GIVEN** the services section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Cloud Services"
- **AND** it SHALL show six cards: Cloud databases, Website Hosting, File
  Storage, Forex Trading, File Backups, and Remote Desktop
- **AND** each card SHALL show a green icon and a short blurb

### Requirement: Feature row

The system SHALL render five bordered feature cards.

#### Scenario: Feature cards

- **GIVEN** the features section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "What Our Software Can Do For You"
- **AND** it SHALL show five cards: Responsive Design, Android Apps
  Development, iOS Apps Development, UX/UI Design, and Print Ready Design,
  each with an icon and a blurb

### Requirement: Counter band

The system SHALL render a royal-blue band with four stat counters.

#### Scenario: Stats

- **GIVEN** the counter band is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "We Always Try To Understand Users
  Expectation"
- **AND** it SHALL show four counters labeled Download, Awards Won,
  Contributors, and Satisfied Customers with numeric values in white

### Requirement: CTA strip

The system SHALL render a light call-to-action strip with a heading and
button.

#### Scenario: Strip content

- **GIVEN** the CTA strip is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Have any question about us?" and a
  short paragraph
- **AND** it SHALL show a green "Get in Touch" button

### Requirement: FAQ

The system SHALL render an accordion of four questions beside an image panel,
with one open item at a time.

#### Scenario: Accordion

- **GIVEN** the FAQ section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Frequently Asks Questions"
- **AND** it SHALL show four questions: "How to Make an Account?", "How to
  manage your Dashboard?", "How to grow your investments funds?", and "What
  are those requirements for businesses?"
- **AND** the first question SHALL be expanded by default
- **WHEN** the user activates a collapsed question
- **THEN** it SHALL expand and the previously open item SHALL collapse
- **AND** the open toggle SHALL be styled with the brand indigo background
  and white text

#### Scenario: Image panel

- **GIVEN** the FAQ section is displayed on a wide viewport
- **WHEN** it is rendered
- **THEN** an image panel SHALL appear beside the accordion
- **AND** the panel SHALL hide on narrow viewports

### Requirement: Pricing

The system SHALL render four pricing plans with feature lists and buttons.

#### Scenario: Plan cards

- **GIVEN** the pricing section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Our Best Pricing"
- **AND** it SHALL show four plans: Basic Plan $0/mo, Advance Plan $19/mo,
  Expert Plan $49/mo, and Pro Plan $99/mo
- **AND** each plan SHALL show three feature rows (Bandwidth, Storage,
  Overages) and a "Choose Plan" button
- **AND** the Basic plan SHALL carry the tagline "100% free. Forever"

### Requirement: Testimonials

The system SHALL render a testimonial carousel with quote, author, and
controls.

#### Scenario: Carousel

- **GIVEN** the testimonial section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "What Users Saying"
- **AND** it SHALL show one quote with an author name and role at a time
- **AND** it SHALL provide Previous and Next controls to cycle quotes

### Requirement: Blog

The system SHALL render three blog cards with meta rows.

#### Scenario: Post cards

- **GIVEN** the blog section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Recent Blog"
- **AND** it SHALL show three cards, each with an image, a meta row (date ·
  author · comment count), and a title link

### Requirement: Footer

The system SHALL render a purple-dark multi-column footer with brand blurb,
link columns, contact info, and a copyright bar.

#### Scenario: Footer columns

- **GIVEN** the footer is displayed
- **WHEN** it is rendered
- **THEN** the first column SHALL show the "Nebuly" wordmark, a short blurb,
  and social icon links
- **AND** the Useful Links column SHALL show Company, Pricing, Leadership,
  Blog, and Contact
- **AND** the Navigational column SHALL show Join Us, Blog, Privacy & Policy,
  and Terms & Condition
- **AND** the Office column SHALL show an address, a phone number, and an
  email address

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom bar is rendered
- **THEN** it SHALL show a copyright notice with a paraphrased "made with ♥"
  credit (no Colorlib attribution)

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
`apps/nebuly/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/nebuly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

1. `src/App.tsx` → `src/app/page.tsx`: the `useEffect` that set
   `document.title` is dropped — static export has no runtime title; the
   title/description live in the `metadata` export of `src/app/layout.tsx`
   ("Nebuly — Cloud Services", ported from the twin's `index.html` title).
2. `src/index.css` → `src/app/globals.css`: adds the conventions-required
   `@source '../..'` and `@source '../../../../packages/ui/src'` lines; the
   class-based `@custom-variant dark` and the whole `@theme` token table are
   kept 1:1.
3. Google Fonts `<link>` tags (Work Sans 400–700) move from `index.html`
   into the root layout's `<head>`; `next/font` is not used because its
   bundler-only loader does not run under vitest.
4. `'use client'` on exactly 4 files: `Header` (scroll state + mobile menu +
   Escape listener), `Domain` (form state + zod validation), `Faq`
   (accordion state) and `Testimonials` (carousel state). The other 9
   components, `icons`, `data`, `page` and `layout` stay server components
   (footer year renders once at build).
5. ui-import swap: `@free-react-templates/ui` → `@free-nextjs-templates/ui`
   (`cn` in Header, Domain, Faq and Footer — the twin's only ui imports).
6. `App.test.tsx` → `page.test.tsx` (the `document.title` assertion moves
   out; the 11-id section order, the section headings, and the
   header/main/contentinfo landmarks keep) + a new `layout.test.tsx`
   (title / description / Work Sans stylesheet / `lang`).
7. `main.tsx`, `index.html`, `vite.config.ts`, `vitest.config.ts` (Vite) are
   replaced by `next.config.mjs` (`output: 'export'`, `images.unoptimized`),
   `postcss.config.mjs`, `vitest.config.ts` (jsdom + automatic JSX runtime)
   and `src/test/setup.ts`.
8. Copy deltas: **NONE** — every string in the port is byte-identical to the
   React twin (strict `diff` on the shared files).
9. Assets: picsum seeds `nebuly-hero`, `nebuly-faq`, `nebuly-blog-1..3` are
   kept 1:1 (already placeholders in the twin); no copied assets.
10. Anchor navigation stays plain `<a href="#...">` (hash-only single page —
    `next/link` adds nothing over in-page anchors and the twin used `<a>`).
11. `zod` dependency added to `apps/nebuly/package.json` (the twin's Domain
    schema), resolved from the workspace root.

## Verification checklist

- [x] `bash scripts/verify-app.sh nebuly` passes (typecheck + lint + vitest
      100% coverage + static-export build)
- [x] Section order matches the original 1:1 (navbar → hero → partner strip →
      domain search → cloud services → feature row → counter band → CTA strip
      → FAQ → pricing → testimonials → blog → footer)
- [x] Tokens wired through `@theme`: brand indigo `#3f52e3`, accent green
      `#21bf73`, hover `#1da966` / `#293ee0`, pink `#ff8ba7`, footer `#421b9b`,
      light `#f8f9fa`, navy `#203d67`
- [x] Work Sans loaded via Google Fonts `<link>` in the root layout `<head>`
- [x] Navbar transparent over hero, solid on scroll; green rounded CTA;
      mobile toggle with aria-expanded
- [x] Hero: royal-blue band, illustration left / text right, green "Get in
      touch" button
- [x] Domain form validates (zod) with success state; TLD pills + price rows
      rendered
- [x] Counter band on `#3f52e3`; FAQ accordion one-open-at-a-time with brand
      indigo active toggle; pricing 4 tiers; testimonial carousel with
      controls
- [x] Placeholder images use `https://picsum.photos/seed/nebuly-<n>/<w>/<h>`;
      no assets copied from the original
- [x] Footer purple `#421b9b`; social icons are inline SVGs
- [x] Dark-mode `.dark` variants per repo conventions
- [x] `'use client'` only on Header, Domain, Faq, Testimonials
- [x] Strict `diff` vs the React twin shows no copy deltas
- [x] README status counts regenerated
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
