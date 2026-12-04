---
title: "CLAUDE.md template for Claude Code (copy-paste example, 2026)"
description: "A short, working CLAUDE.md template with commands, conventions and must-never rules, plus where the file goes, how imports work and what to move into hooks. Checked against the Claude Code docs on 2026-12-03."
answer: "Put CLAUDE.md in your repo root (or .claude/CLAUDE.md) and keep it under about 200 lines: project summary, exact build and test commands, conventions, and a short Never list. Run /init for a first draft, import shared rules with @AGENTS.md, and move must-never rules into hooks or permissions, because CLAUDE.md is context, not enforcement."
kits: [agent-config-hygiene-kit, claude-md-python-data, claude-md-webapp-es, one-source-of-truth, agent-setup-audit-checklist]
updated: "2026-12-03"
sources:
  - https://code.claude.com/docs/en/memory
  - https://code.claude.com/docs/en/hooks
howto:
  name: "How to set up CLAUDE.md in 5 steps"
  steps:
    - name: "Generate a draft"
      text: "Run /init in Claude Code at the repo root. It writes a starting CLAUDE.md, or suggests improvements if one exists."
    - name: "Cut it to what matters every session"
      text: "Keep the project summary, exact commands, conventions and a short Never list. Target under 200 lines."
    - name: "Share rules with other agents"
      text: "Keep shared rules in AGENTS.md and put @AGENTS.md at the top of CLAUDE.md so Claude Code imports it."
    - name: "Move must-never rules into enforcement"
      text: "Add permissions.deny entries and a PreToolUse hook in .claude/settings.json for things like reading .env or force-pushing."
    - name: "Keep personal notes out of git"
      text: "Put your own preferences in CLAUDE.local.md and add it to .gitignore."
faq:
  - q: "Where does CLAUDE.md go?"
    a: "Project instructions go in ./CLAUDE.md or ./.claude/CLAUDE.md. Personal instructions for all projects go in ~/.claude/CLAUDE.md, and private per-project notes in ./CLAUDE.local.md (git-ignored)."
  - q: "How long should CLAUDE.md be?"
    a: "Anthropic's docs suggest targeting under 200 lines per file. Longer files cost context and reduce adherence; move area-specific rules into path-scoped files in .claude/rules/."
  - q: "Do @imports save context?"
    a: "No. Imported files load together with the CLAUDE.md that imports them. Imports help organization, not context size."
  - q: "Why does Claude ignore a rule in CLAUDE.md?"
    a: "CLAUDE.md is treated as context, not enforced configuration. For anything that must never happen, use a PreToolUse hook or permissions.deny."
---
## Copy-paste CLAUDE.md template

```markdown
# CLAUDE.md
@AGENTS.md

## Project
One paragraph: what this repo does, main stack, where the code lives (src/, tests/).

## Commands
- Install: `pnpm install`
- Test (fast): `pnpm test`
- Lint + types: `pnpm lint && pnpm typecheck`
Run the fast test and lint before saying a task is done.

## Conventions
- TypeScript strict; named exports; small functions.
- New code needs a test next to it.
- Ask before adding a production dependency.

## Never
- Never read or print .env files or secrets (enforced: permissions.deny).
- Never force-push or run rm -rf (enforced: PreToolUse hook).
- Never edit generated files in src/gen/; change the schema and regenerate.

## Claude-only
- Use plan mode for changes touching more than 3 files.
```

Replace the commands with your real ones: exact commands beat general advice.

## Where the file goes and how it loads

| File | Scope | Notes |
|---|---|---|
| `./CLAUDE.md` or `./.claude/CLAUDE.md` | Project, shared in git | Loaded at session start |
| `~/.claude/CLAUDE.md` | You, every project | Personal style and shortcuts |
| `./CLAUDE.local.md` | You, this project | Add to `.gitignore` |
| `subdir/CLAUDE.md` | That folder | Loaded when Claude works with files there |
| `.claude/rules/*.md` with `paths:` | Matching files only | Keeps the main file short |

Files up the tree are concatenated, not overridden: the closer file is read last. If the repo also has an `AGENTS.md`, Claude Code reads your `CLAUDE.md` by default, so keep the `@AGENTS.md` import line ([why](../agents-md-vs-claude-md-vs-cursor-rules/)).

## What not to put in CLAUDE.md

- Long procedures used once a week: make them a skill.
- Rules for one folder: use a path-scoped rule or a nested CLAUDE.md.
- Rules that must never break: CLAUDE.md is advice. Enforce them with hooks ([examples](../claude-code-hooks-examples/)).
