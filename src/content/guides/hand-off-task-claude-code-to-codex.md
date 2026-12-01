---
title: "How do I hand a task from Claude Code to Codex (or Cursor) without losing context?"
description: "Commit a HANDOFF.md with the commit SHA it was written at. AGENTS.md holds durable rules; HANDOFF.md holds task state. The next agent diffs from the SHA and reviews before continuing."
answer: "Have the outgoing agent write a `HANDOFF.md` at the repo root and record the commit SHA it was written at. Keep durable rules in `AGENTS.md` and task state in `HANDOFF.md`. The incoming agent reads both, runs `git diff <sha>..HEAD`, reviews what changed, runs the verify commands, and only then continues."
kits: [agent-handoff-kit, one-source-of-truth]
updated: "2026-12-01"
sources:
  - https://code.claude.com/docs/en/hooks
  - https://rodrix91.github.io/rodrix-agent-kits/kits/agent-handoff-kit/
faq:
  - q: "Does this work if I switch from Codex back to Claude Code?"
    a: "Yes. `HANDOFF.md` and the continue prompt are plain Markdown; any direction works. Only the Stop hook is Claude Code specific."
  - q: "Should I commit HANDOFF.md?"
    a: "Committing it is what lets it travel with the branch and lets the SHA mean something. Delete or clear it when the task is merged if you don't want it in history."
  - q: "Where do I get the hook and prompt?"
    a: "The template is free on the kit page. The Stop hook, continue prompt and AGENTS.md snippet are in the Full-stack Pro bundle and Kit Club; the kit page shows the current status."
---
## Two files, two jobs

- `AGENTS.md`: rules that stay true across tasks (stack, commands, conventions, boundaries).
- `HANDOFF.md`: the state of *this* task right now. It changes every session and goes stale fast, which is why it carries a SHA.

If you keep shared rules in one file for all three tools, see [How to use one AGENTS.md for Claude Code, Cursor and Codex](../one-agents-md-for-claude-code-cursor-codex/).

## What goes in HANDOFF.md

1. **Goal**: one or two sentences on what "done" means.
2. **Commit SHA**: the commit this handoff describes.
3. **Done**: finished and verified.
4. **Half-done**: started, not finished, and where it stopped.
5. **Failed attempts**: what was tried and why it didn't work, so the next agent doesn't repeat it.
6. **Decisions**: choices made and the reason.
7. **Unsure**: open questions or things that looked off.
8. **Verify commands**: the exact test, lint or build commands to run.
9. **Next step**: the single next action.

The free template on the [Agent handoff kit](https://rodrix91.github.io/rodrix-agent-kits/kits/agent-handoff-kit/) page has these sections ready to copy.

## Make the outgoing agent write it

Ask for it before you switch: "Before you stop, update HANDOFF.md and record the current commit SHA." Putting that line in `AGENTS.md` makes it a standing request in every tool that reads the file.

In Claude Code you can go further with a `Stop` hook: when files changed but `HANDOFF.md` didn't, the hook blocks the end of the turn once and asks Claude to update it. Checking `stop_hook_active` keeps it from looping. Hooks are a Claude Code feature, so with Codex or Cursor as the outgoing agent you rely on the instruction instead. (Hook details: [Claude Code hooks reference](https://code.claude.com/docs/en/hooks).)

## The incoming agent reviews first

Give the next agent a short continue prompt:

> Read AGENTS.md and HANDOFF.md. Run `git diff <sha>..HEAD` using the SHA in HANDOFF.md. List anything that looks wrong or contradicts the handoff. Run the verify commands. Then continue with the next step.

The diff step is what catches a stale handoff: if someone committed after the handoff was written, it shows up here instead of surprising the new agent later.

## Why not just paste the transcript?

A long transcript mixes dead ends with decisions and costs context in the new tool. A short `HANDOFF.md` keeps only what the next agent needs, and because it's committed, it travels with the branch.
