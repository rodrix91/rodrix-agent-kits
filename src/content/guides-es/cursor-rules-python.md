---
title: "Reglas de Cursor para Python (uv, ruff, pytest): ejemplo .mdc para copiar"
description: "Un .cursor/rules/python.mdc acotado con los comandos exactos de uv, ruff, pytest y mypy, reglas de seguridad de datos y qué significa terminar, más las mismas reglas como AGENTS.md/CLAUDE.md para otros agentes. Revisado el 2026-12-03."
answer: "Guarda una regla como .cursor/rules/python.mdc con globs para **/*.py y alwaysApply en false. Anota tus comandos exactos (uv sync, uv run pytest -q, uv run ruff check, uv run mypy), las herramientas que el agente no debe cambiar (uv, no pip), reglas de datos como no editar data/raw y qué significa terminar. Reglas cortas y concretas funcionan mejor que guías de estilo largas."
kits: [python-cursor-rules, claude-md-python-data, agent-secrets-safety-pack, one-source-of-truth]
updated: "2026-12-03"
sources:
  - https://cursor.com/docs/rules
  - https://docs.astral.sh/uv/
  - https://docs.astral.sh/ruff/
  - https://docs.pytest.org/
howto:
  name: "Cómo agregar reglas de Python a Cursor"
  steps:
    - name: "Crea la regla"
      text: "Guarda la regla de abajo como .cursor/rules/python.mdc."
    - name: "Ajusta tu toolchain"
      text: "Cambia los comandos de uv, ruff, pytest y mypy por los que de verdad usa tu proyecto."
    - name: "Agrega reglas de nunca propias del proyecto"
      text: "Lista carpetas y archivos que el agente no debe tocar, como data/raw/ o migraciones que ya corrieron."
    - name: "Compártelas con otros agentes"
      text: "Copia los mismos puntos a AGENTS.md para que Codex y Claude Code también los sigan."
faq:
  - q: "¿Por qué el agente sigue usando pip install?"
    a: "Los modelos usan pip por defecto. Escribe 'usa uv, nunca pip' con los comandos exactos; si en Claude Code pasa igual, un hook PreToolUse sobre Bash puede bloquear pip install."
  - q: "¿Las reglas de Python deberían ser alwaysApply?"
    a: "Normalmente no. Usa globs para **/*.py así la regla se carga con archivos de Python, y deja una sola regla corta siempre activa para lo básico del repo."
  - q: "¿Necesito reglas aparte para notebooks?"
    a: "Agrega una línea como 'la lógica reutilizable va en src/ y los notebooks la importan' e incluye *.ipynb en globs si tu agente edita notebooks."
---
## Regla para copiar: `.cursor/rules/python.mdc`

```markdown
---
description: Convenciones de Python, comandos y qué significa terminar
globs: **/*.py, pyproject.toml
alwaysApply: false
---
# Reglas de Python

## Comandos (usa exactamente estos)
- Instalar: `uv sync` (usa uv, nunca pip)
- Tests: `uv run pytest -q`
- Lint + formato: `uv run ruff check . --fix && uv run ruff format .`
- Tipos: `uv run mypy src`

## Código
- Type hints en funciones públicas; los docstrings indican entradas, salidas y unidades.
- La lógica reutilizable va en src/<paquete>/; los notebooks la importan.
- Lee rutas y configuración desde config o variables de entorno; nada de rutas absolutas.
- Las dependencias nuevas van en pyproject.toml con `uv add`.

## Nunca
- Nunca modifiques archivos en data/raw/.
- Nunca leas .env ni imprimas credenciales.
- Nunca silencies warnings de forma global ni borres un test que falla.

## "Listo" significa
- pytest, ruff y mypy pasan; pega las últimas líneas de la salida.
```

## Las mismas reglas para Claude Code y Codex

Pon los puntos en `AGENTS.md` y agrega `@AGENTS.md` a `CLAUDE.md`. Para proyectos de datos, el [CLAUDE.md para proyectos de datos en Python](../../kits/claude-md-python-data/) (gratis) suma reglas de fuga de datos, semillas y reporte de métricas, y el [pack de secretos y seguridad](../../kits/agent-secrets-safety-pack/) aleja el `.env` de los tres agentes.
