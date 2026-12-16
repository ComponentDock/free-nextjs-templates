# Template: Schola (Education Landing)

## Purpose

Schola is a single-page education/e-learning landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
free "Academix" website template design (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js (static export) + React 19 +
Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** "Academix" — education/e-learning template (source link in
  TEMPLATES.md). In the source design `about`, `login` and `signup` are
  separate pages of a multi-page site.
- **Primary reference:** the React twin `/root/free-react-templates/apps/schola`
  — this port is section-for-section from it (layout, copy, colours, fonts,
  responsive behaviour), converting `document.title` → the App Router
  `metadata` export, the Vite entry (`index.html`/`main.tsx`) → App Router
  `layout.tsx`/`page.tsx`, and keeping the static export valid (no
  server-only APIs, no dynamic routes).
- **Secondary reference:** the live preview
  https://preview.colorlib.com/theme/academix/ (HTTP 200, probed at prep
  time) and the screenshot linked in TEMPLATES.md.
- **Section order (1:1, from the React twin):** Navbar (gradient logo tile +
  "Schola" wordmark → `#home`, links Courses / Categories / Instructors /
  Pricing / About, "Sign in" → `#login`, gradient "Get Started" → `#signup`,
  dark-mode toggle starting light with unmount cleanup, hamburger → mobile
  menu) → Hero (`#home` — "New: AI & Machine Learning Track" badge, level-1
  "Forge Your Future with Expert-Led Courses", blurb, gradient glow "Browse
  Courses" → `#courses` + outline "View Pricing" → `#pricing`, right-side
  course-card visual with Bestseller / 42 hours chips and a skill-progress
  bar, stats strip 100K+ Active Learners / 500+ Expert Courses / 95%
  Completion Rate / 4.9 Average Rating) → Categories (`#categories` — "Browse
  by Category", 8 colored icon tiles: Software Engineering, Creative Design,
  Digital Marketing, Data & Analytics, Cloud & DevOps, Leadership &
  Management, Cybersecurity, Product Management → `#courses`) → Featured
  Courses (`#courses` — heading + "View All Courses" → `#courses`, 5 cards
  with Bestseller/Sale badges, level chip, category, title, instructor,
  rating, price: Complete Machine Learning & AI Bootcamp / Advanced UI/UX
  Design Masterclass / Full-Stack React & Node.js Development / AWS
  Solutions Architect Professional / Data Science with Python: Complete
  Guide) → Features (id-less band — "Everything You Need to Succeed", 6
  tiles: Expert-Led Content, Hands-On Projects, Learn at Your Pace, Career
  Support, Community Access, Certificates) → Instructors (`#instructors` —
  "Learn from Industry Leaders", 5 profile cards: Dr. Maya Chen, Marcus
  Thompson, Elena Rodriguez, James Okonkwo, Priya Sharma with role, rating,
  course count) → Testimonials (id-less band — "What Our Learners Say", 4
  quotes: David Park/Spotify, Sophie Williams/Airbnb, Ahmed Hassan/Tesla,
  Rachel Kim/Notion with 5-star rows) → Pricing (`#pricing` — "Choose Your
  Learning Path", Monthly/Yearly `role="switch"` toggle with "Save 25%"
  pill, 3 plans Explorer $0 / Professional $39 Most Popular / Enterprise
  $79 with yearly prices $348/$708, 30-day money-back note) → CTA band
  (id-less — "Ready to Start Your Learning Journey?", white "Get Started
  Free" ButtonLink → `#signup` + outline "Browse Courses" → `#courses`,
  trust bullets No credit card required / Cancel anytime / 30-day
  money-back guarantee) → Footer (gradient logo tile + "Schola" → `#home`,
  blurb, socials X / LinkedIn / YouTube / Instagram (inline-SVG BrandIcon),
  4 link columns Categories / Company / Support / Legal → `#home`, © year
  Schola, Component Dock credit line).
