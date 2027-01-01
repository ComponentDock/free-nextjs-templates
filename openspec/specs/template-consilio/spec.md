# Template: Consilio (Consultingbiz / Business Consulting)

## Purpose

Consilio is a single-page business-consulting template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of the
ColorLib free "Consultingbiz" business consulting website design (see
TEMPLATES.md — the slug repeats three times: **Bootstrap line 369**, **Business
line 1015**, **Consulting line 1457** — one recreation covers all three
checklist rows), built under a different name with the monorepo stack:
Next.js (App Router, static export) + React 19 + Tailwind CSS 4 + TypeScript.
The design was first ported faithfully in the React pipeline
(`/root/free-react-templates/apps/consilio`); that app is the PRIMARY
reference for this port, section for section.

The original is a corporate consulting landing page: a **top info bar**
(business hours + social icons) over a **white sticky navbar** (wordmark,
six nav items with dropdowns, dark "Get Free Consultation" CTA, dark-mode
toggle, mobile hamburger), a **full-screen 2-slide hero slider** (picsum
backgrounds + dark overlay, red eyebrow "Committed to success", white
headline "We help to grow your business", red uppercase "OUR SERVICES"
button), then: three icon **service cards**, a **split support section**
(red diagonal-striped panel with a photo beside a dark navy copy panel), a
**video intro** (thumbnail + round play button + 4-item checklist), a
**4-card featured case strip**, **3 detailed case-study cards** with metric
chips, a **navy gradient CTA banner**, a **dark testimonial carousel**, a
**4-box counter row** (one red-highlighted box), a **3-card team grid**, a
**3-tier pricing block with a Monthly/Yearly toggle** ("Save 20%"), a
**5-item FAQ accordion**, a **navy want-to-work band**, **3 blog cards**, a
**grayscale brand strip**, and a **near-black multi-column footer** with a
zod-validated newsletter form + the Component Dock credit. Signature look:
Roboto headings (weight 500, `#092c3f`) + Poppins body/buttons, dominant
navy `#14435c`, accent red `#ff2143`, pink-red `#eb566c` eyebrows with a
54px leading line, near-black `#11141b` footer.

## Design reference (replication findings)

