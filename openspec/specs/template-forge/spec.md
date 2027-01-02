# Template: Forge (Creative Agency Landing)

## Purpose

Forge is a single-page creative-agency landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Craft" website template (see TEMPLATES.md — the slug repeats
three times: **Bootstrap line 371** (claimed `[~]` this run), **Bootstrap
line 1020** and **line 1536** — one recreation covers all three checklist
rows), built under a different name with the monorepo stack: Next.js (App
Router, static export) + React 19 + Tailwind CSS 4 + TypeScript. The design
was first ported faithfully in the React pipeline
(`/root/free-react-templates/apps/forge`); that app is the PRIMARY
reference for this port, section for section.

The reference is a light, corporate creative-agency landing: a transparent
navbar (over the hero) with an uppercase wordmark, centered nav links and a
right-side search field; a full-screen hero on a cover photo with a 0.4
black overlay, the uppercase headline "WE ARE CREATIVE AGENCY" (Raleway 700,
5rem) with a teal `#20c997` highlighter span, a 60px white circular play
button opening a YouTube lightbox, and "Watch Video" text; a white "Who We
Are" section with the eyebrow "WHO WE ARE", a 70×6px black divider bar, an
uppercase two-part heading with a bold span, an outline-black "Learn More"
button, and a right-hand photo with a 10px `#eee` offset shadow; a
portfolio grid on a blue-gray `#90a8af` background with 4 hover-reveal work
cards and an outline-white "More Portfolio" button; a "Featured Services"
split section with 4 icon cards (Branding, Web Design, App Design, Start
Up); a testimonial carousel on `#f8f9fa` with white quote cards (avatar,
name, role, blockquote) and a 4-item rotation; a full-width teal `#20c997`
CTA band ("Do You Have An Awesome Project In Mind?" + outline-white "Get In
Touch!"); and a dark `#333` footer with About / Contact Info / Quick Links
columns, social icons, and a copyright bar with a heart. Typography is
Raleway (300/400/700) with uppercase treatment on headings and section
titles. Forge recreates that structure section-for-section with matching
layout, colors, typography, and content types (no source assets copied).

## Design reference (replication findings)

Inherited from the React prep's spec
(`/root/free-react-templates/openspec/specs/template-forge/spec.md`), which
analyzed the live preview DOM and stylesheet for that port:

- **Original:** ColorLib "Craft" — Creative Agency Bootstrap HTML Template
  (source: https://colorlib.com/wp/template/craft/). Listed in TEMPLATES.md
  under the Bootstrap category (line 371; the same "Craft" row is
  duplicated at lines 1020 and 1536 — dup-row trap, do not re-claim).
- **Live preview REACHABLE:** `https://preview.colorlib.com/theme/craft/`
  (HTTP 200). DOM fetched and analyzed; stylesheet
  `https://preview.colorlib.com/theme/craft/css/style.css` (55 KB, Bootstrap
  4 base) extracted for tokens; screenshot (`craft-free-template.jpg`,
  1200×946, TEMPLATES.md) reviewed visually.
- **Section order (1:1 from the preview DOM), preserved by the React twin
  and by this port:**
  1. Header — transparent navbar over the hero: uppercase letter-spaced
     wordmark left; centered links Home (`aria-current=page`) / About /
     Services ▾ (dropdown: Branding, Web Design, App Design, Start Up —
     white card, teal `#20c997` hover with black text) / Portfolio /
     Contact (links `rgba(255,255,255,.5)`, active solid white); right
     search form (magnifier icon + "Search..." input); mobile hamburger →
     white slide-in panel with dismiss backdrop + close button,
     `aria-expanded`, link-click close, Escape closes.
  2. Hero (`#home`) — cover photo 1920×1080 at `bg-cover bg-center`,
     `bg-black/40` overlay, white uppercase h1 "We Are **Creative**
     Agency" (5rem, weight 700) with the teal highlighter span
     (`bg-brand` + `box-shadow: .5em 0 0 / -.5em 0 0 #20c997`), 60px
     white circular play button (lucide Play) in a 100px wrap, "Watch
     Video" caption; activating it opens a YouTube lightbox iframe
     (`_VnYSoMI-9Q`, autoplay) with an X close button.
  3. About (`#about`) — white section: eyebrow "Who We Are"
     (`text-secondary` uppercase), 70×6px black divider bar, h2 "We Are
     **Design Agency** That Bring Your Ideas Alive" (uppercase, light +
     bold span), 2 lorem paragraphs, outline-black "Learn More" link →
     `#services`; right: picsum `forge-2/800/600` figure with
     `shadow-[10px_10px_0_#eee]`.
  4. Portfolio (`#portfolio`) — `bg-portfolio` `#90a8af`: centered h2
     "Latest Work"; 2×2 grid of work cards (`forge-3..6`, 900×650) with a
     `bg-black/50` hover overlay revealing "Work Name Here" / "Category
     Here"; outline-white "More Portfolio" button.
  5. Services (`#services`) — white split: eyebrow "Featured Services" +
     divider + h2 "The **Services** That We Are Providing" + 2 lorem
     paragraphs left; 2×2 icon cards right — Branding (lucide Shield) /
     Web Design (Monitor) / App Design (Smartphone) / Start Up (Rocket),
     h3 title + one-line lorem each.
  6. Testimonials (`#testimonials`) — `bg-surface` `#f8f9fa`: centered h2
     "Testimonial"; white quote card (60px round avatar `forge-7..10`
     120×120, name John Smith / Joshua Darren / Megan Ruiz / Sofia
     Alvarez, role "XYZ Inc. Client", blockquote); prev/next round
     controls (wrap-around) + 4 dot indicators with `aria-current`.
  7. CTA — `bg-brand` `#20c997` band: h3 "Do You Have An Awesome Project
     In Mind?", lorem line, outline-white "Get In Touch!" link →
     `#contact`.
  8. Footer — `bg-footer` `#333`: About Forge column (blurb + 4 inline-
     SVG socials Twitter / Facebook / LinkedIn / Instagram), Contact Info
     (Address / Telephone / Email), Quick Links (About, Terms of Use,
     Disclaimers, Contact); copyright bar "Copyright © <year> All Rights
     Reserved | Made with ♥ by Forge — More templates at **Component
     Dock**" (the source's own credit line, replaced per AGENTS.md rule 5).
- **Design tokens (extracted from style.css):** brand teal `#20c997`
  (hover `#1ba87e`, light `#3ce0af`); portfolio `#90a8af`; footer `#333`;
  surface `#f8f9fa`; secondary `#6c757d`; body `#212529`; hero overlay
  `#000` at 0.4; about offset shadow `#eee`; work-hover overlay
  `rgba(0,0,0,.5)`; fonts **Raleway** 300/400/700 (Google Fonts `<link>`);
  section rhythm `py-28` (7em), hero 100vh, divider 70×6px, card radius
  4px, testimonial card padding 40px / avatar 60px, play circle 60px.
- **Recreation name:** Forge (NEW name, differs from ColorLib "Craft").
  App folder `apps/forge`, package `@free-nextjs-templates/forge`.
- **Recreation approach:** seeded picsum placeholders
  (`picsum.photos/seed/forge-<n>/<w>/<h>`: hero 1920×1080, about 800×600,
  work 900×650 ×4, avatars 120×120 ×4); lucide-react icons (Search, Play,
  Shield, Monitor, Smartphone, Rocket, Heart; brand icons as inline SVG —
  lucide has no brand icons); Raleway via Google Fonts; play button opens a
  YouTube lightbox; hero slider → single static hero slide; testimonial
  carousel → rotating quotes with dots; no assets copied.
- Reuse `packages/ui` (`cn` — the Header and Testimonials import it).

## Requirements

### Requirement: Header and navigation

The system SHALL render a transparent header with the site wordmark, nav
links, a dropdown, and a search field.

#### Scenario: Header content

- **GIVEN** the Forge page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL show the site wordmark (uppercase, letter-
  spaced) on the left
- **AND** the header SHALL show nav links: Home, About, Services,
  Portfolio, Contact
- **AND** the header SHALL show a search field with a magnifier icon on
  the right

#### Scenario: Nav link states

- **GIVEN** the header is rendered
- **WHEN** a nav link is inspected
- **THEN** inactive links SHALL be dimmed white (50% opacity) and the
  active link SHALL be solid white

#### Scenario: Header over the hero

- **GIVEN** the page is rendered at desktop width
- **WHEN** the header is inspected
- **THEN** the header background SHALL be transparent over the hero image

#### Scenario: Services dropdown

- **GIVEN** the header is rendered
- **WHEN** the Services toggle is activated
- **THEN** a menu SHALL open with the items Branding, Web Design, App
  Design, Start Up
- **AND** activating a menu item or the toggle again SHALL close it

#### Scenario: Mobile menu

- **GIVEN** the header is rendered on a narrow viewport
- **WHEN** the hamburger toggle is activated
- **THEN** a slide-in panel SHALL open with the nav links and service
  links
- **AND** the toggle, the close button, the backdrop, a link click, or
  the Escape key SHALL close it

### Requirement: Hero section

The system SHALL render a full-screen hero with a background image, dark
overlay, a level-1 headline with a highlighted span, a play button, and
"Watch Video" text.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the uppercase heading "We Are Creative Agency" in
  white, 5rem, weight 700
- **AND** it SHALL highlight a word of the heading with the brand teal
  `#20c997` (highlighter span effect)
- **AND** it SHALL show a 60px white circular play button with a play icon
- **AND** it SHALL show "Watch Video" text below the play button

#### Scenario: Hero background

- **GIVEN** the hero is rendered
- **WHEN** the hero background is inspected
- **THEN** it SHALL use a cover background image at full viewport height
- **AND** it SHALL apply a dark overlay (black at 0.4 opacity)

#### Scenario: Play button opens video

- **GIVEN** the hero play button is rendered
- **WHEN** the user activates it
- **THEN** a video lightbox SHALL open (embedded YouTube player)
- **AND** a close control SHALL dismiss it

### Requirement: About section

The system SHALL render a two-column "Who We Are" section with an eyebrow,
divider bar, heading, text, button, and an image with a decorative offset
shadow.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the uppercase eyebrow "Who We Are" in the
  secondary color
- **AND** it SHALL show a short black divider bar (70×6px) below the
  eyebrow
- **AND** it SHALL show the uppercase heading "We Are Design Agency That
  Bring Your Ideas Alive" with a bold span
- **AND** it SHALL show a "Learn More" button with a black outline
  (2px border, uppercase, no radius)

#### Scenario: About image

- **GIVEN** the about section is rendered
- **WHEN** the right column is inspected
- **THEN** it SHALL show an image with a 10px `#eee` offset shadow

### Requirement: Portfolio section

The system SHALL render a portfolio grid on the blue-gray `#90a8af`
background with hover-reveal work cards and a "More Portfolio" button.

#### Scenario: Portfolio grid

- **GIVEN** the page is rendered
- **WHEN** the portfolio section is displayed
- **THEN** it SHALL show the uppercase title "Latest Work" centered
- **AND** it SHALL show a 2×2 grid of work cards, each with a background
  image

#### Scenario: Work card hover

- **GIVEN** a work card is rendered
- **WHEN** the user hovers over it
- **THEN** a dark overlay SHALL appear with the work name and category
  (e.g. "Work Name Here" / "Category Here") centered

#### Scenario: More Portfolio button

- **GIVEN** the portfolio section is rendered
- **WHEN** the section bottom is inspected
- **THEN** it SHALL show a "More Portfolio" button with a white outline

### Requirement: Services section

The system SHALL render a split "Featured Services" section with four
icon cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the eyebrow "Featured Services", the divider bar,
  and the uppercase heading "The Services That We Are Providing" with a
  bold span
- **AND** it SHALL show four service cards: Branding (shield icon), Web
  Design (monitor icon), App Design (smartphone icon), Start Up (rocket
  icon)
- **AND** each card SHALL show an icon, a level-3 title, and a one-line
  description

### Requirement: Testimonials section

The system SHALL render a testimonial carousel on a light background with
white quote cards containing avatar, name, role, and a quote.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the uppercase title "Testimonial" centered
- **AND** it SHALL show a quote card with a 60px round avatar, a name
  (e.g. "John Smith"), a role (e.g. "XYZ Inc. Client"), and a blockquote

#### Scenario: Testimonial rotation

- **GIVEN** the testimonial carousel is rendered
- **WHEN** the user advances the carousel
- **THEN** a different quote SHALL be displayed
- **AND** dot indicators SHALL reflect the current quote

### Requirement: Call-to-action band

The system SHALL render a full-width teal CTA band with a heading, text,
and a "Get In Touch!" button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA band is displayed
- **THEN** it SHALL use the brand teal `#20c997` background
- **AND** it SHALL show the heading "Do You Have An Awesome Project In
  Mind?" in white
- **AND** it SHALL show a "Get In Touch!" button with a white outline

### Requirement: Footer

The system SHALL render a dark footer with About / Contact Info / Quick
Links columns, social icons, and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show an "About" column with a short text and social
  icons (Twitter, Facebook, Linkedin, Instagram)
- **AND** it SHALL show a "Contact Info" column with Address, Telephone,
  and Email entries
- **AND** it SHALL show a "Quick Links" column (About, Terms of Use,
  Disclaimers, Contact)
- **AND** it SHALL show a copyright line ending with a heart symbol

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main
landmark and a document title.

#### Scenario: Full page render

- **GIVEN** the Forge app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the header in the banner landmark, all
  sections in the main landmark, and the footer in the contentinfo
  landmark
- **AND** the document title SHALL be "Forge — Creative Agency"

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
`apps/forge/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the commit
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/forge/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (React twin → this app)

1. `index.html` entry + the `document.title` effect collapse into
   `src/app/layout.tsx` (`metadata` export: title "Forge — Creative
   Agency"; the twin ships no meta description, so the Next metadata
   export adds one based on the twin's copy with the recorded addition
   "built with Next.js"; Google Fonts `<link>` for Raleway 300/400/700 in
   the layout `<head>`) and `src/app/page.tsx` (the twin's `App` body,
   minus the title effect).
2. `src/index.css` → `src/app/globals.css`, gaining the conventions-
   required `@source '../..'` and `@source '../../../../packages/ui/src'`
   lines; `@theme` tokens and the class-based `@custom-variant dark` KEPT
   1:1 (the twin ships the variant for shared-ui parity; this template has
   no dark-mode toggle).
3. `App.tsx` → `src/app/page.tsx` (server component; the 6-section order
   unchanged).
4. Client boundary: `'use client'` on exactly 3 files — `Header`
   (dropdown + mobile-menu state + Escape listener), `Hero` (video
   lightbox state), `Testimonials` (carousel state). The other 5
   components (`About`, `Portfolio`, `Services`, `CtaBanner`, `Footer`),
   `page` and `layout` stay server components (footer year renders once
   at build).
5. `cn` ui import swap: `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (Header, Testimonials — the twin's only ui
   imports).
6. React-router/Vite APIs: none present in the twin (plain `<a>` hash
   anchors, no `import.meta`, no `injectUiSource`) — nothing to convert
   beyond dropping `main.tsx`/`index.html`/`vite.config.ts`;
   `vitest.config.ts` keeps the app-level `oxc: { jsx: { runtime:
'automatic' } }` override (the tsconfig `jsx: preserve`).
7. `App.test.tsx` → `page.test.tsx` (the `document.title` assertion moves
   out; the 4 h2 assertions, the h1 check, the CTA h3 check and the
   footer-column checks keep) + `layout.test.tsx` (title / description /
   Raleway stylesheet / `lang`).
8. `test/setup.ts` is the Next-minimal jest-dom line (the twin's `setup.ts`
   is the same single line).
9. Plain `<img>` (no `next/image`, static export keeps `images: {
unoptimized: true }`).
10. No deploy config (open decision carried in PIPELINE.md); package name
    `@free-nextjs-templates/forge`, workspace registered in
    `package-lock.json`.

## Verification checklist

- [x] `apps/forge` scaffolded from the Next reference app; package renamed
      `@free-nextjs-templates/forge`; workspace registered in
      `package-lock.json` via `npm install` (npm-managed repo)
- [x] `src/app/layout.tsx` loads Raleway via Google Fonts `<link>`;
      metadata title "Forge — Creative Agency"
- [x] `src/app/globals.css` `@theme` tokens: `--color-brand: #20c997`,
      `--color-brand-deep: #1ba87e`, `--color-brand-light: #3ce0af`,
      `--color-portfolio: #90a8af`, `--color-footer: #333333`,
      `--color-surface: #f8f9fa`, `--color-secondary: #6c757d`,
      `--color-body: #212529`; `--font-sans: 'Raleway'`; conventions
      `@source` lines + the twin's `@custom-variant dark` KEPT
- [x] Components (one per section, colocated Vitest tests, 100% coverage):
      Header (dropdown + slide-in mobile menu + Escape), Hero (video
      lightbox), About, Portfolio (hover-reveal grid), Services (4 icon
      cards), Testimonials (4-quote carousel), CtaBanner, Footer
      (columns + credit bar)
- [x] `src/app/page.tsx` composes all 6 sections in the DOM order above
- [x] All images `https://picsum.photos/seed/forge-<n>/<w>/<h>`
      (forge-1 hero, forge-2 about, forge-3..6 work, forge-7..10
      avatars); no source assets copied; icons from lucide-react +
      inline-SVG socials
- [x] Header transparent over the hero; Services dropdown with the
      `aria-expanded` toggle; Home link `aria-current="page"`; mobile menu
      closes on toggle / close button / backdrop / link / Escape
- [x] Hero highlighter span (`bg-brand` + double box-shadow), 60px play
      circle, YouTube lightbox with close control
- [x] Portfolio `#90a8af` 2×2 grid with hover-reveal overlay; outline
      "More Portfolio" button
- [x] Footer `#333`; social icons are inline SVGs
- [x] Dark-mode `.dark` variants kept from the twin (parity; no toggle)
- [x] `bash scripts/verify-app.sh forge` passes (typecheck + lint + vitest
      100% + static-export build)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
