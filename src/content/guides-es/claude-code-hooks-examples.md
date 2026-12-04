---
title: "Ejemplos de hooks de Claude Code: bloquear rm -rf, conservar reglas tras compactar y no decir 'listo' con tests en rojo"
description: "Tres ejemplos de hooks de Claude Code que funcionan, con su configuración en settings.json: un guardia PreToolUse, una reinyección SessionStart (compact) y una compuerta Stop con protección contra bucles. Códigos de salida y JSON revisados contra la referencia de hooks el 2026-12-03."
answer: "Los hooks son comandos que Claude Code ejecuta en eventos del ciclo de vida, configurados en .claude/settings.json. Usa PreToolUse con código de salida 2 para bloquear comandos Bash peligrosos, SessionStart con el matcher compact para reinyectar reglas imprescindibles y Stop devolviendo decision block para que Claude siga trabajando mientras fallen los tests. A diferencia de CLAUDE.md, los hooks se ejecutan siempre."
kits: [agent-config-hygiene-kit, agent-secrets-safety-pack, agent-handoff-kit, agent-setup-audit-checklist]
updated: "2026-12-03"
sources:
  - https://code.claude.com/docs/en/hooks
  - https://code.claude.com/docs/en/memory
howto:
  name: "Cómo agregar tu primer hook de Claude Code"
  steps:
    - name: "Escribe el script"
      text: "Guarda el script en .claude/hooks/ y hazlo ejecutable con chmod +x. Instala jq si el script lee JSON."
    - name: "Conéctalo en settings.json"
      text: "Agrega el evento (PreToolUse, SessionStart o Stop), un matcher opcional y una entrada command que apunte a \"$CLAUDE_PROJECT_DIR\"/.claude/hooks/tu-script.sh."
    - name: "Pruébalo con JSON de ejemplo"
      text: "Pasa un evento de ejemplo al script, por ejemplo echo '{\"tool_input\":{\"command\":\"rm -rf /\"}}' | .claude/hooks/block-dangerous-bash.sh; echo $?, y revisa el código de salida."
    - name: "Compruébalo en una sesión"
      text: "Abre Claude Code, pide una acción que el hook debería bloquear y confirma que aparece el motivo."
faq:
  - q: "¿Cómo bloquea un hook una herramienta?"
    a: "En PreToolUse, sal con código 2 y escribe el motivo en stderr; Claude ve el motivo y la llamada se bloquea. También puedes devolver JSON con hookSpecificOutput.permissionDecision en deny."
  - q: "¿Qué hace el código de salida 1?"
    a: "Los demás códigos distintos de cero son errores que no bloquean: la acción se ejecuta igual. Usa el código 2 cuando quieras frenar."
  - q: "¿Por qué mi hook Stop entra en bucle?"
    a: "Cuando Claude ya está continuando por un hook Stop, la entrada trae stop_hook_active en true. Sal con 0 en ese caso para que Claude pueda terminar."
  - q: "¿Hooks o CLAUDE.md?"
    a: "Los dos. CLAUDE.md es contexto para convenciones; los hooks y permissions.deny hacen cumplir las pocas reglas que nunca deben romperse."
---
## 1. PreToolUse: bloquear Bash destructivo

```bash
#!/bin/bash
# .claude/hooks/block-dangerous-bash.sh  (requiere jq)
cmd=$(jq -r '.tool_input.command // ""')
if echo "$cmd" | grep -Eq 'rm -rf|git push .*(--force|-f)( |$)'; then
  echo "Bloqueado por un hook del proyecto: comando destructivo. Pregunta al usuario primero." >&2
  exit 2   # 2 = bloquear; Claude ve el mensaje de stderr
fi
exit 0
```

## 2. SessionStart (compact): reinyectar reglas imprescindibles

```bash
#!/bin/bash
# .claude/hooks/reinject-after-compact.sh
cat <<'RULES'
Reglas imprescindibles (reinyectadas tras compactar):
- Nunca leas archivos .env.
- Corre `pnpm test` antes de decir que terminaste.
RULES
```

En SessionStart, lo que imprime el script se agrega al contexto de Claude. El CLAUDE.md de la raíz se vuelve a leer después de `/compact` de todos modos; este hook sirve para reglas que viven en la conversación o en archivos anidados.

## 3. Stop: nada de "listo" con tests en rojo

```bash
#!/bin/bash
# .claude/hooks/verify-before-done.sh  (requiere jq)
input=$(cat)
[ "$(echo "$input" | jq -r '.stop_hook_active // false')" = "true" ] && exit 0  # protección contra bucles
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
out=$(bash -c "${VERIFY_CMD:-npm test --silent}" 2>&1) && exit 0
jq -n --arg r "Los tests están fallando. Corrígelos, vuelve a correrlos y luego termina. Últimas líneas:
$(echo "$out" | tail -n 20)" '{decision: "block", reason: $r}'
```

## Configuración: `.claude/settings.json`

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

Los patrones de grep de arriba son ejemplos simples a propósito: léelos y adáptalos antes de confiar en ellos. Mantén rápido el chequeo de Stop, porque corre cada vez que Claude se detiene.
