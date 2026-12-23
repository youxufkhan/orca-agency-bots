// Fails if a built page has a broken internal link or anchor, loads anything from another origin,
// or if a bot page leaves out a line of its SOUL.md or SKILL.md or shows a Never line without the word.
import fs from 'node:fs';
import path from 'node:path';
import { BASE } from './serve.mjs';

const dist = path.join(import.meta.dirname, 'dist');
const pages = new Map(fs.readdirSync(dist, { recursive: true }).filter(f => f.endsWith('.html'))
  .map(f => [f.split(path.sep).join('/'), fs.readFileSync(path.join(dist, f), 'utf8')]));
const errors = [];

for (const [name, html] of pages) {
  const ids = new Set();
  for (const [, id] of html.matchAll(/\sid="([^"]+)"/g)) {
    if (ids.has(id)) errors.push(`${name}: duplicate id ${id}`);
    ids.add(id);
  }
}
for (const [name, html] of pages) {
  // Resources the browser fetches must be local; only <a> and canonical may point elsewhere.
  for (const [, tag, url] of html.matchAll(/<(script|img|link(?![^>]*rel="canonical")|source|iframe)\b[^>]*?\s(?:src|href)="([^"]*)"/g)) {
    if (!url.startsWith(BASE)) errors.push(`${name}: <${tag}> loads ${url}`);
  }
  for (const [, href] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    if (/^https?:/.test(href)) continue;
    const [file, hash] = href.split('#');
    let target = name;
    if (file) {
      if (!file.startsWith(BASE)) { errors.push(`${name}: link outside base path: ${href}`); continue; }
      target = file.slice(BASE.length);
      if (target === '' || target.endsWith('/')) target += 'index.html';
      if (!fs.existsSync(path.join(dist, target))) { errors.push(`${name}: broken link ${href}`); continue; }
    }
    if (hash && !pages.get(target)?.includes(` id="${hash}"`)) errors.push(`${name}: missing anchor ${href}`);
  }
}
const letters = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/[^\p{L}\p{N}]+/gu, '');
const templates = path.join(import.meta.dirname, '../templates');
for (const f of fs.readdirSync(templates, { recursive: true }).map(f => f.split(path.sep).join('/')).filter(f => /(SOUL|SKILL)\.md$/.test(f))) {
  const name = `bots/${f.split('/')[1]}/index.html`;
  const html = pages.get(name) ?? '';
  const text = letters(html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ''));
  let never = false;
  for (const line of fs.readFileSync(path.join(templates, f), 'utf8').split(/\r?\n/)) {
    if (line.startsWith('## ')) never = line === '## Never';
    const want = letters(line.replace(/^\s*\d+\. |^```.*/, '').replace(/^(name|description): /, ''));
    if (!text.includes(never && line.startsWith('- ') ? `Never${want}` : want)) errors.push(`${name}: missing from ${f}: ${line.slice(0, 80)}`);
  }
}
for (const m of fs.readFileSync(path.join(dist, 'assets/style.css'), 'utf8').matchAll(/url\(\s*["']?(https?:|\/\/)/g)) errors.push(`style.css: remote ${m[0]}`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${pages.size} pages, links and anchors resolve under ${BASE}, no remote resources, bot pages complete.`);
