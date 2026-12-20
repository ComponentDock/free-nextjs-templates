# Template: Cura (Healthcare)

## Purpose

Cura is a single-page medical / healthcare clinic landing template in the
free-nextjs-templates monorepo. It is a Next.js App Router recreation of
the ColorLib free "Vitality" website template design
(source: https://colorlib.com/wp/template/vitality/, slug `vitality`;
categories: Astro, Health & Fitness, Tailwind CSS), built under a
DIFFERENT name (Cura — Latin for "care", evoking patient-centered
medical care) per the monorepo naming mandate (never reuse the ColorLib
source name), with the monorepo stack: Next.js App Router + static
export (`output: 'export'`) + React 19 + Tailwind CSS 4 + TypeScript
strict.

This spec is the Next.js port of the finished React twin
(`free-react-templates/openspec/specs/template-cura/spec.md`,
implementation at `/root/free-react-templates/apps/cura`): same design,
same copy, same sections — the App-Router deltas are documented in the
"Next.js port deltas" section below.

## Design reference (replication findings)

- **Original:** ColorLib "Vitality" — medical / healthcare clinic
  landing template (demo internal brand "MediCare / HEALTHCARE
  CENTER"); the recreation brands itself **Cura**. The React twin was
  built from the TEMPLATES.md screenshot
  (`vitality-template-1770211473540.jpg`, 2400×1892) plus the ColorLib
  product page's feature list; the live preview
  (`https://preview.colorlib.com/theme/vitality/`) was re-probed 404 →
  200 during the React prep and its newer blue build is the canonical
  palette reference (blue primary `#2563eb` confirmed ×7 in its
  stylesheet; the screenshot's rose accents are approximations the
  React twin kept as its `accent` scale).
- **Visual design (from the React twin):** clean, trustworthy medical
  landing in white + blues + a pink/red emergency accent + green
  success accent. Dark-blue top info bar; white sticky navbar; light
  hero (near-white `gray-50` with a faint blue dot pattern) with a
  pill trust badge, a dark headline whose last line "Top Priority" is
  blue, a blue primary CTA + pink/red outlined emergency CTA, and a
  doctor-photo column with two floating cards (24/7 Emergency Care,
  25+ Years Experience). Below: a pale-green slider strip with 4 dot
  indicators, then white Services, gray-50 Doctors, white Booking,
  a dark-blue Emergency band, white Testimonials, gray-50 Insurance,
  white About, gray-50 Contact, dark footer. Rounded corners
  everywhere (`rounded-lg`–`rounded-3xl`), flat design with subtle
  shadows, star-rating trust row, doctor-avatar row.
- **Section order (1:1, from the React twin):**
  1. Top info bar (dark blue `bg-primary-900`): phone "(555)
     123-4567" + hours "Mon-Fri: 8:00 AM - 6:00 PM" left; "Emergency:
     (555) 911-0000" with warning icon right.
  2. Sticky white navbar: medical-cross tile + "Cura" bold + "HEALTHCARE
     CENTER" tagline; links Home (active `aria-current="page"`),
     Services, Doctors, About, Contact; dark-mode toggle (Moon/Sun);
     blue "Book Appointment" → `#booking`; mobile menu
     (`aria-expanded`, closes on Escape / link / CTA).
  3. Hero (`#home`, light `gray-50` + faint blue dot radial pattern):
     pill badge "Trusted by 100,000+ Patients"; H1 "Your Health Is Our
     **Top Priority**" (blue span); blurb; CTAs "Book Appointment" →
     `#booking` + "Emergency Line" (rose outline) → `tel:`; trust row
     3 doctor avatars + "50+ Doctors Board Certified" + 5 amber stars
     - "4.9/5 Rating" + "2,500+ Reviews"; photo column (picsum
       `cura-hero`) with floating cards "24/7 Emergency Care" and "25+
       Years Experience".
  4. Slider strip (`aria-label="Patient highlights"`, pale green
     `bg-green-50`): 4 slides (insurance / patient love / same-day
     appointments / 24/7 emergency) with 4 dot buttons
     (`aria-current`), one visible at a time.
  5. Services (`#services`): badge "Our Services", H2 "Our Medical
     Services", description, 6 cards (Online Appointment Booking,
     Expert Doctor Profiles, Comprehensive Medical Services, 24/7
     Emergency Hotline, Patient Success Stories, Insurance & Payments).
  6. Doctors (`#doctors`): badge "Our Team", H2 "Meet Our Doctors",
     4 cards (Sarah Mitchell / Cardiologist, James Okafor /
     Neurologist, Emily Chen / Pediatrician, David Alvarez /
     Orthopedic Surgeon) with picsum portraits + credentials badge.
  7. Booking (`#booking`): badge + H2 "Book Your Appointment" +
     description + 3 assurances + HIPAA note; form (Full Name*, Email*,
     Phone, Department* select, Preferred Date, Message) with zod
     validation → per-field errors → "Appointment Request Received"
     confirmation panel.
  8. Emergency band (`aria-label="Emergency care"`, `bg-primary-900`):
     Siren tile, H2 "24/7 Emergency Care", hotline "(555) 911-0000",
     "Call Emergency Line" CTA.
  9. Testimonials (wrapped in `Reveal`): badge "Testimonials", H2
     "What Our Patients Say", 3 quote cards (Maria Gonzalez /
     Cardiology Care, James Whitfield / Neurology Visit, Priya Sharma /
     Pediatric Care) with 5-star rows.
  10. Insurance (`aria-label="Insurance and payments"`): badge + H2
      "We Work With Your Insurance" + billing paragraph; 6 plan chips
      (Aetna, Blue Cross Blue Shield, Cigna, UnitedHealthcare,
      Medicare, Medicaid) + payment strip (Credit & Debit Cards, HSA /
      FSA Accepted).
  11. About (`#about`): picsum `cura-clinic` photo + "25+ Years Of
      Trusted Care" floating card; badge + H2 "About Cura" + 2 story
      paragraphs; 4-stat grid (25+ Years Experience, 50+ Doctors Board
      Certified, 100,000+ Patients Treated, 4.9/5 Patient Rating).
  12. Contact (`#contact`): badge + H2 "Contact Us" + blurb; 4 info
      cards (Call Us, Email Us `hello@curacare.example`, Visit Us,
      Opening Hours) + form (Full Name*, Email*, Phone, Message*) with
      zod validation → per-field errors → "Message Sent" panel.
  13. Footer: brand blurb, Quick Links, Contact column, Emergency
      Hotline column with rose button; bottom bar "© 2026 Cura. All
      rights reserved." + Privacy Policy / Terms of Service; Component
      Dock credit line.
  - Extras: skip-to-content link → `#main`, back-to-top (visible past
    300 px), dark-mode toggle persisted `cura-dark`, mobile menu,
    `Reveal` scroll-reveal, cookie banner (`cura-cookie-consent`).
