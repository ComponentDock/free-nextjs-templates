# Template: Swish (Basketball School Template)

## Purpose

Swish is a single-page basketball-school website template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Basketball" website template (see TEMPLATES.md, line 349), built
under the React pipeline's assigned name (**Swish**) per the monorepo
naming mandate (never reuse the ColorLib source name), with the monorepo
stack: Next.js App Router (static export) + React 19 + Tailwind CSS 4 +
TypeScript.

The reference is a sporty basketball-school landing: a white navbar with a
phone number and REGISTER button, a cream hero with the split headline
"DEFEND &" (orange) / "DOMINATE" (black) and an orange "learn more" CTA,
an "About us / Welcome to Basketball School" split, an Upcoming Event
section with two date cards, a "Learn About Basketball" video block, a
Recreational Program split, a Player info card row, an "Our Gallery /
Latest Player Showcase" image grid, a "From The Blog / Latest News &
Update" post row, a "Follow Us Instagram" tile grid, and a five-column
footer with a newsletter form.

Brand colors: orange `#ff8b23` (primary accent — headline span, `.btn_1`
buttons, section small titles on hover, icons), light peach `#fdcb9e`
(button bottom border, hover states), darker orange `#f5790b` (hover
fill), headings `#2a2a2a`, body text `#666666`, muted gray `#999999`,
light section background `#f9f9ff`, cream hero background `#fdf8f3`.
Headings use Playfair Display (serif, weight 400/600/700/900); the hero
h1 uses Open Sans 800 uppercase; body uses Roboto 14px.

> NAMING NOTE: the ColorLib source name / slug is FORBIDDEN as the app
> name. **Swish** is the React pipeline's assigned name for this row,
> reused 1:1 — no collision with `apps/`, `openspec/specs/` or
> TEMPLATES.md. Source slug + preview URL are recorded below.

## Design reference (replication findings)

- **Original:** ColorLib "Basketball" — basketball school/club landing
  (source: https://colorlib.com/wp/template/basketball/). Categories in
  TEMPLATES.md: **Bootstrap (349)** and **Sports (2923)** — TWO
  `- [ ] **Basketball**` duplicate rows, both pointing at
  https://colorlib.com/wp/template/basketball/ (claim flips line 349
  `[~]` early; both flip `[x]` together at bookkeeping — same
  duplicate-row pattern as `canvas`/`settle`/`atelier`). A THIRD row,
  `Thebasketball` (lines 1963 / 2931), is a DIFFERENT template mapped to
  `hoopside` — not this template.
- **Live preview:** https://preview.colorlib.com/theme/basketball/ —
  fetched and analyzed in the React prep; HTML (43 KB) and stylesheet
  `css/style.css` (135 KB) were the source of the token/evidence table
  below. Screenshot and preview agree (cream hero, orange accents,
  "Defend & Dominate" split headline, white navbar) — the preview DOM is
  authoritative.
- **Screenshot:** `basketball-free-template.jpg` (1200×946) in
  TEMPLATES.md, reviewed visually in the React prep.
- **Fonts:** body `font-family: "Roboto", sans-serif`, `font-size: 14px`,
  paragraphs `#666666`; headings `h1–h6` `font-family: "Playfair
Display", serif`, `color: #2a2a2a`; hero h1 `.banner_text h1`
  `font-family: "Open Sans", sans-serif`, `font-weight: 900`,
  `text-transform: uppercase`, 80px/1 black; `.section_tittle h2` 36px/46px
  weight 700 `#2a2a2a` with an orange underline bar; small section
  overlines (`.section_tittle h4`) Playfair Display 600 uppercase 14px
  `#666666`. Google Fonts via `<link>` (Roboto 300/400/500, Playfair
  Display 400/600/700/900, Open Sans 800) — ported to the root layout
  `<head>` in this repo.
