// Toolkit (grouped), About and Contact sections for the homepage mockup.
module.exports = function (C, ctl, pxStar) {
  const mono = "font-family: 'IBM Plex Mono', monospace";
  const label = (t, color = C.muted) => `<span style="${mono}; font-size: 13px; letter-spacing: 0.1em; color: ${color}">${t}</span>`;
  const h2 = (t, color = C.ink) => `<h2 style="margin: 0; font-family: 'Fraunces', serif; font-weight: 500; font-size: clamp(36px, 4.6vw, 56px); line-height: 1.05; color: ${color}">${t}</h2>`;
  const row = (k, v) => `<div style="display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 12px; padding: 9px 0; border-bottom: 1px solid rgba(42,26,20,0.3)"><span style="color: ${C.muted}">${k}</span><span>${v}</span></div>`;
  const ctlBtn = (lbl, g, h) => `<button type="button" onClick="{{ ${h} }}" aria-label="${lbl}" style="width: 44px; height: 32px; padding: 0; background: none; border: 0; cursor: pointer; display: flex; align-items: center; justify-content: center">${ctl(g)}</button>`;
  const linkBtn = (t, sub, bg, href) => `<a href="${href}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''} style="display: inline-flex; flex-direction: column; gap: 4px; text-decoration: none; color: ${C.ink}; padding: 12px 18px; min-height: 48px; box-sizing: border-box; background: ${bg}; border: 2px solid ${C.cream}; box-shadow: inset -3px -3px 0 rgba(42,26,20,0.25), inset 3px 3px 0 rgba(255,255,255,0.6), 5px 5px 0 ${C.cream}"><span style="font-family: 'Silkscreen', monospace; font-size: 15px">${t}</span><span style="${mono}; font-size: 11px">${sub}</span></a>`;
  const paperStar = `<svg width="84" height="84" viewBox="0 0 108 108" aria-hidden="true"><g transform="rotate(12 54 54)"><polygon points="50.0,10.0 61.2,38.6 91.8,40.4 68.1,59.9 75.9,89.6 50.0,73.0 24.1,89.6 31.9,59.9 8.2,40.4 38.8,38.6" fill="${C.ink}" transform="translate(5 5)"></polygon><polygon points="50.0,10.0 61.2,38.6 91.8,40.4 68.1,59.9 75.9,89.6 50.0,73.0 24.1,89.6 31.9,59.9 8.2,40.4 38.8,38.6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"></polygon></g></svg>`;
  const clip = `<svg width="30" height="78" viewBox="-2 -2 40 106" aria-hidden="true" style="position: absolute; top: -26px; left: 36px"><path d="M26 30 V80 A8 8 0 0 1 10 80 V18 A12 12 0 0 1 34 18 V84 A16 16 0 0 1 2 84 V30" fill="none" stroke="${C.ink}" stroke-width="3.4" stroke-linecap="round"></path></svg>`;

  return `
<section id="skills" style="max-width: 1280px; margin: 0 auto; padding: 48px clamp(20px, 4vw, 48px) clamp(56px, 8vw, 112px); display: flex; flex-direction: column; gap: 28px">
<div style="display: flex; flex-direction: column; gap: 6px">${h2('What I build with')}</div>
<div style="position: relative; background: ${C.beige}; border: 2px solid ${C.ink}; background-image: radial-gradient(rgba(42,26,20,0.18) 1px, transparent 1.3px); background-size: 16px 16px; padding: 32px; display: flex; flex-direction: column; gap: 28px">
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 28px">
<sc-for list="{{ groups }}" as="g" hint-placeholder-count="4">
<div style="background: ${C.grey}; border: 2px solid ${C.ink}; box-shadow: 5px 5px 0 ${C.ink}; display: flex; flex-direction: column">
<div style="display: flex; align-items: center; justify-content: space-between; background: ${C.purple}; color: ${C.cream}; padding: 5px 6px 5px 10px; font-family: 'Silkscreen', monospace; font-size: 12px"><span>{{ g.file }}</span><span aria-hidden="true" style="display: inline-flex; gap: 3px">${ctl('_')}${ctl('×')}</span></div>
<div style="flex: 1; margin: 6px; padding: 16px 8px; background: ${C.white}; border: 1.5px solid ${C.ink}; display: flex; flex-wrap: wrap; gap: 14px 4px">
<sc-for list="{{ g.items }}" as="sk" hint-placeholder-count="2">
<div class="drift" style="box-sizing: border-box; {{ sk.driftStyle }}">
<button type="button" onClick="{{ sk.pick }}" aria-pressed="{{ sk.selected }}" style="width: 80px; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 6px 4px; background: none; border: 0; cursor: pointer; font: inherit; color: ${C.ink}">
<span style="box-sizing: border-box; {{ sk.tileStyle }}"><sc-if value="{{ sk.hasLogo }}" hint-placeholder-val="{{ true }}"><img src="{{ sk.logo }}" alt="" width="36" height="36" style="display: block; width: 36px; height: 36px; object-fit: contain"></sc-if><sc-if value="{{ sk.noLogo }}" hint-placeholder-val="{{ false }}"><span style="width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; ${mono}; font-weight: 600; font-size: 14px; color: ${C.ink}">{{ sk.mark }}</span></sc-if></span>
<span style="box-sizing: border-box; {{ sk.labelStyle }}">{{ sk.name }}</span>
</button>
</div>
</sc-for>
</div>
<div style="padding: 2px 10px 6px; ${mono}; font-size: 11px">{{ g.count }}</div>
</div>
</sc-for>
</div>
<sc-if value="{{ hasSkill }}" hint-placeholder-val="{{ false }}">
<div style="max-width: 400px; background: ${C.grey}; border: 2px solid ${C.ink}; box-shadow: 5px 5px 0 ${C.ink}">
<div style="display: flex; align-items: center; justify-content: space-between; background: ${C.purple}; color: ${C.cream}; padding: 4px 4px 4px 10px; font-family: 'Silkscreen', monospace; font-size: 12px"><span>{{ skillFile }}</span>${ctlBtn('Close', '×', 'closeSkill')}</div>
<div style="margin: 6px; padding: 14px; background: ${C.white}; border: 1.5px solid ${C.ink}; ${mono}; font-size: 13px; line-height: 1.6">{{ skillName }}<sc-if value="{{ hasUsed }}" hint-placeholder-val="{{ true }}"><br>Used in: {{ skillUsed }}</sc-if></div>
</div>
</sc-if>
</div>
<p style="margin: 0; font-size: 13px; color: ${C.muted}">Logos: Devicon (MIT) and Simple Icons (CC0). C, SQL and REST APIs have no official logo, so they get a text tile.</p>
</section>

<section id="about" style="border-top: 1.5px solid ${C.ink}; background: ${C.beige}">
<div style="max-width: 1280px; margin: 0 auto; padding: clamp(56px, 8vw, 112px) clamp(20px, 4vw, 48px); display: flex; flex-wrap: wrap; gap: 56px; align-items: flex-start">
<div style="flex: 999 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 22px">
<div style="display: flex; flex-direction: column; gap: 6px">${h2('About me')}</div>
<p style="margin: 0; font-family: 'Fraunces', serif; font-style: italic; font-size: clamp(24px, 2.6vw, 34px); line-height: 1.3; max-width: 30ch; color: ${C.purple}">Watching my cousins build projects made me curious about what goes on behind the screen.</p>
<div style="display: flex; flex-direction: column; gap: 14px; font-size: 17px; line-height: 1.65; max-width: 62ch">
<p style="margin: 0">Hi, I'm Vanshika. I found myself wanting to understand how things worked and, eventually, how I could build something of my own. That curiosity is what got me into computer science, and now I study it at Graphic Era University.</p>
<p style="margin: 0">I'm interested in software development, AI and learning how technology works behind the scenes. I've worked with languages like C++ and Python, and my projects have taken me into backend development, databases and machine learning.</p>
<p style="margin: 0">I enjoy projects where I can turn an idea into something real, try out new tools and learn along the way.</p>
</div>
</div>
<div style="flex: 1 1 340px; min-width: 0; position: relative; padding-top: 24px">
<div style="position: absolute; top: -14px; right: 8px; z-index: 2">${paperStar}</div>
<div style="position: relative; background: ${C.white}; border: 2px solid ${C.ink}; box-shadow: 6px 6px 0 ${C.ink}; padding: 30px 24px 22px; transform: rotate(-1.2deg); ${mono}; font-size: 14px">
${clip}
<div style="font-size: 12px; letter-spacing: 0.1em; color: ${C.muted}; margin-bottom: 8px">FILE · ABOUT.TXT</div>
<div style="border-top: 1.5px solid ${C.ink}">
${row('DEGREE', 'B.Tech, Computer Science and Engineering')}
${row('UNIVERSITY', 'Graphic Era (Deemed to be University)')}
${row('GRADUATING', '2029')}
${row('INTERESTS', 'Software development, AI, how things work')}
${row('BASED IN', 'Dehradun, for college')}
</div>
</div>
<p style="margin: 16px 0 0; font-size: 13px; color: ${C.muted}">Live site: the star sticker can be dragged around.</p>
</div>
</div>
</section>

<section id="contact" style="background: ${C.ink}; color: ${C.cream}">
<div style="max-width: 1280px; margin: 0 auto; padding: clamp(56px, 8vw, 112px) clamp(20px, 4vw, 48px) 40px; display: flex; flex-direction: column; gap: 28px">
<div style="display: flex; flex-direction: column; gap: 6px">${h2('Say hello.', C.cream)}</div>
<p style="margin: 0; font-size: 18px; line-height: 1.6; max-width: 56ch">Email is the quickest way to reach me. My code lives on GitHub.</p>
<div style="display: flex; flex-wrap: wrap; gap: 22px; padding: 8px 0 24px">
${linkBtn('GitHub', 'github.com/Vanshi1107', C.cream, 'https://github.com/Vanshi1107')}
${linkBtn('LinkedIn', 'in/vanshika-maheshwari-9a6504', C.lav, 'https://www.linkedin.com/in/vanshika-maheshwari-9a6504')}
${linkBtn('Email', 'vanshika.maheshwari1107@gmail.com', C.yellow, 'mailto:vanshika.maheshwari1107@gmail.com')}
${linkBtn('Resume', 'PDF', C.orange, '#contact')}
</div>
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; padding-top: 20px; border-top: 1.5px solid rgba(243,234,211,0.35); ${mono}; font-size: 12px; color: ${C.lav}"><span>Vanshika Maheshwari · V. / Digital Universe · 2026</span><span>Mockup · sample copy, not final</span></div>
</div>
</section>
`;
};
