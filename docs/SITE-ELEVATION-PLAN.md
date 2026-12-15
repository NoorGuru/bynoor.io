# bynoor.io — Multi-Session Site Elevation Plan

**Target:** `https://bynoor.io` (Personal brand & portfolio of Mohammad Noor Abu Khlaif)  
**Stack:** Astro `^7.3.5` static site deployed via Cloudflare Workers assets-only hosting (`wrangler.jsonc`, `dist/` output, no SSR adapter)  
**Branch Baseline:** `feat/wizard-evolution-showcase`  
**Audit Date:** 2026-12-01  
**Design Frameworks:** `frontend-design` + `design-taste-frontend` (tasteskill v2)

---

## 1. Baseline Snapshot & Target Exit Bar

Measured against the live built output (`dist/index.html`) in headless Chromium across `1440×900`, `768×1024`, and `390×844` using `design-taste-frontend` (`inspect.mjs` + `lint.mjs`):

| Metric / Gate | Current Baseline (2026-12-01) | Target Exit Bar (Post-Session 6) |
| :--- | :--- | :--- |
| **`inspect.mjs` Gate** | **15 FAIL, 8 WARN** | **0 FAIL** at `1440px`, `768px`, and `390px` |
| **`lint.mjs` Gate** | **209 FAIL, 83 WARN** | **0 FAIL** (only explicit `data-ui` / justified `taste-skill-ignore`) |
| **Hero Focal Scale** | `61.6px` (`4.3vw`) desktop · wraps to **3 lines** at `390px` · `68px` circular avatar | `clamp(3.1rem, 6.8vw, 6.4rem)` · **≤2 lines** at all widths · dominant live stage |
| **Type System** | **3** families (`DM Sans` 76%, `JetBrains Mono` 14%, `Fraunces` 10%) · **29** sizes (`133` blocks `<13px`) | **≤2** Latin families (mono code/UI only) + variable Arabic · **5** fluid sizes (`≥13px` floor) |
| **Ornament & Chrome** | **53** hairlines · **36** `1px` boxes · **24** resting shadows · **21** micro-labels · **13** eyebrows · **27** `01/02/03` numbers | **0** hairlines, resting shadows, eyebrows, decorative numbers, or card-in-card outlines |
| **Page Length & Density** | **17.1 desktop screens** (`2,778` words) · `6,208`-line `src/styles/home.css` | **~8–10 composed poster screens** · modular `@layer` CSS · no adjacent matching layouts |
| **Motion & Accessibility** | Uniform `fade-up` · `0` scroll-scrubbed scenes · `17` `[reduced-hidden]` blocks · `[covered-text]` on collapsed ledger · `[side-scroll]` on `.wizard-skills` (`390px`) | `>=16` purposeful moving elements · CSS scroll timelines · `0` `[reduced-hidden]` · `0` `[covered-text]` · `0` `[side-scroll]` |
| **Awwwards Juror Score** | **Raw 7.1** (`Design 6.5 · Usability 7.4 · Creativity 7.2 · Content 8.5`) → **Capped at 6.0 / 10** | **8.5+ / 10** |

### Verified Baseline Findings to Eliminate
- `[focal-point]` @1440px: First screen lacks a dominant visual/typographic anchor (`61.6px` / `4.3vw`).
- `[headline-lines]` @390px: Hero `<h1>` wraps to 3 lines (`37.6px`, 12 words including `.sr-only` prefix).
- `[mixed-font-headline]` @1440px/768px/390px: `<em class="u-brass">other engineers build on</em>` switches style mid-headline; WorkWithMe heading also switches mid-line.
- `[reduced-hidden]` @1440px: 17 text blocks in the first viewport/header dropdown stay hidden when `prefers-reduced-motion: reduce` is active.
- `[covered-text]` @1440px/768px/390px: Collapsed `<details class="ledger__disclosure">` rows trigger hidden/covered large-text detection.
- `[side-scroll]` @390px: `.wizard-skills` clips past the viewport edge on mobile.
- `[palette-cream]`: `#f7f3ea` yellow-cream ground + `#fffdf8` cards triggers the Wave-3 editorial tell.
- `[eyebrow]` (13×), `[mono]` (70× in source / UI), `[numbering]` (27×), `[micro-label]` (21×), `[gradient]` (3× rendered / 10× lint), `[shadow]` (24× rendered / 37× lint), `[hairline]` (53×), `[outlined-box]` (36×), `[icon-cards]` (2 rows of 3 and 6 cards), `[small-text]` (133× `<13px`), `[h-screen]` (`100vh` in `src/styles/reset.css`).

---

## 2. Creative North Star & Design Constitution

