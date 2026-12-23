# Template: Allure (Model Agency)

## Purpose

Allure is a single-page fashion model agency website template in the
free-nextjs-templates monorepo. It is the Next.js recreation of the ColorLib
"Modelo" category design (see TEMPLATES.md — the first unchecked item at
claim time; THREE copies of this item exist in this repo — Beauty, Business
and Fashion), built under the monorepo stack: Next.js App Router + React 19 +
Tailwind CSS 4 + TypeScript, statically exported (`output: 'export'`).

The original is a high-fashion editorial agency page with a
purple/black/white identity: a fixed near-black header ("Allure." logo;
Home / About us / Models / News / Contact nav with purple active blocks; a
big purple "Submit your portfolio" block bottom-right; a fullscreen
hamburger menu), a vertical fixed social rail (Facebook / Twitter /
Instagram), a full-screen hero slider of purple-graded editorial model
portraits ("Show Stopper." 130px headline + "Jessica Smith. 22. Model."
subtitle, 01-03 square indicators, a white Previous/Next box), a white
"Model Management" intro with three animated counters (173 Models @ The
Agency / 2190 Modeling Contracts / 25 Model Recruitors), a masonry "See the
Models." grid (rotated -90° section title on a black band, All/Female/Male/
Children filters, a purple "+" see-all square, nine mixed-size model tiles
with a black hover overlay showing name + "View Portfolio"), a "Model of the
week." split block (photo slider left, right: "Samantha Smith" title,
lorem, an Age/Height/Shoes/Hair/Eyes stat list, an underlined "View Full
Profile" link and a purple "Bookings" button), a black "Contact us." block
with a Name/E-mail/Message form + "Send Message" button, and a white footer
(logo "Allure." + "Model Agency" tagline, copyright, and four office
columns: Milan, Paris, New York, London). Allure recreates that structure
section-for-section with matching layout, colors, typography, and content
types (no source assets copied).

## Design reference (replication findings)

- **Primary source for this port:** the React pipeline's app + spec —
  `/root/free-react-templates/apps/allure` and
  `openspec/specs/template-allure/spec.md` — which analyzed the live
  preview DOM (`https://preview.colorlib.com/theme/modelo/`) and the
  TEMPLATES.md screenshot (`modelo-free-template.jpg`) in detail. This spec
  carries the same section order, tokens and content decisions.
- **Section order (1:1):**
  1. `header` (fixed, `background: #0b0208`, `border-bottom: solid 2px
#5b0857`, z-index high): text logo `Allure.` (bold white, period
     `#690772`); centered nav Home, About us, Models, News, Contact with a
     purple `#690772` block on the active/hovered link; a big purple
     "Submit your portfolio" CTA block pinned bottom-right of the header;
     hamburger → fullscreen menu (nav links with purple periods + the
     portfolio CTA, close control).
  2. `social rail` (fixed vertical rail, left edge, centered vertically):
     Facebook, Twitter, Instagram inline-SVG brand icons, `#121212`,
     hover `#690772`.
  3. `home` (full-screen hero slider, 3 slides): purple-graded seeded
     photo background (`bg-brand/40` wash), centered `home_title` "Show
     Stopper." (≈130px white) + `home_subtitle` "Jessica Smith. 22. Model."
     (white), square 01/02/03 indicators bottom-left (active = purple),
     white Previous/Next box bottom-right (`#dcdce1` divider, hover
     `#690772`); 6s autoplay with wrap-around.
  4. `intro` (white `#about`): "Model Management." h2 (`#121212`, period
     `#690772`), two descriptive paragraphs (`#777777`), three milestones —
     large purple counters `#690772` (173 "Models @ The Agency", 2190
     "Modeling Contracts", 25 "Model Recruitors") with dark `#121212`
     titles; counters animate from 0 when scrolled into view
     (IntersectionObserver, instant final values when unavailable).
  5. `models` (`#models`): 277px black band (80% width) with the title
     "See the Models." h1 rotated -90° (period `#690772`), All / Female /
     Male / Children filter buttons right (active `#751b7e`), a purple
     `#751b7e` 144px "+" see-all square bottom-right; masonry grid of nine
     model tiles (mixed 20%/40% spans) with distinct names, hover overlay
     `bg-black/85` → name 30px bold white + "View Portfolio" link.
  6. `week_model` (white, aria-label "Model of the week"): black band with
     the rotated title "Model of the week." right-aligned; left photo
     slider (3 seeds, Previous/Next white box, 6s autoplay); right —
     "Samantha Smith" h3 (`#121212`), paragraph (`#777777`), stat list
     Age 20 / Height 1.79m / 5'10" / Shoes 38 / Hair brown / Eyes brown
     (labels `#121212`, values `#949494`, `#dcdce1` row rules), underlined
     "View Full Profile" link, purple `#751b7e` "Bookings" button (hover
     `#121212`).
  7. `contact` (80%-width black block): "Contact us." h2 (white, period
     `#751871`), Name + E-mail inputs side by side and a Message textarea
     (transparent bg, white text, `#ffe5e5` border, placeholder `#a4a4a4`,
     focus border `#751b7e`), purple "Send Message" submit (hover white +
     dark text) → `role="status"` thank-you, form button replaced.
  8. `footer` (white): "Allure." logo (`#121212`, period `#751b7e`),
     "Model Agency" tagline (`#cecfd1`), copyright (`#616161`), four
     office columns Milan / Paris / New York / London (`#121212` titles,
     `#777777` lines: street, city, phone), and the repo-standard
     Component Dock credit line.
