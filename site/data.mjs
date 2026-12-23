// Reads every bot from scripts/roster.json and templates/. The site and the Orca plugin both use it.
// No dependencies: scripts/check.mjs runs this without `npm ci`.
import fs from 'node:fs';
import path from 'node:path';
import { LINKS, linkErrors, readLinks } from '../scripts/links.mjs';

const root = path.resolve(import.meta.dirname, '..');
export const read = p => fs.readFileSync(path.join(root, p), 'utf8').replace(/\r\n/g, '\n');
export const ORIGIN = 'https://youxufkhan.github.io';
export const BASE = '/orca-agency-bots/';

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
export const bullets = md => md.split('\n').filter(l => l.startsWith('- ')).map(l => l.slice(2));

const links = readLinks();
const roster = JSON.parse(read('scripts/roster.json')).departments;
const problems = linkErrors(links, roster.map(d => d.dir));
if (problems.length) throw new Error(problems.map(e => `${LINKS}: ${e}`).join('\n'));
export const departments = roster.map(d => ({
  dir: d.dir,
  name: d.name,
  // The one bot that does the whole department's work; `share` is its public link, or null.
  team: { ...JSON.parse(read(`packs/${d.dir}/template.json`)), share: links[d.dir] },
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
export const bots = departments.flatMap(d => d.bots);
export const byId = new Map(bots.map(b => [b.id, b]));
export const leadOf = d => d.bots.find(b => b.role === 'lead');

// The roster lists each lead first. A bot's place in it decides its looks, so it is the same on every page.
bots.forEach((b, i) => { b.look = i; });
for (const d of departments) {
  if (d.bots[0].role !== 'lead') throw new Error(`scripts/roster.json: list the lead first in ${d.dir}`);
  for (const b of d.bots) b.department = d;
}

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
