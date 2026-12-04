---
en:
  title: "Agent setup audit: 20-check scorecard for CLAUDE.md, AGENTS.md, rules and hooks"
  summary: "Score your Claude Code, Cursor and Codex setup in 30 minutes: 20 pass/fail checks with a one-line test for each, and what to fix first."
  inside:
    - "20 pass/fail checks in 5 groups: instructions, enforcement, scope, verification, hygiene"
    - "A one-line test for every check"
    - "A scoring guide that tells you what to fix first"
    - "Bilingual file: English and Spanish side by side"
es:
  title: "Auditoría de configuración de agentes: 20 chequeos para CLAUDE.md, AGENTS.md, reglas y hooks"
  summary: "Puntúa tu configuración de Claude Code, Cursor y Codex en 30 minutos: 20 chequeos de sí o no con una prueba de una línea cada uno, y qué arreglar primero."
  inside:
    - "20 chequeos de sí o no en 5 grupos: instrucciones, cumplimiento, alcance, verificación e higiene"
    - "Una prueba de una línea para cada chequeo"
    - "Una guía de puntuación que dice qué arreglar primero"
    - "Archivo bilingüe: inglés y español lado a lado"
tool: "Codex / any agent"
category: "General"
languages: ["en", "es"]
file: "agent-setup-audit.md"
installPath: "docs/agent-setup-audit.md"
tier: "free"
featured: false
added: "2026-12-04"
tested: "Every mechanism named in the checklist (file locations, the ~200-line guidance, permissions.deny, PreToolUse exit code 2, Stop decision block and stop_hook_active, SessionStart compact, rules paths frontmatter, Codex per-directory AGENTS.md and 32 KiB cap) checked against the Claude Code, Cursor and Codex docs on 2026-12-04. The sample hook scripts are the ones in the hooks guide."
compat: "Yes. It audits Claude Code, Cursor and Codex setups; each check says which tool it applies to."
keywords: ["audit", "checklist", "claude.md", "agents.md", "cursor rules", "hooks", "claude code", "codex", "setup", "scorecard", "lint"]
---
Most agent setups fail in the same places: instructions that are too long or vague, rules that are only advice, and nothing that checks "done". This scorecard gives you 20 pass/fail checks, each with a one-line test, so you can find the three that matter in about 30 minutes.

**How to use it:** open the file next to your repo, score each check 1 or 0, add them up, then follow the scoring guide at the bottom. Section B (enforcement) is the one most people skip and the one that prevents the expensive mistakes.

Related free guides: [CLAUDE.md template](../../guides/claude-md-template/) and [Claude Code hooks examples](../../guides/claude-code-hooks-examples/).
