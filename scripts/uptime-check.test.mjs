import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkTarget, runChecks, toMarkdown } from './uptime-check.mjs';

const fake = (status, body) => async () => ({ status, text: async () => body });
const opts = (fetchImpl) => ({ fetchImpl, retries: 1, delayMs: 0 });

test('200 with marker passes', async () => {
  const r = await checkTarget({ name: 'a', url: 'https://x/', expect: '$7' }, opts(fake(200, 'Kit Club $7/mo')));
  assert.equal(r.ok, true);
});

test('200 without marker fails with a clear error', async () => {
  const r = await checkTarget({ name: 'a', url: 'https://x/', expect: '$19' }, opts(fake(200, 'price changed')));
  assert.equal(r.ok, false);
  assert.match(r.error, /marker/);
});

test('non-200 fails and retries', async () => {
  let calls = 0;
  const r = await checkTarget({ name: 'a', url: 'https://x/' }, opts(async () => { calls++; return { status: 503, text: async () => '' }; }));
  assert.equal(r.ok, false);
  assert.equal(r.status, 503);
  assert.equal(calls, 2);
});

test('recovers on retry', async () => {
  let calls = 0;
  const r = await checkTarget({ name: 'a', url: 'https://x/' }, opts(async () => (++calls === 1 ? { status: 500, text: async () => '' } : { status: 200, text: async () => 'ok' })));
  assert.equal(r.ok, true);
  assert.equal(r.attempt, 2);
});

test('network errors are reported, not thrown', async () => {
  const r = await checkTarget({ name: 'a', url: 'https://x/' }, opts(async () => { throw new Error('ECONNRESET'); }));
  assert.equal(r.ok, false);
  assert.match(r.error, /ECONNRESET/);
});

test('report and markdown summarize failures', async () => {
  const rep = await runChecks([{ name: 'ok', url: 'https://a/' }, { name: 'bad|pipe', url: 'https://b/' }], opts(async (u) => ({ status: u === 'https://a/' ? 200 : 404, text: async () => '' })));
  assert.equal(rep.ok, false);
  assert.equal(rep.failed, 1);
  const md = toMarkdown(rep);
  assert.match(md, /\*\*FAIL\*\*/);
  assert.match(md, /Failed: 1\/2/);
});

test('empty target list is rejected', async () => {
  await assert.rejects(() => runChecks([], opts(fake(200, ''))));
});

test('target list covers site, 4 Gumroad pages and Whop checkout over HTTPS', () => {
  const { targets } = JSON.parse(readFileSync(new URL('./uptime-targets.json', import.meta.url), 'utf8'));
  assert.ok(targets.every((t) => t.url.startsWith('https://')));
  assert.equal(targets.filter((t) => t.url.includes('gumroad.com/l/')).length, 4);
  assert.ok(targets.some((t) => t.url === 'https://whop.com/checkout/ch_0clnYxT9fWpgEeV/'));
  assert.ok(targets.some((t) => t.url === 'https://rodrix91.github.io/rodrix-agent-kits/'));
});

test('workflows stay least-privilege and SHA-pinned', () => {
  for (const f of ['uptime.yml', 'secret-scan.yml']) {
    const src = readFileSync(new URL('../ci/proposed/' + f, import.meta.url), 'utf8');
    assert.doesNotMatch(src, /uses:\s*[^\n]+@v[0-9]+(?:\s|$)/m, f + ' must pin actions by SHA');
    assert.doesNotMatch(src, /contents: write|pages: write|id-token: write/, f + ' must not get write to code/pages');
    assert.match(src, /persist-credentials: false/);
  }
  const scan = readFileSync(new URL('../ci/proposed/secret-scan.yml', import.meta.url), 'utf8');
  assert.match(scan, /sha256sum -c/);
  const up = readFileSync(new URL('../ci/proposed/uptime.yml', import.meta.url), 'utf8');
  assert.match(up, /issues: write/);
  assert.match(up, /schedule:/);
});

test('alert cells cannot inject extra rows, markup or mentions', () => {
  const md = toMarkdown({
    checkedAt: '2026-12-04T00:00:00Z',
    failed: 1,
    results: [{
      ok: false, name: 'a|b\n@someone', status: 503, ms: 1,
      error: '<img src=x> [click](https://example.org) **bad** \\ | \u202e'
    }]
  });
  const lines = md.split('\n');
  assert.equal(lines.length, 5);
  assert.equal(lines[4].split('|').length, 7);
  assert.match(lines[4], /a&#124;b &#64;someone/);
  assert.match(lines[4], /&#60;img src=x&#62;/);
  assert.match(lines[4], /&#91;click&#93;&#40;https:\/\/example\.org&#41;/);
  assert.doesNotMatch(lines[4], /@someone|<img|\u202e/);
});
