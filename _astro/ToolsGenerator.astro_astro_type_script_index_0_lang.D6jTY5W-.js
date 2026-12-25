var e=[{id:`nextjs-supabase`,label:{en:`Next.js 15 + Supabase`,es:`Next.js 15 + Supabase`},summary:{en:`App Router, @supabase/ssr, RLS guardrails, pnpm commands`,es:`App Router, @supabase/ssr, guardrails RLS y comandos pnpm`},freeKitSlug:`nextjs-supabase-cursor-rules`,primaryOffer:`fullstack-pro-bundle`,globs:[`app/**/*.{ts,tsx}`,`lib/**/*.ts`,`middleware.ts`,`supabase/**/*.sql`],body:`# Next.js 15 + Supabase rules
<!-- Base assembled from Vektor Agent Kits (MIT) · checked: 2026-12 -->

## Stack facts
- Next.js 15 App Router + React 19 + TypeScript 5 + Supabase (@supabase/ssr, never deprecated auth-helpers).
- Server Components by default; add "use client" only for state, effects, or browser APIs.
- Package manager: pnpm (never mix lockfiles).

## Scope
- UI & routes: app/
- Shared server/client helpers: lib/
- Database & RLS migrations: supabase/migrations/

## Commands
- Install: pnpm install
- Test: pnpm test
- Build & typecheck: pnpm run build && tsc --noEmit
- Lint: pnpm run lint

## Never
- Never read .env or .env.* files — why: prevent credential leaks — enforced: .claude/settings.json permissions.deny + .cursorignore
- Never expose SUPABASE_SERVICE_ROLE_KEY in client code — why: bypasses Row Level Security (RLS)
- Never ship a table without Row Level Security (RLS) and zod input validation on mutations
- Never run rm -rf or git push --force — why: prevent destructive data loss

## Done means
- pnpm test, pnpm run lint, and tsc --noEmit exit 0 before finishing.
- For multi-session work, update HANDOFF.md with open items and verified commands.`},{id:`python-data`,label:{en:`Python Data / ML`,es:`Python Datos / ML`},summary:{en:`uv, pytest, ruff, mypy, read-only data/raw, pydantic boundaries`,es:`uv, pytest, ruff, mypy, data/raw solo lectura y pydantic`},freeKitSlug:`claude-md-python-data`,primaryOffer:`agent-skills-pack`,globs:[`src/**/*.py`,`tests/**/*.py`,`pyproject.toml`],body:`# Python 3.12 Data / ML rules
<!-- Base assembled from Vektor Agent Kits (MIT) · checked: 2026-12 -->

## Stack facts
- Python 3.12 + uv (or pip install -e ".[dev]" if uv is unavailable).
- Code lives in src/, notebooks in notebooks/ (exploration only), tests in tests/.
- Raw datasets in data/raw/ are strictly read-only; write derived outputs to data/processed/.

## Commands
- Install: uv sync
- Test: uv run pytest -q
- Lint & format: uv run ruff check . --fix && uv run ruff format .
- Typecheck: uv run mypy src

## Never
- Never read .env or .env.* files — why: prevent secret leaks — enforced: .claude/settings.json permissions.deny + .cursorignore
- Never overwrite files under data/raw/ — why: breaks reproducibility
- Never run rm -rf or git push --force — why: prevent data loss
- Never skip pydantic input validation on external API or CSV ingestion boundaries

## Done means
- uv run pytest -q, uv run ruff check ., and uv run mypy src exit 0 before finishing.
- Document unfinished experiments and seeds in HANDOFF.md.`},{id:`ts-monorepo`,label:{en:`TypeScript Monorepo`,es:`Monorepo TypeScript`},summary:{en:`pnpm workspaces, Turborepo, apps/* vs packages/* boundaries`,es:`pnpm workspaces, Turborepo, límites entre apps/* y packages/*`},freeKitSlug:`agents-md-typescript-monorepo`,primaryOffer:`fullstack-pro-bundle`,globs:[`apps/**/*.{ts,tsx}`,`packages/**/*.{ts,tsx}`,`turbo.json`],body:`# TypeScript 5 Monorepo rules
<!-- Base assembled from Vektor Agent Kits (MIT) · checked: 2026-12 -->

## Stack & Layout
- TypeScript 5 + Node 22 + pnpm workspaces + Turborepo.
- apps/* — deployable apps (apps/web, apps/api).
- packages/* — shared libraries (packages/ui, packages/db). Apps may import from packages; packages must never import from apps.
- Keep package-specific overrides in nested AGENTS.md files (stays under Codex 32 KiB cap).

## Commands
- Install: pnpm install
- Test: pnpm test
- Build & typecheck: pnpm run build && tsc --noEmit
- Lint: pnpm run lint

## Never
- Never read .env or .env.* files — why: prevent secret leaks — enforced: .claude/settings.json permissions.deny + .cursorignore
- Never introduce another lockfile (no npm or yarn)
- Never run rm -rf or git push --force — why: prevent destructive repo changes
- Never accept unvalidated external input in apps/api/ — validate with zod at route boundaries

## Done means
- pnpm test, pnpm run lint, and tsc --noEmit exit 0 before finishing.
- Record cross-package follow-ups in HANDOFF.md.`},{id:`godot`,label:{en:`Godot 4 (GDScript)`,es:`Godot 4 (GDScript)`},summary:{en:`Godot 4.x APIs only, static typing, CharacterBody2D, signal hygiene`,es:`Solo APIs Godot 4.x, tipado estático, CharacterBody2D y señales`},freeKitSlug:`godot-4-gdscript-rules`,primaryOffer:`agent-skills-pack`,globs:[`**/*.gd`,`**/*.tscn`,`project.godot`],body:`# Godot 4 + GDScript rules
<!-- Base assembled from Vektor Agent Kits (MIT) · checked: 2026-12 -->

## Stack & Version
- Godot 4.x only (never Godot 3 APIs: use CharacterBody2D, move_and_slide() with no args, @export, @onready, signal.emit()).
- Scope: gameplay scripts in src/scripts/, scenes in src/scenes/, tests in tests/.
- Static typing required on function signatures and exported vars.

## Commands
- Test (GUT/headless): godot --headless --script res://addons/gut/gut_cmdln.gd (or npm test wrapper)
- Lint/check: gdlint src/ && tsc --noEmit (if using TS tooling) or gdformat --check src/

## Never
- Never read .env or secret keystores — why: prevent signing key leaks — enforced: .claude/settings.json permissions.deny + .cursorignore
- Never use Godot 3 syntax (KinematicBody2D, yield, connect("sig", self, "_fn"))
- Never run rm -rf or git push --force — why: protect binary scene assets
- Never trust client save-file payloads without schema input validation on load

## Done means
- Headless test suite and gdlint pass with exit 0 before finishing.
- Log scene/node changes and remaining playtest steps in HANDOFF.md.`},{id:`n8n`,label:{en:`n8n Automation`,es:`Automatización n8n`},summary:{en:`Webhook validation, credential hygiene, idempotency, error workflows`,es:`Validación de webhooks, credenciales, idempotencia y flujos de error`},freeKitSlug:`agent-secrets-safety-pack`,primaryOffer:`n8n-automation-pack`,globs:[`workflows/**/*.json`,`scripts/**/*.{ts,js}`],body:`# n8n Workflow & Automation rules
<!-- Base assembled from Vektor Agent Kits (MIT) · checked: 2026-12 -->

## Stack & Layout
- n8n self-hosted or Cloud + Node 22 + pnpm for helper scripts.
- Exported workflow JSON files live in workflows/, helper scripts in scripts/, validation tests in tests/.
- Store all API keys inside n8n Credentials — never hardcode tokens inside HTTP Request or Code nodes.

## Commands
- Validate workflow JSON: pnpm test (schema + secret grep check)
- Lint helper scripts: pnpm run lint

## Never
- Never read .env or commit n8n encryption keys — why: exposes every stored credential — enforced: .claude/settings.json permissions.deny + .cursorignore
- Never activate a webhook workflow without input validation (zod / Set+IF node) and auth header verification
- Never run rm -rf or git push --force — why: protect production workflow backups
- Never ship a production workflow without an Error Trigger notification branch and idempotency key

## Done means
- Workflow JSON validates cleanly (pnpm test exits 0) with zero hardcoded secrets and an active error handler.
- Record webhook URLs and credential names (never values) in HANDOFF.md.`}],t=[{id:`cursor`,label:`Cursor (.mdc)`,fileHint:{en:`Path-scoped .cursor/rules/*.mdc with YAML frontmatter`,es:`Regla por ruta en .cursor/rules/*.mdc con frontmatter YAML`},installPath:e=>`.cursor/rules/vektor-`+e+`.mdc`,filename:e=>`vektor-`+e+`.mdc`},{id:`claude-code`,label:`Claude Code (CLAUDE.md)`,fileHint:{en:`CLAUDE.md with @AGENTS.md single-source convention`,es:`CLAUDE.md con convención @AGENTS.md de fuente única`},installPath:()=>`CLAUDE.md`,filename:()=>`CLAUDE.md`},{id:`codex`,label:`Codex (AGENTS.md)`,fileHint:{en:`AGENTS.md readable by Codex, Cursor & Claude Code`,es:`AGENTS.md compatible con Codex, Cursor y Claude Code`},installPath:()=>`AGENTS.md`,filename:()=>`AGENTS.md`},{id:`windsurf`,label:`Windsurf (.windsurf/rules)`,fileHint:{en:`Scoped markdown rule in .windsurf/rules/`,es:`Regla markdown en .windsurf/rules/`},installPath:e=>`.windsurf/rules/vektor-`+e+`.md`,filename:e=>`vektor-`+e+`.md`}];function n(n,r){let i=e.find(e=>e.id===n)??e[0],a=t.find(e=>e.id===r)??t[0],o=``;return o=a.id===`cursor`?[`---`,`description: `+i.label.en+` conventions and guardrails`,`globs: `+JSON.stringify(i.globs),`alwaysApply: false`,`---`,``].join(`
`)+i.body+`
`:a.id===`claude-code`?`# CLAUDE.md
<!-- Single source of truth: if you also use Codex/Cursor, move shared rules to AGENTS.md and import with @AGENTS.md -->
`+i.body+`
`:a.id===`codex`?`# AGENTS.md — single source of truth
<!-- Read by Codex, Cursor, and Claude Code (via @AGENTS.md). Stay under 32 KiB combined. -->
`+i.body+`
`:[`---`,`trigger: glob`,`globs: `+i.globs.join(`, `),`description: `+i.label.en+` rules for Windsurf`,`---`,``].join(`
`)+i.body+`
`,{stack:i.id,agent:a.id,filename:a.filename(i.id),installPath:a.installPath(i.id),content:o,freeKitSlug:i.freeKitSlug,primaryOffer:i.primaryOffer}}var r=document.getElementById(`gen-app`);if(r){let e=JSON.parse(r.dataset.config||`{}`),t=Array.from(r.querySelectorAll(`[data-stack]`)),i=Array.from(r.querySelectorAll(`[data-agent]`)),a=document.getElementById(`gen-install-path`),o=document.getElementById(`gen-code`),s=document.getElementById(`gen-free-kit-link`),c=document.getElementById(`btn-gen-copy`),l=document.getElementById(`btn-gen-download`),u=Array.from(r.querySelectorAll(`[data-mod-id]`)),d=`nextjs-supabase`,f=`cursor`,p=n(d,f);function m(e,t){let n=window.__vektorBeacon;typeof n==`function`&&n(e,t)}function h(t){p=n(d,f),a.textContent=p.installPath,o.textContent=p.content,e.freeKitUrls&&e.freeKitUrls[d]&&(s.href=e.freeKitUrls[d]),u.forEach(e=>{let t=e.dataset.modStacks||`all`,n=t===`all`||t.split(`,`).includes(d);e.style.display=n?``:`none`}),t&&m(`tool`,`gen-${d}-${f}`)}t.forEach(e=>e.addEventListener(`click`,()=>{d=e.dataset.stack||`nextjs-supabase`,t.forEach(t=>{let n=t===e;t.classList.toggle(`is-active`,n),t.setAttribute(`aria-checked`,String(n))}),h(!0)})),i.forEach(e=>e.addEventListener(`click`,()=>{f=e.dataset.agent||`cursor`,i.forEach(t=>{let n=t===e;t.classList.toggle(`is-active`,n),t.setAttribute(`aria-checked`,String(n))}),h(!0)})),c.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(p.content),c.textContent=e.copiedLabel||`Copied`}catch{c.textContent=`Ctrl+C`}m(`tool`,`gen-copy-${d}`),setTimeout(()=>c.textContent=e.copyLabel||`Copy file`,1800)}),l.addEventListener(`click`,()=>{let e=new Blob([p.content],{type:`text/plain;charset=utf-8`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=p.filename,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e3),m(`tool`,`gen-dl-${d}`)}),h(!1)}