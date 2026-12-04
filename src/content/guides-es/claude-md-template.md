---
title: "Plantilla CLAUDE.md en español para Claude Code (ejemplo para copiar)"
description: "Una plantilla de CLAUDE.md corta y funcional, en español: comandos, convenciones y reglas de nunca-jamás, dónde va el archivo, cómo funcionan los imports y qué pasar a hooks. Revisada contra la documentación de Claude Code el 2026-12-03."
answer: "Pon CLAUDE.md en la raíz del repo (o en .claude/CLAUDE.md) y mantenlo por debajo de unas 200 líneas: resumen del proyecto, comandos exactos de build y tests, convenciones y una lista corta de Nunca. Usa /init para un primer borrador, importa las reglas compartidas con @AGENTS.md y pasa las reglas de nunca-jamás a hooks o permisos: CLAUDE.md es contexto, no se hace cumplir."
kits: [agent-config-hygiene-kit, claude-md-webapp-es, claude-md-python-data, one-source-of-truth, agent-setup-audit-checklist]
updated: "2026-12-03"
sources:
  - https://code.claude.com/docs/en/memory
  - https://code.claude.com/docs/en/hooks
howto:
  name: "Cómo configurar CLAUDE.md en 5 pasos"
  steps:
    - name: "Genera un borrador"
      text: "Ejecuta /init en Claude Code en la raíz del repo. Crea un CLAUDE.md inicial, o sugiere mejoras si ya existe."
    - name: "Recórtalo a lo que importa en cada sesión"
      text: "Deja el resumen del proyecto, los comandos exactos, las convenciones y una lista corta de Nunca. Apunta a menos de 200 líneas."
    - name: "Comparte reglas con otros agentes"
      text: "Deja las reglas comunes en AGENTS.md y pon @AGENTS.md arriba de CLAUDE.md para que Claude Code lo importe."
    - name: "Pasa las reglas de nunca-jamás a algo que se cumpla"
      text: "Agrega entradas en permissions.deny y un hook PreToolUse en .claude/settings.json para cosas como leer .env o hacer force-push."
    - name: "Deja tus notas personales fuera de git"
      text: "Pon tus preferencias en CLAUDE.local.md y agrégalo a .gitignore."
faq:
  - q: "¿Dónde va CLAUDE.md?"
    a: "Las instrucciones del proyecto van en ./CLAUDE.md o ./.claude/CLAUDE.md. Las personales para todos tus proyectos, en ~/.claude/CLAUDE.md, y las notas privadas del proyecto en ./CLAUDE.local.md (ignorado por git)."
  - q: "¿Qué tan largo debería ser CLAUDE.md?"
    a: "La documentación de Anthropic sugiere menos de 200 líneas por archivo. Los archivos largos gastan contexto y se cumplen peor; pasa las reglas de una sola área a archivos con paths en .claude/rules/."
  - q: "¿Los @imports ahorran contexto?"
    a: "No. Los archivos importados se cargan junto con el CLAUDE.md que los importa. Sirven para ordenar, no para ahorrar contexto."
  - q: "¿Puedo escribir CLAUDE.md en español?"
    a: "Sí. Es Markdown normal y Claude lo entiende en español. Deja los comandos, rutas y nombres de archivo exactamente como son en el código."
---
## Plantilla CLAUDE.md para copiar

```markdown
# CLAUDE.md
@AGENTS.md

## Proyecto
Un párrafo: qué hace este repo, stack principal, dónde está el código (src/, tests/).

## Comandos
- Instalar: `pnpm install`
- Tests (rápidos): `pnpm test`
- Lint + tipos: `pnpm lint && pnpm typecheck`
Corre los tests rápidos y el lint antes de decir que una tarea está lista.

## Convenciones
- TypeScript estricto; exports con nombre; funciones pequeñas.
- El código nuevo lleva un test al lado.
- Pregunta antes de agregar una dependencia de producción.
- Responde y comenta en español; nombres de variables en inglés.

## Nunca
- Nunca leas ni imprimas archivos .env o secretos (se hace cumplir: permissions.deny).
- Nunca hagas force-push ni rm -rf (se hace cumplir: hook PreToolUse).
- Nunca edites archivos generados en src/gen/; cambia el esquema y regenera.

## Solo para Claude
- Usa el modo plan para cambios que toquen más de 3 archivos.
```

Cambia los comandos por los tuyos: los comandos exactos funcionan mejor que los consejos generales.

## Dónde va el archivo y cómo se carga

| Archivo | Alcance | Notas |
|---|---|---|
| `./CLAUDE.md` o `./.claude/CLAUDE.md` | Proyecto, compartido en git | Se carga al iniciar la sesión |
| `~/.claude/CLAUDE.md` | Tú, todos los proyectos | Estilo y atajos personales |
| `./CLAUDE.local.md` | Tú, este proyecto | Agrégalo a `.gitignore` |
| `subcarpeta/CLAUDE.md` | Esa carpeta | Se carga cuando Claude trabaja con archivos ahí |
| `.claude/rules/*.md` con `paths:` | Solo archivos que coinciden | Mantiene corto el archivo principal |

Los archivos de carpetas superiores se concatenan, no se reemplazan: el más cercano se lee al final. Si el repo también tiene `AGENTS.md`, Claude Code lee tu `CLAUDE.md` por defecto, así que deja la línea `@AGENTS.md` ([por qué](../agents-md-vs-claude-md-vs-cursor-rules/)).

## Qué no poner en CLAUDE.md

- Procedimientos largos que usas una vez por semana: conviértelos en una skill.
- Reglas de una sola carpeta: usa una regla con `paths:` o un CLAUDE.md anidado.
- Reglas que nunca deben romperse: CLAUDE.md es un consejo. Hazlas cumplir con hooks ([ejemplos](../claude-code-hooks-examples/)).
