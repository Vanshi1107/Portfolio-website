// Generates project/Assets.dc.html: starter SVG asset set for review.
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', 'canvas', 'Assets.dc.html');

const C = { paper: '#F3EAD3', ink: '#2A1A14', burg: '#5B1F1C', butter: '#E6DBA3', blue: '#BCD2E6', green: '#2F6B47', gold: '#B8913A', muted: '#6B5A4E', grey: '#B7AC97', white: '#FFFFFF' };

// ---------- pixel bitmaps (16x16). '#'=ink, o=fill A, b=fill B, w=white, '.'=empty
const ICONS = {
  home: { label: 'Home', fill: { o: C.butter }, rows: [
    '................', '.......##.......', '......#oo#......', '.....#oooo#.....', '....#oooooo#....', '...#oooooooo#...', '..#oooooooooo#..', '.##############.',
    '...#oooooooo#...', '...#oooooooo#...', '...#oo####oo#...', '...#oo#..#oo#...', '...#oo#..#oo#...', '...#oo#..#oo#...', '...##########...', '................'] },
  projects: { label: 'Projects', fill: { o: C.blue, b: C.butter }, rows: [
    '................', '................', '.####...........', '#oooo#..........', '#ooooo##########', '#oooooooooooooo#', '################', '#bbbbbbbbbbbbbb#',
    '#bbbbbbbbbbbbbb#', '#bbbbbbbbbbbbbb#', '#bbbbbbbbbbbbbb#', '#bbbbbbbbbbbbbb#', '#bbbbbbbbbbbbbb#', '################', '................', '................'] },
  about: { label: 'About', fill: { o: C.blue }, rows: [
    '................', '......####......', '.....#oooo#.....', '....#oooooo#....', '....#oooooo#....', '....#oooooo#....', '.....#oooo#.....', '......####......',
    '................', '....########....', '...#oooooooo#...', '..#oooooooooo#..', '..#oooooooooo#..', '..############..', '................', '................'] },
  contact: { label: 'Contact', fill: { o: C.paper }, rows: [
    '................', '................', '................', '################', '##oooooooooooo##', '#o#oooooooooo#o#', '#oo#oooooooo#oo#', '#ooo#oooooo#ooo#',
    '#oooo#oooo#oooo#', '#ooooo####ooooo#', '#oooooooooooooo#', '#oooooooooooooo#', '################', '................', '................', '................'] },
  resume: { label: 'Resume', fill: {}, rows: [
    '................', '.......##.......', '.......##.......', '.......##.......', '.......##.......', '.......##.......', '...##..##..##...', '....##.##.##....',
    '.....######.....', '......####......', '.......##.......', '................', '.#............#.', '.#............#.', '.##############.', '................'] },
  loading: { label: 'Loading', fill: { o: C.butter }, rows: [
    '................', '..############..', '...#oooooooo#...', '...#oooooooo#...', '....#oooooo#....', '.....#oooo#.....', '......#oo#......', '.......##.......',
    '.......##.......', '......#..#......', '.....#....#.....', '....#..oo..#....', '...#.oooooo.#...', '...#oooooooo#...', '..############..', '................'] },
  cursor: { label: 'Cursor', fill: { w: C.white }, rows: [
    '#...............', '##..............', '#w#.............', '#ww#............', '#www#...........', '#wwww#..........', '#wwwww#.........', '#wwwwww#........',
    '#wwwwwww#.......', '#wwwwwwww#......', '#wwwww#####.....', '#ww#ww#.........', '#w#.#ww#........', '##..#ww#........', '.....#ww#.......', '......##........'] },
};
const PSTAR = ['.......##.......', '.......##.......', '......#oo#......', '......#oo#......', '.....#oooo#.....', '######oooo######', '#oooooooooooooo#', '.#oooooooooooo#.',
  '..#oooooooooo#..', '...#oooooooo#...', '...#oooooooo#...', '..#oooo##oooo#..', '..#ooo#..#ooo#..', '.#ooo#....#ooo#.', '.#oo#......#oo#.', '.###........###.'];

function pixelSvg(rows, fills, px, label) {
  rows.forEach((r, i) => { if (r.length !== 16) throw new Error(`${label} row ${i} has ${r.length} cells`); });
  const paths = {};
  rows.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch === '.') return;
    (paths[ch] = paths[ch] || []).push(`M${x} ${y}h1v1h-1z`);
  }));
  const colour = (ch) => ch === '#' ? C.ink : fills[ch];
  const body = Object.entries(paths).map(([ch, d]) => {
    if (!colour(ch)) throw new Error(`${label}: no colour for ${ch}`);
    return `<path d="${d.join('')}" fill="${colour(ch)}"></path>`;
  }).join('');
  return `<svg width="${px}" height="${px}" viewBox="0 0 16 16" shape-rendering="crispEdges" role="img" aria-label="${label} icon">${body}</svg>`;
}

