<!-- Vektor Agent Kits (vektor/kits) — tested configuration template -->
# AGENTS.md — single source of truth for every coding agent

<!--
This file is the MASTER. Claude Code reads it through CLAUDE.md (`@AGENTS.md`),
Cursor reads it natively and through .cursor/rules/agents.mdc, Codex and most
other agents read AGENTS.md directly. Edit rules HERE only.
The drift-check workflow (.github/workflows/agents-drift.yml) fails CI if a
tool-specific file starts duplicating rules instead of pointing here.
-->

## Project
- One-line description: <what this repo does>
- Stack: <language / framework / package manager>

## Commands (run these, do not guess)
- Install: `<install command>`
- Dev: `<dev command>`
- Test: `<test command>`
- Lint / format: `<lint command>`

## Conventions
- Follow existing patterns in the file you edit before introducing new ones.
- Keep changes small and focused; one concern per commit/PR.
- Add or update tests for every behavior change.

## Boundaries
- Never commit secrets, `.env*` files or credentials.
- Never run destructive DB commands or deploys without explicit human approval.
- Ask before adding a new dependency.

## Definition of done
- [ ] Tests pass locally with the test command above
- [ ] Lint passes
- [ ] No unrelated files changed
- [ ] Docs/README updated if behavior changed

## Tool-specific files (do not put rules there)
- `CLAUDE.md` → contains only `@AGENTS.md` (+ optional Claude-only notes)
- `.cursor/rules/agents.mdc` → stub with `alwaysApply: true` that references `@AGENTS.md`

<!-- Vektor Agent Kits · Paid upgrades (EN / ES)
EN: Next step -> Agent config hygiene kit ($12, Whop — turns AGENTS.md/CLAUDE.md rules into enforced hooks, EN + ES): https://whop.com/checkout/ch_Mctcnvq9w99aVix/
    All-Access Bundle ($29 one-time vs $58 separately, save $29): https://whop.com/checkout/ch_Br2QnQHWX7WLNkq/
    Kit Club ($7/mo, all bundles + updates): https://rodrix91.gumroad.com/l/kit-club | https://whop.com/checkout/ch_0clnYxT9fWpgEeV/
ES: Siguiente paso -> Kit de higiene de configuración ($12, Whop — convierte reglas de AGENTS.md/CLAUDE.md en hooks que se cumplen, EN + ES): https://whop.com/checkout/ch_Mctcnvq9w99aVix/
    All-Access Bundle ($29 pago único vs $58 por separado, ahorras $29): https://whop.com/checkout/ch_Br2QnQHWX7WLNkq/
    Kit Club ($7/mes, todos los bundles + updates): https://rodrix91.gumroad.com/l/kit-club | https://whop.com/checkout/ch_0clnYxT9fWpgEeV/
-->
