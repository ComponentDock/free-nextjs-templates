# Template: Razor (Barber Shop Landing)

## Purpose

Razor is a single-page barber-shop landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the free
"Barbero" design (see TEMPLATES.md, Barber category), built under the
monorepo stack: Next.js App Router + static export + React 19 + Tailwind CSS 4

- TypeScript. The recreation carries the NEW name "Razor" (never the source
  name).

The original is a dark, gold-accented barber landing page: a full-screen photo
hero ("We Will Make Your Style of Your Dreams"), a 4-card services row with
circular photo thumbnails, an about split, a photo counter band, an expert
team section, a video band, a gallery grid, pricing, testimonials, an
appointment form, a blog row, and a dark multi-column footer. Razor recreates
that structure section-for-section with matching layout, colors, typography,
and content types (no assets copied).

> NAMING NOTE: the source design's name is FORBIDDEN as the app name.
> **Razor** (a straight razor — the barber theme) is the new, original name —
> single lowercase word, no collision with `apps/`, `openspec/specs/` or
> TEMPLATES.md. Source slug + preview URL are recorded below.

## Design reference (replication findings)

- **Original:** "Barbero" — barber shop website template
  (source: https://colorlib.com/wp/template/barbero/). TEMPLATES.md lists it
  under **Barber (17)** (line 195). The recreation brands itself **Razor**.
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/barbero/`
  - stylesheet `css/style.css` — section classes `hero-wrap`,
    `ftco-services bg-light`, `ftco-about img`, `ftco-counter img`,
    `bg-darken`, `video-image img`, `ftco-section ftco-no-pb`,
    `ftco-pricing`, `testimony-section bg-light`, `ftco-intro img`,
    `ftco-footer`. Screenshot `barbero-colorlib-template.jpg` confirms the
    visual design (dark with gold accents, photo hero, tan services band with
    circular photo thumbnails).
- **Section order (1:1):**
  1. **Navbar** (`header` absolute top 0, transparent over the hero): logo
     "Razor." (gold dot) + 8 anchors Home · About · Services · Gallery · Team
     · Pricing · Blog · Contact, ☾/☀ dark toggle, hamburger → mobile nav.
  2. **Hero** (`#home`, full-screen photo bg + dark gradient overlay,
     centered): eyebrow "Welcome to Razor" (gold, letterspaced), h1 "We Will
     Make Your Style <span>of Your Dreams</span>" (gold span), blurb, ghost
     "Learn More About Us" button → `#services`.
  3. **Services** (`#services`, `bg-paper` tan band): centered "Our Services"
     - blurb, then 4 cards with circular photos ringed gold — **Hair Styles**
       · **Beard Trim** · **Hot Shave** · **Hair Shampoo** (each with a short
       blurb).
  4. **About** (`#about`, white): left column eyebrow "About Barber", h2 "A
     Smooth Barber Experience In Your Town", 2 paragraphs, gold "Make an
     Appointment" pill → `#contact`; right column photo
     (seed `razor-about`).
  5. **Counters** (photo band, `bg-ink` + black/60 overlay): 4 counters —
     **40 Places** · **120 Events** · **500 Photos** · **12 Speakers** (gold
     display numbers).
  6. **Team** (`#team`, `bg-ink`): centered "Our Expert Team" + blurb, then 4
     member cards: **James Edison** — Master Barber · **Roger Scott** —
     Senior Stylist · **David Moore** — Beard Specialist · **Leo Carter** —
     Shave Expert (rounded photos, hover zoom).
  7. **VideoBand** (photo band + black/50 overlay): gold circular Play
     button ("Play video") + "Watch Our Video Popular Hair Style".
  8. **Gallery** (`#gallery`, white): "Photos of Our Events" + blurb, then a
     6-photo grid (3 columns, hover zoom).
  9. **Pricing** (`#pricing`, `bg-paper`): "Price & Plans" + blurb, then 3
     plan cards — **Basic $78** (4 services) · **Standard $88** (6 services)
     · **Premium $98** (7 services) — each with a gold outline "Get Started"
     pill → `#contact`.
  10. **Testimonials** (white): "People Say About Our Barber" + blurb, then
      3 quote cards (`bg-paper`, gold Quote icon) — Roger Scott · Emily
      Watson · Michael Stone (all "Customer").
  11. **Appointment** (`#contact`, photo band + black/70 overlay): "Make An
      Appointment" + blurb, then a white card form — Select Your Services
      (8 options), First Name, Last Name, Phone + info chips (Mon – Sat:
      9:00 – 20:00 · Sunday: Closed · +1 234 567 890) + "Make Appointment"
      submit; zod validation with per-field errors and a success confirmation
      naming the visitor.
  12. **Blog** (`#blog`, white): "Recent Post" + blurb, then 3 post cards —
      "Beginners Guide to Hair Styling" · "5 Beard Care Tips from Our
      Barbers" · "Choosing the Right Haircut for Your Face" (image, meta
      line, excerpt).
  13. **Footer** (`bg-ink`): 4 columns — brand "Razor." + blurb + social
      icon links (X · Facebook · Instagram, inline SVG) · **Explore** (About /
      Services / Gallery / Blog) · **Info** (Join us / Make Appointment /
      Privacy & Policy / Terms & Conditions) · **Have a Question?** (MapPin
      address, Phone, Mail) — then a centered copyright bar.