- **Anchor map (1:1 with the React twin):** section ids `home`,
  `categories`, `courses`, `instructors`, `pricing`; Features,
  Testimonials and the CTA band are id-less; the footer carries no id. The
  reference therefore leaves exactly three `#`-anchors without a target —
  `#about` (navbar "About"), `#login` (navbar "Sign in") and `#signup`
  (navbar "Get Started", plan CTAs, CTA band) — because they are separate
  pages in the source design. This port keeps those hrefs unchanged (no
  invented ids, no re-pointed hrefs); the page test's anchor sweep asserts
  the dangling set is exactly `about`, `login`, `signup`, so any new
  untargeted anchor still fails the gate.
- **Design tokens (from the React twin's `globals.css`, measured from the
  reference stylesheet):** primary teal scale with primary-500 `#008574`
  (logo/CTA gradients, active states), accent orange scale with accent-500
  `#e65f2a` (logo gradient, Bestseller/Sale badges, CTA glow), ink `#111827`
  (headings), Tailwind gray neutrals with `bg-gray-100/50` section bands,
  dark-mode aware (`dark:` classes, `gray-950` dark surfaces). A
  `--color-primary-*` scale carries the teal so shared ui
  `Button`/`ButtonLink` primary variants resolve to it. Fonts: **DM Sans**
  (body) 400/500/600/700 + **Space Grotesk** (display) 500/600/700 via a
  Google Fonts `<link>` tag in the root layout; `next/font` avoided because
  its bundler-only loader does not run under vitest. Class-based dark mode
  (`@custom-variant dark`) toggled on `<html>`; the page starts light
  (`useState(false)` in the Navbar) — the toggle flips `.dark` with unmount
  cleanup. Demo utilities `card-hover` (lift) and `btn-glow` (blurred
  gradient glow behind primary CTAs) are carried over.
- **Recreation decisions:** photos → seeded picsum placeholders
  (`picsum.photos/seed/schola-<n>/<w>/<h>` — course, instructor avatar,
  ml/ux/react/aws/python course art, maya/marcus/elena/james/priya
  instructor portraits, david/sophie/ahmed/rachel testimonial avatars);
  icons → lucide-react (Menu, X, Moon, Sun, Award, ArrowRight, PlayCircle,
  Star, Clock, Code2, Palette, Megaphone, BarChart3, Cloud, Users,
  ShieldCheck, Briefcase, Wrench, LifeBuoy, FileBadge, BookOpen, Quote,
  Check); social brands → inline SVG BrandIcon (lucide-react dropped brand
  glyphs); no assets copied. Layout, copy, colours and behaviour are
  otherwise identical to the React twin.

Schola lives in `apps/schola` and uses shared components from
`packages/ui` (`ButtonLink`, `cn`).

## Requirements

### Requirement: Navigation bar

The system SHALL render a top navigation bar with a logo linking to the
page hero, anchor links to the page's sections, "Sign in" and "Get Started"
links, a dark-mode toggle button, and a hamburger that opens a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Schola page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Schola" with a gradient logo tile linking to `#home`
- **AND** the main navigation SHALL contain links to Courses, Categories, Instructors, Pricing, and About
- **AND** the navbar SHALL show a "Sign in" link (`href="#login"`), a "Get Started" link (`href="#signup"`), and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered (starting light, matching the reference)
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode (Sun in dark mode, Moon in light mode)

#### Scenario: Dark-mode unmount cleanup

- **GIVEN** the navbar was toggled into dark mode
- **WHEN** the navbar unmounts
- **THEN** the `.dark` class SHALL be removed from the document root element

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the hamburger button
- **THEN** a "Mobile navigation" menu SHALL appear with the section links plus Sign in and Get Started
- **AND** choosing any link SHALL close the menu
- **AND** the toggle SHALL expose `aria-expanded`

### Requirement: Hero section

The system SHALL render a full-width hero with a badge, a level-1 headline,
a blurb, two CTAs, a course-card visual, and a stats strip.

#### Scenario: Hero content

- **GIVEN** the page is rendered (`#home`)
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a level-1 heading "Forge Your Future with Expert-Led Courses"
- **AND** it SHALL show the badge "New: AI & Machine Learning Track" and a blurb
- **AND** it SHALL show a "Browse Courses" link → `#courses` and a "View Pricing" link → `#pricing`
- **AND** it SHALL show a stats strip with "100K+", "500+", "95%", and "4.9"

### Requirement: Categories section

The system SHALL render a categories section with a heading and eight
category cards.

