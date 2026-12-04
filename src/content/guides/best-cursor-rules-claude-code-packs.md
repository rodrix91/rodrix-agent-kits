---
title: "Best Cursor rules and Claude Code packs in 2026: free vs paid, compared"
description: "Free lists vs paid Cursor rules and CLAUDE.md/hooks packs: what each one contains, what it costs, refund terms, and how to pick one for your stack. Prices checked 2026-12-03."
answer: "Start free with awesome-cursorrules (CC0, about 41,000 GitHub stars) or cursor.directory. Buy a pack only for a maintained set for your stack or for rules enforced through Claude Code hooks. Paid packs we verified on Gumroad on 2026-12-03 cost $9 to $39 one-time, with 14- or 30-day refunds."
kits: [agent-config-hygiene-kit, one-source-of-truth, nextjs-supabase-cursor-rules, agent-secrets-safety-pack]
updated: "2026-12-03"
sources:
  - https://github.com/PatrickJS/awesome-cursorrules
  - https://cursor.directory/
  - https://cursor.com/docs/rules
  - https://code.claude.com/docs/en/hooks
faq:
  - q: "Are free Cursor rules good enough?"
    a: "Often, yes. Free collections are a good starting point; check the framework versions each file assumes, and install only a few rules scoped with globs instead of a whole pile."
  - q: "What does a paid pack add?"
    a: "Usually curation for one stack, rules updated for current framework versions, install guides, and for Claude Code, hook scripts and permission presets that enforce rules instead of only suggesting them."
  - q: "Do rules files guarantee the agent follows them?"
    a: "No. Instruction files are advice the model can forget, especially after context compaction. Claude Code hooks and permissions are enforced by the tool; keep tests, linters and CI either way."
  - q: "Is there a pack in Spanish?"
    a: "Rodrix Agent Kits ships every kit and guide in English and Spanish. Among the paid packs we checked, we did not find another one with Spanish versions."
---
## Short answer

Use a free list first. Pay for a pack only if it saves you real setup time for **your** stack, or if you need rules that are **enforced** (Claude Code hooks and `permissions.deny`) rather than suggested. This page compares what we could verify on 2026-12-03, including our own kits. It is a buying guide, not a hard sell.

## Free options

| Source | What you get | Cost | Watch out for |
|---|---|---|---|
| [awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) | Community `.mdc` rules for most frameworks; CC0; about 41,200 stars (GitHub API, 2026-12-03) | Free | Quality and freshness vary by contributor; last push 2026-05-30 |
| [cursor.directory](https://cursor.directory/) | Browsable rules and plugins by framework | Free | Popular is not the same as right for your project |
| [Cursor's rules docs](https://cursor.com/docs/rules) and `/create-rule` | The official format and examples | Free | You write the rules yourself |
| [Rodrix free kits](../../kits/) | 7 complete MIT kits: Cursor rules, CLAUDE.md, AGENTS.md, a code-review skill, an n8n flow; EN + ES | Free | Smaller catalog than the big lists |

## Paid packs compared

Prices are what each Gumroad page returned on 2026-12-03. We list only pages that loaded and clearly sell AI agent rules. We have not bought or tested competitors' files.

| Pack | What the listing says is inside | Price | Refund (as listed) |
|---|---|---|---|
| Retriever Dev, Cursor Rules Mega Pack | 30 `.mdc` rules + 5 `.cursorrules` across 10+ frameworks | $9+ (pay what you want) | 30 days |
| Artem Islamov, Shipshape | Claude Code `.claude/` folder: commands, subagents, 10 hooks, 10 stack templates | $9 | not stated on page |
| VibeKit Lab, Cursor Rules Pack | 18 `.mdc` rules (Next.js, TS, Python, Supabase, Unity, Godot) + AGENTS.md | $19 | 30 days |
| CoreCodify, Cursor Rules + AGENTS.md Pack | Next.js 16 + Expo rule sets, AGENTS.md/CLAUDE.md, 31-page guide | $24 | not stated on page |
| LCTR, Claude Code Developer Bundle | Skills, hooks, CLAUDE.md for 13 stacks, 8 subagents | $24.99 | 14 days |
| Cairo Labs, Claude Code Power Kit | 14 CLAUDE.md templates, 11 hooks, 14 skills, 11 subagents, test harness | $29 | 30 days |
| NyxTools, Complete Claude Code Kit | 20 CLAUDE.md templates, 20 hooks, 200+ prompts | $39 | 14 days |

## Where Rodrix fits (our own kits)

| Rodrix option | What it is | Price |
|---|---|---|
| [Agent config hygiene kit](../../kits/agent-config-hygiene-kit/) | Turns the CLAUDE.md rules that must never break into Claude Code hooks and permissions, keeps the rest in one AGENTS.md; 8 files in EN + ES; hook scripts passed 60/60 local checks | $12 one-time |
| [All-Access Bundle](../../pricing/) | All 4 paid kits: Full-stack Pro, Agent Skills Pack, n8n Automation Pack, hygiene kit ($58 separately) | $29 one-time |
| [Kit Club](../../pricing/) | Every paid kit plus new kits as they ship | $7/month |

**Honest trade-offs.** Bigger packs above have more templates and subagents than we do. What we offer instead: every kit in English and Spanish, a free preview of each paid file before you pay, a dated "how it was checked" note on every kit, and a free MIT library you can use without buying anything. Refunds: 14 days.

## How to choose

1. **One stack, one tool?** Start with a free rule for it, then buy a focused pack only if you keep fixing the same mistakes.
2. **Agent ignores your CLAUDE.md?** That is an enforcement problem, not a wording problem: move the must-never rules into hooks and `permissions.deny` (see the [Claude Code hooks docs](https://code.claude.com/docs/en/hooks)).
3. **Several agents (Cursor + Claude Code + Codex)?** Keep shared rules in one AGENTS.md and point the others at it; the [One source of truth kit](../../kits/one-source-of-truth/) is free.
4. **Check before you pay:** real file previews, a dated docs check, a refund window, and a clear statement of what was not tested.
