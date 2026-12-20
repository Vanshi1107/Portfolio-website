// Generates project/Home.dc.html: interactive homepage mockup (hero, folder, popup, skills).
const fs = require('fs');
const path = require('path');
const { metro, sprout } = require('./pixelart');
const OUT = path.join(__dirname, '..', 'canvas', 'Home.dc.html');

const C = { cream: '#F3EAD3', beige: '#E8DCC2', ink: '#2A1A14', muted: '#6B5A4E', indigo: '#2F3466', blue: '#5B7DB1', blueL: '#8FAAD3', purple: '#4A3B7C', lav: '#BDB6DE', teal: '#2E8079', tealL: '#8CC7BF', orange: '#D2702A', yellow: '#E9C44E', grey: '#C9C3B5', white: '#FFFDF6' };

const pxStar = `<svg width="18" height="18" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="M7 0h2v2h1v2h1v1h5v2h-1v1h-1v1h-1v2h1v2h1v2h-3v-1h-2v-1h-2v1h-2v1h-3v-2h1v-2h1v-2h-1v-1h-1v-1h-1v-2h5v-1h1v-2h1z" fill="${C.ink}"></path><path d="M7 2h2v3h1v1h5v1h-1v1h-1v1h-1v2h1v2h1v1h-1v-1h-2v-1h-4v1h-2v1h-1v-1h1v-2h1v-2h-1v-1h-1v-1h-1v-1h5v-1h1z" fill="${C.yellow}"></path></svg>`;

// Win98 title-bar controls (decorative in the mini windows)
const ctl = (g) => `<span style="width: 18px; height: 16px; display: inline-flex; align-items: center; justify-content: center; background: ${C.grey}; border: 1.5px solid ${C.ink}; box-shadow: inset -2px -2px 0 #9A9385, inset 2px 2px 0 #FFFFFF; font-family: 'IBM Plex Mono', monospace; font-size: 11px; line-height: 1; color: ${C.ink}">${g}</span>`;
const ctls = `<span aria-hidden="true" style="display: inline-flex; gap: 3px">${ctl('_')}${ctl('□')}${ctl('×')}</span>`;
const titleBar = (t) => `<div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; background: ${C.purple}; color: ${C.cream}; padding: 5px 6px 5px 10px; font-family: 'Silkscreen', monospace; font-size: 12px; letter-spacing: 0.02em">${t}${ctls}</div>`;
const chip = (t) => `<span style="font-family: 'IBM Plex Mono', monospace; font-size: 12px; padding: 3px 8px; border: 1.5px solid ${C.ink}; background: ${C.cream}">${t}</span>`;
const draftTag = `<span style="font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: ${C.muted}">DRAFT · UNVERIFIED</span>`;

const miniWindow = (handler, file, art, name, desc, chips, status, meta) => `<button type="button" class="win" onClick="{{ ${handler} }}" aria-label="Open ${name} case study" style="flex: 0 0 320px; scroll-snap-align: start; display: flex; flex-direction: column; padding: 0; text-align: left; font: inherit; color: ${C.ink}; background: ${C.grey}; border: 2px solid ${C.ink}; cursor: pointer">
${titleBar(file)}
<div style="margin: 8px 8px 0; height: 170px; display: flex; align-items: center; justify-content: center; background: ${C.cream}; border: 1.5px solid ${C.ink}; background-image: linear-gradient(rgba(42,26,20,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(42,26,20,0.06) 1px, transparent 1px); background-size: 8px 8px">${art}</div>
<div style="margin: 8px; padding: 14px; background: ${C.white}; border: 1.5px solid ${C.ink}; display: flex; flex-direction: column; gap: 8px">
<span style="font-family: 'Fraunces', serif; font-size: 22px; font-weight: 600; line-height: 1.15">${name}</span>
<span style="font-size: 14px; line-height: 1.5">${desc}</span>
<span style="display: flex; flex-wrap: wrap; gap: 6px">${chips.map(chip).join('')}</span>
<span style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: 2px"><span style="font-family: 'Silkscreen', monospace; font-size: 11px; padding: 3px 8px; border: 1.5px solid ${C.ink}; background: ${C.lav}">${status}</span><span style="font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: ${C.muted}">${meta}</span></span>
</div>
</button>`;