#### Scenario: Categories content

- **GIVEN** the page is rendered (`#categories`)
- **WHEN** the categories section is displayed
- **THEN** it SHALL contain a heading "Browse by Category"
- **AND** it SHALL show cards for Software Engineering, Creative Design, Digital Marketing, Data & Analytics, Cloud & DevOps, Leadership & Management, Cybersecurity, and Product Management
- **AND** each card SHALL link to `#courses`

### Requirement: Featured courses

The system SHALL render a featured-courses section with five course cards,
each showing badges, level, category, title, instructor, rating, and price.

#### Scenario: Course cards content

- **GIVEN** the page is rendered (`#courses`)
- **WHEN** the courses section is displayed
- **THEN** it SHALL contain a heading "Featured Courses" and a "View All Courses" link
- **AND** it SHALL show five course cards including "Complete Machine Learning & AI Bootcamp" with instructor, rating, and price

### Requirement: Features section

The system SHALL render a features section with a heading and six feature
tiles.

#### Scenario: Features content

- **GIVEN** the page is rendered (the id-less band)
- **WHEN** the features section is displayed
- **THEN** it SHALL contain a heading "Everything You Need to Succeed"
- **AND** it SHALL show six tiles including Expert-Led Content, Hands-On Projects, and Learn at Your Pace

### Requirement: Instructors section

The system SHALL render an instructors section with a heading and five
instructor profile cards.

#### Scenario: Instructors content

- **GIVEN** the page is rendered (`#instructors`)
- **WHEN** the instructors section is displayed
- **THEN** it SHALL contain a heading "Learn from Industry Leaders"
- **AND** it SHALL show five instructor cards with names, roles, ratings, and course counts

### Requirement: Testimonials section

The system SHALL render a testimonials section with a heading and four
learner quotes.

#### Scenario: Testimonials content

- **GIVEN** the page is rendered (the id-less band)
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain a heading "What Our Learners Say"
- **AND** it SHALL show four quotes attributed to named learners with roles

### Requirement: Pricing section

The system SHALL render a pricing section with a billing-period toggle and
three plans.

#### Scenario: Pricing content

- **GIVEN** the page is rendered (`#pricing`)
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Choose Your Learning Path"
- **AND** it SHALL show three plans: Explorer, Professional, and Enterprise

#### Scenario: Billing toggle

- **GIVEN** the pricing section is displayed
- **WHEN** the user switches the billing period to Yearly
- **THEN** the Professional plan SHALL show its yearly price "$348" and the Enterprise plan "$708"
- **AND** the toggle SHALL expose `role="switch"` with `aria-checked`

#### Scenario: Billing toggle back to monthly

- **GIVEN** yearly billing is active
- **WHEN** the user switches back to Monthly
- **THEN** the Professional plan SHALL show "$39" again

### Requirement: CTA band

The system SHALL render a call-to-action band with a headline, two CTA
buttons, and trust bullets.

#### Scenario: CTA content

- **GIVEN** the page is rendered (the id-less band)
- **WHEN** the CTA band is displayed
- **THEN** it SHALL contain a heading "Ready to Start Your Learning Journey?"
- **AND** it SHALL show "Get Started Free" → `#signup` and "Browse Courses" → `#courses`
- **AND** it SHALL show the trust bullets "No credit card required", "Cancel anytime", and "30-day money-back guarantee"

### Requirement: Footer

The system SHALL render a footer with link columns, social links, and a
copyright line.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show link columns (Categories, Company, Support, Legal) linking to `#home` and a copyright line "© <year> Schola. All rights reserved."
- **AND** it SHALL show social links labelled X, LinkedIn, YouTube, and Instagram
- **AND** the logo tile SHALL link to `#home`

### Requirement: Page composition

The system SHALL compose all sections in a single page with banner, main,
and contentinfo landmarks, a fixed section order, documented heading
counts, and an anchor sweep with an explicit dangling-anchor set.

#### Scenario: Landmarks and title

- **GIVEN** the Schola app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in exactly one banner landmark, all sections in exactly one main landmark, and the Footer in exactly one contentinfo landmark
- **AND** the document metadata title SHALL be "Schola — Education Landing Template"

#### Scenario: Section order

