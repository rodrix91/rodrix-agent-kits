---
title: "Cursor rules for Python (uv, ruff, pytest): .mdc example to copy"
description: "A scoped .cursor/rules/python.mdc with exact uv, ruff, pytest and mypy commands, data-safety rules and a definition of done, plus the same rules as AGENTS.md/CLAUDE.md for other agents. Checked 2026-12-03."
answer: "Save a rule as .cursor/rules/python.mdc with globs for **/*.py and alwaysApply false. List your exact commands (uv sync, uv run pytest -q, uv run ruff check, uv run mypy), the tools the agent must not swap (uv, not pip), data rules such as never editing data/raw, and what done means. Short, specific rules beat long style guides."
kits: [python-cursor-rules, claude-md-python-data, agent-secrets-safety-pack, one-source-of-truth]
updated: "2026-12-03"
sources:
  - https://cursor.com/docs/rules
  - https://docs.astral.sh/uv/
  - https://docs.astral.sh/ruff/
  - https://docs.pytest.org/
howto:
  name: "How to add Python rules to Cursor"
  steps:
    - name: "Create the rule"
      text: "Save the rule below as .cursor/rules/python.mdc."
    - name: "Match your toolchain"
      text: "Replace uv, ruff, pytest and mypy commands with the ones your project really uses."
    - name: "Add project-specific never rules"
      text: "List folders and files the agent must not modify, such as data/raw/ or migrations that already ran."
    - name: "Share with other agents"
      text: "Copy the same bullets into AGENTS.md so Codex and Claude Code follow them too."
faq:
  - q: "Why does the agent keep using pip install?"
    a: "Models default to pip. Say 'use uv, never pip' with the exact commands; if it still happens in Claude Code, a PreToolUse hook on Bash can block pip install."
  - q: "Should Python rules be alwaysApply?"
    a: "Usually no. Use globs for **/*.py so the rule loads with Python files, and keep one short always-apply rule for repo-wide basics."
  - q: "Do I need separate rules for notebooks?"
    a: "Add a line such as 'reusable logic goes in src/, notebooks import it' and include *.ipynb in globs if your agent edits notebooks."
---
## Copy-paste rule: `.cursor/rules/python.mdc`

```markdown
---
description: Python conventions, commands and definition of done
globs: **/*.py, pyproject.toml
alwaysApply: false
---
# Python rules

## Commands (use exactly these)
- Install: `uv sync` (use uv, never pip)
- Tests: `uv run pytest -q`
- Lint + format: `uv run ruff check . --fix && uv run ruff format .`
- Types: `uv run mypy src`

## Code
- Type hints on public functions; docstrings state inputs, outputs and units.
- Reusable logic in src/<package>/; notebooks import from it.
- Read paths and settings from config or environment variables; no absolute paths.
- New dependencies go in pyproject.toml via `uv add`.

## Never
- Never modify files in data/raw/.
- Never read .env or print credentials.
- Never silence warnings globally or delete a failing test.

## Done means
- pytest, ruff and mypy pass; paste the last lines of output.
```

## Same rules for Claude Code and Codex

Put the bullets in `AGENTS.md` and add `@AGENTS.md` to `CLAUDE.md`. For data projects, the free [CLAUDE.md for Python data projects](../../kits/claude-md-python-data/) adds leakage, seeds and reporting rules, and the [secrets & safety pack](../../kits/agent-secrets-safety-pack/) keeps `.env` away from all three agents.
