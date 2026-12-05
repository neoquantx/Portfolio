# Portfolio Improvement Tracker

Source: comprehensive audit (Dec 2026). Phases: 1 = engineering foundation (this phase), 2 = visual/design refinement, 3 = content/polish (TBD).

| ID | Finding | Phase | Affected files | Status | Verification |
|----|---------|-------|---------------|--------|--------------|
| F-01 DONE | Contact form uses dummy EmailJS credentials and prints fake "TRANSFER SUCCESSFUL (SIMULATION)" on failure | 1 | src/components/ui/ContactTerminal.jsx, package.json | In progress | Build + manual code check; no dummy strings remain (grep) |
| F-02 BLOCKED-OWNER | `/resume.pdf` referenced but missing → broken action | 1 | src/config/portfolio.js | In progress | No resume file exists in repo; action disabled honestly until owner provides PDF |
| F-03 DONE | Dead code: NanoScene, NanobotSwarm, PostProcessing, shaders, ProjectSlide, KineticTitle, HelixTooltip, DataLabel | 1 | src/components/canvas/, src/shaders/, src/components/ui/ | In progress | Import-graph grep (0 live importers) before deletion |
| F-04 DONE | Dead deps: three, @react-three/*, postprocessing, gsap, lenis, @emailjs/browser, @types/three, vite-plugin-glsl | 1 | package.json, package-lock.json | In progress | npm install + build |
| F-05 DONE | Unprofessional `src/components/shitui/` directory name | 1 | src/components/shitui/ → src/components/interactive/ | In progress | Import updates + build |
| F-06 DONE | Dual animation libs: framer-motion (14 files) + motion/react (3 files) | 1 | all motion imports, package.json | In progress | Single lib `motion`; grep confirms 0 framer-motion imports |
| F-07 DONE | Theme defined in 3 places (tailwind.config.js, @theme in index.css, config/theme.js + utils/constants.js) | 1 | tailwind.config.js (dead under Tailwind v4), src/config/theme.js, src/utils/constants.js | In progress | Tailwind v4.3.3 confirmed; CSS @theme is the active source |
| F-08 DONE | Dark→light theme flash on first paint (theme applied in useEffect) | 1 | index.html, src/context/ThemeContext.jsx | In progress | Inline pre-paint script; storage wrapped in try/catch |
| F-09 DONE | ProjectSimulatorModal `runCampaign` setTimeout not cancelled on close/unmount | 1 | src/components/ui/ProjectSimulatorModal.jsx | In progress | Timer ref + cleanup on close/unmount/reset |
| F-10 DONE | ZoomController recreates NAV_ITEMS/icon maps per render; repeated linked-project scans | 1 | src/components/layout/ZoomController.jsx | In progress | Module-scope constants; memoized project lookup |
| F-11 DONE | Obsolete TODO comments in production config | 1 | src/config/portfolio.js | In progress | grep TODO = 0 in src/config |
| F-12 DONE | 12 dependency vulnerabilities (3 critical via cross-spawn ← @react-three/drei) | 1 | package.json / lockfile | In progress | Before: 12 (3C/6H/3M). After: re-run npm audit |
| F-13 | Bundle 585 KB JS (188 KB gzip), CSS 101 KB | 1 (measure) | dist | Baseline recorded | Before: JS 585.07 KB / gzip 188.29 KB; CSS 101.47 KB. After: re-measure |
| F-14 DONE-P2 | Loader blocks identity ~1.5–2.5s | 2 | src/components/ui/Loader.jsx | Deferred | Phase 2 visual work |
| F-15 | Skill % levels are unmeasured/invented | 2/3 | src/config/portfolio.js, ZoomController | Deferred | Content phase |
| F-16 DONE-P2 | 400vh trophy runway + 26 MB certificate payload | 2 | TrophyRingSection, public/certificates | Deferred | Phase 2 |
| F-17 DONE-P2 | Muted text contrast 4.24:1 fails WCAG AA small text | 2 | src/index.css tokens | Deferred | Palette refinement in Phase 2 |
| F-18 | Missing og:image / JSON-LD / canonical | 2/3 | index.html | Deferred | SEO pass |
| F-19 DONE-P2 | Global pointerdown sound burst on every click | 2 | src/App.jsx | Deferred | Interaction refinement |
| F-20 DONE-P2 | Konami/Shift+O overclock glitch mode | 2 | src/App.jsx | Deferred | Keep/remove decision in Phase 2 |

## Baselines (before Phase 1, 2026-12-04)

- Build: JS 585.07 KB (gzip 188.29 KB), CSS 101.47 KB (gzip 16.55 KB), modal chunk 22.44 KB
- Tests: 8/8 pass (`node --test tests/signal-trace.test.mjs`)
- Audit: 12 vulnerabilities (3 critical, 6 high, 3 moderate), 246 total deps
- Preserved user changes: `src/components/ui/ProjectShowcase.jsx`, `src/config/portfolio.js` (uncommitted, untouched by Phase 1 except F-02/F-11 edits in portfolio.js personal block only)

## Environment limitation

Sandbox blocks listening sockets (EPERM), so no local dev/preview server, Lighthouse, or browser screenshots in this environment. Verification is build + tests + static checks.

## Phase 1 results (after, 2026-12-04)

- Build: JS 470.18 KB (gzip 149.80 KB), CSS 94.17 KB — was JS 585.07/188.29, CSS 101.47
- Tests: 8/8 pass
- Audit: 0 vulnerabilities (was 12: 3C/6H/3M). Vite 5.4.21 → 6.4.6, plugin-react 4.7.0
- Deps removed: three, @react-three/drei, @react-three/fiber, @react-three/postprocessing, postprocessing, gsap, lenis, @emailjs/browser, framer-motion, @types/three, vite-plugin-glsl, autoprefixer, postcss
- Files deleted: canvas/ (3), shaders/ (5), ProjectSlide, KineticTitle, HelixTooltip, DataLabel, useMediaQuery, utils/constants, utils/math, config/theme, tailwind.config.js, postcss.config.js
- Renamed: src/components/shitui/ → src/components/interactive/ (4 components, git mv)
- Remaining blocker: owner must provide public/resume.pdf (F-02). No fake resume created.

## Phase 2 results (2026-12-04)

- Color: spec tokens applied (dark #020617/#0B1220/#111C30, cyan #22D3EE, violet #A78BFA; light #F1F5F9/#FFF, #0369A1/#6D28D9). All 11 checked pairs PASS WCAG AA (>=4.5:1).
- Removed: full-screen Loader, scanline overlay, text-glow, glitch/pulse-fast CSS, Konami/Shift+O overclock, global click shockwave, hover ticks, 400vh ring + circular-gallery.jsx.
- Background: data-rain 918 -> 99 lines, <=90 particles, stops on hidden/reduced-motion.
- Audio: muted by default, persisted (localStorage nano-sound), no auto-drone start.
- Certificates: thumbs 0.39 MB total (19 WebP @640w) vs 26 MB originals; originals retained for lightbox.
- Build: JS 441.92 KB (gzip 141.00), CSS 88.46 KB. Tests 8/8. Audit 0 vulns.
- Limitation: sandbox blocks servers -> no screenshots/Lighthouse; visual validation pending owner browser check.

## Phase 3 results (2026-12-04)

- Hero: stage line (7th-sem CSE, CMRIT Bengaluru) + human summary; actions: Email, GitHub, View projects, LinkedIn. Magnetic name retained.
- Copy: N.I.M.B.U.S/Quantum/NEURAL NODES labels replaced with Selected Work / Technical Skills / Achievements / Contact.
- Skills: all `level` values removed from config; inner scroll removed; project linking retained.
- Projects: architecture + contribution added per project; SyncSocio SVG diagram (4 verified services).
- Simulators: checkout logic extracted to src/lib/checkoutSim.js; 8 new tests (16 total, all pass); Reset demo added; fridge/roast labelled simulated.
- Timeline: BGMI + Class 10 removed; phone removed from config.
- SEO: title/description, OG + Twitter card (/og.svg), JSON-LD Person, robots.txt. Canonical/sitemap omitted: no verified production domain in repo.
- Build JS 445.86 KB gzip 141.78; audit 0. Still blocked: public/resume.pdf needed from owner.

## Phase 4 verification matrix (2026-12-04)

| ID | Status | Verification |
|----|--------|--------------|
| F-01 contact fake success | Fixed and verified | grep: no emailjs/dummy strings; honest mailto copy in code |
| F-02 resume | Blocked | Owner must add public/resume.pdf; resumeUrl null, no 404 link rendered |
| F-03/F-04 dead code/deps | Fixed and verified | Build passes; 0 references; deps removed from package.json |
| F-05 rename | Fixed and verified | git mv shitui -> interactive; build passes |
| F-06 animation consolidation | Fixed and verified | grep: only motion/react imports |
| F-07 theme single source | Fixed and verified | tailwind.config/postcss/config theme deleted; CSS @theme only |
| F-08 Theme flash | Implemented but not fully verified | Pre-paint script in code; needs browser check |
| F-09 modal timer | Fixed and verified | Ref + cleanup in code; build passes |
| F-10 Zoom memoization | Fixed and verified | Module constants + useMemo map in code |
| F-11 TODOs | Fixed and verified | grep TODO in config = 0 (1 hit is roast joke text) |
| F-12 vulnerabilities | Fixed and verified | npm audit: 0 (was 12) |
| F-13 bundle | Implemented | JS 585 -> 425 KB initial (gzip 188 -> 136); below-fold lazy chunks added |
| F-14 loader | Fixed and verified | Loader deleted; hero immediate in App.jsx |
| F-15 skill levels | Fixed and verified | grep level: in portfolio.js = 0 |
| F-16 trophy runway/certs | Fixed and verified | Grid+lightbox; thumbs 0.39 MB |
| F-17 contrast | Fixed and verified | Computed: all 11 pairs >= 4.5:1 |
| F-18 SEO | Implemented but not fully verified | OG/Twitter/JSON-LD/robots present; canonical/sitemap pending domain |
| F-19 global click sound | Fixed and verified | No pointerdown sound handler in App.jsx |
| F-20 overclock | Fixed and verified | grep isOverclocked/glitches = 0 in src |
| Browser/viewport/Lighthouse | Blocked | Sandbox EPERM on listen; re-run with --sandbox-network enabled to unlock |
