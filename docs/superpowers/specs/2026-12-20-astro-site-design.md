# V. / Digital Universe: Astro site, implementation spec

Date: 20 Dec 2026 · Status: awaiting owner approval

## 1. Intent

Turn the approved homepage mockup (`design/canvas/Home.dc.html`, built by `design/generator/home.js` + `extra.js`) into a real static website that recruiters and peers can open, and deploy it free on Vercel.

The mockup is the source of truth for layout, colours, type, motion and all copy. This spec says how to rebuild it as a real site, not how to redesign it.

## 2. Goals, non-goals, anti-goals

**Goals**
- Same look and content as the approved mockup, working in any modern browser, with and without JavaScript.
- Adding a third project later means adding one content file and one illustration, with no layout edits.
- Keyboard and screen-reader use work everywhere (tabs, case-file window, skill tiles, sticker).
- Core Web Vitals: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Lighthouse accessibility 100.
- Costs ₹0: Astro (MIT), GitHub, Vercel Hobby, free `*.vercel.app` address.

**Non-goals (v1)**
- Blog, CMS, dark mode, analytics, contact form, custom domain, multiple languages.
- RepoMind or any project not yet deployed (no placeholder).

**Anti-goals (fail even if it "works")**
- Any fabricated fact: skills, levels, results, dates, links. Copy comes only from the approved mockup.
- Phone number anywhere on the site or in the repo's site code.
- A Resume link that goes nowhere.
- Heavy JS framework on the page; scroll hijacking; more than one continuously moving element per screen.

## 3. Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| **Astro, static output** | One build step. Content collections make projects data-driven. Ships ~0 JS except small island scripts. | **Chosen by owner** |
| Plain HTML/CSS/JS | No build, but project text lives inside markup; adding a project means editing several places. | Rejected |
| React + Vite SPA | Far more JS than a mostly static page needs; works against LCP target and no-JS fallback. | Rejected |

## 4. Stack

- Astro, latest stable at install time, `output: 'static'` (no adapter needed; Vercel detects Astro).
- TypeScript (strict) for content schemas and the small client scripts. No UI framework (no React/Vue/Svelte).
- Plain CSS: one `global.css` with design tokens as custom properties, plus scoped `<style>` in each component.
- Fonts self-hosted through Fontsource packages (Fraunces variable incl. italic, IBM Plex Sans 400/500/600, IBM Plex Mono 400/500, Silkscreen 400). Reason: no request to Google from visitors' browsers, and faster first paint. Preload Fraunces and Plex Sans only.
- Node 20+ locally; Vercel uses its default Node.

## 5. Repository layout

```
/                      Astro project root
  astro.config.mjs     site: 'https://<vercel-address>' (filled after first deploy)
  src/
    content.config.ts  schemas for projects + beyond
    content/
      projects/        metrogo.md, student-root.md
      beyond/          tdh.md, code-in-place.md, aws-learning.md
    data/
      site.ts          name, links, resumeUrl ('' for now)
      skills.ts        7 groups, 25 tools, "Used in" map, logo file per tool
    assets/
      logos/           the 22 SVGs from design/logos
      art/             MetroGo + Student Root pixel art (from pixelart.js)
    components/        see §7
    layouts/Base.astro
    pages/
      index.astro
      projects/[slug].astro
      404.astro
    scripts/           tabs.ts, casefile.ts, skills.ts, sticker.ts
    styles/global.css
  public/favicon.svg   pixel "V."
  tests/               Playwright specs
  design/              unchanged (mockups stay for reference)
  docs/                this spec
```

## 6. Content model

**projects** (one Markdown file per project)

Frontmatter (validated with zod in `content.config.ts`):
`title`, `file` (e.g. `metrogo.exe`), `summary` (card text), `chips` (string[]), `status` (`Deployed` | `Live demo` | `In progress` | `Planned` | `Discontinued`), `meta` (e.g. `TEAM OF 3 · 2026`), `art` (illustration key), `order` (number), `links` ({label, href}[]), `arch` ({label, colour}[]), `archNote`.

Body: one `## Heading` per case-file section, in mockup order (Overview, Problem, Features, Tech stack, Architecture, Key decision, My contribution, Testing [MetroGo only], Results & limitations, Links). The Architecture diagram and the Links buttons render after their sections from frontmatter. All text copied exactly from `home.js` `PROJECTS`.

**beyond** (one Markdown file each): `file` (`tdh.txt`), `title`, `order`, body text and links, copied from `home.js` notepads.

**skills.ts**: the `GROUPS` and `USED` data from `home.js`; each tool gets a logo file name, or a `mark` text for C (`C`), SQL (`SQL`) and REST APIs (`{ }`).

