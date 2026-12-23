import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

const script = path.join(import.meta.dirname, 'install.mjs');
const owned = ['MEMORY.md', 'AGENTS.md', 'CLAUDE.md', 'bot.json'];

// A throwaway bots folder and a stub `orca` that records each call. HOME and PATH point
// into the temporary folder so a bug cannot reach a real bot or a real CLI.
function fixture(t) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'install-test-'));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const bot = path.join(tmp, 'bots', 'test-bot');
  fs.mkdirSync(path.join(bot, 'skills'), { recursive: true });
  for (const f of owned) fs.writeFileSync(path.join(bot, f), f === 'bot.json' ? '{"name":"Test Bot"}' : `keep ${f}`);
  const log = path.join(tmp, 'calls.jsonl');
  const state = path.join(tmp, 'automations.json');
  fs.writeFileSync(state, '[]');
  const stub = path.join(tmp, 'orca');
  fs.writeFileSync(stub, `#!${process.execPath}
const fs = require('fs');
const args = process.argv.slice(2);
fs.appendFileSync(${JSON.stringify(log)}, JSON.stringify(args) + '\\n');
const state = JSON.parse(fs.readFileSync(${JSON.stringify(state)}));
if (args[1] === 'create' && process.env.STUB_HANG) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0);
if (args[1] === 'list') console.log(JSON.stringify({ result: { automations: state } }));
else fs.writeFileSync(${JSON.stringify(state)}, JSON.stringify([...state, { name: args[args.indexOf('--name') + 1] }]));
`, { mode: 0o755 });
  const runWith = (env, ...args) => spawnSync(process.execPath, [script, ...args, '--bots-dir', path.join(tmp, 'bots')], {
    encoding: 'utf8',
    env: { HOME: tmp, PATH: tmp, ...env },
  });
  const run = (...args) => runWith({ ORCA_BIN: stub }, ...args);
  const creates = () => (fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n').map(JSON.parse) : [])
    .filter(a => a[1] === 'create');
  const readBot = rel => fs.readFileSync(path.join(bot, rel), 'utf8');
  return { tmp, stub, bot, run, runWith, creates, readBot };
}

const install = ['technical-seo-auditor', '--bot', 'test-bot'];
const skill = 'skills/technical-seo-audit/SKILL.md';

test('normal install copies files, creates disabled schedules and leaves owned files alone', t => {
  const { run, creates, readBot } = fixture(t);
  const result = run(...install);
  assert.equal(result.status, 0, result.stderr);
  assert.match(readBot('SOUL.md'), /^# Technical SEO Auditor/);
  assert.match(readBot(skill), /name: technical-seo-audit/);
  assert.equal(JSON.parse(readBot('template.json')).id, 'technical-seo-auditor');
  assert.equal(creates().length, 1);
  const call = creates()[0];
  assert.ok(call.includes('--disabled'));
  assert.equal(call[call.indexOf('--bot') + 1], 'Test Bot');
  assert.equal(call[call.indexOf('--trigger') + 1], '0 9 2 * *');
  assert.equal(readBot('MEMORY.md'), 'keep MEMORY.md');
  assert.equal(readBot('AGENTS.md'), 'keep AGENTS.md');
  assert.equal(readBot('CLAUDE.md'), 'keep CLAUDE.md');
  assert.equal(readBot('bot.json'), '{"name":"Test Bot"}');

  assert.equal(run(...install).status, 0, 'a second run is allowed');
  assert.equal(creates().length, 1, 'and does not duplicate schedules');
});

test('refuses to replace an edited SOUL.md, template.json or skill, and writes nothing', t => {
  const { bot, run, creates, readBot } = fixture(t);
  fs.writeFileSync(path.join(bot, 'SOUL.md'), 'my edits');
  let result = run(...install);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /SOUL\.md/);
  assert.equal(readBot('SOUL.md'), 'my edits');
  assert.equal(fs.existsSync(path.join(bot, skill)), false);
  assert.equal(creates().length, 0);

  fs.rmSync(path.join(bot, 'SOUL.md'));
  fs.writeFileSync(path.join(bot, 'template.json'), 'my template');
  result = run(...install);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /template\.json/);
  assert.equal(readBot('template.json'), 'my template');
  assert.equal(fs.existsSync(path.join(bot, 'SOUL.md')), false);
  fs.rmSync(path.join(bot, 'template.json'));
  fs.mkdirSync(path.dirname(path.join(bot, skill)), { recursive: true });
  fs.writeFileSync(path.join(bot, skill), 'my skill');
  result = run(...install);
  assert.equal(result.status, 1);
  assert.equal(readBot(skill), 'my skill');
  assert.equal(fs.existsSync(path.join(bot, 'SOUL.md')), false);
});