// ---------- vector star (one geometry, several materials)
function starPoints(cx, cy, R, r, jitter = 0) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const rad = (i % 2 ? r : R) + (jitter ? jitter * Math.sin(i * 2.3 + 1) : 0);
    pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]);
  }
  return pts;
}
const fmt = (pts) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const STAR = fmt(starPoints(50, 54, 44, 19));
// "drawn" star: same geometry, slightly irregular, open path with a small overshoot like a pen stroke
const drawn = starPoints(50, 54, 44, 19, 3.2);
const DRAWN = 'M' + drawn.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L') + ` L${(drawn[0][0] + 6).toFixed(1)} ${(drawn[0][1] + 8).toFixed(1)}`;

const starGold = `<svg width="120" height="120" viewBox="0 0 100 100" aria-hidden="true"><polygon points="${STAR}" fill="${C.gold}" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"></polygon></svg>`;
const starInk = `<svg width="120" height="120" viewBox="0 0 100 100" aria-hidden="true"><path d="${DRAWN}" fill="none" stroke="${C.ink}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"></path></svg>`;
const starPaper = `<svg width="120" height="120" viewBox="0 0 108 108" aria-hidden="true"><g transform="rotate(-9 54 54)"><polygon points="${STAR}" fill="${C.ink}" transform="translate(5 5)"></polygon><polygon points="${STAR}" fill="${C.paper}" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"></polygon></g></svg>`;
const starPixel = pixelSvg(PSTAR, { o: C.gold }, 112, 'Pixel star').replace('role="img" aria-label="Pixel star icon"', 'aria-hidden="true"');

// ---------- tape
const tape = `<svg width="200" height="70" viewBox="0 0 200 70" aria-hidden="true"><g transform="rotate(-5 100 35)"><polygon points="12,14 188,14 182,20 188,26 182,32 188,38 182,44 188,50 188,56 12,56 18,50 12,44 18,38 12,32 18,26 12,20" fill="${C.butter}" fill-opacity="0.88" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round"></polygon><line x1="30" y1="24" x2="170" y2="24" stroke="${C.ink}" stroke-opacity="0.12" stroke-width="2"></line><line x1="30" y1="46" x2="170" y2="46" stroke="${C.ink}" stroke-opacity="0.12" stroke-width="2"></line></g></svg>`;

// ---------- paperclip
const clip = `<svg width="54" height="140" viewBox="-2 -2 40 106" aria-hidden="true"><path d="M26 30 V80 A8 8 0 0 1 10 80 V18 A12 12 0 0 1 34 18 V84 A16 16 0 0 1 2 84 V30" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"></path></svg>`;

// ---------- torn edge (deterministic jag)
let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
const tornPts = [];
for (let x = 0; x <= 1264; x += 10 + Math.floor(rnd() * 14)) tornPts.push(`${x},${(34 + rnd() * 14).toFixed(1)}`);
tornPts.push('1264,40');
const torn = `<svg width="100%" height="60" viewBox="0 0 1264 60" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,0 1264,0 ${tornPts.slice().reverse().join(' ')}" fill="${C.burg}"></polygon><polyline points="${tornPts.join(' ')}" fill="none" stroke="${C.ink}" stroke-width="1.5"></polyline></svg>`;

