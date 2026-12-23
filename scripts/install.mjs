#!/usr/bin/env node
// Copies a template or department pack into a bot the owner already created, and creates its schedules turned off.
// Usage: node scripts/install.mjs <template-id> --bot <bot-folder> [--bots-dir <dir>] [--force]
// The CLI is ORCA_BIN, then ORCA_CLI_COMMAND, then orca-ide on Linux (plain orca there is often the
// GNOME screen reader), else orca. ORCA_TIMEOUT_MS shortens the 30 second limit for the tests.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';

const USAGE = 'Usage: node scripts/install.mjs <template-id> --bot <bot-folder> [--bots-dir <dir>] [--force]';
const PLAIN = /^[A-Za-z0-9][A-Za-z0-9_-]*$/;

function stop(message) {
  console.error(message);
  process.exit(1);
}

const CLI = process.env.ORCA_BIN || process.env.ORCA_CLI_COMMAND || (process.platform === 'linux' ? 'orca-ide' : 'orca');
const TIMEOUT = Number(process.env.ORCA_TIMEOUT_MS) || 30_000;
const orca = args => execFileSync(CLI, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: TIMEOUT });

// Same files with the same bytes, for a file or a whole folder.
function same(a, b) {
  const stat = fs.statSync(a);
  if (stat.isDirectory() !== fs.statSync(b).isDirectory()) return false;
  if (!stat.isDirectory()) return fs.readFileSync(a).equals(fs.readFileSync(b));
  const names = fs.readdirSync(a).sort();
  return names.join('\0') === fs.readdirSync(b).sort().join('\0') && names.every(n => same(path.join(a, n), path.join(b, n)));
}

let parsed;
try {
  parsed = parseArgs({
    allowPositionals: true,
    options: { bot: { type: 'string' }, 'bots-dir': { type: 'string' }, force: { type: 'boolean' } },
  });
} catch (e) {
  stop(`${e.message}\n${USAGE}`);
}
const { values, positionals } = parsed;
const [id] = positionals;
if (positionals.length !== 1 || !values.bot) stop(USAGE);
if (!PLAIN.test(id)) stop(`"${id}" is not a template id.`);
if (!PLAIN.test(values.bot)) stop(`--bot must be a plain folder name, not "${values.bot}".`);

const root = path.resolve(import.meta.dirname, '..');
const templates = path.join(root, 'templates');
const source = [...fs.readdirSync(templates).map(d => path.join(templates, d, id)), path.join(root, 'packs', id)]
  .find(p => fs.existsSync(path.join(p, 'template.json')));
if (!source) stop(`Unknown template "${id}". The README lists the available ids.`);
const template = JSON.parse(fs.readFileSync(path.join(source, 'template.json'), 'utf8'));

const botDir = path.join(values['bots-dir'] || path.join(os.homedir(), '.orca', 'bots'), values.bot);
let botName;
try {
  botName = JSON.parse(fs.readFileSync(path.join(botDir, 'bot.json'), 'utf8')).name;
} catch (e) {
  stop(`No readable bot.json in ${botDir} (${e.code || e.message}). Create the bot in Orca first.`);
}
if (typeof botName !== 'string' || !botName) stop(`bot.json in ${botDir} has no name.`);

// Everything that can refuse happens before the first write.
const wanted = ['SOUL.md', 'template.json', ...fs.readdirSync(path.join(source, 'skills')).map(s => path.join('skills', s))];
const changes = wanted.filter(rel => !fs.existsSync(path.join(botDir, rel)) || !same(path.join(source, rel), path.join(botDir, rel)));
const conflicts = changes.filter(rel => fs.existsSync(path.join(botDir, rel)));
if (conflicts.length && !values.force) {
  stop(`Not installed. These already exist in the bot and differ from the template:\n  ${conflicts.join('\n  ')}\n`
    + 'A newly created bot already has its own SOUL.md. Run again with --force to replace; the old files are backed up first.');
}

const schedules = template.schedules.map(s => ({ ...s, title: `${botName}: ${s.name}` }));
let existing = new Set();
if (schedules.length) {
  try {
    const out = JSON.parse(orca(['automations', 'list', '--json']));
    existing = new Set((out.result ?? out).automations.map(a => a.name));
  } catch (e) {
    stop(`Not installed. Could not list automations with the Orca CLI: ${e.stderr?.trim() || e.message}`);
  }
}

if (conflicts.length) {
  const backup = path.join(botDir, 'template-backups', new Date().toISOString().replace(/[:.]/g, '-'));
  for (const rel of conflicts) fs.cpSync(path.join(botDir, rel), path.join(backup, rel), { recursive: true });
  console.log(`Backed up ${conflicts.join(', ')} to ${backup}`);
}
for (const rel of changes) {
  const target = path.join(botDir, rel);
  fs.rmSync(target, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.cpSync(path.join(source, rel), target, { recursive: true });
  console.log(`Installed ${rel}`);
}

for (const s of schedules) {
  if (existing.has(s.title)) {
    console.log(`Schedule already exists, left as is: ${s.title}`);
    continue;
  }
  try {
    orca(['automations', 'create', '--bot', botName, '--name', s.title, '--trigger', s.cron, '--prompt', s.prompt, '--disabled']);
  } catch (e) {
    if (e.code === 'ETIMEDOUT') {
      stop(`Files are installed. ${CLI} timed out creating the schedule "${s.title}", so it may or may not have been created.\nCheck with "${CLI} automations list" before running the same command again.`);
    }
    stop(`Files are installed, but the schedule "${s.title}" was not created: ${e.stderr?.trim() || e.message}\nRun the same command again to retry.`);
  }
  console.log(`Created schedule (turned off): ${s.title} [${s.cron}]`);
}

if (template.events.length) {
  console.log('\nEvent automations you can add yourself or ask the bot to offer (not created; add --results-to chat,\nor Orca posts the output to the thread, pull request or issue):');
  for (const e of template.events) console.log(`  ${e.on}${e.on.startsWith('linear.') ? ' (add in=<team> or project=<name>)' : e.on === 'slack.message' ? ' (add in=<channel>)' : ''}: ${e.prompt}`);
}
for (const c of template.connectors) console.log(`Connector (${c.required ? 'required' : 'optional'}): ${c.name} - ${c.why}`);
if (template.permission === 'ask-for-approval') console.log('Recommended: set this bot to "Ask for approval".');
