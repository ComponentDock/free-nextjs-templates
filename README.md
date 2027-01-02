# free-nextjs-templates

A **monorepo** of free, ready-to-use Next.js website templates. Each template is
a production-ready starting point built with the App Router and static export.

## Stack (always latest)

| Layer         | Technology                               |
| ------------- | ---------------------------------------- |
| **Framework** | Next.js (App Router, `output: 'export'`) |
| **UI**        | React                                    |
| **Styling**   | Tailwind CSS v4                          |
| **Language**  | TypeScript (strict)                      |

## Structure

```
free-nextjs-templates/
├── apps/                  # One template per folder (see TEMPLATES.md)
│   └── expando/           # Reference template: Expanda (dashboard accordion)
├── packages/
│   └── ui/                # Shared UI components (Button, ButtonLink, Card, Badge, cn)
├── docs/                  # replication, conventions, verification
├── openspec/              # Spec-first workflow: specs/template-<name>/spec.md
├── TEMPLATES.md           # Full ColorLib backlog as a checklist
├── PIPELINE.md            # Run state: iteration, current template, gates, backlog
├── package.json           # npm workspaces root
└── tsconfig.base.json     # Shared strict TypeScript config
```

> **One app per template:** every template lives in its own folder under `apps/`,
> named after the template (e.g. `apps/aurora` for the Aurora template) — a NEW
> name, never the ColorLib source name.

## Getting started

```bash
npm install
npm run dev --workspace @free-nextjs-templates/expando  # start one template
npm run build        # typecheck + static-export build for every workspace
npm run typecheck    # tsc --noEmit (repo-wide)
npm run lint         # eslint .
npm run test:coverage  # vitest run with 100% coverage thresholds
```

Per-app gate: `bash scripts/verify-app.sh <app>` (see `docs/verification.md`).

## AI-assisted development

This repo is optimized for AI-driven development. **Start at [`AGENTS.md`](./AGENTS.md)**
— it is the binding contract for AI agents (read docs first, spec-first, TDD,
verification gates, self-review). Supporting docs:

1. [`docs/replication.md`](./docs/replication.md) — how to recreate a design faithfully
2. [`docs/conventions.md`](./docs/conventions.md) — structure, naming, patterns
3. [`docs/verification.md`](./docs/verification.md) — gates, coverage, FAST_MODE

## Status

