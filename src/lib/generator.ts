import type { OfferId } from './offers';

export type StackId = 'nextjs-supabase' | 'python-data' | 'ts-monorepo' | 'godot' | 'n8n';
export type AgentId = 'cursor' | 'claude-code' | 'codex' | 'windsurf';

export interface BiText {
  en: string;
  es: string;
}

export interface StackDef {
  id: StackId;
  label: BiText;
  summary: BiText;
  freeKitSlug: string;
  primaryOffer: OfferId;
  globs: string[];
  body: string;
}

export interface AgentDef {
  id: AgentId;
  label: string;
  fileHint: BiText;
  installPath: (stack: StackId) => string;
  filename: (stack: StackId) => string;
}

export interface PaidModuleDef {
  id: string;
  offerId: OfferId;
  stacks: StackId[] | 'all';
  title: BiText;
  desc: BiText;
  badge: BiText;
}

export interface GeneratedOutput {
  stack: StackId;
  agent: AgentId;
  filename: string;
  installPath: string;
  content: string;
  freeKitSlug: string;
  primaryOffer: OfferId;
}

export const STACKS: StackDef[] = [
  {
    id: 'nextjs-supabase',
    label: { en: 'Next.js 15 + Supabase', es: 'Next.js 15 + Supabase' },
    summary: { en: 'App Router, @supabase/ssr, RLS guardrails, pnpm commands', es: 'App Router, @supabase/ssr, guardrails RLS y comandos pnpm' },
    freeKitSlug: 'nextjs-supabase-cursor-rules',
    primaryOffer: 'fullstack-pro-bundle',
    globs: ['app/**/*.{ts,tsx}', 'lib/**/*.ts', 'middleware.ts', 'supabase/**/*.sql'],
    body: [
      '# Next.js 15 + Supabase rules',
      '<!-- Base assembled from Vektor Agent Kits (MIT) · checked: 2026-12 -->',
      '',
      '## Stack facts',
      '- Next.js 15 App Router + React 19 + TypeScript 5 + Supabase (@supabase/ssr, never deprecated auth-helpers).',
      '- Server Components by default; add "use client" only for state, effects, or browser APIs.',
      '- Package manager: pnpm (never mix lockfiles).',
      '',
      '## Scope',
      '- UI & routes: app/',
      '- Shared server/client helpers: lib/',
      '- Database & RLS migrations: supabase/migrations/',
      '',
      '## Commands',
      '- Install: pnpm install',
      '- Test: pnpm test',
      '- Build & typecheck: pnpm run build && tsc --noEmit',
      '- Lint: pnpm run lint',
      '',
      '## Never',
      '- Never read .env or .env.* files — why: prevent credential leaks — enforced: .claude/settings.json permissions.deny + .cursorignore',
      '- Never expose SUPABASE_SERVICE_ROLE_KEY in client code — why: bypasses Row Level Security (RLS)',
      '- Never ship a table without Row Level Security (RLS) and zod input validation on mutations',
      '- Never run rm -rf or git push --force — why: prevent destructive data loss',
      '',
      '## Done means',
      '- pnpm test, pnpm run lint, and tsc --noEmit exit 0 before finishing.',
      '- For multi-session work, update HANDOFF.md with open items and verified commands.',
    ].join('\n'),
  },
  {
    id: 'python-data',
    label: { en: 'Python Data / ML', es: 'Python Datos / ML' },
    summary: { en: 'uv, pytest, ruff, mypy, read-only data/raw, pydantic boundaries', es: 'uv, pytest, ruff, mypy, data/raw solo lectura y pydantic' },
    freeKitSlug: 'claude-md-python-data',
    primaryOffer: 'agent-skills-pack',
    globs: ['src/**/*.py', 'tests/**/*.py', 'pyproject.toml'],
    body: [
      '# Python 3.12 Data / ML rules',
      '<!-- Base assembled from Vektor Agent Kits (MIT) · checked: 2026-12 -->',
      '',
      '## Stack facts',
      '- Python 3.12 + uv (or pip install -e ".[dev]" if uv is unavailable).',
      '- Code lives in src/, notebooks in notebooks/ (exploration only), tests in tests/.',
      '- Raw datasets in data/raw/ are strictly read-only; write derived outputs to data/processed/.',
      '',
      '## Commands',
      '- Install: uv sync',
      '- Test: uv run pytest -q',
      '- Lint & format: uv run ruff check . --fix && uv run ruff format .',
      '- Typecheck: uv run mypy src',
      '',
      '## Never',
      '- Never read .env or .env.* files — why: prevent secret leaks — enforced: .claude/settings.json permissions.deny + .cursorignore',
      '- Never overwrite files under data/raw/ — why: breaks reproducibility',
      '- Never run rm -rf or git push --force — why: prevent data loss',
      '- Never skip pydantic input validation on external API or CSV ingestion boundaries',
      '',
      '## Done means',
      '- uv run pytest -q, uv run ruff check ., and uv run mypy src exit 0 before finishing.',
      '- Document unfinished experiments and seeds in HANDOFF.md.',
    ].join('\n'),
  },
  {
    id: 'ts-monorepo',
    label: { en: 'TypeScript Monorepo', es: 'Monorepo TypeScript' },
    summary: { en: 'pnpm workspaces, Turborepo, apps/* vs packages/* boundaries', es: 'pnpm workspaces, Turborepo, límites entre apps/* y packages/*' },
    freeKitSlug: 'agents-md-typescript-monorepo',
    primaryOffer: 'fullstack-pro-bundle',
    globs: ['apps/**/*.{ts,tsx}', 'packages/**/*.{ts,tsx}', 'turbo.json'],
    body: [
      '# TypeScript 5 Monorepo rules',
      '<!-- Base assembled from Vektor Agent Kits (MIT) · checked: 2026-12 -->',
      '',
      '## Stack & Layout',
      '- TypeScript 5 + Node 22 + pnpm workspaces + Turborepo.',
      '- apps/* — deployable apps (apps/web, apps/api).',
      '- packages/* — shared libraries (packages/ui, packages/db). Apps may import from packages; packages must never import from apps.',
      '- Keep package-specific overrides in nested AGENTS.md files (stays under Codex 32 KiB cap).',
      '',
      '## Commands',
      '- Install: pnpm install',
      '- Test: pnpm test',
      '- Build & typecheck: pnpm run build && tsc --noEmit',
      '- Lint: pnpm run lint',
      '',
      '## Never',
      '- Never read .env or .env.* files — why: prevent secret leaks — enforced: .claude/settings.json permissions.deny + .cursorignore',
      '- Never introduce another lockfile (no npm or yarn)',
      '- Never run rm -rf or git push --force — why: prevent destructive repo changes',
      '- Never accept unvalidated external input in apps/api/ — validate with zod at route boundaries',
      '',
      '## Done means',
      '- pnpm test, pnpm run lint, and tsc --noEmit exit 0 before finishing.',
      '- Record cross-package follow-ups in HANDOFF.md.',
    ].join('\n'),
  },
  {
    id: 'godot',
    label: { en: 'Godot 4 (GDScript)', es: 'Godot 4 (GDScript)' },
    summary: { en: 'Godot 4.x APIs only, static typing, CharacterBody2D, signal hygiene', es: 'Solo APIs Godot 4.x, tipado estático, CharacterBody2D y señales' },
    freeKitSlug: 'godot-4-gdscript-rules',
    primaryOffer: 'agent-skills-pack',
    globs: ['**/*.gd', '**/*.tscn', 'project.godot'],
    body: [
      '# Godot 4 + GDScript rules',
      '<!-- Base assembled from Vektor Agent Kits (MIT) · checked: 2026-12 -->',
      '',
      '## Stack & Version',
      '- Godot 4.x only (never Godot 3 APIs: use CharacterBody2D, move_and_slide() with no args, @export, @onready, signal.emit()).',
      '- Scope: gameplay scripts in src/scripts/, scenes in src/scenes/, tests in tests/.',
      '- Static typing required on function signatures and exported vars.',
      '',
      '## Commands',
      '- Test (GUT/headless): godot --headless --script res://addons/gut/gut_cmdln.gd (or npm test wrapper)',
      '- Lint/check: gdlint src/ && tsc --noEmit (if using TS tooling) or gdformat --check src/',
      '',
      '## Never',
      '- Never read .env or secret keystores — why: prevent signing key leaks — enforced: .claude/settings.json permissions.deny + .cursorignore',
      '- Never use Godot 3 syntax (KinematicBody2D, yield, connect("sig", self, "_fn"))',
      '- Never run rm -rf or git push --force — why: protect binary scene assets',
      '- Never trust client save-file payloads without schema input validation on load',
      '',
      '## Done means',
      '- Headless test suite and gdlint pass with exit 0 before finishing.',
      '- Log scene/node changes and remaining playtest steps in HANDOFF.md.',
    ].join('\n'),
  },
  {
    id: 'n8n',
    label: { en: 'n8n Automation', es: 'Automatización n8n' },
    summary: { en: 'Webhook validation, credential hygiene, idempotency, error workflows', es: 'Validación de webhooks, credenciales, idempotencia y flujos de error' },
    freeKitSlug: 'agent-secrets-safety-pack',
    primaryOffer: 'n8n-automation-pack',
    globs: ['workflows/**/*.json', 'scripts/**/*.{ts,js}'],
    body: [
      '# n8n Workflow & Automation rules',
      '<!-- Base assembled from Vektor Agent Kits (MIT) · checked: 2026-12 -->',
      '',
      '## Stack & Layout',
      '- n8n self-hosted or Cloud + Node 22 + pnpm for helper scripts.',
      '- Exported workflow JSON files live in workflows/, helper scripts in scripts/, validation tests in tests/.',
      '- Store all API keys inside n8n Credentials — never hardcode tokens inside HTTP Request or Code nodes.',
      '',
      '## Commands',
      '- Validate workflow JSON: pnpm test (schema + secret grep check)',
      '- Lint helper scripts: pnpm run lint',
      '',
      '## Never',
      '- Never read .env or commit n8n encryption keys — why: exposes every stored credential — enforced: .claude/settings.json permissions.deny + .cursorignore',
      '- Never activate a webhook workflow without input validation (zod / Set+IF node) and auth header verification',
      '- Never run rm -rf or git push --force — why: protect production workflow backups',
      '- Never ship a production workflow without an Error Trigger notification branch and idempotency key',
      '',
      '## Done means',
      '- Workflow JSON validates cleanly (pnpm test exits 0) with zero hardcoded secrets and an active error handler.',
      '- Record webhook URLs and credential names (never values) in HANDOFF.md.',
    ].join('\n'),
  },
];

