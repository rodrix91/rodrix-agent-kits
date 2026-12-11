#!/usr/bin/env node
// Uptime check for the public site and checkout pages (read-only GET requests, no cookies, no secrets).
// Usage: node scripts/uptime-check.mjs [targets.json] -> prints a JSON report; exit 1 if any target fails.
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const UA = 'Mozilla/5.0 (compatible; RodrixUptime/1.0; +https://github.com/rodrix91/rodrix-agent-kits)';

/** Check one target with retries. `fetchImpl` is injectable for offline tests. */
export async function checkTarget(target, { fetchImpl = fetch, retries = 2, timeoutMs = 20000, delayMs = 3000 } = {}) {
  let last = { ok: false, status: 0, error: 'not attempted' };
  for (let attempt = 0; attempt <= retries; attempt++) {
    const started = Date.now();
    try {
      const res = await fetchImpl(target.url, {
        redirect: 'follow',
        headers: { 'user-agent': UA, accept: 'text/html,*/*' },
        signal: AbortSignal.timeout(timeoutMs),
      });
      const body = await res.text();
      const ms = Date.now() - started;
      const markerOk = !target.expect || body.includes(target.expect);
      last = { ok: res.status === 200 && markerOk, status: res.status, ms, markerOk, attempt: attempt + 1 };
      if (!last.ok) last.error = res.status !== 200 ? `HTTP ${res.status}` : `marker "${target.expect}" not found`;
    } catch (err) {
      last = { ok: false, status: 0, ms: Date.now() - started, error: String(err?.name === 'TimeoutError' ? 'timeout' : err?.message || err), attempt: attempt + 1 };
    }
    if (last.ok) break;
    if (attempt < retries && delayMs > 0) await new Promise((r) => setTimeout(r, delayMs));
  }
  return { name: target.name, url: target.url, ...last };
}

export async function runChecks(targets, opts) {
  if (!Array.isArray(targets) || targets.length === 0) throw new Error('no targets');
  const results = await Promise.all(targets.map((t) => checkTarget(t, opts)));
  return { checkedAt: new Date().toISOString(), ok: results.every((r) => r.ok), failed: results.filter((r) => !r.ok).length, results };
}

/** Treat diagnostics as plain text rather than Markdown structure. */
function markdownCell(value) {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029\u202a-\u202e\u2066-\u2069]+/gu, ' ')
    .replace(/[&<>\\|`*_~\[\]()!@#]/gu, (char) => '&#' + char.codePointAt(0) + ';');
}

/** Markdown body for the alert issue. */
export function toMarkdown(report) {
  const rows = report.results.map((r) => `| ${r.ok ? 'OK' : '**FAIL**'} | ${markdownCell(r.name)} | ${markdownCell(r.status || '-')} | ${markdownCell(r.ms ?? '-')} | ${r.ok ? '' : markdownCell(r.error)} |`);
  return [`Checked at ${report.checkedAt} (UTC). Failed: ${report.failed}/${report.results.length}.`, '', '| State | Target | HTTP | ms | Error |', '|---|---|---|---|---|', ...rows].join('\n');
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const file = process.argv[2] || new URL('./uptime-targets.json', import.meta.url);
  const { targets } = JSON.parse(await readFile(file, 'utf8'));
  const report = await runChecks(targets);
  console.log(JSON.stringify(report, null, 2));
  if (process.env.UPTIME_MD) {
    const { writeFile } = await import('node:fs/promises');
    await writeFile(process.env.UPTIME_MD, toMarkdown(report));
  }
  process.exit(report.ok ? 0 : 1);
}
