# Template: Coursely (E-Learning Platform Template)

## Purpose

Coursely is a single-page online-learning platform landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib free
"Learnhub" website template design
(source: https://colorlib.com/wp/template/learnhub/), built under a DIFFERENT
name (Coursely — courses + learning) per the monorepo naming mandate, with the
monorepo stack: Next.js App Router (static export `output: 'export'`) +
React 19 + Tailwind CSS 4 + TypeScript (strict), 100% test coverage. The
React/Vite twin that this app ports section-for-section lives at
`/root/free-react-templates/apps/coursely`.

## Design reference (replication findings)

- **Original:** ColorLib "Learnhub" — e-learning / online courses platform
  template (category per the ColorLib preview portal: Learning).
- **Screenshot:** the TEMPLATES.md preview
  (`learnhub-template-1770211181840.jpg`) — the original dark navy/indigo
  gradient hero with a teal accent; the live demo re-skins it as a light
  indigo-on-white design with a dark-mode toggle (the React twin follows the
  live demo's structure).
- **Live preview:** `https://preview.colorlib.com/theme/learnhub/` (HTTP 200
  at the React prep; the React twin is the authoritative structure reference
  for this port).
- **Visual design:** light indigo-accented learning platform: gradient hero
  (`from-primary-50` → white) with pill badge + trust badges + stats row,
  alternating white / gray-50 section bands, pill buttons (`rounded-full`),
  `rounded-2xl` cards, class-based dark mode (`.dark` on `<html>`), display
  font Plus Jakarta Sans + body Inter, dark gray-900 footer.
- **Section order (1:1, from the React twin):**
  1. Navbar — fixed, transparent until scrolled (`data-variant` transparent →
     solid), "Coursely" brand (GraduationCap tile + wordmark), links Courses
     `#courses` / Categories `#categories` / Instructors `#instructors` /
     Pricing `#pricing` / About `#why-us`, Moon/Sun dark toggle persisting
     `coursely-dark`, "Get Started" `#pricing`, hamburger → `#mobile-menu`
     (closes on link / CTA).
  2. Hero (`#home`) — `from-primary-50` gradient, BadgeCheck pill "Trusted
     by 50,000+ learners worldwide", H1 "Learn Without **Limits**" (indigo
     accent), subcopy, 2 CTAs "Explore Courses" `#courses` (indigo pill) /
     "View Pricing" `#pricing` (outline), 3 trust badges (4.8 average
     rating / 30-day money-back guarantee / Lifetime access), 4 stats
     (50K+ Active Students / 500+ Expert Instructors / 2,500+ Quality
     Courses / 95% Success Rate), "Browse Categories" pill → `#categories`.
  3. Categories (`#categories`, bg-white) — eyebrow "Explore Our Top
     Categories", H2 "Browse by category", 8 link cards (icon tile + title +
     course count + arrow): Web Development 156, Data Science 98, UI/UX
     Design 124, Business 87, Digital Marketing 76, Mobile Development 64,
     Cloud & DevOps 112, Photography 43 — each → `#courses`.
  4. Courses (`#courses`, bg-gray-50) — eyebrow "Most Popular Courses", H2
     "Courses for every skill level", 4 cards (picsum thumbnail +
     BESTSELLER / 55% OFF badges + PlayCircle overlay, category pill, title,
     rating star + reviews, hours + lessons, instructor avatar + name, price
     / strikethrough old price): The Complete Web Development Bootcamp 2032 /
     Machine Learning A-Z: AI, Python & R / UI/UX Design: The Complete
     Guide / AWS Certified Solutions Architect 2032.
  5. Why-us (`#why-us`, bg-white) — eyebrow "Why Coursely", H2 "The Best
     Platform to Learn New Skills", 4 cards: Learn at Your Pace / Expert
     Instructors / Hands-on Projects / Certificates.
  6. Instructors (`#instructors`, bg-gray-50) — eyebrow "Our Instructors",
     H2 "Learn From the Best", 4 avatar cards (Sarah Johnson — Senior
     Engineer at Google, Michael Chen — ML Engineer at Netflix, Emily
     Rodriguez — Product Designer at Airbnb, David Kim — Cloud Architect at
     AWS).
  7. Testimonials (`#testimonials`, bg-white) — eyebrow "Testimonials", H2
     "What Our Students Say", 3 figure cards (5 stars, quote, avatar, name +
     role): Alex Thompson — Software Engineer at Stripe, Sofia Martinez —
     Data Scientist at Meta, James Wright — Product Designer at Figma.
  8. Pricing (`#pricing`, bg-gray-50) — eyebrow "Pricing", H2 "Choose Your
     Learning Path", Monthly⇄Yearly `role="switch"` + "Save 20%", 3 tiers:
     Free $0 (4 features) / Pro $29·mo $232·yr "Most Popular" ring (5
     features, "Save $58/year") / Team $49·mo $392·yr (5 features, "Save
     $118/year"); CTA "Get Started Free" (Free) / "Start Learning" →
     `#courses`.
  9. CTA band (id-less, `from-primary-600 to-primary-800` gradient) — H2
     "Ready to Start Learning?", subcopy, white "Browse Courses" pill →
     `#courses` (ArrowRight), note "No credit card required. 7-day free Pro
     trial. Cancel anytime."
  10. Footer (bg-gray-900) — GraduationCap brand → `#home` + blurb, 3 link
      columns Categories / Company / Support (all → `#home`), © line +
      cookie notice, Component Dock credit.
- **Design tokens (from the React twin's `index.css`):** indigo primary
  scale `#eef2ff` … `#312e81` (500 `#6366f1`, 600 `#4f46e5`) so the shared
  `packages/ui` Button/ButtonLink render brand indigo; Tailwind's built-in
  gray / emerald / amber / red scales drive the rest; `--font-sans` Inter,
  `--font-display` Plus Jakarta Sans (via one Google Fonts `<link>`).
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/coursely-<n>/<w>/<h>`); icons → lucide-react;
  fonts → Google Fonts `<link>` in the root layout; repo-standard Navbar
  (dark toggle with `typeof window`-guarded `localStorage` read + Storage
  polyfill in test setup) + Footer chrome.

Coursely lives in `apps/coursely` and uses shared components from
`packages/ui` (Button, ButtonLink, cn). Course/instructor names are
fictional renames kept 1:1 from the React twin.

## Requirements

### Requirement: Navigation bar

The system SHALL render a fixed top navigation bar with the site name,
anchor links to the page's sections, a "Get Started" CTA button, a
dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Coursely page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Coursely" and links to
  Courses, Categories, Instructors, Pricing, and About
- **AND** the navbar SHALL show a "Get Started" link to `#pricing` and a
  dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL persist the choice under `coursely-dark`
  (`'1'` / `'0'`) and restore it on mount
- **AND** the persisted read SHALL be `typeof window` guarded (static-export
  prerender runs in Node)

#### Scenario: Scroll-aware background

- **GIVEN** the page is rendered at scroll position 0
- **WHEN** the header is inspected
- **THEN** its `data-variant` SHALL be `transparent`
- **AND** after a scroll event past 10 px it SHALL become `solid`
- **AND** unmounting SHALL remove the scroll listener

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the hamburger button is pressed
- **THEN** `#mobile-menu` SHALL become visible and the toggle SHALL report
  `aria-expanded="true"`
- **AND** selecting a menu link or the Get Started CTA SHALL close the menu

### Requirement: Hero section

The system SHALL render a gradient hero with a trust badge, a headline, a
subcopy, two call-to-action buttons, trust badges, a stats row, and a
browse-categories link.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Learn Without Limits" with
  "Limits" in the indigo accent
- **AND** it SHALL show "Explore Courses" (`#courses`) and "View Pricing"
  (`#pricing`) buttons and the badge "Trusted by 50,000+ learners worldwide"

#### Scenario: Hero trust badges and stats

- **GIVEN** the hero is displayed
- **WHEN** the trust row and stats row are visible
- **THEN** it SHALL show "4.8 average rating", "30-day money-back
  guarantee", and "Lifetime access"
- **AND** it SHALL show stats for Active Students (50K+), Expert
  Instructors (500+), Quality Courses (2,500+), and Success Rate (95%)
- **AND** the "Browse Categories" link SHALL target `#categories`

### Requirement: Categories section

The system SHALL render a categories section with eight category cards,
each with an icon, title, and course count.

#### Scenario: Categories content

- **GIVEN** the page is rendered
- **WHEN** the categories section is displayed
- **THEN** it SHALL contain the eyebrow "Explore Our Top Categories" and
  the heading "Browse by category"
- **AND** it SHALL show cards for Web Development (156 courses), Data
  Science, UI/UX Design (124 courses), Business, Digital Marketing, Mobile
  Development, Cloud & DevOps (112 courses), and Photography
- **AND** each card SHALL link to `#courses`

### Requirement: Courses section

The system SHALL render a popular courses section with four course cards.

#### Scenario: Courses content

- **GIVEN** the page is rendered
- **WHEN** the courses section is displayed
- **THEN** it SHALL contain the eyebrow "Most Popular Courses" and the
  heading "Courses for every skill level"
- **AND** it SHALL show course cards including "The Complete Web
  Development Bootcamp 2032" with a BESTSELLER badge and "55% OFF" badges
  on the discounted cards
- **AND** each card SHALL show a rating, hours, lessons, instructor, price
  and strikethrough old price over seeded picsum images

### Requirement: Why-us section

The system SHALL render a value-proposition section with four cards.

#### Scenario: Why-us content

- **GIVEN** the page is rendered
- **WHEN** the why-us section is displayed
- **THEN** it SHALL contain the eyebrow "Why Coursely" and the heading
  "The Best Platform to Learn New Skills"
- **AND** it SHALL show cards for Learn at Your Pace, Expert Instructors,
  Hands-on Projects, and Certificates

### Requirement: Instructors section

The system SHALL render an instructors section with four instructor cards.

#### Scenario: Instructors content

- **GIVEN** the page is rendered
- **WHEN** the instructors section is displayed
- **THEN** it SHALL contain the heading "Learn From the Best"
- **AND** it SHALL show cards for Sarah Johnson and Michael Chen with
  their companies, each with a seeded picsum portrait

### Requirement: Testimonials section

The system SHALL render a testimonials section with three quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the heading "What Our Students Say"
- **AND** it SHALL show three testimonial figures with 5-star rows, author
  names, roles, and seeded picsum avatars

### Requirement: Pricing section

The system SHALL render a pricing section with three tiers and a billing
toggle.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain the heading "Choose Your Learning Path"
- **AND** it SHALL show Free ($0), Pro ($29/mo, "Most Popular"), and Team
  ($49/mo) tiers with their feature lists and save notes

#### Scenario: Billing toggle

- **GIVEN** the pricing section is displayed
- **WHEN** the user switches the billing toggle to yearly
- **THEN** the switch SHALL report `aria-checked="true"`
- **AND** the Pro and Team prices SHALL update to $232/year and $392/year
- **AND** switching back SHALL restore the monthly prices

### Requirement: Call to action

The system SHALL render a closing gradient CTA with a headline and a
browse button.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL contain the heading "Ready to Start Learning?"
- **AND** it SHALL show a "Browse Courses" link to `#courses` and the note
  "No credit card required. 7-day free Pro trial. Cancel anytime."

### Requirement: Footer

The system SHALL render a footer with link columns, a copyright line, a
cookie notice, and the Component Dock credit.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show Categories, Company, and Support link columns
  (each link targeting `#home`), a copyright line, and the cookie notice

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner/main/
contentinfo landmarks and a document title delivered by the static-export
`metadata` export.

#### Scenario: Full page render

- **GIVEN** the Coursely app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark, all
  sections in the main landmark, and the Footer in the contentinfo landmark
- **AND** the section ids in reference order SHALL be `home`, `categories`,
  `courses`, `why-us`, `instructors`, `testimonials`, `pricing`, `null`
- **AND** the exported document title SHALL be "Coursely — Learning
  Template"

#### Scenario: Static export validity

- **GIVEN** `next build` runs with `output: 'export'`
- **WHEN** the build finishes
- **THEN** it SHALL emit `apps/coursely/out/index.html` containing the title
- **AND** the page SHALL use no server-only APIs and no dynamic routes

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes this
template — with a visible link to `https://www.componentdock.com/` in the
site footer (AGENTS.md rule 5). The credit is chrome, not source content: it
SHALL NOT change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/coursely/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included, any casing. Provenance lives only in this spec,
`TEMPLATES.md` and the commit/PR text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/coursely/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it (case-insensitive)
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx openspec validate --specs` passes for this spec
- [x] `bash scripts/verify-app.sh coursely` passes: typecheck + lint +
      vitest with 100% coverage + static-export build
- [x] Section order matches the React twin 1:1 (navbar, hero, categories,
      courses, why-us, instructors, testimonials, pricing, cta band, footer)
- [x] Design tokens in `@theme`: indigo primary `#6366f1` (+ scale #eef2ff,
      #e0e7ff, #c7d2fe, #a5b4fc, #818cf8, #4f46e5, #4338ca, #3730a3,
      #312e81), gray neutrals, `--font-display` Plus Jakarta Sans
- [x] Fonts: Plus Jakarta Sans + Inter via one Google Fonts `<link>` in the
      root layout
- [x] Pricing billing toggle + dark toggle without extra dependencies
- [x] Placeholder images seeded (`picsum.photos/seed/coursely-…`); no
      copied assets
- [x] Navbar `localStorage` read is `typeof window` guarded (static-export
      prerender safety)
- [x] `TEMPLATES.md` updated by the implementer (all three `Learnhub`
      lines `[~]` → `[x]`) — NOT by the prep stream
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