### The Unifying Idea (Passes the Competitor Test)
> **On `bynoor.io`, deterministic transformation — turning messy, weeks-long legacy state into calm, verified architecture — becomes the visual and interactive physics of the page itself.**

Every section proves rather than claims: the hero executes a deterministic upgrade hop in front of your eyes; *The Wizard* morphs its live topology from chat participant to unified plugin; *Aura* and *Nebula* run as living interface slices; *Code with Noor* speaks first-class Arabic typography; and the close composes a tailored conversation thread in real time.

### Design System Token Contract

#### Palette: Perceptual `oklch()` Color Chapters
Structure comes from **full-bleed surface shifts, scale, and negative space** — never hairlines, `1px` boxes, or resting drop shadows.

| Token | Role | Value / Direction |
| :--- | :--- | :--- |
| `--surface-stone` | Primary page ground (replaces yellow-cream `#f7f3ea`) | Low-chroma warm stone/bone (`oklch(0.962 0.008 82)`) |
| `--surface-parchment` | Stepped warm ground for alternating unboxed chapters | Tone step down (`oklch(0.935 0.012 80)`) |
| `--surface-pine` | Deep pine chamber (`#projects` & monumental close) | Deep forest pine (`oklch(0.305 0.055 152)` / `#1a3a28` calibrated) |
| `--surface-pine-deep` | Stepped inner surfaces inside the pine chamber | Darker pine (`oklch(0.205 0.042 152)` / `#0d1f16`) |
| `--surface-pine-abyss` | Nested `data-ui` code/terminal wells | Deepest pine (`oklch(0.155 0.032 152)` / `#08150e`) |
| `--ink` | Primary running text & headlines on light chapters | Deep warm charcoal (`oklch(0.195 0.014 68)`) — full contrast, never grey for body copy |
| `--ink-soft` | Supporting prose (45–75ch measure) | `color-mix(in oklch, var(--ink) 78%, var(--surface-stone))` |
| `--ink-on-pine` | Text on pine chambers | `--surface-stone` |
| `--accent-pine` | Primary action button fill & active controls | Pine (`oklch(0.38 0.068 152)`) |
| `--accent-brass` | Reserved sparingly for active tab indicator / single detail | Burnished brass (`oklch(0.68 0.125 84)` on dark, `oklch(0.55 0.115 80)` on light) |

#### Typography: Strict 5-Step Scale & First-Class Bilingual Voice
- **Display (`--font-display`):** `Fraunces` (variable `opsz` 9–144, `wght` 300–900). **Single upright voice in every headline** — no mid-line italic or color switches.
- **Body & UI (`--font-body`):** `DM Sans` (variable `wght` 100–900) with `font-variant-numeric: tabular-nums` for all metrics, dates, and counters.
- **Code Only (`--font-mono`):** `JetBrains Mono` restricted strictly to `<pre>`, `<code>`, git-style diffs, CLI skill names, and `data-ui` terminal panels. Never used on eyebrows, arrows, badges, email buttons, or navigation meta.
- **Arabic (`--font-arabic`):** Self-hosted subsetted variable WOFF2 (**`IBM Plex Sans Arabic`** or **`Readex Pro`**) in `public/fonts/`, replacing Windows `'Segoe UI', Tahoma` fallbacks across *Code with Noor* (`#teach`) and *Nebula*.
- **5 Fluid Sizes (`clamp()`):**
  1. `--step-display`: Hero H1 (`clamp(3.1rem, 6.8vw, 6.4rem)`, `line-height: 0.96`, `letter-spacing: -0.035em`)
  2. `--step-h2`: Chapter titles (`clamp(2.1rem, 4.4vw, 3.6rem)`, `line-height: 1.04`, `letter-spacing: -0.025em`)
  3. `--step-statement`: Lead statements, thesis & quotes (`clamp(1.25rem, 2.2vw, 1.85rem)`, `line-height: 1.35`)
  4. `--step-body`: Running text (`clamp(1rem, 1.1vw, 1.125rem)`, `line-height: 1.6`, max measure `60ch`)
  5. `--step-small`: Supporting metadata (`clamp(0.84rem, 0.9vw, 0.92rem)`, **strict `≥13px` floor**)

### Hard Repo & Engineering Invariants (MUST NEVER BREAK)
1. **Zero `"EG Wizard"` in built HTML:** `tests/unit/dom-content.test.js` asserts `document.documentElement.innerHTML` does **not** match `/eg\s*wizard/i`. Always use **"The Wizard"** publicly.
2. **Static Cloudflare Workers Assets Hosting:** Keep `wrangler.jsonc` as static `./dist` hosting (no SSR adapter or `_worker.js`). Dynamic features use static build-time data modules (`src/data/*.js`) plus optional progressive client hydration where appropriate.
3. **Strict Bundle Budget (`tests/integration/build-output.test.js`):**
   - **No single image in `dist/` may exceed `200KB`.**
   - **Total `dist/` directory size must stay under `1.5MB`.** (Subset any new Arabic font tightly to `U+0600–06FF, U+0750–077F, U+08A0–08FF, U+FB50–FDFF, U+FE70–FEFF` so it stays ~25–45KB, and prune unused heavy WebP screenshots once replaced by `data-ui` slices!)
