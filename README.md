# V. / Digital Universe

Personal developer portfolio of Vanshika Maheshwari (B.Tech CSE, Graphic Era University, class of 2029).

**Status:** design stage. There is no site code yet. This repo holds the approved design mockups and the scripts that generate them.

## Layout

| Folder | What it holds |
|---|---|
| `design/canvas/` | Design canvas boards (`*.dc.html`) and `canvas.json`: type pairings, colour study, assets, homepage mockup (`Home.dc.html`) |
| `design/generator/` | Node scripts that build the boards. `home.js` builds `Home.dc.html` (it uses `extra.js` and `pixelart.js`) |
| `design/logos/` | The 22 official skill logos used in the toolkit section |

## Regenerate and test the homepage mockup

```
cd design/generator
node home.js
node test-home.js ../canvas/Home.dc.html
```

The test runs the mockup's logic with a stub renderer. It checks every skill tile, the tile click, and template holes.

Logo urls in `home.js` (`/_blob/...`) point to files uploaded to the Claude design canvas. The real site will serve them from `design/logos/` instead.

## Logo sources and licences

- Devicon (MIT): Python, C++, JavaScript, FastAPI, Node.js, React, HTML5, CSS3, Tailwind CSS, Streamlit, PostgreSQL, SQLite, MongoDB, Git, GitHub, VS Code, Vercel, pandas, NumPy, scikit-learn
- Simple Icons (CC0): LangChain, LangGraph (recoloured to #1C3C3C)
- C, SQL and REST APIs have no official logo and use text tiles.

## Open items

- Resume PDF: to be added after deployment
- Check the licence of MetroGo's GTFS data
