# Template: Verdict (Law Firm / Attorney Landing Template)

## Purpose

Verdict is a single-page law firm landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib free
"Legaledge 2" website template design
(source: https://colorlib.com/wp/template/legaledge-2/), built under a
DIFFERENT name (Verdict — the firm's verdict) per the monorepo naming mandate,
with the monorepo stack: Next.js App Router (static export `output: 'export'`)

- React 19 + Tailwind CSS 4 + TypeScript (strict), 100% test coverage. The
  React/Vite twin that this app ports section-for-section lives at
  `/root/free-react-templates/apps/verdict`.

## Design reference (replication findings)

- **Original:** ColorLib "Legaledge 2" — law firm / attorneys website
  template (source: https://colorlib.com/wp/template/legaledge-2/).
- **Screenshot:** the TEMPLATES.md preview
  (`legaledge-template-1770211287987.jpg`) — deep navy hero with gold
  accents, serif display headlines, glassmorphism lead-capture form.
- **Live preview:** `https://preview.colorlib.com/theme/legaledge-2/` — the
  React twin is the authoritative structure reference for this port (its spec
  records the live-DOM probe of the source design).
- **Visual design:** premium law-firm aesthetic — deep navy surfaces
  (`#102a43`) with classic gold (`#c9a227`) accents; Playfair Display serif
  headlines (gold italic accent word) over Inter body text; pill buttons;
  alternating white / gray-50 bands with navy testimonial band and dark
  footer; class-based dark mode (`.dark` on `<html>`).
- **Section order (1:1, from the React twin):**
  1. Top contact bar (dark strip) — phone `(555) 234-5678`,
     `hello@verdictlaw.com`, `Mon - Fri: 8:00 AM - 6:00 PM`.
  2. Navbar (sticky) — Shield tile + "Verdict" wordmark → `#home`, links Home
     `#home` / About `#about` / Practice Areas `#services` / Attorneys
     `#attorneys` / Contact `#contact`, Moon/Sun dark toggle persisting
     `verdict-dark` (`typeof window`-guarded restore + unmount cleanup),
     gold "Free Consultation" pill → `#home`, hamburger → `#mobile-menu`
     closing on link / CTA.
  3. Hero (`#home`, `bg-primary-900`) — picsum `verdict-hero/1920/1080`
     under a navy gradient, badge "Serving clients since 1985", H1 "Trusted
     Legal **Excellence**" (gold italic serif accent), subcopy, 2 CTAs
     "Schedule Consultation" → `#home` (gold pill + ArrowRight) / "Our
     Practice Areas" → `#services` (white outline), 2 trust indicators
     (AV Rated — Martindale-Hubbell, 24/7 Available — For emergencies), and
     the right-column **Free Case Evaluation** glass form.
  4. Practice Areas (`#services`, bg-gray-50) — eyebrow "What We Do", H2
     "Practice Areas", 6 cards (Corporate Law, Litigation, Real Estate,
     Family Law, Estate Planning, Criminal Defense) each with icon tile +
     blurb + "Learn More" → `#services`, closing line with "Talk to our
     team" → `#home`.
  5. Legacy (`#about`, bg-white) — "1985 / Year Founded" stat chip, eyebrow
     "About Our Firm", H2 "A Legacy of Legal Excellence", 2 paragraphs, 4
     value cards (Proven Track Record, Client-Focused Approach, Industry
     Recognition, Transparent Communication), stats row 40+ Years of
     Excellence / 500+ Cases Won / 98% Client Satisfaction / 25+ Expert
     Attorneys.
  6. Attorneys (`#attorneys`, bg-gray-50) — eyebrow "Our Legal Team", H2
     "Meet Our Attorneys", 4 cards over picsum `verdict-1..4/600/720`:
     James Morrison — Founding Partner, Sarah Chen — Managing Partner,
     Michael Thompson — Senior Partner, Elena Rodriguez — Partner.
  7. Testimonials (id-less, `bg-primary-900`) — eyebrow "Client
     Testimonials", H2 "What Our Clients Say", 4 `figure`s (Robert Williams
     — CEO, TechVenture Inc.; Jennifer Martinez — Owner, Martinez
     Properties; Michael Chen — Private Client; Patricia Thompson — Retired
     Executive) + "Recognized By Leading Legal Publications" strip (Super
     Lawyers Top 100, Best Lawyers 2024, Martindale-Hubbell AV Preeminent,
     Chambers USA Ranked).
  8. CTA (id-less, bg-white) — H2 "Ready to Discuss Your Legal Matter?",
     subcopy, 4 assurances (Free initial consultation / No obligation /
     completely confidential / in-person or virtual), gold "Request Free
     Consultation" pill → `#home`.
  9. Footer (`#contact`, `bg-primary-950`) — Shield brand → `#home` +
     blurb, Practice Areas (6) / Quick Links (5) / Contact Us columns, legal
     disclaimer, © line + Privacy Policy / Terms of Service → `#home`,
     Component Dock credit.
- **Design tokens (from the React twin's `index.css`):** navy primary scale
  `#f0f4f8` … `#0a1929` (900 `#102a43`) so the shared `packages/ui`
  Button/ButtonLink render brand navy, gold accent scale `#fdf3d8` …
  `#8a6914` (500 `#c9a227`, 400 `#facc15`), `--font-sans` Inter,
  `--font-display` Playfair Display (via one Google Fonts `<link>`).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/verdict-<n>/<w>/<h>`); icons → lucide-react; fonts →
  Google Fonts `<link>` in the root layout; repo-standard Navbar dark toggle
  (`typeof window`-guarded `localStorage` read + Storage polyfill in test
  setup) + Footer chrome.

Verdict lives in `apps/verdict` and uses shared components from
`packages/ui` (Button, cn). Attorney names are fictional renames kept 1:1
from the React twin.

## Requirements

### Requirement: Top contact bar

The system SHALL render a dark top strip above the navbar with firm contact
details.

#### Scenario: Top bar content

- **GIVEN** the Verdict page is rendered
- **WHEN** the page loads
- **THEN** the top bar SHALL show the phone number `(555) 234-5678`, the
  email address `hello@verdictlaw.com`, and the business hours
  `Mon - Fri: 8:00 AM - 6:00 PM`
- **AND** each detail SHALL be prefixed by a lucide icon rendered with
  `aria-hidden="true"`

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the firm name, anchor
links to the page's sections, a "Free Consultation" button, a dark-mode
toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Verdict page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Verdict" linking to `#home`
  and links to About, Practice Areas, Attorneys, and Contact
- **AND** the navbar SHALL show a "Free Consultation" link to `#home` and a
  dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL persist the choice under `verdict-dark` as
  `'1'` / `'0'`
- **AND** the initial read of `window.localStorage` SHALL be guarded with
  `typeof window` (static-export prerender runs in Node)

#### Scenario: Dark mode restore and cleanup

- **GIVEN** `verdict-dark` is persisted as `'1'`
- **WHEN** the navbar first renders
- **THEN** the `.dark` class SHALL be applied to the document root
- **AND** when the navbar unmounts the `.dark` class SHALL be removed

#### Scenario: Mobile menu

- **GIVEN** the page is rendered
- **WHEN** the user presses the hamburger button
- **THEN** `aria-expanded` SHALL flip to `true` and `#mobile-menu` SHALL
  become visible
- **AND** clicking a drawer link or the drawer "Free Consultation" CTA
  SHALL close the menu again

### Requirement: Hero section

The system SHALL render a full-width navy hero with a badge, a level-1
headline, two call-to-action buttons, trust indicators, and a
case-evaluation form.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain the badge "Serving clients since 1985"
- **AND** it SHALL contain the level-1 heading "Trusted Legal Excellence"
  with "Excellence" in a gold italic serif accent span
- **AND** it SHALL show a "Schedule Consultation" link to `#home` and an
  "Our Practice Areas" link to `#services`

#### Scenario: Hero imagery and trust indicators

- **GIVEN** the hero is displayed
- **WHEN** the page loads
- **THEN** it SHALL render a seeded picsum background image
  (`verdict-hero`) with `aria-hidden="true"`
- **AND** it SHALL show the trust indicators "AV Rated" /
  "Martindale-Hubbell" and "24/7 Available" / "For emergencies"

### Requirement: Case evaluation form

The system SHALL render a glass "Free Case Evaluation" form in the hero with
five fields, per-field validation, and a success state.

#### Scenario: Form fields

- **GIVEN** the hero is displayed
- **WHEN** the form renders
- **THEN** it SHALL have fields for Name, Email Address, Phone Number, a
  Practice Area select with exactly six options (Corporate Law, Litigation,
  Real Estate, Family Law, Estate Planning, Criminal Defense), and Message
- **AND** it SHALL show a "Request Free Consultation" submit button and the
  privacy disclaimer

#### Scenario: Validation blocks invalid submit

- **GIVEN** the form is empty
- **WHEN** the user submits
- **THEN** five `role="alert"` errors SHALL appear, one per field, with the
  twin's messages ("Please enter your full name." … "Please briefly
  describe your case.")
- **AND** the form SHALL NOT show the success state

#### Scenario: Errors clear per field

- **GIVEN** the empty form was submitted
- **WHEN** the user types a name and submits again
- **THEN** the name error SHALL be gone and the remaining errors SHALL
  stay (four alerts)

#### Scenario: Valid submit success

- **GIVEN** all five fields are filled validly
- **WHEN** the user submits
- **THEN** the form SHALL be replaced by a `role="status"` confirmation
  reading "Request received!" and addressing the entered name

### Requirement: Practice areas section

The system SHALL render a practice areas section with exactly six cards.

#### Scenario: Practice areas content

- **GIVEN** the page is rendered
- **WHEN** the practice areas section is displayed
- **THEN** it SHALL contain the eyebrow "What We Do" and the heading
  "Practice Areas"
- **AND** it SHALL show cards for Corporate Law, Litigation, Real Estate,
  Family Law, Estate Planning, and Criminal Defense
- **AND** each card SHALL include a "Learn More" link (six in total)

### Requirement: Legacy section

The system SHALL render a value-proposition section with a founding chip,
four value cards, and a stats row.

#### Scenario: Legacy content

- **GIVEN** the page is rendered
- **WHEN** the legacy section is displayed
- **THEN** it SHALL contain the "1985 / Year Founded" chip, the eyebrow
  "About Our Firm" and the heading "A Legacy of Legal Excellence"
- **AND** it SHALL show cards for Proven Track Record, Client-Focused
  Approach, Industry Recognition, and Transparent Communication
- **AND** it SHALL show the stats 40+ / 500+ / 98% / 25+ with their labels

### Requirement: Attorneys section

The system SHALL render an attorneys section with four attorney cards.

#### Scenario: Attorneys content

- **GIVEN** the page is rendered
- **WHEN** the attorneys section is displayed
- **THEN** it SHALL contain the eyebrow "Our Legal Team" and the heading
  "Meet Our Attorneys"
- **AND** it SHALL show cards for James Morrison (Founding Partner), Sarah
  Chen (Managing Partner), Michael Thompson (Senior Partner), and Elena
  Rodriguez (Partner)
- **AND** each card SHALL render a seeded picsum portrait with the
  attorney's name as alt text (four images in total)

### Requirement: Testimonials section

The system SHALL render a navy testimonials section with four quotes and a
recognition strip.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the eyebrow "Client Testimonials" and the
  heading "What Our Clients Say"
- **AND** it SHALL show four `figure`s with quotes attributed to Robert
  Williams, Jennifer Martinez, Michael Chen, and Patricia Thompson
- **AND** it SHALL show the "Recognized By Leading Legal Publications"
  strip with Super Lawyers, Best Lawyers, Martindale-Hubbell, and Chambers
  USA entries

### Requirement: Call to action

The system SHALL render a closing CTA with a headline, reassurance bullets,
and a consultation button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain the heading "Ready to Discuss Your Legal
  Matter?"
- **AND** it SHALL show a "Request Free Consultation" link to `#home`
- **AND** it SHALL list the four assurances (Free initial consultation / No
  obligation / completely confidential / in-person or virtual)

### Requirement: Footer

The system SHALL render a footer with a brand block, link columns, a legal
disclaimer, and a copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the Practice Areas, Quick Links, and Contact Us
  columns, the general-information disclaimer, and the copyright line
- **AND** it SHALL show the phone number, email address, and hours
- **AND** it SHALL offer Privacy Policy and Terms of Service links

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main
and contentinfo landmarks, section ids in the reference order, and the
document title via the `metadata` export.

#### Scenario: Full page render

- **GIVEN** the Verdict app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar (top bar + nav) in the banner
  landmark, all six sections in the main landmark, and the Footer in the
  contentinfo landmark
- **AND** the `main` section ids SHALL be `home, services, about,
attorneys, null, null` in that order

#### Scenario: Document metadata

- **GIVEN** the app is built
- **WHEN** the static export is produced
- **THEN** the page title SHALL be "Verdict — Law Firm Template" (via the
  `metadata` export — static export has no runtime `document.title`)
- **AND** the export SHALL produce `out/index.html` with no server-only
  APIs and no dynamic routes

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer. The credit is chrome, not source content: it SHALL NOT change
the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/verdict/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit text; where the source paints its own credit line, the recreation
SHALL credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/verdict/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `scripts/verify-app.sh verdict` green (typecheck + lint + 100%
      coverage tests + static-export build)
- [x] Section order matches the React twin 1:1 (top bar → navbar → hero +
      evaluation form → practice areas → legacy → attorneys → testimonials +
      recognition → CTA → footer)
- [x] Brand tokens in `@theme`: navy `#102a43` scale + gold `#c9a227`
      scale; Playfair Display + Inter linked in the root layout
- [x] Glassmorphism case-evaluation form with per-field validation; submit
      blocked until valid; success state replaces the form
- [x] Placeholders `picsum.photos/seed/verdict-<n>/<w>/<h>`; lucide-react
      icons
- [x] Dark-mode toggle (`verdict-dark`, `typeof window`-guarded) + `dark:`
      variants on gray bands
- [x] Document title via `metadata` export; static export produces
      `out/index.html`
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
