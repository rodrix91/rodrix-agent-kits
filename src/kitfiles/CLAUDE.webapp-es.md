<!-- Vektor Agent Kits (vektor/kits) — plantilla de configuración probada -->
# CLAUDE.md — Proyecto web (equipo hispanohablante)

## Idioma
- Responde y explica en **español**. Código, nombres de variables, commits y comentarios en el código: en **inglés**.

## Antes de escribir código
1. Lee los archivos relacionados y resume en 2–3 líneas qué vas a cambiar.
2. Si la tarea es ambigua, haz como máximo 2 preguntas concretas; si no, propone un supuesto y decláralo.

## Comandos (ajusta a tu proyecto)
- Instalar: `npm install`
- Desarrollo: `npm run dev`
- Tests: `npm test`
- Lint: `npm run lint`
Ejecuta tests y lint antes de decir que terminaste. Si algo falla, muéstralo; no lo ocultes.

## Reglas
- Cambios pequeños y enfocados; no reescribas archivos completos si basta con unas líneas.
- No agregues dependencias nuevas sin explicar por qué y sin alternativa nativa.
- Nunca pongas claves, tokens ni `.env` en el código o en commits.
- Valida toda entrada del usuario en el servidor.
- Textos visibles para el usuario: usa el sistema de i18n del proyecto, no los escribas "a mano" en los componentes.
- Accesibilidad: cada `img` con `alt`, botones con texto o `aria-label`, contraste AA.

## Al terminar
Entrega: (1) qué cambiaste, (2) cómo probarlo, (3) riesgos o pendientes. Formato breve con viñetas.

<!-- Vektor Agent Kits · Paid upgrades (EN / ES)
EN: Next step -> Agent config hygiene kit ($12, Whop — turns CLAUDE.md rules into enforced hooks, EN + ES): https://whop.com/checkout/ch_Mctcnvq9w99aVix/
    All-Access Bundle ($29 one-time vs $58 separately, save $29): https://whop.com/checkout/ch_Br2QnQHWX7WLNkq/
    Kit Club ($7/mo, all bundles + updates): https://rodrix91.gumroad.com/l/kit-club | https://whop.com/checkout/ch_0clnYxT9fWpgEeV/
ES: Siguiente paso -> Kit de higiene de configuración ($12, Whop — convierte reglas de CLAUDE.md en hooks que se cumplen, EN + ES): https://whop.com/checkout/ch_Mctcnvq9w99aVix/
    All-Access Bundle ($29 pago único vs $58 por separado, ahorras $29): https://whop.com/checkout/ch_Br2QnQHWX7WLNkq/
    Kit Club ($7/mes, todos los bundles + updates): https://rodrix91.gumroad.com/l/kit-club | https://whop.com/checkout/ch_0clnYxT9fWpgEeV/
-->