**site.ts**: GitHub, LinkedIn, email, `resumeUrl: ''`. When `resumeUrl` is empty, both Resume buttons (nav and contact) are **not rendered**. Adding the URL later makes them appear. (Builder's call: a visible button with no file would be a dead link.)

The bottom footer strip of the contact section is removed entirely (owner, 20 Dec 2026): neither "Vanshika Maheshwari · V. / Digital Universe · 2026" nor "Mockup · sample copy, not final" appears. Other mockup-only notes are dropped too: "Project text comes from each project README…", "Live site: the star sticker can be dragged around", the toolkit logo note, and the case-file hint bar text "On the live site:" (it becomes "Esc closes · □ opens the full page").

No visible logo credit on the page (the footer is gone). The Devicon MIT licence text ships with the logos as `public/logos/LICENSE-devicon.txt`, which satisfies MIT's notice requirement; Simple Icons (CC0) needs none.

## 7. Components and behaviour

| Component | What it does |
|---|---|
| `Base.astro` | `<html lang="en">`, meta title/description, canonical, Open Graph title/description, favicon, font preloads, skip link "Skip to content". |
| `Header.astro` | "V." home link; nav Projects / Skills / About / Contact (+ Resume when set). Same anchors as mockup. |
| `Hero.astro` | Label line, h1 name, two-line tagline with `.logic` step-in and `.chaos` settle, blinking cursor, intro, "Explore my work" button, hello.txt notepad. |
| `WorkFolder.astro` | Tabs "Projects (n)" and "Beyond code (n)", counts computed from collections. |
| `MiniWindow.astro` | Project card. It is an `<a href="/projects/<slug>">`; script upgrades the click to open the case file. |
| `CaseFile.astro` | Native `<dialog>` per project, rendered at build time from the same content as the project page. |
| `Notepad.astro` | Notepad window (hero and Beyond code). |
| `Toolkit.astro` | Dotted desktop, one window per group, logo tiles with the gentle drift, the selected-skill window. |
| `About.astro` | About text, ABOUT.TXT card with clip, draggable star sticker. |
| `Contact.astro` | Dark section, link buttons, footer. |
| `PixelArt.astro` | Renders the 32×32 art grids as crisp SVG. |

**Behaviour rules**

1. **Tabs** (`tabs.ts`): WAI-ARIA tabs pattern. Click or Enter/Space selects; Left/Right/Home/End move between tabs; only the selected tab is in tab order. Without JS both panels are shown one after the other, which is acceptable at all widths including 375 px (builder's call; no CSS-only tab fallback). Without JS the star sticker simply stays in place.
2. **Case file** (`casefile.ts`): clicking a mini window calls `dialog.showModal()`; Esc and the × button close it; focus returns to the card. □ links to `/projects/<slug>` (the full page). The left index jumps within the dialog's scroll area. Body scroll is locked while open. Without JS the card just opens the project page.
3. **Project page** `/projects/<slug>`: the same sections as the case file, as a normal page with a back link. Good for sharing and for search engines. Layout (builder's call, no new design): the case-file window chrome reused at full page width, i.e. purple title bar with the file name, section index on the left (stacks above the content under ~720 px), white content panel, on the cream page with the normal header and contact footer. **404 page**: a single Win98-style error window ("File not found") with a link home, same chrome.
4. **Skill tiles** (`skills.ts`): each tile is a `<button aria-pressed>`; pressing shows the skill window "Python · Used in: Student Root"; pressing again or × hides it. Tools without a "Used in" entry show the name only. No-JS fallback (builder's call): each tool's "Used in" text is in the HTML as visually hidden text inside its tile, so screen readers and no-JS visitors still get it; the script hides that duplicate from screen readers once the window is active.
5. **Star sticker** (`sticker.ts`): pointer-drag within the About card area; keyboard: focusable, arrow keys move it 8 px (Shift = 32 px). Position is not saved. Decorative label "Star sticker, movable".
6. **Motion**: keep the mockup's CSS keyframes (blink, stepin, settle, drift, window lift on hover/focus). Animate transform and opacity only. `prefers-reduced-motion: reduce` turns all of them off. Only the drift on skill tiles moves continuously.
7. **Focus**: dashed purple outline as in the mockup on every link and button.
8. **Images**: pixel art as inline SVG; logos as `<img>` with width/height set (no layout shift) and `alt=""` because the visible label names the tool.

## 8. Testing

- `npx astro check` and `npm run build` pass with no errors.
- Playwright (Chromium) + `@axe-core/playwright`, roughly 8 tests:
  1. Home page has no axe violations.
  2. Tabs: arrow keys switch panels; counts read "Projects (2)" and "Beyond code (3)".
  3. Clicking MetroGo opens the dialog; Esc closes it; focus returns to the card.
  4. □ in the dialog goes to `/projects/metrogo`.
  5. Each project page has no axe violations.
  6. Skill tile shows "Used in" text; pressing again hides it.
  7. With JavaScript disabled, the project cards are plain links that open the project pages.
  8. No Resume link exists while `resumeUrl` is empty; no `tel:` link or phone number anywhere in the built HTML.
- Manual: Lighthouse (mobile) on the deployed URL, check the three Web Vitals targets; check at 375 px width.

## 9. Deployment

1. Owner pushes `main` to `github.com/Vanshi1107/Portfolio-website` (done).
2. Owner, signed in at vercel.com: Add New → Project → import the repo. Framework preset Astro; build `npm run build`; output `dist`. No environment variables.
3. After the first deploy, set `site` in `astro.config.mjs` to the given `*.vercel.app` address (for canonical and OG URLs) and push.
4. Every push to `main` redeploys; pull requests get preview URLs.

## 10. Owner items (not blocking the build)

- Resume PDF: add the URL to `site.ts` after deploy.
- Confirm the LinkedIn URL is complete.
- Check the licence of the DMRC GTFS data used in MetroGo.
- Optional later: custom domain.

## 11. Left to the builder

Exact component split inside each section, CSS file organisation, and test wording, as long as §7 behaviour and §8 checks hold.
