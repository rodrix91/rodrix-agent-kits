---
title: "AGENTS.md example and template for Codex, Cursor and Claude Code"
description: "A real AGENTS.md example you can copy, how Codex discovers and merges AGENTS.md files, the 32 KiB limit, overrides, and how to make Cursor and Claude Code read the same file. Checked 2026-12-03."
answer: "AGENTS.md is a plain Markdown file in your repo root with setup commands, test commands, conventions and rules. Codex reads it from ~/.codex and from the repo root down to your folder, up to 32 KiB combined. Cursor reads it too. For Claude Code, add @AGENTS.md to CLAUDE.md so one file serves all three."
kits: [one-source-of-truth, agents-md-typescript-monorepo, agent-config-hygiene-kit]
updated: "2026-12-03"
sources:
  - https://developers.openai.com/codex/guides/agents-md
  - https://agents.md/
  - https://code.claude.com/docs/en/memory
  - https://cursor.com/docs/rules
howto:
  name: "How to add AGENTS.md to a repo"
  steps:
    - name: "Create the root file"
      text: "Add AGENTS.md at the repo root with Project, Commands, Conventions and Never sections."
    - name: "Add nested files only where rules differ"
      text: "Put an AGENTS.md (or AGENTS.override.md for Codex) in a subfolder such as services/payments/ when that area needs different commands."
    - name: "Connect Claude Code"
      text: "Create CLAUDE.md with @AGENTS.md on the first line, plus any Claude-only notes."
    - name: "Verify what each agent loaded"
      text: "Ask Codex to list the instruction sources it loaded; in Claude Code check the loaded files with /memory."
faq:
  - q: "Is there a size limit for AGENTS.md?"
    a: "Codex stops adding files once the combined size reaches project_doc_max_bytes, 32 KiB by default. You can raise it in ~/.codex/config.toml or split rules into nested folders."
  - q: "What is AGENTS.override.md?"
    a: "In Codex, an AGENTS.override.md in a folder is read instead of that folder's AGENTS.md. Use it for temporary or team-specific overrides."
  - q: "Does Claude Code read AGENTS.md?"
    a: "Yes, when there is no CLAUDE.md in your working directory or above (needs v2.1.277 or later). If a CLAUDE.md exists, import AGENTS.md from it with @AGENTS.md."
  - q: "Does Cursor read AGENTS.md?"
    a: "Yes. Cursor reads AGENTS.md in the project root and subfolders, alongside .cursor/rules/*.mdc."
---
## AGENTS.md example (copy and edit)

```markdown
# AGENTS.md

## Project
Invoice API: TypeScript, Fastify, PostgreSQL. Code in src/, tests in test/.

## Commands
- Setup: `pnpm install`
- Dev server: `pnpm dev`
- Tests: `pnpm test` (must pass before you finish)
- Lint/types: `pnpm lint && pnpm typecheck`

## Conventions
- Validate every request body with zod schemas in src/schemas/.
- Database access only through src/db/; no raw SQL in route handlers.
- Money is integer cents, never floats.

## Never
- Never read .env or print secrets.
- Never change migrations that already ran; add a new one.
- Never skip or delete a failing test to make CI green.

## Code Review Rules
- Flag any endpoint without an auth check.
```

The `## Code Review Rules` heading is a Codex convention for its GitHub code review; other agents simply read it as rules.

## How Codex finds AGENTS.md

1. Global: `~/.codex/AGENTS.override.md`, otherwise `~/.codex/AGENTS.md`.
2. Project: from the Git root down to your current folder, at most one file per folder (`AGENTS.override.md`, then `AGENTS.md`, then any fallback names you configured).
3. Files are concatenated root first, so the closest file wins on conflicts.
4. It stops at `project_doc_max_bytes` (32 KiB by default).

## One file for every agent

| Agent | How it gets AGENTS.md |
|---|---|
| Codex | Reads it natively |
| Cursor | Reads it natively, next to `.cursor/rules/*.mdc` |
| Claude Code | `@AGENTS.md` at the top of `CLAUDE.md` (or no CLAUDE.md at all) |

Full walkthrough: [one AGENTS.md for Claude Code, Cursor and Codex](../one-agents-md-for-claude-code-cursor-codex/).