- **Buttons:**
  - `.btn_1` ("learn more"): `padding: 13px 35px`, `background: #ff8b23`,
    white 12px uppercase text + right angle icon; hover → white bg, orange
    text, 2px orange border.
  - `.btn_2` ("View Details" / REGISTER): `padding: 13px 47px`,
    `background: #ff8b23`, white uppercase 12px,
    `border-bottom: 4px solid #fdcb9e`; hover → `#f5790b` solid.
  - Newsletter submit (`.click-btn`): full-width orange uppercase button.
- **Section order (1:1 from the preview DOM, as ported from the React
  twin's `App.tsx`):**
  1. Header top bar: phone `+02 213 - 256 (365)` + `REGISTER` button.
  2. Navbar: logo "Swish" + menu: Home · About us · team · gallery ·
     Pages (dropdown: Elements, Single blog) · blog · Contact; mobile
     burger toggle.
  3. Hero (`#home`): h1 "Defend & / Dominate" (first line orange
     `#ff8b23`, second line `#2a2a2a`), gray paragraph, `learn more`
     btn_1 + right illustration image (picsum placeholder).
  4. About (`#about`, `bg-light`): overline "About us", h2 "Welcome to
     Basketball School", two paragraphs, `read more` button, left image.
  5. Upcoming Event (`#events`): overline "Upcoming Event", h2 "Land
     Morning Blessed", two event cards (orange date block 15 / jun, time
     "12:00 AM - 12:30 AM", "Sandis peter", description, `View Details`
     btn_2 with peach bottom border).
  6. Learn (`#learn`, `bg-light`): overline "free tutorial", h2 "Learn
     About Basketball", two paragraphs, video image with a centered
     circular orange play button (toggles `playing` state).
  7. Program (`#program`): overline "Recreational Program", h2 "Deep
     which above behold an woter set a herb dry days.", two paragraphs,
     `read more`, image on the left (mobile order swap).
  8. Players (`#players`, `bg-light`): overline "Our Team", h2 "Meet the
     Players", three cards (round picsum portrait, "Jequline Dodge",
     "Swords Club", bio).
  9. Gallery (`#gallery`): overline "Our Gallery", h2 "Latest Player
     Showcase", six-tile responsive grid with hover caption "Swords Club
     vs Uknights Club".
  10. Blog (`#blog`, `bg-light`): overline "From The Blog", h2 "Latest
      News & Update", four post cards (date "12 march, 2019", title,
      tag "Sports news", "2 Comments").
  11. Social (`#social`): overline "Social Media", h2 "Follow Us
      Instagram", six square tiles with an orange Instagram icon overlay
      on hover.
  12. Footer (`#register`, `bg-ink` #2a2a2a): five columns (Top
      Products, Quick Links, Features, Resources — link lists;
      Newsletter — email input + orange `subscribe` button with inline
      validation), copyright bar "© 2026 Swish — Basketball school
      template" + three BrandIcon socials, Component Dock credit band.
- The template ships multiple inner pages (blog single, elements,
  contact) — NOT required; recreate the index single page only.
