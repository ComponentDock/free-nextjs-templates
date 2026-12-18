# Template: Jobfield (Job Board Template)

## Purpose

Jobfield is a single-page job-board landing template in the
free-nextjs-templates monorepo. It is a Next.js recreation of the ColorLib
free "HireHub" website template design (see TEMPLATES.md — THREE copies:
lines 150, 1112, 3002; mark ALL `[x]` when done), built under a different
name with the monorepo stack: Next.js App Router + static export +
React 19 + Tailwind CSS 4 + TypeScript.

## Design reference (replication findings)

- **Original:** ColorLib "HireHub" — modern job-board landing template
  (source: https://colorlib.com/wp/template/hirehub/). The source demo is
  an Astro + Tailwind 4.x design with a job search hero, featured jobs,
  categories, companies, how-it-works tabs, success stories carousel, FAQ
  accordion, job alerts newsletter and dark mode.
- **Preview URL:** `https://preview.colorlib.com/theme/hirehub/` answers
  HTTP 200 (bot wall lifted; full probe history is recorded in the React
  twin's spec
  (`/root/free-react-templates/openspec/specs/template-jobfield/spec.md`),
  which is the PRIMARY replication reference for this port). The
  TEMPLATES.md screenshot (`hirehub-template.jpg`) shows the design:
  indigo→purple gradient hero, white "Find Your Dream Job" headline,
  green "2500+" pill badge, white pill search bar, dark footer with 4
  link columns. The demo's brand is "HireHub"; the recreation renames it
  to "Jobfield".
- **Visual design (from screenshot + live demo):** modern SaaS job board.
  Hero = vibrant indigo→purple gradient (`bg-gradient-to-br
from-primary-600 via-primary-700 to-purple-800`) with floating
  decorative blur circles (`bg-white/5`, `bg-purple-400/10`,
  `bg-primary-400/10` with `animate-hero-float`), small **emerald pill
  badge "2500+"** above the centered white bold headline "Find Your Dream
  Job", sub-paragraph, a wide **white rounded-2xl search bar** (keyword
  input + location input + category select + indigo "Search Jobs"
  button), an "Advanced Filters" ghost button, and a row of trending job
  links. Below the hero: a stats row with animated counters (**2,500+
  Active Jobs, 500+ Companies, 50K+ Successful Hires, 4.8 User Rating**
  — `data-counter` animation from 0 on intersection). Signature look:
  **indigo primary** (`#4f46e5`) for buttons, links and the
  hero/newsletter gradients; **emerald accent** (`#059669`, `#34d399`)
  for badges, live-dot pulses and some icon tiles; **Inter** sans for
  everything (headings are bold Inter, no serif); `rounded-lg`
  buttons/cards, `rounded-xl` icon tiles, `rounded-full` pills; body
  sections alternate `bg-white` / `bg-gray-50`. Full dark mode (`dark:`
  variants) with a `.dark` class toggle in the navbar. Sections:
  navbar → hero → stats → featured jobs → categories → companies → how
  it works → testimonials → FAQ → job alerts → CTA → footer, plus a
  cookie-consent dialog and a floating back-to-top button.