- **Design tokens extracted from `css/style.css`:**
  - Brand color: **#bf925b** (gold — accents, headings, buttons) on dark
    **#090601** (near-black backgrounds) with white / tan `#ebe8de` content
    sections.
  - Fonts: **"Barlow Condensed"** (display headings) + **"Poppins"** (body)
    via Google Fonts.
  - Buttons: gold ghost/outline pills, gold solid pill for the appointment
    CTA, gold circular play button.
  - Section rhythm: dark hero/team/footer and photo bands mixed with light
    (`bg-light`/tan) content sections; class-based dark variant for the
    `.dark` toggle.
- **Recreation decisions:** repo-standard Navbar (site name "Razor", 8
  anchors, dark-mode toggle) + Footer chrome; hero/counter/video/appointment
  use seeded picsum photos with dark overlays; services cards with circular
  seeded photos; gallery + blog cards with seeded photos; appointment form
  client-side with zod. All images picsum-seeded, icons lucide-react (brand
  social icons as inline SVG), no assets copied.

Razor lives in `apps/razor` and uses shared components from `packages/ui`
(Button, cn).

## Design tokens (from `css/style.css`)

- **Fonts:** Barlow Condensed (display) + Poppins (body) — load both via
  Google Fonts `<link>` in the layout `<head>`.
- **Brand colors:**
  - `#bf925b` — gold brand accents, headings, buttons, ring/highlights
    (`brand`); hover `#9a7340` (`brand-dark`).
  - `#090601` — near-black: hero/team/footer and photo-band backgrounds
    (`ink`).
  - `#777777` — body text on light backgrounds (`mist`).
  - `#ebe8de` — light tan section backgrounds (`paper`).
  - `--color-primary-50…900` — gold scale so shared ui Button `primary`
    variants resolve to the brand gold.
- **Buttons:** rounded-full pills — gold outline on dark sections, gold
  solid (`bg-brand` / text-ink) for the about CTA, gold circle play button.
- **Spacing:** section rhythm 20–120px vertical; hero min-height 600px;
  video band min-height 420px.
- **Placeholder images (never copy source assets):** hero →
  `https://picsum.photos/seed/razor-hero/1600/900`, services 1–4 →
  `razor-service-<n>/300/300`, about → `razor-about/600/600`, counter band →
  `razor-counter/1600/500`, team 1–4 → `razor-team-<n>/400/400`, video band →
  `razor-video/1600/600`, gallery 1–6 → `razor-gallery-<n>/800/500`,
  appointment band → `razor-appointment/1600/700`, blog 1–3 →
  `razor-blog-<n>/800/500`.

## Requirements

### Requirement: Transparent navbar over the hero