4. **Canonical Conversion & Route Targets:** Preserve `https://cal.com/mohammad-noor`, `/mohammad-noor-abu-khlaif-software-engineer-resume.pdf`, `mailto:moh.noor94@gmail.com`, `/technical-interview-preparation-kit/`, social links, and all JSON-LD structured data graphs (`Person`, `ProfilePage`, `WebSite`, `Review`, `ProfessionalService`, `FAQPage`, `BreadcrumbList`, `EducationalOrganization`).
5. **Reduced-Motion & No-JS Safety:** Every hidden entrance state (`opacity: 0`, `transform`, `clip-path`) MUST live inside `@media (prefers-reduced-motion: no-preference)`. Under `prefers-reduced-motion: reduce` or JS failure, 100% of content renders visible and readable on frame 1.
6. **Accessible `data-ui` Discipline:** Interactive product slices (`HeroUpgradeStage`, `WizardShowcase`, `AuraSlice`, `NebulaSlice`) carry `data-ui` on their root so intentional terminal/app chrome stays semantically scoped and keyboard/screen-reader accessible.

---

## 3. Multi-Session Execution Roadmap (6 Sessions · 1–2 Changes Each)

Ordered from **highest visual/strategic impact** to final narrative compression and polish.

| Session | Focus | Key Deliverables | Priority | Status |
| :---: | :--- | :--- | :---: | :---: |
| **1** | **Editorial Monograph Hero + Warm Proof Lens + Reduced-Motion Fix** | `100svh` focal hero with brass italic signature, `HeroProofLens.astro`, `0` reduced-hidden | P0 | `[ ]` |
| **2** | **Living *The Wizard* Morph + `v5` Run-Report Inspector** | Shared-node `startViewTransition()` topology, native Popover + Anchor report drawer, mobile skill wrap fix | P0 | `[ ]` |
| **3** | **Strip AI Costume: `@layer` OKLCH Chapters, 5-Step Type & Arabic Font** | Modular CSS `@layer`, stone/pine palette, zero hairlines/shadows/eyebrows/mono-labels, open Proof ledger, Arabic WOFF2 | P1 | `[x]` |
| **4** | **Living Product Slices (`data-ui`) for *Aura* & *Nebula*** | Interactive `AuraSlice` conviction terminal + `NebulaSlice` EN/AR RTL switch, clean client showcase crops | P1 | `[ ]` |
| **5** | **2026 Scroll-Driven Motion, Cross-Page Transitions & `⌘K` Prep Kit** | CSS `animation-timeline` scroll choreography, `@view-transition` + Speculation Rules, `⌘K` + Big-O comparator | P2 | `[ ]` |
| **6** | **17 → 9 Screen Compression, Unclamped Quotes & Intent Composer Close** | Retire redundant `#skills`, unclamp recommendations, unify Teach + Prep Kit, merge closing CTA + Intent Composer + monumental footer | P2 | `[ ]` |

---

### Session 1 — Editorial Monograph Hero, Warm-Parchment Proof Lens & Reduced-Motion Fix
**Goal:** Make the first 5 seconds at `1440px`, `768px`, and `390px` unmistakable — commanding `Fraunces` typography with the burnished brass italic signature, a calm warm-parchment interactive Proof Lens (zero dark terminal chrome), and zero reduced-motion bugs.

#### Changes
1. **Rebuild `#hero` into a `100svh` Editorial Monograph (`src/pages/index.astro`, `src/styles/home.css`):**
   - Set `<h1>` in `Fraunces` (`opsz 144`, `wght 600`) at `clamp(1.65rem, 5.7vw, 5.15rem)`, `line-height: 1.02`, `letter-spacing: -0.03em`, keeping the deliberate brass italic emphasis on *other engineers build on* (`<em class="u-brass">`) while rendering cleanly in **≤2 lines at `1440px`, `768px`, and `390px`**.
   - Remove `.hero__roles` (`ENGINEER · BUILDER · TEACHER` uppercase mono strip), hairline dividers, resting shadows, `↗` button arrows, and all `JetBrains Mono` labels inside `#hero`.
   - Keep the circular B&W portrait (`public/profile-pic.webp` with `fetchpriority="high"`) in a clean single circular mount (no double-ring outline) paired with Mohammad Noor Abu Khlaif · SDE III, Expedia Group · ex-Amazon · Amman.
   - Keep **one** crisp flat primary button (`Book a conversation` → `https://cal.com/mohammad-noor`), secondary `View Resume` link, and plain-font email copy control.
   - Ensure `#hero` owns `min-height: calc(100svh - var(--header-h))` on desktop (`>=960px`) cleanly without the trailing `<hr class="section-divider">` leaking into the first viewport.