- **Section order (1:1, mirrors the React twin `apps/jobfield`):**
  1. Header (`header.sticky.top-0.z-50`): brand wordmark left (logo mark
     - "Jobfield" → `#home`); center links — Jobs `#jobs`, Companies
       `#companies`, About `#faq`, Pricing `#`, Blog `#`, Contact `#`
       (Pricing/Blog/Contact are decorative dead links, kept as in the
       twin); right: dark-mode toggle button (icon-only, `aria-label
"Toggle dark mode"`), "Post a Job" indigo `ButtonLink` (`px-5
py-2.5 text-sm`, `sm:inline-flex`); mobile hamburger
       (`aria-expanded`/`aria-controls="mobile-menu"`) opening a drawer
       with the same 6 links + full-width "Post a Job" CTA, closing on
       link / CTA click.
  2. Hero (`section#home`, gradient `from-primary-600 via-primary-700
to-purple-800`, dark: `from-primary-900 via-primary-950
to-gray-950`): 3 decorative blurred circles (`animate-hero-float` /
     `animate-hero-float-reverse`); emerald pill badge "2500+"; H1
     `text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl` "Find
     Your Dream Job"; sub-paragraph `text-primary-100` ("Search thousands
     of opportunities from top companies worldwide. Your next career
     move starts here."); white rounded-2xl search card (`role="search"`
     "Job search") — keyword textbox "Job title, keyword, or company"
     (Search icon), location textbox "City, state, or remote" (MapPin),
     category `<select>` (All Categories, Technology, Design, Marketing,
     Finance, Healthcare, Education, Sales, Engineering), indigo
     "Search Jobs" submit; "Advanced Filters" ghost button
     (`text-primary-100 hover:text-white` with SlidersHorizontal icon);
     trending links row (React Developer, Product Manager, Data
     Scientist, UX Designer, DevOps Engineer, Marketing Lead → `#jobs`,
     separated by `·`).
  3. Stats row (same gradient, `border-t border-white/10`, id-less
     wrapper div): 4 count-up counters driven by `IntersectionObserver`
     - `requestAnimationFrame` (ease-out cubic, 1600 ms) — **2,500+**
       Active Jobs, **500+** Companies, **50K+** Successful Hires, **4.8**
       User Rating (`data-counter` spans, white bold numbers +
       `text-primary-100` labels).
  4. Featured Jobs (`section#jobs`, `border-y border-gray-200
bg-gray-50 py-16 lg:py-20`, dark: `border-gray-800 bg-gray-900`):
     centered H2 "Latest Opportunities" + sub-paragraph; grid of 6 job
     cards — logo (picsum 96×96), badge (first card "Featured"
     `bg-primary-600`, rest "Full-time" emerald), H3 title, company
     name, MapPin location · salary · posted time, skill tag chips,
     "Apply Now →" link; cards: Senior React Developer (TechFlow Inc.,
     San Francisco CA, $140K–$180K, 2 days, React/TypeScript/Node.js),
     Lead UX Designer (DesignCraft Studio, Remote, $120K–$160K, 1 day,
     Figma/User Research/Design Systems), Data Scientist (DataVault
     Analytics, New York NY, $130K–$170K, 3 days,
     Python/Machine Learning/SQL), DevOps Engineer (CloudPeak Systems,
     Austin TX, $125K–$165K, 1 day, AWS/Kubernetes/Terraform), Product
     Marketing Manager (GrowthLab Marketing, Remote, $110K–$145K, 4
     days, SaaS/Content Strategy/Analytics), Financial Analyst (FinEdge
     Capital, Chicago IL, $95K–$125K, 2 days, Financial Modeling/Excel/
     Python). Links below: "View All Jobs" (primary → `#jobs`) +
     "Browse Categories" (outline → `#categories`).
  5. Categories (`section#categories`, `bg-white py-20 lg:py-28`, dark:
     `bg-gray-950`): H2 "Explore by Category" + sub-paragraph; grid of
     8 cards, each an anchor → `#jobs` with a distinct-hue icon tile
     (`rounded-xl bg-<hue>-100 text-<hue>-600 dark:bg-<hue>-900/50
dark:text-<hue>-400`; blue, pink, orange, emerald(accent), red,
     purple, yellow, teal), H3 title and open-position count:
     Technology 840, Design 320, Marketing 275, Finance 190, Healthcare
     210, Education 165, Sales 230, Engineering 310.
  6. Companies (`section#companies`, `bg-gray-50 py-20 lg:py-28`, dark:
     `bg-gray-900`): H2 "Companies Hiring Now" + sub-paragraph; grid of
     6 cards — logo (picsum 96×96), H3 name, industry, location, "N
     open positions" link → `#jobs`; TechFlow Inc. (Software
     Development, San Francisco CA, 24, live), DesignCraft Studio
     (Creative Agency, New York NY, 12), DataVault Analytics (Data &
     Analytics, Seattle WA, 18, live), CloudPeak Systems (Cloud
     Infrastructure, Austin TX, 31), GrowthLab Marketing (Digital
     Marketing, Remote, 9, live), FinEdge Capital (Financial Services,
     Chicago IL, 15); live cards carry an `animate-ping` accent pulse
     dot with `aria-label "Hiring now"`; "View All Companies" outline
     link below → `#jobs`.
  7. How It Works (`section#how-it-works`, `bg-white py-20 lg:py-28`,
     dark: `bg-gray-950`): H2 "Your Path to Success" + sub-paragraph;
     two tab buttons "For Job Seekers" / "For Employers"
     (`aria-pressed`, active `rounded-lg bg-primary-600 text-white`)
     switching 3 steps — job seekers: Create Your Profile, Discover
     Opportunities, Apply & Get Hired; employers: Post Your Opening,
     Review Candidates, Hire Top Talent. Each step: numbered badge
     (01/02/03) + primary icon tile + H3 title + description.
  8. Testimonials (`section#testimonials`, `bg-gray-50 py-20 lg:py-28`,
     dark: `bg-gray-900`): H2 "Success Stories" + sub-paragraph;
     single-card carousel — 5 yellow stars (`aria-label "Rated 5 out of
5"`), blockquote, author + role + round avatar (picsum 100×100);
     prev/next round buttons ("Previous testimonial" / "Next
     testimonial", wrapping) + 4 slide dots (`aria-label "Go to slide
N"`, `aria-current`). 4 quotes (Sarah Mitchell, James Chen, Amara
     Okafor, Elena Rodriguez).
  9. FAQ (`section#faq`, `bg-white py-20 lg:py-28`, dark: `bg-gray-950`):
     H2 "Frequently Asked Questions" + sub-paragraph; accordion of 5
     items — "Is Jobfield free for job seekers?", "How do I post a job
     on Jobfield?", "How long does it take to get hired?", "Can I search
     for remote jobs specifically?", "How does the candidate matching
     work?" — each an `aria-expanded` button with question + chevron
     (rotates `rotate-180` when open), expanding to reveal the answer;
     only one open at a time.
  10. Job Alerts (`section#alerts`, gradient `from-primary-600
via-primary-700 to-purple-800`, dark: `from-primary-900
via-primary-950 to-gray-950`): centered H2 white "Never Miss an
      Opportunity" + sub-paragraph `text-primary-100`; email form
      (`aria-label "Job alerts"`, white rounded-lg textbox "Enter your
      email" + white "Get Job Alerts" submit) — submission prevented,
      no navigation; microcopy "Free forever. Unsubscribe anytime. No
      spam."
  11. CTA (id-less `section`, `bg-white py-20 lg:py-28`, dark:
      `bg-gray-950`): H2 "Ready to Take the Next Step?" + sub-paragraph;
      two buttons — "Find Jobs Now" primary → `#jobs`, "Post a Job"
      outline → `#`.
  12. Footer (`footer.bg-gray-900.pt-16.text-gray-300.lg:pt-24`): brand
      wordmark + blurb "Connect with your next career opportunity.
      Jobfield is the modern job board platform for top talent and
      leading employers."; contact block — phone `(555) 492-3847`
      (`tel:`), email `hello@jobfield.com` (`mailto:`), address "200
      Tech Boulevard, San Francisco, CA 94105"; 4 social icon links
      (Jobfield on X / LinkedIn / Facebook / Instagram — inline SVG
      brand icons, not lucide); 4 link columns with uppercase H3s —
      **For Job Seekers** (Browse Jobs, Companies, Career Tips, Salary
      Guide), **For Employers** (Post a Job, Pricing, For Employers,
      Hiring Resources), **Resources** (Blog, About Us, Features, Style
      Guide), **Company** (About, Contact, Privacy Policy, Terms of
      Service); bottom bar `border-t border-gray-800` with "© 2026
      Jobfield. All rights reserved." + Privacy Policy / Terms of
      Service / Style Guide links; then the Component Dock credit line.
  13. Extras: class-based dark-mode toggle (persists via
      `localStorage['jobfield-theme']`), cookie-consent dialog
      (role="region" "Cookie consent" — "We use cookies to enhance your
      experience…" with Decline / Accept All buttons, dismissible),
      floating back-to-top button (`fixed right-6 bottom-6`, appears
      after `scrollY > 300`, `window.scrollTo({ top: 0, behavior:
'smooth' })`, scroll listener cleaned up on unmount). The source
      demo is a multi-page site (Jobs / Companies / About / Pricing /
      Blog / Contact are real routes); our recreation is single-page —
      nav links map to on-page anchors (`#jobs`, `#companies`, `#faq`)
      with `#` placeholders for the rest, exactly as in the twin.
- **Design tokens (from the reference stylesheet, as recorded in the
  React twin's spec):** Tailwind **indigo** scale as `--color-primary-*`
  (**primary-600 #4f46e5** solid buttons/links/search, **primary-700
  #4338ca** hover, **primary-100 #e0e7ff** ghost text, primary-400
  #818cf8 blobs, primary-900/950 dark gradient start); Tailwind
  **emerald** scale as `--color-accent-*` (**accent-100 #d1fae5** badge
  tiles, **accent-600 #059669** icon text, **accent-700 #047857** badge
  text, **accent-400/500** pulse dots); purple-800 #6b21a8 gradient
  end; category hues blue/pink/orange/red/purple/yellow/teal (100 bg /
  600 text, dark: 900/50 bg / 400 text); grays gray-50…gray-950
  alternating section backgrounds; yellow-400 stars; **Inter** (Google
  Fonts, weights 300–800) via `<link>` in the root layout; radii
  rounded-lg / rounded-xl / rounded-2xl / rounded-full; container
  `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`.
- **Recreation decisions:** brand wordmark "Jobfield" (lucide
  `Briefcase`) instead of "HireHub"; contact email re-branded
  (`hello@jobfield.com`). Company/logo images → seeded picsum
  (`picsum.photos/seed/jobfield-<n>/<w>/<h>`: logos 96×96, avatars
  100×100). Icons → lucide-react; brand social icons are inline SVG
  paths. No assets copied.
- **Port deltas (Next.js vs the React twin `apps/jobfield`):**
  - `document.title = 'Jobfield — Job Board Template'` in a `useEffect`
    → `metadata` export in `src/app/layout.tsx` (static export has no
    runtime document mutation; asserted in `layout.test.tsx`).
  - `main.tsx`'s unguarded `window.localStorage` theme bootstrap → an
    inline `<script>` in the layout `<head>` (runs pre-hydration, no
    flash; guarded with try/catch).
  - Navbar's unguarded `window.localStorage.getItem` lazy initializer →
    `typeof window !== 'undefined'` guard (static-export prerender runs
    client components on the server; browser behaviour is identical).
  - `'use client'` on the interactive components only: Navbar, Hero,
    Stats, HowItWorks, Testimonials, Faq, JobAlerts, CookieConsent,
    BackToTop; FeaturedJobs, Categories, Companies, Cta and Footer stay
    server components (Footer has no form/behaviour in this template).
  - Vite entry (`index.html`, `main.tsx`) → App Router
    `src/app/layout.tsx` + `src/app/page.tsx`; `index.css` →
    `src/app/globals.css` (plus `@source` lines for the app root and
    `packages/ui`).
  - `@free-react-templates/ui` imports → `@free-nextjs-templates/ui`
    (Button, ButtonLink, cn).

Jobfield lives in `apps/jobfield` and uses shared components from
`packages/ui` (Button, ButtonLink, cn).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky top navigation bar with the brand
wordmark, section links, a dark-mode toggle, a "Post a Job" button and a
mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Jobfield page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the wordmark "Jobfield" on the left
- **AND** SHALL show links for Jobs, Companies, About, Pricing, Blog and
  Contact
- **AND** SHALL show a dark-mode toggle button and a "Post a Job" indigo
  button on the right
- **AND** the header SHALL be sticky with a blurred translucent
  background

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a mobile viewport width
- **WHEN** the user opens the menu
- **THEN** a collapsible drawer SHALL show the same nav links and the
  "Post a Job" CTA
- **AND** the toggle SHALL expose the menu state via aria-expanded

### Requirement: Hero section

The system SHALL render a gradient hero with an emerald badge, a
headline, a job search form, an advanced-filters button and trending job
links.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL show the indigo-to-purple gradient background with
  decorative floating circles
- **AND** SHALL show the emerald pill badge "2500+"
- **AND** SHALL show the headline "Find Your Dream Job" in white bold
  text
- **AND** SHALL show the sub-paragraph about searching thousands of
  opportunities

#### Scenario: Search form

- **GIVEN** the hero is displayed
- **WHEN** the search form is visible
- **THEN** it SHALL show a job title/keyword textbox, a location
  textbox and a category select (All Categories, Technology, Design,
  Marketing, Finance, Healthcare, Education, Sales, Engineering)
- **AND** SHALL show a "Search Jobs" button and an "Advanced Filters"
  button
- **AND** SHALL show trending job links (React Developer, Product
  Manager, Data Scientist, UX Designer, DevOps Engineer, Marketing
  Lead)
- **AND** submitting the form SHALL NOT navigate away from the page

### Requirement: Stats row

The system SHALL render four animated counters below the hero.

#### Scenario: Stats content

- **GIVEN** the hero section is displayed
- **WHEN** the stats row scrolls into view
- **THEN** it SHALL animate four counters from 0 to their targets
- **AND** SHALL show the labels Active Jobs (2,500+), Companies (500+),
  Successful Hires (50K+) and User Rating (4.8)

#### Scenario: Intersection gating

- **GIVEN** the stats row is rendered off-screen
- **WHEN** the intersection callback reports no intersection
- **THEN** the counters SHALL stay at their zero values

### Requirement: Featured jobs section

The system SHALL render a "Latest Opportunities" section with six job
cards.

#### Scenario: Featured jobs content

- **GIVEN** the page is rendered
- **WHEN** the featured jobs section is displayed
- **THEN** it SHALL show the heading "Latest Opportunities"
- **AND** SHALL show six job cards, each with a company logo, job title,
  company name, employment badge, location, salary range, posted time,
  skill tags and an "Apply Now" link
- **AND** the first card SHALL carry the "Featured" badge and the other
  five "Full-time"
- **AND** SHALL show "View All Jobs" and "Browse Categories" links

### Requirement: Categories section

The system SHALL render an "Explore by Category" section with eight
category cards.

#### Scenario: Categories content

- **GIVEN** the page is rendered
- **WHEN** the categories section is displayed
- **THEN** it SHALL show the heading "Explore by Category"
- **AND** SHALL show eight categories with icon tiles, names and
  open-position counts: Technology 840, Design 320, Marketing 275,
  Finance 190, Healthcare 210, Education 165, Sales 230, Engineering
  310
- **AND** each icon tile SHALL use a distinct hue pair (100/600)

### Requirement: Companies section

The system SHALL render a "Companies Hiring Now" section with six
company cards.

#### Scenario: Companies content

- **GIVEN** the page is rendered
- **WHEN** the companies section is displayed
- **THEN** it SHALL show the heading "Companies Hiring Now"
- **AND** SHALL show six companies with logo, name, industry, location
  and open-positions count
- **AND** three companies SHALL carry the live "Hiring now" pulse dot
- **AND** SHALL show a "View All Companies" link

### Requirement: How It Works section

The system SHALL render a "Your Path to Success" section with tabbed
steps for job seekers and employers.

#### Scenario: Tab switching

- **GIVEN** the page is rendered
- **WHEN** the user clicks the "For Job Seekers" tab
- **THEN** three steps SHALL be shown: Create Your Profile, Discover
  Opportunities, Apply & Get Hired
- **AND** when the user clicks the "For Employers" tab
- **THEN** three steps SHALL be shown: Post Your Opening, Review
  Candidates, Hire Top Talent
- **AND** the active tab SHALL be highlighted with the indigo primary
  color via `aria-pressed`

### Requirement: Testimonials section

The system SHALL render a "Success Stories" carousel with quotes, star
ratings, avatars and slide controls.

#### Scenario: Carousel behavior

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show the heading "Success Stories"
- **AND** SHALL show a testimonial quote card with yellow star ratings,
  a quote, an author with role and a round avatar
- **AND** SHALL provide previous/next buttons and four slide indicator
  dots, wrapping around at both ends

### Requirement: FAQ section

The system SHALL render a "Frequently Asked Questions" accordion with
five questions.

#### Scenario: Accordion behavior

- **GIVEN** the page is rendered
- **WHEN** the user clicks a FAQ question
- **THEN** the answer SHALL expand, the chevron SHALL rotate and
  `aria-expanded` SHALL become true
- **AND** clicking it again SHALL collapse it
- **AND** opening a different question SHALL keep only that one open
- **AND** SHALL show questions about pricing, posting jobs,
  time-to-hire, remote search and candidate matching

### Requirement: Job alerts section

The system SHALL render a gradient "Never Miss an Opportunity" section
with an email subscription form.

#### Scenario: Job alerts content

- **GIVEN** the page is rendered
- **WHEN** the job alerts section is displayed
- **THEN** it SHALL show the heading "Never Miss an Opportunity" in
  white on the indigo-to-purple gradient
- **AND** SHALL show an email textbox and a "Get Job Alerts" button
- **AND** SHALL show the microcopy "Free forever. Unsubscribe anytime.
  No spam."
- **AND** submitting the form SHALL NOT navigate away from the page

### Requirement: CTA section

The system SHALL render a "Ready to Take the Next Step?" section with
two action buttons.

#### Scenario: CTA content

- **GIVEN** the page is rendered
- **WHEN** the CTA section is displayed
- **THEN** it SHALL show the heading "Ready to Take the Next Step?"
- **AND** SHALL show a "Find Jobs Now" primary button and a "Post a
  Job" secondary button

### Requirement: Footer

The system SHALL render a dark footer with a brand blurb, contact
details, social icons, four link columns and a copyright bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the brand wordmark, blurb, phone, email and
  address
- **AND** SHALL show four social icon links (X, LinkedIn, Facebook,
  Instagram)
- **AND** SHALL show the columns For Job Seekers, For Employers,
  Resources and Company with their links
- **AND** SHALL show a bottom bar with copyright and Privacy Policy /
  Terms of Service / Style Guide links

### Requirement: Dark mode

The system SHALL support a class-based dark mode that toggles `.dark`
on the document root and persists the choice.

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the choice SHALL persist in `localStorage['jobfield-theme']`
- **AND** section backgrounds and cards SHALL switch to the dark
  variants
- **AND** unmounting the navbar SHALL remove the `.dark` class

#### Scenario: Restored preference

- **GIVEN** `localStorage['jobfield-theme']` holds "dark"
- **WHEN** the navbar mounts
- **THEN** the `.dark` class SHALL be applied

### Requirement: Extras

The system SHALL render a cookie-consent dialog and a back-to-top
button.

#### Scenario: Cookie consent

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** a cookie-consent dialog SHALL be shown with Decline and
  Accept All buttons
- **AND** pressing either SHALL dismiss it

#### Scenario: Back to top

- **GIVEN** the page is scrolled past 300px
- **WHEN** the user clicks the floating button
- **THEN** the page SHALL scroll back to the top smoothly
- **AND** the scroll listener SHALL be removed on unmount

### Requirement: Page composition

The system SHALL compose all sections in a single page with a banner, a
main landmark and a contentinfo landmark.

#### Scenario: Full page render

- **GIVEN** the Jobfield app is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the Navbar in the banner landmark,
  all sections in the main landmark, and the Footer in the contentinfo
  landmark
- **AND** the section ids inside main SHALL be `home, jobs, categories,
companies, how-it-works, testimonials, faq, alerts, null` in that
  order
- **AND** the document metadata title SHALL be "Jobfield — Job Board
  Template"

#### Scenario: Heading structure and anchors

- **GIVEN** the page is rendered
- **WHEN** the headings are counted
- **THEN** there SHALL be 1 `h1`, 8 `h2` and 32 `h3` elements
- **AND** every `href` starting with `#` SHALL resolve to an element id
  on the page (empty dangling set; bare `#` decorative links excluded)

#### Scenario: Images

- **GIVEN** the page is rendered
- **WHEN** the images are collected
- **THEN** there SHALL be 13 images, all seeded picsum placeholders
  (`picsum.photos/seed/jobfield-…`) with 13 unique seeds (6 job logos +
  6 company logos + the 1 visible testimonial avatar; the other three
  avatars render only while their slide is active)

### Requirement: Theme bootstrap

The system SHALL apply a persisted dark-mode preference before
hydration.

#### Scenario: Pre-hydration script

- **GIVEN** a visitor previously chose dark mode
- **WHEN** the static HTML loads
- **THEN** an inline script in the document head SHALL read
  `localStorage['jobfield-theme']` and add the `.dark` class to the
  document root when the stored value is "dark"
- **AND** with no stored value the page SHALL stay light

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
under `apps/jobfield/` may contain "ColorLib"/"Colorlib", a colorlib.com
URL, or the source template's name — code, comments, CSS, markup,
metadata and filenames included. Provenance lives only in this spec,
`TEMPLATES.md` and the commit text; where the source paints its own
credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/jobfield/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] `npx tsc --noEmit` passes (repo-wide, exit 0)
- [x] `npx eslint .` passes (repo-wide, 0 errors)
- [x] `npx vitest run` passes with 100% lines/functions/branches/
      statements coverage for `apps/jobfield/src/**`
- [x] `npm run build` succeeds and `apps/jobfield/out/index.html` exists
      (static export)
- [x] `bash scripts/verify-app.sh jobfield` passes end to end
- [x] Navbar: wordmark + Briefcase badge, 6 links, dark-mode toggle
      (light default, `jobfield-theme` persistence, unmount cleanup),
      "Post a Job" indigo button, mobile drawer with aria-expanded
      closing on link / CTA
- [x] Hero: indigo→purple gradient + floating blur circles, emerald
      "2500+" badge, "Find Your Dream Job" headline, sub-paragraph,
      white search card (keyword + location + category select + Search
      Jobs), "Advanced Filters", 6 trending job links
- [x] Stats: 4 intersection-driven count-up counters (2,500+ Active
      Jobs, 500+ Companies, 50K+ Successful Hires, 4.8 User Rating)
- [x] Featured Jobs: "Latest Opportunities" + 6 job cards (logo,
      title, company, badge, location, salary, posted, tags, Apply Now) + View All Jobs / Browse Categories
- [x] Categories: "Explore by Category" + 8 cards with distinct hue
      icon tiles and counts
- [x] Companies: "Companies Hiring Now" + 6 company cards (3 live
      pulse dots) + View All Companies
- [x] How It Works: "Your Path to Success" + job-seeker/employer tabs,
      3 steps each
- [x] Testimonials: "Success Stories" carousel — stars, quote, avatar,
      prev/next + 4 dots with wrap-around
- [x] FAQ: "Frequently Asked Questions" accordion — 5 questions,
      aria-expanded expand/collapse, one open at a time
- [x] Job alerts: gradient section, "Never Miss an Opportunity", email
      form + Get Job Alerts, microcopy
- [x] CTA: "Ready to Take the Next Step?" + Find Jobs Now / Post a Job
- [x] Footer: bg-gray-900, blurb + contact + 4 socials, 4 columns,
      bottom bar with legal links
- [x] Dark mode toggles `.dark`, persists and restores (class-based
      `@custom-variant dark` everywhere, light default)
- [x] Cookie-consent dialog + back-to-top floating button
- [x] Placeholder images via seeded picsum (13 unique `jobfield-*`
      seeds in the initial render)
- [x] Page: banner/main/contentinfo, section ids `home, jobs,
categories, companies, how-it-works, testimonials, faq, alerts,
null`, headings 1/8/32, anchor sweep with an empty dangling set
- [x] `metadata` title "Jobfield — Job Board Template" + description;
      Inter via Google Fonts `<link>` in the layout; pre-hydration
      `jobfield-theme` script
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the
      commit