The system SHALL render an absolute transparent navbar at the top of the page
(z-index above the hero) with the brand "Razor" on the left, right-aligned
nav links (Home · About · Services · Gallery · Team · Pricing · Blog ·
Contact), a dark-mode toggle, and a hamburger mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Razor page is rendered on a desktop viewport
- **WHEN** the navbar is displayed
- **THEN** the brand SHALL read "Razor" linking to `#home` with a gold dot
- **AND** nav links SHALL read Home (`#home`) · About (`#about`) · Services
  (`#services`) · Gallery (`#gallery`) · Team (`#team`) · Pricing
  (`#pricing`) · Blog (`#blog`) · Contact (`#contact`)

#### Scenario: Dark mode toggle

- **GIVEN** the Razor page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the hamburger button
- **THEN** a mobile navigation SHALL open with the same eight links
- **AND** pressing the close button or a link SHALL close it

### Requirement: Hero

The system SHALL render a full-width, near-full-screen hero with a seeded
background photo and dark gradient overlay, an eyebrow subheading, a level-1
headline with a gold emphasis span, a blurb, and a ghost call-to-action
button.

#### Scenario: Hero content

- **GIVEN** the Razor page is rendered
- **WHEN** the hero (`#home`) is displayed
- **THEN** it SHALL show the eyebrow "Welcome to Razor" and an `h1` reading
  "We Will Make Your Style of Your Dreams" with the gold emphasis
- **AND** it SHALL show the Duden blurb paragraph
- **AND** it SHALL show a "Learn More About Us" link to `#services` styled
  as a gold ghost pill over the photo

### Requirement: Services

The system SHALL render a tan `bg-paper` services section with a centered
"Our Services" heading, a blurb, and four cards, each with a circular photo,
a title, and a short blurb.

#### Scenario: Service cards

- **GIVEN** the Razor page is rendered
- **WHEN** the services section (`#services`) is displayed
- **THEN** it SHALL show the heading "Our Services" and the shared blurb
- **AND** it SHALL render four service cards: Hair Styles, Beard Trim, Hot
  Shave, Hair Shampoo
- **AND** each card SHALL show a circular seeded photo with a gold ring

### Requirement: About split

The system SHALL render an about section with an "About Barber" eyebrow, the
heading "A Smooth Barber Experience In Your Town", two paragraphs, a gold
"Make an Appointment" button, and a photo.

#### Scenario: About content

- **GIVEN** the Razor page is rendered
- **WHEN** the about section (`#about`) is displayed
- **THEN** it SHALL show the eyebrow "About Barber" and the heading "A
  Smooth Barber Experience In Your Town" with two paragraphs
- **AND** it SHALL show a "Make an Appointment" link to `#contact`
- **AND** a seeded photo SHALL be shown beside the text

### Requirement: Counter band

The system SHALL render a photo-background counter band with four static
counters.

#### Scenario: Counter items

- **GIVEN** the Razor page is rendered
- **WHEN** the counter band is displayed
- **THEN** it SHALL render four counters — 40 Places, 120 Events, 500
  Photos, 12 Speakers — as gold display numbers over a seeded photo

### Requirement: Team

The system SHALL render a dark "Our Expert Team" section with a blurb and
four member cards (photo, name, role).

#### Scenario: Team cards

- **GIVEN** the Razor page is rendered
- **WHEN** the team section (`#team`) is displayed
- **THEN** it SHALL show the heading "Our Expert Team"
- **AND** it SHALL render four members: James Edison — Master Barber, Roger
  Scott — Senior Stylist, David Moore — Beard Specialist, Leo Carter — Shave
  Expert

### Requirement: Video band

The system SHALL render a photo-background video band with a gold circular
play button and a headline.

#### Scenario: Video band content

- **GIVEN** the Razor page is rendered
- **WHEN** the video band is displayed
- **THEN** it SHALL show a button labelled "Play video"
- **AND** it SHALL show the heading "Watch Our Video Popular Hair Style"

### Requirement: Gallery

The system SHALL render a "Photos of Our Events" gallery with a photo grid.

#### Scenario: Gallery grid

- **GIVEN** the Razor page is rendered
- **WHEN** the gallery section (`#gallery`) is displayed
- **THEN** it SHALL show the heading "Photos of Our Events" and a blurb
- **AND** it SHALL render six seeded gallery images in a responsive grid