2. **Build Warm-Parchment Interactive Proof Lens — `HeroProofLens.astro` (replaces `.hero__rail`):**
   - Replace the static 3-row `.hero__rail` with a flat stepped warm-parchment (`--parchment`) accessible `tablist` (`<aside class="hero-lens" data-hero-lens aria-label="Selected track record">`):
     1. `Platform` (`Weeks → Hours` · *The Wizard* MCP & skill platform → `#projects`)
     2. `Scale` (`100s upskilled` · Expedia AI Champion + 0 incidents as sole SDK owner → `#highlights`)
     3. `Teaching` (`18.7K learners` · 13 years of Arabic-first CS education on *Code with Noor* → `#teach`)
   - Animate panel transitions via `document.startViewTransition()` (only when supported and `prefers-reduced-motion` is not reduced) with instant synchronous fallback (`src/scripts/hero-proof-lens.js`).
   - Provide a complete static HTML default state (`Platform` visible, `Scale` & `Teaching` `[hidden]`) so no-JS and `prefers-reduced-motion: reduce` visitors see the full proof immediately.
3. **Fix `[reduced-hidden]` on First Screen (`src/components/SiteHeader.astro`, `src/styles/home.css`):**
   - Convert closed `.nav__dropdown-menu` and `.mobile-menu` overlays from `opacity: 0; visibility: hidden;` at rest to `display: none` when closed so hidden menus are never counted as failed opacity reveals.

#### Files Touched
- `src/pages/index.astro`
- `src/components/HeroProofLens.astro` *(new)*
- `src/scripts/hero-proof-lens.js` *(new)*
- `src/scripts/main.js`
- `src/styles/home.css`
- Tests: `tests/unit/dom-content.test.js`, `tests/unit/hero-proof-lens.test.js` *(new)*, `tests/e2e/hero-proof-lens.spec.js` *(new)*

#### Verification
- `npm run build && npm test && npm run test:e2e`
- `(cd dist && node /Users/noor/.gemini/config/skills/design-taste-frontend/scripts/inspect.mjs index.html --out /tmp/bynoor-s1)`
- Confirm `0` `[focal-point]`, `0` `[headline-lines]` at `390px`, `0` `[reduced-hidden]`, and inspect `desktop-fold.jpg`, `tablet-fold.jpg`, `mobile-fold.jpg`.

---

### Session 2 — Living *The Wizard* Architecture Morph + Interactive `v5` Run-Report Inspector
**Goal:** Turn *The Wizard* from 5 separate static SVG tabs into a single morphing architectural narrative with a inspectable `v5` execution artifact.

#### Changes
1. **Morphing Topology Across Eras (`src/components/WizardShowcase.astro`, `src/scripts/wizard-console.js`, `src/styles/home.css`):**
   - Replace abrupt `panel.hidden = i !== targetIndex` switches with `document.startViewTransition()` inside `wizard-console.js` (skipped automatically under `prefers-reduced-motion: reduce`).
   - Assign persistent `view-transition-name` tokens to recurring architectural nodes across the 5 SVG blueprints (`wz-node-core`, `wz-node-mcp`, `wz-node-hosts`, `wz-node-pipeline`, `wz-node-outcome`) and to `.wizard-story__ver` so stepping `v1–v2` → `v3` → `v4` → `v5` → `v5+` physically morphs node positions and strikes through pruned surfaces (`VS Code ext`, `Per-host gen`, `Dup guides`) in place.
   - Remove the radial dot-grid gradient background (`radial-gradient(...)`) from `.wizard-blueprint`, replacing it with a flat stepped pine ground (`var(--wz-deep)`).
2. **Interactive `v5` Run-Report Inspector (`popover="auto"` + CSS Anchor Positioning):**
   - Add an `"Inspect sample v5 report"` button inside the `v5` Knowledge & Guardrails / Report stage that opens a native `<div id="wizard-report-popover" popover="auto" data-ui>` anchored to the trigger via `anchor-name` / `position-anchor` (with graceful centered modal fallback for browsers without anchor positioning).
   - Inside the popover, provide a 3-state selector (`OK`, `PARTIAL`, `BLOCKED`) showing realistic, non-proprietary Markdown run-report output (`preflight`, `files_edited`, `build_validation`, `deploy_blocker`, and closed-vocabulary telemetry JSON).
