# Template: Medora (Medical Clinic Website Template)

## Purpose

Medora is a single-page medical clinic website template in the
free-nextjs-templates monorepo. It is the Next.js recreation of the ColorLib
"Medical Wordpress Themes" category design (see TEMPLATES.md — the first
unchecked item at claim time), built under the monorepo stack: Next.js App
Router + React 19 + Tailwind CSS 4 + TypeScript, statically exported
(`output: 'export'`).

The original (the HealthFlex medical-clinic demo shown in the category
screenshot) is a classic trustworthy corporate clinic landing page: a thin
light-grey utility bar (fees / appointment links, decorative search,
emergency line), a white sticky header with a caps nav, a full-width
doctor-photo hero with a dark semi-transparent overlay caption box
("Quality Care" / "Your Health Is Our Priority." / blue "Learn More"), a
blue gradient quick-access feature bar (4 tiles), a "Welcome to Medora
Clinic" text+photo section, a six-card departments grid, a four-doctor
grid, a "Modern Medical Facilities" text+photo section, a validated
appointment request form with clinic details, and a dark navy footer.
Medora recreates that structure section-for-section with matching layout,
colors, typography, and content types (no source assets copied).

## Design reference (replication findings)

- **Original:** ColorLib "Medical Wordpress Themes" (category item).
  TEMPLATES.md has **THREE copies** of this item (lines 227, 1946, 2330 in
  this repo — mark ALL of them `[x]` when done).
- **Source link behavior:** `https://colorlib.com/wp/template/medical-wordpress-themes/`
  does NOT resolve to a demo — it 301-redirects twice into the roundup
  article "10 Best Free Medical WordPress Themes 2026" (category page, not a
  demo-hosting template).
