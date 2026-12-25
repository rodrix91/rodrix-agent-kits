import test from 'node:test';
import assert from 'node:assert/strict';
import { STACKS, AGENTS, PAID_MODULES, generateStackConfig } from '../src/lib/generator.ts';
import { auditConfig } from '../src/lib/auditor.ts';

test('generator supports 5 stacks x 4 agents = 20 valid combinations', () => {
  assert.equal(STACKS.length, 5);
  assert.equal(AGENTS.length, 4);
  for (const s of STACKS) {
    for (const a of AGENTS) {
      const out = generateStackConfig(s.id, a.id);
      assert.ok(out.filename.length > 0, s.id + '/' + a.id + ' filename');
      assert.ok(out.installPath.length > 0, s.id + '/' + a.id + ' installPath');
      assert.ok(out.content.length > 200, s.id + '/' + a.id + ' content');
      assert.equal(out.freeKitSlug, s.freeKitSlug);
      if (a.id === 'cursor') {
        assert.ok(out.content.startsWith('---\ndescription:'), 'cursor .mdc frontmatter');
        assert.ok(out.installPath.startsWith('.cursor/rules/') && out.installPath.endsWith('.mdc'));
      }
      if (a.id === 'claude-code') {
        assert.equal(out.installPath, 'CLAUDE.md');
        assert.ok(out.content.includes('@AGENTS.md'));
      }
      if (a.id === 'codex') {
        assert.equal(out.installPath, 'AGENTS.md');
      }
      if (a.id === 'windsurf') {
        assert.ok(out.installPath.startsWith('.windsurf/rules/'));
      }
      // Every generated base config should score >= 80 ("solid") in our own auditor
      const report = auditConfig(out.content);
      assert.ok(
        report.score >= 80,
        s.id + '/' + a.id + ' scored ' + report.score + ', failed: ' + report.results.filter((r) => !r.passed).map((r) => r.id).join(', '),
      );
    }
  }
});

test('paid modules cover hooks, RLS, skills, handoff, n8n and all-access with EN/ES copy', () => {
  assert.ok(PAID_MODULES.length >= 5);
  const ids = new Set(PAID_MODULES.map((m) => m.id));
  for (const req of ['destructive-hooks', 'multi-tenant-rls', 'code-review-skills', 'handoff-kit', 'all-access']) {
    assert.ok(ids.has(req), 'missing paid module ' + req);
  }
  for (const m of PAID_MODULES) {
    assert.ok(m.title.en && m.title.es);
    assert.ok(m.desc.en && m.desc.es);
    assert.ok(m.offerId);
  }
});
