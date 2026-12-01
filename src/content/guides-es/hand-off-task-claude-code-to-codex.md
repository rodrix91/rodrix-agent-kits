---
title: "¿Cómo paso una tarea de Claude Code a Codex (o Cursor) sin perder el contexto?"
description: "Haz commit de un HANDOFF.md con el SHA del commit en que se escribió. AGENTS.md guarda las reglas duraderas; HANDOFF.md guarda el estado de la tarea. El siguiente agente hace diff desde ese SHA y revisa antes de continuar."
answer: "Pide al agente saliente que escriba un `HANDOFF.md` en la raíz del repo y que anote el SHA del commit en que lo escribió. Deja las reglas duraderas en `AGENTS.md` y el estado de la tarea en `HANDOFF.md`. El agente entrante lee ambos, ejecuta `git diff <sha>..HEAD`, revisa qué cambió, corre los comandos de verificación y solo entonces continúa."
kits: [agent-handoff-kit, one-source-of-truth]
updated: "2026-12-01"
sources:
  - https://code.claude.com/docs/en/hooks
  - https://rodrix91.github.io/rodrix-agent-kits/kits/agent-handoff-kit/
faq:
  - q: "¿Funciona si vuelvo de Codex a Claude Code?"
    a: "Sí. `HANDOFF.md` y el prompt para continuar son Markdown plano; sirven en cualquier dirección. Solo el hook Stop es propio de Claude Code."
  - q: "¿Debo hacer commit de HANDOFF.md?"
    a: "Hacerlo es lo que permite que viaje con la rama y que el SHA tenga sentido. Bórralo o vacíalo cuando la tarea se fusione si no lo quieres en el historial."
  - q: "¿Dónde consigo el hook y el prompt?"
    a: "La plantilla es gratuita en la página del kit. El hook Stop, el prompt para continuar y el fragmento para AGENTS.md están en el bundle Full-stack Pro y en Kit Club; la página del kit muestra el estado actual."
---
## Dos archivos, dos funciones

- `AGENTS.md`: reglas que siguen siendo ciertas entre tareas (stack, comandos, convenciones, límites).
- `HANDOFF.md`: el estado de *esta* tarea ahora mismo. Cambia en cada sesión y queda desactualizado rápido; por eso lleva un SHA.

Si mantienes las reglas compartidas en un solo archivo para las tres herramientas, mira [Cómo usar un solo AGENTS.md para Claude Code, Cursor y Codex](../one-agents-md-for-claude-code-cursor-codex/).

## Qué va en HANDOFF.md

1. **Objetivo**: una o dos frases sobre qué significa "terminado".
2. **SHA del commit**: el commit que describe este handoff.
3. **Hecho**: lo terminado y verificado.
4. **A medias**: lo empezado sin terminar, y dónde se detuvo.
5. **Intentos fallidos**: qué se probó y por qué no funcionó, para que el siguiente agente no lo repita.
6. **Decisiones**: qué se eligió y por qué.
7. **Dudas**: preguntas abiertas o cosas que parecían raras.
8. **Comandos de verificación**: los comandos exactos de test, lint o build.
9. **Siguiente paso**: la única acción siguiente.

La plantilla gratuita en la página del [Agent handoff kit](https://rodrix91.github.io/rodrix-agent-kits/kits/agent-handoff-kit/) trae estas secciones listas para copiar.

## Haz que el agente saliente lo escriba

Pídelo antes de cambiar: "Antes de terminar, actualiza HANDOFF.md y anota el SHA del commit actual". Poner esa línea en `AGENTS.md` la convierte en una petición permanente en cada herramienta que lee ese archivo.

En Claude Code puedes ir más lejos con un hook `Stop`: si cambiaron archivos pero `HANDOFF.md` no, el hook bloquea una vez el final del turno y le pide a Claude que lo actualice. Revisar `stop_hook_active` evita que entre en bucle. Los hooks son una función de Claude Code, así que si el agente saliente es Codex o Cursor dependes de la instrucción. (Detalles: [referencia de hooks de Claude Code](https://code.claude.com/docs/en/hooks), en inglés.)

## El agente entrante revisa primero

Dale al siguiente agente un prompt corto para continuar:

> Lee AGENTS.md y HANDOFF.md. Ejecuta `git diff <sha>..HEAD` con el SHA de HANDOFF.md. Enumera lo que parezca incorrecto o contradiga el handoff. Corre los comandos de verificación. Luego continúa con el siguiente paso.

El paso del diff es el que detecta un handoff desactualizado: si alguien hizo commit después de escribirlo, aparece aquí y no sorprende al nuevo agente más tarde.

## ¿Por qué no pegar la transcripción?

Una transcripción larga mezcla callejones sin salida con decisiones y gasta contexto en la nueva herramienta. Un `HANDOFF.md` corto guarda solo lo que el siguiente agente necesita y, como está en un commit, viaja con la rama.