- Provenance: the design's own copy names the sport ("Basketball School"
  headings etc.) — that is content ported 1:1 from the twin, not
  provenance; provenance strings (the source site's name/domain) appear
  nowhere under `apps/swish/`.

## Design tokens

Measured from the live theme stylesheet (not sampled from the screenshot)
and carried over from the React prep:

<!-- token-extra:2026-10-23 -->

| Token             | Value     | Evidence in the reference                                                                                                                                                                                                                                                                                                 |
| ----------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accent (measured) | `#415094` | paints it ×7 — `color` on `.genric-btn.link`; style.css (135,505 B, sha256 eecdc84e2994) · <https://preview.colorlib.com/theme/basketball/> — declared only by `.genric-btn.link` in the shared sheet — 7 declaring rule(s), every one hanging off a class the page markup never uses (block absent from the page markup) |

Brand axis (the `@theme` tokens this port ships 1:1, all measured from
`css/style.css` in the React prep):

| Token                       | Value                            | Evidence in the reference                                 |
| --------------------------- | -------------------------------- | --------------------------------------------------------- |
| Brand (primary accent)      | `#ff8b23`                        | `.btn_1`/`.btn_2` background, headline span, icons, hover |
| Brand dark (hover fill)     | `#f5790b`                        | `.btn_2:hover`                                            |
| Peach (btn_2 bottom border) | `#fdcb9e`                        | `border-bottom: 4px solid` on `.btn_2`                    |
| Ink (headings)              | `#2a2a2a`                        | `h1–h6` color, footer background                          |
| Body (paragraphs)           | `#666666`                        | `p` color                                                 |
| Muted (overlines)           | `#999999`                        | `.section_tittle h4`                                      |
| Light section bg            | `#f9f9ff`                        | about / learn / players / blog backgrounds                |
| Cream hero bg               | `#fdf8f3`                        | `.banner_part`                                            |
| Font sans                   | Roboto 300/400/500/700           | body `font-family`, 14px/1.7                              |
| Font display                | Playfair Display 400/600/700/900 | `h1–h6`                                                   |
| Font hero                   | Open Sans 800                    | `.banner_text h1`                                         |

The measured `#415094` accent only paints classes the page never uses
(as recorded above), so the shipped palette is the brand axis.

## Requirements

### Requirement: Header with top bar and navbar

The system SHALL render a white header with a top bar (phone + REGISTER
button) and a navbar with the logo and menu.

#### Scenario: Top bar

- **GIVEN** the Swish app is rendered
- **WHEN** the page loads
- **THEN** the top bar SHALL show the phone number `+02 213 - 256 (365)`
  with an orange phone icon
- **AND** a `REGISTER` button SHALL be present on the right

#### Scenario: Navbar menu

- **WHEN** the navbar renders
- **THEN** the logo SHALL read "Swish" with an orange basketball icon
- **AND** the menu SHALL list Home · About us · team · gallery · Pages ·
  blog · Contact in that order
- **AND** Pages SHALL open a dropdown with "Elements" and "Single blog"

#### Scenario: Mobile menu

- **GIVEN** a viewport narrower than the desktop breakpoint
- **WHEN** the menu is collapsed
- **THEN** a hamburger toggle SHALL be shown with `aria-expanded`
  reflecting the menu state
- **AND** activating it SHALL reveal the nav links stacked vertically

### Requirement: Hero banner

The system SHALL render a cream hero with the split headline, subtext and
an orange CTA.

#### Scenario: Hero content

- **GIVEN** the hero section is rendered
- **WHEN** the section loads
- **THEN** the headline SHALL be "Defend &" in orange `#ff8b23` on the
  first line and "Dominate" in `#2a2a2a` on the second line (uppercase,
  Open Sans 800)
- **AND** a gray paragraph SHALL read "They are to sea i waters female
  from lights. Deep had divided to which had. For it saw firmament face
  whales."
- **AND** a `learn more` orange button with a right-arrow icon SHALL be
  present
- **AND** the section SHALL show a basketball-themed image on the right
  (picsum placeholder)

### Requirement: About section

The system SHALL render a split about section (image left, text right).

#### Scenario: About content

- **GIVEN** the about section is rendered
- **WHEN** the section loads
- **THEN** the overline SHALL read "About us"
- **AND** the heading SHALL read "Welcome to Basketball School"
- **AND** two paragraphs of school copy SHALL be shown
- **AND** a `read more` button SHALL be present
- **AND** a school photo (picsum placeholder) SHALL sit on the left

### Requirement: Upcoming Event section

The system SHALL render an upcoming-event section with two event cards.

#### Scenario: Event card

- **GIVEN** the events section is rendered
- **WHEN** the section loads
- **THEN** the overline SHALL read "Upcoming Event" and the heading
  "Land Morning Blessed"
- **AND** two event cards SHALL be shown, each with an orange date block
  (day "15", month "jun"), the time "12:00 AM - 12:30 AM", the name
  "Sandis peter", a short description and a `View Details` button

### Requirement: Learn About Basketball video block

The system SHALL render a split video block with a play button.

#### Scenario: Video block

- **GIVEN** the learn section is rendered
- **WHEN** the section loads
- **THEN** the overline SHALL read "free tutorial" and the heading
  "Learn About Basketball"
- **AND** a play button (circular, orange, aria-label "Play video")
  SHALL be shown over the video image
- **AND** activating it SHALL toggle a `playing` state (visually filling
  the button) — no external video required

### Requirement: Recreational Program section

The system SHALL render a second split section (image left on mobile,
right-to-left swap on desktop handled by `md:order-*`).

#### Scenario: Program content

- **GIVEN** the recreational section is rendered
- **WHEN** the section loads
- **THEN** the overline SHALL read "Recreational Program"
- **AND** the heading SHALL read "Deep which above behold an woter set a
  herb dry days."
- **AND** two paragraphs and a `read more` button SHALL be shown

### Requirement: Player info cards

The system SHALL render three player cards.

#### Scenario: Player card

- **GIVEN** the player section is rendered
- **WHEN** the section loads
- **THEN** three cards SHALL be shown, each with a player photo (picsum
  placeholder), the name "Jequline Dodge", a short bio and the club
  "Swords Club"

### Requirement: Gallery grid

The system SHALL render a responsive six-tile gallery grid.

#### Scenario: Gallery tiles

- **GIVEN** the gallery section is rendered
- **WHEN** the section loads
- **THEN** the overline SHALL read "Our Gallery" and the heading
  "Latest Player Showcase"
- **AND** six image tiles SHALL be shown, each with a hover caption
  "Swords Club vs Uknights Club"

### Requirement: Blog posts

The system SHALL render four blog post cards.

#### Scenario: Post card

- **GIVEN** the blog section is rendered
- **WHEN** the section loads
- **THEN** the overline SHALL read "From The Blog" and the heading
  "Latest News & Update"
- **AND** four cards SHALL be shown, each with the date "12 march,
  2019", a post title, the tag "Sports news" and "2 Comments"

### Requirement: Instagram-style social grid

The system SHALL render a six-square image grid under "Follow Us
Instagram".

#### Scenario: Social tiles

- **GIVEN** the social section is rendered
- **WHEN** the section loads
- **THEN** the overline SHALL read "Social Media" and the heading
  "Follow Us Instagram"
- **AND** six square image tiles SHALL be shown with Instagram icon
  overlays

### Requirement: Footer

The system SHALL render a dark five-column footer with a newsletter form.

#### Scenario: Footer content

- **GIVEN** the footer is rendered
- **WHEN** the footer loads
- **THEN** it SHALL have a dark background (`#2a2a2a`) with five columns:
  "Top Products", "Quick Links", "Features", "Resources" (link lists)
  and "Newsletter" (email input + orange `subscribe` button)
- **AND** the newsletter SHALL validate the email and show a success
  confirmation on valid submit, an error on invalid input
- **AND** a copyright line SHALL read "© 2026 Swish — Basketball school
  template"

### Requirement: Page composition

The system SHALL compose all sections in a single page with proper
landmarks and page metadata.

#### Scenario: Full page render

- **GIVEN** the Swish app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header in the banner landmark, all
  sections in the main landmark, and the footer in the contentinfo
  landmark
- **AND** the page metadata title SHALL be "Swish — Basketball School
  Template"
- **AND** the page SHALL be fully responsive from 320px to 1920px (hero
  and splits stack on mobile)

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
under `apps/swish/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or a provenance filename — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead. The design's own copy (which
names the sport in headings) is content, ported 1:1 from the twin, and is
not provenance.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/swish/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

The React twin (`/root/free-react-templates/apps/swish`) is the primary
reference; the port converts its Vite conventions to Next.js App Router
conventions and nothing else:

- [x] `index.html` `<title>`/description → `metadata` export in
      `src/app/layout.tsx` ("Swish — Basketball School Template"; the
      description is ported verbatim except "built with React" → "built
      with Next.js") — static export has no runtime `document.title`
      (the twin's `App.tsx` `document.title` effect is dropped)
- [x] `index.html` Open Sans `800` + Playfair Display
      `400;600;700;900` + Roboto `300;400;500;700` Google Fonts
      `<link>` → root layout `<head>` (preconnect ×2 + stylesheet)
- [x] Vite `src/index.css` → `src/app/globals.css` (the Tailwind
      `@import` + the conventions-required `@source` lines; no
      `@custom-variant dark` — this template has no dark mode; the
      `@theme` tokens ported 1:1, the font comment reworded for the root
      layout, no source name in the tree)
- [x] `main.tsx`/`App.tsx` → `src/app/page.tsx` (server component:
      Header + main (Hero → About → Events → Learn → Program → Players →
      Gallery → Blog → Social) + Footer)
- [x] `'use client'` on exactly 3 files (`Header.tsx` — mobile menu +
      Pages dropdown state; `Learn.tsx` — play toggle state;
      `Footer.tsx` — newsletter form state); the other 10 components,
      `page` and `layout` stay server components
- [x] ui import swap `@free-react-templates/ui` →
      `@free-nextjs-templates/ui` (`cn` in Header + Learn — the twin's
      only two ui imports)
- [x] `App.test.tsx` → `page.test.tsx` (landmark + section-heading
      assertions; the `document.title` assertion moves to
      `layout.test.tsx`) + `layout.test.tsx` (title/description/Open
      Sans + Playfair Display + Roboto stylesheet/`lang`); the 13
      component test files port 1:1
- [x] app-level `vitest.config.ts` carries the vitest `oxc` jsx
      automatic-runtime override (the tsconfig sets `"jsx": "preserve"`)
- [x] plain `<img>` tags + hash anchors (static-export-safe); no
      react-router or Vite APIs (`import.meta.env`, plugins) anywhere
- [x] NO deploy config (next-demo deploy target is an open decision)
- [x] Footer credit band: already present in the twin (no addition
      needed this run)

## Verification checklist

- [x] `bash scripts/verify-app.sh swish` passes (typecheck + lint + 100%
      coverage + build)
- [x] `npx tsc --noEmit` exit 0, 0 errors
- [x] `npx eslint .` exit 0, 0 errors
- [x] `npx vitest run apps/swish` all pass, coverage 100%
      lines/functions/branches/statements
- [x] `npm run build` static export produces `apps/swish/out/index.html`
      (title, Open Sans + Playfair Display + Roboto stylesheet,
      componentdock.com credit, 0 provenance strings, all picsum seeds)
- [x] TEMPLATES.md rows 349 and 2923 marked `[x]` at bookkeeping; README
      status counts regenerated
- [x] `'use client'` on exactly 3 non-test files (Header, Learn, Footer)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit text
- [x] Header — top bar phone `+02 213 - 256 (365)` + REGISTER, "Swish"
      logo with basketball mark, Home / About us / team / gallery / Pages
      (Elements, Single blog) / blog / Contact, mobile burger
- [x] Hero — "Defend &" orange / "Dominate" dark split headline, gray
      paragraph, orange `learn more` CTA, right picsum illustration
- [x] About — "About us" overline + "Welcome to Basketball School" +
      two paragraphs + `read more`, left photo
- [x] Events — "Upcoming Event" / "Land Morning Blessed" + two cards
      with orange 15/jun date blocks, time, name, `View Details`
- [x] Learn — "free tutorial" / "Learn About Basketball" + circular play
      button that toggles `aria-pressed`
- [x] Program — "Recreational Program" + heading, two paragraphs,
      `read more`, image with `md:order-*` swap
- [x] Players — "Our Team" / "Meet the Players" + three cards (portrait,
      name, club, bio)
- [x] Gallery — "Our Gallery" / "Latest Player Showcase" + six tiles
      with hover captions
- [x] Blog — "From The Blog" / "Latest News & Update" + four cards
      (date, title, tag, comments)
- [x] Social — "Social Media" / "Follow Us Instagram" + six tiles with
      BrandIcon overlays
- [x] Footer — five columns + newsletter validation (error/success) +
      copyright + three social links
- [x] Page composition — Header in banner, all sections in main, Footer
      in contentinfo; metadata title "Swish — Basketball School Template"
