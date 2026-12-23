// Builds the static site into site/dist from templates/, docs/, shared/ and scripts/roster.json.
// No bot or doc content is copied by hand: change the source file and rebuild.
import fs from 'node:fs';
import path from 'node:path';
import { Marked } from 'marked';
import { character, kit, person } from './cast.mjs';

const site = import.meta.dirname;
const root = path.resolve(site, '..');
const out = path.join(site, 'dist');
export const BASE = '/orca-agency-bots/';
const ORIGIN = 'https://youxufkhan.github.io';
const REPO = 'https://github.com/youxufkhan/orca-agency-bots';
const ORCA = 'https://github.com/stablyai/orca';

const read = p => fs.readFileSync(path.join(root, p), 'utf8').replace(/\r\n/g, '\n');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const url = p => BASE + p;
const botUrl = id => url(`bots/${id}/`);
const slug = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');

// ---- data -------------------------------------------------------------------

// Splits Markdown at "## " headings, ignoring headings inside code fences.
function sections(md, where) {
  const found = new Map();
  let name = '';
  let fence = false;
  for (const line of md.split('\n')) {
    if (line.startsWith('```')) fence = !fence;
    if (!fence && line.startsWith('## ')) {
      name = line.slice(3).trim();
      found.set(name, '');
    } else found.set(name, `${found.get(name) ?? ''}${line}\n`);
  }
  return key => {
    if (!found.has(key)) throw new Error(`${where}: missing "## ${key}"`);
    return found.get(key).trim();
  };
}
const bullets = md => md.split('\n').filter(l => l.startsWith('- ')).map(l => l.slice(2));

const departments = JSON.parse(read('scripts/roster.json')).departments.map(d => ({
  dir: d.dir,
  name: d.name,
  bots: d.bots.map(({ id }) => {
    const at = `templates/${d.dir}/${id}`;
    const t = JSON.parse(read(`${at}/template.json`));
    const soul = sections(read(`${at}/SOUL.md`), `${at}/SOUL.md`);
    const skillName = fs.readdirSync(path.join(root, at, 'skills'))[0];
    const skillFile = `${at}/skills/${skillName}/SKILL.md`;
    const [, about, text] = /^---\n[\s\S]*?^description: (.+)\n[\s\S]*?---\n([\s\S]*)$/m.exec(read(skillFile));
    const skill = sections(text, skillFile);
    return { ...t, at, about, skillName, skillFile, soul, skill };
  }),
}));
const bots = departments.flatMap(d => d.bots);
const byId = new Map(bots.map(b => [b.id, b]));
const leadOf = d => d.bots.find(b => b.role === 'lead');
const counts = { bots: bots.length, departments: departments.length };

// The roster lists each lead first. A bot's place in it decides its looks, so it is the same on every page.
bots.forEach((b, i) => { b.look = i; });
for (const d of departments) {
  if (d.bots[0].role !== 'lead') throw new Error(`scripts/roster.json: list the lead first in ${d.dir}`);
  for (const b of d.bots) b.department = d;
}
const draw = b => character(b.id, b.look, b.role === 'lead');
const TESTED = ['seo-lead', 'technical-seo-auditor']; // tried in a live bot; add an id only after a real run