// ---------- visitor pass badge
let bars = ''; let bx = 40;
seed = 3;
while (bx < 262) { const w = 1 + Math.floor(rnd() * 4); bars += `<rect x="${bx}" y="382" width="${w}" height="34" fill="${C.ink}"></rect>`; bx += w + 1 + Math.floor(rnd() * 3); }
const badge = `<svg width="300" height="470" viewBox="0 0 300 470" role="img" aria-label="Visitor pass badge reading V., Digital Universe">
<rect x="134" y="0" width="32" height="44" fill="${C.burg}" stroke="${C.ink}" stroke-width="2"></rect>
<rect x="122" y="38" width="56" height="26" rx="5" fill="${C.grey}" stroke="${C.ink}" stroke-width="2"></rect>
<rect x="138" y="58" width="24" height="22" rx="4" fill="none" stroke="${C.ink}" stroke-width="3"></rect>
<rect x="26" y="84" width="260" height="370" rx="12" fill="${C.ink}"></rect>
<rect x="18" y="76" width="260" height="370" rx="12" fill="${C.butter}" stroke="${C.ink}" stroke-width="2"></rect>
<rect x="124" y="92" width="52" height="10" rx="5" fill="${C.paper}" stroke="${C.ink}" stroke-width="2"></rect>
<text x="40" y="136" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1.6" fill="${C.ink}">VISITOR PASS · NO. 001</text>
<line x1="40" y1="148" x2="256" y2="148" stroke="${C.ink}" stroke-width="1.5"></line>
<text x="36" y="262" font-family="Fraunces, serif" font-size="128" font-weight="600" fill="${C.burg}">V.</text>
<text x="40" y="300" font-family="Fraunces, serif" font-size="20" fill="${C.ink}">Digital Universe</text>
<text x="40" y="336" font-family="IBM Plex Mono, monospace" font-size="11" fill="${C.muted}">ACCESS: ALL AREAS</text>
<text x="40" y="354" font-family="IBM Plex Mono, monospace" font-size="11" fill="${C.muted}">VALID: WHILE CURIOUS</text>
${bars}
<g transform="translate(214 176) scale(2.6)">${pixelSvg(PSTAR, { o: C.gold }, 16, 'x').replace(/<svg[^>]*>/, '').replace('</svg>', '')}</g>
</svg>`;

// ---------- page helpers
const H = (t) => `<h2 style="margin: 0; font-family: 'Fraunces', serif; font-weight: 500; font-size: 30px">${t}</h2>`;
const label = (t) => `<div style="font-family: 'IBM Plex Mono', monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: ${C.muted}">${t}</div>`;
const cell = (art, name, note) => `<div style="display: flex; flex-direction: column; gap: 10px; align-items: flex-start"><div style="height: 140px; display: flex; align-items: center">${art}</div><div style="font-size: 15px; font-weight: 600">${name}</div><div style="font-size: 13px; line-height: 1.45; color: ${C.muted}">${note}</div></div>`;

const iconCells = Object.values(ICONS).map((ic) => `<div style="display: flex; flex-direction: column; gap: 10px; align-items: center"><div style="width: 96px; height: 96px; display: flex; align-items: center; justify-content: center; background: ${C.white}; border: 1.5px solid ${C.ink}">${pixelSvg(ic.rows, ic.fill, 64, ic.label)}</div><div style="display: flex; gap: 10px; align-items: center">${pixelSvg(ic.rows, ic.fill, 32, ic.label)}${pixelSvg(ic.rows, ic.fill, 16, ic.label)}</div><div style="font-family: 'IBM Plex Mono', monospace; font-size: 12px">${ic.label.toUpperCase()}</div></div>`).join('');