- **Design tokens:** brand purple `#690772`, deep purple `#751b7e`,
  brand-dark `#5c0964`, header `#0b0208` + border `#5b0857`, ink `#121212`,
  black bands `#000000`, greys `#505050` (slider nav) / `#616161`
  (copyright) / `#777777` (body) / `#949494` (stat values) / `#a4a4a4`
  (placeholders) / `#cecfd1` (tagline) / `#dcdce1` (rules), primary-50…900
  purple scale (so shared `Button` `primary` variants resolve purple),
  fonts Roboto (body/nav/social) + Poppins (display/headings) via Google
  Fonts; square buttons; 130px hero title; rotated -90° section titles on
  black bands.
- **Recreation decisions:** brand name "Allure" (the source brand words
  never appear); nine distinct model names (the source repeats one name on
  all tiles); hero subtitle model names paraphrased per slide; all photos →
  seeded picsum placeholders (`picsum.photos/seed/allure-<n>/<w>/<h>`); social
  brand glyphs → inline SVG `BrandIcon` (lucide dropped brand icons);
  counters animate on scroll into view.

### Next.js port deltas (vs the React twin)

1. `index.html`/`main.tsx`/`App.tsx` → `src/app/layout.tsx`/`page.tsx`;
   the twin's `document.title = 'Allure — Model Agency'` effect →
   `metadata.title` (static export has no runtime `document.title`
   effect); the twin's `<meta name="description">` copy →
   `metadata.description`.
2. Roboto + Poppins via the twin's exact Google Fonts `<link>` URL in the
   layout `<head>` with `display=swap`.
3. All navigation is same-page anchors so no `next/navigation`/`next/link`
   (plain `<a>`).
4. `'use client'` on exactly 6 components (Navbar — mobile-menu state;
   Hero — slide index + autoplay; Intro — counter animation state;
   Models — category filter; WeekModel — photo slider state; Contact —
   submitted state), 3 server (SocialRail, Footer, BrandIcon);
   `page.tsx` is a server component composing Navbar (banner) → `main`
   (SocialRail, Hero, Intro, Models, WeekModel, Contact) → Footer
   (contentinfo).
5. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (app root + `packages/ui/src`); the `@custom-variant dark` block
   is kept for parity with the twin's stylesheet even though this template
   ships no toggle (its `dark:` classes never activate).
6. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (WeekModel and Contact use `Button`;
   Navbar, Hero, Models, Contact use `cn`).