3. **Fix Mobile Skill Overflow (`[side-scroll]` @390px):**
   - In `.wizard-skills` (`src/styles/home.css`), replace horizontal `overflow-x: auto` clipping at `<640px` with a clean 1-column (or compact 2×2 stacked) grid so all 4 skills (`check`, `upgrade`, `update-dependencies`, `migrate-imports`) read cleanly on phones with zero edge clipping.

#### Files Touched
- `src/components/WizardShowcase.astro`
- `src/data/wizard-evolution.js`
- `src/scripts/wizard-console.js`
- `src/styles/home.css`
- Tests: `tests/unit/wizard-console.test.js`, `tests/e2e/accessibility.spec.js`, `tests/e2e/responsive.spec.js`

#### Verification
- `npm run build && npm test && npm run test:e2e`
- Test keyboard navigation (`ArrowLeft`/`ArrowRight`/`Home`/`End`), swipe, `v5` subtabs, and `popover="auto"` open + `Escape` close + outside-click dismiss.
- Run `inspect.mjs` and confirm `0` `[side-scroll]` at `390px` and clean `desktop-wizard` / `mobile-wizard` captures.

---

### Session 3 — Strip the AI Costume: `@layer` OKLCH Chapters, 5-Step Type Scale & Bespoke Arabic Typography
**Goal:** Eliminate all structural Wave-3 tells across the stylesheet, halve CSS complexity, introduce perceptual OKLCH color chapters, and elevate Arabic typography to match `Fraunces` and `DM Sans`.

#### Changes
1. **Refactor Monolithic `home.css` (6,208 lines) into CSS Cascade Layers (`@layer`):**
   - Split styles into `@layer reset, tokens, chapters, components, motion`:
     - `src/styles/reset.css` (fix `min-height: 100vh` → `min-height: 100svh`).
     - `src/styles/tokens.css` *(new)*: OKLCH color chapters (`--surface-stone`, `--surface-parchment`, `--surface-pine`, `--surface-pine-deep`, `--ink`, `--accent-pine`, `--accent-brass`) and the strict **5-step fluid type scale** (`--step-display`, `--step-h2`, `--step-statement`, `--step-body`, `--step-small ≥ 0.84rem`).
     - `src/styles/chapters.css` *(new)*: full-bleed color chapter rhythm, consistent outer margins (`--gutter`), and zero `<hr class="section-divider">` rules.
     - Component-scoped `<style>` blocks or trimmed component partials for header, hero, proof, projects, journey, teach, and close.
2. **Enforce House Style Rules Site-Wide:**
   - Remove all **53 hairlines** (`<hr class="section-divider">`, `border-bottom` dividers where tone/space suffices), **36 `1px` outlined boxes** (keep borders only on genuine `data-ui` panels, tables, and form inputs), **24 resting `box-shadow`s** (keep shadows strictly on floating menus/popovers), **13 eyebrow labels**, **27 decorative `01/02/03` numbers**, **21 uppercase letter-spaced micro-labels**, and **70× non-code `JetBrains Mono` usages** (keep `JetBrains Mono` strictly inside `<code>`/`<pre>`/`data-ui`).
   - Collapse **29 font sizes → 5** and eliminate all **133 `<13px` text blocks** (`>=13px` everywhere).
   - Remove `backdrop-filter` glass pills on cards (keep at most 1 clean solid/subtle sticky header bar, no glass cards).
   - Remove stock copy tells flagged by `lint.mjs` (`"next-gen"`, `"All in one"`, `"Seamless"`, `"Read more"`).
3. **Redesign `#highlights` ("Proof, not promises") as an Open Typographic Ledger:**
   - Replace the 4 shadowed `1px` cards + pills + eyebrow with oversized `Fraunces` tabular figures set directly on `--surface-stone`, separated by clean column spacing and a tone step.
   - Fix `[covered-text]` by restructuring `.ledger__disclosure` so collapsed items use semantic `display: none` / clean native `<details>` content sizing without overlapping sibling text geometry during scroll measurements.
4. **Self-Host Variable Arabic Typography (`public/fonts/`, `src/styles/fonts.css`, `src/layouts/BaseLayout.astro`):**
   - Add a tightly Unicode-subsetted Arabic variable WOFF2 (`IBM Plex Sans Arabic` or `Readex Pro`, ~25–45KB) to `public/fonts/`, preload/declare `@font-face` in `fonts.css`, and apply it across `#teach` and `Nebula` Arabic content (replacing `'Segoe UI', Tahoma`).