- **Design tokens (React twin `index.css`, ported 1:1):** `primary`
  blue scale `#eff6ff`…`#172554` (600 `#2563eb`, 500 `#3b82f6`,
  800 `#1e40af`, 900 `#1e3a8a`); `accent` rose scale `#fff1f2`…`#881337`
  (500 `#f43f5e`, 600 `#e11d48`); `success` green scale
  `#ecfdf5`…`#064e3b` (500 `#10b981`, 600 `#059669`); amber stars
  `text-amber-400`; `--font-sans: 'Inter'` via one Google Fonts link;
  class-based dark mode via `@custom-variant dark`.
- **Recreation decisions:** photos/avatars → seeded picsum
  placeholders (`picsum.photos/seed/cura-<n>/<w>/<h>`); icons →
  lucide-react (Phone, Clock, TriangleAlert, Cross, Menu, X, Sun,
  Moon, ArrowRight, Check, Star, Calendar, HeartPulse, ShieldCheck,
  Siren, Stethoscope, Quote, Banknote, CreditCard, Award, Users,
  CheckCircle2, Mail, MapPin, Send, ArrowUp); forms = client-side zod
  validation with inline errors + success panels (no backend); slider =
  index state + dot navigation; dark mode class-based on
  `document.documentElement`, light-first, persisted to localStorage.

