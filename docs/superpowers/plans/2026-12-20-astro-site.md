# V. / Digital Universe Astro Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the approved homepage mockup as a static Astro site, deployable free on Vercel.

**Architecture:** Astro static output. Projects and Beyond-code items are content collections (Markdown + zod schema); skills and site links are TypeScript data. Interactivity is four small vanilla TS scripts that enhance server-rendered HTML (native `<dialog>`, ARIA tabs, toggle buttons, draggable sticker).

**Tech Stack:** Astro 7.x, TypeScript strict, plain CSS, Fontsource fonts, Playwright + @axe-core/playwright.

**Spec:** `docs/superpowers/specs/2026-12-20-astro-site-design.md`. Copy source: `design/generator/home.js`, `extra.js`, `pixelart.js`.

## Global Constraints

- All visible copy copied verbatim from the mockup generator; no new facts.
- No phone number, no `tel:` link anywhere in `src/` or `dist/`.
- `resumeUrl: ''` → no Resume link rendered anywhere.
- No footer strip in Contact ("Vanshika Maheshwari · V. / Digital Universe · 2026" and "Mockup · sample copy, not final" removed).
- Palette hex values from `home.js` `C` object; fonts Fraunces / IBM Plex Sans / IBM Plex Mono / Silkscreen.
- Animate transform/opacity only; `prefers-reduced-motion: reduce` disables all animation.
- No UI framework, no analytics, no external font requests.

## Review Focus

1. Case-file index links (`#metro-overview` …) must scroll inside the dialog, not the page behind; test in Task 4.
2. At 375 px wide the page must not scroll horizontally (cards scroll inside their own row); test in Task 3.
3. Esc while the skill window is open closes it and returns focus to its tile; test in Task 4.
4. Reopening the case file after closing shows the top of the content, not the old scroll position; test in Task 4.
5. With reduced motion, no element has a running animation; test in Task 3.

---

### Task 1: Scaffold, tokens, base layout, test harness

**Files:** Create `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `src/styles/global.css`, `src/layouts/Base.astro`, `src/pages/index.astro` (stub), `public/favicon.svg`, `playwright.config.ts`, `tests/home.spec.ts`.

**Interfaces:** Produces `Base.astro` props `{ title: string; description: string }` with a `<slot />`; CSS custom properties `--cream --beige --ink --muted --indigo --blue --blueL --purple --lav --teal --tealL --orange --yellow --grey --white`.

- [ ] Install `astro`, `@fontsource-variable/fraunces`, `@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-mono`, `@fontsource/silkscreen`; dev: `@playwright/test`, `@axe-core/playwright`, `@astrojs/check`, `typescript`.
- [ ] Playwright `webServer`: `npm run build && npm run preview -- --port 4321`.
- [ ] Test `home has title and h1`: title contains "Vanshika Maheshwari", `h1` text "Vanshika Maheshwari". Run, expect FAIL, implement stub, expect PASS.
- [ ] Commit.

### Task 2: Content and data

**Files:** Create `src/content.config.ts`, `src/content/projects/metrogo.md`, `student-root.md`, `src/content/beyond/tdh.md`, `code-in-place.md`, `aws-learning.md`, `src/data/site.ts`, `src/data/skills.ts`, copy logos to `public/logos/` + `LICENSE-devicon.txt`.

**Interfaces:** `projects` schema per spec §6; `beyond` `{ file, title, order, links?: {label, href}[] }` + body. `site.ts` exports `site = { name, github, linkedin, email, resumeUrl }`. `skills.ts` exports `groups: { file: string; tools: { name: string; logo?: string; mark?: string; usedIn?: string }[] }[]`.

- [ ] Test `skills data`: 7 groups, 25 tools, every tool has exactly one of `logo` / `mark`, marks are C=`C`, SQL=`SQL`, REST APIs=`{ }`, every `logo` file exists in `public/logos`. (Node test via Playwright test runner, no browser.)
- [ ] Implement; `astro check` passes (schemas validate content).
- [ ] Commit.

### Task 3: Static sections

**Files:** `src/components/Header.astro`, `Hero.astro`, `Notepad.astro`, `MiniWindow.astro`, `WorkFolder.astro`, `PixelArt.astro`, `Toolkit.astro`, `About.astro`, `Contact.astro`; `src/data/pixelart.ts` (port of `pixelart.js` grids); fill `index.astro`.

- [ ] Tests: axe has no violations on `/`; counts "Projects (2)" and "Beyond code (3)" visible; 22 logo `img` elements; no `a[href^="tel:"]`, no text "9058225855", no link named "Resume"; no text "Mockup" or "Digital Universe · 2026"; at 375×812 `document.documentElement.scrollWidth <= 375`; with `reducedMotion: 'reduce'` every element's `getAnimations()` is empty.
- [ ] Implement sections matching the mockup; mini window is `<a href="/projects/<id>">`.
- [ ] Commit.

### Task 4: Interactions

**Files:** `src/scripts/tabs.ts`, `casefile.ts`, `skills.ts`, `sticker.ts`; `src/components/CaseFile.astro`, `CaseFileBody.astro` (shared with Task 5).

**Interfaces:** `CaseFileBody.astro` props `{ entry: CollectionEntry<'projects'> }` renders index + sections; ids `<prefix>-<slug(title)>` as in `home.js` `mk`.

- [ ] Tests: ArrowRight on tab 1 selects "Beyond code" and shows `tdh.txt`; click MetroGo opens `dialog[open]` named "MetroGo — case file"; Esc closes, focus on the MetroGo card; □ link href `/projects/metrogo`; clicking index "Testing" leaves `window.scrollY` unchanged and dialog content scrolled > 0; reopen → content `scrollTop === 0`; Python tile press shows "Used in: Student Root", press again hides; Esc with skill window open hides it and focuses the tile; sticker ArrowRight moves it 8 px.
- [ ] Implement; run; commit.

### Task 5: Project pages, 404, no-JS

**Files:** `src/pages/projects/[slug].astro`, `src/pages/404.astro`.

- [ ] Tests: `/projects/metrogo` and `/projects/student-root` have no axe violations and show every section heading; `/nope` shows "File not found" with link to `/`; with `javaScriptEnabled: false`, clicking the MetroGo card navigates to `/projects/metrogo`, and both tab panels are visible.
- [ ] Implement; run; commit.

### Task 6: Final verification

- [ ] `npx astro check`, `npm run build`, `npx playwright test` all pass.
- [ ] `grep` the built `dist/` for `tel:` and `9058225855` → no matches.
- [ ] README updated with run/test/deploy commands; commit.
