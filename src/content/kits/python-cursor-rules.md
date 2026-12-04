---
en:
  title: "Cursor rules for Python: uv, ruff, pytest and mypy .mdc"
  summary: "One scoped python.mdc with exact uv, ruff, pytest and mypy commands, test discipline, data-leakage rules and a definition of done."
  inside:
    - "Exact commands for uv, pytest, ruff and mypy"
    - "Layout, typing and error-handling rules"
    - "Test discipline: reproduce first, never loosen a failing test"
    - "Data/ML rules: raw data read-only, fit on train only, seeds, baselines"
    - "Never list and a definition of done"
es:
  title: "Reglas de Cursor para Python: .mdc con uv, ruff, pytest y mypy"
  summary: "Un python.mdc acotado con los comandos exactos de uv, ruff, pytest y mypy, disciplina de tests, reglas contra la fuga de datos y qué significa terminar."
  inside:
    - "Comandos exactos de uv, pytest, ruff y mypy"
    - "Reglas de estructura, tipado y manejo de errores"
    - "Disciplina de tests: reproducir primero, no relajar un test que falla"
    - "Reglas de datos/ML: datos crudos de solo lectura, ajustar solo con train, semillas, baselines"
    - "Lista de nunca y definición de terminado"
tool: "Cursor"
category: "Data"
languages: ["en"]
file: "python.mdc"
installPath: ".cursor/rules/python.mdc"
tier: "free"
featured: false
added: "2026-12-04"
tested: "Frontmatter parsed (description, globs, alwaysApply) and the file structure checked against Cursor's rules docs on 2026-12-04; uv, ruff, pytest and mypy commands checked against their official docs. Not run inside a live Cursor session."
compat: "Written for Cursor. The bullets are plain Markdown: paste them into AGENTS.md for Codex, or into CLAUDE.md for Claude Code."
keywords: ["python", "cursor rules", "mdc", "uv", "ruff", "pytest", "mypy", "data science", "ml", "pandas", "typing", "tests"]
---
A Python rule for Cursor that gives the agent the exact commands your project uses, so it stops guessing `pip install` and `python -m unittest`. It is scoped with `globs` to Python files, so it only loads when it is useful.

**Install:** save as `.cursor/rules/python.mdc`, then change the commands if your project does not use uv, ruff or mypy. Short, specific rules beat long style guides: the file is about 50 lines on purpose.

Want it for the other agents too? Read the [Cursor rules for Python guide](../../guides/cursor-rules-python/), and use the free [CLAUDE.md for Python data projects](../claude-md-python-data/) for Claude Code.
