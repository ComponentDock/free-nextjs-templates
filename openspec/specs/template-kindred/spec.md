# Template: Kindred (Charity / NGO Landing)

## Purpose

Kindred is a single-page charity / NGO landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "Aspiration" design (source: https://colorlib.com/wp/template/aspiration/),
built under the React pipeline's assigned name (**Kindred**) per the monorepo
naming mandate (never reuse the ColorLib source name), with the monorepo
stack: Next.js App Router (static export) + React 19 + Tailwind CSS 4 +
TypeScript.

The original is a charity fundraising page with a vivid blue (#0028ff) brand
accent: a full-screen photo hero with a blue overlay on the left half ("Give
A Hand To Make The Better World" + circular video play button), a split
volunteer section (photo card "Kindred Charity" + solid-blue "Donation so
far" panel with a $380,000 amount and a black "Donate now" button), a
4-icon services row (Help & Support / Adoption / Volunteering / Education),
a "Foundation Grants Projects" section with a striped 65% donation progress
bar, a "Become a Volunteer" photo band, an "Our Priorities" 3-cause grid
with progress bars (70/75/40%), a big-number intro row ("Waterless Drinking
in Africa" + Start Donation), a photo-band stats counter (705 days / 809
donors / 335 awards / 35 raised), a "Recent Blog" area (1 large + 3 thumb
entries), a centered "Sponsorship" headline, a "Success Stories" quote
carousel, and a photo footer with a blue overlay and four widgets. Kindred
recreates that structure section-for-section with matching layout, colors,
typography, and content types (no ColorLib assets copied).

> NAMING NOTE: the ColorLib source name "Aspiration" / slug `aspiration` is
> FORBIDDEN as the app name. **Kindred** is the React pipeline's assigned
> name for this row, reused 1:1 — no collision with `apps/`, `openspec/specs/`
> or TEMPLATES.md. Source slug + preview URL are recorded below.

## Design reference (replication findings)

- **Original:** ColorLib "Aspiration" — free charity / NGO website template
  (source: https://colorlib.com/wp/template/aspiration/). Categories in
  TEMPLATES.md: **Bootstrap (347)** and **Charity (1331)** — TWO
  `- [x] **Aspiration**` duplicate rows, both pointing at
  https://colorlib.com/wp/template/aspiration/ (claim flips line 347 `[~]`
  early; both flip `[x]` together at bookkeeping — same duplicate-row
  pattern as `canvas`/`settle`/`atelier`).
- **Live preview DOM analyzed (verified in the React pipeline):**
  `https://preview.colorlib.com/theme/aspiration/` (HTTP 200, 39.1KB) +
  stylesheet `css/style.css` (69.0KB). The rendered DOM is the reference
  below; the TEMPLATES.md screenshot (`aspiration-free-template.jpg`,
  1200×946) confirms the visual design: dark nav bar, split hero (left half
  blue-tinted photo, right half natural photo, centered white uppercase
  headline + circular play button), white "Aspiration Charity" card next to
  a solid-blue "Donation so far" panel with $380,000 and a black "Donate
  now" button.
- **Section order (1:1) — as ported from the React twin's `App.tsx`:**
  1. Navbar (transparent, absolute over the hero): brand "Kindred" left;
     links Home / About us / Services / Causes / Blog / Contact; dark-mode
     toggle; mobile burger menu.
  2. Hero (`#home`): full-screen seeded photo, blue overlay band on the
     LEFT half (`bg-brand/40`), centered white uppercase h1 "Give A Hand To
     Make The Better World", circular play button ("Watch intro video").
  3. Volunteer split (`#about`): left photo card with an inner white block —
     h2 "Kindred Charity", copy, `Button` "Join now"; right solid
     `bg-brand` panel — h2 "Donation so far", `$380,000`, copy, black
     `Button` "Donate now".
  4. Services (`#services`): 4 icon cards (HeartHandshake / Baby / Users /
     BookOpen): "Help & Support" (copy = address "203 Fake St. Mountain
     View, San Francisco, California, USA"), "Adoption", "Volunteering",
     "Education" (lorem copy); hover → solid #0028ff bg with white text.
  5. Foundation grants (bg-light #f8f9fa): subheading "Foundation Grants
     Projects" (blue, tracked), h2 "Gifts into Service Project that Change",
     copy; centered white panel — striped 65% progress bar (h-12),
     "Collected $380,000" / "Goal $600,000", `Button` "Donate now".
  6. Volunteer band: photo band + `bg-brand/60` overlay, centered h2 link
     "Become a Volunteer".
  7. Causes (`#causes`): h2 "Our Priorities" + copy; 3 cards: "Clean water
     for South Sudan" (70%), "Home for Asias Child" (75%), "Education for
     Asian School" (40%) — photo, title, lorem copy, "$3,800 to go", striped
     progress bar with % label.
  8. Intro row: big brand-blue number 380,000 + "Waterless Drinking in
     Africa" + `Button` "Start Donation"; quote block ("A small river named
     Duden flows by their place...") beside it with a brand left border.
  9. Counter band: photo band + `bg-brand/70` overlay, 4 stats — 705 "Days
     in Campaign", 809 "Dedicated Donors", 335 "Winning Awards", 35 "Fun
     Raised" (white Oswald numbers).
  10. Blog (`#blog`): h2 "Recent Blog" + copy; 1 large entry ("Advocating
      on behalf of abused and neglected") + 3 horizontal thumb entries
      ("Gathering Books for Children", "Access to Clean Water", "Super
      typhoon Haiyan Disaster Relief"); each with a meta row — Sept. 04,
      2019 / Admin / 3 Comments.
  11. Sponsorship heading: centered h1 "Sponsorship Scheme, Individual and
      Corporate Entities Undertake".
  12. Success stories (bg-light): photo + h2 "Success Stories" + quote
      figure (author + role from a 5-item testimonial list) + prev/next
      circular buttons (wrap-around carousel).
  13. Footer (`#contact`): photo band + `bg-brand/80` overlay, four
      widgets — brand "Kindred" + blurb + 3 social icons (GitHub, X,
      LinkedIn, inline SVG), "Information" list (Donation, Privacy, Terms
      Condition), "Links" list (Home, Who we are, Causes, Blog, Contact),
      "Have a Questions?" (address / tel / mailto with lucide icons) —
      then the copyright line and the Component Dock credit band.
- **Design tokens extracted from `css/style.css` (measured in the React
  pipeline):**
  - Brand color: **#0028ff** (vivid blue — nav hover, hero overlay, solid
    panels, buttons, service icons, band overlays) with hover **#0020cc**
    and deep **#001a9e**.
  - Shared Button primary scale mirrors the brand so `bg-primary-600`
    resolves to #0028ff (primary-50…900 ramp: #eef1ff / #dbe2ff / #bcc8ff /
    #93a8ff / #6683ff / #3d5cff / #0028ff / #0020cc / #001a9e / #00146e).
  - Light section background **#f8f9fa** (grants + success stories).
  - Section chrome: white sections, gray-950 in dark mode, striped
    progress bars (45° repeating white stripes over the brand fill), the
    black donate button on the blue panel.
  - Fonts: **"Oswald"** (display — uppercase headings, 400–700) + **"Work
    Sans"** (body — 300–700) via Google Fonts.
- **Recreation decisions:** repo-standard chrome (transparent navbar with a
  dark-mode toggle + mobile burger over the hero; footer credit band);
  all images picsum-seeded (`picsum.photos/seed/kindred-N/w/h` or
  `picsum.photos/id/64/1920/1080` for the hero); lucide icons + inline SVG
  brand icons; Google Fonts via `<link>` in the root layout; progress bars
  as a shared `ProgressBar` component; testimonial carousel as the only
  stateful section besides the navbar.
- **TEMPLATES.md rows to mark at ship:** lines **347** (Bootstrap) and
  **1331** (Charity) — TWO `Aspiration` duplicates; mark BOTH.

Kindred lives in `apps/kindred` and uses shared components from
`packages/ui` (`cn`, `Button`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with the site name "Kindred", a
"Home" link, section links, and a dark-mode toggle button.

#### Scenario: Navbar content

- **GIVEN** the Kindred page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Kindred" and a "Home" link pointing to the page root
- **AND** the navbar SHALL show links for About us, Services, Causes, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user opens the mobile menu
- **THEN** the section links SHALL be shown in a mobile navigation
- **AND** the menu SHALL close when a link is chosen

### Requirement: Hero

The system SHALL render a full-width hero with a background image, a blue
overlay band, a level-1 headline, and a circular video play button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a level-1 headline ("Give A Hand To Make The Better World")
- **AND** it SHALL show a circular play button with the accessible label "Watch intro video"
- **AND** it SHALL show a blue overlay band over the left half of the photo

### Requirement: Donation split section

The system SHALL render a two-column volunteer section with a photo card on
the left and a solid-blue donation panel on the right.

#### Scenario: Volunteer card

- **GIVEN** the page is rendered
- **WHEN** the volunteer section is displayed
- **THEN** the left column SHALL show a heading ("Kindred Charity"), a lead paragraph, and a "Join now" button

#### Scenario: Donation panel

- **GIVEN** the page is rendered
- **WHEN** the volunteer section is displayed
- **THEN** the right column SHALL have a solid blue background
- **AND** it SHALL show the heading "Donation so far", the amount "$380,000", and a black "Donate now" button

### Requirement: Services grid

The system SHALL render a services section with four icon cards, each with an
icon, a heading, and a blurb.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL render four service cards (Help & Support, Adoption, Volunteering, Education)
- **AND** each card SHALL show an icon, an uppercase heading, and a blurb

### Requirement: Foundation grants

The system SHALL render a light-background grants section with a subheading,
a heading, and a featured cause panel showing donation progress.

#### Scenario: Grants content

- **GIVEN** the page is rendered
- **WHEN** the grants section is displayed
- **THEN** it SHALL show the subheading "Foundation Grants Projects" and the heading "Gifts into Service Project that Change"
- **AND** it SHALL show a striped progress bar at 65%
- **AND** it SHALL show collected ($380,000) and goal ($600,000) amounts and a "Donate now" button

### Requirement: Volunteer band

The system SHALL render a full-width photo band with a centered "Become a
Volunteer" heading link.

#### Scenario: Volunteer band content

- **GIVEN** the page is rendered
- **WHEN** the volunteer band is displayed
- **THEN** it SHALL show the heading "Become a Volunteer" centered over a background image

### Requirement: Causes grid

The system SHALL render an "Our Priorities" section with three cause cards,
each with an image, title, blurb, amount-to-go, and a progress bar.

#### Scenario: Cause cards

- **GIVEN** the page is rendered
- **WHEN** the causes section is displayed
- **THEN** it SHALL show the heading "Our Priorities"
- **AND** it SHALL render three cause cards (Clean water for South Sudan, Home for Asias Child, Education for Asian School)
- **AND** each card SHALL show an amount-to-go ("$3,800 to go") and a striped progress bar with a percentage label (70%, 75%, 40%)

### Requirement: Intro call-to-action row

The system SHALL render an intro row with a big donation number, a cause
label, a "Start Donation" button, and a quote block.

#### Scenario: Intro row content

- **GIVEN** the page is rendered
- **WHEN** the intro row is displayed
- **THEN** it SHALL show the number 380,000 with the label "Waterless Drinking in Africa" and a "Start Donation" button
- **AND** it SHALL show a quote paragraph beside them

### Requirement: Stats counter

The system SHALL render a background-image counter band with four
statistics.

#### Scenario: Counter stats

- **GIVEN** the page is rendered
- **WHEN** the counter band is displayed
- **THEN** it SHALL show four stats: 705 Days in Campaign, 809 Dedicated Donors, 335 Winning Awards, 35 Fun Raised

### Requirement: Recent blog

The system SHALL render a "Recent Blog" section with one large entry and
three thumbnail entries, each with a title and a meta row.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show the heading "Recent Blog"
- **AND** it SHALL render four blog entries with a title and a meta row (date, author, comments)

### Requirement: Sponsorship headline

The system SHALL render a centered sponsorship level-1 headline.

#### Scenario: Sponsorship heading

- **GIVEN** the page is rendered
- **WHEN** the sponsorship row is displayed
- **THEN** it SHALL show the centered heading "Sponsorship Scheme, Individual and Corporate Entities Undertake"

### Requirement: Success stories

The system SHALL render a "Success Stories" section with a photo and a
carousel of at least three testimonials, each with an author name and a
role.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the success stories section is displayed
- **THEN** it SHALL show the heading "Success Stories"
- **AND** it SHALL show a quote with an author name and role ("Fernando Obiga" — "Businessman")

#### Scenario: Testimonial navigation

- **GIVEN** the success stories section is displayed
- **WHEN** the user presses the next or previous control
- **THEN** the visible testimonial SHALL change and wrap around the list

### Requirement: Footer

The system SHALL render a footer with the site name, a blurb, social links,
information links, and a "Have a Questions?" widget with contact details.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Kindred" with a blurb and social links (GitHub, X, LinkedIn)
- **AND** it SHALL show an "Information" link list and a "Links" link list
- **AND** it SHALL show a "Have a Questions?" widget with an address, a phone number, and an email
- **AND** it SHALL show a copyright line

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Kindred app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the document title SHALL be "Kindred — Charity Template"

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
`apps/kindred/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR; where
the source paints its own credit line, the recreation SHALL credit Component
Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/kindred/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas vs the React twin

The React twin (`/root/free-react-templates/apps/kindred`) is the primary
reference; the port converts its Vite conventions to Next.js App Router
conventions and nothing else:

- [x] `index.html` `<title>`/description → `metadata` export in
      `src/app/layout.tsx` ("Kindred — Charity Template", description
      ported verbatim from the twin's `index.html`) — static export has no
      runtime `document.title` (the twin's `App.tsx` `document.title`
      effect is dropped)
- [x] `index.html` Oswald `400;500;600;700` + Work Sans
      `300;400;500;600;700` Google Fonts `<link>` → root layout `<head>`
      (preconnect ×2 + stylesheet)
- [x] Vite `src/index.css` → `src/app/globals.css` (`@import 'tailwindcss'` + the conventions-required `@source` lines + the class-based
      `@custom-variant dark` + the `@theme` tokens ported 1:1 — font
      comment reworded for the root layout, no source name in the tree)
- [x] `main.tsx`/`App.tsx` → `src/app/page.tsx` (server component: Navbar + main (Hero → Volunteer → Services → Grants → VolunteerBand →
      Causes → IntroRow → Counter → Blog → Sponsorship → SuccessStories) +
      Footer)
- [x] `'use client'` on exactly 2 files (Navbar — dark-mode state +
      document-root effect + mobile menu; SuccessStories — testimonial
      index); the other 13 components, `page` and `layout` stay server
      components
- [x] ui import swap `@free-react-templates/ui` →
      `@free-nextjs-templates/ui` (`cn` in Navbar + ProgressBar, `Button`
      in Grants + Volunteer + IntroRow)
- [x] `App.test.tsx` → `page.test.tsx` (landmark + section-heading
      assertions; the `document.title` assertion moves to
      `layout.test.tsx`) + `layout.test.tsx` (title/description/Oswald +
      Work Sans stylesheet/`lang`); the 14 component test files port 1:1
- [x] app-level `vitest.config.ts` carries the vitest `oxc` jsx
      automatic-runtime override (the tsconfig sets `"jsx": "preserve"`)
- [x] plain `<img>` tags + hash anchors (no next/image requirements beyond
      what static export allows); no react-router or Vite APIs
      (`import.meta.env`, plugins) anywhere
- [x] NO deploy config (next-demo deploy target is an open decision)

## Verification checklist

- [x] `bash scripts/verify-app.sh kindred` passes (typecheck + lint + 100% coverage + build)
- [x] `npx tsc --noEmit` exit 0, 0 errors
- [x] `npx eslint .` exit 0, 0 errors
- [x] `npx vitest run apps/kindred` all pass, coverage 100% lines/functions/branches/statements
- [x] `npm run build` static export produces `apps/kindred/out/index.html` (title, Oswald + Work Sans stylesheet, componentdock.com credit, 0 provenance strings, all picsum seeds)
- [x] TEMPLATES.md rows 347 and 1331 marked `[x]` at bookkeeping; README status counts regenerated
- [x] `'use client'` on exactly 2 non-test files (Navbar, SuccessStories)
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source template name in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navigation bar — "Kindred" brand + Home/About us/Services/Causes/Blog/Contact links, dark-mode toggle, mobile menu
- [x] Hero — "Give A Hand To Make The Better World" h1, left-half blue overlay band, "Watch intro video" play button
- [x] Donation split — "Kindred Charity" photo card with "Join now" + solid-blue "Donation so far" panel with $380,000 and a black "Donate now"
- [x] Services grid — four cards (Help & Support, Adoption, Volunteering, Education) with icons
- [x] Foundation grants — subheading + heading, striped 65% bar, Collected/Goal amounts, "Donate now"
- [x] Volunteer band — "Become a Volunteer" centered over a photo band
- [x] Causes grid — "Our Priorities" + three cards with 70/75/40% progress bars
- [x] Intro row — 380,000 + "Waterless Drinking in Africa" + "Start Donation" + quote
- [x] Stats counter — 705 / 809 / 335 / 35 with labels
- [x] Recent blog — "Recent Blog" + four entries with meta rows
- [x] Sponsorship headline — the centered h1
- [x] Success stories — photo, first testimonial, next/previous wrap-around navigation
- [x] Footer — brand + blurb + socials, Information/Links lists, "Have a Questions?" widget, copyright
- [x] Page composition — Navbar in banner, all sections in main, Footer in contentinfo; title "Kindred — Charity Template"