#### Files Touched
- `src/styles/reset.css`, `src/styles/fonts.css`, `src/styles/tokens.css` *(new)*, `src/styles/chapters.css` *(new)*, `src/styles/home.css`
- `public/fonts/ibm-plex-sans-arabic-subset.woff2` *(new)*
- `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/components/SiteHeader.astro`, `src/components/MobileMenu.astro`
- Tests: `tests/integration/build-output.test.js`, `tests/unit/dom-content.test.js`, `tests/e2e/accessibility.spec.js`

#### Verification
- `npm run build && npm test && npm run test:e2e` (verify `dist/` stays well below `1.5MB`!)
- `node /Users/noor/.gemini/config/skills/design-taste-frontend/scripts/lint.mjs src`
- `cd dist && node /Users/noor/.gemini/config/skills/design-taste-frontend/scripts/inspect.mjs index.html --out /tmp/bynoor-s3`
- Confirm `0` `[eyebrow]`, `0` `[mono]`, `0` `[numbering]`, `0` `[micro-label]`, `0` `[hairline]`, `0` `[outlined-box]`, `0` `[shadow]`, `0` `[small-text]`, `0` `[covered-text]`, `<=5` sizes, `<=2` Latin families.

---

### Session 4 — Living Product Fragments (`data-ui`) for *Aura* & *Nebula* (Retiring Fake Browser Chrome & Static Screenshots)
**Goal:** Replace static WebP screenshots and macOS traffic-light chrome with interactive, cropped HTML product slices that let visitors *touch* your live products right inside `#projects`.

#### Changes
1. **Build `AuraSlice.astro` (`data-ui`) (`src/components/AuraSlice.astro`, `src/data/aura-signals.js`, `src/scripts/product-slices.js`):**
   - Retire the faux macOS dots (`#ff5f56`, `#ffbd2e`, `#27c93f`) and `1200×1333` `aura-preview.webp` image.
   - Render a realistic, cropped **Aura Conviction Terminal** slice (`data-ui`):
     - Filter chips (`All`, `Bullish`, `Bearish`, `High Conviction`).
     - 4–5 real-shaped conviction rows (ticker, analyst consensus, TypeSafe Jev `0–100` calibration bar, sentiment `-2.0` to `+2.0`, source count) backed by `src/data/aura-signals.js`.
     - Direct `"Open live terminal ↗"` link to `https://aura.bynoor.io` + GitHub link.
2. **Build `NebulaSlice.astro` (`data-ui`) (`src/components/NebulaSlice.astro`, `src/data/nebula-sparks.js`):**
   - Retire `nebula-preview.webp` and fake browser chrome.
   - Render an interactive **Bilingual Startup Teardown Card** (`data-ui`) featuring:
     - Live **`EN ↔ العربية`** segmented toggle that switches the card's `lang` and `dir` (`ltr` ↔ `rtl`) via `startViewTransition()`, displaying the Arabic executive summary in the self-hosted Arabic typeface alongside cited unit economics and failure-lesson bullets from your 320+ playbooks.
     - Direct `"Explore 320+ playbooks ↗"` link to `https://nebula.bynoor.io` + GitHub link.
3. **Unify Client Showcase Cards (*areej.io* & *HireFound*) & Prune Dead Assets:**
   - Remove the macOS colored dots and `1px` pill spam on *areej.io* and *HireFound*; keep crisp `16/10` editorial image crops on stepped `--surface-pine-deep` fills (replacing `0px` shadows/borders).
   - Remove unused `public/aura-preview.webp` and `public/nebula-preview.webp` once replaced, freeing significant bundle headroom under `1.5MB`.

#### Files Touched
- `src/components/AuraSlice.astro` *(new)*, `src/components/NebulaSlice.astro` *(new)*
- `src/data/aura-signals.js` *(new)*, `src/data/nebula-sparks.js` *(new)*
- `src/scripts/product-slices.js` *(new)*, `src/scripts/main.js`
- `src/pages/index.astro`, `src/styles/home.css`
- `public/aura-preview.webp`, `public/nebula-preview.webp` *(remove after test/asset verification)*
- Tests: `tests/unit/dom-content.test.js`, `tests/integration/build-output.test.js`, `tests/e2e/accessibility.spec.js`, `tests/e2e/responsive.spec.js`

#### Verification
- `npm run build && npm test && npm run test:e2e`
- Verify Aura filter interaction + Nebula `EN ↔ العربية` `dir="rtl"` switch in Playwright and visually at `1440px` and `390px`.
- Verify `inspect.mjs` real-image count floor (`>=4` real pictures remain across portrait, client previews, and Teach thumbnails, or add one authentic photograph/clip if needed to keep `>=4` real non-SVG images).

---