- **Preview URL:** `https://preview.colorlib.com/theme/medical-wordpress-themes/`
  returns HTTP 404 and the slug is absent from the preview map — per the
  replication fallback rule, the **screenshot is the primary visual
  reference**: `medical-website-templates.jpg` (the hero/landing section of
  the HealthFlex demo), analyzed in detail by the React pipeline (see
  `free-react-templates` `openspec/specs/template-medora/spec.md` — the
  PRIMARY source for this port's replication findings).
- **Section order (1:1):**
  1. Utility bar: light-grey `#f5f6f7` strip — "Fees & Insurance" +
     "Request an Appointment" links left, decorative search input center,
     "Emergency Line (+1) 555-0199-005" right.
  2. Header: white, sticky, "Medora" wordmark bold blue left; caps nav
     right (Home, About, Departments, Services, Doctors, Contact) with an
     active blue underline on Home; hamburger → full-screen mobile panel.
  3. Hero (`#home`): full-width seeded doctor photo + dark overlay, caption
     box on the right (`bg-black/55`): "Quality Care" h1, "Your Health Is
     Our Priority." sub-headline, paragraph, blue "Learn More" →
     `#departments`.
  4. Quick-access feature bar: blue gradient band (`#0c65ae` → `#3a9ef3` →
     `#6cb4f2`) with 4 white-icon tiles (Departments / Medical Services /
     Find a Doctor / Request an Appointment) that anchor-scroll.
  5. Welcome (`#about`): white, "Welcome to Medora Clinic" + two paragraphs
     left, seeded building photo right.
  6. Departments (`#departments`): light `#f5f6f7` band, "Our Departments"
     - 6 white cards (Cardiology, Pediatrics, Orthopedics, Neurology,
       Dental Care, Emergency) with lucide icons.
  7. Doctors (`#doctors`): white band, "Meet Our Doctors" + 4 cards
     (seeds `medora-doctor-1…4`, name + blue specialty).
  8. Facilities (`#facilities`): light band, "Modern Medical Facilities"
     text + "Schedule a Visit" → `#appointment` + seeded photo.
  9. Appointment (`#appointment`): white, "Request an Appointment" form
     (name / email / phone / department select / message, zod-validated,
     error messages, `role="status"` confirmation) + "Clinic Information"
     list (address, phone, email, hours).
  10. Footer: dark navy `#0f1b2d` — brand column (Medora wordmark + blurb
      - 4 inline-SVG socials), Quick Links, Departments, Contact columns,
        `black/40` bottom bar with "© 2026 Medora. All rights reserved." +
        Component Dock credit.
- **Design tokens:** brand blue `#1a73e8`, accent-alt hover `#1464cc`,
  ink `#111827`, body `#374151`, mist `#4b5563`, paper `#f5f6f7`,
  charcoal `#0f1b2d`, primary-50…900 scale around the brand blue; system
  sans-serif stack (the source page imports no web font); caps headings;
  80–100px section padding; `max-w-6xl` container.
- **Recreation decisions:** brand name "Medora" (source brand words never
  appear); the roundup article's numbered theme list is repurposed as the
  departments content (6 cards); the chat widget and comment form of the
  source are demo furniture and are omitted; the top-bar search is
  decorative (rendered, non-functional); all photos → seeded picsum
  placeholders (`picsum.photos/seed/medora-<n>/<w>/<h>`); icons →
  lucide-react; social brand icons → inline SVG `BrandIcon`.

### Next.js port deltas (vs the React twin)

1. `index.html`/`main.tsx`/`App.tsx` → `src/app/layout.tsx`/`page.tsx`;
   the twin's `document.title = 'Medora — Medical Clinic Template'` effect
   → `metadata.title` (static export has no runtime `document.title`
   effect); no Google Font `<link>` — the twin uses a system sans stack,
   so the layout carries no font stylesheet.
2. All navigation is same-page anchors so no `next/navigation`/`next/link`
   (plain `<a>`).
3. `'use client'` on exactly 2 components (Navbar — mobile-menu state;
   Appointment — form state + zod validation), 9 server (UtilityBar, Hero,
   FeatureBar, Welcome, Departments, Doctors, Facilities, Footer,
   BrandIcon); `page.tsx` is a server component composing UtilityBar →
   Navbar (banner) → `main` (Hero … Appointment) → Footer (contentinfo).
4. `index.css` → `src/app/globals.css` with the Tailwind v4 `@source` lines
   (app root + `packages/ui/src`); the `@custom-variant dark` block is kept
   for parity with the twin's stylesheet even though this template has no
   toggle.
5. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (Hero and Facilities use `ButtonLink`;
   Appointment uses `Button`).
6. `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title asserted via
   `metadata`), component tests ported 1:1; `src/test/setup.ts` = jest-dom
   only.
7. `zod` pinned `^4.6.5` (the twin's `latest` resolves to the same major;
   the `z.string().email(...)` API used by the twin is valid there).
8. Static export: no server-only APIs, no dynamic routes; footer copyright
   year is a literal (no runtime `new Date()` needed at render).
9. No `homepage` field / deploy config — the Next demo deploy target is an
   open decision (see `PIPELINE.md`).

Medora lives in `apps/medora` and uses shared components from `packages/ui`
(Button, ButtonLink, cn).

## Requirements

### Requirement: Utility bar

The system SHALL render a thin top utility bar above the header with contact
information and an appointment link.

#### Scenario: Utility bar content

- **GIVEN** the Medora page is rendered
- **WHEN** the page loads
- **THEN** a thin light-grey bar SHALL appear above the header
- **AND** it SHALL show a phone line ("Emergency Line (+1) 555-0199-005" —
  paraphrased) and a "Request an Appointment" link
- **AND** the appointment link SHALL scroll to the appointment section

### Requirement: Sticky white header

The system SHALL render a white sticky header with the "Medora" wordmark and
a caps navigation menu with an active-link underline.

#### Scenario: Header content

- **GIVEN** the Medora page is rendered
- **WHEN** the header is displayed
- **THEN** it SHALL show the wordmark "Medora" on the left in bold blue
- **AND** it SHALL show the uppercase links Home, About, Departments,
  Services, Doctors, and Contact on the right
- **AND** each link SHALL scroll to its section
- **AND** the header SHALL stay fixed at the top on scroll with a white
  background

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the user opens the mobile menu
- **THEN** the menu SHALL list every nav link
- **AND** the user SHALL be able to close it

### Requirement: Hero with overlay caption

The system SHALL render a full-width hero with a doctor photo, a dark
overlay caption box, and a blue CTA button.

#### Scenario: Hero content

- **GIVEN** the hero section is rendered
- **WHEN** it is displayed
- **THEN** it SHALL show a full-width background photo
- **AND** it SHALL show a dark semi-transparent caption box on the right with
  a large bold white heading ("Quality Care") and a sub-headline ("Your
  Health Is Our Priority.")
- **AND** it SHALL show a short supporting paragraph in white
- **AND** it SHALL show a solid blue "Learn More" button

#### Scenario: Hero CTA

- **GIVEN** the hero "Learn More" button is displayed
- **WHEN** the user clicks it
- **THEN** the page SHALL scroll to the departments section
- **AND** hovering the button SHALL darken it to the accent-alt `#1464cc`

### Requirement: Quick-access feature bar

The system SHALL render a row of four blue feature tiles with icons and
labels linking to their sections.

#### Scenario: Feature tiles

- **GIVEN** the feature bar is displayed
- **WHEN** the tiles are rendered
- **THEN** they SHALL appear as a four-column row of tiles on a blue
  gradient band (`#0c65ae` → `#6cb4f2`)
- **AND** each tile SHALL show a white line icon, a caps label
  (Departments, Medical Services, Find a Doctor, Request an Appointment),
  and a short subtext
- **AND** each tile SHALL anchor-scroll to its target section
- **AND** hovering a tile SHALL darken it slightly (black overlay)

### Requirement: Welcome section

The system SHALL render a white welcome/about section with text on the left
and a photo on the right.

#### Scenario: Welcome content

- **GIVEN** the welcome section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Welcome to Medora Clinic"
- **AND** it SHALL show two short paragraphs about the clinic's philosophy
  on the left
- **AND** it SHALL show a building photo on the right

### Requirement: Departments section

The system SHALL render a departments/services grid of six cards.

#### Scenario: Departments grid

- **GIVEN** the departments section is displayed
- **WHEN** the cards are rendered
- **THEN** they SHALL appear in a three-column grid
- **AND** each card SHALL show an icon, a title (e.g. Cardiology,
  Pediatrics, Orthopedics, Neurology, Dental Care, Emergency), and a
  one-line description
- **AND** the section SHALL carry the heading "Our Departments"

### Requirement: Doctors section

The system SHALL render a "find a doctor" grid of doctor cards.

#### Scenario: Doctor cards

- **GIVEN** the doctors section is displayed
- **WHEN** the cards are rendered
- **THEN** they SHALL appear in a grid of three to four cards
- **AND** each card SHALL show a photo, a doctor name, and a specialty
- **AND** the section SHALL carry the heading "Meet Our Doctors"

### Requirement: Facilities section

The system SHALL render a facilities section with text on one side and a
photo on the other.

#### Scenario: Facilities content

- **GIVEN** the facilities section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Modern Medical Facilities"
- **AND** it SHALL show a supporting paragraph and a facility photo

### Requirement: Appointment form

The system SHALL render an appointment/contact section with a validated
request form and clinic details.

#### Scenario: Appointment form validation

- **GIVEN** the appointment section is displayed
- **WHEN** the user submits the form with a valid name, email, phone, and
  message
- **THEN** the form SHALL show a success state
- **AND** submitting with an invalid email or empty required fields SHALL
  show validation errors and block submission

#### Scenario: Clinic details

- **GIVEN** the appointment section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the heading "Request an Appointment" and clinic
  details (address, phone, email, hours) next to the form

### Requirement: Footer

The system SHALL render a dark footer with a copyright line and a Component Dock credit link.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the "Medora" wordmark, quick links, and contact
  columns
- **AND** it SHALL show a copyright line with a paraphrased Component Dock credit

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Medora app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the utility bar, the header (banner
  landmark), the sections (Hero, FeatureBar, Welcome, Departments, Doctors,
  Facilities, Appointment) inside the main landmark, and the footer
  (contentinfo) in the original's order
- **AND** the document title SHALL be "Medora — Medical Clinic Template"
  (via the `metadata` export of the root layout)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the site
footer (AGENTS.md rule 5). The credit is chrome, not source content: it SHALL
NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file under
`apps/medora/` may contain "ColorLib"/"Colorlib", a colorlib.com URL, or the
source template's name — code, comments, CSS, markup, metadata and filenames
included. Provenance lives only in this spec, `TEMPLATES.md` and the PR;
where the source paints its own credit line, the recreation SHALL credit
Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/medora/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes.
- [x] `bash scripts/verify-app.sh medora` passes: typecheck → lint → vitest
      (100% coverage) → static-export build.
- [x] Utility bar — "Fees & Insurance", "Request an Appointment" →
      `#appointment`, decorative search, emergency line.
- [x] Sticky header — "Medora" wordmark, six caps links with active
      underline, mobile menu opens/closes and closes on link.
- [x] Hero — full-width photo, dark overlay caption ("Quality Care" /
      "Your Health Is Our Priority."), blue "Learn More" → `#departments`.
- [x] Feature bar — 4 tiles on the blue gradient band with icons, labels,
      subtexts, anchors.
- [x] Welcome — "Welcome to Medora Clinic", two paragraphs, building photo.
- [x] Departments — "Our Departments" + six titled cards with icons.
- [x] Doctors — "Meet Our Doctors" + four cards with seeded portraits.
- [x] Facilities — "Modern Medical Facilities", paragraph, "Schedule a
      Visit", photo.
- [x] Appointment — validated form (name/email/phone/department/message),
      success status, clinic details alongside.
- [x] Footer — dark navy with wordmark, Quick Links / Departments /
      Contact columns, copyright + Component Dock credit.
- [x] Page composition — banner / main / contentinfo landmarks, section
      order, title via `metadata`.
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the PR