- **Original:** ColorLib "Consultingbiz" — professional corporate consulting
  landing page (source: https://colorlib.com/wp/template/consultingbiz/).
  New name: **consilio** (Latin for "counsel / advice" — fits a consulting
  brand; no collision with `ls apps/`, `openspec/specs/`, or
  `docs/templates/`). Brand renders as the text wordmark "Consilio." (the
  original uses a logo image).
- **Live preview REACHABLE (re-probed for this port):** `curl -4
https://preview.colorlib.com/theme/consultingbiz/` → HTTP 200, **65,221 B**
  HTML; title "ConsultingBiz | Business Strategy and Management Consulting"
  (the React prep measured ~56KB — same page, minor markup drift). Stylesheet
  (from the React prep): `assets/css/style.css` (381KB, Bootstrap-based) —
  the token source for the table below. Screenshot
  `consultingbiz-free-template.jpeg` (TEMPLATES.md row) and the live preview
  visually inspected in the React prep.
- **Visual design (from screenshot + live preview):** corporate navy +
  red-CTA consulting aesthetic. Hero is a full-width background-image slider
  (businessman at laptop photo, dark overlay) with left-aligned white text:
  small red eyebrow "COMMITTED TO SUCCESS", big bold headline "We help to
  grow your business", lorem subtext, and a solid red uppercase "OUR
  SERVICES" button. Deep navy `#14435c` is the dominant brand color; accent
  red `#ff2143` for primary buttons and highlights; section eyebrows are
  pink-red `#eb566c` uppercase with a short 54px line before them. Split
  "Our Best Services" section: LEFT a red block with subtle diagonal stripes
  holding a meeting photo, RIGHT a dark navy panel with heading + copy +
  red "MORE ABOUT US" button. Counters row: 3 white boxes + one
  red-highlighted middle box ("480 Active Clients"). Footer is near-black
  `#11141b` with a newsletter form, phone/email, two link lists, and social
  icons. Typography: Roboto for headings (weight 500, color `#092c3f`),
  Poppins for body/buttons.
- **Section order (1:1), preserved by the React twin and by this port:**
  1. Header — top info bar (hours "MON - SAT: 6.00 AM - 10.00 PM" /
     "SUN: CLOSED" left, Facebook / Twitter / LinkedIn / Google Plus icon
     links right, hidden below lg) + main bar (Consilio wordmark, nav Home
     (active) / About ▾ (About Us, Testimonials) / Services ▾ (All
     Services, Service Details) / Portfolio / Blog ▾ (Blog Details) /
     Contact ▾ (Careers), dark-mode toggle, dark "Get Free Consultation"
     button, mobile hamburger).
  2. Hero slider — 2 slides: eyebrow "Committed to success" (red accent
     line), h1 "We help to grow your business", subtext, red uppercase
     "Our Services" button; interval + dots with `aria-current`.
  3. Top services — eyebrow "Our Top Services" + h2 "Our Best Services" +
     3 icon cards: Strategy Planning / Insurance Service / Audit &
     Evaluation (lucide Target / Shield / Scale).
  4. Company support split — red diagonal-striped panel with the meeting
     photo left; navy panel right: eyebrow "About Our Company", h2 "We
     support our clients at every stage of growth", 2 paragraphs, red
     "More About Us" button.
  5. Video intro — thumbnail + round red play button (decorative, no
     lightbox), eyebrow "Inside Our Process", h2 "See How We Transform
     Businesses", paragraph, 4-item checkmark list.
  6. Featured case studies — eyebrow "Our Portfolios of Cases" + h2
     "Featured Case Study" + 4 equal cards (image, `Badge` category tag,
     title link).
  7. Case studies — eyebrow "Success Stories" + h2 "Our Case Studies" + 3
     detailed cards (tag Finance / Healthcare / Manufacturing, title link,
     blurb, "Client: …" line, metric chip +45% efficiency / -30% wait
     time / $2M saved).
  8. CTA banner — `linear-gradient(135deg, #14435c 0%, #06151d 100%)`,
     h2 "Ready to Transform Your Business?", white solid "Get Free
     Consultation" + white outline "View Our Services".
  9. Testimonials — dark `#06151d` band, h2 "What Our Clients Say", one
     quote/author/role at a time, Previous/Next round controls +
     "n / 3" live region.
  10. Counters — 4 boxes: 8705 Projects Completed, **480 Active Clients
      (red `#ff2143` background, white text)**, 626 Cups of Coffee, 9774
      Happy Clients (static values — the twin does not animate).
  11. Team — eyebrow "Our Professional Members" + h2 "Our Team Members" +
      3 cards (photo, name, role).
  12. Pricing — eyebrow "Our Pricing Plans" + h2 "Choose Your Plan" +
      Monthly/Yearly `role="switch"` toggle with "Save 20%" chip + Starter
      $499 / Professional $999 (MOST POPULAR badge, `border-2 border-accent`)
      / Enterprise "Custom" with a "Contact Us" button; yearly = $399 /
      $799 (20% off per the label).
  13. FAQ — eyebrow "Got Questions?" + h2 "Frequently Asked Questions" +
      5 accordion rows, first expanded, one open at a time.
  14. Want-to-work band — navy `#0d2d3e`, h2 "Are you Searching For a
      First-Class Consultant?" + red "More About Us" button.
  15. Blog — eyebrow "Recent News of Us" + h2 "Our Recent Blog" + 3 cards
      (meta "By Admin - <date>", title link, excerpt, "Read More").
  16. Brands — grayscale wordmark strip: Northgate / Meridian / Carewell /
      Vantage / Apexline / Bluepeak.
  17. Footer — `#11141b` (top border `#233148`): wordmark "Consilio." +
      blurb + zod newsletter form (email input + red "Sign Up", error
      `role="alert"` / success `role="status"`); Contact column (phone
      +564 7885 3222, email youremail@gmail.com, address); LOCATION
      column (Advanced, Management, Corporate, Customer, Information);
      EXPLORE column (Cookies, About, Privacy Policy, Proparties,
      Licenses); copyright bar "© <year> Consilio. Made with ♥ by the
      Consilio team." + "More templates at **Component Dock**"
      (`https://www.componentdock.com/`) + 4 inline-SVG socials.
- **Recreation decisions (inherited from the React twin, unchanged):**
  hero slider advances on a 6s interval with manual dots; counters are
  static; pricing toggle switches monthly/yearly amounts (20% off);
  testimonial carousel has prev/next wrap-around; FAQ one-open-at-a-time
  (first open); the video play button is decorative; social icons are
  inline SVGs; footer contact data is placeholder text; class-based dark
  `.dark` variants per repo conventions (this template HAS a dark-mode
  toggle in the header).
- **Placeholder-copy caveats:** the source repeats lorem and its own
  placeholder brand — the twin already wrote distinct card blurbs, three
  distinct testimonials and distinct blog excerpts; this port inherits that
  copy unchanged. The source paints its own credit line — the twin
  paraphrases it and credits Component Dock instead. All `href="#"` are
  real hash anchors in the twin.

## Design tokens (extracted from the source stylesheet)

- Fonts (Google Fonts `<link>` in `src/app/layout.tsx`): **Roboto**
  300/400/500/700/900 for headings — `h1..h6` are Roboto, weight 500,
  color `#092c3f` (`--font-display`); **Poppins** 300–700 for
  body/paragraphs (`p` color `#10285d`), the `body` font and buttons
  (`--font-sans`). Titillium Web + Alex Brush are imported by the source
  but barely used — wire Roboto + Poppins only (matches the twin).
- Brand navy: **`#14435c`** — nav link hover, `.btn-cta-primary` text,
  CTA gradient start.
- Deep navy shades: **`#092c3f`** (headings, CTA primary hover bg),
  **`#0d2d3e`** (nav link color, dropdown bg, want-to-work band),
  **`#06151d`** (CTA gradient end, testimonial band), **`#0b1416`**
  (`.btn-black` nav CTA bg).
- Accent red: **`#ff2143`** — primary buttons, hero CTA, SIGN UP button,
  red counter box, "More About Us" button.
- Section eyebrows: **`#eb566c`** (Roboto 500, uppercase, with a 54×2px
  `#eb566c` line before the text).
- Surfaces: white `#ffffff`; light gray `#f5f5f5` / `gray-50` sections;
  footer **`#11141b`** (border **`#233148`**); muted text `#999999` /
  `#bdbdbd`.
- Body copy: **`#10285d`**.
- Buttons: radius **5px**; `.hero-btn` padding 30px 38px; `.submit-btn`
  bg `#ff2143`, uppercase; `.btn-cta-primary` white bg / `#14435c` text /
  15px 35px / radius 5px, hover `#092c3f`; `.btn-cta-secondary`
  transparent, 2px white border; `.btn-black` bg `#0b1416`.
- CTA banner background: `linear-gradient(135deg, #14435c 0%, #06151d
100%)`.
- Section backgrounds: hero = slider image + `bg-black/60` overlay;
  support-company / pricing / want-to-work / testimonial / footer use
  `section-bg` images in the source — recreated as solid navy/dark
  surfaces (the twin's choice), no source assets copied.
- Layout rhythm: header-top hidden below lg; nav links `padding: 39px
19px`; hero full-screen slider (twin: min-h 560px content band);
  `pt-100 pb-100` / `section-padding30` / `pb-120` / `pb-140` section
  paddings; `.section-tittle` margin-bottom 50px.

## Requirements

### Requirement: Header

The system SHALL render a top info bar and a main navigation bar with a
wordmark, menu links with dropdowns, a dark-mode toggle, and a consultation
CTA button.

#### Scenario: Top info bar

- **GIVEN** the Consilio page is rendered on a desktop viewport
- **WHEN** the header is displayed
- **THEN** it SHALL show the business hours "MON - SAT: 6.00 AM - 10.00
  PM" and "SUN: CLOSED" on the left
- **AND** it SHALL show social icon links (Facebook, Twitter, LinkedIn,
  Google Plus) on the right

#### Scenario: Main navigation

- **GIVEN** the main navigation bar is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the "Consilio" wordmark on the left (with the red
  accent dot)
- **AND** it SHALL show the links Home, About, Services, Portfolio, Blog,
  and Contact
- **AND** About, Services, Blog and Contact SHALL open dropdowns with
  their child links (About Us / Testimonials, All Services / Service
  Details, Blog Details, Careers)
- **AND** it SHALL show a dark "Get Free Consultation" button on the right
- **AND** the Home link SHALL be marked `aria-current="page"`

#### Scenario: Dark-mode toggle

- **GIVEN** the header is displayed
- **WHEN** the user activates the theme toggle
- **THEN** the `dark` class SHALL be toggled on the document root
- **AND** the button SHALL expose an accessible label that flips between
  "Switch to dark mode" and "Switch to light mode"

#### Scenario: Mobile toggle

- **GIVEN** the page is rendered on a narrow viewport
- **WHEN** the user activates the menu toggle
- **THEN** the collapsed menu SHALL expand showing the nav links, the
  dropdown children, and the consultation button
- **AND** the toggle SHALL expose `aria-expanded` and an accessible label
- **AND** choosing any link inside SHALL close the menu

### Requirement: Hero slider

The system SHALL render a full-width hero slider with two slides of
overlaid headline content and a CTA.

#### Scenario: Slide content

- **GIVEN** a hero slide is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the eyebrow "Committed to success" with a red
  accent line
- **AND** it SHALL show the headline "We help to grow your business"
- **AND** it SHALL show a short subtext paragraph
- **AND** it SHALL show a red uppercase "Our Services" button

#### Scenario: Slider behavior

- **GIVEN** the hero slider is displayed
- **WHEN** the slide advances (6s interval or a dot click)
- **THEN** the visible slide SHALL change to the next one
- **AND** the active dot SHALL carry `aria-current="true"`

### Requirement: Top services

The system SHALL render a section with three icon service cards.

#### Scenario: Card grid

- **GIVEN** the top services section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the eyebrow "Our Top Services" and the heading
  "Our Best Services"
- **AND** it SHALL show three cards: Strategy Planning, Insurance
  Service, and Audit & Evaluation
- **AND** each card SHALL show an icon (lucide Target / Shield / Scale),
  a title, and a short blurb

### Requirement: Company support split

The system SHALL render a two-column split section with an image on a red
striped panel and a navy panel with services copy.

#### Scenario: Split layout

- **GIVEN** the company support section is displayed
- **WHEN** it is rendered on a wide viewport
- **THEN** the left column SHALL show an image on a red `#ff2143` panel
  with a subtle diagonal stripe pattern (`repeating-linear-gradient`)
- **AND** the right column SHALL show the eyebrow "About Our Company", the
  heading "We support our clients at every stage of growth", two
  paragraphs, and a red "More About Us" button
- **AND** on a narrow viewport the columns SHALL stack vertically

### Requirement: Video intro

The system SHALL render a video intro section with a thumbnail, play
button, heading, and feature list.

#### Scenario: Intro content

- **GIVEN** the video intro section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show a video thumbnail with a round red play button
  overlay (decorative — no lightbox)
- **AND** it SHALL show the heading "See How We Transform Businesses" and
  a paragraph
- **AND** it SHALL show a list of four features with check icons

### Requirement: Featured case studies

The system SHALL render a strip of four equal case-study cards.

#### Scenario: Card strip

- **GIVEN** the featured case studies section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the eyebrow "Our Portfolios of Cases" and the
  heading "Featured Case Study"
- **AND** it SHALL show four cards, each with an image, a small category
  tag, and a title link

### Requirement: Case studies

The system SHALL render three detailed case study cards with category tag,
client, and a metric.

#### Scenario: Detailed cards

- **GIVEN** the case studies section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the eyebrow "Success Stories" and the heading
  "Our Case Studies"
- **AND** it SHALL show three cards, each with a category tag (Finance /
  Healthcare / Manufacturing), a title, a blurb, a "Client: ..." line, and
  a metric chip (+45% efficiency / -30% wait time / $2M saved)

### Requirement: CTA banner

The system SHALL render a navy gradient banner with a heading and two
buttons.

#### Scenario: Banner content

- **GIVEN** the CTA banner is displayed
- **WHEN** it is rendered
- **THEN** it SHALL sit on the navy gradient
  (`linear-gradient(135deg, #14435c, #06151d)`)
- **AND** it SHALL show the heading "Ready to Transform Your Business?"
- **AND** it SHALL show a white solid "Get Free Consultation" button and
  a white outline "View Our Services" button

### Requirement: Testimonials

The system SHALL render a dark testimonial carousel with quote, author,
and navigation controls.

#### Scenario: Carousel

- **GIVEN** the testimonial section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show one testimonial quote with an author and role at
  a time
- **AND** it SHALL provide Previous and Next controls to cycle quotes
  (wrapping around) with an "n / 3" live region

### Requirement: Counters

The system SHALL render four stat counters with one highlighted box.

#### Scenario: Stats row

- **GIVEN** the counters section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the values 8705 (Projects Completed), 480
  (Active Clients), 626 (Cups of Coffee), and 9774 (Happy Clients)
- **AND** the Active Clients box SHALL be highlighted on the red `#ff2143`
  brand background with white text

### Requirement: Team

The system SHALL render a team grid with photo, name, and role.

#### Scenario: Team cards

- **GIVEN** the team section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the eyebrow "Our Professional Members" and the
  heading "Our Team Members"
- **AND** it SHALL show three cards, each with a photo, a name, and a
  role

### Requirement: Pricing

The system SHALL render three pricing plans with a monthly/yearly toggle
and a featured plan.

#### Scenario: Plan cards

- **GIVEN** the pricing section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the eyebrow "Our Pricing Plans" and the heading
  "Choose Your Plan"
- **AND** it SHALL show the plans Starter ($499), Professional ($999), and
  Enterprise (Custom)
- **AND** the Professional plan SHALL carry a "Most Popular" badge and
  the Enterprise plan SHALL use a "Contact Us" button while the others use
  "Get Started"

#### Scenario: Billing toggle

- **GIVEN** the pricing section is displayed
- **WHEN** the user switches from Monthly to Yearly
- **THEN** the prices SHALL update to the discounted yearly rate ($399 /
  $799 — 20% off, per the "Save 20%" chip)
- **AND** the toggle SHALL expose `role="switch"` with an `aria-checked`
  state

### Requirement: FAQ

The system SHALL render an accordion of five questions with one open item.

#### Scenario: Accordion

- **GIVEN** the FAQ section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the eyebrow "Got Questions?" and the heading
  "Frequently Asked Questions"
- **AND** it SHALL show five questions, with the first expanded by default
- **WHEN** the user activates a collapsed question
- **THEN** it SHALL expand and the previously open item SHALL collapse
- **WHEN** the user activates the open question
- **THEN** it SHALL collapse (one open item at a time, zero allowed)

### Requirement: Want-to-work CTA

The system SHALL render a call-to-action band with a heading and button.

#### Scenario: Band content

- **GIVEN** the want-to-work band is displayed
- **WHEN** it is rendered
- **THEN** it SHALL sit on the navy `#0d2d3e` background
- **AND** it SHALL show the heading "Are you Searching For a First-Class
  Consultant?"
- **AND** it SHALL show a red "More About Us" button

### Requirement: Blog

The system SHALL render a blog section with three post cards.

#### Scenario: Post cards

- **GIVEN** the blog section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show the eyebrow "Recent News of Us" and the heading
  "Our Recent Blog"
- **AND** it SHALL show three cards, each with a meta line ("By Admin -
  <date>"), a title link, an excerpt, and a "Read More" link

### Requirement: Brands

The system SHALL render a horizontal strip of brand wordmarks.

#### Scenario: Logo strip

- **GIVEN** the brands section is displayed
- **WHEN** it is rendered
- **THEN** it SHALL show a row of six placeholder brand wordmarks
  (grayscale, consistent height): Northgate, Meridian, Carewell, Vantage,
  Apexline, Bluepeak

### Requirement: Footer

The system SHALL render a dark multi-column footer with newsletter form,
contact info, link columns, and a copyright bar.

#### Scenario: Newsletter column

- **GIVEN** the footer is displayed
- **WHEN** the first column is rendered
- **THEN** it SHALL show the "Consilio" wordmark, a short blurb, and a
  newsletter form with an email input and a red "Sign Up" button
- **WHEN** the user submits an invalid email
- **THEN** the form SHALL show a validation error (`role="alert"`) and
  SHALL NOT submit
- **WHEN** the user submits a valid email
- **THEN** the form SHALL show a success confirmation (`role="status"`)

#### Scenario: Contact and link columns

- **GIVEN** the footer is displayed
- **WHEN** the contact column is rendered
- **THEN** it SHALL show a phone number, an email address, and an address
  with icon prefixes
- **WHEN** the link columns are rendered
- **THEN** it SHALL show a LOCATION column (Advanced, Management,
  Corporate, Customer, Information) and an EXPLORE column (Cookies, About,
  Privacy Policy, Proparties, Licenses)

#### Scenario: Copyright bar

- **GIVEN** the footer is displayed
- **WHEN** the bottom bar is rendered
- **THEN** it SHALL show "© <year> Consilio. Made with ♥ by the Consilio
  team." with the Component Dock credit link and four social icon links

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule 5). The credit is chrome, not source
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
under `apps/consilio/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/consilio/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Next.js port deltas (React twin → this app)

1. `index.html` entry + the `document.title` effect collapse into
   `src/app/layout.tsx` (`metadata` export: title "Consilio — Business
   Consulting Template", description from the twin's `<meta
name="description">` with the one recorded swap "built with React" →
   "built with Next.js"; Google Fonts `<link>`s for Poppins + Roboto live
   in the layout `<head>`) and `src/app/page.tsx` (the twin's `App` body,
   minus the title effect).
2. `src/index.css` → `src/app/globals.css`, gaining the
   conventions-required `@source '../..'` and
   `@source '../../../../packages/ui/src'` lines; `@theme` tokens and the
   class-based `@custom-variant dark` KEPT 1:1 (this template HAS a
   dark-mode toggle).
3. `App.tsx` → `src/app/page.tsx` (server component; the 17-section
   order unchanged).
4. Client boundary: `'use client'` on exactly 6 files — `Header`
   (dark-mode + dropdown + mobile-menu state), `HeroSlider` (slide index
   - 6s interval), `Testimonials` (slide index), `Pricing` (billing
     toggle), `Faq` (accordion index), `Footer` (newsletter form + zod).
     The other 11 components (`TopServices`, `CompanySupport`,
     `VideoIntro`, `FeaturedCases`, `CaseStudies`, `CtaBanner`, `Counters`,
     `Team`, `WantToWork`, `Blog`, `Brands`), `page` and `layout` stay
     server components (footer year renders once at build).
5. `cn` / `Badge` ui import swap: `@free-react-templates/ui` →
   `@free-nextjs-templates/ui` (Header, HeroSlider, FeaturedCases,
   CaseStudies, Counters, Pricing, Faq — the twin's only ui imports).
6. React-router/Vite APIs: none present in the twin (plain `<a>` hash
   anchors, no `import.meta`, no `injectUiSource`) — nothing to convert
   beyond dropping `main.tsx`/`index.html`/`vite.config.ts`;
   `vitest.config.ts` keeps the app-level `oxc: { jsx: { runtime:
'automatic' } }` override (the tsconfig `jsx: preserve`).
7. `App.test.tsx` → `page.test.tsx` (the `document.title` assertion moves
   out; landmarks, the 12 h2 assertions, the h1 check and the 15-section
   order check keep) + `layout.test.tsx` (title / description / Poppins +
   Roboto stylesheet / `lang`).
8. `test/setup.ts` is the Next-minimal jest-dom line (no storage polyfill
   needed — the twin's `setup.ts` is the same single line).
9. Plain `<img>` and CSS `background-image` (no `next/image`, static
   export keeps `images: { unoptimized: true }`).
10. No deploy config (open decision carried in PIPELINE.md); package name
    `@free-nextjs-templates/consilio`, workspace registered in
    `package-lock.json`.

## Verification checklist

- [x] `apps/consilio` scaffolded from the Next reference app; package
      renamed `@free-nextjs-templates/consilio`; workspace registered in
      `package-lock.json` via `npm install` (npm-managed repo)
- [x] `src/app/layout.tsx` loads Poppins + Roboto via Google Fonts
      `<link>`; metadata title "Consilio — Business Consulting Template"
- [x] `src/app/globals.css` `@theme` tokens: `--color-brand: #14435c`,
      `--color-brand-deep: #092c3f`, `--color-navy: #0d2d3e`,
      `--color-navy-dark: #06151d`, `--color-ink: #0b1416`,
      `--color-accent: #ff2143`, `--color-eyebrow: #eb566c`,
      `--color-footer: #11141b`, `--color-footer-border: #233148`,
      `--color-body: #10285d`; `--font-sans: 'Poppins'`,
      `--font-display: 'Roboto'`; conventions `@source` lines + the
      twin's `@custom-variant dark` KEPT
- [x] Components (one per section, colocated Vitest tests, 100%
      coverage): Header (top info bar, dropdowns, dark-mode toggle,
      mobile menu), HeroSlider (2 slides, dots, 6s interval),
      TopServices (3 icon cards), CompanySupport (red striped split),
      VideoIntro (play button + 4-item list), FeaturedCases (4 cards),
      CaseStudies (3 cards with metric chips), CtaBanner (navy gradient + 2 buttons), Testimonials (prev/next carousel), Counters (4 boxes,
      red middle), Team (3 cards), Pricing (toggle + 3 plans), Faq
      (5-item accordion), WantToWork, Blog (3 cards), Brands (6
      wordmarks), Footer (zod newsletter + columns + credit bar)
- [x] `src/app/page.tsx` composes all 17 sections in the DOM order above
- [x] All images `https://picsum.photos/seed/consilio-<n>/<w>/<h>`
      (consilio-1..17); no source assets copied; icons from lucide-react + inline-SVG brand socials
- [x] Hero is a 2-slide slider with picsum background images + dark
      overlay, red uppercase CTA; CTA banner uses the navy gradient with
      white solid + outline buttons
- [x] Counter row has the red-highlighted middle box; pricing toggle
      (20% yearly discount) with `role="switch"` + `aria-checked`; FAQ
      accordion one-open-at-a-time
- [x] Footer newsletter form validates email (zod) with `role="alert"` /
      `role="status"` states; a11y labels and focus rings
- [x] Mobile navbar toggle with `aria-expanded`; social icons are inline
      SVGs; dark-mode toggle present (`dark:` variants)
- [x] `bash scripts/verify-app.sh consilio` passes (typecheck + lint +
      vitest 100% + static-export build)
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to the source site (name, domain or URL) in any app
      file or filename — provenance stays in this spec, TEMPLATES.md and
      the commit text