const btn = (txt, state, extra) => `<div style="display: flex; flex-direction: column; gap: 8px; align-items: flex-start"><button type="button" style="font-family: 'Silkscreen', monospace; font-size: 15px; padding: 10px 22px; min-height: 44px; color: ${C.ink}; border: 2px solid ${C.ink}; cursor: pointer; ${extra}">${txt}</button>${label(state)}</div>`;
const status = (txt, bg, glyph) => `<span style="display: inline-flex; align-items: center; gap: 8px; font-family: 'Silkscreen', monospace; font-size: 13px; padding: 6px 10px; border: 2px solid ${C.ink}; background: ${bg}; color: ${C.ink}"><span aria-hidden="true" style="font-family: 'IBM Plex Mono', monospace; font-weight: 500">${glyph}</span>${txt}</span>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Starter asset set</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&amp;family=IBM+Plex+Sans:wght@400;600&amp;family=IBM+Plex+Mono:wght@400;500&amp;family=Silkscreen&amp;display=swap">
<style>
body{margin:0}
</style>
</helmet>
<div style="width: 1360px; height: 2040px; box-sizing: border-box; padding: 48px; display: flex; flex-direction: column; gap: 44px; background-color: ${C.paper}; background-image: linear-gradient(rgba(42,26,20,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(42,26,20,0.07) 1px, transparent 1px); background-size: 24px 24px; color: ${C.ink}; font-family: 'IBM Plex Sans', sans-serif">
<div style="display: flex; flex-direction: column; gap: 6px">
${label('Stage 2 · Draft 2 · All original SVG')}
<h1 style="margin: 0; font-family: 'Fraunces', serif; font-weight: 500; font-size: 48px">Starter asset set</h1>
<p style="margin: 0; font-size: 17px; line-height: 1.6; max-width: 68ch">Eleven pieces (the visitor pass was dropped). Paper assets carry story and structure; pixel assets carry interface and status. Everything uses ink outlines and hard, unblurred shadows so the two materials share one finish.</p>
</div>

<section style="display: flex; flex-direction: column; gap: 18px">
${label('01 · Brand mark')}
${H('One star, four materials')}
<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px">
${cell(starGold, 'Gold', 'Editorial accents. Decoration only: gold fails as text.')}
${cell(starInk, 'Ink, drawn', 'Margin notes and annotations. Same geometry, slightly irregular line.')}
${cell(starPaper, 'Paper cut-out', 'Stickers and the about section. Hard ink shadow, slight tilt.')}
${cell(starPixel, 'Pixel', 'Interface: favicon, loading, small highlights.')}
</div>
</section>

<section style="display: flex; flex-direction: column; gap: 18px">
${label('02 · Paper kit')}
${H('Things that hold other things')}
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px">
${cell(tape, 'Tape', 'Fixes a note or screenshot to the page. Never placed on its own.')}
${cell(clip, 'Paperclip', 'Attaches a spec sheet or a link card to a project.')}
<div style="display: flex; flex-direction: column; gap: 10px; align-items: flex-start"><div style="height: 140px; display: flex; align-items: center"><div style="position: relative; width: 260px; padding: 18px 20px; background: ${C.blue}; border: 1.5px solid ${C.ink}; box-shadow: 5px 5px 0 ${C.ink}; background-image: radial-gradient(rgba(42,26,20,0.22) 1px, transparent 1.2px); background-size: 12px 12px; font-family: 'IBM Plex Mono', monospace; font-size: 13px; line-height: 1.5">NOTE · CURRENTLY LEARNING<br>[OWNER INPUT REQUIRED]</div></div><div style="font-size: 15px; font-weight: 600">Dotted note card</div><div style="font-size: 13px; line-height: 1.45; color: ${C.muted}">Paper blue needs this ink outline to show at all (1.30:1 on cream).</div></div>
</div>
<div style="display: flex; flex-direction: column; gap: 10px">
<div style="background: ${C.paper}">${torn}</div>
<div style="font-size: 15px; font-weight: 600">Torn edge</div>
<div style="font-size: 13px; line-height: 1.45; color: ${C.muted}">Only where a dark section meets a light one. The jag is generated once and fixed, not random on every load.</div>
</div>
</section>



<section style="display: flex; flex-direction: column; gap: 18px">
${label('04 · Pixel interface')}
${H('Icons, buttons, status')}
<div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 16px">
${iconCells}
</div>
<div style="font-size: 13px; color: ${C.muted}">Each icon shown at 64, 32 and 16 px. Drawn on a 16 × 16 grid; only whole-number multiples keep the pixels crisp.</div>
<div style="display: flex; gap: 32px; flex-wrap: wrap; align-items: flex-start; margin-top: 8px">
${btn('Start', 'Default', `background: ${C.paper}; box-shadow: inset -3px -3px 0 ${C.grey}, inset 3px 3px 0 ${C.white}`)}
${btn('Start', 'Hover', `background: ${C.butter}; box-shadow: inset -3px -3px 0 ${C.grey}, inset 3px 3px 0 ${C.white}, 4px 4px 0 ${C.ink}`)}
${btn('Start', 'Pressed', `background: ${C.paper}; box-shadow: inset 3px 3px 0 ${C.grey}, inset -3px -3px 0 ${C.white}; transform: translate(2px, 2px)`)}
${btn('Start', 'Keyboard focus', `background: ${C.paper}; box-shadow: inset -3px -3px 0 ${C.grey}, inset 3px 3px 0 ${C.white}; outline: 3px dashed ${C.burg}; outline-offset: 4px`)}
</div>
<div style="display: flex; gap: 16px; flex-wrap: wrap; align-items: center; margin-top: 8px">
${status('Completed', '#CFE3D3', '✓')}
${status('In progress', C.butter, '…')}
${status('Planned', C.blue, '○')}
${status('Discontinued', '#E2D6CF', '×')}
</div>
<div style="font-size: 13px; color: ${C.muted}; max-width: 80ch">Status never relies on colour alone: each badge has a word and a glyph. v1 will only show the states your two projects actually have.</div>
</section>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1360,"height":2040}}'>
class Component extends DCLogic {
renderVals() {
return {};
}
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT, html);
console.log('ok', html.length, 'chars');
