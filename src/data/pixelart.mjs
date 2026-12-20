// Ported from design/generator/pixelart.js (original 32x32 art).
// Original 32x32 pixel illustrations for the two projects. Exports SVG strings.
const C = { ink: '#2A1A14', cream: '#F3EAD3', white: '#FFFDF6', orange: '#D2702A', teal: '#2E8079', purple: '#4A3B7C', yellow: '#E9C44E', green: '#3E8A4F', greenD: '#2F6B47', soil: '#D9C7A2', root: '#6B5A4E' };

function Grid(n) {
  const g = Array.from({ length: n }, () => Array(n).fill(null));
  const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < n && y < n) g[y][x] = c; };
  const rect = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
  const box = (x0, y0, x1, y1, fill) => { rect(x0, y0, x1, y1, C.ink); rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, fill); };
  const line = (x0, y0, x1, y1, c, thick = 1) => { // Bresenham
    let dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx + dy;
    for (;;) { for (let t = 0; t < thick; t++) set(x0 + t, y0, c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * err; if (e2 >= dy) { err += dy; x0 += sx; } if (e2 <= dx) { err += dx; y0 += sy; } }
  };
  const blob = (cx, cy, rx, ry, fill) => { // filled ellipse with ink outline
    const inside = (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (inside(x, y)) set(x, y, fill);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!inside(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => inside(x + a, y + b))) set(x, y, C.ink);
  };
  const svg = (px, label) => {
    const paths = {};
    g.forEach((row, y) => row.forEach((c, x) => { if (c) (paths[c] = paths[c] || []).push(`M${x} ${y}h1v1h-1z`); }));
    const body = Object.entries(paths).map(([c, d]) => `<path d="${d.join('')}" fill="${c}"></path>`).join('');
    return `<svg width="${px}" height="${px}" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="${label}">${body}</svg>`;
  };
  return { set, rect, box, line, blob, svg };
}

function metro(px) {
  const g = Grid(32);
  g.line(2, 14, 29, 14, C.orange); g.line(2, 15, 29, 15, C.orange);      // orange line
  g.rect(23, 3, 24, 28, C.teal);                                         // teal line
  g.line(3, 27, 27, 3, C.purple, 2);                                     // purple diagonal
  // stations: interchanges larger, ends smaller
  g.box(15, 12, 18, 17, C.white);   // orange x purple
  g.box(21, 12, 26, 17, C.white);   // orange x teal
  g.box(21, 5, 26, 9, C.white);     // purple x teal
  [[1, 13], [28, 13], [22, 1], [22, 27], [2, 26]].forEach(([x, y]) => g.box(x, y, x + 2, y + 2, C.white));
  // train on the orange line
  g.box(5, 11, 12, 16, C.yellow);
  g.set(7, 12, C.white); g.set(8, 12, C.white); g.set(10, 12, C.white); g.set(11, 12, C.white);
  g.set(6, 17, C.ink); g.set(11, 17, C.ink);
  return g.svg(px, 'Pixel illustration: a metro map with three lines, interchange stations and a small train');
}

function sprout(px) {
  const g = Grid(32);
  g.rect(0, 18, 31, 31, C.soil);                     // soil
  g.rect(0, 17, 31, 17, C.ink);                      // ground line
  g.rect(15, 7, 16, 16, C.greenD);                   // stem
  g.blob(11, 9, 4, 2.4, C.green);                    // left leaf
  g.blob(20, 5, 4.4, 2.6, C.green);                  // right leaf
  g.rect(15, 7, 16, 9, C.greenD);                    // keep stem visible through leaf outlines
  // roots branch like a tree data structure
  g.rect(15, 18, 16, 21, C.root);
  g.line(15, 21, 9, 25, C.root, 2); g.line(16, 21, 22, 25, C.root, 2);
  g.line(9, 25, 6, 29, C.root, 2); g.line(9, 25, 12, 29, C.root, 2);
  g.line(22, 25, 19, 29, C.root, 2); g.line(22, 25, 25, 29, C.root, 2);
  [[8, 24], [21, 24], [5, 28], [11, 28], [18, 28], [24, 28]].forEach(([x, y]) => g.box(x, y, x + 2, y + 2, C.yellow));
  return g.svg(px, 'Pixel illustration: a sprout whose roots branch like a tree, ending in small nodes');
}

export { metro, sprout };
