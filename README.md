# V. / Digital Universe

Personal developer portfolio of Vanshika Maheshwari (B.Tech CSE, Graphic Era University, class of 2029). Built with [Astro](https://astro.build) as a static site.

## Run it

```
npm install
npm run dev        # http://localhost:4321, live reload
npm run build      # static site into dist/
npm run preview    # serve dist/ locally
```

## Test it

```
npx playwright install chromium   # once
npm run check                     # type-check
npm test                          # builds, serves, runs 21 browser tests
```

The tests cover accessibility (axe), keyboard use of the tabs, case-file window and skill tiles, Esc behaviour, the no-JavaScript fallback, the 404 page, and guards that no phone number or dead Resume link ships.

## Edit content

| What | Where |
|---|---|
| A project (card, case file, project page) | `src/content/projects/<id>.md` (add a file to add a project) |
| Beyond-code notepads | `src/content/beyond/*.md` |
| Skills, logos, "Used in" | `src/data/skills.ts`, logo files in `public/logos/` |
| Links, email, resume | `src/data/site.ts` (set `resumeUrl` and both Resume buttons appear) |

## Deploy (Vercel, free Hobby plan)

1. Sign in at vercel.com → Add New → Project → import `Vanshi1107/Portfolio-website`.
2. Framework preset: Astro. Build command `npm run build`, output directory `dist`. No environment variables.
3. After the first deploy, put the `*.vercel.app` address in `site` in `astro.config.mjs` and push (for canonical and share links).

Every push to `main` redeploys.

## Layout

- `src/`: the site (pages, components, scripts, content, styles)
- `public/`: favicon and the 22 skill logos
- `tests/`: Playwright tests
- `design/`: the approved design mockups and the scripts that generated them (reference only)
- `docs/superpowers/`: the implementation spec and build plan

## Logo sources and licences

- Devicon (MIT, licence in `public/logos/LICENSE-devicon.txt`): Python, C++, JavaScript, FastAPI, Node.js, React, HTML5, CSS3, Tailwind CSS, Streamlit, PostgreSQL, SQLite, MongoDB, Git, GitHub, VS Code, Vercel, pandas, NumPy, scikit-learn
- Simple Icons (CC0): LangChain, LangGraph (recoloured to #1C3C3C)
- C, SQL and REST APIs have no official logo and use text tiles.

## Open items

- Resume PDF: add its URL to `src/data/site.ts` after deployment
- Confirm the LinkedIn URL is complete
- Check the licence of MetroGo's GTFS data
