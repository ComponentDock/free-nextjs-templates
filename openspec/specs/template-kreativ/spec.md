# Template: Kreativ (Creative Agency)

## Purpose

Kreativ is a single-page creative-agency landing page template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the
ColorLib "Creativex 3" template (see TEMPLATES.md), built under a
different name with the monorepo stack: Next.js App Router (static
export) + React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Primary reference:** the finished React twin
  `/root/free-react-templates/apps/kreativ` — ported section-for-section
  (layout, copy, colours, fonts, responsive behaviour), converting the
  Vite/React-Router entry to the App Router (`layout.tsx` + `page.tsx`,
  `metadata` export instead of the twin's `document.title` effect).
- **Original:** ColorLib "Creativex 3" — modern creative-agency landing
  page: fixed header, award-winning hero with stats, awards strip,
  services cards, selected-work showcase, client testimonials, and a
  contact section with a project-quote form (source:
  https://colorlib.com/wp/template/creativex-3/). TEMPLATES.md has
  **THREE copies** of this item (Astro, Creative and Tailwind Css
  categories) — all three are marked `[x]` when done.
- **Secondary references:** live preview
  https://preview.colorlib.com/theme/creativex/ and the screenshot
  `creativex-template-1770211073725.jpg` in TEMPLATES.md. The twin was
  built from the mirror's tokens; this port follows the twin.
- **Screenshot:** 2400×1892 — white header with logo tile + wordmark,
  centered nav (Work, Services, About, Contact) + pink "Start a Project"
  pill CTA; hero with pill badge "Award-Winning Creative Agency", bold
  headline "We Create **Bold Digital Experiences**" with a
  pink/magenta gradient on "Bold Digital", light grey background with
  soft pink glow (left) and peach/orange glow (right), stats row
  (150+ / 50+ / 12 / 8) with "SCROLL" indicator; awards strip
  (Awwwards 2024, CSS Design Awards, FWA 2023, Webby 2023). Inter
  sans-serif; fuchsia `#d946ef` primary + orange `#f97316` accent.
- **Section order (1:1, from the twin):** fixed header (logo + centered
  nav + CTA pill + hamburger) → hero (badge, gradient headline, subtext,
  2 CTAs, stats row, scroll indicator) → awards strip (border-y) →
  services "What We Do" (4 cards with gradient icon tile + feature list
  - Learn More) → selected work (heading + "View All Projects" link, 3
    project cards) → testimonials "What Clients Say" (3 quote cards) →
    contact "Let's Work Together" (left: 4 contact blocks; right: project
    form with selects) → footer (brand blurb + Navigation/Services/
    Contact columns, bottom bar with copyright + Privacy Policy + Terms
    of Service, Component Dock credit).

### Hero (from the twin)

- `relative overflow-hidden` section with two absolutely-positioned
  blurred glow blobs: `bg-primary-500 blur-[128px]` (top-left) and
  `bg-accent-500 blur-[128px]` (bottom-right).
- Badge: pulsing dot + "Award-Winning Creative Agency".
- `h1` — "We Create Bold Digital Experiences"; "Bold Digital" is a
  `text-gradient` fuchsia→orange gradient fill.
- Subtext: "We craft bold digital experiences that captivate audiences
  and drive results."
- CTAs: primary pill "View Our Work" (ArrowRight) → `#work`; outline
  pill "Start a Project" → `#contact`.
- Stats row: 4 items — `150+` Projects Delivered, `50+` Happy Clients,
  `12` Team Members, `8` Years Experience.
- Scroll indicator: "Scroll" label + mouse outline with bouncing
  ChevronDown.

### Awards strip

- `border-y border-gray-200 bg-white py-8` — 4 award items: "Awwwards
  Site of the Day — 2024", "CSS Design Awards — 2024", "FWA of the
  Month — 2023", "Webby Awards Honoree — 2023".

### Services

- Section `#services` (white bg): heading "What We Do" + intro line.
- 4 cards (`rounded-2xl border … hover:border-primary-300
hover:shadow-xl hover:shadow-primary-500/10`): Web Design (Palette),
  Mobile Apps (Smartphone), Brand Identity (Sparkles), Digital
  Marketing (Megaphone). Each card: gradient icon tile
  (`from-primary-500 to-accent-500`), title, blurb, 4-point check
  feature list, "Learn More" link → `#contact`.

### Selected work

- Section `#work` (gray-50 bg): "Selected Work" heading + "A showcase
  of our best projects…" + "View All Projects" link → `#work`.
- 3 project cards (`group relative overflow-hidden rounded-2xl
bg-gray-900`) with seeded 800×600 image, hover overlay (category +
  title + blurb) and an always-visible label (category + title):
  - Branding — "Nova Fintech Rebrand" (`kreativ-1`)
  - Mobile App — "Mindful Wellness App" (`kreativ-2`)
  - Web Design — "Urban Eats Platform" (`kreativ-3`)

### Testimonials

- Gray-50 section: "What Clients Say" heading + intro.
- 3 quote cards: quote + 100×100 avatar + name + role — David Kim /
  CEO, Nova Financial (`kreativ-avatar-1`); Lisa Thompson / Founder,
  Mindful Inc. (`kreativ-avatar-2`); Michael Torres / Marketing
  Director, Urban Eats (`kreativ-avatar-3`).

### Contact

- Section `#contact` (white bg): "Let's Work Together" heading + intro.
- Left column: 4 contact blocks — Email Us (hello@kreativ.studio),
  Call Us ((555) 987-6543), Visit Us (456 Creative Ave, Suite 200,
  Los Angeles, CA 90028), Follow Us (4 social icon links).
- Right column: form — Name, Email, Company (optional), Service
  Interested In (select: Web Design / Mobile Apps / Brand Identity /
  Digital Marketing / Other), Budget Range (select: $5,000 - $10,000 /
  $10,000 - $25,000 / $25,000 - $50,000 / $50,000+), Project Details
  (textarea), "Send Message" submit. Empty required fields or an
  invalid email show `role="alert"` errors and block submission; a
  valid submit replaces the form with a `role="status"` success panel
  ("Message sent successfully!" + "Thank you, {name}…").

### Footer

- `border-t border-gray-200 bg-gray-50`: brand tile + "Kreativ" →
  `#home`, blurb, 4 social icon links (external), Navigation column
  (Work, Services, About, Contact), Services column (Web Design,
  Mobile Apps, Brand Identity, Digital Marketing), Contact column
  (hello@kreativ.studio, (555) 987-6543, 456 Creative Ave…). Bottom
  bar: "© 2026 Kreativ. All rights reserved." + Privacy Policy +
  Terms of Service → `#home`, then the "More templates at Component
  Dock" credit linking https://www.componentdock.com/.

## Design tokens (measured from the twin)

| Token         | Value                                                                                                                 | Where                                            |
| ------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| Brand fuchsia | `#d946ef` (`primary-500`); hover `#c026d3` (`primary-600`)                                                            | primary CTA + header CTA + icon tiles + links    |
| Primary scale | 50 `#fdf4ff`, 100 `#fae8ff`, 200 `#f5d0fe`, 300 `#f0abfc`, 400 `#e879f9`, 700 `#a21caf`, 800 `#86198f`, 900 `#701a75` | badge, hover borders, contact tiles              |
| Accent orange | `#f97316` (`accent-500` … full 50–900 scale)                                                                          | hero gradient end, icon tile gradient, glow blob |
| Section grey  | `gray-50` `#f9fafb`                                                                                                   | work + testimonials + footer backgrounds         |
| Text greys    | `gray-900` / `700` / `600` / `500`                                                                                    | headings / body / subtext / labels               |
| Font family   | `'Inter', ui-sans-serif, system-ui, sans-serif` (Google Fonts 400–800 via `<link>`)                                   | whole template                                   |
| Buttons       | pill `rounded-full`; primary fuchsia + `shadow-primary-500/25`, secondary `border-2 border-gray-300`                  | hero CTAs, header CTA, submit                    |
| Gradient text | `.text-gradient` — `linear-gradient(to right, #d946ef, #f97316)` clip                                                 | "Bold Digital" headline span                     |
| Glow blobs    | `rounded-full bg-primary-500/bg-accent-500 blur-[128px]`                                                              | hero background                                  |
| Form inputs   | `rounded-lg border-gray-300 px-4 py-3`, focus `border-primary-500` + `ring-primary-500/20`                            | contact form                                     |

## Recreation decisions

- Deliverable: single-page creative-agency landing — fixed header with
  CTA pill, full-height hero with gradient headline + glow blobs +
  stats, awards strip, 4 service cards, 3 project cards, 3 testimonial
  cards, contact section with project form (client-side validation
  only), footer with 3 link columns.
- Brand name "Kreativ" replaces the source design's brand everywhere.
- **Documented delta:** the twin's three testimonial quotes name the
  source design's brand ("Pixel Studio"); this port rewords them to
  "Kreativ" so no source-brand string lives under `apps/kreativ/`.
  Everything else is copy-identical to the twin.
- Dark-mode classes (`dark:`) are ported as in the twin — the page
  starts light and the header toggle drives the class-based variant.
- Photos → seeded picsum placeholders (`kreativ-1..3` project images
  800×600, `kreativ-avatar-1..3` avatars 100×100); no assets copied.
- Icons → lucide-react (Sparkles, Moon, Sun, Menu, X, ArrowRight,
  ChevronDown, Palette, Smartphone, Megaphone, Check, Mail, Phone,
  MapPin, Users, Send) + inline-SVG brand icons (Twitter, Instagram,
  LinkedIn, Dribbble) in `social-icons.tsx`.
- Fonts: Google Fonts `<link>` — Inter 400/500/600/700/800.
- Form: client-side validation + success state (no backend).
- Skip link "Skip to main content" (repo convention).
- The React twin's `document.title` effect is replaced by the App
  Router `metadata` export in `layout.tsx`.
- No deploy target line (open decision recorded in PIPELINE.md).

## Requirements

### Requirement: Page header

The system SHALL render a fixed page header with the brand, a centered
navigation bar, a call-to-action button, a dark-mode toggle, and a
mobile menu.

#### Scenario: Header content

- **GIVEN** the Kreativ page is rendered
- **WHEN** the page loads
- **THEN** the header SHALL be fixed to the top with a white/95 blurred
  background
- **AND** it SHALL show the wordmark "Kreativ" with a Sparkles icon tile
  linking to `#home`
- **AND** it SHALL show a nav bar with links Work (`#work`), Services
  (`#services`), About (`#about`), and Contact (`#contact`)
- **AND** it SHALL show a "Start a Project" pill button linking to
  `#contact`

#### Scenario: Dark-mode toggle

- **GIVEN** the header is rendered
- **WHEN** the toggle is pressed
- **THEN** the `.dark` class SHALL be added to the document root
- **AND** pressing it again SHALL remove the class
- **AND** unmounting the header SHALL remove the `.dark` class

#### Scenario: Mobile menu

- **GIVEN** the page is rendered on a small screen
- **WHEN** the hamburger button is pressed
- **THEN** `#mobile-menu` SHALL open (`aria-expanded` true) showing all
  four nav links and the "Start a Project" button
- **AND** pressing a nav link or the CTA SHALL close the menu
- **AND** the button SHALL close the menu when pressed again

### Requirement: Hero

The system SHALL render a full-height hero with a badge, a gradient
headline, two call-to-action buttons, a stats row, and a scroll
indicator.

#### Scenario: Hero content

- **GIVEN** the hero is displayed
- **WHEN** the page loads
- **THEN** the hero SHALL show a pill badge reading "Award-Winning
  Creative Agency" with a pulsing dot
- **AND** it SHALL show the headline "We Create Bold Digital
  Experiences" with "Bold Digital" in a fuchsia-to-orange gradient span
- **AND** it SHALL show the subtext "We craft bold digital experiences
  that captivate audiences and drive results."
- **AND** it SHALL show a primary "View Our Work" link → `#work` and an
  outline "Start a Project" link → `#contact`
- **AND** the background SHALL have soft fuchsia and orange glow blobs

#### Scenario: Stats row

- **GIVEN** the hero is displayed
- **WHEN** the stats row renders
- **THEN** it SHALL show four stats: 150+ Projects Delivered, 50+
  Happy Clients, 12 Team Members, 8 Years Experience
- **AND** it SHALL show a "Scroll" label with a mouse outline indicator

### Requirement: Awards strip

The system SHALL render a bordered strip listing four industry awards.

#### Scenario: Award items

- **GIVEN** the awards strip is displayed
- **WHEN** the page scrolls to it
- **THEN** it SHALL show "Awwwards Site of the Day" (2024), "CSS Design
  Awards" (2024), "FWA of the Month" (2023), and "Webby Awards
  Honoree" (2023)

### Requirement: Services

The system SHALL render a section with a heading and four service
cards, each with an icon tile, feature list, and a Learn More link.

#### Scenario: Service cards

- **GIVEN** the services section (`#services`) is displayed
- **WHEN** the cards render
- **THEN** the section SHALL carry the heading "What We Do" and its
  intro paragraph
- **AND** there SHALL be four cards: Web Design, Mobile Apps, Brand
  Identity, Digital Marketing
- **AND** each card SHALL show a gradient icon tile, a title, a blurb,
  a four-item feature list, and a "Learn More" link → `#contact`

### Requirement: Selected work

The system SHALL render a showcase of three project cards with a
heading and a View All link.

#### Scenario: Project cards

- **GIVEN** the selected-work section (`#work`) is displayed
- **WHEN** the cards render
- **THEN** the section SHALL carry the heading "Selected Work", the
  intro line, and a "View All Projects" link → `#work`
- **AND** there SHALL be three cards: Nova Fintech Rebrand (Branding),
  Mindful Wellness App (Mobile App), Urban Eats Platform (Web Design)
- **AND** each card SHALL show a seeded image, a category tag, a
  title, and (on hover) the short description

### Requirement: Testimonials

The system SHALL render a grey section with three client testimonial
cards.

#### Scenario: Testimonial cards

- **GIVEN** the testimonials section is displayed
- **WHEN** the cards render
- **THEN** the section SHALL carry the heading "What Clients Say" and
  its intro paragraph
- **AND** there SHALL be three cards, each with a quote, a round
  avatar, a name, and a role (David Kim / CEO Nova Financial; Lisa
  Thompson / Founder Mindful Inc.; Michael Torres / Marketing Director
  Urban Eats)
- **AND** the quotes SHALL name "Kreativ", never the source design's
  brand

### Requirement: Contact section

The system SHALL render a contact section with contact info blocks and
a project-quote form with validation.

#### Scenario: Contact info

- **GIVEN** the contact section (`#contact`) is displayed
- **WHEN** the left column renders
- **THEN** it SHALL carry the heading "Let's Work Together" and the
  intro line "Have a project in mind? We'd love to hear about it. …"
- **AND** it SHALL show four blocks: Email Us (hello@kreativ.studio),
  Call Us ((555) 987-6543), Visit Us (456 Creative Ave, Suite 200, Los
  Angeles, CA 90028), and Follow Us (4 social links)

#### Scenario: Project form

- **GIVEN** the contact section is displayed
- **WHEN** the form renders
- **THEN** it SHALL show fields for Name, Email, Company (optional),
  Service Interested In (select: Web Design / Mobile Apps / Brand
  Identity / Digital Marketing / Other), Budget Range (select:
  $5,000 - $10,000 / $10,000 - $25,000 / $25,000 - $50,000 /
  $50,000+), and Project Details
- **AND** it SHALL show a "Send Message" submit button
- **AND** submitting with an empty required field or an invalid email
  SHALL show `role="alert"` validation errors and block submission
- **AND** submitting a valid form SHALL replace the form with a
  `role="status"` success state naming the visitor

### Requirement: Footer

The system SHALL render a footer with a brand blurb, three link
columns, socials, and a bottom bar.

#### Scenario: Footer content

- **GIVEN** the footer is displayed
- **WHEN** the page scrolls to it
- **THEN** it SHALL show the brand tile + "Kreativ" → `#home`, the
  blurb, 4 external social links, a Navigation column (Work, Services,
  About, Contact), a Services column (Web Design, Mobile Apps, Brand
  Identity, Digital Marketing), and a Contact column (email, phone,
  address)
- **AND** the bottom bar SHALL show "© 2026 Kreativ. All rights
  reserved." plus Privacy Policy and Terms of Service links → `#home`
- **AND** it SHALL credit Component Dock with a link to
  `https://www.componentdock.com/`

### Requirement: Document metadata

The system SHALL export page metadata with the title and description and
shall load the Inter typeface from Google Fonts.

#### Scenario: Title and description

- **GIVEN** the app is built
- **WHEN** the layout metadata is read
- **THEN** the title SHALL be "Kreativ — Creative Agency Template"
- **AND** the description SHALL mention Kreativ and Next.js

#### Scenario: Typeface

- **GIVEN** the root layout renders
- **WHEN** the head is inspected
- **THEN** a stylesheet link to `fonts.googleapis.com/css2?family=Inter…`
  with `display=swap` SHALL be present alongside the two preconnects

### Requirement: Page composition

The system SHALL compose all sections in a single page with a skip
link, a main landmark, the reference section order, and resolvable
anchors.

#### Scenario: Full page render

- **GIVEN** the Kreativ page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL start with a "Skip to main content" link →
  `#main`
- **AND** the header SHALL be the only banner, the sections SHALL sit
  inside the single main landmark (`id="main"`), and the footer SHALL
  be the only contentinfo

#### Scenario: Section order

- **GIVEN** the main landmark is inspected
- **WHEN** its sections are listed in document order
- **THEN** their ids SHALL be exactly `null, null, services, work,
null, contact` (hero, awards, services, work, testimonials, contact —
  hero, awards and testimonials carry no id in the reference)

#### Scenario: Heading structure

- **GIVEN** the page is rendered
- **WHEN** headings are counted by level
- **THEN** there SHALL be exactly 1 level-1 (the hero headline), 4
  level-2 (What We Do, Selected Work, What Clients Say, Let's Work
  Together), 14 level-3 (4 service cards + 3 project titles ×2 labels
  - 4 contact blocks), and 3 level-4 (footer column headings)

#### Scenario: Anchor sweep

- **GIVEN** every in-page `#` anchor on the page is collected
- **WHEN** each target id is looked up in the document
- **THEN** the dangling set SHALL be exactly `about` and `home` (the
  reference has no `#about` or `#home` section — About is a
  source-design sub-page and the hero carries no `#home` id; this port
  does NOT invent ids or re-point hrefs)
- **AND** any new untargeted anchor SHALL fail the page test

### Requirement: Component Dock attribution

The footer SHALL link `https://www.componentdock.com/` branded
"Component Dock" as the template credit.

#### Scenario: Credit link

- **GIVEN** the footer is displayed
- **WHEN** the credit line is inspected
- **THEN** it SHALL read "More templates at Component Dock" and link to
  `https://www.componentdock.com/`

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/kreativ/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, the source template's name, or the source design's brand name —
code, comments, CSS, markup, metadata and filenames included.
Provenance lives only in this spec, `TEMPLATES.md` and the commit/PR
text; where the source paints its own credit line, the recreation SHALL
credit Component Dock (`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/kreativ/` (excluding node_modules,
  .next, out) is inspected
- **THEN** none SHALL contain the source site's name, domain, URL or
  the source design's brand name
- **AND** no filename SHALL contain them either
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Verification checklist

- [ ] `bash scripts/verify-app.sh kreativ` passes (typecheck + lint +
      100% coverage tests + static-export build)
- [ ] `npx openspec validate --specs` passes
- [ ] Header: fixed white/95 blur bar, wordmark "Kreativ" + Sparkles
      tile → `#home`, nav Work/Services/About/Contact, "Start a Project"
      pill → `#contact`, dark toggle both directions + unmount cleanup,
      mobile hamburger opens/closes `#mobile-menu`
- [ ] Hero: badge with pulsing dot, gradient headline (fuchsia→orange on
      "Bold Digital"), subtext, "View Our Work" primary + "Start a
      Project" outline CTAs, glow blobs, stats row (150+/50+/12/8),
      Scroll indicator
- [ ] Awards strip: 4 awards with years on `border-y`
- [ ] Services `#services`: "What We Do" + 4 cards (gradient icon tile,
      title, blurb, 4 features, Learn More → `#contact`)
- [ ] Selected Work `#work`: 3 project cards (`kreativ-1..3` images,
      category, title, hover blurb) + "View All Projects"
- [ ] Testimonials: "What Clients Say" + 3 cards (`kreativ-avatar-1..3`,
      quote naming Kreativ, name, role)
- [ ] Contact `#contact`: "Let's Work Together", 4 info blocks, form
      (Name, Email, Company, Service select, Budget select, Details,
      Send Message) with 5 `role="alert"` errors + `role="status"`
      success state
- [ ] Footer: blurb, 4 socials, Navigation/Services/Contact columns,
      bottom bar with copyright + Privacy/Terms → `#home`, Component
      Dock credit
- [ ] Document metadata: title "Kreativ — Creative Agency Template",
      description mentions Kreativ + Next.js, Inter `<link>` with
      display=swap + 2 preconnects
- [ ] Page composition: skip link → `#main`, 1 banner / 1 main /
      1 contentinfo, section ids `null, null, services, work, null,
    contact`, heading counts 1/4/14/3, dangling anchors exactly
      `about, home`
- [ ] Fidelity: fuchsia `#d946ef` + orange `#f97316` tokens, Inter,
      grey `#F9FAFB` sections, pill buttons, picsum placeholders seeded
      `kreativ-*`, no copied assets
- [ ] TEMPLATES.md: mark ALL THREE `Creativex 3` copies `[x]`
- [ ] `package-lock.json` registers `apps/kreativ`
- [ ] No references to ColorLib, the source template name, or the
      source design's brand in any app file or filename — provenance
      stays in this spec, TEMPLATES.md and the commit text