- **Checklist:** 316 / 2928 marked in `TEMPLATES.md` (731 checked lines — `Consultingbiz`
  is listed in the Bootstrap, Business and Consulting categories
  `Consulting`
  is listed in the Bootstrap, Business and Consulting categories
  `Confer`
  is listed in the Bootstrap, Business and Event categories
  `Comodo`
  is listed in the Bootstrap, Gaming and Landing Page categories
  `Dogger`
  is listed in the Animal and One Page categories
  `Doglife`
  is listed in the Animal, Business and One Page categories
  `Farmie`
  is listed in the Animal and Business categories
  `Horse Club`
  is listed in the Animal and Business categories
  `Leopet`
  is listed in the Animal and Bootstrap categories
  `Pawpal`
  is listed in the Animal, Astro and Tailwind Css categories
  `Petsitting`
  is listed in the Animal and Bootstrap 5 categories
  `Petvet`
  is listed in the Animal and Business categories
  `Appli`
  is listed in the App Landing Page, Bootstrap and Landing Page categories
  `Appru`
  is listed in the App Landing Page, Bootstrap and Startup categories
  `Apps`
  is listed in the App Landing Page and Landing Page categories
  `Appson`
  is listed in the App Landing Page and One Page categories
  `Appy`
  is listed in the App Landing Page, Bootstrap and Business categories
  `Bold`
  is listed in the App Landing Page and Landing Page categories
  `Bulkapp`
  is listed in the App Landing Page, Bootstrap and Landing Page categories
  `Chimper`
  is listed in the App Landing Page, Business and Landing Page categories
  `Colid`
  is listed in the App Landing Page, Business, Creative and Landing Page categories
  `Crafted`
  is listed in the App Landing Page, Business and Landing Page categories
  `Ecobit`
  is listed in the App Landing Page and Business categories
  `Favison`
  is listed in the App Landing Page, Bootstrap and Business categories
  `Gaas`
  is listed in the App Landing Page, Bootstrap, Business and Landing Page categories
  `Itkol`
  is listed in the App Landing Page, Business and Landing Page categories
  `Landing Page Wordpress Themes`
  is listed in the App Landing Page, Bootstrap, Business, Landing Page and One Page categories
  `Massive`
  is listed in the App Landing Page and One Page categories
  `Mosh`
  is listed in the App Landing Page, Bootstrap, Business, Landing Page and Startup categories
  `Nexus`
  is listed in the App Landing Page, Bootstrap and Landing Page categories
  `One Page Wordpress Themes`
  is listed in the App Landing Page, Landing Page, One Page and Startup categories
  `Prantokon`
  is listed in the App Landing Page, Bootstrap, Landing Page and One Page categories
  `Racks`
  is listed in the App Landing Page, Bootstrap, Business and Startup categories
  `Raptor`
  is listed in the App Landing Page, Bootstrap, Landing Page and Web Hosting categories
  `Sasu`
  is listed in the App Landing Page and Business categories
  `Sierra`
  is listed in the App Landing Page, Bootstrap, Business, Landing Page and Startup categories
  `Standout`
  is listed in the App Landing Page and Business categories
  `Susan`
  is listed in the App Landing Page and Landing Page categories
  `Transcend`
  is listed in the App Landing Page, Business, Landing Page, One Page and Portfolio categories
  `Unapp`
  is listed in the App Landing Page, Bootstrap, Landing Page and One Page categories
  `Webapp`
  is listed in the App Landing Page and One Page categories
  `Wordpress App Themes`
  is listed in the App Landing Page, Bootstrap, Landing Page, One Page, Seo and Startup categories
  `Zeedapp`
  is listed in the App Landing Page, Bootstrap, Landing Page and One Page categories
  `Ararat`
  is listed in the Architects and Business categories
  `Arcade`
  is listed in the Architects, Business and Construction categories
  `Archi`
  is listed in the Architects and Interior Design categories
  `Architect`
  is listed in the Architects and Construction categories
  `Archlab`
  is listed in the Architects and Construction categories
  `Arclabs`
  is listed in the Architects, Bootstrap and Business categories
  `Belara`
  is listed in the Architects, Bootstrap 5 and Interior Design categories
  `Constructed`
  is listed in the Architects and Bootstrap 5 categories
  `Construction`
  is listed in the Architects and Construction categories
  `Dreamrs`
  is listed in the Architects, Interior Design and Real Estate categories
  `Heaven`
  is listed in the Architects, Bootstrap, Business and Interior Design categories
  `Interior`
  is listed in the Architects and Interior Design categories
  `Interior Design`
  is listed in the Architects, Business and Interior Design categories
  `Kd`
  is listed in the Architects, Business and Interior Design categories
  `Layal`
  is listed in the Architects and Creative categories
  `Loaft`
  is listed in the Architects and Interior Design categories
  `Marga`
  is listed in the Architects, Bootstrap and Business categories
  `Maxitechture`
  is listed in the Architects, Business and Landing Page categories
  `Mosaic`
  is listed in the Architects, Business and Interior Design categories
  `Reshape`
  is listed in the Architects and Interior Design categories
  `Sparsh`
  is listed in the Architects and Interior Design categories
  `Square`
  is listed in the Architects, Business, Interior Design and One Page categories
  `Tough`
  is listed in the Architects, Interior Design and Portfolio categories
  `Woodrox`
  is listed in the Architects and Interior Design categories
  `Academix`
  is listed in the Astro, Education and Tailwind Css categories
  `Agentforge`
  is listed in the Astro, Startup and Tailwind Css categories
  `Ai Summit`
  is listed in the Astro, Event and Tailwind Css categories
  `Alex Rivera`
  is listed in the Astro, Portfolio and Tailwind Css categories
  `Apiforge`
  is listed in the Astro, Startup and Tailwind Css categories
  `Atelier`
  is listed in the Astro, Portfolio and Tailwind Css categories
  `Barberkraft`
  is listed in the Astro, Beauty and Tailwind Css categories
  `Brewhouse`
  is listed in the Astro, Food Drinks and Tailwind Css categories
  `Brightsmile`
  is listed in the Astro, Dentist and Tailwind Css categories
  `Buildcraft`
  is listed in the Astro, Construction and Tailwind Css categories
  `Cloudnest`
  is listed in the Astro, Tailwind Css and Web Hosting categories
  `Creativex 3`
  is listed in the Astro, Creative and Tailwind Css categories
  `Elena Voss`
  is listed in the Astro, Photography and Tailwind Css categories
  `Estatehub`
  is listed in the Astro, Real Estate and Tailwind Css categories
  `Eventor`
  is listed in the Astro, Event and Tailwind Css categories
  `Faithcommunity`
  is listed in the Astro, Church and Tailwind Css categories
  `Financeflow`
  is listed in the Astro, Finance and Tailwind Css categories
  `Flavor 6`
  is listed in the Astro, Food Drinks and Tailwind Css categories
  `Forever Always`
  is listed in the Astro, Tailwind Css and Wedding categories
  `Hirehub`
  is listed in the Astro, Business and Tailwind Css categories
  `Hopefoundation`
  is listed in the Astro, Charity and Tailwind Css categories
  `Hopehand`
  is listed in the Astro, Charity and Tailwind Css categories
  `Investpro`
  is listed in the Astro, Finance and Tailwind Css categories
  `Ironforge`
  is listed in the Astro, Health Fitness and Tailwind Css categories
  `Launchpad`
  is listed in the Astro, Startup and Tailwind Css categories
  `Learnhub`
  is listed in the Astro, Education and Tailwind Css categories
  `Legaledge 2`
  is listed in the Astro, Business and Tailwind Css categories
  `Logitrans`
  is listed in the Astro, Business and Tailwind Css categories
  `Neuralflow`
  is listed in the Astro, Startup and Tailwind Css categories
  `Pipelineiq`
  is listed in the Astro, Startup and Tailwind Css categories
  `Saasify`
  is listed in the Astro and Tailwind Css categories
  `Serenite`
  is listed in the Astro, Beauty and Tailwind Css categories
  `Serenity`
  is listed in the Astro, Tailwind Css and Travel categories
  `Shieldguard`
  is listed in the Astro, Finance and Tailwind Css categories
  `Shieldnet`
  is listed in the Astro, Business and Tailwind Css categories
  `Shopper`
  is listed in the Astro, Ecommerce and Tailwind Css categories
  `Solarshift`
  is listed in the Astro, Business and Tailwind Css categories
  `Solestyle`
  is listed in the Astro, Ecommerce and Tailwind Css categories
  `Sparkleclean`
  is listed in the Astro, Business and Tailwind Css categories
  `Swiftmove`
  is listed in the Astro, Tailwind Css and Transportation categories
  `The Grand Azure`
  is listed in the Astro, Hotel and Tailwind Css categories
  `The Hustle Hour`
  is listed in the Astro, Magazine and Tailwind Css categories
  `Vitality`
  is listed in the Astro, Health Fitness and Tailwind Css categories
  `Wanderlust`
  is listed in the Astro, Tailwind Css and Travel categories
  `Wealthwise`
  is listed in the Astro, Finance and Tailwind Css categories
  `Workhub`
  is listed in the Astro, Business and Tailwind Css categories
  `Youthconnect`
  is listed in the Astro, Business and Tailwind Css categories
  `Automotive`
  is listed in the Automotive and Business categories
  `Autorepair`
  is listed in the Automotive, Business and Transportation categories
  `Autoroad`
  is listed in the Automotive, Business and Transportation categories
  `Carbook`
  is listed in the Automotive and Transportation categories
  `Carepair`
  is listed in the Automotive and Bootstrap 5 categories
  `Carrent`
  is listed in the Automotive, Business and Transportation categories
  `Dreams`
  is listed in the Automotive, Bootstrap and Business categories
  `Hvac`
  is listed in the Automotive and Business categories
  `Barber`
  is listed in the Barber and Landing Page categories
  `Barberz`
  is listed in the Barber and Business categories
  `Barcut`
  is listed in the Barber and Beauty categories
  `Diva`
  is listed in the Barber, Beauty, Business and Health Fitness categories
  `Haircare`
  is listed in the Barber, Beauty and Business categories
  `Hairsal`
  is listed in the Barber, Beauty and Business categories
  `Hipstyle`
  is listed in the Barber, Bootstrap, Business and Portfolio categories
  `Narosundar`
  is listed in the Barber and Bootstrap 5 categories
  `Pretty`
  is listed in the Barber, Beauty and Business categories
  `Remake`
  is listed in the Barber, Beauty and Bootstrap categories
  `The Barber`
  is listed in the Barber, Bootstrap and Business categories
  `Aesthetic`
  is listed in the Beauty and Medical categories
  `Akame`
  is listed in the Beauty, Creative and Fashion categories
  `Camille`
  is listed in the Beauty and Business categories
  `Divisima`
  is listed in the Beauty, Ecommerce and Fashion categories
  `Energen`
  is listed in the Beauty, Bootstrap and Business categories
  `Erase`
  is listed in the Beauty, Fashion and Magazine categories
  `Instylr`
  is listed in the Beauty and Fashion categories
  `Kayelux`
  is listed in the Beauty, Bootstrap 5 and Business categories
  `Makeupartist`
  is listed in the Beauty and Ecommerce categories
  `Medical Wordpress Themes`
  is listed in the Beauty, Health Fitness and Medical categories
  `Modelo`
  is listed in the Beauty, Business and Fashion categories
  `Modist`
  is listed in the Beauty, Ecommerce and Fashion categories
  `Muscle`
  is listed in the Beauty, Bootstrap and Health Fitness categories
  `Shopmax`
  is listed in the Beauty, Ecommerce and Fashion categories
  `Stylistic`
  is listed in the Beauty, Business and Fashion categories
  `Topmodel`
  is listed in the Beauty, Bootstrap, Business and Fashion categories
  `Wellspa`
  is listed in the Beauty, Bootstrap, Business and Health Fitness categories
  `Wordpress Wedding Themes`
  is listed in the Beauty and Wedding categories
  `Yogalax`
  is listed in the Beauty, Fashion and Health Fitness categories
  `Andrea`
  is listed in the Blog, Bootstrap and Fashion categories
  `Avision`
  is listed in the Blog, Bootstrap and Magazine categories
  `Axole`
  is listed in the Blog, Bootstrap 5 and Personal categories
  `Blanca`
  is listed in the Blog and Portfolio categories
  `Blog Wordpress Themes`
  is listed in the Blog, Bootstrap, Fashion, Food Drinks and Photography categories
  `Bona`
  is listed in the Blog and Creative categories
  `Bueno`
  is listed in the Blog and Startup categories
  `Callie`
  is listed in the Blog, Bootstrap and Fashion categories
  `Daren`
  is listed in the Blog and Bootstrap categories
  `Droppler`
  is listed in the Blog and Photography categories
  `Eden`
  is listed in the Blog, Bootstrap and Magazine categories
  `Ednews`
  is listed in the Blog and Bootstrap categories
  `Endgam`
  is listed in the Blog and Gaming categories
  `Explore`
  is listed in the Blog, Bootstrap and Personal categories
  `Fantasy`
  is listed in the Blog and Travel categories
  `Fantom`
  is listed in the Blog and Fashion categories
  `Foodeiblog`
  is listed in the Blog and Food Drinks categories
  `Ionize`
  is listed in the Blog and Fashion categories
  `Juli`
  is listed in the Blog and Personal categories
  `Katt`
  is listed in the Blog, Creative and Portfolio categories
  `Lifeleck`
  is listed in the Blog and Bootstrap categories
  `Magazine`
  is listed in the Blog and Magazine categories
  `Magdesign`
  is listed in the Blog, Bootstrap 5 and Magazine categories
  `Meranda`
  is listed in the Blog and Magazine categories
  `Miniblog`
  is listed in the Blog, Bootstrap and Business categories
  `Newsbit`
  is listed in the Blog and Magazine categories
  `Newsflex`
  is listed in the Blog and Magazine categories
  `Opium`
  is listed in the Blog, Fashion and Personal categories
  `Personal Wordpress Themes`
  is listed in the Blog, Creative, Personal, Portfolio and Seo categories
  `Philosophy`
  is listed in the Blog, Fashion, Personal and Travel categories
  `Quitelight`
  is listed in the Blog, Bootstrap and Magazine categories
  `Revive`
  is listed in the Blog and Magazine categories
  `Ruft`
  is listed in the Blog, Bootstrap and Travel categories
  `Sensive`
  is listed in the Blog and Magazine categories
  `Shout`
  is listed in the Blog and Fashion categories
  `Stories`
  is listed in the Blog and Bootstrap categories
  `Stuff`
  is listed in the Blog, Bootstrap and Magazine categories
  `Sunzine`
  is listed in the Blog, Gallery, Photography and Portfolio categories
  `Suppablog`
  is listed in the Blog, Creative and Personal categories
  `Videomag`
  is listed in the Blog and Magazine categories
  `Vizew`
  is listed in the Blog and Magazine categories
  `Webmag`
  is listed in the Blog and Magazine categories
  `World`
  is listed in the Blog, Bootstrap and Magazine categories
  `Yummy`
  is listed in the Blog, Creative and Photography categories
  `Yummy 2`
  is listed in the Blog, Business and Food Drinks categories
  `Nova`
  is listed in the Bootstrap 5 and Health Fitness categories
  `Flatter`
  is listed in the Business and Food Drinks categories
  `Sogo`
  is listed in the Hotel and Travel categories
  `Villa`
  is listed in the Hotel and Travel categories
  `Orbit`
  is listed in the One Page, Portfolio and Resume categories
  `Academy`
  is listed in the Bootstrap and Education categories
  `Aid`
  is listed in the Bootstrap and Charity categories
  `Allfood`
  is listed in the Bootstrap and Restaurant categories
  `Amor`
  is listed in the Bootstrap and Charity categories
  `Apart`
  is listed in the Bootstrap and Business categories
  `Appetizer`
  is listed in the Bootstrap, Business, Food Drinks and Restaurant categories
  `Approach`
  is listed in the Bootstrap, Business and Interior Design categories
  `Aranoz`
  is listed in the Bootstrap, Business and Ecommerce categories
  `Arcwork`
  is listed in the Bootstrap, Business and Portfolio categories
  `Ashion`
  is listed in the Bootstrap, Ecommerce and Fashion categories
  `Aspiration`
  is listed in the Bootstrap and Charity categories
  `Basketball`
  is listed in the Bootstrap and Sports categories
  `Beko`
  is listed in the Bootstrap and Gaming categories
  `Bhost`
  is listed in the Bootstrap and Web Hosting categories
  `Biznance`
  is listed in the Bootstrap, Business and Finance categories
  `Boto`
  is listed in the Bootstrap and Photography categories
  `Boxe`
  is listed in the Bootstrap, Business and Transportation categories
  `Braxit`
  is listed in the Bootstrap, Construction and Industrial categories
  `Capture 2`
  is listed in the Bootstrap, Photography and Wedding categories
  `Cardboard`
  is listed in the Bootstrap, Business and Portfolio categories
  `Cargo`
  is listed in the Bootstrap, Business, One Page and Transportation categories
  `Cause`
  is listed in the Bootstrap and Charity categories
  `Clark`
  is listed in the Bootstrap, Business, One Page and Portfolio categories
  `Cloud83`
  is listed in the Bootstrap, Landing Page and Web Hosting categories
  `Cloudtemplate`
  is listed in the Bootstrap and Web Hosting categories
  `Courses`
  is listed in the Bootstrap and Education categories
  `Craft`
  is listed in the Bootstrap, Business and Creative categories
  `Creative Agency 2`
  is listed in the Bootstrap, Business and Creative categories
  `Creative Agency 2 2`
  is listed in the Bootstrap, Business and Creative categories
  `Crossfit 2`
  is listed in the Bootstrap and Health Fitness categories

  (`drift`, `orbit`, `expando`, `tears`, `vista`, `blaze`, `cloud`, `flick`, `scarlet`, `lagoon`, `cove`, `nova`, `sky`, `azure`, `slice`, `punch`, `query`, `glitch`, `pop`, `glow`, `diamond`, `furhaven`, `pawcare`, `wagly`, `barkly`, `houndly`, `harvest`, `canter`, `snoutly`, `groomly`, `pawly`, `pawstay`, `vetora`, `vetly`, `flowly`, `velocity`, `knotly`, `rocket`, `hatch`, `closeknit`, `takeoff`, `tandem`, `strive`, `bundle`, `craftora`, `pitchly`, `veranda`, `makerly`, `nodely`, `upswing`, `upleap`, `vantix`, `landing`, `embark`, `appmint`, `motif`, `synapse`, `onepage`, `appdeck`, `verve`, `soar`, `driven`, `blush`, `violet`, `postie`, `showkit`, `chroma`, `blueprint`, `boost`, `wordpressapp`, `zest`, `archon`, `atrium`, `trestle`, `keystone`, `foundry`, `beamline`, `facade`, `masonry`, `abode`, `elevation`, `girder`, `edifice`, `manorly`, `terracotta`, `anvil`, `foyer`, `mint`, `gable`, `truss`, `villa`, `maison`, `lintel`, `cantilever`, `trellis`, `tessera`, `chisel`, `pinnacle`, `facet`, `bastion`, `rafter`, `schola`, `cortex`, `keynote`, `arlo`, `endpoint`, `forma`, `fade`, `mocha`, `dentora`, `parapet`, `stratos`, `kreativ`, `shutter`, `keyhaven`, `podium`, `sanctuary`, `ticker`, `sapor`, `vows`, `jobfield`, `congregate`, `uplift`, `tradewell`, `forgefit`, `blastoff`, `coursely`, `verdict`, `freightly`, `sentient`, `dealflow`, `zenith`, `sooth`, `hush`, `coverly`, `aegis`, `moda`, `helios`, `treadly`, `gleam`, `movere`, `seacliff`, `airwave`, `cura`, `roamly`, `vaultly`, `deskly`, `ignite`, `motorly`, `torquely`, `roadly`, `rently`, `fixly`, `drively`, `gearly`, `clutch`, `clipper`, `crewcut`, `razor`, `shear`, `dapper`, `buzz`, `taper`, `rouge`, `mane`, `tressly`, `snip`, `stylely`, `slick`, `bloom`, `sienna`, `amber`, `locks`, `vitalis`, `gilded`, `peony`, `modish`, `serenity`, `pulp`, `haute`, `terra`, `gloss`, `medora`, `allure`, `couture`, `pump`, `drapely`, `pose`, `catwalk`, `lustre`, `halcyon`, `wedlock`, `shanti`, `memoir`, `feature`, `dispatch`, `inkwell`, `gazette`, `ivory`, `marginalia`, `quill`, `morsel`, `trove`, `savory`, `marlowe`, `chronicle`, `ledger`, `rivulet`, `glossy`, `herald`, `pixelpress`, `nomad`, `roam`, `flamingo`, `feast`, `crumb`, `savor`, `trailhead`, `volt`, `saffron`, `zine`, `tome`, `ochre`, `lede`, `newsprint`, `newswire`, `tidbit`, `antler`, `bullion`, `bulletin`, `glyph`, `journal`, `persona`, `sonder`, `lantern`, `vellum`, `rekindle`, `odyssey`, `sojourn`, `serif`, `clamor`, `fable`, `miscellany`), `aperture`), `scribble`), `montage`), `newsline`), `newsstand`), `typeface`), `parchment`), `atlas`), `zesty`), `umami`), `reservly`), `roomzy`, `roostly`, `stayly`, `ridely`, `triply`, `innly`, `lodgely`, `hostly`, `guestly`, `skyly`, `coastly`, `bookly`, `nestly`, `drivly`, `wingly`, `restly`, `sleeply`, `dozely`, `soarly`, `voyagely`, `innkeep`, `campus`, `succor`, `bistro`, `caritas`, `dwell`, `palate`, `canvas`, `settle`, `ascendly`, `atelier`, `kindred`, `swish`, `arena`, `serverly`, `vantage`, `framely`, `cargoly`, `machina`, `lensly`, `kraft`, `haulage`, `altruist`, `maverick`, `stratus`, `nebuly`, `gambit`, `summit`, `meridian`, `consilio`, `edify`, `forge`, `imagine`, `axiom`, `barbell`).

