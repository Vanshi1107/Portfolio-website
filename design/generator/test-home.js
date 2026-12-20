const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
const ci=html.indexOf('class Component extends DCLogic'); const si=html.indexOf('>', html.lastIndexOf('<script', ci))+1; const m=[null, html.slice(si, html.indexOf('</script>', ci))];
class DCLogic { constructor() { this.state = {}; } setState(p) { Object.assign(this.state, typeof p === 'function' ? p(this.state) : p); } }
const Component = new Function('DCLogic', m[1] + '\nreturn Component;')(DCLogic);
const c = new Component(); if (c.init) c.init(); if (c.state == null) c.state = {};
let v = c.renderVals(); let n = 0, bad = [];
for (const g of v.groups) for (const sk of g.items) {
  n++;
  if (sk.hasLogo === sk.noLogo) bad.push(sk.name + ' flags');
  if (sk.hasLogo && !/^\/_blob\/[0-9a-f]{32}$/.test(sk.logo)) bad.push(sk.name + ' url');
  if (sk.noLogo && !sk.mark) bad.push(sk.name + ' no mark');
}
const textTiles = v.groups.flatMap(g => g.items).filter(s => s.noLogo).map(s => s.name + '=' + s.mark);
// pick a skill
v.groups[0].items[0].pick(); v = c.renderVals();
console.log('skills', n, 'textTiles', textTiles.join(', '), 'picked', v.skillName, '| used', v.skillUsed, '| bad', bad);
// unresolved top-level holes
const holes = [...html.matchAll(/\{\{\s*([\w.]+)\s*\}\}/g)].map(x => x[1].split('.')[0]);
const loopVars = new Set(['g', 'sk', 'p', 'item', 'a', 'b', 'l', 't', 'x', 'n', 'c', 'row', 'box', 'link', 'chip', 'f']);
const missing = [...new Set(holes)].filter(h => !(h in v) && !loopVars.has(h) && h !== 'true' && h !== 'false');
console.log('missing top-level holes:', missing);
