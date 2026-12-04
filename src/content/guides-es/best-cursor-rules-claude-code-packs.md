---
title: "Mejores packs de reglas para Cursor y Claude Code en 2026: gratis vs de pago"
description: "Listas gratis vs packs de pago de reglas de Cursor y CLAUDE.md/hooks: qué trae cada uno, cuánto cuesta, reembolsos y cómo elegir para tu stack. Precios revisados el 2026-12-03."
answer: "Empieza gratis con awesome-cursorrules (CC0, unas 41.000 estrellas en GitHub) o cursor.directory. Compra un pack solo si quieres un conjunto mantenido para tu stack o reglas que se hagan cumplir con hooks de Claude Code. Los packs de pago que verificamos en Gumroad el 2026-12-03 cuestan de $9 a $39 en un pago, con reembolsos de 14 o 30 días."
kits: [agent-config-hygiene-kit, one-source-of-truth, nextjs-supabase-cursor-rules, agent-secrets-safety-pack]
updated: "2026-12-03"
sources:
  - https://github.com/PatrickJS/awesome-cursorrules
  - https://cursor.directory/
  - https://cursor.com/docs/rules
  - https://code.claude.com/docs/en/hooks
faq:
  - q: "¿Alcanzan las reglas gratis de Cursor?"
    a: "Muchas veces sí. Las colecciones gratis son un buen punto de partida; revisa qué versión del framework asume cada archivo e instala pocas reglas acotadas con globs en vez de un montón."
  - q: "¿Qué agrega un pack de pago?"
    a: "En general, curaduría para un stack, reglas actualizadas a versiones actuales, guías de instalación y, en Claude Code, scripts de hooks y permisos que hacen cumplir las reglas en vez de solo sugerirlas."
  - q: "¿Un archivo de reglas garantiza que el agente lo cumpla?"
    a: "No. Los archivos de instrucciones son consejos que el modelo puede olvidar, sobre todo tras compactar el contexto. Los hooks y permisos de Claude Code los hace cumplir la herramienta; mantén tests, linters y CI igual."
  - q: "¿Hay algún pack en español?"
    a: "Rodrix Agent Kits publica cada kit y guía en inglés y en español. Entre los packs de pago que revisamos no encontramos otro con versión en español."
---
## Respuesta corta

Usa primero una lista gratis. Paga un pack solo si te ahorra tiempo real de configuración para **tu** stack, o si necesitas reglas que se **hagan cumplir** (hooks de Claude Code y `permissions.deny`) en vez de solo sugerirse. Esta página compara lo que pudimos verificar el 2026-12-03, incluidos nuestros kits. Es una guía de compra, no una venta agresiva.

## Opciones gratis

| Fuente | Qué trae | Costo | Ojo con |
|---|---|---|---|
| [awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) | Reglas `.mdc` de la comunidad para casi todos los frameworks; CC0; unas 41.200 estrellas (API de GitHub, 2026-12-03) | Gratis | Calidad y actualización variables; último push 2026-05-30 |
| [cursor.directory](https://cursor.directory/) | Reglas y plugins por framework | Gratis | Popular no significa adecuado para tu proyecto |
| [Documentación de reglas de Cursor](https://cursor.com/docs/rules) y `/create-rule` | El formato oficial y ejemplos | Gratis | Las reglas las escribes tú |
| [Kits gratis de Rodrix](../../kits/) | 7 kits MIT completos: reglas de Cursor, CLAUDE.md, AGENTS.md, una skill de code review y un flujo n8n; EN + ES | Gratis | Catálogo más chico que las grandes listas |

## Packs de pago comparados

Precios según cada página de Gumroad el 2026-12-03. Solo listamos páginas que cargaron y venden claramente reglas para agentes de IA. No compramos ni probamos los archivos de la competencia.

| Pack | Qué dice la ficha que incluye | Precio | Reembolso (según la ficha) |
|---|---|---|---|
| Retriever Dev, Cursor Rules Mega Pack | 30 reglas `.mdc` + 5 `.cursorrules` para más de 10 frameworks | $9+ (paga lo que quieras) | 30 días |
| Artem Islamov, Shipshape | Carpeta `.claude/` para Claude Code: comandos, subagentes, 10 hooks, 10 plantillas | $9 | no lo indica |
| VibeKit Lab, Cursor Rules Pack | 18 reglas `.mdc` (Next.js, TS, Python, Supabase, Unity, Godot) + AGENTS.md | $19 | 30 días |
| CoreCodify, Cursor Rules + AGENTS.md Pack | Reglas para Next.js 16 y Expo, AGENTS.md/CLAUDE.md, guía de 31 páginas | $24 | no lo indica |
| LCTR, Claude Code Developer Bundle | Skills, hooks, CLAUDE.md para 13 stacks, 8 subagentes | $24.99 | 14 días |
| Cairo Labs, Claude Code Power Kit | 14 plantillas CLAUDE.md, 11 hooks, 14 skills, 11 subagentes, banco de tests | $29 | 30 días |
| NyxTools, Complete Claude Code Kit | 20 plantillas CLAUDE.md, 20 hooks, más de 200 prompts | $39 | 14 días |

## Dónde encaja Rodrix (nuestros kits)

| Opción Rodrix | Qué es | Precio |
|---|---|---|
| [Kit de higiene de configuración](../../kits/agent-config-hygiene-kit/) | Pasa las reglas de CLAUDE.md que nunca deben romperse a hooks y permisos de Claude Code y deja el resto en un solo AGENTS.md; 8 archivos en EN + ES; los hooks pasaron 60/60 chequeos locales | $12 pago único |
| [All-Access Bundle](../../pricing/) | Los 4 kits de pago: Full-stack Pro, Agent Skills Pack, n8n Automation Pack y el kit de higiene ($58 por separado) | $29 pago único |
| [Kit Club](../../pricing/) | Todos los kits de pago más los nuevos | $7/mes |

**Lo bueno y lo malo, sin vueltas.** Los packs más grandes tienen más plantillas y subagentes que nosotros. Lo que ofrecemos a cambio: cada kit en inglés y español, vista previa gratis de cada archivo de pago antes de pagar, una nota fechada de "cómo se revisó" en cada kit y una biblioteca MIT gratis que puedes usar sin comprar nada. Reembolso: 14 días.

## Cómo elegir

1. **¿Un stack y una herramienta?** Empieza con una regla gratis y compra un pack enfocado solo si sigues corrigiendo los mismos errores.
2. **¿El agente ignora tu CLAUDE.md?** Es un problema de cumplimiento, no de redacción: pasa las reglas de nunca-jamás a hooks y `permissions.deny` (mira la [documentación de hooks de Claude Code](https://code.claude.com/docs/en/hooks)).
3. **¿Varios agentes (Cursor + Claude Code + Codex)?** Deja las reglas comunes en un solo AGENTS.md y haz que los demás apunten a él; el [kit Una sola fuente de verdad](../../kits/one-source-of-truth/) es gratis.
4. **Revisa antes de pagar:** vista previa real de los archivos, revisión fechada de la documentación, ventana de reembolso y una declaración clara de qué no se probó.