### Requirement: Pricing

The system SHALL render a "Price & Plans" pricing section with three plan
cards.

#### Scenario: Plan cards

- **GIVEN** the Razor page is rendered
- **WHEN** the pricing section (`#pricing`) is displayed
- **THEN** it SHALL show the heading "Price & Plans"
- **AND** it SHALL render three plans — Basic $78, Standard $88, Premium $98
  — each listing its services (4 / 6 / 7 items)
- **AND** each plan SHALL have a "Get Started" link to `#contact`

### Requirement: Testimonials

The system SHALL render a testimonials section with three quote cards.

#### Scenario: Testimonial cards

- **GIVEN** the Razor page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "People Say About Our Barber"
- **AND** it SHALL render three quote figures (Roger Scott, Emily Watson,
  Michael Stone), each with a gold quote icon and the "Customer" role

### Requirement: Appointment form

The system SHALL render an appointment section over a photo band with a
heading, a blurb, and a client-side validated form (service select, first
name, last name, phone) plus opening-hours info chips and a submit button.

#### Scenario: Form fields

- **GIVEN** the Razor page is rendered
- **WHEN** the appointment form (`#contact`) is displayed
- **THEN** the form SHALL contain a service select with the eight service
  options, First Name, Last Name, and Phone inputs, and a "Make Appointment"
  submit button
- **AND** the info chips SHALL show "Mon – Sat: 9:00 – 20:00", "Sunday:
  Closed", and "+1 234 567 890"
- **AND** submitting the form SHALL NOT reload the page (client-side only)

#### Scenario: Validation errors

- **GIVEN** the appointment form is displayed
- **WHEN** the user submits it with empty fields
- **THEN** per-field errors SHALL appear: "Please select a service",
  "Please enter your first name", "Please enter your last name", "Please
  enter your phone number"
- **AND** a field's error SHALL clear once the user types in it

#### Scenario: Confirmation

- **GIVEN** the appointment form is displayed
- **WHEN** the user submits it with a service and all names filled
- **THEN** a success message SHALL appear reading "Thanks, {firstName}! Your
  appointment has been requested."
- **AND** the fields SHALL reset to their initial values

### Requirement: Blog

The system SHALL render a "Recent Post" blog section with three post cards.

#### Scenario: Blog cards

- **GIVEN** the Razor page is rendered
- **WHEN** the blog section (`#blog`) is displayed
- **THEN** it SHALL show the heading "Recent Post"
- **AND** it SHALL render three posts: "Beginners Guide to Hair Styling",
  "5 Beard Care Tips from Our Barbers", "Choosing the Right Haircut for Your
  Face" — each with a seeded photo, meta line, and excerpt

### Requirement: Dark footer

The system SHALL render a `bg-ink` footer with four columns (brand + blurb +
social links, Explore, Info, Have a Question?) and a centered copyright bar.

#### Scenario: Footer content

- **GIVEN** the Razor page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand "Razor" linking to `#home`, a blurb, and
  social links labelled X, Facebook, Instagram (inline SVG brand icons, NOT
  lucide brand icons)
- **AND** it SHALL show an "Explore" column (About, Services, Gallery, Blog)
  and an "Info" column (Join us, Make Appointment, Privacy & Policy, Terms &
  Conditions)
- **AND** it SHALL show a "Have a Question?" column with the 203 Fake St.
  Mountain View address, "+2 392 3929 210", and "info@yourdomain.com"

#### Scenario: Copyright bar

- **GIVEN** the Razor page is rendered
- **WHEN** the footer's bottom bar is displayed
- **THEN** it SHALL read "Copyright © [current year] All rights reserved |
  This template is made with ♥ by Component Dock"
- **AND** the credit SHALL be a link to `https://www.componentdock.com/`

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark,
the document title delivered by the layout `metadata` export, and the footer
in the contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Razor app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar (banner landmark), Hero,
  Services, About, Counters, Team, VideoBand, Gallery, Pricing,
  Testimonials, Appointment, Blog (main landmark), and Footer (contentinfo
  landmark)
- **AND** the sections SHALL appear in the reference order