- **Reference app ported:** `apps/expando` — the working example to copy for
  every later template (see `PIPELINE.md`).
- **Templates ported:** `apps/expando` (bootstrap), `apps/drift` (iteration 2),
  `apps/orbit` (iteration 3), `apps/vista` (iteration 4), `apps/tears`
  (iteration 5), `apps/blaze` (iteration 6), `apps/cloud` (iteration 7),
  `apps/flick` (iteration 8), `apps/scarlet` (iteration 9), `apps/lagoon`
  (iteration 10), `apps/cove` (iteration 11), `apps/nova` (iteration 12),
  `apps/sky` (iteration 13), `apps/azure` (iteration 14), `apps/slice`
  (iteration 15), `apps/punch` (iteration 16), `apps/query` (iteration 17),
  `apps/glitch` (iteration 18), `apps/pop` (iteration 19), `apps/glow`
  (iteration 20), `apps/diamond` (iteration 21), `apps/furhaven`
  (iteration 22), `apps/pawcare` (iteration 23), `apps/wagly` (iteration 24),
  `apps/barkly` (iteration 25), `apps/houndly` (iteration 26), `apps/harvest`
  (iteration 27), `apps/canter` (iteration 28), `apps/snoutly` (iteration 29),
  `apps/groomly` (iteration 30), `apps/pawly` (iteration 31),
  `apps/pawstay` (iteration 32), `apps/vetora` (iteration 33),
  `apps/vetly` (iteration 34), `apps/flowly` (iteration 35),
  `apps/velocity` (iteration 36), `apps/knotly` (iteration 37),
  `apps/rocket` (iteration 38), `apps/hatch` (iteration 39),
  `apps/closeknit` (iteration 40), `apps/takeoff` (iteration 41),
  `apps/tandem` (iteration 42), `apps/strive` (iteration 43),
  `apps/bundle` (iteration 44), `apps/craftora` (iteration 45),
  `apps/pitchly` (iteration 46), `apps/veranda` (iteration 47),
  `apps/makerly` (iteration 48), `apps/nodely` (iteration 49),
  `apps/upswing` (iteration 50), `apps/upleap` (iteration 51),
  `apps/vantix` (iteration 52), `apps/landing` (iteration 53),
  `apps/embark` (iteration 54), `apps/appmint` (iteration 55),
  `apps/motif` (iteration 56), `apps/synapse` (iteration 57),
  `apps/onepage` (iteration 58), `apps/appdeck` (iteration 59),
  `apps/verve` (iteration 60), `apps/soar` (iteration 61),
  `apps/driven` (iteration 62), `apps/blush` (iteration 63),
  `apps/violet` (iteration 64), `apps/postie` (iteration 65),
  `apps/showkit` (iteration 66), `apps/chroma` (iteration 67),
  `apps/blueprint` (iteration 68), `apps/boost` (iteration 69),
  `apps/wordpressapp` (iteration 70), `apps/zest` (iteration 71),
  `apps/archon` (iteration 72), `apps/atrium` (iteration 73),
  `apps/trestle` (iteration 74), `apps/keystone` (iteration 75),
  `apps/foundry` (iteration 76),
  `apps/beamline` (iteration 77), `apps/facade` (iteration 78),
  `apps/masonry` (iteration 79), `apps/abode` (iteration 80),
  `apps/elevation` (iteration 81), `apps/girder` (iteration 82),
  `apps/edifice` (iteration 83), `apps/manorly` (iteration 84),
  `apps/terracotta` (iteration 85), `apps/anvil` (iteration 86),
  `apps/foyer` (iteration 87), `apps/mint` (iteration 88),
  `apps/gable` (iteration 89), `apps/truss` (iteration 90),
  `apps/villa` (iteration 91), `apps/maison` (iteration 92), `apps/lintel`
  (iteration 93), `apps/cantilever` (iteration 94), `apps/trellis`
  (iteration 95), `apps/tessera` (iteration 96), `apps/chisel`
  (iteration 97), `apps/pinnacle` (iteration 98), `apps/facet`
  (iteration 99), `apps/bastion` (iteration 100), `apps/rafter`
  (iteration 101), `apps/schola` (iteration 102), `apps/cortex`
  (iteration 103), `apps/keynote` (iteration 104), `apps/arlo`
  (iteration 105), `apps/endpoint` (iteration 106), `apps/forma`
  (iteration 107), `apps/fade`
  (iteration 108), `apps/mocha`
  (iteration 109), `apps/dentora`
  (iteration 110), `apps/parapet`
  (iteration 111), `apps/stratos`
  (iteration 112), `apps/kreativ`
  (iteration 113), `apps/shutter`
  (iteration 114), `apps/keyhaven`
  (iteration 115), `apps/podium`
  (iteration 116), `apps/sanctuary`
  (iteration 117), `apps/ticker`
  (iteration 118), `apps/sapor`
  (iteration 119), `apps/vows`
  (iteration 120), `apps/jobfield`
  (iteration 121), `apps/congregate`
  (iteration 122), `apps/uplift`
  (iteration 123), `apps/tradewell`
  (iteration 124), `apps/forgefit`
  (iteration 125), `apps/blastoff` (iteration 126),
  `apps/coursely` (iteration 127),
  `apps/verdict` (iteration 128),
  `apps/freightly` (iteration 129),
  `apps/sentient` (iteration 130), `apps/dealflow` (iteration 131),
  `apps/zenith` (iteration 132), `apps/sooth` (iteration 133),
  `apps/hush` (iteration 134),
  `apps/coverly` (iteration 135), `apps/aegis` (iteration 136),
  `apps/moda` (iteration 137), `apps/helios` (iteration 138),
  `apps/treadly` (iteration 139), `apps/gleam` (iteration 140),
  `apps/movere` (iteration 141), `apps/seacliff` (iteration 142),
  `apps/airwave` (iteration 143), `apps/cura` (iteration 144),
  `apps/roamly` (iteration 145), `apps/vaultly` (iteration 146),
  `apps/deskly` (iteration 147), `apps/ignite` (iteration 148),
  `apps/motorly` (iteration 149), `apps/torquely` (iteration 150),
  `apps/roadly` (iteration 151), `apps/rently` (iteration 152),
  `apps/fixly` (iteration 153), `apps/drively` (iteration 154),
  `apps/gearly` (iteration 155), `apps/clutch` (iteration 156),
  `apps/clipper` (iteration 157), `apps/crewcut` (iteration 158),
  `apps/razor` (iteration 159), `apps/shear` (iteration 160),
  `apps/dapper` (iteration 161), `apps/buzz` (iteration 162),
  `apps/taper` (iteration 163), `apps/rouge` (iteration 164),
  `apps/mane` (iteration 165), `apps/tressly` (iteration 166),
  `apps/snip` (iteration 167), `apps/stylely` (iteration 168),
  `apps/slick` (iteration 169), `apps/bloom` (iteration 170),
  `apps/sienna` (iteration 171), `apps/amber` (iteration 172),
  `apps/locks` (iteration 173), `apps/vitalis` (iteration 174),
  `apps/gilded` (iteration 175), `apps/peony` (iteration 176),
  `apps/modish` (iteration 177), `apps/serenity` (iteration 178),
  `apps/pulp` (iteration 179),
  `apps/haute` (iteration 180), `apps/terra` (iteration 181),
  `apps/gloss` (iteration 182), `apps/medora` (iteration 183), `apps/allure` (iteration 184),
  `apps/couture` (iteration 185), `apps/pump` (iteration 186), `apps/drapely`
  (iteration 187), `apps/pose`
  (iteration 188), `apps/catwalk`
  (iteration 189), `apps/lustre`
  (iteration 190), `apps/halcyon`
  (iteration 191), `apps/wedlock`
  (iteration 192), `apps/shanti`
  (iteration 193), `apps/memoir`
  (iteration 194), `apps/feature`
  (iteration 195), `apps/dispatch`
  (iteration 196), `apps/inkwell`
  (iteration 197), `apps/gazette`
  (iteration 198), `apps/ivory`
  (iteration 199), `apps/marginalia`
  (iteration 200), `apps/quill`
  (iteration 201), `apps/morsel`
  (iteration 202), `apps/trove`
  (iteration 203), `apps/savory`
  (iteration 204), `apps/marlowe`
  (iteration 205), `apps/chronicle`
  (iteration 206), `apps/ledger`
  (iteration 207), `apps/rivulet`
  (iteration 208), `apps/glossy`
  (iteration 209), `apps/herald`
  (iteration 210), `apps/pixelpress`
  (iteration 211), `apps/nomad`
  (iteration 212), `apps/roam`
  (iteration 213), `apps/flamingo`
  (iteration 214), `apps/feast`
  (iteration 215), `apps/crumb`
  (iteration 216), `apps/savor`
  (iteration 217), `apps/trailhead`
  (iteration 218), `apps/volt`
  (iteration 219), `apps/saffron`
  (iteration 220), `apps/zine`
  (iteration 221), `apps/tome`
  (iteration 222), `apps/ochre`
  (iteration 223), `apps/lede`
  (iteration 224), `apps/newsprint`
  (iteration 225), `apps/newswire`
  (iteration 226), `apps/tidbit`
  (iteration 227), `apps/antler`
  (iteration 228), `apps/bullion`
  (iteration 229), `apps/bulletin`
  (iteration 230), `apps/glyph`
  (iteration 231), `apps/journal`
  (iteration 232), `apps/persona`
  (iteration 233), `apps/sonder`
  (iteration 234), `apps/lantern`
  (iteration 235), `apps/vellum`
  (iteration 236), `apps/rekindle`
  (iteration 237), `apps/odyssey`
  (iteration 238), `apps/sojourn`
  (iteration 239), `apps/serif`
  (iteration 240), `apps/clamor`
  (iteration 241), `apps/fable`
  (iteration 242), `apps/miscellany`
  (iteration 243), `apps/aperture`
  (iteration 244), `apps/scribble`
  (iteration 245), `apps/montage`
  (iteration 246), `apps/newsline`
  (iteration 247), `apps/newsstand`
  (iteration 248), `apps/typeface`
  (iteration 249), `apps/parchment`
  (iteration 250), `apps/atlas`
  (iteration 251), `apps/zesty`
  (iteration 252), `apps/umami`
  (iteration 253), `apps/reservly`
  (iteration 254), `apps/roomzy`
  (iteration 255), `apps/roostly`
  (iteration 256), `apps/stayly`
  (iteration 257), `apps/ridely`
  (iteration 258), `apps/triply`
  (iteration 259), `apps/innly`
  (iteration 260), `apps/lodgely`
  (iteration 261), `apps/hostly`
  (iteration 262), `apps/guestly` (iteration 263), `apps/skyly`
  (iteration 264), `apps/coastly`
  (iteration 265), `apps/bookly`
  (iteration 266), `apps/nestly`
  (iteration 267), `apps/drivly`
  (iteration 268), `apps/wingly`
  (iteration 269), `apps/restly`
  (iteration 270), `apps/sleeply`
  (iteration 271), `apps/dozely`
  (iteration 272), `apps/soarly`
  (iteration 273), `apps/voyagely`
  (iteration 274), `apps/innkeep`
  (iteration 275), `apps/campus`
  (iteration 276), `apps/succor`
  (iteration 277), `apps/bistro`
  (iteration 278), `apps/caritas`
  (iteration 279), `apps/dwell`
  (iteration 280), `apps/palate`
  (iteration 281), `apps/canvas`
  (iteration 282), `apps/settle`
  (iteration 283), `apps/ascendly`
  (iteration 284), `apps/atelier`
  (iteration 285), `apps/kindred`
  (iteration 286), `apps/swish`
  (iteration 287), `apps/arena`
  (iteration 288), `apps/serverly`
  (iteration 289), `apps/vantage`
  (iteration 290), `apps/framely`
  (iteration 291), `apps/cargoly`
  (iteration 292), `apps/machina`
  (iteration 293), `apps/lensly`
  (iteration 294), `apps/kraft`
  (iteration 295), `apps/haulage`
  (iteration 296), `apps/altruist`
  (iteration 297), `apps/maverick`
  (iteration 298), `apps/stratus`
  (iteration 299), `apps/nebuly`
  (iteration 300), `apps/gambit`
  (iteration 301), `apps/summit`
  (iteration 302), `apps/meridian`
  (iteration 303), `apps/consilio`
  (iteration 304), `apps/edify`
  (iteration 305), `apps/forge`
  (iteration 306), `apps/imagine`
  (iteration 307), `apps/axiom`
  (iteration 308), `apps/barbell`
  (iteration 309).
- No demo deployment target decided yet — see `PIPELINE.md` (open decision).
