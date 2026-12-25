<!-- Vektor Agent Kits (vektor/kits) — tested configuration template -->
# Agent setup audit: 20 checks in 30 minutes / Auditoría de configuración de agentes: 20 chequeos en 30 minutos

Works for Claude Code, Cursor and Codex. Score each check 1 (yes) or 0 (no). Facts checked against the official docs on 2026-12-04.
Sirve para Claude Code, Cursor y Codex. Puntúa cada chequeo con 1 (sí) o 0 (no). Datos revisados contra la documentación oficial el 2026-12-04.

## A. Instructions / Instrucciones (7)
1. **File in the right place / Archivo en su lugar.** `CLAUDE.md` or `.claude/CLAUDE.md` (Claude Code), `AGENTS.md` (Codex; Claude Code reads it only when no CLAUDE.md exists), `.cursor/rules/*.mdc` (Cursor).
   *Test:* run `ls CLAUDE.md AGENTS.md .cursor/rules`.
2. **Short / Corto.** Claude Code recommends staying under about 200 lines per CLAUDE.md.
   *Test:* `wc -l CLAUDE.md AGENTS.md`.
3. **Exact commands / Comandos exactos.** Build, test, lint and type-check are written as copy-paste commands, not prose.
   *Test:* copy each command from the file into a terminal; every one must run.
4. **Never list is short / Lista de "nunca" corta.** At most 10 "never" rules, each with the reason.
5. **No secrets or personal paths / Sin secretos ni rutas personales.**
   *Test:* `git grep -nEi "api[_-]?key|secret|token|/home/|C:\\\\Users"` on instruction files.
6. **One source of truth / Una sola fuente.** Shared rules live in one file; the others import it (`@AGENTS.md` inside CLAUDE.md) instead of copying.
7. **No vague words / Sin palabras vagas.** Replace "clean", "robust", "best practices" with a checkable rule.
   *Test:* search for those words and rewrite each hit as something a command can verify.

## B. Enforcement / Cumplimiento real (5)
8. **`.env` is denied / `.env` bloqueado.** `.claude/settings.json` has `permissions.deny` for `Read(./.env)` and `Read(./.env.*)`; Cursor has `.cursorignore`. (Instruction files are context, not enforcement.)
9. **Destructive commands are blocked / Comandos destructivos bloqueados.** A `PreToolUse` hook on `Bash` exits with code 2 for `rm -rf` and force-push.
   *Test:* pipe a sample event into the script and check `echo $?` is 2.
10. **"Done" requires green tests / "Listo" exige tests en verde.** A `Stop` hook returns `{"decision":"block","reason":...}` while tests fail, and exits 0 when `stop_hook_active` is true (no infinite loop).
11. **Rules survive compaction / Las reglas sobreviven a la compactación.** A `SessionStart` hook with matcher `compact` re-injects the few must-keep rules.
12. **Hooks are executable and tested / Hooks ejecutables y probados.** `chmod +x`, `jq` installed, each script run once by hand.

## C. Scope / Alcance (3)
13. **Path-scoped rules / Reglas por ruta.** Claude Code: `.claude/rules/*.md` with `paths:` frontmatter. Cursor: `globs` on each `.mdc`.
14. **Few always-on rules / Pocas reglas siempre activas.** At most 1–2 `alwaysApply: true` rules; everything else is scoped by glob or description.
15. **Monorepo layering / Capas en monorepo.** Codex reads one AGENTS.md per directory from the root down (32 KiB default cap); package-specific rules sit in the package folder.

## D. Verification / Verificación (3)
16. **"Done means" is defined / "Listo significa" está definido.** The file says which commands must pass and asks for the last output lines.
17. **Failures fail loudly / Los fallos se notan.** Your test command exits non-zero on failure (check `echo $?` after a deliberately broken test).
18. **CI runs the same commands / CI corre los mismos comandos.** The commands in the instruction file match CI, so the agent and CI agree.

## E. Hygiene / Higiene (2)
19. **Personal preferences stay personal / Preferencias personales aparte.** Put them in `~/.claude/CLAUDE.md` or `CLAUDE.local.md` (not committed).
20. **Review cadence / Revisión periódica.** A calendar reminder to re-read the files after a tool update and once a month; delete rules that no longer fire.

## Score / Resultado
- **17–20:** solid. Re-check after the next tool update. / Sólido.
- **11–16:** fix the failing items in section B first (enforcement beats advice). / Arregla primero la sección B.
- **0–10:** start with checks 1, 3, 8 and 9; they remove the most risk in about an hour. / Empieza por 1, 3, 8 y 9.

## Fix it faster / Arréglalo más rápido
Section B (checks 8–12) is the part people skip. Free walkthrough with copy-paste scripts: https://rodrix91.github.io/rodrix-agent-kits/guides/claude-code-hooks-examples/
All three hook scripts, the settings.json wiring, the AGENTS.md/CLAUDE.md templates and the checklists, tested and in EN + ES: https://rodrix91.github.io/rodrix-agent-kits/kits/agent-config-hygiene-kit/ ($12 once).

<!-- Vektor Agent Kits · Paid upgrades (EN / ES)
EN: Next step -> Agent config hygiene kit ($12, Whop — 3 hook scripts + settings.json + EN/ES templates): https://whop.com/checkout/ch_Mctcnvq9w99aVix/
    All-Access Bundle ($29 one-time vs $58 separately, save $29): https://whop.com/checkout/ch_Br2QnQHWX7WLNkq/
    Kit Club ($7/mo, all bundles + updates): https://rodrix91.gumroad.com/l/kit-club | https://whop.com/checkout/ch_0clnYxT9fWpgEeV/
ES: Siguiente paso -> Kit de higiene de configuración ($12, Whop — 3 scripts de hooks + settings.json + plantillas EN/ES): https://whop.com/checkout/ch_Mctcnvq9w99aVix/
    All-Access Bundle ($29 pago único vs $58 por separado, ahorras $29): https://whop.com/checkout/ch_Br2QnQHWX7WLNkq/
    Kit Club ($7/mes, todos los bundles + updates): https://rodrix91.gumroad.com/l/kit-club | https://whop.com/checkout/ch_0clnYxT9fWpgEeV/
-->
