---
en:
  title: "Code review agent skill (Agent Skills Pack)"
  summary: "A reusable SKILL.md that makes any agent review diffs like a senior engineer: prioritized, cited, no rewrites."
  inside:
    - "Review order: correctness → security → data → tests"
    - "\"Verify before claiming\" rule"
    - "Strict output format with file:line findings"
    - "Pack: test-writer, refactor-planner, docs-writer, pr-description, bug-triage"
es:
  title: "Skill de code review (Agent Skills Pack)"
  summary: "Un SKILL.md reutilizable para que cualquier agente revise diffs como un senior: priorizado, citado, sin reescribir."
  inside:
    - "Orden de revisión: corrección → seguridad → datos → tests"
    - "Regla de \"verificar antes de afirmar\""
    - "Formato de salida estricto con hallazgos archivo:línea"
    - "Pack: test-writer, refactor-planner, docs-writer, pr-description, bug-triage"
tool: "Agent Skills"
category: "Code review"
languages: ["en"]
file: "code-review.SKILL.md"
installPath: ".claude/skills/code-review/SKILL.md"
tier: "paid"
product: "agent-skills-pack"
price: 12
previewLines: 45
featured: true
added: "2026-10-30"
tested: "Follows the Agent Skills SKILL.md format (name + description frontmatter)."
extras:
  tree:
    en: |
      rodrix-agent-skills-pack/
      ├── README.md
      ├── LICENSE.md
      └── skills/
          ├── code-review/SKILL.md       # prioritized, cited review of a diff or PR
          ├── test-writer/SKILL.md       # behaviour-driven tests; failing test first for bugs
          ├── refactor-planner/SKILL.md  # safe refactors with characterization tests
          ├── docs-writer/SKILL.md       # README, API docs, ADRs checked against the code
          ├── pr-description/SKILL.md    # PR title and body from the real diff
          └── bug-triage/SKILL.md        # reproduce, root cause, severity, minimal fix
    es: |
      rodrix-agent-skills-pack/
      ├── README.md
      ├── LICENSE.md
      └── skills/
          ├── code-review/SKILL.md       # revisión priorizada y citada de un diff o PR
          ├── test-writer/SKILL.md       # tests por comportamiento; primero el test que falla en bugs
          ├── refactor-planner/SKILL.md  # refactors seguros con tests de caracterización
          ├── docs-writer/SKILL.md       # README, docs de API, ADRs verificados contra el código
          ├── pr-description/SKILL.md    # título y cuerpo del PR desde el diff real
          └── bug-triage/SKILL.md        # reproducir, causa raíz, severidad, arreglo mínimo
  ba:
    title:
      en: 'Before and after: an open-ended request vs. a skill with a fixed output'
      es: 'Antes y después: un pedido abierto vs. un skill con salida fija'
    beforeLabel:
      en: 'Before: a bare request'
      es: 'Antes: un pedido sin más'
    afterLabel:
      en: 'After: the output format the skill requires (illustrative example)'
      es: 'Después: el formato de salida que exige el skill (ejemplo ilustrativo)'
    beforeNote:
      en: 'Nothing in the request says what to check, in what order, or how to present findings.'
      es: 'Nada en el pedido dice qué revisar, en qué orden ni cómo presentar los hallazgos.'
    afterNote:
      en: 'The skill tells the agent to review correctness, then security, data, tests and maintainability, to cite file and line, and to answer in this shape. The finding below is invented to show the format; it is not a recorded run. Skills improve consistency but do not make an agent infallible, so read the output.'
      es: 'El skill le indica al agente revisar corrección, luego seguridad, datos, tests y mantenibilidad, citar archivo y línea y responder con esta forma. El hallazgo de abajo es inventado para mostrar el formato; no es una ejecución real. Los skills mejoran la consistencia pero no hacen infalible al agente, así que lee el resultado.'
    before: |
      > check my changes
    after: |
      > Use the code-review skill on my changes

      ## Summary
      Adds retry to the upload client. Overall risk: medium

      ## Must fix
      - `src/upload.ts:42` — retries on every error, including 4xx. A 403 is retried 5 times and still fails.
        Suggested fix: retry only on network errors and 5xx.

      ## Questions
      - Is the 30 s timeout intentional for files over 100 MB?
keywords: ["code review", "review", "pull request", "pr", "diff", "skill", "agent skills", "claude", "quality", "security", "bugs"]
---
Agent Skills are folders with a `SKILL.md` that agents load on demand. This skill is the preview of the Agent Skills Pack, which adds five more skills: test-writer, refactor-planner, docs-writer, pr-description and bug-triage.