#### Scenario: Document title

- **GIVEN** the app is built with static export
- **WHEN** the exported HTML is inspected
- **THEN** the `<title>` SHALL be "Razor — Barber Shop Template"
- **AND** the metadata description SHALL name Razor and the barber shop
  landing

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (AGENTS.md rule 5). The credit is chrome, not source content:
it SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/razor/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/razor/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Navbar — brand "Razor" → `#home` with gold dot, 8 anchors (Home / About / Services / Gallery / Team / Pricing / Blog / Contact), dark toggle, hamburger mobile menu closing on close/link
- [x] Hero — "Welcome to Razor" eyebrow, h1 "We Will Make Your Style of Your Dreams" with gold span, Duden blurb, "Learn More About Us" ghost pill → `#services`, seeded photo bg
- [x] Services — heading "Our Services" + blurb, 4 cards (Hair Styles / Beard Trim / Hot Shave / Hair Shampoo) with circular ringed photos
- [x] About — eyebrow "About Barber", "A Smooth Barber Experience In Your Town", 2 paragraphs, "Make an Appointment" → `#contact`, seeded photo
- [x] Counters — 40 Places / 120 Events / 500 Photos / 12 Speakers over a seeded photo band
- [x] Team — "Our Expert Team" + James Edison / Roger Scott / David Moore / Leo Carter with roles
- [x] VideoBand — "Play video" gold circle button + "Watch Our Video Popular Hair Style"
- [x] Gallery — "Photos of Our Events" + 6 seeded photos
- [x] Pricing — "Price & Plans", Basic $78 / Standard $88 / Premium $98 with 4/6/7 services + "Get Started" → `#contact`
- [x] Testimonials — "People Say About Our Barber" + 3 quote figures with gold Quote icon
- [x] Appointment — "Make An Appointment", 8-option service select + First/Last Name + Phone, info chips, zod errors + clearing + "Thanks, {firstName}!" confirmation
- [x] Blog — "Recent Post" + 3 seeded post cards with meta lines
- [x] Footer — `bg-ink`, brand/blurb/socials (inline SVG) + Explore + Info + Have a Question? columns, © bar with reworded credit
- [x] Page composition — banner / main / contentinfo landmarks, reference section order
- [x] Document title — `<title>` "Razor — Barber Shop Template" from `metadata`
- [x] Component Dock attribution link present in the footer
- [x] Clean provenance — no source-site strings anywhere under `apps/razor/`
- [x] `bash scripts/verify-app.sh razor` passes (tsc + eslint + vitest 100% coverage + static-export build)
- [x] `npx openspec validate --specs` passes for `template-razor`

## Next.js port deltas (vs the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect → `metadata.title`
   in the layout, and the `index.html` meta description →
   `metadata.description`.
2. Fonts load via `<link>` tags in the layout `<head>` (Barlow Condensed +
   Poppins, same Google Fonts URLs as the twin) with `display=swap`.
3. All navigation is same-page anchors (`#home`, `#about`, `#services`,
   `#gallery`, `#team`, `#pricing`, `#blog`, `#contact`), so no
   `next/navigation` / `next/link` — plain `<a>` like the twin.
4. `'use client'` on exactly 2 components (Navbar — dark-toggle + mobile
   menu state; AppointmentForm — zod form state); the other 11 components
   (incl. Footer and its static © bar, and VideoBand's inert play button)
   and the page stay server components.
5. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source` lines
   (`../..` + `../../../../packages/ui/src`) so shared ui classes are kept;
   the `@custom-variant dark` and `@theme` tokens carry over unchanged
   (brand `#bf925b` / `#9a7340`, ink `#090601`, mist `#777777`, paper
   `#ebe8de`, `primary-50…900`, Barlow Condensed display + Poppins sans).
6. The shared ui package is imported as `@free-nextjs-templates/ui`
   (twin: `@free-react-templates/ui`); `zod` is declared in the app's
   `package.json` like the twin.
7. Title/description assertions live in `layout.test.tsx` against the
   `metadata` export, and the page-composition test lives in
   `page.test.tsx` (the twin asserted `document.title` inside
   `App.test.tsx`).
