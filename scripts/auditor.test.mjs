import test from 'node:test';
import assert from 'node:assert/strict';
import { AUDIT_RULES, auditConfig, SAMPLE_SOLID, SAMPLE_WEAK } from '../src/lib/auditor.ts';

test('auditor defines exactly 20 rules totalling 100 points with unique ids', () => {
  assert.equal(AUDIT_RULES.length, 20);
  const total = AUDIT_RULES.reduce((s, r) => s + r.weight, 0);
  assert.equal(total, 100);
  assert.equal(new Set(AUDIT_RULES.map((r) => r.id)).size, 20);
  for (const r of AUDIT_RULES) {
    assert.ok(r.title.en && r.title.es, r.id + ' has EN/ES title');
    assert.ok(r.passMsg.en && r.passMsg.es, r.id + ' has EN/ES passMsg');
    assert.ok(r.failMsg.en && r.failMsg.es, r.id + ' has EN/ES failMsg');
    assert.ok(r.fix.en && r.fix.es, r.id + ' has EN/ES fix');
    assert.ok(r.freeKit && r.paidOffer, r.id + ' recommends freeKit + paidOffer');
  }
});

test('SAMPLE_SOLID passes all 20 rules (100/100 solid) and SAMPLE_WEAK scores critical', () => {
  const solid = auditConfig(SAMPLE_SOLID);
  assert.equal(solid.score, 100, 'solid failed: ' + solid.results.filter((r) => !r.passed).map((r) => r.id).join(', '));
  assert.equal(solid.band, 'solid');
  assert.equal(solid.passedCount, 20);
  assert.equal(solid.failedCount, 0);

  const weak = auditConfig(SAMPLE_WEAK);
  assert.ok(weak.score < 50, 'expected weak < 50, got ' + weak.score);
  assert.equal(weak.band, 'critical');
});

test('empty input fails all 20 rules with score 0', () => {
  const r = auditConfig('');
  assert.equal(r.score, 0);
  assert.equal(r.passedCount, 0);
  assert.equal(r.failedCount, 20);
  assert.equal(r.band, 'critical');
});

const ruleFixtures = [
  { id: 'no-leaked-secrets', pass: 'Use env vars only.', fail: 'api_key = sk-1234567890abcdef123456' },
  { id: 'env-deny-rule', pass: 'Never read .env files.', fail: 'Keep code tidy.' },
  { id: 'destructive-commands', pass: 'Never run rm -rf or force-push.', fail: 'Use bash carefully.' },
  { id: 'enforcement-hooks', pass: 'Enforced by .claude/settings.json PreToolUse hook.', fail: 'Please follow these rules.' },
  { id: 'length-under-200', pass: 'Short file\nLine 2', fail: Array(210).fill('- rule line').join('\n') },
  { id: 'token-budget-cap', pass: 'Compact rules.', fail: 'x'.repeat(17000) },
  { id: 'stack-version-pinning', pass: 'Stack: Next.js 15 and Python 3.12', fail: 'Stack: web app' },
  { id: 'package-manager-pinned', pass: 'Use pnpm for installs.', fail: 'Install dependencies first.' },
  { id: 'exact-test-command', pass: 'Run `pytest` before commit.', fail: 'Run the test suite.' },
  { id: 'exact-build-lint-command', pass: 'Run `tsc --noEmit` and `eslint`.', fail: 'Check types and lint.' },
  { id: 'done-criteria-defined', pass: 'Done means all tests pass.', fail: 'Finish the task.' },
  { id: 'no-vague-adjectives', pass: 'Keep functions under 40 lines.', fail: 'Write clean code with best practices that is robust and elegant.' },
  { id: 'never-list-bounded', pass: '- Never commit secrets.\n- Never skip tests.', fail: Array(15).fill('- Never do bad thing.').join('\n') },
  { id: 'no-stale-apis', pass: 'Use @supabase/ssr for auth.', fail: 'Use @supabase/auth-helpers for auth.' },
  { id: 'no-contradictory-rules', pass: 'Always use pnpm. Run pnpm test.', fail: 'Always use pnpm. Run npm install to setup.' },
  { id: 'single-source-of-truth', pass: '@AGENTS.md', fail: 'Copy these rules into every tool.' },
  { id: 'path-scoping', pass: 'globs: src/app/**/*.tsx', fail: 'Apply everywhere globally.' },
  { id: 'handoff-notes-protocol', pass: 'Update HANDOFF.md before ending.', fail: 'Close the terminal when done.' },
  { id: 'security-data-boundary', pass: 'Enable Row Level Security (RLS) on every table.', fail: 'Store user rows in database.' },
  { id: 'review-and-metadata', pass: 'Rule — why: prevent bug — added: 2026-12', fail: 'Do this always.' },
];

test('every single one of the 20 rules has passing and failing fixture coverage', () => {
  assert.equal(ruleFixtures.length, 20);
  const byId = new Map(AUDIT_RULES.map((r) => [r.id, r]));
  for (const fx of ruleFixtures) {
    const rule = byId.get(fx.id);
    assert.ok(rule, 'missing rule ' + fx.id);
    assert.equal(rule.check(fx.pass), true, fx.id + ' should PASS on pass fixture');
    assert.equal(rule.check(fx.fail), false, fx.id + ' should FAIL on fail fixture');
  }
});