Cura lives in `apps/cura` and uses shared components from
`packages/ui` (Button, ButtonLink, Badge, Card, cn).

## Requirements

### Requirement: Top info bar

The system SHALL render a dark blue utility bar above the navbar with
phone, hours, and an emergency hotline.

#### Scenario: Info bar content

- **GIVEN** the Cura page is rendered
- **WHEN** the page loads
- **THEN** the top bar SHALL show the phone number "(555) 123-4567"
  with a phone icon and the hours "Mon-Fri: 8:00 AM - 6:00 PM" with a
  clock icon on the left
- **AND** the top bar SHALL show "Emergency: (555) 911-0000" with a
  warning icon on the right
- **AND** the top bar SHALL have a dark blue background
  (`bg-primary-900`)

### Requirement: Navigation bar

The system SHALL render a sticky white navigation bar with the site
name "Cura", anchor links to the page's sections, a "Book Appointment"
CTA, a dark-mode toggle, and a mobile menu.

#### Scenario: Navbar content

- **GIVEN** the Cura page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Cura" with a
  medical-cross icon and the tagline "Healthcare Center"
- **AND** the navbar SHALL show links to Home, Services, Doctors,
  About, and Contact
- **AND** the navbar SHALL show a blue "Book Appointment" button
  (desktop and mobile) and a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root
  element
- **AND** the toggle SHALL reflect the current mode (Moon when light,
  Sun when dark)
- **AND** the choice SHALL persist across reloads (key `cura-dark`)

#### Scenario: Mobile menu

- **GIVEN** the page is rendered at a narrow viewport
- **WHEN** the user presses the mobile menu button
- **THEN** the mobile navigation menu SHALL expand and the button
  SHALL reflect the expanded state via `aria-expanded`
- **AND** pressing Escape SHALL close the menu
- **AND** activating a mobile link or the mobile CTA SHALL close the
  menu

### Requirement: Hero section

The system SHALL render a light hero with a trust badge, a
blue-accented headline, a blurb, two CTA buttons, a trust row, and a
doctor photo with two floating cards.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain a pill badge with a clock icon reading
  "Trusted by 100,000+ Patients"
- **AND** a level-1 heading "Your Health Is Our Top Priority" whose
  last line ("Top Priority") uses the blue accent treatment
- **AND** the blurb "Experience compassionate, patient-centered
  healthcare with our team of expert physicians and state-of-the-art
  facilities."

#### Scenario: Hero CTAs

- **GIVEN** the hero is displayed
- **WHEN** the user inspects the hero actions
- **THEN** it SHALL show a solid blue "Book Appointment" link to
  `#booking` and an outlined rose "Emergency Line" link with a phone
  icon to `tel:+155****0000`

#### Scenario: Trust row

- **GIVEN** the hero is displayed
- **WHEN** the user inspects the trust indicators
- **THEN** it SHALL show three doctor avatars with "50+ Doctors Board
  Certified"
- **AND** five amber stars labelled "4.9 out of 5 stars" with "4.9/5
  Rating" and "2,500+ Reviews"

#### Scenario: Floating cards

- **GIVEN** the hero is displayed
- **WHEN** the user inspects the photo column
- **THEN** a floating card SHALL show a clock icon with "24/7" and
  "Emergency Care"
- **AND** a second floating card SHALL show a green checkmark circle
  with "25+" and "Years Experience"

### Requirement: Slider strip

The system SHALL render a pale-green carousel strip with dot
navigation between the hero and the Services section.

#### Scenario: Carousel navigation