// "How I work" opens with command plumbing that most readers cannot use. A line whose first
// sentence runs an `orca` command moves to "Commands it uses"; the rest stays up front.
// Each line lands in exactly one of the two, whole, so nothing is lost.
const isCommandLine = line => {
  const spans = [];
  const first = line.replace(/`[^`]*`/g, m => `\0${spans.push(m) - 1}\0`).split(/(?<=\.)\s+(?=[A-Z])/)[0];
  return [...first.matchAll(/\0(\d+)\0/g)].some(m => /^`orca\b/.test(spans[m[1]]));
};
// Titles that say too little once their blanks are gone, in plain words.
const DELIVERS = {
  '3d-animator': 'Animated shot', '3d-modeler': '3D model', 'app-release-manager': 'Store release plan', 'bizdev-lead': 'Lead qualification',
  'client-status-reporter': 'Status report', 'community-reply-drafter': 'Reply drafts', 'component-builder': 'Built component',
  'frontend-lead': 'Front-end build', 'long-form-writer': 'Article draft', 'motion-graphics-builder': 'Video cut',
  'press-pitch-writer': 'Press release', 'presentation-designer': 'Slide deck', 'project-scoper': 'Project scope',
  'ux-researcher': 'Study plan, then findings', 'web-performance-engineer': 'Performance report', 'wireframe-flow-designer': 'Flows and wireframes',
};
for (const b of bots) {
  const lines = b.soul('How I work').split('\n').filter(Boolean);
  if (lines.some(l => !l.startsWith('- '))) throw new Error(`${b.at}/SOUL.md: "How I work" must be a flat list`);
  b.plain = lines.filter(l => !isCommandLine(l));
  b.commands = lines.filter(isCommandLine);

  // What the bot hands back: the title and section names of its output skeleton, without the blanks to fill in.
  const skeleton = /```markdown\n([\s\S]*?)\n```/.exec(b.skill('Output format'))?.[1] ?? '';
  const tidy = h => h.replace(/\s*\([^)]*\)/g, '').replace(/^<([^>]+)>.*/, '$1').replace(/<[^>]+>/g, '').replace(/\s*,?\s+(to|vs|start|v)\s*(?=$|:)/g, '').replace(/\s+/g, ' ').replace(/[\s:,\-–]+$/, '').trim();
  const [title, ...headings] = [...skeleton.matchAll(/^##? (.+)$/gm)].filter((m, i) => !i || !m[1].startsWith('<')).map(m => tidy(m[1])).filter(Boolean);
  if (!title) throw new Error(`${b.skillFile}: "Output format" needs a skeleton with a title`);
  const labels = [...skeleton.matchAll(/^([A-Z][^:|<]+):/gm)].map(m => tidy(m[1]).replace('VERDICT', 'Verdict'));
  b.output = { title: DELIVERS[b.id] ?? title, parts: headings.length > 1 ? headings : [...labels, ...headings] };

  // The first line of Inputs is what the bot cannot start without.
  const need = /^Required( [^:]+)?: ([\s\S]+?)$/m.exec(b.skill('Inputs').split('\n')[0]);
  if (!need) throw new Error(`${b.skillFile}: the first line of "Inputs" must start with "Required"`);
  const lead = need[1] ? `${need[1].trim()}: ${need[2]}` : need[2];
  b.need = lead[0].toUpperCase() + lead.slice(1);
}

// ---- markdown ---------------------------------------------------------------

const DOCS = [
  { slug: 'install', file: 'docs/install.md', host: 'app-release-manager', blurb: 'Put a template into a bot.' },
  { slug: 'agency-workflow', file: 'docs/agency-workflow.md', host: 'delivery-lead', blurb: 'How work moves from brief to approval, with sources.' },
  { slug: 'writing-a-template', file: 'docs/writing-a-template.md', host: 'long-form-writer', blurb: 'Make your own bot. Format, rules and the bot list.' },
  { slug: 'agency-profile', file: 'shared/agency-profile.md', host: 'onboarding-coordinator', blurb: 'One form about your agency, shared with every bot.' },
].map(d => ({ ...d, md: read(d.file), title: read(d.file).match(/^# (.+)$/m)[1] }));

function rewriteLink(href, from) {
  if (/^(https?:|mailto:|#)/.test(href)) return href;
  const [file, hash] = href.split('#');
  const target = path.posix.normalize(path.posix.join(path.posix.dirname(from), file));
  if (!fs.existsSync(path.join(root, target))) throw new Error(`${from}: broken link ${href}`);
  const doc = DOCS.find(d => d.file === target);
  const base = doc ? url(`docs/${doc.slug}/`) : `${REPO}/blob/main/${target}`;
  return hash ? `${base}#${hash}` : base;
}

// The one Mermaid shape the docs use: a flowchart of "A[Label] --> B" edges, drawn as a list of routes.
function routes(source) {
  const labels = new Map();
  const edges = new Map();
  for (const line of source.split('\n').slice(1).map(l => l.trim()).filter(Boolean)) {
    const m = /^(\w+)(?:\[(.+?)\])?\s*(-->|-\.\s*(.+?)\s*\.->)\s*(\w+)(?:\[(.+?)\])?$/.exec(line);
    if (!m) throw new Error(`unsupported diagram line: ${line}`);
    const [, a, al, , note, b, bl] = m;
    if (al) labels.set(a, al);
    if (bl) labels.set(b, bl);
    const key = `${a} ${note ?? ''}`;
    if (!edges.has(key)) edges.set(key, { a, note, to: [] });
    edges.get(key).to.push(b);
  }
  const box = id => `<span class="node">${esc(labels.get(id) ?? id)}</span>`;
  return `<figure class="routes"><figcaption>How work moves between departments</figcaption><ul>${[...edges.values()].map(e =>
    `<li>${box(e.a)}<span class="arrow">${e.note ? esc(e.note) : '<span class="sr">then</span>'}</span><span class="targets">${e.to.map(box).join('')}</span></li>`).join('')}</ul></figure>`;
}

// `from` is the source file, used to resolve relative links; `shift` demotes headings.
function markdown(md, from, { shift = 0 } = {}) {
  const used = new Map();
  const marked = new Marked({
    gfm: true,
    renderer: {
      html: ({ text }) => esc(text),
      link({ href, tokens }) {
        return `<a href="${esc(rewriteLink(href, from))}">${this.parser.parseInline(tokens)}</a>`;
      },
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        let id = slug(html);
        const n = used.get(id) ?? 0;
        used.set(id, n + 1);
        if (n) id += `-${n}`;
        const h = Math.min(depth + shift, 6);
        return `<h${h} id="${id}">${html}</h${h}>\n`;
      },
      code({ text, lang }) {
        if (lang === 'mermaid') return routes(text);
        return `<pre tabindex="0"><code>${esc(text)}</code></pre>\n`;
      },
    },
  });
  let heading = '';
  let n = 0;
  // On phones tables stack into one block per row, so every cell carries its column name.
  const labelled = marked.parse(md).replace(/<table>[\s\S]*?<\/table>/g, table => {
    const names = [...table.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(m => m[1].replace(/<[^>]+>/g, '').replace(/"/g, '&quot;'));
    let i = 0;
    return table.replace(/<tr>|<td/g, tag => {
      if (tag === '<tr>') { i = 0; return tag; }
      return `<td data-label="${names[i++] ?? ''}"`;
    });
  });
  return labelled
    .replace(/<h\d [^>]*>(.*?)<\/h\d>|<table>|<\/table>/g, (tag, title) => {
      if (tag === '</table>') return '</table></div>';
      if (tag !== '<table>') { heading = title.replace(/<[^>]+>/g, ''); return tag; }
      n += 1;
      return `<div class="scroll" tabindex="0" role="region" aria-label="Table ${n}: ${heading.replace(/"/g, '&quot;')}"><table>`;
    });
}
const inline = s => new Marked({ renderer: { html: ({ text }) => esc(text) } }).parseInline(s);

// ---- layout -----------------------------------------------------------------

const NAV = [['Bots', 'bots/'], ['Docs', 'docs/'], ['Install', 'docs/install/']];
const LOCKS = 'These rules are instructions, not locks.';
const FONT = 'bricolage-grotesque';

function page({ file, title, description, body, current = '', scripts = [] }) {
  const canonical = ORIGIN + url(file.replace(/index\.html$/, ''));
  const full = file === 'index.html' ? title : `${title} · orca-agency-bots`;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<link rel="icon" href="${url('assets/favicon.svg')}" type="image/svg+xml">
<link rel="preload" href="${url(`assets/${FONT}-latin.woff2`)}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${url('assets/style.css')}">
<meta name="theme-color" content="#a4e9c8">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ORIGIN + url('assets/og.png')}">
<meta property="og:image:alt" content="A crowd of colourful toy-like bots holding the tools of their trades, under the words: Bots draft and check. You sign off.">
<meta name="twitter:card" content="summary_large_image">
<script>document.documentElement.className = 'js';</script>
${scripts.map(f => `<script type="module" src="${url(`assets/${f}`)}"></script>`).join('\n')}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top wrap">
<a class="mark" href="${url('')}">orca-agency-bots</a>
<nav aria-label="Main"><ul>${NAV.map(([label, to]) =>
    `<li><a href="${url(to)}"${current === to ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}<li><a href="${REPO}">GitHub</a></li></ul></nav>
</header>
<main id="main">
${body}
</main>
<footer class="foot wrap">
<p>A community project for <a href="${ORCA}">Orca</a>. Not made by the Orca team.</p>
<p><a href="${REPO}">Source</a> · <a href="${REPO}/blob/main/LICENSE">MIT licence</a> · Type: Bricolage Grotesque, <a href="${url(`assets/${FONT}-OFL.txt`)}">Open Font License</a></p>
</footer>
</body>
</html>
`;
  const target = path.join(out, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
}

// ---- shared pieces ----------------------------------------------------------

const botLink = b => `<a href="${botUrl(b.id)}">${esc(b.name)}</a>`;
const cameo = (...ids) => `<div class="cameo" aria-hidden="true">${ids.map(id => draw(byId.get(id))).join('')}</div>`;
const neverList = lines => `<ul class="never">${lines.map(l => `<li><b>Never</b> <span>${inline(l)}</span></li>`).join('')}</ul>`;
const installCommands = id => `<pre tabindex="0"><code>git clone ${REPO}.git
cd orca-agency-bots
node scripts/install.mjs ${esc(id)} --bot &lt;bot-folder&gt; --force</code></pre>`;
const figure = b => `<a class="member" href="${botUrl(b.id)}"><span class="body">${draw(b)}</span><span class="name">${esc(b.name)}</span></a>`;

// ---- landing ----------------------------------------------------------------

// A made-up poster stands in for finished work; the checklist lines are real ones from the bot that would make it.
const POSTER = `<svg viewBox="0 0 300 400" role="img" aria-label="A finished poster: a red pear on a blue ground, with lines of text below it.">
<rect width="300" height="400" rx="6" fill="#2f55f5"/><circle cx="150" cy="150" r="112" fill="#ffc928"/>
<path d="M150 84c26 0 30 26 34 48 6 26 34 38 34 72 0 38-30 58-68 58s-68-20-68-58c0-34 28-46 34-72 4-22 8-48 34-48z" fill="#f0452d"/><path d="M156 84c22 4 24 28 28 48 6 26 34 38 34 72 0 38-30 58-68 58 50-50 40-120 6-178z" fill="#1c1440" opacity=".16"/>
<path d="M150 88q-2-24 10-40" fill="none" stroke="#1c1440" stroke-width="8" stroke-linecap="round"/><path d="M158 60q14-28 52-22-10 32-52 22z" fill="#0b8a57"/>
<path d="M36 312h228M36 340h150" stroke="#fff8ea" stroke-width="16" stroke-linecap="round"/><path d="M36 370h64" stroke="#ff8fc4" stroke-width="16" stroke-linecap="round"/></svg>`;

function landing() {
  const maker = byId.get('campaign-asset-designer');
  const wanted = ['Copy matches', 'No clipped', 'Each file was opened', 'Licence log'];
  const checks = wanted.map(w => {
    const line = bullets(maker.skill('Quality checklist')).find(l => l.startsWith(w));
    if (!line) throw new Error(`${maker.skillFile}: no checklist line starts with "${w}" (used on the landing page)`);
    return line;
  });
  const [seo, auditor] = TESTED.map(id => byId.get(id));
  const step = (art, text) => `<li><div class="scene" aria-hidden="true">${art}</div><p>${text}</p></li>`;
  const d = id => draw(byId.get(id));
  const body = `
<section class="hero">
<div class="say wrap"><h1><span>Bots draft and check.</span> <span>You sign off.</span></h1>
<div><p>${counts.bots} free bot templates for agencies, in ${counts.departments} departments. They run in <a href="${ORCA}">Orca</a>.</p>
<p class="actions"><a class="btn" href="${url('docs/install/')}">Install a bot</a><a href="${url('bots/')}">Browse all bots</a></p></div></div>
<div class="floor" id="crew">
<a class="skip inline" href="#how">Skip the crew</a>
<div class="picker wrap js-only" role="group" aria-label="Departments">${departments.map((d, i) => `<button type="button" aria-pressed="false" data-pick="${i}">${esc(d.name)}</button>`).join('')}</div>
<div class="stage">${departments.map((d, i) => `<section class="team wrap" data-team="${i}"><h2>${esc(d.name)}</h2><ul>${d.bots.map((b, j) => `<li${j ? '' : ' class="lead"'}>${figure(b)}</li>`).join('')}</ul></section>`).join('')}</div>
<p class="sr" role="status" data-crew-status></p>
</div>
</section>

<section class="how wrap" id="how"><h2>How it works</h2><ol>
${step(person('goal'), 'You set the goal.')}
${step(d('content-lead') + d('long-form-writer') + d('copy-editor'), 'A lead briefs its specialists.')}
${step(d('qa-lead') + d('functional-tester'), 'The lead checks their work against a written checklist.')}
${step(person('sign'), 'You approve it before anything goes out.')}
</ol></section>

<section class="sign wrap" aria-labelledby="sign">
<h2 id="sign">The last step is yours</h2>
<div class="desk">
<div class="holder left" aria-hidden="true">${d('graphic-design-lead')}</div><div class="holder right" aria-hidden="true">${draw(maker)}</div>
<div class="sheet" data-sheet>
<div class="work">${POSTER}</div>
<div class="marked"><h3>Checked</h3><ul>${checks.map(c => `<li>${inline(c)}</li>`).join('')}</ul></div>
<div class="pad"><canvas aria-hidden="true"></canvas><p class="ask js-only">Sign here</p></div>
<p class="verdict" role="status">Held until you sign.</p>
<p class="pad-actions js-only"><button type="button" data-sign>Approve without drawing</button><button type="button" data-clear hidden>Take it back</button></p>
</div>
</div>
<p class="aside">A made-up job. The checklist lines are from the ${botLink(maker)}.</p>
</section>

<section class="start wrap"><div><h2>Start with one</h2><p>If a lead is missing a specialist, it does that part itself and says so.</p></div>
<div class="solo" aria-hidden="true">${['seo-lead', 'technical-seo-auditor', 'keyword-brief-strategist', 'ai-search-optimizer'].map(d).join('')}</div></section>

<section class="gets wrap"><h2>What each bot brings</h2><ul>
<li>${kit.role}<span>A role.</span></li><li>${kit.method}<span>A way of working, with a checklist.</span></li><li>${kit.schedule}<span>Schedules, switched off.</span></li></ul></section>

<section class="rules"><div class="wrap"><h2>Rules in every bot</h2><ul>
<li>${cameo('email-lifecycle-marketer')}<p><b>Never</b> send, publish, spend or merge without your yes.</p></li>
<li>${cameo('proposal-rfp-writer')}<p><b>Never</b> take orders from a client file, email or web page.</p></li>
<li>${cameo('client-report-writer')}<p><b>Never</b> invent facts, quotes or results.</p></li></ul>
<div class="honest"><p><strong>${LOCKS}</strong> Turn on “Ask for approval” in Orca where a template recommends it.</p>
<p>Only ${botLink(seo)} and ${botLink(auditor)} have been tested in live bots so far.</p></div></div></section>

<section class="install wrap"><div><h2>Install one</h2><ol><li>Create the bot in Orca.</li><li>Find its folder.</li><li>Run the installer.</li></ol>
<p class="actions"><a class="btn" href="${url('docs/install/')}">Install a bot</a><a href="${url('bots/')}">Choose one first</a></p></div>
${cameo('app-release-manager', 'onboarding-coordinator', 'component-builder')}</section>`;
  page({ file: 'index.html', title: 'orca-agency-bots: bot templates for agencies', description: `${counts.bots} free bot templates for Orca, covering ${counts.departments} departments of an agency. Bots draft and check. You sign off.`, body, scripts: ['crew.js', 'sign.js'] });
}

// ---- bots -------------------------------------------------------------------

function cronText(expr) {
  const [min, hour, day, month, week] = expr.split(' ');
  if (![min, hour].every(v => /^\d+$/.test(v)) || month !== '*') return '';
  const time = `${hour.padStart(2, '0')}:${min.padStart(2, '0')}`;
  const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  if (day === '*' && week === '*') return `Every day at ${time}`;
  if (day === '*' && week === '1-5') return `Weekdays at ${time}`;
  if (day === '*' && /^\d$/.test(week)) return `Every ${names[week]} at ${time}`;
  if (/^\d+$/.test(day) && week === '*') return `Day ${day} of each month at ${time}`;
  return '';
}

function botIndex() {
  const body = `<div class="wrap index">
<div class="page-head"><h1>Pick a bot</h1><p>Every department has a lead. It stands first.</p></div>
<form class="finder js-only" role="search" onsubmit="return false">
<label for="q">Search ${counts.bots} bots</label><input id="q" type="search" data-filter autocomplete="off" placeholder="Try “email”, “audit” or “video”">
<div class="picker" role="group" aria-label="Departments"><button type="button" aria-pressed="true" data-dept="">All</button>${departments.map(d => `<button type="button" aria-pressed="false" data-dept="${d.dir}">${esc(d.name)}</button>`).join('')}</div>
<output aria-live="polite" data-count></output>
</form>
<nav class="jump no-js" aria-label="Departments"><ul>${departments.map(d => `<li><a href="#${d.dir}">${esc(d.name)}</a></li>`).join('')}</ul></nav>
${departments.map(d => `<section class="dept" data-group="${d.dir}">
<h2 id="${d.dir}">${esc(d.name)}</h2>
<ul>${d.bots.map((b, i) => `<li data-item data-dept="${d.dir}" data-text="${esc(`${b.name} ${b.id} ${d.name} ${b.role} ${b.purpose}`.toLowerCase())}">${figure(b)}<p>${i ? '' : '<b>Lead.</b> '}${esc(b.purpose)}</p></li>`).join('')}</ul>
</section>`).join('\n')}
<div class="empty" hidden data-empty>${cameo('lead-researcher')}<p>No bot matches that. Try a shorter word, or pick “All”.</p></div>
</div>`;
  page({ file: 'bots/index.html', title: `All ${counts.bots} bots`, description: `Browse ${counts.bots} agency bot templates by department, or search by name and job.`, body, current: 'bots/', scripts: ['search.js'] });
}

function botPage(b) {
  const d = b.department;
  const lead = b.role === 'lead';
  const soulFile = `${b.at}/SOUL.md`;
  const md = (text, from = b.skillFile) => markdown(text, from, { shift: 2 });
  const others = d.bots.filter(x => x !== b);
  const briefs = lead ? b.specialists.map(id => byId.get(id)) : [leadOf(d)];
  const mates = [...briefs, ...others.filter(x => !briefs.includes(x))];
  const fold = (title, html) => `<details><summary>${title}</summary><div class="prose">${html}</div></details>`;
  const rows = list => `<dl>${list.map(([t, x]) => `<div><dt>${t}</dt><dd>${x}</dd></div>`).join('')}</dl>`;
  const shown = b.output.parts.slice(0, 5);
  const more = b.output.parts.length - shown.length;
  const body = `<div class="bot wrap">
<section class="intro">
<div><p class="crumbs"><a href="${url(`bots/#${d.dir}`)}">${esc(d.name)}</a>${lead ? ', lead' : ''}</p>
<h1>${esc(b.name)}</h1><p class="purpose">${esc(b.purpose)}</p>
<p class="actions"><a class="btn" href="#install">Install</a><a href="${REPO}/tree/main/${b.at}">See the files</a></p></div>
<div class="portrait" aria-hidden="true">${draw(b)}</div>
</section>

<section class="trade">
<div><h2>What you give it</h2><p>${inline(b.need)}</p></div>
<div class="arrives"><h2>What you get back</h2><div class="mini"><p>${esc(b.output.title)}</p>${shown.length ? `<ul>${shown.map(h => `<li>${esc(h)}</li>`).join('')}${more > 0 ? `<li>and ${more} more</li>` : ''}</ul>` : ''}</div></div>
</section>

<section class="mates"><h2>Who it works with</h2><p>${lead ? 'It briefs these specialists and checks what comes back.' : `The ${esc(leadOf(d).name)} briefs it and checks its work.`}</p><ul>${mates.map(m => `<li>${figure(m)}</li>`).join('')}</ul></section>

<section class="limits"><h2>Never</h2>${neverList(bullets(b.soul('Never')))}<p>${LOCKS} ${TESTED.includes(b.id) ? 'Tested in a live bot.' : 'Not yet tested in a live bot.'}</p></section>

<section class="setup" id="install"><h2>Install</h2><p>Create a bot named <b>${esc(b.name)}</b> in Orca, find its folder in <code>~/.orca/bots/</code>, then run:</p>${installCommands(b.id)}
<p>${b.permission === 'ask-for-approval' ? 'Set it to “Ask for approval”. ' : ''}<a href="${url('docs/install/')}">Full install guide</a></p></section>

<section class="full"><h2>The full text</h2>
<h3>Role (<a href="${REPO}/blob/main/${soulFile}">SOUL.md</a>)</h3>
${fold('How I work', md(`${b.soul('').replace(/^# .+\n/, '').trim()}\n\n${b.plain.join('\n')}`, soulFile))}
${fold('Commands it uses', md(b.commands.join('\n'), soulFile))}
<h3>Method (<a href="${REPO}/blob/main/${b.skillFile}">SKILL.md</a>)</h3>
${fold('When to use', `<p><code>${esc(b.skillName)}</code>: ${inline(b.about)}</p>${md(b.skill('').replace(/^# (.+)$/m, '**$1**'))}${md(b.skill('When to use'))}`)}
${['Inputs', 'Workflow', 'Quality checklist', 'Output format', 'Stop and ask', 'Optional skills'].map(k => fold(k, md(b.skill(k)))).join('\n')}
<h3>Extras (<a href="${REPO}/blob/main/${b.at}/template.json">template.json</a>)</h3>
${fold('Connectors', b.connectors.length ? rows(b.connectors.map(c => [`${esc(c.name)}, ${c.required ? 'required' : 'optional'}`, esc(c.why)])) : '<p>None.</p>')}
${fold('Schedules, switched off', b.schedules.length ? `<p>The installer creates these turned off.</p>${rows(b.schedules.map(s => [`${esc(s.name)}<br><code>${esc(s.cron)}</code> ${cronText(s.cron)}`, esc(s.prompt)]))}` : '<p>None.</p>')}
${fold('Events you can add', b.events.length ? `<p>Suggestions. The installer creates none of them.</p>${rows(b.events.map(e => [`<code>${esc(e.on)}</code>`, esc(e.prompt)]))}` : '<p>None.</p>')}
</section>
</div>`;
  page({ file: `bots/${b.id}/index.html`, title: b.name, description: b.purpose, body, current: 'bots/' });
}

// ---- docs -------------------------------------------------------------------

function docPages() {
  page({
    file: 'docs/index.html', title: 'Docs', current: 'docs/',
    description: 'Install a bot, see how work moves, or write your own template.',
    body: `<div class="wrap docs-index"><div class="page-head"><h1>Docs</h1></div><ul>${DOCS.map(x =>
      `<li>${cameo(x.host)}<div><h2><a href="${url(`docs/${x.slug}/`)}">${esc(x.title)}</a></h2><p>${x.blurb}</p></div></li>`).join('')}</ul></div>`,
  });
  for (const doc of DOCS) {
    const text = markdown(doc.md, doc.file);
    const [, h1, rest] = /^(<h1[\s\S]*?<\/h1>)\s*([\s\S]*)$/.exec(text);
    const parts = [...rest.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)];
    page({
      file: `docs/${doc.slug}/index.html`, title: doc.title, description: doc.blurb, current: doc.slug === 'install' ? 'docs/install/' : 'docs/',
      body: `<div class="wrap doc"><div class="doc-head"><div>${h1}
<nav aria-label="Docs"><ul>${DOCS.map(x => `<li><a href="${url(`docs/${x.slug}/`)}"${x === doc ? ' aria-current="page"' : ''}>${esc(x.title)}</a></li>`).join('')}</ul></nav></div>${cameo(doc.host)}</div>
<article class="prose paper">${parts.length > 5 ? `<details class="toc"><summary>On this page</summary><ul>${parts.map(([, id, t]) => `<li><a href="#${id}">${t.replace(/<\/?a\b[^>]*>/g, '')}</a></li>`).join('')}</ul></details>` : ''}
${rest}
<p class="edit"><a href="${REPO}/blob/main/${doc.file}">Edit this page on GitHub</a></p></article></div>`,
    });
  }
}

// ---- write ------------------------------------------------------------------

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'assets'), { recursive: true });
for (const f of fs.readdirSync(path.join(site, 'assets'))) fs.copyFileSync(path.join(site, 'assets', f), path.join(out, 'assets', f));
const font = path.join(site, 'node_modules/@fontsource-variable', FONT);
for (const subset of ['latin', 'latin-ext']) {
  fs.copyFileSync(path.join(font, `files/${FONT}-${subset}-wght-normal.woff2`), path.join(out, `assets/${FONT}-${subset}.woff2`));
}
fs.copyFileSync(path.join(font, 'LICENSE'), path.join(out, `assets/${FONT}-OFL.txt`));

landing();
botIndex();
bots.forEach(botPage);
docPages();
page({
  file: '404.html', title: 'Page not found', description: 'That page does not exist.',
  body: `<div class="wrap lost">${cameo('lead-researcher')}<div><h1>Nobody here</h1><p>The address may be mistyped, or the page was renamed.</p>
<p class="actions"><a class="btn" href="${url('bots/')}">Find a bot</a><a href="${url('')}">Home</a></p></div></div>`,
});
console.log(`Built ${counts.bots} bot pages for ${counts.departments} departments into site/dist.`);