const notepad = (file, title, body, extraStyle = '') => `<div style="background: ${C.grey}; border: 2px solid ${C.ink}; box-shadow: 5px 5px 0 ${C.ink}; ${extraStyle}">
${titleBar(file + ' — Notepad')}
<div style="margin: 6px; padding: 14px 16px; background: ${C.white}; border: 1.5px solid ${C.ink}; font-family: 'IBM Plex Mono', monospace; font-size: 13px; line-height: 1.6; display: flex; flex-direction: column; gap: 6px">
<span style="font-weight: 500">${title}</span>
<span>${body}</span>
</div>
</div>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Homepage mockup</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&amp;family=IBM+Plex+Sans:wght@400;500;600&amp;family=IBM+Plex+Mono:wght@400;500&amp;family=Silkscreen&amp;display=swap">
<style>
body{margin:0}
a{color:${C.ink}}a:hover{color:${C.purple}}
button:focus-visible,a:focus-visible{outline:3px dashed ${C.purple};outline-offset:4px}
@keyframes blink{50%{opacity:0}}
@keyframes stepin{from{transform:translateX(-14px)}}
@keyframes settle{from{transform:translateY(16px) rotate(-5deg)}}
@keyframes drift{50%{transform:translateY(-3px)}}
.cur{animation:blink 1.1s steps(1) infinite}
.logic{display:inline-block;animation:stepin .45s steps(4)}
.chaos{display:inline-block;animation:settle .8s cubic-bezier(.2,.8,.2,1) .35s backwards}
.drift{animation:drift 7s ease-in-out infinite}
.win{box-shadow:6px 6px 0 ${C.ink};transition:transform .24s cubic-bezier(.2,.8,.2,1),box-shadow .24s cubic-bezier(.2,.8,.2,1)}
.win:hover,.win:focus-visible{transform:translate(-3px,-3px);box-shadow:9px 9px 0 ${C.ink}}
@media (prefers-reduced-motion: reduce){.cur,.logic,.chaos,.drift{animation:none}.win{transition:none}.win:hover,.win:focus-visible{transform:none}}
</style>
</helmet>
<div style="background: ${C.cream}; color: ${C.ink}; font-family: 'IBM Plex Sans', sans-serif; min-height: 100vh">

<header style="max-width: 1280px; margin: 0 auto; padding: 22px clamp(20px, 4vw, 48px); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px">
<a href="#top" style="font-family: 'Fraunces', serif; font-size: 34px; font-weight: 600; text-decoration: none; color: ${C.ink}" aria-label="V., home">V.</a>
<nav aria-label="Main" style="display: flex; flex-wrap: wrap; align-items: center; gap: clamp(14px, 2.5vw, 32px); font-size: 16px; font-weight: 500">
<a href="#projects" style="text-decoration: none">Projects</a>
<a href="#skills" style="text-decoration: none">Skills</a>
<a href="#about" style="text-decoration: none">About</a>
<a href="#contact" style="text-decoration: none">Contact</a>
<a href="#contact" style="font-family: 'Silkscreen', monospace; font-size: 13px; text-decoration: none; padding: 10px 14px; min-height: 44px; box-sizing: border-box; display: inline-flex; align-items: center; background: ${C.yellow}; border: 2px solid ${C.ink}; box-shadow: inset -3px -3px 0 #B99A30, inset 3px 3px 0 #FFF3C4">Resume</a>
</nav>
</header>

<section id="top" style="background-image: linear-gradient(rgba(42,26,20,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(42,26,20,0.06) 1px, transparent 1px); background-size: 24px 24px; border-bottom: 1.5px solid ${C.ink}">
<div style="max-width: 1280px; margin: 0 auto; padding: clamp(40px, 7vw, 96px) clamp(20px, 4vw, 48px) clamp(56px, 8vw, 112px); display: flex; flex-wrap: wrap; gap: 48px; align-items: center">
<div style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 26px">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-family: 'IBM Plex Mono', monospace; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; color: ${C.muted}">${pxStar}<span>B.Tech CSE · Graphic Era University · Class of 2029</span></div>
<h1 style="margin: 0; font-family: 'Fraunces', serif; font-weight: 500; font-size: clamp(56px, 8.4vw, 124px); line-height: 0.98; letter-spacing: -0.015em">Vanshika Maheshwari</h1>
<p style="margin: 0; font-family: 'Fraunces', serif; font-weight: 400; font-size: clamp(26px, 3vw, 40px); line-height: 1.2">
<span style="display: block">A little bit of <span class="logic">logic</span><span class="cur" aria-hidden="true" style="display: inline-block; width: 0.42em; height: 0.78em; margin-left: 0.06em; background: ${C.ink}; vertical-align: -0.04em"></span></span>
<span style="display: block">A little bit of <em class="chaos" style="font-style: italic; color: ${C.purple}">chaos.</em></span>
</p>
<p style="margin: 0; font-size: clamp(17px, 1.4vw, 19px); line-height: 1.6; max-width: 54ch">I'm a Computer Science student at Graphic Era University, interested in software development, AI and how technology works behind the scenes.</p>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 20px">
<a href="#projects" style="font-family: 'Silkscreen', monospace; font-size: 16px; text-decoration: none; color: ${C.ink}; padding: 14px 22px; min-height: 48px; box-sizing: border-box; display: inline-flex; align-items: center; gap: 10px; background: ${C.orange}; border: 2px solid ${C.ink}; box-shadow: inset -3px -3px 0 #A5551C, inset 3px 3px 0 #F0A266, 5px 5px 0 ${C.ink}">Explore my work ▸</a>
<span style="font-family: 'IBM Plex Mono', monospace; font-size: 13px; color: ${C.muted}">or scroll ↓</span>
</div>
</div>
<div style="flex: 1 1 300px; min-width: 0; display: flex; justify-content: center">
<div style="position: relative; width: 100%; max-width: 360px; transform: rotate(2deg)">
<svg width="120" height="40" viewBox="0 0 120 40" aria-hidden="true" style="position: absolute; top: -18px; left: 50%; margin-left: -60px; z-index: 2"><polygon points="6,6 114,6 110,12 114,18 110,24 114,30 114,34 6,34 10,28 6,22 10,16 6,10" fill="${C.yellow}" fill-opacity="0.85" stroke="${C.ink}" stroke-width="1.5"></polygon></svg>
<div style="background: ${C.grey}; border: 2px solid ${C.ink}; box-shadow: 6px 6px 0 ${C.ink}">
${titleBar('hello.txt — Notepad')}
<div style="display: flex; gap: 14px; padding: 4px 10px; font-size: 13px; border-bottom: 1.5px solid #9A9385" aria-hidden="true"><span>File</span><span>Edit</span><span>Search</span><span>Help</span></div>
<div style="margin: 6px; padding: 16px; min-height: 150px; background: ${C.white}; border: 1.5px solid ${C.ink}; font-family: 'IBM Plex Mono', monospace; font-size: 14px; line-height: 1.7; white-space: pre-line">&gt; B.Tech CSE, class of 2029
&gt; based in Dehradun
&gt; building: things that are actually useful

&gt; status: online</div>
</div>
</div>
</div>
</div>
</section>

<section id="projects" style="max-width: 1280px; margin: 0 auto; padding: clamp(56px, 8vw, 112px) clamp(20px, 4vw, 48px) 48px; display: flex; flex-direction: column; gap: 28px">
<div style="display: flex; flex-direction: column; gap: 6px">
<h2 style="margin: 0; font-family: 'Fraunces', serif; font-weight: 500; font-size: clamp(36px, 4.6vw, 56px); line-height: 1.05">Selected work</h2>
</div>
<div>
<div role="tablist" aria-label="Work folder" style="display: flex; align-items: flex-end; padding-left: 4px; overflow-x: auto">
<sc-for list="{{ tabs }}" as="tab" hint-placeholder-count="3">
<button type="button" role="tab" aria-selected="{{ tab.selected }}" onClick="{{ tab.pick }}" style="box-sizing: border-box; {{ tab.style }}">
<span style="font-family: 'IBM Plex Mono', monospace; font-size: 13px; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; padding: 5px 10px; background: ${C.cream}; color: ${C.ink}; border: 1.5px solid ${C.ink}; white-space: nowrap">{{ tab.label }} →</span>
</button>
</sc-for>
</div>
<div role="tabpanel" style="box-sizing: border-box; {{ bodyStyle }}">
<sc-if value="{{ isProjects }}" hint-placeholder-val="{{ true }}">
<div style="display: flex; gap: 40px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 6px 14px 18px 6px">
${miniWindow('openMetro', 'metrogo.exe', metro(128), 'MetroGo', 'A Delhi Metro route planner that shows the fastest, cheapest and fewest-changes routes side by side.', ['C++17', 'SQLite', 'Bellman-Ford'], 'Deployed', 'TEAM OF 3 · 2026')}
${miniWindow('openRoot', 'studentroot.exe', sprout(128), 'Student Root', 'An early-warning dashboard that helps college advisors decide who to check in with first, and track the support that follows.', ['React 19', 'FastAPI', 'PostgreSQL', 'scikit-learn'], 'Live demo', 'SOLO · 2026')}
</div>
</sc-if>
<sc-if value="{{ isExperience }}" hint-placeholder-val="{{ false }}">
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 28px; padding: 6px 14px 14px 6px">
${notepad('tdh.txt', 'Tech Head · TDH (The Designovation HUB)', 'Since September 2026, current. A college club focused on AI and technology-driven projects, helping students build technical skills and portfolios.<br><a href="https://www.linkedin.com/company/thedesignnovationhub/" target="_blank" rel="noopener">LinkedIn ↗</a> &nbsp; <a href="https://www.instagram.com/tdhgeu" target="_blank" rel="noopener">Instagram ↗</a>')}
${notepad('code-in-place.txt', 'Code in Place · Stanford University', 'Completed June 2025. Python: control flow, loops, conditionals, graphics, lists and dictionaries, plus the course exam and a final project.')}
${notepad('aws-learning.txt', 'AWS Skill Builder · 3 learning paths', 'Cloud Practitioner Essentials (9 Oct 2025)<br>AI Practitioner Learning Plan (9 Oct 2025)<br>Cloud Essentials Knowledge Badge Readiness Path, with labs (10 Oct 2025)')}
</div>
</sc-if>
</div>
</div>
<p style="margin: 0; font-size: 13px; color: ${C.muted}">Project text comes from each project README and live site, checked on 20 Dec 2026.</p>
</section>

${require("./extra")(C, ctl, pxStar)}

<sc-if value="{{ hasProject }}" hint-placeholder-val="{{ false }}">
<div style="box-sizing: border-box; {{ overlayStyle }}">
<div role="dialog" aria-modal="true" aria-labelledby="case-title" style="box-sizing: border-box; {{ dialogStyle }}">
<div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; background: ${C.purple}; color: ${C.cream}; padding: 0 4px 0 14px; min-height: 48px">
<span id="case-title" style="font-family: 'IBM Plex Mono', monospace; font-size: 14px; font-weight: 500">{{ proj.title }} — case file</span>
<span style="display: flex">
<button type="button" onClick="{{ toggleMax }}" aria-label="{{ maxLabel }}" style="width: 44px; height: 44px; padding: 0; background: none; border: 0; cursor: pointer; display: flex; align-items: center; justify-content: center">${ctl('□')}</button>
<button type="button" onClick="{{ closeProject }}" aria-label="Close case file" style="width: 44px; height: 44px; padding: 0; background: none; border: 0; cursor: pointer; display: flex; align-items: center; justify-content: center">${ctl('×')}</button>
</span>
</div>
<div style="flex: 1 1 auto; min-height: 0; display: flex; flex-wrap: wrap; margin: 6px; gap: 6px">
<nav aria-label="Case file sections" style="flex: 1 1 180px; max-width: 220px; min-width: 0; background: ${C.cream}; border: 1.5px solid ${C.ink}; padding: 12px 6px; display: flex; flex-direction: column; gap: 2px; overflow-y: auto">
<sc-for list="{{ proj.sections }}" as="s" hint-placeholder-count="9">
<a href="{{ s.href }}" style="font-size: 14px; text-decoration: none; padding: 6px 10px">{{ s.title }}</a>
</sc-for>
</nav>
<div style="flex: 999 1 420px; min-width: 0; min-height: 0; height: 100%; overflow-y: auto; background: ${C.white}; border: 1.5px solid ${C.ink}; padding: clamp(20px, 3vw, 36px); display: flex; flex-direction: column; gap: 28px; box-sizing: border-box">
<sc-for list="{{ proj.sections }}" as="s" hint-placeholder-count="9">
<section id="{{ s.id }}" style="display: flex; flex-direction: column; gap: 10px; max-width: 68ch">
<h3 style="margin: 0; font-family: 'Fraunces', serif; font-weight: 500; font-size: 26px">{{ s.title }}</h3>
<p style="margin: 0; font-size: 16px; line-height: 1.65">{{ s.body }}</p>
<sc-if value="{{ s.isArch }}" hint-placeholder-val="{{ false }}">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px; padding: 20px; border: 1.5px solid ${C.ink}; background-image: linear-gradient(rgba(42,26,20,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(42,26,20,0.06) 1px, transparent 1px); background-size: 16px 16px; font-family: 'IBM Plex Mono', monospace; font-size: 13px">
<sc-for list="{{ proj.arch }}" as="a" hint-placeholder-count="4">
<span style="display: inline-flex; align-items: center; gap: 10px"><span style="box-sizing: border-box; padding: 10px 14px; border: 2px solid ${C.ink}; {{ a.style }}">{{ a.label }}</span><span aria-hidden="true">{{ a.arrow }}</span></span>
</sc-for>
<span style="flex-basis: 100%; font-size: 12px; color: ${C.muted}">{{ proj.archNote }}</span>
</div>
</sc-if>
<sc-if value="{{ s.isLinks }}" hint-placeholder-val="{{ false }}">
<div style="display: flex; flex-wrap: wrap; gap: 14px">
<sc-for list="{{ proj.links }}" as="l" hint-placeholder-count="2">
<a href="{{ l.href }}" target="_blank" rel="noopener" style="font-family: 'Silkscreen', monospace; font-size: 14px; text-decoration: none; color: ${C.ink}; padding: 10px 16px; min-height: 44px; box-sizing: border-box; display: inline-flex; align-items: center; background: ${C.yellow}; border: 2px solid ${C.ink}; box-shadow: 4px 4px 0 ${C.ink}">{{ l.label }} ↗</a>
</sc-for>
</div>
</sc-if>
</section>
</sc-for>
</div>
</div>
<div style="display: flex; gap: 6px; margin: 0 6px 6px; font-size: 12px; font-family: 'IBM Plex Mono', monospace">
<span style="flex: 1; padding: 4px 8px; border: 1.5px solid #9A9385">On the live site: Esc closes · □ opens the full page</span>
<span style="padding: 4px 8px; border: 1.5px solid #9A9385">{{ proj.url }}</span>
</div>
</div>
</div>
</sc-if>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":4300}}'>
class Component extends DCLogic {
constructor(props) {
super(props);
this.state = { tab: 'projects', project: null, max: false, skill: null };
}
renderVals() {
const s = this.state;
const TABS = [
{ id: 'projects', label: 'Projects (2)', bg: '${C.blueL}', h: 58, z: 3 },
{ id: 'experience', label: 'Beyond code (3)', bg: '${C.blue}', h: 78, z: 2 },
];
const active = TABS.find((t) => t.id === s.tab);
const tabs = TABS.map((t, i) => {
const sel = t.id === s.tab;
return {
label: t.label, selected: sel ? 'true' : 'false',
pick: () => this.setState({ tab: t.id }),
style: 'position: relative; flex: 0 0 auto; display: flex; align-items: flex-start; height: ' + t.h + 'px; padding: 12px 40px 0 16px; margin-left: ' + (i ? '-14px' : '0') + '; margin-bottom: -2px; z-index: ' + (sel ? 5 : t.z) + '; background: ' + t.bg + '; border: 2px solid #2A1A14; border-bottom: ' + (sel ? '2px solid ' + t.bg : '2px solid #2A1A14') + '; border-radius: 12px 22px 0 0; cursor: pointer; font: inherit',
};
});
const bodyStyle = 'position: relative; z-index: 4; background: ' + active.bg + '; border: 2px solid #2A1A14; border-radius: 0 14px 14px 14px; padding: clamp(20px, 3vw, 40px); min-height: 440px; box-shadow: 8px 8px 0 #2A1A14';
const OI = '[OWNER INPUT REQUIRED]';
const mk = (prefix, list) => list.map(([title, body, kind]) => ({ title, body, isArch: kind === 'arch', isLinks: kind === 'links', id: prefix + '-' + title.toLowerCase().replace(/[^a-z]+/g, '-'), href: '#' + prefix + '-' + title.toLowerCase().replace(/[^a-z]+/g, '-') }));
const box = (list) => list.map(([label, bg], i) => ({ label, style: 'background: ' + bg, arrow: i < list.length - 1 ? '→' : '' }));
const PROJECTS = {
metro: { title: 'MetroGo', url: '/projects/metrogo',
arch: box([['Browser: HTML, CSS, JS', '#F3EAD3'], ['C++ server (cpp-httplib)', '#8FAAD3'], ['Router · Planner · Fares', '#BDB6DE'], ['SQLite', '#E9C44E']]),
archNote: 'Simplified from the project README. An offline importer turns the DMRC GTFS feed into the database: 262 stations, 327 track segments and 174 transfers, in 14 SQLite tables.',
links: [{ label: 'Live site', href: 'https://metro-planner-rosy.vercel.app/' }, { label: 'GitHub', href: 'https://github.com/Vanshi1107/Metro-Route-Planner' }],
sections: mk('metro', [
['Overview', 'A Delhi Metro journey planner for people who are new to the metro. Pick a start, a destination and what matters most; get the route, where to change, the time and the fare. Built for a project-based learning course by a team of three: Vanshika Maheshwari, Harshita Agrawal and Priyanshi Tamta.'],
['Problem', 'Most metro apps assume you already know what "towards Rithala" or "change at Kashmere Gate" means. MetroGo is built for someone who has just arrived in Delhi, and spells out the direction and every change in plain steps.'],
['Features', 'Fastest, cheapest and fewest-changes routes shown side by side. Search that understands line names and misspellings. Each journey drawn as a bar of coloured line blocks. Fares that follow DMRC distance slabs and say "fare not computed" instead of guessing. Accounts with saved journeys. An admin page to pause stations or suspend lines, with an impact preview first and every change logged.'],
['Tech stack', 'C++17, SQLite, cpp-httplib, plain HTML, CSS and JavaScript, Leaflet with OpenStreetMap, CMake and Docker. Backend on Fly.io, site on Vercel.'],
['Architecture', 'One C++ program keeps its logic in libraries and its data in one SQLite file. Every station has a platform node and one train node per direction, so a route can never turn round between stations.', 'arch'],
['Key decision', 'The course recommended Bellman-Ford, so Dijkstra was removed. Measured over 524 searches on the real network, Bellman-Ford took 84 ms against Dijkstra 27 ms, with about 29 times as many edge checks. A single search still takes a fraction of a millisecond, so users never feel the difference.'],
['My contribution', 'I built the login pages, worked on the SQLite database, contributed to the route-planning logic and handled testing and verification.'],
['Testing', 'A separately written solver checks the router on every pair of stations, and fare distances are cross-checked with Floyd-Warshall. 12 C++ test programs run on Windows and inside every Docker build, 101 checks cover station search across all 262 names, and 29 API checks were run against the live deployment, both directly and through Vercel.'],
['Results & limitations', 'Working and deployed. Not yet compared with the official DMRC planner. The timetable data is from August 2023 and its calendar ended on 31 December 2025. Not yet tried by first-time riders. The time to change trains is a 240-second placeholder, and there are no fares for the Aqua Line or Rapid Metro.'],
['Links', 'The live site and the source code.', 'links'],
]) },
root: { title: 'Student Root', url: '/projects/student-root',
arch: box([['React 19 + Vite', '#F3EAD3'], ['FastAPI', '#8FAAD3'], ['Repository layer (SQLAlchemy 2.0)', '#BDB6DE'], ['PostgreSQL', '#E9C44E']]),
archNote: 'Simplified from the project README. 18 API endpoints. The ML service (logistic regression on 14 inputs, explanations, recommendations) sits beside the API and knows nothing about the database.',
links: [{ label: 'Live demo', href: 'https://student-root.vercel.app/' }],
sections: mk('root', [
['Overview', 'Student Root helps college advisors, student-affairs staff and mentors see which students may need support, record what was done and follow it through. A solo personal project, built in 2026.'],
['Problem', 'A student rarely decides to drop out overnight. Low attendance, falling grades, missed assignments, stress and money pressure build up over time, and the signals are scattered.'],
['Features', 'A dashboard with a priority queue and open or overdue interventions. Student records with search, filters and full history. Assessments that give a risk band, contributing factors and possible support, saved as history that cannot be edited. Interventions from creation to completion, where closed ones cannot be reopened and a follow-up is offered instead. Advisor caseloads and an About-the-model page. Light and dark themes, down to phone width.'],
['Tech stack', 'React 19 and Vite with no router, state or chart library; Python, FastAPI, SQLAlchemy 2.0 and Alembic; PostgreSQL; scikit-learn logistic regression. Site on Vercel, API on Render.'],
['Architecture', 'Browser to FastAPI to a repository layer to PostgreSQL, with the schema created only through Alembic migrations.', 'arch'],
['Key decision', 'Built to support, not to label. A risk band ranks who needs attention first (top ~10% High, next ~20% Elevated); it is not a prediction of what a student will do. Factors are shown as associations, not causes, and the app never acts on a student by itself. The model uses 14 inputs such as attendance, GPA, assignment delays and stress; gender is not one of them and appears only in a fairness check. Error messages never repeat what was typed, and logs contain no student data.'],
['My contribution', 'Everything: a solo project, from the model to the API, database and interface.'],
['Results & limitations', 'Measured on 2,000 held-out students from a 10,000-row synthetic dataset published on Kaggle, where 23.5% dropped out. ROC-AUC 0.82 against 0.80 for a baseline that uses GPA alone, so the model adds little over GPA on this data. Flagging the top two risk bands catches 68% of students who dropped out (precision 0.52). Accuracy is not the headline: predicting no dropout for everyone would already score about 76%. The demo holds fictional records only and has no login. Because the data is synthetic, these numbers show the method works end to end, not how it would perform on real students; the model is not validated for any real institution. No automated frontend tests yet.'],
['Links', 'The live demo with fictional sample data.', 'links'],
]) },
};
const proj = s.project ? PROJECTS[s.project] : PROJECTS.metro;
const overlayStyle = 'position: fixed; inset: 0; z-index: 50; background: rgba(42,26,20,0.55); display: flex; align-items: center; justify-content: center; padding: ' + (s.max ? '0' : 'clamp(12px, 4vw, 48px)');
const dialogStyle = 'display: flex; flex-direction: column; width: ' + (s.max ? '100%' : 'min(980px, 100%)') + '; height: ' + (s.max ? '100%' : 'min(680px, 100%)') + '; background: #C9C3B5; border: 2px solid #2A1A14; box-shadow: ' + (s.max ? 'none' : '10px 10px 0 #2A1A14') + '; box-sizing: border-box';
const GROUPS = [
['languages/', ['Python', 'C', 'C++', 'JavaScript']],
['ai-llm/', ['LangChain', 'LangGraph']],
['ml-data/', ['scikit-learn', 'Pandas', 'NumPy']],
['backend-apis/', ['FastAPI', 'Node.js', 'REST APIs']],
['frontend/', ['React', 'HTML', 'CSS', 'Tailwind CSS', 'Streamlit']],
['databases/', ['PostgreSQL', 'SQLite', 'SQL', 'MongoDB']],
['tools-deploy/', ['Git', 'GitHub', 'VS Code', 'Vercel']],
];
const MARK = { 'REST APIs': '{ }', 'SQL': 'SQL', 'C': 'C' };
const LOGO = {"Python":"/_blob/ea02f84c0761725dfac0aa82279bdccf","C++":"/_blob/c9939d1be68d39c3af715de236c865a8","JavaScript":"/_blob/cd7cd58794cc38fba390ea6ee6f3c1c8","LangChain":"/_blob/b1a2828a38274f5a6cb6b71e3c203abf","LangGraph":"/_blob/3e8ef47cdbe8f2ea7a6d0200d61ad2dd","FastAPI":"/_blob/62b6bc8577af42a48af5446e7ea6af38","Node.js":"/_blob/f3c7b77431f0c147042e5891d3099d01","React":"/_blob/0fca39e479d2531609de49d96a9278ce","HTML":"/_blob/78175460a9f73b3338c37d4f1fb91553","CSS":"/_blob/053540aa7da3bfdf04f025aaaa5e0437","Tailwind CSS":"/_blob/f5f70c9e29d6ede275cfdb4d9165d902","Streamlit":"/_blob/13ddc13f8b59a8fedcddab984412cac6","PostgreSQL":"/_blob/9bb2aaafe4515359c811b8df2867eed0","SQLite":"/_blob/b27d84fca58e5c1c0916872dd1dd7b59","MongoDB":"/_blob/f8908a39266bdc09b061c74406b917d8","Git":"/_blob/8e932a2901bf0cbbe9611e41d8478a26","GitHub":"/_blob/6172f2756e2527766760ff7075a0a3f6","VS Code":"/_blob/f79872192b8cf9aaeb03f111d666bc37","Vercel":"/_blob/eaceb01552a932150de467cb55ecefd0","Pandas":"/_blob/21506cb511286c693b81514e0bff02da","NumPy":"/_blob/204b5018b95c15c3e7d5d03e008df0e8","scikit-learn":"/_blob/624278b603d5ac48daaca635b964d157"};
const USED = {
'Python': 'Student Root', 'C++': 'MetroGo', 'JavaScript': 'MetroGo', 'scikit-learn': 'Student Root',
'FastAPI': 'Student Root', 'REST APIs': 'MetroGo, Student Root', 'React': 'Student Root',
'HTML': 'MetroGo, Student Root', 'CSS': 'MetroGo, Student Root', 'PostgreSQL': 'Student Root',
'SQLite': 'MetroGo', 'SQL': 'MetroGo, Student Root', 'Git': 'MetroGo, Student Root',
'GitHub': 'MetroGo', 'Vercel': 'MetroGo, Student Root',
};
const tilt = [-3, 2, -1, 3, -2];
let k = 0;
const groups = GROUPS.map(([title, names]) => ({
file: title, count: names.length + ' object(s)',
items: names.map((name) => {
const i = k++;
const sel = s.skill === name;
return {
name, mark: MARK[name] || '', logo: LOGO[name] || '', hasLogo: !!LOGO[name], noLogo: !LOGO[name], selected: sel ? 'true' : 'false',
pick: () => this.setState({ skill: sel ? null : name }),
driftStyle: 'animation-delay: -' + (i * 1.3) + 's',
tileStyle: 'width: 56px; height: 56px; display: flex; align-items: center; justify-content: center; background: #F3EAD3; border: 2px solid #2A1A14; box-shadow: 3px 3px 0 #2A1A14; transform: rotate(' + tilt[i % 5] + 'deg)',
labelStyle: "font-family: 'IBM Plex Mono', monospace; font-size: 12px; padding: 2px 6px; " + (sel ? 'background: #4A3B7C; color: #F3EAD3; outline: 1.5px dotted #2A1A14' : 'background: transparent'),
};
}),
}));
return {
tabs, bodyStyle,
isProjects: s.tab === 'projects', isExperience: s.tab === 'experience',
openMetro: () => this.setState({ project: 'metro', max: false }),
openRoot: () => this.setState({ project: 'root', max: false }),
closeProject: () => this.setState({ project: null, max: false }),
toggleMax: () => this.setState({ max: !s.max }),
maxLabel: s.max ? 'Restore window size' : 'Maximise (opens the full project page on the live site)',
hasProject: !!s.project, proj, overlayStyle, dialogStyle,
groups,
hasSkill: !!s.skill, skillName: s.skill || '', skillUsed: USED[s.skill] || '', hasUsed: !!USED[s.skill], skillFile: (s.skill || '').toLowerCase().replace(/[^a-z+]+/g, '') + '.lnk',
closeSkill: () => this.setState({ skill: null }),
};
}
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT, html);
console.log('ok', html.length);
