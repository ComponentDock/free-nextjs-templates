# Template: Buzz (Barber Shop Landing)

## Purpose

Buzz is a single-page barber-shop landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the free
"Br" design (see TEMPLATES.md, Barber category), built under the
monorepo stack: Next.js App Router + static export + React 19 + Tailwind
CSS 4 + TypeScript. The recreation carries the NEW name "Buzz" (never the
source name).

The original is a light, orange-accented barber landing page: a sticky
white navbar over a photo hero ("Modern barber shop in center of the
city"), an about split with an opening-hours card, a three-card services
row, a tabbed pricing list, a barbers team row, a photo testimonial
band, an appointment form, and a near-black footer with a newsletter
form. Buzz recreates that structure section-for-section with matching
layout, colors, typography, and content types (no assets copied).

> NAMING NOTE: the source design's name is FORBIDDEN as the app name.
> **Buzz** (a busy barbershop — the barber theme) is the new, original
> name — single lowercase word, no collision with `apps/`,
> `openspec/specs/` or TEMPLATES.md. Source slug + preview URL are
> recorded below.

## Design reference (replication findings)

- **Original:** "Br" — barber shop website template
  (source: https://colorlib.com/wp/template/br/). TEMPLATES.md lists it
  under **Barber (17)** (line 198). The recreation brands itself
  **Buzz**.
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/br/`
  (HTTP 200) + stylesheet `css/style.css`. The rendered DOM is the
  reference below; the TEMPLATES.md screenshot (`br-free-template.jpg`)
  confirms the visual design (light, orange accents, photo hero).
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#eb592d** (orange-red — primary buttons, accents,
    links) with **#c94a24** hover and **#f4815e** light accent.
  - Text: dark charcoal (`#222222`) on white / warm light (`#fdf9f6`)
    sections, muted body text `#777777`, near-black footer `#0d0e0f`.
  - Fonts: **"Yeseva One"** (display/cursive) for headings, **"Lato"**
    (sans-serif) for body (Google Fonts).
  - Buttons: square-cornered (`rounded-none`) outlined CTAs, solid
    orange submit buttons.
- **Recreation decisions (from the React twin, section-for-section):**
  repo-standard Navbar (Buzz. wordmark + orange dot, 7 anchors, dark
  toggle, hamburger → mobile menu, Appointment CTA) + Footer chrome;
  full-screen photo hero with an outlined CTA; about split with an
  offset brand-bordered photo tile and an opening-hours card; three
  icon service cards; a tabbed pricing list (6 "Hair Styling" tabs over
  3 price rows); three barber cards with gradient initials avatars; a
  photo testimonial band with a five-star rating; a two-field
  appointment form that swaps to a confirmation on submit; a near-black
  footer with Information / Services / Newsletter columns and
  inline-SVG brand socials. All images picsum-seeded, icons lucide-react
  / inline-SVG brand icons (no assets copied).

Buzz lives in `apps/buzz` and uses shared components from `packages/ui`
(ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the site name
"Buzz" (orange dot accent), seven anchor links, an Appointment CTA, a
dark-mode toggle button, and a hamburger that opens a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Buzz page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Buzz" linking to `#home`
- **AND** the primary navigation SHALL contain the links Home, About, Services, Pricing, Barbers, Testimonial and Contact, each an in-page anchor
- **AND** the "Appointment" button SHALL link to `#appointment`

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode (☾ light / ☀ dark)

#### Scenario: Mobile menu

- **GIVEN** the navbar is rendered at any width
- **WHEN** the user presses the hamburger button
- **THEN** a mobile navigation SHALL open listing all seven links
- **AND** pressing a link in it SHALL close the menu

### Requirement: Hero

The system SHALL render a full-screen photo hero with a level-1
headline, a blurb, and a call-to-action button.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the level-1 headline "Modern barber shop in center of the city"
- **AND** its "Appointment" button SHALL link to `#appointment`

#### Scenario: Hero photo

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show a background photo (picsum seed `buzz-hero`) with a black/60 overlay

### Requirement: About split

The system SHALL render an about section with a heading, two
paragraphs, an opening-hours card, and a framed photo with an offset
accent square.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "About Us"
- **AND** it SHALL show the opening hours "10:00 am - 10:00 pm" in a brand-bordered card with a clock icon

#### Scenario: About photo

- **GIVEN** the page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show a photo (picsum seed `buzz-about`) with a brand/40 border
- **AND** it SHALL show an offset brand-bordered accent square beside it

### Requirement: Services

The system SHALL render an "Our Services" section with three icon
service cards.

#### Scenario: Service cards

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services"
- **AND** it SHALL render the cards Smooth Shave, Beard Triming and Haircut Styles, each with an icon and blurb

### Requirement: Pricing

The system SHALL render a tabbed "Our Pricing" section with a category
tablist that switches the displayed price rows.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Our Pricing"
- **AND** it SHALL render the rows Hair Cut, Hair Style and Shaving, each priced $8

#### Scenario: Tab list

- **GIVEN** the pricing section is displayed
- **WHEN** the tablist renders
- **THEN** it SHALL offer six tabs each labelled "Hair Styling"
- **AND** the first tab SHALL be selected by default (`aria-selected`)

#### Scenario: Tab switch

- **GIVEN** the pricing section is displayed with the first tab selected
- **WHEN** the user selects the second tab
- **THEN** the second tab SHALL become `aria-selected` and the first SHALL not

### Requirement: Barbers

The system SHALL render a "Barber" section with three barber cards
showing initials avatars, names, and a role.

#### Scenario: Barber cards

- **GIVEN** the page is rendered
- **WHEN** the barbers section is displayed
- **THEN** it SHALL show the heading "Barber"
- **AND** it SHALL render Jhon Smith, Jems Smith and Thomas J Watson, each with the role "Junior Barber"
- **AND** each card SHALL show the initials JS, JS or TW in a gradient circle

### Requirement: Testimonials

The system SHALL render a photo-background testimonial band with a
five-star rating, a quote, and an author line.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonial band is displayed
- **THEN** it SHALL show a photo (picsum seed `buzz-testimonial`) with a black/70 overlay
- **AND** it SHALL show a five-star rating labelled "5 out of 5 stars"
- **AND** it SHALL quote the Buzz client passage attributed to "Watson, web developer"

### Requirement: Appointment form

The system SHALL render an appointment section with a two-field form
that swaps to a confirmation message on submit.

#### Scenario: Form fields

- **GIVEN** the page is rendered
- **WHEN** the appointment section is displayed
- **THEN** it SHALL show the heading "Make an Appointment"
- **AND** it SHALL offer a required name field, a required email field and a "Send message" submit button

#### Scenario: Submission confirmation

- **GIVEN** the appointment form is filled with a name
- **WHEN** the user presses "Send message"
- **THEN** the form SHALL be replaced by a `role="status"` confirmation thanking the user by name
- **AND** the submit button SHALL no longer be shown

### Requirement: Footer

The system SHALL render a near-black footer with a brand column,
Information links, Services links, a newsletter form, social links, and
a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the headings Information, Services, Newsletter and Follow Us
- **AND** it SHALL show the working hours "10:00 am - 10:00 pm"

#### Scenario: Newsletter form

- **GIVEN** the footer is displayed
- **WHEN** the user types an email and presses "Send"
- **THEN** the form SHALL submit without reloading the page and show the `role="status"` message "Thank you for subscribing!"

#### Scenario: Socials and copyright

- **GIVEN** the footer is displayed
- **WHEN** it renders
- **THEN** it SHALL show the social links GitHub, X and LinkedIn as inline-SVG brand icons
- **AND** it SHALL show the copyright bar "Copyright © {year} All rights reserved | Buzz"

### Requirement: Page composition

The system SHALL compose all sections in a single page with the navbar
in the banner landmark, all sections in the main landmark, and the
footer in the contentinfo landmark, in the reference section order.

#### Scenario: Landmarks

- **GIVEN** the Buzz app is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL be the banner, the sections SHALL be inside main, and the footer SHALL be the contentinfo landmark

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the section headings are listed in document order
- **THEN** they SHALL follow the reference order: Modern barber shop in center of the city → About Us → Our Services → Our Pricing → Barber → (testimonial blockquote) → Make an Appointment

### Requirement: Document title

The system SHALL set the document title from the Next.js `metadata`
export (static export has no runtime `document.title` effect).

#### Scenario: Title via metadata

- **GIVEN** the app is built
- **WHEN** the exported page is inspected
- **THEN** the title SHALL be "Buzz — Barber Shop Template"
- **AND** `src/app/layout.tsx` SHALL export `metadata.title` and a `metadata.description` naming Buzz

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
under `apps/buzz/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the PR; where the source paints its own credit line,
the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/buzz/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Navigation bar — site name "Buzz" → `#home`, seven anchors (Home, About, Services, Pricing, Barbers, Testimonial, Contact), Appointment CTA → `#appointment`, dark toggle, mobile menu opening/closing
- [x] Dark mode toggle — `.dark` toggled on `<html>`, toggle reflects ☾/☀ state
- [x] Hero — h1 "Modern barber shop in center of the city" + blurb + "Appointment" → `#appointment`, photo seed `buzz-hero` + black/60 overlay
- [x] About split — "About Us" + two paragraphs + opening-hours card ("10:00 am - 10:00 pm", clock icon) + photo seed `buzz-about` with brand/40 border + offset accent square
- [x] Services — "Our Services" + three icon cards (Smooth Shave, Beard Triming, Haircut Styles)
- [x] Pricing — "Our Pricing" + six "Hair Styling" tabs + rows Hair Cut / Hair Style / Shaving at $8 + tab-switch behaviour
- [x] Barbers — "Barber" + Jhon Smith / Jems Smith / Thomas J Watson with JS / JS / TW gradient initials and "Junior Barber" role
- [x] Testimonials — photo seed `buzz-testimonial` + black/70 + five-star "5 out of 5 stars" + quote + "Watson, web developer"
- [x] Appointment — "Make an Appointment" + name/email fields + "Send message" → `role="status"` confirmation with the typed name
- [x] Footer — Information + Services + Newsletter (submits → "Thank you for subscribing!") + Follow Us socials (GitHub / X / LinkedIn inline-SVG) + copyright bar "… | Buzz"
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] Page composition — banner / main / contentinfo landmarks and reference section order
- [x] Document title — `metadata.title` "Buzz — Barber Shop Template" + description naming Buzz
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the PR

## Next.js port deltas (vs the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect →
   `metadata.title` in the layout, and the `index.html` meta
   description → `metadata.description`.
2. Yeseva One + Lato load via `<link>` tags in the layout `<head>`
   (same Google Fonts URL as the twin) with `display=swap`.
3. All navigation is same-page anchors (`#home`, `#about`, `#services`,
   `#pricing`, `#barbers`, `#testimonial`, `#appointment`, `#contact`),
   so no `next/navigation` / `next/link` — plain `<a>` like the twin.
4. `'use client'` on exactly 4 components (Navbar — dark-toggle +
   mobile menu state; Pricing — the tab state; Appointment — the form
   state; Footer — the newsletter `onSubmit` handler); the other 6
   components (Hero, About, Services, Team, Testimonials, BrandIcon)
   and the page stay server components.
5. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source`
   lines (`../..` + `../../../../packages/ui/src`) so shared ui classes
   are kept; the `@custom-variant dark` and `@theme` tokens carry over
   unchanged (brand `#eb592d` / `#c94a24` / `#f4815e`, paper `#fdf9f6`,
   ink `#222222`, mist `#777777`, `primary-50…900`, Lato for
   `--font-sans` and Yeseva One for `--font-display`).
6. The shared ui package is imported as `@free-nextjs-templates/ui`
   (twin: `@free-react-templates/ui`); no zod — the twin's forms only
   prevent the default submit.
7. Title/description assertions live in `layout.test.tsx` against the
   `metadata` export, and the page-composition test lives in
   `page.test.tsx` (the twin asserted `document.title` inside
   `App.test.tsx`).
8. `src/test/setup.ts` = jest-dom only (the twin's setup is identical).
