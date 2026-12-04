---
title: "Claude Code hooks examples: block rm -rf, keep rules after compaction, no 'done' while tests fail"
description: "Three working Claude Code hook examples with settings.json wiring: a PreToolUse guard, a SessionStart compact re-injection and a Stop test gate with a loop guard. Exit codes and JSON output checked against the hooks reference on 2026-12-03."
answer: "Hooks are commands Claude Code runs at lifecycle events, configured in .claude/settings.json. Use PreToolUse with exit code 2 to block dangerous Bash commands, SessionStart with the compact matcher to re-inject must-keep rules, and Stop returning decision block to keep Claude working while tests fail. Unlike CLAUDE.md, hooks run every time."
kits: [agent-config-hygiene-kit, agent-secrets-safety-pack, agent-handoff-kit, agent-setup-audit-checklist]
updated: "2026-12-03"
sources:
  - https://code.claude.com/docs/en/hooks
  - https://code.claude.com/docs/en/memory
howto:
  name: "How to add your first Claude Code hook"
  steps:
    - name: "Write the script"
      text: "Save the hook script in .claude/hooks/ and make it executable with chmod +x. Install jq if the script parses JSON."
    - name: "Wire it in settings.json"
      text: "Add the event (PreToolUse, SessionStart or Stop), an optional matcher and a command entry pointing to \"$CLAUDE_PROJECT_DIR\"/.claude/hooks/your-script.sh."
    - name: "Test it with sample JSON"
      text: "Pipe a sample event into the script, for example echo '{\"tool_input\":{\"command\":\"rm -rf /\"}}' | .claude/hooks/block-dangerous-bash.sh; echo $?, and check the exit code."
    - name: "Check it in a session"
      text: "Start Claude Code, ask for an action the hook should block, and confirm the reason appears."
faq:
  - q: "How does a hook block a tool call?"
    a: "For PreToolUse, exit with code 2 and write the reason to stderr; Claude sees the reason and the call is blocked. You can also return JSON with hookSpecificOutput.permissionDecision set to deny."
  - q: "What does exit code 1 do?"
    a: "Other non-zero exit codes are non-blocking errors: the action still runs. Use exit code 2 when you mean stop."
  - q: "Why does my Stop hook loop forever?"
    a: "When Claude is already continuing because of a Stop hook, the input has stop_hook_active set to true. Exit 0 in that case so Claude can stop."
  - q: "Should I use hooks or CLAUDE.md?"
    a: "Both. CLAUDE.md is context for conventions; hooks and permissions.deny enforce the few rules that must never break."
---
## 1. PreToolUse: block destructive Bash

```bash
#!/bin/bash
# .claude/hooks/block-dangerous-bash.sh  (needs jq)
cmd=$(jq -r '.tool_input.command // ""')
if echo "$cmd" | grep -Eq 'rm -rf|git push .*(--force|-f)( |$)'; then
  echo "Blocked by project hook: destructive command. Ask the user first." >&2
  exit 2   # 2 = block; Claude sees the stderr message
fi
exit 0
```

## 2. SessionStart (compact): re-inject must-keep rules

```bash
#!/bin/bash
# .claude/hooks/reinject-after-compact.sh
cat <<'RULES'
Must-keep rules (re-injected after compaction):
- Never read .env files.
- Run `pnpm test` before saying done.
RULES
```

For SessionStart, what the script prints is added to Claude's context. The project-root CLAUDE.md is re-read after `/compact` anyway; this hook is for rules that live in conversation or nested files.

## 3. Stop: no "done" while tests fail

```bash
#!/bin/bash
# .claude/hooks/verify-before-done.sh  (needs jq)
input=$(cat)
[ "$(echo "$input" | jq -r '.stop_hook_active // false')" = "true" ] && exit 0  # loop guard
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
out=$(bash -c "${VERIFY_CMD:-npm test --silent}" 2>&1) && exit 0
jq -n --arg r "Tests are failing. Fix them, re-run, then finish. Last lines:
$(echo "$out" | tail -n 20)" '{decision: "block", reason: $r}'
```

## Wiring: `.claude/settings.json`

```json
{
  "permissions": { "deny": ["Read(./.env)", "Read(./.env.*)"] },
  "hooks": {
    "PreToolUse": [{ "matcher": "Bash", "hooks": [{ "type": "command", "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/block-dangerous-bash.sh" }] }],
    "SessionStart": [{ "matcher": "compact", "hooks": [{ "type": "command", "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/reinject-after-compact.sh" }] }],
    "Stop": [{ "hooks": [{ "type": "command", "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/verify-before-done.sh" }] }]
  }
}
```

The grep patterns above are deliberately simple examples: read and adapt them before relying on them. Keep the Stop check fast, since it runs every time Claude stops.
