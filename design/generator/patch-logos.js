const fs = require('fs');
const dir = process.argv[2];
const LOGO = {
 'Python': 'ea02f84c0761725dfac0aa82279bdccf', 'C++': 'c9939d1be68d39c3af715de236c865a8',
 'JavaScript': 'cd7cd58794cc38fba390ea6ee6f3c1c8', 'LangChain': 'b1a2828a38274f5a6cb6b71e3c203abf',
 'LangGraph': '3e8ef47cdbe8f2ea7a6d0200d61ad2dd', 'FastAPI': '62b6bc8577af42a48af5446e7ea6af38',
 'Node.js': 'f3c7b77431f0c147042e5891d3099d01', 'React': '0fca39e479d2531609de49d96a9278ce',
 'HTML': '78175460a9f73b3338c37d4f1fb91553', 'CSS': '053540aa7da3bfdf04f025aaaa5e0437',
 'Tailwind CSS': 'f5f70c9e29d6ede275cfdb4d9165d902', 'Streamlit': '13ddc13f8b59a8fedcddab984412cac6',
 'PostgreSQL': '9bb2aaafe4515359c811b8df2867eed0', 'SQLite': 'b27d84fca58e5c1c0916872dd1dd7b59',
 'MongoDB': 'f8908a39266bdc09b061c74406b917d8', 'Git': '8e932a2901bf0cbbe9611e41d8478a26',
 'GitHub': '6172f2756e2527766760ff7075a0a3f6', 'VS Code': 'f79872192b8cf9aaeb03f111d666bc37',
 'Vercel': 'eaceb01552a932150de467cb55ecefd0', 'Pandas': '21506cb511286c693b81514e0bff02da',
 'NumPy': '204b5018b95c15c3e7d5d03e008df0e8', 'scikit-learn': '624278b603d5ac48daaca635b964d157',
};
function rep(src, a, b) { if (src.split(a).length !== 2) throw new Error('not unique: ' + a.slice(0, 60)); return src.replace(a, () => b); }
let h = fs.readFileSync(dir + '/home.js', 'utf8');
let e = fs.readFileSync(dir + '/extra.js', 'utf8');

// logos
const logoLine = 'const LOGO = ' + JSON.stringify(Object.fromEntries(Object.entries(LOGO).map(([k, v]) => [k, '/_blob/' + v]))) + ';';
h = rep(h, "const MARK = { 'REST APIs': '{ }', 'SQL': 'SQL' };", "const MARK = { 'REST APIs': '{ }', 'SQL': 'SQL', 'C': 'C' };\n" + logoLine);
h = rep(h, "name, mark: MARK[name] || 'LOGO', selected:", "name, mark: MARK[name] || '', logo: LOGO[name] || '', hasLogo: !!LOGO[name], noLogo: !LOGO[name], selected:");
e = rep(e, `<span style="width: 36px; height: 36px; border: 1.5px dashed \${C.muted}; display: flex; align-items: center; justify-content: center; \${mono}; font-size: 9px; color: \${C.muted}">{{ sk.mark }}</span>`,
 `<sc-if value="{{ sk.hasLogo }}" hint-placeholder-val="{{ true }}"><img src="{{ sk.logo }}" alt="" width="36" height="36" style="display: block; width: 36px; height: 36px; object-fit: contain"></sc-if><sc-if value="{{ sk.noLogo }}" hint-placeholder-val="{{ false }}"><span style="width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; \${mono}; font-weight: 600; font-size: 14px; color: \${C.ink}">{{ sk.mark }}</span></sc-if>`);
e = rep(e, `<p style="margin: 0; font-size: 13px; color: \${C.muted}">Mockup note: logo spaces stay empty until we add the official files. SQL and REST APIs have no official logo, so they get a text tile.</p>`,
 `<p style="margin: 0; font-size: 13px; color: \${C.muted}">Logos: Devicon (MIT) and Simple Icons (CC0). C, SQL and REST APIs have no official logo, so they get a text tile.</p>`);

// removals
e = rep(e, /<div style="position: absolute; left: 0; right: 0; bottom: 0;[\s\S]*?toolkit\.exe<\/span>\n<\/div>\n/.exec(e)[0], '');
e = rep(e, 'padding: 32px 32px 92px;', 'padding: 32px;');
h = rep(h, `<div style="font-family: 'IBM Plex Mono', monospace; font-size: 13px; color: \${C.muted}" aria-hidden="true">&gt; booting V. … ok</div>\n`, '');
h = rep(h, `<span style="font-family: 'IBM Plex Mono', monospace; font-size: 13px; letter-spacing: 0.1em; color: \${C.muted}">02 / WORK</span>\n`, '');
e = rep(e, "${label('03 / TOOLKIT')}", '');
e = rep(e, "${label('04 / ABOUT')}", '');
e = rep(e, "${label('05 / CONTACT', C.lav)}", '');

// resume: no file yet
e = rep(e, "${linkBtn('Resume', 'PDF · file to add', C.orange, '#contact')}", "${linkBtn('Resume', 'PDF', C.orange, '#contact')}");

fs.writeFileSync(dir + '/home.js', h);
fs.writeFileSync(dir + '/extra.js', e);
console.log('patched');