test('--force replaces and backs up first', t => {
  const { bot, run, readBot } = fixture(t);
  fs.writeFileSync(path.join(bot, 'SOUL.md'), 'my edits');
  fs.writeFileSync(path.join(bot, 'template.json'), 'my template');
  fs.mkdirSync(path.dirname(path.join(bot, skill)), { recursive: true });
  fs.writeFileSync(path.join(bot, skill), 'my skill');
  const result = run(...install, '--force');
  assert.equal(result.status, 0, result.stderr);
  assert.match(readBot('SOUL.md'), /^# Technical SEO Auditor/);
  const [stamp] = fs.readdirSync(path.join(bot, 'template-backups'));
  assert.equal(readBot(`template-backups/${stamp}/SOUL.md`), 'my edits');
  assert.equal(readBot(`template-backups/${stamp}/template.json`), 'my template');
  assert.equal(JSON.parse(readBot('template.json')).id, 'technical-seo-auditor');
  assert.equal(readBot(`template-backups/${stamp}/${skill}`), 'my skill');
});

test('unknown template and unsafe bot name are rejected', t => {
  const { bot, run, creates } = fixture(t);
  const unknown = run('no-such-template', '--bot', 'test-bot');
  assert.equal(unknown.status, 1);
  assert.match(unknown.stderr, /Unknown template/);
  const unsafe = run('technical-seo-auditor', '--bot', '../test-bot');
  assert.equal(unsafe.status, 1);
  assert.match(unsafe.stderr, /plain folder name/);
  assert.equal(fs.existsSync(path.join(bot, 'SOUL.md')), false);
  assert.equal(creates().length, 0);
});

test('the CLI is ORCA_BIN, then ORCA_CLI_COMMAND, then the platform default', t => {
  const { tmp, stub, runWith } = fixture(t);
  // Each copy of the stub records the name it was called by.
  const used = path.join(tmp, 'used');
  // Read before writing: one of the copies is named `orca`, like the stub itself.
  const body = fs.readFileSync(stub, 'utf8').split('\n').slice(1).join('\n');
  const named = name => {
    const file = path.join(tmp, name);
    fs.writeFileSync(file, `#!${process.execPath}\nrequire('fs').writeFileSync(${JSON.stringify(used)}, ${JSON.stringify(name)});\n${body}`, { mode: 0o755 });
    return file;
  };
  const env = { ORCA_BIN: named('from-bin'), ORCA_CLI_COMMAND: named('from-cli-command') };
  const fallback = process.platform === 'linux' ? 'orca-ide' : 'orca';
  named('orca');
  named('orca-ide');
  for (const [vars, expected] of [[env, 'from-bin'], [{ ORCA_CLI_COMMAND: env.ORCA_CLI_COMMAND }, 'from-cli-command'], [{}, fallback]]) {
    const result = runWith(vars, ...install);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(fs.readFileSync(used, 'utf8'), expected);
  }
});

test('a timeout while creating a schedule says it may or may not exist', t => {
  const { stub, runWith } = fixture(t);
  const result = runWith({ ORCA_BIN: stub, ORCA_TIMEOUT_MS: '2000', STUB_HANG: '1' }, ...install);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /may or may not have been created/);
});

test('a department pack installs like a template, with every skill and its schedules off', t => {
  const { run, creates, readBot, bot } = fixture(t);
  const result = run('seo', '--bot', 'test-bot');
  assert.equal(result.status, 0, result.stderr);
  assert.match(readBot('SOUL.md'), /^# SEO Team/);
  const skills = ['ai-search-optimization', 'keyword-brief', 'seo-program-run', 'technical-seo-audit'];
  assert.deepEqual(fs.readdirSync(path.join(bot, 'skills')).sort(), skills);
  assert.equal(JSON.parse(readBot('template.json')).id, 'seo');
  assert.equal(creates().length, 3);
  assert.ok(creates().every(call => call.includes('--disabled')));
  assert.equal(readBot('MEMORY.md'), 'keep MEMORY.md');
});
