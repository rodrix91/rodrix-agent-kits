---
title: "Reglas de Cursor para Next.js 16 (App Router): ejemplo .mdc para copiar"
description: "Un .cursor/rules/nextjs.mdc acotado para Next.js 16: APIs de request asíncronas, proxy.ts en lugar de middleware.ts, Server Components primero y validación en Server Actions. Revisado contra la guía de actualización a Next.js 16 el 2026-12-03."
answer: "Crea .cursor/rules/nextjs.mdc con globs para app/ y proxy.ts y alwaysApply en false, y anota lo que los modelos hacen mal: en Next.js 16 params, searchParams, cookies() y headers() solo funcionan de forma asíncrona, y middleware.ts pasa a llamarse proxy.ts. Agrega tu comando exacto de tests y mantén la regla corta y concreta."
kits: [nextjs-supabase-cursor-rules, supabase-rls-security-rules, one-source-of-truth]
updated: "2026-12-03"
sources:
  - https://nextjs.org/docs/app/guides/upgrading/version-16
  - https://nextjs.org/docs/app/api-reference/file-conventions/proxy
  - https://cursor.com/docs/rules
howto:
  name: "Cómo agregar reglas de Next.js a Cursor"
  steps:
    - name: "Crea el archivo de la regla"
      text: "Guarda la regla de abajo como .cursor/rules/nextjs.mdc (un .md en esa carpeta se ignora)."
    - name: "Acótala con globs"
      text: "Usa globs para app/**/*.tsx, app/**/*.ts y proxy.ts con alwaysApply: false, así solo se carga con archivos de Next.js."
    - name: "Cambia los comandos"
      text: "Pon tus comandos reales de tests, lint y typecheck en la regla."
    - name: "Verifica que se carga"
      text: "Abre un archivo dentro de app/ y pregúntale al agente qué reglas están activas."
faq:
  - q: "¿Sigo usando middleware.ts en Next.js 16?"
    a: "La convención middleware está obsoleta y se renombró a proxy (proxy.ts que exporta una función proxy), que corre en Node.js. Next.js indica mantener middleware solo si necesitas el runtime Edge."
  - q: "¿Por qué el agente escribe params.slug sin await?"
    a: "Los modelos aprendieron la API síncrona anterior. En Next.js 16 se eliminó el acceso síncrono a params, searchParams, cookies(), headers() y draftMode(), así que conviene decirlo en la regla."
  - q: "¿Sirve para Claude Code o Codex?"
    a: "El cuerpo de la regla es Markdown normal. Copia los puntos a AGENTS.md para que Codex, Claude Code (con @AGENTS.md) y Cursor los compartan."
---
## Regla para copiar: `.cursor/rules/nextjs.mdc`

```markdown
---
description: Convenciones de Next.js 16 App Router para este repo
globs: app/**/*.tsx, app/**/*.ts, proxy.ts
alwaysApply: false
---
# Reglas de Next.js 16

## Hechos (no contradecir)
- App Router. Server Components por defecto; "use client" solo para estado, efectos o APIs del navegador.
- params y searchParams son Promises: `const { slug } = await props.params`.
- cookies(), headers() y draftMode() son asíncronos: `const store = await cookies()`.
- La intercepción de requests va en proxy.ts exportando `proxy`, no en middleware.ts.
- Usa `npx next typegen` para los tipos PageProps / LayoutProps / RouteContext.

## Datos y mutaciones
- Trae datos en Server Components; pasa props serializables a los componentes cliente.
- Las mutaciones usan Server Actions; verifica la autenticación dentro de cada acción y valida la entrada con zod.

## "Listo" significa
- `pnpm lint && pnpm typecheck && pnpm test` pasan. Pega la salida.
- Si no estás seguro de una API, dilo y enlaza la documentación de Next.js en vez de adivinar.
```

## Por qué estas líneas

| Línea | Error que evita |
|---|---|
| params/cookies asíncronos | `params.slug` y `cookies()` síncrono fallan en Next.js 16 |
| proxy.ts | Los agentes siguen generando `middleware.ts` por ejemplos viejos |
| Auth dentro de las acciones | Las Server Actions son endpoints públicos; revisar en la página no alcanza |
| "Listo significa" | El agente dice que terminó sin correr nada |

## ¿También usas Supabase?

Las [reglas de Cursor para Next.js + Supabase](../../kits/nextjs-supabase-cursor-rules/) (gratis) suman `@supabase/ssr`, `getUser()` en el servidor y RLS en cada tabla. Ese kit se escribió para Next.js 15; en la 16 aplica las notas de proxy.ts y APIs asíncronas de arriba. Los patrones de Row Level Security con tests están en [Full-stack Pro](../../kits/supabase-rls-security-rules/).