### Session 5 — 2026 Motion Engine, Cross-Document View Transitions, Speculation Rules & Interactive `⌘K` Prep Kit
**Goal:** Move scroll mechanics onto the compositor thread, add intentional signature motion, make `/` ↔ `/technical-interview-preparation-kit/` instant, and transform the Prep Kit into an interactive study tool.

#### Changes
1. **CSS Scroll-Driven Choreography (`src/scripts/animation-engine.js`, `src/scripts/scroll-progress.js`, `src/styles/home.css`):**
   - Replace JS scroll listeners (`scroll-progress.js`, `initParallax()`) and uniform `data-animate="fade-up"` stamps with native CSS Scroll-Driven Animations (`@supports (animation-timeline: scroll())` and `view()`):
     - Pure-CSS top reading bar (`animation-timeline: scroll(root)`).
     - Smooth continuous fill on *The Journey* vertical rail tied to scroll progress (with clean `IntersectionObserver` fallback for unsupported browsers).
     - Subtle receding hero exit (`<8%` vertical travel, `animation-range: exit 0% exit 90%`).
     - One **"Ink Fill"** scroll reveal on Noor's core platform engineering statement (`"The best platform engineering is invisible…"`), transitioning from `45%` ink to `100%` ink as it crosses the viewport.
   - Add **masked baseline line rises** (`overflow: clip`, `--ease-expo`) on chapter `<h2>` titles and a **one-shot tabular digit roll** on the 4 flagship proof metrics (`15 min`, `0`, `1st`, `18.7K`), keeping `.sr-only` plain values for screen readers and gating every hidden initial state strictly inside `@media (prefers-reduced-motion: no-preference)`.
2. **Cross-Document View Transitions + Speculation Rules (`src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/pages/technical-interview-preparation-kit/index.astro`):**
   - Add `@view-transition { navigation: auto; }` (and matching `view-transition-name` between the homepage Prep Kit preview and `/technical-interview-preparation-kit/` hero title/container) plus `<script type="speculationrules">` (`prerender` on moderate eagerness for `/technical-interview-preparation-kit/`) so navigating to the Prep Kit feels instantaneous.
   - Confirm zero 404 CSS links in `/technical-interview-preparation-kit/` and full `prefers-reduced-motion: reduce` opt-out (`@view-transition { navigation: none; }`).
3. **Interactive `⌘K` Search & Big-O Comparator on the Prep Kit (`src/pages/technical-interview-preparation-kit/index.astro`, `src/styles/resources.css`, `src/scripts/prep-kit-search.js`):**
   - Add a lightweight **`⌘K` / `/` quick-jump & topic filter bar** indexing all headings, algorithms, and data structures in `interview-kit.md`.
   - Add an interactive **Big-O Complexity Comparator** above/alongside the Sort & Search tables so learners can filter/highlight algorithms by Worst/Average time or Space complexity (`O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)`).

#### Files Touched
- `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/pages/technical-interview-preparation-kit/index.astro`
- `src/scripts/animation-engine.js`, `src/scripts/scroll-progress.js`, `src/scripts/main.js`, `src/scripts/prep-kit-search.js` *(new)*
- `src/styles/home.css` (or `motion.css`), `src/styles/resources.css`
- Tests: `tests/unit/animation-engine.test.js`, `tests/unit/scroll-progress.test.js`, `tests/unit/journey-rail.test.js`, `tests/e2e/animations.spec.js`, `tests/e2e/journey.spec.js`

#### Verification
- `npm run build && npm test && npm run test:e2e`
- `inspect.mjs` on both `dist/index.html` and `dist/technical-interview-preparation-kit/index.html`: verify `>=16` moving elements, `0` `[reduced-hidden]`, and zero console/network errors.

---

### Session 6 — 17.1 → ~9 Screen Narrative Compression, Unclamped Quotes & Interactive "Start a Thread" Intent Composer Close
**Goal:** Cut repetitive filler in half, show full uncropped manager praise, unify teaching + resources, and replace 4 duplicate CTAs with one unforgettable interactive closing chapter.

#### Changes
1. **Retire Redundant `#skills` ("How I Work") (`src/pages/index.astro`):**
   - Fold the concise capability summary (polyglot stack + platform engineering + leadership multiplier) directly into `#journey` and `#highlights` where the proof lives, saving ~2 full screens of repetitive pill cards.
   - Keep every technology/leadership term intact in JSON-LD `knowsAbout` for SEO and AI discoverability.
2. **Unclamp `#recommendations` (`src/pages/index.astro`, retire `src/scripts/recommendations.js`):**
   - Render both Amazon manager recommendations (Aamer Abbas & Nagarajan Raju) in full on a `--surface-parchment` full-bleed editorial quote spread — zero 3-line truncation, zero `"Read more"` buttons (`[cta-copy]`).
