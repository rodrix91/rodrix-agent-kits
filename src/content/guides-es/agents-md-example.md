---
title: "Ejemplo y plantilla de AGENTS.md para Codex, Cursor y Claude Code"
description: "Un ejemplo real de AGENTS.md para copiar, cómo Codex encuentra y combina los AGENTS.md, el límite de 32 KiB, los overrides y cómo hacer que Cursor y Claude Code lean el mismo archivo. Revisado el 2026-12-03."
answer: "AGENTS.md es un archivo Markdown en la raíz del repo con comandos de instalación y tests, convenciones y reglas. Codex lo lee desde ~/.codex y desde la raíz del repo hasta tu carpeta, hasta 32 KiB en total. Cursor también lo lee. Para Claude Code, agrega @AGENTS.md a CLAUDE.md y un solo archivo sirve para los tres."
kits: [one-source-of-truth, agents-md-typescript-monorepo, agent-config-hygiene-kit]
updated: "2026-12-03"
sources:
  - https://developers.openai.com/codex/guides/agents-md
  - https://agents.md/
  - https://code.claude.com/docs/en/memory
  - https://cursor.com/docs/rules
howto:
  name: "Cómo agregar AGENTS.md a un repo"
  steps:
    - name: "Crea el archivo raíz"
      text: "Agrega AGENTS.md en la raíz con secciones Proyecto, Comandos, Convenciones y Nunca."
    - name: "Agrega archivos anidados solo donde cambian las reglas"
      text: "Pon un AGENTS.md (o AGENTS.override.md para Codex) en una subcarpeta como services/payments/ cuando esa parte necesita otros comandos."
    - name: "Conecta Claude Code"
      text: "Crea CLAUDE.md con @AGENTS.md en la primera línea, más las notas solo para Claude."
    - name: "Verifica qué cargó cada agente"
      text: "Pídele a Codex que liste las fuentes de instrucciones que cargó; en Claude Code revisa los archivos cargados con /memory."
faq:
  - q: "¿Hay un límite de tamaño para AGENTS.md?"
    a: "Codex deja de agregar archivos cuando el total llega a project_doc_max_bytes, 32 KiB por defecto. Puedes subirlo en ~/.codex/config.toml o repartir reglas en carpetas anidadas."
  - q: "¿Qué es AGENTS.override.md?"
    a: "En Codex, un AGENTS.override.md en una carpeta se lee en lugar del AGENTS.md de esa carpeta. Sirve para cambios temporales o de un equipo."
  - q: "¿Claude Code lee AGENTS.md?"
    a: "Sí, cuando no hay CLAUDE.md en tu carpeta ni más arriba (requiere la versión 2.1.277 o posterior). Si existe un CLAUDE.md, importa AGENTS.md desde ahí con @AGENTS.md."
  - q: "¿Cursor lee AGENTS.md?"
    a: "Sí. Cursor lee AGENTS.md en la raíz del proyecto y en subcarpetas, junto con .cursor/rules/*.mdc."
---
## Ejemplo de AGENTS.md (copia y edita)

```markdown
# AGENTS.md

## Proyecto
API de facturas: TypeScript, Fastify, PostgreSQL. Código en src/, tests en test/.

## Comandos
- Instalar: `pnpm install`
- Servidor de desarrollo: `pnpm dev`
- Tests: `pnpm test` (deben pasar antes de terminar)
- Lint/tipos: `pnpm lint && pnpm typecheck`

## Convenciones
- Valida cada body con esquemas zod en src/schemas/.
- Acceso a la base solo desde src/db/; nada de SQL crudo en los handlers.
- El dinero va en centavos enteros, nunca en floats.

## Nunca
- Nunca leas .env ni imprimas secretos.
- Nunca cambies migraciones que ya corrieron; agrega una nueva.
- Nunca saltes ni borres un test que falla para que CI pase.

## Code Review Rules
- Marca cualquier endpoint sin chequeo de autenticación.
```

El encabezado `## Code Review Rules` es una convención de Codex para su code review en GitHub; los demás agentes lo leen como reglas normales.

## Cómo encuentra Codex los AGENTS.md

1. Global: `~/.codex/AGENTS.override.md`, o si no existe `~/.codex/AGENTS.md`.
2. Proyecto: desde la raíz de Git hasta tu carpeta actual, como máximo un archivo por carpeta (`AGENTS.override.md`, luego `AGENTS.md`, luego los nombres alternativos que configures).
3. Se concatenan desde la raíz, así que el archivo más cercano gana en caso de conflicto.
4. Se detiene en `project_doc_max_bytes` (32 KiB por defecto).

## Un archivo para todos los agentes

| Agente | Cómo recibe AGENTS.md |
|---|---|
| Codex | Lo lee de forma nativa |
| Cursor | Lo lee de forma nativa, junto a `.cursor/rules/*.mdc` |
| Claude Code | `@AGENTS.md` arriba de `CLAUDE.md` (o sin CLAUDE.md) |

Guía completa: [un solo AGENTS.md para Claude Code, Cursor y Codex](../one-agents-md-for-claude-code-cursor-codex/).