- **GIVEN** the slider strip is displayed
- **WHEN** the page loads
- **THEN** the strip SHALL show the first slide ("We Accept Most
  Major Insurance Plans") with 4 dot indicators beneath it
- **WHEN** the user activates a dot indicator
- **THEN** the visible slide SHALL change to match the selected dot
  and the active dot SHALL carry `aria-current="true"`

### Requirement: Services section

The system SHALL render a Services section with a badge, heading,
description, and six service cards.

#### Scenario: Section header

- **GIVEN** the page is rendered
- **WHEN** the Services section is displayed
- **THEN** it SHALL contain a pale-blue pill badge "Our Services"
- **AND** a heading "Our Medical Services"
- **AND** a description beginning "Comprehensive healthcare services
  delivered by expert physicians…"

#### Scenario: Service cards

- **GIVEN** the Services section is displayed
- **WHEN** the user inspects the card grid
- **THEN** it SHALL show six service cards, each with an icon, a
  title, and a short description
- **AND** the titles SHALL be Online Appointment Booking, Expert
  Doctor Profiles, Comprehensive Medical Services, 24/7 Emergency
  Hotline, Patient Success Stories, and Insurance & Payments

### Requirement: Doctors section

The system SHALL render a Doctors section with doctor profile cards.

#### Scenario: Doctor cards

- **GIVEN** the page is rendered
- **WHEN** the Doctors section is displayed
- **THEN** it SHALL contain the heading "Meet Our Doctors"
- **AND** it SHALL show four doctor cards, each with a seeded photo,
  a name, a specialty, and a credentials badge

### Requirement: Appointment booking

The system SHALL render an appointment booking form with department
selection and inline validation.

#### Scenario: Booking form fields

- **GIVEN** the page is rendered
- **WHEN** the booking section is displayed
- **THEN** the form SHALL include fields for Full Name, Email, Phone,
  Department (select), Preferred Date, and Message
- **AND** a "Book Appointment" submit button

#### Scenario: Booking validation

- **GIVEN** the booking form is displayed
- **WHEN** the user submits with an invalid or missing name, email, or
  department
- **THEN** the form SHALL show the per-field errors "Please enter your
  full name", "Please enter a valid email", and "Please choose a
  department" and SHALL NOT submit

#### Scenario: Booking success

- **GIVEN** the booking form is displayed
- **WHEN** the user submits a valid booking
- **THEN** the form SHALL be replaced by a confirmation panel with the
  heading "Appointment Request Received" and a personalized message

#### Scenario: Error clears on correction

- **GIVEN** a per-field error is shown
- **WHEN** the user types into that field
- **THEN** the field's error message SHALL disappear immediately

### Requirement: Emergency contact section

The system SHALL render an emergency contact band with a hotline.

#### Scenario: Emergency band content

- **GIVEN** the page is rendered
- **WHEN** the emergency section is displayed
- **THEN** it SHALL show the heading "24/7 Emergency Care" and the
  hotline number "(555) 911-0000"
- **AND** it SHALL include a "Call Emergency Line" CTA linking to
  `tel:+155****0000`

### Requirement: Testimonials section

The system SHALL render a patient testimonials section with quote
cards.

#### Scenario: Testimonial cards

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL contain the heading "What Our Patients Say"
- **AND** it SHALL show three testimonial cards, each with a quote, a
  patient name, a treatment badge, and a 5-star row
- **AND** all quotes SHALL reference the Cura brand consistently

### Requirement: Insurance and payment section

The system SHALL render an insurance and payment information section.

#### Scenario: Insurance content

- **GIVEN** the page is rendered
- **WHEN** the insurance section is displayed
- **THEN** it SHALL show the heading "We Work With Your Insurance"
  and the six accepted plans (Aetna, Blue Cross Blue Shield, Cigna,
  UnitedHealthcare, Medicare, Medicaid)
- **AND** it SHALL show the payment methods "Credit & Debit Cards"
  and "HSA / FSA Accepted" plus a billing-support paragraph

### Requirement: About section

The system SHALL render an About section with a clinic story and a
stats row.

#### Scenario: About content

- **GIVEN** the page is rendered
- **WHEN** the About section is displayed
- **THEN** it SHALL contain the heading "About Cura" and a short
  clinic-story paragraph
- **AND** a stats row with the metrics 25+ Years Experience, 50+
  Doctors Board Certified, 100,000+ Patients Treated, and 4.9/5
  Patient Rating

### Requirement: Contact section

The system SHALL render a contact section with a message form and
contact details.

#### Scenario: Contact form

- **GIVEN** the page is rendered
- **WHEN** the Contact section is displayed
- **THEN** it SHALL show Full Name, Email, Phone, and Message fields
  with a "Send Message" button
- **AND** it SHALL show contact details: phone "(555) 123-4567",
  email `hello@curacare.example`, address "123 Wellness Avenue,
  Springfield", and opening hours

#### Scenario: Form validation

- **GIVEN** the contact form is displayed
- **WHEN** the user submits with an invalid or missing name, email, or
  message
- **THEN** the form SHALL show the per-field errors and SHALL NOT
  submit

#### Scenario: Contact success

- **GIVEN** the contact form is displayed
- **WHEN** the user submits valid values
- **THEN** the form SHALL be replaced by a confirmation panel with the
  heading "Message Sent" and a personalized message

### Requirement: Footer

The system SHALL render a footer with brand info, quick links,
contact columns, and a bottom bar.

#### Scenario: Footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show the site name "Cura", a short blurb, and
  quick links to Services, Doctors, About, and Contact
- **AND** it SHALL show phone, address, and hours contact rows plus
  an Emergency Hotline column with a rose hotline button
- **AND** the bottom bar SHALL show "© 2026 Cura. All rights
  reserved." plus Privacy Policy and Terms of Service links

### Requirement: Accessibility and extras

The system SHALL include a skip-to-content link, a back-to-top
button, and a cookie banner.

#### Scenario: Skip link

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** a "Skip to content" link SHALL be the first focusable
  element and SHALL target `#main`

#### Scenario: Back to top

- **GIVEN** the page is scrolled down
- **WHEN** the user presses the back-to-top button
- **THEN** the page SHALL scroll to the top and the button SHALL be
  hidden at the top and visible past 300 px

#### Scenario: Cookie banner

- **GIVEN** the page is rendered without a stored consent choice
- **WHEN** the user presses "Accept All" or "Decline"
- **THEN** the banner SHALL dismiss and the choice SHALL persist
  (key `cura-cookie-consent`)

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that
publishes this template — with a visible link to
`https://www.componentdock.com/` in the site footer. The credit is
chrome, not source content: it SHALL NOT change the footer's own
layout or copy beyond the credit line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is
  `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no
file under `apps/cura/` may contain "ColorLib"/"Colorlib", a
colorlib.com URL, or the source template's name — code, comments, CSS,
markup, metadata and filenames included. Provenance lives only in this
spec, `TEMPLATES.md` and the commit text; where the source paints its
own credit line, the recreation SHALL credit Component Dock
(`https://www.componentdock.com/`) instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every non-test file under `apps/cura/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the footer credit SHALL link to
  `https://www.componentdock.com/`

## Next.js port deltas

Documented deltas of this App-Router port vs the React twin
(`/root/free-react-templates/apps/cura`):

1. `document.title = 'Cura — Healthcare Center'` effect → the
   `metadata` export in `src/app/layout.tsx` (static export has no
   runtime title effect); asserted in `layout.test.tsx`.
2. The twin's unguarded `window.localStorage` `useState` reads
   (Navbar `cura-dark` — light is the DEFAULT, so the guard reads
   `typeof window !== 'undefined' && getItem(DARK_KEY) === '1'`;
   CookieConsent `cura-cookie-consent` — `typeof window !==
'undefined' && getItem(...) !== 'accepted'`) → guarded reads
   (static-export prerender runs in Node where `window` does not
   exist). The twin's `useEffect` already wrote the stored value on
   mount, so first paint keeps the light default exactly.
3. `App.tsx` / `main.tsx` / `index.html` → `src/app/page.tsx` +
   `src/app/layout.tsx` (the twin HAS a skip link and `main#main` —
   both kept 1:1); the Google Fonts `<link>`s and the twin's
   pre-hydration dark-mode `<script>` (adds `.dark` only when
   `cura-dark` is `'1'`) move into the layout `<head>`; the
   title/description live in `metadata`.
4. `src/index.css` → `src/app/globals.css` with the Tailwind v4
   `@source` lines (app root + `packages/ui/src`); the `@theme`
   scales (primary blue, accent rose, success green, Inter
   `--font-sans`) and `@custom-variant dark` port unchanged.
5. ui package renamed `@free-react-templates/ui` →
   `@free-nextjs-templates/ui`.
6. zod v4: `result.error.flatten().fieldErrors` →
   `z.flattenError(result.error).fieldErrors` (repo pattern,
   `apps/canter` / `apps/movere`); `z.string().email(...)` unchanged.
7. `'use client'` on exactly 7 components (Navbar, Slider, Booking,
   Contact, CookieConsent, BackToTop, Reveal) — TopBar, Hero,
   Services, Doctors, Emergency, Testimonials, Insurance, About and
   Footer stay server components (the page imports the client
   `Reveal` around Testimonials, a legal server→client boundary).
8. No `next/navigation` / `next/link` — all navigation is plain
   anchors (`#booking`, `tel:`, `mailto:`, …), matching the twin.
9. `App.test.tsx` → `page.test.tsx` + `layout.test.tsx` (title
   asserted via `metadata`); test-only — `Reveal`'s delay asserted on
   the inline `style.transitionDelay` (`'200ms'`, jsdom normalizes
   `200ms` → `0.2s`), the `MockIntersectionObserver` methods take no
   unused parameters (repo eslint rule), and `page.test.tsx` clears
   `localStorage` + the root `.dark` class per render for
   determinism; `src/test/setup.ts` = jest-dom + the twin's
   in-memory Storage polyfill.

## Verification checklist

- [x] `npx openspec validate --specs` passes for `template-cura`
- [x] TDD: tests written before components, one `describe` per
      component, scenario `it` blocks mirroring the spec scenarios
- [x] `bash scripts/verify-app.sh cura` passes (typecheck + lint +
      100% coverage tests + static-export build)
- [x] Fidelity: section order 1:1 with the twin; brand tokens from
      this spec (primary blue scale, accent rose scale, success green
      scale, Inter font, `rounded-lg`–`rounded-3xl` shapes) in
      `@theme`
- [x] Light-first: `.dark` off by default matches the twin, persisted
      via `cura-dark`
- [x] Images are picsum placeholders (never copied assets); icons
      from lucide-react
- [x] Testimonial quotes branded Cura consistently
- [x] Footer credits Component Dock with a link to
      https://www.componentdock.com/
- [x] No references to ColorLib (name, domain or URL) in any app file
      or filename — provenance stays in this spec, TEMPLATES.md and
      the commit
- [x] Top info bar — phone, hours, and emergency hotline on a dark
      blue strip
- [x] Navigation bar — the navbar SHALL show the site name "Cura"
      and links to Home, Services, Doctors, About, and Contact
- [x] Hero section — pill badge, H1 "Your Health Is Our Top
      Priority", 2 CTAs, trust row, 2 floating cards
- [x] Slider strip — 4 slides with dot navigation
- [x] Services section — heading "Our Medical Services" + 6 cards
- [x] Doctors section — heading "Meet Our Doctors" + 4 cards
- [x] Appointment booking — 6-field form with validation + success
- [x] Emergency contact section — heading + hotline + call CTA
- [x] Testimonials section — heading + 3 quote cards
- [x] Insurance and payment section — 6 plans + payment methods
- [x] About section — story + 4 stats
- [x] Contact section — 4 info cards + validated form + success
- [x] Footer — brand, quick links, contact columns, copyright bar
- [x] Accessibility and extras — skip link, back-to-top, cookie
      banner
- [x] Component Dock attribution — the footer links
      https://www.componentdock.com/
- [x] No source-site references anywhere under `apps/cura/`
