import assert from 'node:assert/strict';
import test from 'node:test';
import { linkErrors } from './links.mjs';

const ok = 'https://share.orca.dev/bots/share/abc_DEF-123';
const count = links => linkErrors(links, ['seo', 'pr']).length;

test('accepts null and share links', () => {
  assert.equal(count({ seo: ok, pr: null }), 0);
});
test('rejects anything else', () => {
  for (const bad of ['', 1, 'http://share.orca.dev/bots/share/a', 'https://share.orca.dev/bots/share/', `${ok}?x=1`,
    'https://share.orca.dev.example.com/bots/share/a', 'https://share.orca.dev/skills/share/a', ' ' + ok, ok + '\n']) {
    assert.equal(count({ seo: bad, pr: null }), 1, String(bad));
  }
  assert.equal(count({ seo: ok, pr: ok }), 1, 'same link twice');
  assert.equal(count({ seo: null }), 1, 'missing department');
  assert.equal(count({ seo: null, pr: null, ads: null }), 1, 'unknown department');
  assert.equal(count([]), 1, 'not an object');
});
