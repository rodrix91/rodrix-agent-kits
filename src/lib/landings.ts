import type { OfferId } from './offers';

export interface LandingFaq {
  q: string;
  a: string;
}

export interface LandingComparisonRow {
  criterion: string;
  other: string;
  vektor: string;
}

export interface LandingLocale {
  title: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  problemTitle: string;
  problemPoints: string[];
  comparisonTitle: string;
  otherCol: string;
  vektorCol: string;
  rows: LandingComparisonRow[];
  snippetTitle: string;
  snippetCaption: string;
  snippetCode: string;
  faq: LandingFaq[];
  ctaHeadline: string;
  ctaSub: string;
}

export interface LandingPageDef {
  slug: string;
  freeKitSlug: string;
  paidOfferId: OfferId;
  en: LandingLocale;
  es: LandingLocale;
}

export const LANDING_PAGES: LandingPageDef[] = [
  {
    slug: 'vektor-vs-github-cursor-rules',
    freeKitSlug: 'nextjs-supabase-cursor-rules',
    paidOfferId: 'fullstack-pro-bundle',
    en: {
      title: 'Vektor vs Outdated Cursor Rules on GitHub',
      metaTitle: 'Vektor vs Outdated Cursor Rules on GitHub — Tested .mdc Kits',
      description: 'Compare unmaintained public Cursor rule repos against Vektor Agent Kits: scoped .mdc frontmatter, current Next.js 15 & @supabase/ssr APIs, and enforced hooks.',
      eyebrow: 'Honest comparison · Cursor rules',
      h1: 'Vektor vs outdated Cursor rules on GitHub',
      lead: 'Public rule repositories are a great starting point, but many files still use legacy .cursorrules syntax, deprecated packages like @supabase/auth-helpers, or 500-line prompts that agents ignore.',
      problemTitle: 'What goes wrong with stale public rule files',
      problemPoints: [
        'Deprecated APIs get re-introduced on every edit (e.g. @supabase/auth-helpers instead of @supabase/ssr, or Pages Router patterns in App Router apps).',
        'Single monolithic .cursorrules files load on every prompt, burning context tokens and diluting attention on critical rules.',
        'Zero enforcement: a prose sentence saying "never read .env" does not stop a tool call; only .cursorignore and settings.json deny lists do.',
      ],
      comparisonTitle: 'Category comparison: typical public rule dumps vs Vektor Agent Kits',
      otherCol: 'Typical unmaintained GitHub rule dumps',
      vektorCol: 'Vektor Agent Kits',
      rows: [
        { criterion: 'Format & scoping', other: 'Often legacy .cursorrules or alwaysApply: true everywhere', vektor: 'Scoped .cursor/rules/*.mdc with globs + AGENTS.md single source' },
        { criterion: 'API freshness', other: 'Mixed versions; frequently cites deprecated packages', vektor: 'Version-pinned (Next.js 15, @supabase/ssr, Godot 4, Python 3.12) with check date' },
        { criterion: 'Verification', other: 'Usually untested prose copied across repos', vektor: 'Tested against official docs; paid kits include 60 hook tests & pgTAP RLS tests' },
        { criterion: 'Enforcement', other: 'Advice only (text prompt)', vektor: 'Executable PreToolUse, Stop and SessionStart hooks + .cursorignore / deny lists' },
        { criterion: 'Language', other: 'Mostly English-only', vektor: 'Bilingual EN + ES from day one' },
      ],
      snippetTitle: 'Real scoped .mdc header from our free Next.js 15 + Supabase kit',
      snippetCaption: 'Scoped by globs so it only loads when editing App Router, lib, middleware, or SQL files.',
      snippetCode: [
        '---',
        'description: Next.js 15 App Router + Supabase (SSR) conventions',
        'globs: ["app/**/*.{ts,tsx}", "lib/**/*.ts", "middleware.ts", "supabase/**/*.sql"]',
        'alwaysApply: false',
        '---',
        '# Next.js 15 + Supabase rules',
        '- Auth/data via @supabase/ssr (NOT deprecated @supabase/auth-helpers-nextjs).',
        '- Never expose SUPABASE_SERVICE_ROLE_KEY in client code.',
      ].join('\n'),
      faq: [
        { q: 'Are Vektor free kits really MIT-licensed?', a: 'Yes. All 9 free kits are MIT-licensed and free for personal and commercial client work.' },
        { q: 'What is in the paid Full-stack Pro bundle ($19)?', a: 'Multi-tenant Supabase RLS rules with real pgTAP policy tests, Next.js 15 production rules, and the cross-agent HANDOFF.md kit.' },
        { q: 'Can I audit my existing .cursorrules file first?', a: 'Yes — run our free browser-only 20-rule Auditor below. Nothing you paste ever leaves your browser.' },
      ],
      ctaHeadline: 'Start with the free Next.js + Supabase kit, or upgrade to enforced RLS + tests',
      ctaSub: 'Inspect the free file first, audit your current rules, or grab Full-stack Pro ($19) / All-Access ($29). 14-day full refund.',
    },
    es: {
      title: 'Vektor vs reglas de Cursor desactualizadas en GitHub',
      metaTitle: 'Vektor vs reglas de Cursor desactualizadas en GitHub — Kits .mdc probados',
      description: 'Compara repositorios públicos sin mantenimiento frente a Vektor Agent Kits: frontmatter .mdc por ruta, APIs actuales de Next.js 15 y @supabase/ssr, y hooks ejecutables.',
      eyebrow: 'Comparativa transparente · Reglas de Cursor',
      h1: 'Vektor vs reglas de Cursor desactualizadas en GitHub',
      lead: 'Los repositorios públicos de reglas sirven para empezar, pero muchos archivos siguen con sintaxis .cursorrules antigua, paquetes deprecados como @supabase/auth-helpers o prompts de 500 líneas que el agente ignora.',
      problemTitle: 'Qué falla con las reglas públicas sin mantenimiento',
      problemPoints: [
        'Reintroducen APIs obsoletas en cada edición (por ejemplo, @supabase/auth-helpers en vez de @supabase/ssr o patrones de Pages Router en App Router).',
        'Un único archivo .cursorrules monolítico se carga en cada turno, desperdiciando tokens y diluyendo las reglas críticas.',
        'Cero cumplimiento real: escribir "nunca leas .env" no bloquea una llamada de herramienta; solo lo hacen .cursorignore y permissions.deny.',
      ],
      comparisonTitle: 'Comparativa por categoría: colecciones públicas sin mantenimiento vs Vektor',
      otherCol: 'Colecciones públicas sin mantenimiento en GitHub',
      vektorCol: 'Vektor Agent Kits',
      rows: [
        { criterion: 'Formato y alcance', other: 'Suelen usar .cursorrules antiguo o alwaysApply: true global', vektor: '.cursor/rules/*.mdc con globs por ruta + AGENTS.md como fuente única' },
        { criterion: 'APIs vigentes', other: 'Versiones mezcladas y paquetes deprecados', vektor: 'Versiones fijadas (Next.js 15, @supabase/ssr, Godot 4, Python 3.12) con fecha de revisión' },
        { criterion: 'Verificación', other: 'Prosa sin pruebas copiada entre repos', vektor: 'Contrastado con docs oficiales; kits pagos incluyen 60 tests de hooks y tests pgTAP' },
        { criterion: 'Cumplimiento', other: 'Solo consejos en texto', vektor: 'Hooks ejecutables PreToolUse, Stop y SessionStart + .cursorignore / listas deny' },
        { criterion: 'Idioma', other: 'Casi siempre solo inglés', vektor: 'Bilingüe EN + ES desde el primer día' },
      ],
      snippetTitle: 'Encabezado .mdc real de nuestro kit gratis de Next.js 15 + Supabase',
      snippetCaption: 'Limitado con globs para cargarse solo al editar App Router, lib, middleware o SQL.',
      snippetCode: [
        '---',
        'description: Next.js 15 App Router + Supabase (SSR) conventions',
        'globs: ["app/**/*.{ts,tsx}", "lib/**/*.ts", "middleware.ts", "supabase/**/*.sql"]',
        'alwaysApply: false',
        '---',
        '# Next.js 15 + Supabase rules',
        '- Auth/data via @supabase/ssr (NOT deprecated @supabase/auth-helpers-nextjs).',
        '- Never expose SUPABASE_SERVICE_ROLE_KEY in client code.',
      ].join('\n'),
      faq: [
        { q: '¿Los kits gratis de Vektor son realmente MIT?', a: 'Sí. Los 9 kits gratis tienen licencia MIT y sirven para proyectos personales y comerciales con clientes.' },
        { q: '¿Qué incluye Full-stack Pro ($19)?', a: 'Reglas RLS multi-tenant de Supabase con tests pgTAP reales, reglas de Next.js 15 y el kit HANDOFF.md entre agentes.' },
        { q: '¿Puedo auditar mi .cursorrules actual antes de comprar?', a: 'Sí: usa nuestro Auditor gratuito de 20 reglas en el navegador. Nada de lo que pegues sale de tu equipo.' },
      ],
      ctaHeadline: 'Empieza con el kit gratis de Next.js + Supabase o pasa a RLS probado con tests',
      ctaSub: 'Revisa el archivo gratis, audita tus reglas actuales o lleva Full-stack Pro ($19) / All-Access ($29). Reembolso en 14 días.',
    },
  },
  {
    slug: 'vektor-vs-mega-n8n-packs',
    freeKitSlug: 'agent-secrets-safety-pack',
    paidOfferId: 'n8n-automation-pack',
    en: {
      title: 'Vektor vs Untested Mega n8n Workflow Packs',
      metaTitle: 'Vektor vs Untested Mega n8n Workflow Packs (5 Tested Flows vs 6,000+ Dumps)',
      description: 'Why 5 clean, importable n8n workflows with input validation and Error Trigger handlers beat massive packs of thousands of untested JSON dumps.',
      eyebrow: 'Honest comparison · n8n automation',
      h1: 'Vektor vs untested mega n8n workflow packs',
      lead: 'Bulk packs advertising 2,000 to 6,000+ n8n JSON files look impressive on a sales page, until you spend hours fixing broken node versions, missing credential placeholders, and silent webhook failures.',
      problemTitle: 'Hidden costs of bulk untested workflow dumps',
      problemPoints: [
        'Outdated node schemas fail to import cleanly or throw runtime errors on current n8n releases.',
        'Missing input validation and deduplication on webhook triggers cause duplicate CRM rows and spam floods.',
        'No Error Trigger branch means failed leads disappear silently without alerting your team.',
      ],
      comparisonTitle: 'Category comparison: bulk untested JSON dumps vs Vektor n8n Automation Pack',
      otherCol: 'Bulk untested mega-packs (1,000–6,000+ JSONs)',
      vektorCol: 'Vektor n8n Automation Pack ($15)',
      rows: [
        { criterion: 'Scope', other: 'Thousands of scraped or auto-generated templates', vektor: '5 focused, production-oriented lead & ops workflows' },
        { criterion: 'Importability', other: 'Frequent deprecated nodes and broken connections', vektor: 'Clean n8n JSON structure with documented node wiring' },
        { criterion: 'Secret safety', other: 'Inconsistent placeholders; easy to leak tokens', vektor: 'Credential-only references; zero hardcoded keys' },
        { criterion: 'Error handling', other: 'Usually omitted', vektor: 'Validation, deduplication and explicit error branches' },
        { criterion: 'Documentation', other: 'Little or none', vektor: 'Clear EN + ES setup notes and paired agent rules' },
      ],
      snippetTitle: 'Webhook validation guardrail from our n8n rules',
      snippetCaption: 'Pair your n8n JSON workflows with explicit agent guardrails so AI edits never leak credentials or drop validation.',
      snippetCode: [
        '## Never (n8n workflows)',
        '- Never hardcode API keys in HTTP Request or Code nodes — use n8n Credentials.',
        '- Never activate a webhook without payload validation + auth header check.',
        '- Never deploy a lead flow without an Error Trigger alert branch.',
      ].join('\n'),
      faq: [
        { q: 'How many workflows are in the n8n Automation Pack ($15)?', a: '5 importable n8n JSON workflows focused on lead capture, validation, routing and operational alerts, with EN + ES setup notes.' },
        { q: 'Can I use these workflows for client automations?', a: 'Yes. Paid Vektor kits allow personal and commercial client project use (not reselling the raw pack itself).' },
        { q: 'What if a workflow does not fit my setup?', a: 'Every paid kit has a 14-day full refund policy — just email us within 14 days.' },
      ],
      ctaHeadline: 'Ship 5 clean n8n workflows instead of debugging 6,000 broken ones',
      ctaSub: 'Get the n8n Automation Pack ($15) or include it inside All-Access ($29, all 4 paid bundles). 14-day full refund.',
    },
    es: {
      title: 'Vektor vs paquetes masivos de flujos n8n sin probar',
      metaTitle: 'Vektor vs paquetes masivos de flujos n8n sin probar (5 flujos probados)',
      description: 'Por qué 5 flujos n8n importables con validación de entrada y manejo de errores superan a paquetes masivos de miles de JSON sin probar.',
      eyebrow: 'Comparativa transparente · Automatización n8n',
      h1: 'Vektor vs paquetes masivos de flujos n8n sin probar',
      lead: 'Los paquetes masivos que anuncian 2.000 o 6.000+ flujos JSON de n8n se ven enormes, hasta que pierdes horas arreglando nodos obsoletos, credenciales rotas y webhooks que fallan en silencio.',
      problemTitle: 'El costo oculto de los paquetes masivos sin probar',
      problemPoints: [
        'Esquemas de nodos viejos fallan al importar o lanzan errores en versiones actuales de n8n.',
        'Webhooks sin validación ni deduplicación generan leads duplicados y ruido en el CRM.',
        'Sin rama Error Trigger, los fallos pasan desapercibidos y pierdes contactos reales.',
      ],
      comparisonTitle: 'Comparativa por categoría: mega-packs sin probar vs Vektor n8n Pack',
      otherCol: 'Mega-packs sin probar (1.000–6.000+ JSONs)',
      vektorCol: 'Vektor n8n Automation Pack ($15)',
      rows: [
        { criterion: 'Enfoque', other: 'Miles de plantillas raspadas o generadas en masa', vektor: '5 flujos concretos de captura de leads y operaciones' },
        { criterion: 'Importación', other: 'Nodos deprecados y conexiones rotas frecuentes', vektor: 'JSON limpio de n8n con cableado documentado' },
        { criterion: 'Seguridad', other: 'Placeholders inconsistentes; riesgo de filtrar tokens', vektor: 'Solo referencias a Credentials de n8n; cero claves embebidas' },
        { criterion: 'Manejo de errores', other: 'Casi siempre ausente', vektor: 'Validación, deduplicación y ramas explícitas de error' },
        { criterion: 'Documentación', other: 'Mínima o inexistente', vektor: 'Guía clara en EN + ES y reglas para agentes' },
      ],
      snippetTitle: 'Reglas de seguridad para flujos n8n',
      snippetCaption: 'Combina los JSON importables con reglas explícitas para que tus agentes nunca filtren credenciales ni quiten validaciones.',
      snippetCode: [
        '## Nunca (flujos n8n)',
        '- Nunca pongas API keys en nodos HTTP Request o Code — usa n8n Credentials.',
        '- Nunca actives un webhook sin validación de payload y header de autenticación.',
        '- Nunca despliegues un flujo de leads sin rama de alerta en Error Trigger.',
      ].join('\n'),
      faq: [
        { q: '¿Cuántos flujos incluye el n8n Automation Pack ($15)?', a: '5 flujos JSON importables de captura de leads, validación, ruteo y alertas operativas, con notas en EN y ES.' },
        { q: '¿Puedo usarlos en automatizaciones para clientes?', a: 'Sí. La licencia comercial permite uso en proyectos propios y de clientes (sin revender el pack crudo).' },
        { q: '¿Qué pasa si no se adapta a mi flujo?', a: 'Todos los kits pagos tienen reembolso completo en 14 días por correo.' },
      ],
      ctaHeadline: 'Implementa 5 flujos n8n limpios en lugar de depurar 6.000 rotos',
      ctaSub: 'Lleva el n8n Automation Pack ($15) o inclúyelo en All-Access ($29, los 4 packs pagos). Reembolso en 14 días.',
    },
  },
  {
    slug: 'claude-code-hooks-block-rm-rf',
    freeKitSlug: 'agent-setup-audit-checklist',
    paidOfferId: 'agent-config-hygiene-kit',
    en: {
      title: 'Claude Code Hooks to Block rm -rf and .env Reads',
      metaTitle: 'Claude Code Hooks to Block rm -rf, Force-Push & .env Reads',
      description: 'Turn CLAUDE.md advice into enforced Claude Code hooks: PreToolUse Bash exit 2 for rm -rf/force-push, permissions.deny for .env, and Stop hook test gates.',
      eyebrow: 'Enforcement · Claude Code hooks',
      h1: 'Claude Code hooks to block rm -rf and .env reads',
      lead: 'Writing "never run rm -rf" or "never read .env" in CLAUDE.md is advice — under long context or compaction, agents still ignore prose. Claude Code hooks and permissions.deny enforce those rules deterministically.',
      problemTitle: 'Why prose rules fail when you need them most',
      problemPoints: [
        'Context compaction drops middle-of-file instructions right before a risky refactor or shell command.',
        'A single unguarded Bash call can wipe untracked files (rm -rf) or rewrite shared history (git push --force).',
        'Agents frequently claim "done" while tests are red unless a Stop hook verifies exit code 0.',
      ],
      comparisonTitle: 'Prose-only CLAUDE.md vs enforced Vektor Agent Config Hygiene Kit',
      otherCol: 'Prose-only CLAUDE.md / AGENTS.md',
      vektorCol: 'Vektor Agent Config Hygiene Kit ($12)',
      rows: [
        { criterion: 'Destructive Bash', other: 'Agent asked nicely not to run rm -rf', vektor: 'PreToolUse Bash hook exits with code 2 to block rm -rf & force-push' },
        { criterion: '.env protection', other: 'Text warning in markdown', vektor: '.claude/settings.json permissions.deny + .cursorignore' },
        { criterion: 'Green tests before done', other: 'Relies on agent honesty', vektor: 'Stop hook blocks completion while tests fail (with loop guard)' },
        { criterion: 'Context compaction', other: 'Core rules fade after long sessions', vektor: 'SessionStart compact hook re-injects must-keep rules' },
        { criterion: 'Verification', other: 'Unverified', vektor: '60-case automated test suite verifying allow/block edge cases' },
      ],
      snippetTitle: 'How the PreToolUse Bash hook blocks destructive commands',
      snippetCaption: 'Claude Code cancels the tool call whenever a PreToolUse hook exits with status 2.',
      snippetCode: [
        '# .claude/hooks/block-dangerous-bash.sh (excerpt)',
        'cmd=$(jq -r ".tool_input.command // empty")',
        'if echo "$cmd" | grep -Eiq "(rm[[:space:]]+-[a-z]*r[a-z]*f|git[[:space:]]+push[[:space:]].*(--force|-f))"; then',
        '  echo "Blocked destructive command by Vektor PreToolUse hook" >&2',
        '  exit 2',
        'fi',
      ].join('\n'),
      faq: [
        { q: 'What dependencies do the hook scripts require?', a: 'Standard bash and jq. Zero npm runtime dependencies, zero external API calls.' },
        { q: 'Does it work with Cursor and Codex too?', a: 'The kit includes AGENTS.md/CLAUDE.md single-source templates and .cursorignore for Cursor/Codex, plus the 3 executable hooks and settings.json for Claude Code.' },
        { q: 'How are the hooks tested?', a: 'The kit ships with a 60-case test suite covering destructive commands, safe commands, Stop hook loop prevention, and compaction.' },
      ],
      ctaHeadline: 'Enforce your guardrails with tested hooks instead of hoping the model remembers',
      ctaSub: 'Audit your current CLAUDE.md for free, grab the 20-check free checklist, or get the Agent Config Hygiene Kit ($12 on Whop). 14-day refund.',
    },
    es: {
      title: 'Hooks de Claude Code para bloquear rm -rf y lecturas de .env',
      metaTitle: 'Hooks de Claude Code para bloquear rm -rf, force-push y lecturas de .env',
      description: 'Convierte consejos de CLAUDE.md en hooks ejecutables de Claude Code: PreToolUse Bash con exit 2, permissions.deny para .env y hook Stop con tests.',
      eyebrow: 'Cumplimiento real · Hooks de Claude Code',
      h1: 'Hooks de Claude Code para bloquear rm -rf y lecturas de .env',
      lead: 'Escribir "nunca ejecutes rm -rf" o "no leas .env" en CLAUDE.md es solo un consejo: tras sesiones largas o compactación, el agente puede ignorarlo. Los hooks de Claude Code y permissions.deny lo bloquean de forma determinista.',
      problemTitle: 'Por qué las reglas en prosa fallan en el peor momento',
      problemPoints: [
        'La compactación de contexto diluye las instrucciones intermedias justo antes de un comando riesgoso.',
        'Un solo comando Bash sin filtro puede borrar archivos no versionados (rm -rf) o sobrescribir historia compartida (git push --force).',
        'Sin un hook Stop, el agente puede declarar "listo" aunque la suite de tests esté en rojo.',
      ],
      comparisonTitle: 'CLAUDE.md solo en prosa vs Kit de higiene de configuración Vektor',
      otherCol: 'Solo prosa en CLAUDE.md / AGENTS.md',
      vektorCol: 'Kit de higiene de configuración ($12)',
      rows: [
        { criterion: 'Bash destructivo', other: 'Se le pide por favor no usar rm -rf', vektor: 'Hook PreToolUse en Bash sale con código 2 ante rm -rf y force-push' },
        { criterion: 'Protección de .env', other: 'Advertencia en markdown', vektor: 'permissions.deny en .claude/settings.json + .cursorignore' },
        { criterion: 'Tests en verde', other: 'Depende de que el agente recuerde correrlos', vektor: 'Hook Stop bloquea el cierre si fallan tests (sin bucles infinitos)' },
        { criterion: 'Compactación', other: 'Las reglas críticas se pierden en sesiones largas', vektor: 'Hook SessionStart compact reinyecta las reglas esenciales' },
        { criterion: 'Verificación', other: 'Sin pruebas', vektor: 'Suite automática de 60 casos probando bloqueos y permisos' },
      ],
      snippetTitle: 'Cómo bloquea comandos destructivos el hook PreToolUse',
      snippetCaption: 'Claude Code cancela la ejecución de la herramienta cuando un hook PreToolUse termina con código 2.',
      snippetCode: [
        '# .claude/hooks/block-dangerous-bash.sh (extracto)',
        'cmd=$(jq -r ".tool_input.command // empty")',
        'if echo "$cmd" | grep -Eiq "(rm[[:space:]]+-[a-z]*r[a-z]*f|git[[:space:]]+push[[:space:]].*(--force|-f))"; then',
        '  echo "Blocked destructive command by Vektor PreToolUse hook" >&2',
        '  exit 2',
        'fi',
      ].join('\n'),
      faq: [
        { q: '¿Qué dependencias necesitan los scripts?', a: 'Solo bash estándar y jq. Cero dependencias npm ocultas y cero llamadas externas.' },
        { q: '¿Sirve también con Cursor y Codex?', a: 'Incluye plantillas AGENTS.md/CLAUDE.md de fuente única y .cursorignore para Cursor/Codex, más los 3 hooks ejecutables y settings.json para Claude Code.' },
        { q: '¿Cómo están probados los hooks?', a: 'Incluye una suite de 60 casos de prueba que valida comandos peligrosos, comandos seguros, prevención de bucle en Stop y compactación.' },
      ],
      ctaHeadline: 'Aplica tus guardrails con hooks probados en vez de confiar en la memoria del modelo',
      ctaSub: 'Audita gratis tu CLAUDE.md, descarga la checklist de 20 chequeos o lleva el Kit de higiene ($12 en Whop). Reembolso en 14 días.',
    },
  },
  {
    slug: 'supabase-rls-rules-for-ai-agents',
    freeKitSlug: 'nextjs-supabase-cursor-rules',
    paidOfferId: 'fullstack-pro-bundle',
    en: {
      title: 'Supabase RLS Rules for AI Coding Agents',
      metaTitle: 'Supabase RLS Rules for AI Coding Agents — Multi-Tenant Isolation & pgTAP Tests',
      description: 'Stop AI coding agents from shipping tables without Row Level Security or leaking service_role keys. Tested RLS rules + pgTAP policy tests for Next.js + Supabase.',
      eyebrow: 'Security · Supabase RLS + AI agents',
      h1: 'Supabase RLS rules for AI coding agents',
      lead: 'AI coding agents are fast at generating Supabase migrations and server actions — and equally fast at forgetting ENABLE ROW LEVEL SECURITY, writing overly broad USING (true) policies, or reaching for the service_role key to silence an auth error.',
      problemTitle: 'Common Supabase security bugs introduced by AI agents',
      problemPoints: [
        'New tables created in migrations without ENABLE ROW LEVEL SECURITY leave rows readable via the anon key.',
        'Agents fix a permission error by swapping the user client for SUPABASE_SERVICE_ROLE_KEY, silently bypassing RLS.',
        'Missing WITH CHECK clauses on INSERT/UPDATE allow a logged-in user to write rows into another tenant_id.',
      ],
      comparisonTitle: 'Default AI code generation vs Vektor Full-stack Pro RLS rules',
      otherCol: 'Unconstrained AI agent on Supabase',
      vektorCol: 'Vektor Full-stack Pro ($19)',
      rows: [
        { criterion: 'RLS coverage', other: 'Frequently omitted on new tables', vektor: 'Explicit rule: every public table requires RLS + SELECT/INSERT/UPDATE/DELETE policies' },
        { criterion: 'Multi-tenant isolation', other: 'Often uses USING (true) or forgets WITH CHECK', vektor: 'Tenant-scoped USING + WITH CHECK patterns using auth.uid()' },
        { criterion: 'Policy verification', other: 'Manual guesswork in dashboard', vektor: 'Real pgTAP SQL test suite proving cross-tenant access is denied' },
        { criterion: 'Auth SDK', other: 'Often falls back to deprecated @supabase/auth-helpers', vektor: 'Pinned to @supabase/ssr with Next.js 15 App Router patterns' },
        { criterion: 'Handoff', other: 'Migration notes lost between sessions', vektor: 'Includes HANDOFF.md kit for multi-session work' },
      ],
      snippetTitle: 'RLS invariant enforced in our Supabase rules',
      snippetCaption: 'Every policy is verified with pgTAP against both an authorized tenant user and an unauthorized tenant user.',
      snippetCode: [
        '-- Every multi-tenant table must enable RLS and check both USING and WITH CHECK',
        'ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;',
        'CREATE POLICY "tenant_isolation_select" ON public.projects',
        '  FOR SELECT TO authenticated',
        '  USING (org_id IN (SELECT org_id FROM public.memberships WHERE user_id = (SELECT auth.uid())));',
      ].join('\n'),
      faq: [
        { q: 'Does Full-stack Pro include real pgTAP tests?', a: 'Yes. It includes runnable pgTAP policy tests verifying that tenant A cannot read or mutate tenant B rows.' },
        { q: 'Which AI tools can use these rules?', a: 'Cursor (.mdc), Claude Code (CLAUDE.md), Codex (AGENTS.md), and Windsurf.' },
        { q: 'Is there a free starter version?', a: 'Yes — our Next.js 15 + Supabase Cursor Rules kit is 100% free under MIT, and you can also generate a custom base file with our Stack Generator.' },
      ],
      ctaHeadline: 'Keep RLS airtight while shipping fast with AI agents',
      ctaSub: 'Try the free Next.js + Supabase kit, audit your repo rules, or get Full-stack Pro ($19) / All-Access ($29). 14-day full refund.',
    },
    es: {
      title: 'Reglas RLS de Supabase para agentes de código con IA',
      metaTitle: 'Reglas RLS de Supabase para agentes de IA — Aislamiento multi-tenant y pgTAP',
      description: 'Evita que tus agentes de IA publiquen tablas sin Row Level Security o expongan service_role. Reglas RLS probadas + tests pgTAP para Next.js y Supabase.',
      eyebrow: 'Seguridad · Supabase RLS + agentes de IA',
      h1: 'Reglas RLS de Supabase para agentes de código con IA',
      lead: 'Los agentes de IA crean migraciones y server actions de Supabase muy rápido, pero con la misma facilidad olvidan ENABLE ROW LEVEL SECURITY, escriben USING (true) o recurren a service_role para "arreglar" un error de permisos.',
      problemTitle: 'Fallos frecuentes de seguridad en Supabase generados por agentes',
      problemPoints: [
        'Tablas nuevas sin ENABLE ROW LEVEL SECURITY quedan expuestas a lectura con la clave anon.',
        'Ante un error de permisos, el agente cambia el cliente autenticado por SUPABASE_SERVICE_ROLE_KEY y se salta RLS en silencio.',
        'Falta de cláusulas WITH CHECK en INSERT/UPDATE permite insertar registros en otro tenant_id.',
      ],
      comparisonTitle: 'Generación sin reglas vs Vektor Full-stack Pro',
      otherCol: 'Agente sin reglas específicas de Supabase',
      vektorCol: 'Vektor Full-stack Pro ($19)',
      rows: [
        { criterion: 'Cobertura RLS', other: 'Suele omitirse en tablas nuevas', vektor: 'Regla explícita: toda tabla pública lleva RLS + políticas SELECT/INSERT/UPDATE/DELETE' },
        { criterion: 'Aislamiento multi-tenant', other: 'Usa USING (true) o olvida WITH CHECK', vektor: 'Patrones USING + WITH CHECK por tenant con auth.uid()' },
        { criterion: 'Verificación', other: 'Pruebas manuales en el panel', vektor: 'Tests SQL pgTAP reales probando que otro tenant no puede leer ni escribir' },
        { criterion: 'SDK de Auth', other: 'Suele volver al deprecado @supabase/auth-helpers', vektor: 'Fijado a @supabase/ssr con patrones de Next.js 15 App Router' },
        { criterion: 'Traspaso', other: 'Notas de migración perdidas entre sesiones', vektor: 'Incluye el kit HANDOFF.md para trabajo entre sesiones' },
      ],
      snippetTitle: 'Invariante RLS de nuestras reglas de Supabase',
      snippetCaption: 'Cada política se valida con pgTAP tanto con un usuario autorizado como con un usuario de otro tenant.',
      snippetCode: [
        '-- Toda tabla multi-tenant debe activar RLS y validar USING y WITH CHECK',
        'ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;',
        'CREATE POLICY "tenant_isolation_select" ON public.projects',
        '  FOR SELECT TO authenticated',
        '  USING (org_id IN (SELECT org_id FROM public.memberships WHERE user_id = (SELECT auth.uid())));',
      ].join('\n'),
      faq: [
        { q: '¿Full-stack Pro incluye tests pgTAP reales?', a: 'Sí. Incluye tests pgTAP ejecutables que verifican que el tenant A no puede leer ni modificar filas del tenant B.' },
        { q: '¿Con qué herramientas de IA funciona?', a: 'Cursor (.mdc), Claude Code (CLAUDE.md), Codex (AGENTS.md) y Windsurf.' },
        { q: '¿Hay una versión gratuita para empezar?', a: 'Sí: nuestro kit de reglas Next.js 15 + Supabase es 100% gratis bajo licencia MIT, y también puedes usar el Generador de Stack.' },
      ],
      ctaHeadline: 'Mantén RLS hermético mientras construyes rápido con agentes de IA',
      ctaSub: 'Prueba el kit gratis de Next.js + Supabase, audita tus reglas o lleva Full-stack Pro ($19) / All-Access ($29). Reembolso en 14 días.',
    },
  },
  {
    slug: 'agents-md-template-for-teams',
    freeKitSlug: 'one-source-of-truth',
    paidOfferId: 'agent-config-hygiene-kit',
    en: {
      title: 'AGENTS.md Template for Engineering Teams',
      metaTitle: 'AGENTS.md Template for Engineering Teams — One Source for Cursor, Claude Code & Codex',
      description: 'Stop maintaining 3 drifting copies of AI rules. Use one AGENTS.md imported by CLAUDE.md (@AGENTS.md) and scoped Cursor .mdc files, backed by enforced hooks.',
      eyebrow: 'Team workflows · Single source of truth',
      h1: 'AGENTS.md template for engineering teams',
      lead: 'When half the team uses Cursor, some use Claude Code, and CI or reviews use Codex, duplicated rule files drift within two weeks. One canonical AGENTS.md keeps every agent aligned under 200 lines.',
      problemTitle: 'Why team AI configs drift apart',
      problemPoints: [
        'Updating CLAUDE.md without updating .cursor/rules/ causes contradictory package manager and test commands.',
        'Personal style preferences committed to the repo create noisy diffs and team friction.',
        'Monorepos exceed Codex 32 KiB combined limit when every package dumps rules into the root file.',
      ],
      comparisonTitle: 'Ad-hoc team configs vs Vektor single-source AGENTS.md setup',
      otherCol: 'Duplicated per-tool markdown files',
      vektorCol: 'Vektor One-Source + Hygiene setup',
      rows: [
        { criterion: 'Source of truth', other: 'Separate CLAUDE.md, .cursorrules, AGENTS.md', vektor: 'One AGENTS.md; CLAUDE.md imports @AGENTS.md; Cursor adds scoped .mdc' },
        { criterion: 'Size & token budget', other: 'Grows past 400 lines; agents ignore middle rules', vektor: 'Under 200 lines root + nested AGENTS.md per package' },
        { criterion: 'Personal prefs', other: 'Mixed into committed repo files', vektor: 'Isolated in ~/.claude/CLAUDE.md or CLAUDE.local.md' },
        { criterion: 'Rule hygiene', other: 'Dead rules accumulate forever', vektor: 'why:/added: YYYY-MM metadata + monthly prune cadence' },
        { criterion: 'Guardrails', other: 'Prose only', vektor: 'Optional Hygiene Kit ($12) enforces .env deny, Bash safety & Stop test gate' },
      ],
      snippetTitle: 'Single-source wiring: CLAUDE.md imports AGENTS.md',
      snippetCaption: 'One line in CLAUDE.md keeps Claude Code, Codex and Cursor reading the exact same shared rules.',
      snippetCode: [
        '# CLAUDE.md',
        '@AGENTS.md',
        '',
        '## Claude Code-specific notes',
        '- Destructive Bash commands and .env reads are enforced in .claude/settings.json.',
      ].join('\n'),
      faq: [
        { q: 'Is the One Source of Truth template free?', a: 'Yes — it is one of our 9 free MIT kits. Copy it directly or download all 9 kits in one ZIP.' },
        { q: 'How many developers can use a paid Vektor kit?', a: 'Paid kits cover personal and commercial team projects (no reselling or redistributing the kit itself).' },
        { q: 'How do we check our current AGENTS.md?', a: 'Paste it into our free local 20-rule Auditor below to see your 0–100 score and exact fixes.' },
      ],
      ctaHeadline: 'Unify Cursor, Claude Code and Codex in one clean AGENTS.md',
      ctaSub: 'Grab the free One Source of Truth kit, test your repo file in the Auditor, or upgrade to Hygiene Kit ($12) / All-Access ($29).',
    },
    es: {
      title: 'Plantilla AGENTS.md para equipos de ingeniería',
      metaTitle: 'Plantilla AGENTS.md para equipos — Una sola fuente para Cursor, Claude Code y Codex',
      description: 'Deja de mantener 3 copias desincronizadas de reglas de IA. Usa un único AGENTS.md importado desde CLAUDE.md (@AGENTS.md) y archivos .mdc acotados.',
      eyebrow: 'Equipos · Una sola fuente de verdad',
      h1: 'Plantilla AGENTS.md para equipos de ingeniería',
      lead: 'Cuando parte del equipo usa Cursor, otros usan Claude Code y otros Codex, duplicar archivos de reglas genera contradicciones en dos semanas. Un único AGENTS.md de menos de 200 líneas mantiene a todos los agentes alineados.',
      problemTitle: 'Por qué se desincronizan las reglas de IA en equipo',
      problemPoints: [
        'Actualizar CLAUDE.md sin tocar .cursor/rules/ produce comandos de tests y gestores de paquetes contradictorios.',
        'Commitear preferencias personales en el repo genera ruido y fricción en los PRs.',
        'En monorepos, volcar todo en la raíz supera el límite de 32 KiB de Codex.',
      ],
      comparisonTitle: 'Archivos duplicados vs configuración de fuente única Vektor',
      otherCol: 'Archivos markdown duplicados por herramienta',
      vektorCol: 'Fuente única Vektor + Kit de higiene',
      rows: [
        { criterion: 'Fuente de verdad', other: 'CLAUDE.md, .cursorrules y AGENTS.md separados', vektor: 'Un AGENTS.md; CLAUDE.md importa @AGENTS.md; Cursor usa .mdc acotados' },
        { criterion: 'Tamaño y tokens', other: 'Supera 400 líneas; los agentes ignoran el medio', vektor: 'Menos de 200 líneas en raíz + AGENTS.md anidados por paquete' },
        { criterion: 'Preferencias locales', other: 'Mezcladas en archivos commiteados', vektor: 'Separadas en ~/.claude/CLAUDE.md o CLAUDE.local.md' },
        { criterion: 'Higiene de reglas', other: 'Reglas viejas se acumulan sin poda', vektor: 'Metadatos why:/added: YYYY-MM + revisión mensual' },
        { criterion: 'Cumplimiento', other: 'Solo prosa', vektor: 'Kit de higiene ($12) aplica deny de .env, Bash seguro y Stop con tests' },
      ],
      snippetTitle: 'Conexión de fuente única: CLAUDE.md importa AGENTS.md',
      snippetCaption: 'Una sola línea en CLAUDE.md hace que Claude Code, Codex y Cursor lean las mismas reglas compartidas.',
      snippetCode: [
        '# CLAUDE.md',
        '@AGENTS.md',
        '',
        '## Notas específicas de Claude Code',
        '- Los comandos destructivos de Bash y lecturas de .env están bloqueados en .claude/settings.json.',
      ].join('\n'),
      faq: [
        { q: '¿La plantilla Una sola fuente de verdad es gratis?', a: 'Sí: es uno de nuestros 9 kits gratis con licencia MIT. Cópiala o descarga los 9 kits en un solo ZIP.' },
        { q: '¿Podemos usar los kits pagos en proyectos de equipo y clientes?', a: 'Sí: los kits pagos permiten uso en proyectos comerciales y de equipo (sin revender el kit en sí).' },
        { q: '¿Cómo revisamos nuestro AGENTS.md actual?', a: 'Pégalo en nuestro Auditor gratuito de 20 reglas para obtener tu puntaje 0–100 y qué corregir.' },
      ],
      ctaHeadline: 'Unifica Cursor, Claude Code y Codex en un único AGENTS.md limpio',
      ctaSub: 'Descarga gratis el kit Una sola fuente, audita tu archivo actual o sube al Kit de higiene ($12) / All-Access ($29).',
    },
  },
];

export const getLanding = (slug: string) => LANDING_PAGES.find((p) => p.slug === slug);