3. **Unify Teaching & Free Resources (`#teach` + `#prep-kit`):**
   - Merge *Code with Noor* (Python 70-video track + C++ Beginner track in Arabic) and the *Technical Interview Preparation Kit* into one cohesive **Teaching & Open Resources** chapter (`Teach` leads on left/top, `Prep Kit` sits cleanly as the companion written guide — no duplicate standalone promo card).
4. **Merge `#work-with-me`, `#links`, and `SiteFooter` into ONE Decisive Closing Chapter (`src/components/WorkWithMe.astro`, `src/components/SiteFooter.astro`, `src/data/work-with-me.js`, `src/scripts/intent-composer.js`):**
   - Build an interactive **Intent Composer** (`data-ui`):
     - Visitor picks an intent (`Senior / Staff Role` · `AI Platform & MCP Advisory` · `Websites & Products` · `Team AI Workshop` · `Interview Coaching`).
     - Panel morphs via `startViewTransition()` to display tailored proof links, expected format, **live Amman (`GMT+3`) local clock & overlap window** computed against the visitor's browser timezone (`Intl.DateTimeFormat`), a pre-filled `Book 30-min call` Cal.com link, and a 1-click structured brief email/copy action.
   - Below the composer, present clean direct links (LinkedIn, GitHub, YouTube, Instagram, X, StackOverflow) and the `Across bynoor.io` index (`Aura`, `Nebula`, `Present`, `Void`), closing with a **monumental full-width `bynoor.io` wordmark** on `--surface-pine`.
5. **Streamline Navigation (`src/components/SiteHeader.astro`, `src/components/MobileMenu.astro`, `src/scripts/scroll-spy.js`):**
   - Update top navigation to 5 clean links (`Proof`, `Shipped`, `Journey`, `Teaching`, `Work with me`) + `More` dropdown + 1 `Book a conversation` button.

#### Files Touched
- `src/pages/index.astro`
- `src/components/WorkWithMe.astro`, `src/components/SiteFooter.astro`, `src/components/SiteHeader.astro`, `src/components/MobileMenu.astro`
- `src/data/work-with-me.js`
- `src/scripts/intent-composer.js` *(new)*, `src/scripts/recommendations.js` *(retire)*, `src/scripts/scroll-spy.js`, `src/scripts/main.js`
- `src/styles/home.css`
- Tests: update `tests/unit/dom-content.test.js`, `tests/unit/scroll-spy.test.js`, `tests/e2e/recommendations.spec.js`, `tests/e2e/work-with-me.spec.js`, `tests/e2e/navigation.spec.js` to reflect the compressed 9-screen structure and unclamped quotes.

#### Verification
- Full final gate:
  - `npm run build && npm test && npm run test:e2e`
  - `node /Users/noor/.gemini/config/skills/design-taste-frontend/scripts/lint.mjs src` → **0 FAIL**
  - `cd dist && node /Users/noor/.gemini/config/skills/design-taste-frontend/scripts/inspect.mjs index.html --out /tmp/bynoor-final` → **0 FAIL** at `1440px`, `768px`, `390px`
  - Visual screenshot review across every `desktop-page-*.jpg`, `tablet-page-*.jpg`, and `mobile-page-*.jpg` + 14-pass Awwwards critique (`references/critique.md`) targeting **8.5+**.

---

## 4. Per-Session Workflow & Verification Checklist

Run these commands at the end of **every** session before committing:

```bash
# 1. Production build + unit & integration tests (checks <1.5MB dist and <200KB per image)
npm run build
npm test

# 2. End-to-end Playwright suite (accessibility axe-core, responsive, navigation, animations)
npm run test:e2e

# 3. design-taste-frontend source lint
node /Users/noor/.gemini/config/skills/design-taste-frontend/scripts/lint.mjs src

# 4. design-taste-frontend real-browser inspector (MUST run from dist/ so /_astro/* and /fonts/* resolve;
#    output to /tmp/ so git status stays clean)
(cd dist && node /Users/noor/.gemini/config/skills/design-taste-frontend/scripts/inspect.mjs index.html --out /tmp/bynoor-inspect)
```

> **Important `inspect.mjs` Note:** Always run `inspect.mjs` with `dist/` as the current working directory (`cd dist && ...`), because Astro builds root-relative URLs (`/_astro/*.css`, `/fonts/*.woff2`, `/profile-pic.webp`). Running it from the repo root resolves root-relative assets against the repo root instead of `dist/` and produces unstyled fallback screenshots. Always open the generated `desktop-fold.jpg`, `desktop-page-*.jpg`, `tablet-fold.jpg`, and `mobile-fold.jpg` images visually before concluding a session.
