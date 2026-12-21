# Template: Crewcut (Barber Shop Landing)

## Purpose

Crewcut is a single-page barber-shop landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the free
"Barber" design (see TEMPLATES.md, Barber category), built under the
monorepo stack: Next.js App Router + static export + React 19 + Tailwind CSS 4

- TypeScript. The recreation carries the NEW name "Crewcut" (never the source
  name).

The original is a bold landing page with a pink-to-purple gradient brand: a
transparent navbar over a full-width gradient banner (headline "HairStyle is
a Must try Fashion for all Occasion" + blurb + "View More Changes" pill button

- hero image), a 4-card icon services grid ("What We Can Do for You"), a
  full-width photo gallery with hover captions ("Upper Cutting"), a 6-card
  features grid ("Some Features that Made us Unique"), an about strip with
  "See Details" + play-video image, a 4-member team row ("Experienced Mentor
  Team"), three pricing plans ("Choose the Perfect Plan for you"), a contact
  section ("If you need, Just drop us a line" — 4 info columns + name/email/
  subject/message form), and a dark footer with About Us blurb + Newsletter
  form + Follow Us social icons + copyright bar. Crewcut recreates that
  structure section-for-section with matching layout, colors, typography, and
  content types (no assets copied).

> NAMING NOTE: the source design's name is FORBIDDEN as the app name.
> **Crewcut** (a short back-and-sides haircut — the barber theme) is the new,
> original name — single lowercase word, no collision with `apps/`,
> `openspec/specs/` or TEMPLATES.md. Source slug + preview URL are recorded
> below.

## Design reference (replication findings)

- **Original:** "Barber" — free barber shop website template
  (source: https://colorlib.com/wp/template/barber/). TEMPLATES.md lists it
  under **Barber (17)** (line 194). The recreation brands itself **Crewcut**.
- **Live preview DOM analyzed:** `https://preview.colorlib.com/theme/barber/`
  — HTTP 200, 32.4 KB HTML + `css/main.css` 34.9 KB. Section classes
  extracted from the rendered DOM: `default-header`, `banner-area`,
  `service-area section-gap`, `gallery-area`, `feature-area section-gap`,
  `about-area`, `team-area section-gap`, `price-area section-gap`,
  `contact-area section-gap`, `footer-area section-gap`. Screenshot
  `barber-free-barber-website-template.jpg` matches: gradient hero, light
  sections, dark footer.
- **Section order (1:1, verified from live DOM):**
  1. **Navbar** (`header.default-header`, absolute top 0, full width,
     transparent over banner): logo (left) + nav right (Home #home · Service
     #service · Team #team · Price #price · Contact #contact). White links on
     the gradient.
  2. **Banner** (`div.banner-area`, 0deg linear-gradient `#f61daf` →
     `#691cff`): left column `<h1>` "HairStyle is a Must try Fashion for all
     Occasion" + lorem blurb + `a.header-btn` "View More Changes" (white bg,
     black text, radius 20px, shadow); right column hero image.
  3. **Services** (`section.service-area.section-gap`): centered heading
     "What We Can Do for You" + blurb "Who are in extremely love with eco
     friendly system." — then 4 service cards: **Beard Trimming** ·
     **Quality Gel Shave** · **Effective Body Massage** · **Stylish Hair
     Cutting**, icons tinted `#4cd3e3` cyan / `#38a4ff` blue / `#f4e700`
     yellow / `#f44a40` red.
  4. **Gallery** (`section.gallery-area`, white bg): full-width strip of 6
     photos, each with hover caption "Upper Cutting" over a dark overlay.
  5. **Features** (`section.feature-area.section-gap`, bg `#f9f9ff`):
     centered heading "Some Features that Made us Unique" + blurb, then 6
     cards: **Expert Technicians** · **Professional Service** · **Great
     Support** · **Technical Skills** · **Highly Recomended** · **Positive
     Reviews**.
  6. **About** (`section.about-area`): left text block — heading "We Believe
     that Interior beautifies the Total Architecture" + 2 paragraphs +
     "See Details" gradient pill; right: image with a circular play button.
  7. **Team** (`section.team-area.section-gap`, bg `#f9f9ff`): centered
     heading "Experienced Mentor Team" + blurb, then 4 member cards:
     **Ethel Davis** — Managing Director (Sales) · **Rodney Cooper** —
     Creative Art Director (Project) · **Dora Walker** — Senior Core
     Developer · **Lena Keller** — Creative Content Developer.
  8. **Pricing** (`section.price-area.section-gap`): centered heading
     "Choose the Perfect Plan for you" + blurb, then 3 plan cards:
     **Standard £199** · **Business £399** · **Ultimate £499**, each with
     5 features ("2.5 GB Free Photos", "Secure Online Transfer Indeed",
     "Unlimited Styles for interface", "Reliable Customer Service",
     "Manual Backup Provided") + "Purchase Plan" button. Sub-copy:
     "For the individuals" (Standard), "Few would argue that, despite the
     advancements…" (Business/Ultimate).
  9. **Contact** (`section.contact-area.section-gap`): centered heading
     "If you need, Just drop us a line" + blurb; left: 4 info columns
     (**Visit Our Office** — Dhaka address · **Let's call us** — phone/fax ·
     **Let's Email Us** — 3 emails · **Customer Support** — 3 emails);
     right: contact form (name, email, subject, message) + "Send Message".
  10. **Footer** (`footer.footer-area`, bg `#222222`): 3 widgets —
      **About Us** (blurb) · **Newsletter** (email input + send button) ·
      **Follow Us** (social icon links) — then a bottom copyright bar:
      "Copyright © [year] All rights reserved | This template is made with
      ♥ by Colorlib" → reworded to credit Component Dock, keep © line.
- **JS behaviors (original):** none heavy — anchor links, hover overlays on
  gallery/team, newsletter + contact forms post to external handlers, play
  button opens a video modal. Recreate as Next.js: contact form client-side
  with zod validation, newsletter input with submit feedback, gallery hover
  captions via CSS, no backend.
- **Recreation decisions:** repo-standard Navbar (site name "Crewcut", 5
  anchors, dark-mode toggle per repo conventions) + Footer chrome; banner
  uses the gradient bg + seeded picsum hero image; services/features use
  lucide icons (Scissors, Droplets, Hand, Sparkles, Award, ShieldCheck…);
  gallery is a 6-photo strip; team cards with picsum avatars; pricing cards
  with gradient buttons; contact form client-side with zod; newsletter input
  in the footer. All images picsum-seeded, icons lucide-react (brand social
  icons as inline SVG), no assets copied.

## Design tokens (from `css/main.css`)

- **Font:** Poppins (Google Fonts) — body and headings. Load via Google
  Fonts `<link>` in the layout `<head>`.
- **Brand colors:**
  - `#f61daf` → `#691cff` — pink→purple gradient: navbar/banner gradient,
    primary buttons, play button, hover accents (`from-brand to-brand-dark`).
  - `#222222` — headings + footer bg (`ink`).
  - `#777777` — body text on light backgrounds (`mist`).
  - `#f9f9ff` — light lavender-gray section backgrounds (`paper`).
  - `#fff` — white: header-btn bg, cards, gallery bg.
  - Accent hues for service icons: `#4cd3e3` (cyan), `#38a4ff` (blue),
    `#f4e700` (yellow), `#f44a40` (red).
- **Buttons:** pill shape — primary buttons radius 25px gradient bg white
  text; header-btn white bg black text radius 20px shadow
  `0 20px 20px 0 rgba(0,0,0,0.1)`.
- **Spacing:** section rhythm 120px vertical; footer padding-top 100px;
  banner full-width (navbar absolute top 0 over it).
- **Placeholder images (never copy source assets):** banner hero →
  `https://picsum.photos/seed/crewcut-hero/600/650`, gallery 1–6 →
  `https://picsum.photos/seed/crewcut-gallery-<n>/800/500`, about →
  `https://picsum.photos/seed/crewcut-about/600/500`, team 1–4 →
  `https://picsum.photos/seed/crewcut-team-<n>/400/400`.

Crewcut lives in `apps/crewcut` and uses shared components from
`packages/ui` (Button, cn).

## Requirements

### Requirement: Transparent navbar over gradient banner

The system SHALL render an absolute transparent navbar at the top of the page
(z-index above the banner) with the brand "Crewcut" on the left,
right-aligned nav links (Home · Service · Team · Price · Contact), a
dark-mode toggle, and a hamburger mobile menu.

#### Scenario: Desktop navbar

- **GIVEN** the Crewcut page is rendered on a desktop viewport
- **WHEN** the navbar is displayed
- **THEN** the navbar SHALL be transparent and positioned over the banner
- **AND** the brand SHALL read "Crewcut" linking to `#home`
- **AND** nav links SHALL read Home (`#home`) · Service (`#service`) · Team
  (`#team`) · Price (`#price`) · Contact (`#contact`)

#### Scenario: Dark mode toggle

- **GIVEN** the Crewcut page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user presses the hamburger button
- **THEN** a mobile navigation SHALL open with the same five links
- **AND** pressing the close button or a link SHALL close it

### Requirement: Gradient banner with headline and CTA

The system SHALL render a full-width banner with the pink→purple gradient
background, the headline "HairStyle is a Must try Fashion for all Occasion"
(white), a short blurb, a white "View More Changes" pill button, and a hero
image on the right.

#### Scenario: Banner content

- **GIVEN** the Crewcut page is rendered
- **WHEN** the banner is displayed
- **THEN** the banner SHALL have the `#f61daf` → `#691cff` gradient
  background
- **AND** it SHALL show the headline "HairStyle is a Must try Fashion for
  all Occasion" as the page's `h1` and a blurb paragraph
- **AND** it SHALL show a "View More Changes" button linking to `#service`
  with white background, black text, and rounded (20px) shape
- **AND** it SHALL show a hero image from a seeded placeholder URL

### Requirement: Services grid

The system SHALL render a "What We Can Do for You" section (centered heading

- blurb) with four service cards, each with a colored icon, a title, and a
  short blurb.

#### Scenario: Service items

- **GIVEN** the Crewcut page is rendered
- **WHEN** the services section is displayed
- **THEN** it SHALL show the heading "What We Can Do for You"
- **AND** it SHALL render four service cards titled Beard Trimming, Quality
  Gel Shave, Effective Body Massage, and Stylish Hair Cutting
- **AND** each card SHALL show a lucide icon (Scissors / Droplets / Hand /
  Sparkles) tinted with one of the four accent hues

### Requirement: Photo gallery

The system SHALL render a full-width photo strip of six images, each showing
an "Upper Cutting" caption on hover over a dark overlay.

#### Scenario: Gallery images

- **GIVEN** the Crewcut page is rendered
- **WHEN** the gallery section is displayed
- **THEN** six gallery images SHALL be shown in a row (seeded placeholders)
- **AND** each image SHALL reveal an "Upper Cutting" caption on hover

### Requirement: Features grid

The system SHALL render a "Some Features that Made us Unique" section on a
`#f9f9ff` background with six feature cards (icon + title + blurb).

#### Scenario: Feature cards

- **GIVEN** the Crewcut page is rendered
- **WHEN** the features section is displayed
- **THEN** it SHALL show the heading "Some Features that Made us Unique"
- **AND** it SHALL render six feature cards: Expert Technicians,
  Professional Service, Great Support, Technical Skills, Highly Recomended,
  Positive Reviews

### Requirement: About strip

The system SHALL render an about section with the heading "We Believe that
Interior beautifies the Total Architecture", two paragraphs, a "See Details"
gradient pill button, and a photo with a play button.

#### Scenario: About content

- **GIVEN** the Crewcut page is rendered
- **WHEN** the about section is displayed
- **THEN** it SHALL show the heading "We Believe that Interior beautifies
  the Total Architecture" and two paragraphs
- **AND** it SHALL show a "See Details" button linking to `#service`
- **AND** a photo with a circular play button SHALL be shown on the right

### Requirement: Team row

The system SHALL render an "Experienced Mentor Team" section with four member
cards (photo, name, role).

#### Scenario: Team cards

- **GIVEN** the Crewcut page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show the heading "Experienced Mentor Team"
- **AND** it SHALL render four team cards: Ethel Davis — Managing Director
  (Sales) · Rodney Cooper — Creative Art Director (Project) · Dora Walker —
  Senior Core Developer · Lena Keller — Creative Content Developer

### Requirement: Pricing plans

The system SHALL render a "Choose the Perfect Plan for you" section with
three pricing plans (name, price, five features, "Purchase Plan" button).

#### Scenario: Pricing plans

- **GIVEN** the Crewcut page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL show the heading "Choose the Perfect Plan for you"
- **AND** it SHALL render three plans: Standard £199, Business £399, and
  Ultimate £499
- **AND** each plan SHALL list five features and a "Purchase Plan" button

### Requirement: Contact section

The system SHALL render an "If you need, Just drop us a line" contact
section with four info columns (Visit Our Office · Let's call us · Let's
Email Us · Customer Support) and a client-side validated form (name, email,
subject, message) with a "Send Message" button.

#### Scenario: Contact info columns

- **GIVEN** the Crewcut page is rendered
- **WHEN** the contact section is displayed
- **THEN** it SHALL show the heading "If you need, Just drop us a line"
- **AND** four info columns SHALL be shown: Visit Our Office (with an
  address), Let's call us (with phone numbers), Let's Email Us (with email
  addresses), and Customer Support (with support emails)

#### Scenario: Contact form validation

- **GIVEN** the Crewcut page is rendered
- **WHEN** the contact form is displayed
- **THEN** the form SHALL contain labeled inputs for name, email, and
  subject plus a message textarea and a "Send Message" button
- **AND** submitting an empty form SHALL show validation errors without
  reloading the page (client-side only)
- **AND** submitting a valid form SHALL show a success message naming the
  entered name

### Requirement: Dark footer

The system SHALL render a `#222222` footer with three widgets — About Us
(blurb), Newsletter (email input + submit), Follow Us (social icon links) —
plus a centered bottom bar with the © line and a reworded credit.

#### Scenario: Footer content

- **GIVEN** the Crewcut page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL have a `#222222` background and show an About Us widget
  with a blurb
- **AND** it SHALL show a Newsletter widget with an email input; submitting
  a non-empty email SHALL show a subscription confirmation, and an empty
  submit SHALL NOT
- **AND** it SHALL show a Follow Us widget with social links (inline SVG
  brand icons, NOT lucide brand icons) labelled X, Facebook, Instagram
- **AND** a centered bottom bar SHALL show "Copyright © [current year] All
  rights reserved | This template is made with ♥ by Component Dock"
  (reworded credit, keeping the © line and heart)

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark,
the document title delivered by the layout `metadata` export, and the footer
in the contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Crewcut app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar (banner landmark), Banner,
  Services, Gallery, Features, About, Team, Pricing, Contact (main
  landmark), and Footer (contentinfo landmark)
- **AND** the sections SHALL appear in the reference order

#### Scenario: Document title

- **GIVEN** the app is built with static export
- **WHEN** the exported HTML is inspected
- **THEN** the `<title>` SHALL be "Crewcut — Barber Shop Template"
- **AND** the metadata description SHALL name Crewcut and the barber shop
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
under `apps/crewcut/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/crewcut/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
- [x] Transparent navbar — brand "Crewcut" + Home / Service / Team / Price / Contact links, dark-mode toggle, hamburger mobile menu closing on close/link
- [x] Gradient banner — `#f61daf`→`#691cff`, "HairStyle is a Must try Fashion for all Occasion" `h1`, blurb, white "View More Changes" pill → `#service`, seeded hero image
- [x] Services — heading "What We Can Do for You" + blurb, 4 cards with tinted lucide icons
- [x] Gallery — 6-photo seeded strip with "Upper Cutting" hover captions
- [x] Features — heading "Some Features that Made us Unique", 6 cards on `#f9f9ff`
- [x] About — "We Believe that Interior beautifies the Total Architecture", 2 paragraphs, "See Details" → `#service`, play photo
- [x] Team — heading "Experienced Mentor Team", 4 members with names/roles
- [x] Pricing — heading "Choose the Perfect Plan for you", Standard £199 / Business £399 / Ultimate £499, 5 features + "Purchase Plan" each
- [x] Contact — heading "If you need, Just drop us a line", 4 info columns, zod-validated form (name/email/subject/message) with error + success states
- [x] Footer — `#222222`, About Us / Newsletter (submit states) / Follow Us (inline-SVG brand icons) widgets, © bar with reworded credit
- [x] Page composition — banner / main / contentinfo landmarks, reference section order
- [x] Document title — `<title>` "Crewcut — Barber Shop Template" from `metadata`
- [x] Component Dock attribution link present in the footer
- [x] Clean provenance — no source-site strings anywhere under `apps/crewcut/`
- [x] `bash scripts/verify-app.sh crewcut` passes (tsc + eslint + vitest 100% coverage + static-export build)
- [x] `npx openspec validate --specs` passes for `template-crewcut`

## Next.js port deltas (vs the React twin)

1. `index.html` + `main.tsx` + `App.tsx` → `src/app/layout.tsx` +
   `src/app/page.tsx`; the twin's `document.title` effect → `metadata.title`
   in the layout, and the `index.html` meta description →
   `metadata.description`.
2. Poppins loads via `<link>` tags in the layout `<head>` (same Google
   Fonts URL as the twin) with `display=swap`.
3. All navigation is same-page anchors (`#home`, `#service`, `#team`,
   `#price`, `#contact`), so no `next/navigation` / `next/link` — plain
   `<a>` like the twin.
4. `'use client'` on exactly 3 components (Navbar — dark-toggle + mobile
   menu state; Contact — zod form state; Footer — newsletter state); the
   other 7 components and the page stay server components.
5. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source` lines
   (`../..` + `../../../../packages/ui/src`) so shared ui classes are kept;
   the `@custom-variant dark` and `@theme` tokens carry over unchanged
   (brand `#f61daf` / `#691cff`, ink `#222222`, mist `#777777`, paper
   `#f9f9ff`, `primary-50…900`, Poppins).
6. The shared ui package is imported as `@free-nextjs-templates/ui`
   (twin: `@free-react-templates/ui`); `zod` is declared in the app's
   `package.json` like the twin.
7. Title/description assertions live in `layout.test.tsx` against the
   `metadata` export, and the page-composition test lives in
   `page.test.tsx` (the twin asserted `document.title` inside
   `App.test.tsx`).
