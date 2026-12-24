# Template: Lustre (Hair Salon Landing)

## Purpose

Lustre is a single-page hair-salon landing template in the
`free-nextjs-templates` monorepo. It is a Next.js recreation of the
free-react-templates app of the same name (itself an original recreation of
the ColorLib "Vogue" free website template), built under a DIFFERENT name
(Lustre — the shine of styled hair, per the monorepo naming mandate: never
reuse the ColorLib source name), with the monorepo stack: Next.js App
Router + static export + React 19 + Tailwind CSS 4 + TypeScript.

- **Source design:** ColorLib "Vogue" — https://colorlib.com/wp/template/vogue/
- **Primary reference implementation:** `/root/free-react-templates/apps/lustre`
  (React/Vite twin — ported section-for-section)

The source appears ONCE in `TEMPLATES.md` (row 237 — Beauty). ONE
implementation covers the row; it is flipped `[x]` at bookkeeping time.

## Design reference (replication findings)

- **Original:** ColorLib "Vogue" — a hair-salon landing page: transparent
  fixed navbar over a full-screen photo hero with a centered kicker /
  headline / copy and a gold underlined CTA, a photo-backed services band
  of six gold cards, a photo-backed testimonials band with a white quote
  card and round prev/next controls, and a photo-backed contact footer
  with contact info, social circles and a comment form. Gold (#ffae00)
  accent throughout, Montserrat typography (400–800).
- **Primary reference (React twin):** `/root/free-react-templates/apps/lustre`
  — section order, copy, tokens, picsum seeds and tests all taken from it.
- **Live preview (secondary):** https://preview.colorlib.com/theme/vogue/
- **Screenshot:** `vogue-free-template.jpg` in `TEMPLATES.md`.

### Tokens (from the twin's `index.css`)

| token    | value     | used for                                     |
| -------- | --------- | -------------------------------------------- |
| gold-300 | `#ffc84d` | hover accents                                |
| gold-400 | `#ffbb00` | hover states, kicker text, link hovers       |
| gold-500 | `#ffae00` | brand: buttons, service cards, quotes, icons |
| gold-600 | `#e69c00` | deep gold accent                             |
| ink      | `#1a1a1a` | dark headings/body text                      |
| ink-soft | `#2a2a2a` | text on gold buttons                         |
| smoke    | `#767271` | muted label copy                             |

Fonts: `Montserrat` (400–800) — single family, loaded via the twin's exact
Google Fonts `<link>` with `display=swap`.

### Section order (1:1, from the React twin `App.tsx`)

1. `header` — fixed, transparent until scrolled (`bg-black/85` past 40px):
   "**Lustre** _hair_" wordmark (gold `hair`) → `#home`, 5 links Home /
   About Us / Services / Articles / Contact, gold "Book an Appointment"
   button (desktop `sm:` + mobile menu), ☾/☀ dark toggle flipping `.dark`
   on `<html>`, hamburger → mobile panel closing on link.
2. `#home` — full-screen photo hero (seed `lustre-hero`, `bg-black/40`
   wash): kicker "Our best offers", `h1` "The hair that you **dream**"
   (gold "dream"), lorem copy, gold underlined "View our offers" →
   `#services`; "Scroll Down" + mouse icon bottom-center; bottom-right
   slide indicator "01." / "02." / "03." with a gold progress bar;
   round prev/next chevrons with wrap-around.
3. `#services` — fixed photo band (seed `lustre-services`, `bg-black/60`
   wash): "Our Services" + blurb, 6 gold cards (Hair Dressing / Ombre
   Hair / Hair Coloring / Treatments / Cutting & Trimming / Keratin
   Straightening) with circular white/20 lucide icons, hover → `bg-gray-90`
   with gold heading.
4. Testimonials — fixed photo band (seed `lustre-testimonials`,
   `bg-black/60`): "Testimonials" + blurb, white (`dark:bg-gray-90`)
   card with the round photo (seed `lustre-t1` / `t2` / `t3`, 53px ring),
   gold Quote icon, gold title (Great Service / Amazing Stylists / Best
   Salon in Town), quote, gold author "Jessica Smith, Client"; round
   prev/next wrap-around; gold "load more" button.
5. `footer#contact` — fixed photo band (seed `lustre-footer`,
   `bg-black/70`): "Get in touch" + blurb; two columns — Contact Info
   (MapPin address 203 Fake St. Mountain View, San Francisco, California,
   USA · tel `+2 392 3929 210` · mailto info@yourdomain.com) + 6 social
   circles (Pinterest / Facebook / Twitter / Dribbble / Behance /
   LinkedIn, inline SVG) and "Leave a comment" form (Name / E-mail /
   Subject / Message → `role="status"` "Thank you! Your message has been
   sent."); `border-t` copyright "© {year} Lustre. All rights reserved."
   - "More templates at Component Dock" → `https://www.componentdock.com/`.
6. Appointment panel — fixed overlay dialog (right slide-in, `role="dialog"`
   aria-label "Book an appointment") opened from the navbar buttons:
   Full Name / Email Address / Phone Number / Desired Date / Select
   Service (Select Service, Service 1–4) + gold "Send Request" →
   `role="status"` "Thank you! Your appointment request has been sent.";
   close button, backdrop click; reopening resets the confirmation.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name,
anchor links to the page's sections, an appointment button, a dark-mode
toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the page is rendered
- **WHEN** the navbar is displayed
- **THEN** it SHALL show the wordmark "Lustre hair" (the "hair" part in
  the gold color) linking to `#home`
- **AND** it SHALL show links to Home, About Us, Services, Articles, and
  Contact in a `Main navigation` landmark
- **AND** it SHALL show a "Book an Appointment" button

#### Scenario: Dark-mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `dark` class SHALL be applied to the document root element
- **AND** the toggle label SHALL switch to "Switch to light mode";
  pressing it again SHALL remove the class and restore the "Switch to
  dark mode" label
- **AND** unmounting the navbar SHALL remove the `dark` class from the
  document root

#### Scenario: Scroll-aware background

- **GIVEN** the navbar is rendered at the top of the page
- **WHEN** the page is scrolled past 40px
- **THEN** the header SHALL switch from `bg-transparent` to `bg-black/85`
- **AND** scrolling back to the top SHALL restore the transparent header

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small viewport
- **WHEN** the hamburger button is pressed
- **THEN** a `Mobile navigation` landmark SHALL appear with the same 5
  links and a "Book an Appointment" button
- **AND** following a link SHALL close the menu again

#### Scenario: Appointment request from navbar

- **GIVEN** the navbar is rendered
- **WHEN** the user presses the desktop "Book an Appointment" button
- **THEN** the appointment handler SHALL be invoked
- **AND** pressing it from the mobile menu SHALL also close the menu

### Requirement: Hero section

The system SHALL render a full-screen photo hero with a slide counter,
progress bar, scroll indicator, and prev/next slide navigation.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the kicker "Our best offers", a level-1
  heading "The hair that you dream" (with "dream" in gold), and the lorem
  copy "Far far away, behind the word mountains…"
- **AND** it SHALL show a "View our offers" link pointing to `#services`
  and a "Scroll Down" indicator

#### Scenario: Hero background

- **GIVEN** the hero is rendered
- **WHEN** its layers are inspected
- **THEN** the background SHALL use the seeded URL
  `https://picsum.photos/seed/lustre-hero/1920/1080`
- **AND** a `bg-black/40` wash SHALL sit above it

#### Scenario: Slide navigation

- **GIVEN** the hero is rendered on slide 1
- **WHEN** the user presses "Next slide"
- **THEN** the indicator SHALL advance 01. → 02. → 03. and wrap back to 01.
- **AND** "Previous slide" from the first slide SHALL wrap to 03.

### Requirement: Services section

The system SHALL render a photo-backed services band with six icon cards.

#### Scenario: Services content

- **GIVEN** the page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "Our Services" and cards for Hair
  Dressing, Ombre Hair, Hair Coloring, Treatments, Cutting & Trimming,
  and Keratin Straightening
- **AND** each card SHALL have a circular icon container, the same lorem
  description, a gold background, and a hover state darkening the card

#### Scenario: Services background

- **GIVEN** the services section is rendered
- **WHEN** its layers are inspected
- **THEN** the background SHALL use the seeded URL
  `https://picsum.photos/seed/lustre-services/1920/900` with a
  `bg-black/60` wash above it

### Requirement: Testimonials section

The system SHALL render a photo-backed testimonials band with a quote
card and wrap-around prev/next navigation.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Testimonials" and the first card
  with title "Great Service", the quote "Far far away, behind the word
  mountains…", and author "Jessica Smith, Client"
- **AND** the card SHALL show the round photo from
  `https://picsum.photos/seed/lustre-t1/106/106` and a gold Quote icon

#### Scenario: Testimonial navigation

- **GIVEN** the testimonials section is rendered
- **WHEN** the user presses "Next testimonial"
- **THEN** the card SHALL show the next quote ("Amazing Stylists") and
  advance to "Best Salon in Town" before wrapping to "Great Service"
- **AND** "Previous testimonial" from the first card SHALL wrap to the
  last card
- **AND** a "load more" button SHALL be present below the controls

### Requirement: Contact footer

The system SHALL render the contact footer with contact info, social
links, a comment form with a success state, and the copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show "Get in touch", a "Contact Info" block with the
  address "203 Fake St. Mountain View, San Francisco, California, USA",
  a `tel:` link "+2 392 3929 210", and a `mailto:` link
  "info@yourdomain.com"
- **AND** it SHALL show six social links (Pinterest, Facebook, Twitter,
  Dribbble, Behance, LinkedIn) opening in a new tab
- **AND** the copyright line SHALL read "© {year} Lustre. All rights
  reserved."

#### Scenario: Comment form confirmation

- **GIVEN** the footer comment form is displayed
- **WHEN** the user fills Name, E-mail, Subject, and Message and presses
  "send message"
- **THEN** the form SHALL be replaced by a `role="status"` message
  "Thank you! Your message has been sent."

#### Scenario: Footer background

- **GIVEN** the footer is rendered
- **WHEN** its layers are inspected
- **THEN** the background SHALL use the seeded URL
  `https://picsum.photos/seed/lustre-footer/1920/900` with a
  `bg-black/70` wash above it

### Requirement: Appointment panel

The system SHALL render a slide-in appointment dialog that opens from the
navbar, validates the form, confirms submission, and resets when
reopened.

#### Scenario: Panel content

- **GIVEN** the page is rendered
- **WHEN** the appointment panel is closed
- **THEN** no dialog SHALL be present
- **WHEN** the user presses "Book an Appointment"
- **THEN** a `role="dialog"` with the accessible name "Book an
  appointment" SHALL appear with fields Full Name, Email Address, Phone
  Number, Desired Date, Select Service (Select Service, Service 1–4), and
  a "Send Request" button

#### Scenario: Panel submission

- **GIVEN** the appointment panel is open
- **WHEN** the user fills every field and presses "Send Request"
- **THEN** the form SHALL be replaced by a `role="status"` message
  "Thank you! Your appointment request has been sent."

#### Scenario: Panel close and reset

- **GIVEN** the appointment panel is open and submitted
- **WHEN** the user presses "Close appointment panel"
- **THEN** the dialog SHALL disappear
- **AND** reopening the panel SHALL show the form again with no
  confirmation

### Requirement: Social links

The system SHALL render the shared social-link list with six inline-SVG
brand icons.

#### Scenario: Social link content

- **GIVEN** the footer is rendered
- **WHEN** the social list is inspected
- **THEN** it SHALL contain links named Pinterest, Facebook, Twitter,
  Dribbble, Behance, and LinkedIn, each with `target="_blank"` and an
  inline SVG icon

### Requirement: Page composition

The system SHALL compose the page with the reference landmarks in
reference order and expose the document title through the App Router
`metadata` export.

#### Scenario: Full page render

- **GIVEN** the page is rendered
- **WHEN** the landmarks are inspected
- **THEN** there SHALL be exactly one `banner` (header), one `main`
  containing the hero, services, and testimonials sections, and one
  `contentinfo` (footer)
- **AND** the hero SHALL contain the only level-1 heading "The hair that
  you dream"
- **AND** level-2 headings "Our Services", "Testimonials", and "Get in
  touch" SHALL be present
- **AND** the title SHALL be "Lustre — Hair Salon Template" via
  `metadata`

### Requirement: Component Dock attribution

The footer SHALL credit Component Dock with a link to the Component Dock
website.

#### Scenario: Footer attribution

- **GIVEN** the page is rendered
- **WHEN** the footer attribution line is inspected
- **THEN** it SHALL contain a link with the text "Component Dock" whose
  href is `https://www.componentdock.com/`

### Requirement: No source-site references in the app

The app source SHALL not contain strings referencing the original
template marketplace; provenance lives only in this spec, `TEMPLATES.md`,
and commit messages.

#### Scenario: Clean provenance

- **GIVEN** the app directory `apps/lustre` is inspected
- **WHEN** the source files, configs, and static export are searched
- **THEN** no file SHALL contain the source-site name or the original
  template name (case-insensitive)

## Next.js port deltas

1. `index.html` / `main.tsx` / `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx` (App Router, static export).
2. The twin's `<title>` + `<meta name="description">` → the `metadata`
   export ("Lustre — Hair Salon Template"; description copy kept
   verbatim from the twin's `index.html`).
3. Montserrat via `<link>` tags in the layout `<head>` (the twin's exact
   Google Fonts URL, `display=swap`).
4. All navigation is same-page anchors → plain `<a href="#...">` (no
   `next/navigation` / `next/link` needed).
5. `App.tsx`'s `appointmentOpen` state (shared by Navbar and
   AppointmentPanel) moves into `page.tsx`, which is therefore `'use
client'` (the established precedent — `apps/embark`); `'use client'`
   on exactly 6 files (page, Navbar, Hero, Testimonials, Footer,
   AppointmentPanel), 2 plain server modules (Services, SocialLinks).
6. The twin's `document.title` effect in `App` is dropped — the title
   lives in `metadata` (static export has no runtime effect).
7. The twin's Navbar dark toggle (`useState` + `useEffect` toggling
   `.dark` on `document.documentElement`, no storage) and scroll
   listener port unchanged — no `localStorage`, no prerender guard
   needed; `src/test/setup.ts` = jest-dom only.
8. `index.css` → `globals.css` with the Tailwind v4 `@source` lines and
   the twin's `@custom-variant dark`.
9. The twin imports no `packages/ui` component in this app — no ui
   package import needed.
10. `App.test.tsx` → `page.test.tsx` (composition + appointment panel
    behaviour) + `layout.test.tsx` (title asserted via `metadata`);
    component tests ported 1:1.

## Verification checklist

- [x] React twin ported section-for-section (sections, copy, tokens, seeds)
- [x] Tests written before implementation (one `describe` per component)
- [x] 100% lines/functions/branches/statements for `apps/lustre`
- [x] `bash scripts/verify-app.sh lustre` green
- [x] Footer links Component Dock, no source-site strings in the app
- [x] `npx openspec validate --specs` passes
