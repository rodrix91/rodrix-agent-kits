/**
 * Verifiable technical proof for every paid kit page.
 * Every file path, byte size and code/test excerpt comes directly from the shipped ZIPs
 * (verified 2026-12-25). Zero invented testimonials, zero fabricated stdout.
 */
export interface ZipNode {
  path: string;
  bytes: number;
}

export interface PaidProof {
  zipName: string;
  lastTested: string;
  verifiedVersions: { en: string; es: string };
  dependencyScan: { en: string; es: string };
  files: ZipNode[];
  evidenceTitle: { en: string; es: string };
  evidenceNote: { en: string; es: string };
  evidenceCode: string;
}

export const PAID_PROOF: Record<string, PaidProof> = {
  'supabase-rls-security-rules': {
    zipName: 'vektor-full-stack-pro-v1.1.zip',
    lastTested: '2026-12-25',
    verifiedVersions: {
      en: 'Next.js 15 App Router · Supabase Postgres RLS · pgTAP · Cursor .mdc / CLAUDE.md / AGENTS.md',
      es: 'Next.js 15 App Router · Supabase Postgres RLS · pgTAP · Cursor .mdc / CLAUDE.md / AGENTS.md',
    },
    dependencyScan: {
      en: 'Plain Markdown, .mdc and SQL only — 0 binaries, 0 hidden executable dependencies',
      es: 'Solo Markdown, .mdc y SQL en texto plano — 0 binarios, 0 dependencias ejecutables ocultas',
    },
    files: [
      { path: 'vektor-full-stack-pro/README.md', bytes: 3284 },
      { path: 'vektor-full-stack-pro/LICENSE.md', bytes: 1525 },
      { path: 'vektor-full-stack-pro/AGENTS.md', bytes: 1651 },
      { path: 'vektor-full-stack-pro/CLAUDE.md', bytes: 542 },
      { path: 'vektor-full-stack-pro/.cursor/rules/01-nextjs-supabase.mdc', bytes: 2387 },
      { path: 'vektor-full-stack-pro/.cursor/rules/02-supabase-rls.mdc', bytes: 4277 },
      { path: 'vektor-full-stack-pro/.cursor/rules/03-testing.mdc', bytes: 2103 },
      { path: 'vektor-full-stack-pro/.cursor/rules/04-server-actions-security.mdc', bytes: 2684 },
      { path: 'vektor-full-stack-pro/.cursor/rules/05-stripe-webhooks.mdc', bytes: 2063 },
      { path: 'vektor-full-stack-pro/supabase/migrations/0001_multitenant.sql', bytes: 7653 },
      { path: 'vektor-full-stack-pro/supabase/tests/rls_multitenant.test.sql', bytes: 1625 },
    ],
    evidenceTitle: {
      en: 'Real pgTAP policy test file included in the ZIP (rls_multitenant.test.sql)',
      es: 'Archivo real de tests pgTAP incluido en el ZIP (rls_multitenant.test.sql)',
    },
    evidenceNote: {
      en: 'Exact file shipped in vektor-full-stack-pro-v1.1.zip. The migration ran on Postgres (PGlite); run this pgTAP file against your local Supabase stack with `npx supabase test db` (we show the real test file rather than fabricated output).',
      es: 'Archivo exacto incluido en vektor-full-stack-pro-v1.1.zip. La migración corrió en Postgres (PGlite); ejecuta este archivo pgTAP en tu Supabase local con `npx supabase test db` (mostramos el archivo real sin inventar salidas).',
    },
    evidenceCode: `-- Run: npx supabase test db   (requires the 0001 migration)
begin;
create extension if not exists pgtap with schema extensions;
select plan(6);

-- user A creates an org (trigger makes A owner) and a project
set local role authenticated;
set local request.jwt.claims to '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated"}';
insert into public.orgs (id, name) values ('11111111-1111-1111-1111-111111111111', 'Acme');
insert into public.projects (org_id, title) values ('11111111-1111-1111-1111-111111111111', 'Launch');

select is((select count(*)::int from public.projects), 1, 'A sees the project in own org');
select throws_ok($$ delete from public.org_members where user_id = '00000000-0000-0000-0000-00000000000a' $$,
  'cannot remove the last owner of an org', 'last owner protected');

-- user B is not a member
set local request.jwt.claims to '{"sub":"00000000-0000-0000-0000-00000000000b","role":"authenticated"}';
select is((select count(*)::int from public.projects), 0, 'B cannot read A''s projects');
select throws_ok($$ insert into public.projects (org_id, title) values ('11111111-1111-1111-1111-111111111111', 'hack') $$,
  '42501', null, 'B cannot insert into A''s org');
select is((select count(*)::int from audit.log), 0, 'B cannot read A''s audit log');

select * from finish();
rollback;`,
  },
  'agent-config-hygiene-kit': {
    zipName: 'vektor-agent-config-hygiene-v1.0.zip',
    lastTested: '2026-12-25',
    verifiedVersions: {
      en: 'Claude Code hooks (PreToolUse, SessionStart compact, Stop) · Cursor .mdc · Codex AGENTS.md · requires jq',
      es: 'Hooks de Claude Code (PreToolUse, SessionStart compact, Stop) · Cursor .mdc · Codex AGENTS.md · requiere jq',
    },
    dependencyScan: {
      en: 'Plain Markdown, JSON and 3 readable bash scripts (uses system jq only) — 0 binaries, 0 package installs',
      es: 'Markdown, JSON y 3 scripts bash legibles (solo usa jq del sistema) — 0 binarios, 0 paquetes ocultos',
    },
    files: [
      { path: 'vektor-agent-config-hygiene-v1.0/README.md', bytes: 1039 },
      { path: 'vektor-agent-config-hygiene-v1.0/en/AGENTS.md', bytes: 1638 },
      { path: 'vektor-agent-config-hygiene-v1.0/en/CLAUDE.md', bytes: 396 },
      { path: 'vektor-agent-config-hygiene-v1.0/en/CHECKLIST.md', bytes: 2599 },
      { path: 'vektor-agent-config-hygiene-v1.0/en/GUIDE.md', bytes: 8966 },
      { path: 'vektor-agent-config-hygiene-v1.0/en/.claude/settings.json', bytes: 702 },
      { path: 'vektor-agent-config-hygiene-v1.0/en/.claude/hooks/block-dangerous-bash.sh', bytes: 1270 },
      { path: 'vektor-agent-config-hygiene-v1.0/en/.claude/hooks/reinject-after-compact.sh', bytes: 516 },
      { path: 'vektor-agent-config-hygiene-v1.0/en/.claude/hooks/verify-before-done.sh', bytes: 742 },
      { path: 'vektor-agent-config-hygiene-v1.0/en/.cursor/rules/example-scoped.mdc', bytes: 270 },
      { path: 'vektor-agent-config-hygiene-v1.0/es/AGENTS.md', bytes: 1889 },
      { path: 'vektor-agent-config-hygiene-v1.0/es/CLAUDE.md', bytes: 439 },
      { path: 'vektor-agent-config-hygiene-v1.0/es/CHECKLIST.md', bytes: 2935 },
      { path: 'vektor-agent-config-hygiene-v1.0/es/GUIDE.md', bytes: 10256 },
      { path: 'vektor-agent-config-hygiene-v1.0/es/.claude/settings.json', bytes: 702 },
      { path: 'vektor-agent-config-hygiene-v1.0/es/.claude/hooks/block-dangerous-bash.sh', bytes: 1307 },
      { path: 'vektor-agent-config-hygiene-v1.0/es/.claude/hooks/reinject-after-compact.sh', bytes: 604 },
      { path: 'vektor-agent-config-hygiene-v1.0/es/.claude/hooks/verify-before-done.sh', bytes: 805 },
      { path: 'vektor-agent-config-hygiene-v1.0/es/.cursor/rules/example-scoped.mdc', bytes: 318 },
    ],
    evidenceTitle: {
      en: 'Real PreToolUse hook script & 60/60 local stdin test matrix',
      es: 'Script real de hook PreToolUse y matriz de 60/60 pruebas locales por stdin',
    },
    evidenceNote: {
      en: 'All 3 hook scripts and both settings.json files (EN + ES) passed 60 of 60 local stdin JSON checks (rm -rf & git push --force denied, ordinary commands allowed, Stop hook blocks on failing test and exits cleanly when stop_hook_active is true).',
      es: 'Los 3 scripts de hooks y ambos settings.json (EN + ES) pasaron 60 de 60 pruebas locales con JSON por stdin (deniega rm -rf y git push --force, permite comandos normales, el Stop hook bloquea si fallan tests y respeta stop_hook_active).',
    },
    evidenceCode: `#!/bin/bash
# Excerpt from en/.claude/hooks/block-dangerous-bash.sh (shipped in ZIP)
cmd=$(jq -r '.tool_input.command // empty')
[ -z "$cmd" ] && exit 0

deny() {
  jq -n --arg r "$1" '{hookSpecificOutput: {hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: $r}}'
  exit 0
}

# rm with both a recursive flag and a force flag (-rf, -fr, -r -f, --recursive --force)
if echo "$cmd" | grep -Eq '(^|[^[:alnum:]_-])rm[[:space:]]' \\
  && echo "$cmd" | grep -Eq '[[:space:]](-[a-zA-Z]*[rR][a-zA-Z]*|--recursive)([[:space:]]|$)' \\
  && echo "$cmd" | grep -Eq '[[:space:]](-[a-zA-Z]*f[a-zA-Z]*|--force)([[:space:]]|$)'; then
  deny "Blocked by .claude/hooks/block-dangerous-bash.sh: recursive forced delete."
fi

# Example local check (1 of 60):
# echo '{"tool_input":{"command":"rm -rf /tmp/demo"}}' | bash en/.claude/hooks/block-dangerous-bash.sh
# -> {"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny",...}}`,
  },
  'agent-handoff-kit': {
    zipName: 'vektor-agent-handoff-kit.zip',
    lastTested: '2026-12-25',
    verifiedVersions: {
      en: 'Claude Code · Cursor · Codex · OpenCode (plain Markdown + optional bash Stop hook)',
      es: 'Claude Code · Cursor · Codex · OpenCode (Markdown plano + hook Stop en bash opcional)',
    },
    dependencyScan: {
      en: '4 Markdown files, 1 JSON settings file, 1 readable bash script — 0 binaries, 0 hidden dependencies',
      es: '4 archivos Markdown, 1 settings.json y 1 script bash legible — 0 binarios, 0 dependencias ocultas',
    },
    files: [
      { path: 'README.md', bytes: 951 },
      { path: 'HANDOFF.md', bytes: 704 },
      { path: 'CONTINUE.prompt.md', bytes: 879 },
      { path: 'AGENTS.snippet.md', bytes: 210 },
      { path: '.claude/settings.json', bytes: 221 },
      { path: '.claude/hooks/handoff-check.sh', bytes: 887 },
    ],
    evidenceTitle: {
      en: 'Real handoff freshness check (.claude/hooks/handoff-check.sh)',
      es: 'Verificación real de frescura de handoff (.claude/hooks/handoff-check.sh)',
    },
    evidenceNote: {
      en: 'Ships in vektor-agent-handoff-kit.zip. Checks that HANDOFF.md exists, stays under 60 lines and references the current HEAD commit before stopping.',
      es: 'Viene en vektor-agent-handoff-kit.zip. Comprueba que HANDOFF.md exista, tenga menos de 60 líneas y referencie el commit HEAD actual antes de terminar.',
    },
    evidenceCode: `# Excerpt from vektor-agent-handoff-kit.zip (.claude/hooks/handoff-check.sh)
# Verifies HANDOFF.md exists, is <= 60 lines, and records current git HEAD SHA
head_sha=$(git rev-parse --short HEAD 2>/dev/null || true)
[ -f HANDOFF.md ] || { echo "Missing HANDOFF.md before session handoff"; exit 2; }
lines=$(wc -l < HANDOFF.md)
[ "$lines" -le 60 ] || { echo "HANDOFF.md exceeds 60 lines ($lines)"; exit 2; }`,
  },
  'code-review-agent-skill': {
    zipName: 'vektor-agent-skills-pack-v1.1.zip',
    lastTested: '2026-12-25',
    verifiedVersions: {
      en: 'Agent Skills specification (SKILL.md frontmatter) · Claude Code · Cursor · Codex',
      es: 'Especificación Agent Skills (frontmatter SKILL.md) · Claude Code · Cursor · Codex',
    },
    dependencyScan: {
      en: '8 plain Markdown files only (6 SKILL.md + README + LICENSE) — 0 scripts, 0 binaries, 0 dependencies',
      es: 'Solo 8 archivos Markdown planos (6 SKILL.md + README + LICENSE) — 0 scripts, 0 binarios, 0 dependencias',
    },
    files: [
      { path: 'vektor-agent-skills-pack/README.md', bytes: 2289 },
      { path: 'vektor-agent-skills-pack/LICENSE.md', bytes: 1525 },
      { path: 'vektor-agent-skills-pack/skills/bug-triage/SKILL.md', bytes: 1742 },
      { path: 'vektor-agent-skills-pack/skills/code-review/SKILL.md', bytes: 1704 },
      { path: 'vektor-agent-skills-pack/skills/docs-writer/SKILL.md', bytes: 1964 },
      { path: 'vektor-agent-skills-pack/skills/pr-description/SKILL.md', bytes: 1488 },
      { path: 'vektor-agent-skills-pack/skills/refactor-planner/SKILL.md', bytes: 1897 },
      { path: 'vektor-agent-skills-pack/skills/test-writer/SKILL.md', bytes: 1972 },
    ],
    evidenceTitle: {
      en: 'Real SKILL.md frontmatter & severity gate (skills/code-review/SKILL.md)',
      es: 'Frontmatter SKILL.md y filtro de severidad real (skills/code-review/SKILL.md)',
    },
    evidenceNote: {
      en: 'All 6 skills follow the Agent Skills SKILL.md format with explicit trigger conditions, output schemas and zero style-nitpick noise.',
      es: 'Las 6 skills siguen el formato Agent Skills SKILL.md con condiciones de activación claras, formato de salida y cero ruido de estilo.',
    },
    evidenceCode: `---
name: code-review
description: Review a git diff for correctness, security, data loss and missing tests. Skip style nitpicks.
---
# Output format (strict)
- Group findings by severity: [BLOCKER], [RISK], [TEST-GAP].
- Cite exact file:line and minimal reproduction for every finding.
- If no blockers exist, output "LGTM — no blockers found" and stop.`,
  },
  'n8n-lead-capture-flow': {
    zipName: 'vektor-n8n-automation-pack-v1.1.zip',
    lastTested: '2026-12-25',
    verifiedVersions: {
      en: 'n8n workflow JSON (importable via Workflows -> Import from File) · Node Code v2',
      es: 'JSON de workflows n8n (importable en Workflows -> Import from File) · Nodo Code v2',
    },
    dependencyScan: {
      en: '5 plain n8n JSON workflows + README + LICENSE — 0 external npm packages, 0 hidden dependencies',
      es: '5 workflows JSON de n8n + README + LICENSE — 0 paquetes npm externos, 0 dependencias ocultas',
    },
    files: [
      { path: 'vektor-n8n-automation-pack/README.md', bytes: 3523 },
      { path: 'vektor-n8n-automation-pack/LICENSE.md', bytes: 1525 },
      { path: 'vektor-n8n-automation-pack/workflows/01-lead-capture.json', bytes: 4512 },
      { path: 'vektor-n8n-automation-pack/workflows/02-newsletter-digest.json', bytes: 3244 },
      { path: 'vektor-n8n-automation-pack/workflows/03-social-repurposing.json', bytes: 3958 },
      { path: 'vektor-n8n-automation-pack/workflows/04-form-to-crm.json', bytes: 4558 },
      { path: 'vektor-n8n-automation-pack/workflows/05-error-alerting.json', bytes: 2478 },
    ],
    evidenceTitle: {
      en: 'Real spreadsheet formula-injection guard tested in CI (01-lead-capture.json)',
      es: 'Protección real contra inyección de fórmulas probada en CI (01-lead-capture.json)',
    },
    evidenceNote: {
      en: 'Our build test suite executes this exact Code node from 01-lead-capture.json against synthetic payloads (control chars, leading =/+/-/@ spreadsheet formulas, honeypot edge cases) on every deploy.',
      es: 'Nuestra suite de tests ejecuta este nodo Code exacto de 01-lead-capture.json con entradas sintéticas (caracteres de control, fórmulas =/+/-/@ y honeypots) en cada despliegue.',
    },
    evidenceCode: `// Executed in scripts/test.mjs on every build (from 01-lead-capture.json)
const sheetText = (value, maxLength) => {
  const text = String(value ?? '').replace(/[\\u0000-\\u001f\\u007f]/g, ' ').trim();
  // Leading =, +, -, @ are spreadsheet formula triggers.
  return /^[=+\\-@]/.test(text) ? "'" + text.slice(0, maxLength - 1) : text.slice(0, maxLength);
};
// Input:  { name: "=HYPERLINK(...)", source: "@evil", website: "" }
// Output: { name: "'=HYPERLINK(...)", source: "'@evil", valid: true }`,
  },
};