export const AGENTS: AgentDef[] = [
  {
    id: 'cursor',
    label: 'Cursor (.mdc)',
    fileHint: { en: 'Path-scoped .cursor/rules/*.mdc with YAML frontmatter', es: 'Regla por ruta en .cursor/rules/*.mdc con frontmatter YAML' },
    installPath: (stack) => '.cursor/rules/vektor-' + stack + '.mdc',
    filename: (stack) => 'vektor-' + stack + '.mdc',
  },
  {
    id: 'claude-code',
    label: 'Claude Code (CLAUDE.md)',
    fileHint: { en: 'CLAUDE.md with @AGENTS.md single-source convention', es: 'CLAUDE.md con convención @AGENTS.md de fuente única' },
    installPath: () => 'CLAUDE.md',
    filename: () => 'CLAUDE.md',
  },
  {
    id: 'codex',
    label: 'Codex (AGENTS.md)',
    fileHint: { en: 'AGENTS.md readable by Codex, Cursor & Claude Code', es: 'AGENTS.md compatible con Codex, Cursor y Claude Code' },
    installPath: () => 'AGENTS.md',
    filename: () => 'AGENTS.md',
  },
  {
    id: 'windsurf',
    label: 'Windsurf (.windsurf/rules)',
    fileHint: { en: 'Scoped markdown rule in .windsurf/rules/', es: 'Regla markdown en .windsurf/rules/' },
    installPath: (stack) => '.windsurf/rules/vektor-' + stack + '.md',
    filename: (stack) => 'vektor-' + stack + '.md',
  },
];