7. `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted
   via `metadata`), component tests ported 1:1; `src/test/setup.ts` =
   jest-dom only.
8. The Intro counter's `IntersectionObserver` fallback (final values
   rendered when the API is absent, e.g. jsdom) is unchanged — it runs in
   both server prerender and client, so no `typeof window` guard is needed
   beyond the twin's own `typeof IntersectionObserver === 'undefined'`
   check.
9. No `homepage` field / deploy config — the Next demo deploy target is an
   open decision (see `PIPELINE.md`).

Allure lives in `apps/allure` and uses shared components from `packages/ui`
(Button, cn).

## Requirements

### Requirement: Header / navigation

The system SHALL render a fixed dark header with a text logo, primary
navigation, and a portfolio CTA.

#### Scenario: Header content

- **GIVEN** the Allure page is rendered
- **WHEN** the header is displayed
- **THEN** it SHALL show the site name "Allure" in bold white type with a
  purple period, on the left
- **AND** it SHALL show uppercase nav links Home, About us, Models, News,
  and Contact
- **AND** the active or hovered nav link SHALL get a purple (#690772)
  background block
- **AND** it SHALL show a purple "Submit your portfolio" call-to-action
  block at the bottom right
- **AND** the header SHALL have a dark purple bottom border (#5b0857)

#### Scenario: Mobile menu

- **GIVEN** the header is displayed on a narrow viewport
- **WHEN** the user activates the hamburger button
- **THEN** a fullscreen menu SHALL open showing the nav links (with purple
  periods) and the "Submit your portfolio" link
- **AND** activating the close control SHALL close the menu

### Requirement: Social rail

The system SHALL render a fixed vertical social rail with three social links.

#### Scenario: Social links

- **GIVEN** the page is rendered
- **WHEN** the social rail is displayed
- **THEN** it SHALL show Facebook, Twitter, and Instagram links in bold
  dark type
- **AND** hovering a link SHALL color it the brand purple (#690772)

### Requirement: Hero slider

The system SHALL render a full-screen hero slider with a photo background,
an oversized headline, a subtitle, slide indicators, and prev/next controls.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero section is displayed
- **THEN** it SHALL show a full-screen purple-graded model portrait
  background
- **AND** it SHALL show the headline "Show Stopper." in very large white
  type (≈130px)
- **AND** it SHALL show a subtitle line with a model name and stats
  ("Jessica Smith. 22. Model.") in white
- **AND** it SHALL show square slide indicators numbered 01, 02, 03
- **AND** it SHALL show a white Previous/Next control box at the bottom
  right

#### Scenario: Hero slide advance

- **GIVEN** the hero slider is displayed
- **WHEN** the user clicks Next/Previous or the slider advances
- **THEN** the slide SHALL change (photo + copy) and the active indicator
  SHALL update

### Requirement: Intro and milestones

The system SHALL render a white intro section with a title, descriptive
text, and three animated counters.

#### Scenario: Intro content

- **GIVEN** the page is rendered
- **WHEN** the intro section is displayed
- **THEN** it SHALL show the heading "Model Management" in dark type with a
  purple accent
- **AND** it SHALL show one or two descriptive paragraphs
- **AND** it SHALL show three milestones with large purple counters —
  173 "Models @ The Agency", 2190 "Modeling Contracts", 25 "Model
  Recruitors" — and dark titles

#### Scenario: Counter animation

- **GIVEN** the milestones are on screen
- **WHEN** they scroll into view
- **THEN** the counters SHALL animate from 0 up to their target values

### Requirement: Models grid

The system SHALL render a masonry models grid with a rotated section title,
category filters, a see-all link, and hover overlays.

#### Scenario: Grid content

- **GIVEN** the page is rendered
- **WHEN** the models section is displayed
- **THEN** it SHALL show the rotated (-90°) title "See the Models." on a
  black band
- **AND** it SHALL show All / Female / Male / Children filter buttons, the
  active one with a deep-purple (#751b7e) background
- **AND** it SHALL show a purple square "+" see-all link
- **AND** it SHALL show nine model photo tiles in mixed sizes (20% / 40%
  widths) with distinct model names

#### Scenario: Hover overlay

- **GIVEN** a model tile is displayed
- **WHEN** the user hovers over it
- **THEN** a near-black overlay SHALL appear with the model's name in bold
  white and a "View Portfolio" link

#### Scenario: Filtering

- **GIVEN** the models grid is displayed
- **WHEN** the user clicks a category filter (e.g. Female, Male, Children)
- **THEN** the grid SHALL show only tiles of that category and the clicked
  filter SHALL become active

### Requirement: Model of the week

The system SHALL render a split block with a photo slider on the left and a
featured-model profile on the right.

#### Scenario: Profile content

- **GIVEN** the page is rendered
- **WHEN** the model-of-the-week section is displayed
- **THEN** it SHALL show the rotated title "Model of the week." on a black
  band
- **AND** it SHALL show a photo slider (with Previous/Next controls) on the
  left
- **AND** it SHALL show the model's name ("Samantha Smith"), a description
  paragraph, and a stat list: Age 20, Height 1.79m / 5'10", Shoes 38, Hair
  brown, Eyes brown
- **AND** it SHALL show an underlined "View Full Profile" link and a purple
  "Bookings" button

### Requirement: Contact form

The system SHALL render a black contact block with a title and a working
contact form.

#### Scenario: Contact content

- **GIVEN** the page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show the heading "Contact us." in large white type
  with a purple accent
- **AND** it SHALL show Name and E-mail inputs side by side, and a Message
  textarea
- **AND** inputs SHALL show a purple border on focus/hover
- **AND** it SHALL show a "Send Message" submit button that turns white
  with dark text on hover

#### Scenario: Form submission

- **GIVEN** the contact form is displayed
- **WHEN** the user fills the required fields and submits
- **THEN** the form SHALL submit without a page reload and show a success
  state

### Requirement: Footer

The system SHALL render a white footer with a logo/tagline block, a
copyright line, and four office columns.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Allure." logo with the tagline "Model Agency"
- **AND** it SHALL show a copyright line
- **AND** it SHALL show four office columns — Milan, Paris, New York,
  London — each with a street address and phone number

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Allure app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose header, social rail, hero, intro, models
  grid, model of the week, contact, and footer inside the main landmark in
  the original's order
- **AND** the document title SHALL be "Allure — Model Agency" (via the
  `metadata` export of the root layout)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/allure/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the PR; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/allure/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `bash scripts/verify-app.sh allure` passes: typecheck → lint →
      vitest (100% coverage) → static-export build.
- [x] Header — "Allure." wordmark, five uppercase nav links with purple
      active block, "Submit your portfolio" CTA, #5b0857 bottom border,
      fullscreen mobile menu opens/closes (incl. on link click).
- [x] Social rail — Facebook / Twitter / Instagram inline-SVG links.
- [x] Hero — full-screen graded photo, "Show Stopper." ≈130px headline,
      model subtitle, 01/02/03 indicators, white Previous/Next box,
      autoplay + wrap-around.
- [x] Intro — "Model Management." heading, two paragraphs, three
      counters 173 / 2190 / 25 with labels, animated on scroll into view.
- [x] Models — rotated "-90°" "See the Models." title on the black band,
      four filters (active purple), purple "+" see-all square, nine
      mixed-size tiles with distinct names + hover overlay.
- [x] Model of the week — rotated title band, photo slider with
      Previous/Next, Samantha Smith profile, five stat rows, underlined
      "View Full Profile", purple "Bookings" button.
- [x] Contact — black block, "Contact us." heading, Name/E-mail/Message
      form, purple focus borders, "Send Message" → `role="status"`
      thank-you.
- [x] Footer — "Allure." logo, "Model Agency" tagline, copyright, four
      office columns (Milan / Paris / New York / London) with addresses
      and phone numbers.
- [x] Page composition — banner / main / contentinfo landmarks, section
      order, title via `metadata`.
- [x] All images are picsum-seeded placeholders (no source assets).
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