- **GIVEN** the page is rendered
- **WHEN** the sections inside main are listed in document order
- **THEN** their ids SHALL be `home`, `categories`, `courses`, `null` (id-less features band), `instructors`, `null` (id-less testimonials band), `pricing`, `null` (id-less CTA band)

#### Scenario: Heading counts

- **GIVEN** the page is rendered
- **WHEN** headings are counted by level
- **THEN** there SHALL be exactly 1 level-1 heading (the hero headline)
- **AND** exactly 7 level-2 headings (Categories, Courses, Features, Instructors, Testimonials, Pricing, CTA band)
- **AND** exactly 32 level-3 headings (1 hero course card + 8 categories + 5 courses + 6 features + 5 instructors + 3 plans + 4 footer columns)

#### Scenario: Anchor sweep

- **GIVEN** the page is rendered
- **WHEN** every `href="#…"` anchor on the page is inspected
- **THEN** each anchor's target id SHALL exist in the document
- **AND** the set of untargeted anchors SHALL be exactly `about`, `login`, `signup` — the reference keeps those hrefs (separate pages in the source design) without in-page targets, and this port SHALL NOT invent ids or re-point hrefs to hide them

### Requirement: Document metadata and fonts

The system SHALL export App Router metadata (title + description) and load
the DM Sans and Space Grotesk Google Fonts stylesheets in the root layout.

#### Scenario: Metadata export

- **GIVEN** the app's root layout
- **WHEN** it is inspected
- **THEN** `metadata.title` SHALL be "Schola — Education Landing Template"
- **AND** `metadata.description` SHALL mention Schola and Next.js

#### Scenario: Google Fonts

- **GIVEN** the root layout is rendered
- **WHEN** the document head is inspected
- **THEN** a stylesheet link to `fonts.googleapis.com/css2` SHALL request `DM+Sans:wght@400;500;600;700` and `Space+Grotesk:wght@500;600;700` with `display=swap`
- **AND** preconnect links to `fonts.googleapis.com` and `fonts.gstatic.com` SHALL be present

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer. The credit is chrome, not source content: it SHALL NOT
change the footer's own layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/schola/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit/PR text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/schola/` is inspected
- **THEN** none SHALL contain the source site's name, domain, a URL pointing at it, or the source template's name
- **AND** no filename under `apps/schola/` SHALL reference the source site or template

## Verification checklist

- [x] Navigation bar — site name "Schola", links Courses/Categories/Instructors/Pricing/About, Sign in → `#login`, Get Started → `#signup`, dark-mode toggle with unmount cleanup, mobile menu with `aria-expanded`
- [x] Hero section — level-1 "Forge Your Future with Expert-Led Courses", badge, Browse Courses → `#courses`, View Pricing → `#pricing`, stats strip 100K+/500+/95%/4.9
- [x] Categories section — heading "Browse by Category" with eight category cards → `#courses`
- [x] Featured courses — heading "Featured Courses" with five course cards (title, instructor, rating, price)
- [x] Features section — heading "Everything You Need to Succeed" with six tiles
- [x] Instructors section — heading "Learn from Industry Leaders" with five instructor cards
- [x] Testimonials section — heading "What Our Learners Say" with four attributed quotes
- [x] Pricing section — heading "Choose Your Learning Path" with Explorer/Professional/Enterprise and a `role="switch"` billing toggle ($39 ↔ $348)
- [x] CTA band — heading "Ready to Start Your Learning Journey?", Get Started Free → `#signup`, Browse Courses → `#courses`, three trust bullets
- [x] Footer — Categories/Company/Support/Legal columns → `#home`, X/LinkedIn/YouTube/Instagram socials, copyright line, logo → `#home`
- [x] Page composition — exactly one banner/main/contentinfo landmark, section ids `home, categories, courses, null, instructors, null, pricing, null`, heading counts 1/7/32, anchor sweep with dangling set exactly `about, login, signup`
- [x] Document metadata and fonts — `metadata.title` "Schola — Education Landing Template", DM Sans + Space Grotesk stylesheet with `display=swap` and preconnects
- [x] Footer credits Component Dock with a link to https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) or the source template's name in any app file or filename — provenance stays in this spec, TEMPLATES.md and the commit text