export const PAID_MODULES: PaidModuleDef[] = [
  {
    id: 'destructive-hooks',
    offerId: 'agent-config-hygiene-kit',
    stacks: 'all',
    title: { en: 'Destructive-command & .env hooks', es: 'Hooks contra comandos destructivos y .env' },
    desc: { en: '3 executable Claude Code hooks (PreToolUse Bash exit 2, Stop test gate, SessionStart compact) + settings.json deny rules + 60-case test suite.', es: '3 hooks ejecutables para Claude Code (PreToolUse Bash exit 2, Stop con tests, SessionStart compact) + settings.json deny + 60 tests.' },
    badge: { en: 'Enforced · $12', es: 'Cumplimiento real · $12' },
  },
  {
    id: 'multi-tenant-rls',
    offerId: 'fullstack-pro-bundle',
    stacks: ['nextjs-supabase', 'ts-monorepo'],
    title: { en: 'Multi-tenant Supabase RLS + pgTAP tests', es: 'RLS multi-tenant de Supabase + tests pgTAP' },
    desc: { en: 'Full Row Level Security rulebook, helper SQL patterns, and real pgTAP policy tests verifying cross-tenant isolation.', es: 'Reglas completas de Row Level Security, patrones SQL y tests pgTAP reales verificando aislamiento multi-tenant.' },
    badge: { en: 'Full-stack Pro · $19', es: 'Full-stack Pro · $19' },
  },
  {
    id: 'code-review-skills',
    offerId: 'agent-skills-pack',
    stacks: 'all',
    title: { en: '6 reusable Agent Skills (review, test, PR, triage)', es: '6 Agent Skills reutilizables (review, tests, PR, triage)' },
    desc: { en: 'Drop-in SKILL.md workflows for security-aware code review, test writing, bug triage, safe refactors, PR descriptions and docs.', es: 'Flujos SKILL.md listos para revisión de seguridad, escritura de tests, triage de bugs, refactors seguros, PRs y documentación.' },
    badge: { en: 'Agent Skills Pack · $12', es: 'Agent Skills Pack · $12' },
  },
  {
    id: 'handoff-kit',
    offerId: 'fullstack-pro-bundle',
    stacks: 'all',
    title: { en: 'Cross-agent HANDOFF.md protocol', es: 'Protocolo HANDOFF.md entre agentes' },
    desc: { en: 'Structured template and prompts to hand off tasks cleanly between Claude Code, Cursor and Codex without losing state.', es: 'Plantilla estructurada y prompts para pasar tareas entre Claude Code, Cursor y Codex sin perder contexto.' },
    badge: { en: 'Included in Full-stack Pro · $19', es: 'En Full-stack Pro · $19' },
  },
  {
    id: 'n8n-workflows',
    offerId: 'n8n-automation-pack',
    stacks: ['n8n'],
    title: { en: '5 importable n8n lead & ops workflows', es: '5 flujos importables de leads y ops para n8n' },
    desc: { en: 'Tested n8n JSON workflows with webhook validation, deduplication, CRM routing and Error Trigger alerts.', es: 'Flujos JSON probados para n8n con validación de webhooks, deduplicación, ruteo a CRM y alertas Error Trigger.' },
    badge: { en: 'n8n Pack · $15', es: 'n8n Pack · $15' },
  },
  {
    id: 'all-access',
    offerId: 'all-access',
    stacks: 'all',
    title: { en: 'All-Access Bundle — every paid module ($29 vs $58)', es: 'All-Access Bundle — todos los módulos pagos ($29 vs $58)' },
    desc: { en: 'All 4 paid bundles in one one-time purchase: Hygiene hooks + Full-stack Pro RLS + 6 Agent Skills + 5 n8n workflows. Save $29.', es: 'Los 4 bundles pagos en un solo pago único: hooks de Higiene + Full-stack Pro RLS + 6 Agent Skills + 5 flujos n8n. Ahorras $29.' },
    badge: { en: 'Best value · $29 once', es: 'Mejor valor · $29 único' },
  },
];

export function generateStackConfig(stackId: StackId, agentId: AgentId): GeneratedOutput {
  const stack = STACKS.find((s) => s.id === stackId) ?? STACKS[0];
  const agent = AGENTS.find((a) => a.id === agentId) ?? AGENTS[0];

  let content = '';
  if (agent.id === 'cursor') {
    const frontmatter = [
      '---',
      'description: ' + stack.label.en + ' conventions and guardrails',
      'globs: ' + JSON.stringify(stack.globs),
      'alwaysApply: false',
      '---',
      '',
    ].join('\n');
    content = frontmatter + stack.body + '\n';
  } else if (agent.id === 'claude-code') {
    const header = [
      '# CLAUDE.md',
      '<!-- Single source of truth: if you also use Codex/Cursor, move shared rules to AGENTS.md and import with @AGENTS.md -->',
      '',
    ].join('\n');
    content = header + stack.body + '\n';
  } else if (agent.id === 'codex') {
    const header = [
      '# AGENTS.md — single source of truth',
      '<!-- Read by Codex, Cursor, and Claude Code (via @AGENTS.md). Stay under 32 KiB combined. -->',
      '',
    ].join('\n');
    content = header + stack.body + '\n';
  } else {
    const frontmatter = [
      '---',
      'trigger: glob',
      'globs: ' + stack.globs.join(', '),
      'description: ' + stack.label.en + ' rules for Windsurf',
      '---',
      '',
    ].join('\n');
    content = frontmatter + stack.body + '\n';
  }

  return {
    stack: stack.id,
    agent: agent.id,
    filename: agent.filename(stack.id),
    installPath: agent.installPath(stack.id),
    content,
    freeKitSlug: stack.freeKitSlug,
    primaryOffer: stack.primaryOffer,
  };
}
