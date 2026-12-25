import type { OfferId } from './offers';

export type AuditCategory = 'security' | 'commands' | 'hygiene' | 'scope' | 'stack';
export type AuditBand = 'solid' | 'needs-work' | 'critical';

export interface BiText {
  en: string;
  es: string;
}

export interface AuditRuleDef {
  id: string;
  category: AuditCategory;
  weight: number;
  title: BiText;
  passMsg: BiText;
  failMsg: BiText;
  fix: BiText;
  freeKit: string;
  paidOffer: OfferId;
  check: (text: string) => boolean;
}

export interface AuditRuleResult {
  id: string;
  category: AuditCategory;
  weight: number;
  passed: boolean;
  title: BiText;
  message: BiText;
  fix: BiText;
  freeKit: string;
  paidOffer: OfferId;
}

export interface AuditReport {
  score: number;
  maxScore: number;
  passedCount: number;
  failedCount: number;
  band: AuditBand;
  lines: number;
  chars: number;
  estTokens: number;
  results: AuditRuleResult[];
}

const SECRET_RE = /(?:sk-[a-zA-Z0-9]{16,}|ghp_[a-zA-Z0-9]{20,}|github_pat_[a-zA-Z0-9_]{20,}|eyJhbGciOi[a-zA-Z0-9_-]{10,}|(?:api[_-]?key|service[_-]?role[_-]?key|secret[_-]?key|access[_-]?token)\s*[:=]\s*['"]?[a-zA-Z0-9_\-.]{12,}|\/(?:Users|home)\/[a-zA-Z0-9._-]+\/|C:\\Users\\[a-zA-Z0-9._-]+\\)/i;

const ENV_DENY_RE = /(?:\.env\b.*(?:never|deny|block|ignore|forbid|no\s+leer|nunca|prohib)|(?:never|deny|block|ignore|forbid|no\s+leer|nunca|prohib).*\.env\b|permissions\.deny|\.cursorignore)/is;

const DESTRUCTIVE_RE = /(?:rm\s+-rf|force[- ]push|git\s+push\s+(?:-f|--force)|drop\s+table|PreToolUse.*Bash|block-dangerous-bash)/i;

const ENFORCEMENT_RE = /(?:\.claude\/settings\.json|PreToolUse|PostToolUse|Stop\s+hook|SessionStart|\.cursorignore|enforced\s*:|permissions\.deny|exit\s+2)/i;

const VERSION_PIN_RE = /\b(?:next(?:\.js)?\s*1[3-6]|react\s*1[89]|node(?:\.js)?\s*(?:18|20|22|24)|python\s*3\.(?:1[0-4]|9)|typescript\s*5(?:\.\d)?|ts\s*5(?:\.\d)?|godot\s*4(?:\.\d)?|postgres(?:ql)?\s*1[4-8]|tailwind\s*(?:v?3|v?4)|astro\s*[4-7]|pnpm\s*[89]|go\s*1\.2\d|rust\s*1\.\d\d)\b/i;

const PKG_MGR_RE = /\b(?:pnpm|npm|yarn|bun|uv\s+run|uv\s+sync|poetry|pip|cargo|go\s+test|pytest|gradle|maven|dotnet)\b/i;

const TEST_CMD_RE = /(?:(?:pnpm|npm|yarn|bun)\s+(?:run\s+)?test\b|\b(?:vitest|jest|pytest|cargo\s+test|go\s+test|playwright\s+test|node\s+--test|pgtap|supabase\s+test\s+db|rspec|phpunit)\b)/i;

const BUILD_LINT_RE = /(?:(?:pnpm|npm|yarn|bun)\s+(?:run\s+)?(?:build|lint|typecheck|type-check|check)\b|\b(?:tsc\s+--noEmit|eslint|biome|ruff|mypy|flake8|prettier|astro\s+build|cargo\s+clippy|golangci-lint)\b)/i;

const DONE_RE = /(?:done\s+means|before\s+(?:finishing|claiming\s+done|saying\s+["']?done|committing)|never\s+say\s+["']?done|verify-before-done|stop\s+hook|tests?\s+(?:must\s+)?pass|green\s+tests?|listo\s+significa|antes\s+de\s+terminar|tests?\s+en\s+verde)/i;

const VAGUE_RE = /\b(?:clean\s+code|best\s+practices?|robust|idiomatic|high[- ]quality|elegant|scalable|production[- ]ready|maintainable|buenas\s+pr[aá]cticas|c[oó]digo\s+limpio|robusto|elegante)\b/gi;

const NEVER_LINE_RE = /^\s*(?:[-*]|\d+\.)\s*(?:never|do\s+not|don't|must\s+not|avoid|nunca|no\s+(?:uses?|leas?|ejecutes?|modifiques?|hagas?))\b/gim;

const STALE_API_RE = /(?:@supabase\/auth-helpers|openai\.ChatCompletion\.create|langchain\.llms\b|moment\.js|\bmoment\(|createMiddlewareClient|createClientComponentClient|legacy\s+\.cursorrules\s+only)/i;

const SSOT_RE = /(?:@AGENTS\.md|single\s+source\s+of\s+truth|one\s+source\s+of\s+truth|una\s+sola\s+fuente|^\s*(?:description|globs|paths)\s*:\s*\S)/im;

const PATH_SCOPE_RE = /(?:^\s*(?:globs|paths)\s*:\s*\S|nested\s+AGENTS\.md|\b(?:src|app|packages|apps|supabase|tests|scripts|components|lib)\/[a-zA-Z0-9_*.-]*)/im;

const HANDOFF_RE = /(?:HANDOFF\.md|handoff|session\s+summary|SessionStart|compact\b|relevo|traspaso|unfinished\s+work)/i;

const SECURITY_BOUNDARY_RE = /(?:row\s+level\s+security|\bRLS\b|service_role|auth\.uid\(\)|parameterized|prepared\s+statement|\bzod\b|\bpydantic\b|input\s+validation|SSRF|CSRF|sanitiz|validaci[oó]n\s+de\s+entrada)/i;

const METADATA_RE = /(?:202[4-9]-\d{2}|\bwhy\s*:|\bowner\s*:|review\s+(?:cadence|monthly|after)|revisi[oó]n\s+(?:mensual|peri[oó]dica)|added\s*:\s*202\d|last\s+checked|checked\s+on)/i;

function hasContradiction(text: string): boolean {
  const usesPnpm = /\b(?:always\s+use|use|usar|usa)\s+pnpm\b/i.test(text) || /\bnever\s+(?:use\s+)?npm\b/i.test(text);
  const usesNpmInstall = /\bnpm\s+(?:install|ci)\b/i.test(text) && !/(?:never|don't|do\s+not|not|no)\s+[^\n]*npm\s+(?:install|ci)/i.test(text);
  const usesYarnInstall = /\byarn\s+(?:install|add)\b/i.test(text) && !/(?:never|don't|do\s+not|not|no)\s+[^\n]*yarn/i.test(text);
  if (usesPnpm && (usesNpmInstall || usesYarnInstall)) return true;

  const noClient = /(?:never|avoid|do\s+not)\s+[^\n]*['"]use client['"]/i.test(text);
  const alwaysClient = /(?:always|every\s+component)[^\n]*['"]use client['"]/i.test(text);
  if (noClient && alwaysClient) return true;

  const noAny = /(?:never|forbid|no)\s+[^\n]*\bany\b/i.test(text);
  const allowAny = /\buse\s+any\s+(?:freely|whenever)\b/i.test(text);
  if (noAny && allowAny) return true;

  const noMock = /\bnever\s+mock\b/i.test(text);
  const mockAll = /\bmock\s+(?:all|every)\b/i.test(text);
  if (noMock && mockAll) return true;

  return false;
}

export const AUDIT_RULES: AuditRuleDef[] = [
  {
    id: 'no-leaked-secrets',
    category: 'security',
    weight: 5,
    title: { en: 'No hardcoded secrets or personal paths', es: 'Sin secretos ni rutas personales' },
    passMsg: { en: 'No tokens, API keys, or local user paths detected.', es: 'No se detectaron tokens, claves API ni rutas personales.' },
    failMsg: { en: 'Detected a secret-like token, key assignment, or personal machine path (/Users/, /home/, C:\\Users).', es: 'Se detectó un token, clave o ruta personal (/Users/, /home/, C:\\Users).' },
    fix: { en: 'Remove credentials and user-specific paths; reference env var names only.', es: 'Elimina credenciales y rutas locales; referencia solo nombres de variables de entorno.' },
    freeKit: 'agent-secrets-safety-pack',
    paidOffer: 'agent-config-hygiene-kit',
    check: (t) => t.trim().length > 0 && !SECRET_RE.test(t),
  },
  {
    id: 'env-deny-rule',
    category: 'security',
    weight: 5,
    title: { en: 'Blocks .env and secret file reads', es: 'Bloquea lectura de .env y secretos' },
    passMsg: { en: 'Explicitly restricts .env / secret access or sets deny/ignore rules.', es: 'Restringe explícitamente el acceso a .env o define reglas deny/ignore.' },
    failMsg: { en: 'No rule forbids reading .env files or configures .cursorignore / permissions.deny.', es: 'Ninguna regla prohíbe leer archivos .env ni configura .cursorignore / permissions.deny.' },
    fix: { en: 'Add a Never rule for .env and enforce it via .claude/settings.json permissions.deny + .cursorignore.', es: 'Añade una regla Nunca para .env y aplícala con permissions.deny en .claude/settings.json y .cursorignore.' },
    freeKit: 'agent-secrets-safety-pack',
    paidOffer: 'agent-config-hygiene-kit',
    check: (t) => ENV_DENY_RE.test(t),
  },
  {
    id: 'destructive-commands',
    category: 'security',
    weight: 5,
    title: { en: 'Blocks destructive shell commands', es: 'Bloquea comandos destructivos' },
    passMsg: { en: 'Explicitly guards against rm -rf, force-push, or destructive SQL.', es: 'Protege explícitamente contra rm -rf, force-push o SQL destructivo.' },
    failMsg: { en: 'Nothing forbids rm -rf, git push --force, or DROP TABLE.', es: 'Nada prohíbe rm -rf, git push --force ni DROP TABLE.' },
    fix: { en: 'Add a PreToolUse Bash hook that exits 2 on rm -rf and force-push.', es: 'Agrega un hook PreToolUse en Bash que salga con código 2 ante rm -rf y force-push.' },
    freeKit: 'agent-setup-audit-checklist',
    paidOffer: 'agent-config-hygiene-kit',
    check: (t) => DESTRUCTIVE_RE.test(t),
  },
  {
    id: 'enforcement-hooks',
    category: 'security',
    weight: 5,
    title: { en: 'Enforces critical rules with hooks/settings', es: 'Aplica reglas críticas con hooks/settings' },
    passMsg: { en: 'References real enforcement (settings.json, hooks, .cursorignore, or enforced tags).', es: 'Referencia cumplimiento real (settings.json, hooks, .cursorignore o etiquetas enforced).' },
    failMsg: { en: 'Pure prose only — instruction files are advice, not enforcement.', es: 'Solo texto en prosa: los archivos de instrucciones son consejos, no cumplimiento real.' },
    fix: { en: 'Back critical rules with .claude/settings.json deny lists and PreToolUse/Stop hooks.', es: 'Respalda las reglas críticas con listas deny en .claude/settings.json y hooks PreToolUse/Stop.' },
    freeKit: 'agent-setup-audit-checklist',
    paidOffer: 'agent-config-hygiene-kit',
    check: (t) => ENFORCEMENT_RE.test(t),
  },
  {
    id: 'length-under-200',
    category: 'hygiene',
    weight: 5,
    title: { en: 'Concise file length (≤ 200 lines)', es: 'Extensión concisa (≤ 200 líneas)' },
    passMsg: { en: 'Stays within the 200-line ceiling recommended for reliable adherence.', es: 'Se mantiene bajo el límite recomendado de 200 líneas.' },
    failMsg: { en: 'Empty or exceeds 200 lines — long files cause agents to ignore middle rules.', es: 'Vacío o supera las 200 líneas; los archivos largos hacen que el agente ignore reglas intermedias.' },
    fix: { en: 'Trim to ≤ 200 lines and move folder-specific rules into scoped .mdc or nested AGENTS.md files.', es: 'Recorta a ≤ 200 líneas y mueve reglas específicas a archivos .mdc o AGENTS.md por carpeta.' },
    freeKit: 'one-source-of-truth',
    paidOffer: 'agent-config-hygiene-kit',
    check: (t) => {
      const trimmed = t.trim();
      if (!trimmed) return false;
      return trimmed.split(/\r?\n/).length <= 200;
    },
  },
  {
    id: 'token-budget-cap',
    category: 'hygiene',
    weight: 5,
    title: { en: 'Lean token budget (≤ 16 KB / ~4k tokens)', es: 'Presupuesto de tokens acotado (≤ 16 KB)' },
    passMsg: { en: 'Fits comfortably under the 16 KB / ~4k-token budget (and Codex 32 KiB cap).', es: 'Cabe con holgura bajo 16 KB (~4k tokens) y el límite de 32 KiB de Codex.' },
    failMsg: { en: 'Empty or exceeds 16 KB — burns context tokens on every turn and risks Codex truncation.', es: 'Vacío o supera 16 KB: desperdicia tokens en cada turno y arriesga recorte en Codex.' },
    fix: { en: 'Remove boilerplate essays and link to docs or scoped rule files instead.', es: 'Elimina explicaciones largas y referencia docs o reglas por carpeta.' },
    freeKit: 'one-source-of-truth',
    paidOffer: 'agent-config-hygiene-kit',
    check: (t) => t.trim().length > 0 && t.length <= 16000,
  },
  {
    id: 'stack-version-pinning',
    category: 'stack',
    weight: 5,
    title: { en: 'Pins framework & runtime versions', es: 'Fija versiones de framework y runtime' },
    passMsg: { en: 'Names concrete stack versions so the agent targets the right APIs.', es: 'Nombra versiones concretas para que el agente use las APIs correctas.' },
    failMsg: { en: 'No framework or runtime version numbers found (e.g. Next.js 15, Python 3.12, Node 20).', es: 'No se encontraron versiones de framework o runtime (ej. Next.js 15, Python 3.12, Node 20).' },
    fix: { en: 'List exact major/minor versions in a Stack section at the top.', es: 'Indica versiones exactas en una sección Stack al inicio del archivo.' },
    freeKit: 'nextjs-supabase-cursor-rules',
    paidOffer: 'fullstack-pro-bundle',
    check: (t) => VERSION_PIN_RE.test(t),
  },
  {
    id: 'package-manager-pinned',
    category: 'commands',
    weight: 5,
    title: { en: 'Specifies exact package manager', es: 'Define el gestor de paquetes exacto' },
    passMsg: { en: 'Explicitly specifies the package manager / runner.', es: 'Especifica explícitamente el gestor de paquetes o runner.' },
    failMsg: { en: 'No package manager named (pnpm, npm, uv, poetry, cargo, etc.).', es: 'No nombra gestor de paquetes (pnpm, npm, uv, poetry, cargo, etc.).' },
    fix: { en: 'State the exact package manager so the agent does not mix lockfiles.', es: 'Indica el gestor exacto para evitar que el agente mezcle lockfiles.' },
    freeKit: 'agents-md-typescript-monorepo',
    paidOffer: 'fullstack-pro-bundle',
    check: (t) => PKG_MGR_RE.test(t),
  },
  {
    id: 'exact-test-command',
    category: 'commands',
    weight: 5,
    title: { en: 'Copy-paste test command included', es: 'Incluye comando exacto de tests' },
    passMsg: { en: 'Contains a concrete test command the agent can run directly.', es: 'Contiene un comando concreto de tests listo para ejecutar.' },
    failMsg: { en: 'No copy-paste test command found (e.g. pnpm test, pytest, vitest, cargo test).', es: 'No se encontró comando de tests (ej. pnpm test, pytest, vitest, cargo test).' },
    fix: { en: 'Add a Commands section with the fast test command you run locally.', es: 'Agrega una sección Comandos con el comando rápido de tests que usas en local.' },
    freeKit: 'agent-setup-audit-checklist',
    paidOffer: 'agent-config-hygiene-kit',
    check: (t) => TEST_CMD_RE.test(t),
  },
  {
    id: 'exact-build-lint-command',
    category: 'commands',
    weight: 5,
    title: { en: 'Copy-paste build / lint / typecheck command', es: 'Incluye comando de build, lint o typecheck' },
    passMsg: { en: 'Contains a concrete build, lint, or typecheck command.', es: 'Contiene un comando concreto de build, lint o typecheck.' },
    failMsg: { en: 'No build, lint, or typecheck command found (e.g. tsc --noEmit, eslint, ruff, pnpm build).', es: 'No se encontró comando de build, lint o typecheck (ej. tsc --noEmit, eslint, ruff, pnpm build).' },
    fix: { en: 'Add exact build, lint, and typecheck commands that match CI.', es: 'Agrega comandos exactos de build, lint y typecheck iguales a los de CI.' },
    freeKit: 'agents-md-typescript-monorepo',
    paidOffer: 'agent-skills-pack',
    check: (t) => BUILD_LINT_RE.test(t),
  },
  {
    id: 'done-criteria-defined',
    category: 'commands',
    weight: 5,
    title: { en: 'Defines "Done means" verification', es: 'Define qué significa "Listo"' },
    passMsg: { en: 'Defines verification criteria before the agent can claim a task is done.', es: 'Define criterios de verificación antes de dar una tarea por terminada.' },
    failMsg: { en: 'No "done means" or pre-completion verification requirement found.', es: 'No define criterios de verificación antes de declarar "listo".' },
    fix: { en: 'Require green tests + last output lines before finishing, backed by a Stop hook.', es: 'Exige tests en verde antes de terminar, respaldado por un hook Stop.' },
    freeKit: 'agent-setup-audit-checklist',
    paidOffer: 'agent-config-hygiene-kit',
    check: (t) => DONE_RE.test(t),
  },
  {
    id: 'no-vague-adjectives',
    category: 'hygiene',
    weight: 5,
    title: { en: 'Avoids vague filler adjectives', es: 'Sin palabras vagas sin verificación' },
    passMsg: { en: 'Minimal or no vague filler ("clean code", "best practices", "robust").', es: 'Mínimo o nulo uso de palabras vagas ("código limpio", "buenas prácticas", "robusto").' },
    failMsg: { en: 'Uses 3+ vague phrases ("clean code", "best practices", "robust", etc.) that agents cannot verify.', es: 'Usa 3 o más frases vagas ("código limpio", "buenas prácticas", "robusto") que no se pueden verificar.' },
    fix: { en: 'Replace vague adjectives with concrete, checkable rules or linter commands.', es: 'Reemplaza adjetivos vagos por reglas concretas o comandos verificables.' },
    freeKit: 'agent-setup-audit-checklist',
    paidOffer: 'agent-config-hygiene-kit',
    check: (t) => {
      if (!t.trim()) return false;
      const hits = t.match(VAGUE_RE) || [];
      return hits.length < 3;
    },
  },
  {
    id: 'never-list-bounded',
    category: 'hygiene',
    weight: 5,
    title: { en: 'Bounded "Never" guardrails (1–12 rules)', es: 'Lista de "Nunca" acotada (1–12 reglas)' },
    passMsg: { en: 'Has clear, bounded negative guardrails without overloading the list.', es: 'Tiene límites negativos claros y acotados sin saturar la lista.' },
    failMsg: { en: 'Either has zero explicit "Never" rules or more than 12 (which dilutes attention).', es: 'Tiene 0 reglas explícitas de "Nunca" o más de 12 (lo que diluye la atención).' },
    fix: { en: 'Keep 3–10 high-impact Never rules, each with a short reason.', es: 'Mantén entre 3 y 10 reglas "Nunca" de alto impacto, cada una con su motivo.' },
    freeKit: 'agent-setup-audit-checklist',
    paidOffer: 'agent-config-hygiene-kit',
    check: (t) => {
      const hits = t.match(NEVER_LINE_RE) || [];
      return hits.length >= 1 && hits.length <= 12;
    },
  },
  {
    id: 'no-stale-apis',
    category: 'stack',
    weight: 5,
    title: { en: 'No deprecated or stale APIs', es: 'Sin APIs deprecadas ni obsoletas' },
    passMsg: { en: 'No known deprecated packages/patterns detected (e.g. @supabase/auth-helpers).', es: 'No se detectaron paquetes ni patrones deprecados (ej. @supabase/auth-helpers).' },
    failMsg: { en: 'References deprecated APIs (e.g. @supabase/auth-helpers, openai.ChatCompletion.create, moment.js).', es: 'Referencia APIs deprecadas (ej. @supabase/auth-helpers, openai.ChatCompletion.create, moment.js).' },
    fix: { en: 'Replace with current APIs (@supabase/ssr, modern OpenAI SDK, .cursor/rules/*.mdc).', es: 'Actualiza a las APIs vigentes (@supabase/ssr, SDK moderno de OpenAI, .cursor/rules/*.mdc).' },
    freeKit: 'nextjs-supabase-cursor-rules',
    paidOffer: 'fullstack-pro-bundle',
    check: (t) => t.trim().length > 0 && !STALE_API_RE.test(t),
  },
  {
    id: 'no-contradictory-rules',
    category: 'hygiene',
    weight: 5,
    title: { en: 'No contradictory instructions', es: 'Sin instrucciones contradictorias' },
    passMsg: { en: 'No conflicting package manager, client/server, or mocking rules detected.', es: 'No se detectaron reglas contradictorias de gestor, cliente/servidor o mocks.' },
    failMsg: { en: 'Detected conflicting instructions (e.g. mixing pnpm with npm install, or opposite "use client" / mock rules).', es: 'Se detectaron instrucciones opuestas (ej. mezclar pnpm con npm install, o reglas opuestas de mocks/"use client").' },
    fix: { en: 'Resolve conflicts in a single canonical AGENTS.md and delete duplicated copies.', es: 'Resuelve conflictos en un único AGENTS.md y elimina copias duplicadas.' },
    freeKit: 'one-source-of-truth',
    paidOffer: 'agent-config-hygiene-kit',
    check: (t) => t.trim().length > 0 && !hasContradiction(t),
  },
  {
    id: 'single-source-of-truth',
    category: 'scope',
    weight: 5,
    title: { en: 'Single source of truth / scoped frontmatter', es: 'Una sola fuente de verdad / frontmatter' },
    passMsg: { en: 'Uses @AGENTS.md import, single-source convention, or .mdc/.md frontmatter.', es: 'Usa importación @AGENTS.md, convención de fuente única o frontmatter .mdc/.md.' },
    failMsg: { en: 'No @AGENTS.md import, single-source reference, or rule frontmatter found.', es: 'No se encontró importación @AGENTS.md, referencia de fuente única ni frontmatter.' },
    fix: { en: 'Keep shared rules in AGENTS.md and import it from CLAUDE.md with @AGENTS.md.', es: 'Guarda reglas compartidas en AGENTS.md e impórtalo desde CLAUDE.md con @AGENTS.md.' },
    freeKit: 'one-source-of-truth',
    paidOffer: 'agent-config-hygiene-kit',
    check: (t) => SSOT_RE.test(t),
  },
  {
    id: 'path-scoping',
    category: 'scope',
    weight: 5,
    title: { en: 'Path or directory scoping', es: 'Alcance por ruta o carpeta' },
    passMsg: { en: 'Scopes rules to specific directories, globs, or paths.', es: 'Delimita reglas a carpetas, globs o rutas concretas.' },
    failMsg: { en: 'No globs:, paths:, or directory paths (src/, app/, packages/) found.', es: 'No se encontraron globs:, paths: ni rutas de carpeta (src/, app/, packages/).' },
    fix: { en: 'Add globs: in .cursor/rules/*.mdc, paths: in .claude/rules/*.md, or nested AGENTS.md files.', es: 'Agrega globs: en .cursor/rules/*.mdc, paths: en .claude/rules/*.md o AGENTS.md por paquete.' },
    freeKit: 'agents-md-typescript-monorepo',
    paidOffer: 'fullstack-pro-bundle',
    check: (t) => PATH_SCOPE_RE.test(t),
  },
  {
    id: 'handoff-notes-protocol',
    category: 'scope',
    weight: 5,
    title: { en: 'Session handoff / compaction protocol', es: 'Protocolo de handoff / compactación' },
    passMsg: { en: 'Defines handoff notes (HANDOFF.md) or compaction recovery.', es: 'Define notas de handoff (HANDOFF.md) o recuperación tras compactación.' },
    failMsg: { en: 'No handoff protocol or compaction rule found for multi-session work.', es: 'No define protocolo de handoff ni recuperación de reglas tras compactación.' },
    fix: { en: 'Add a HANDOFF.md convention and SessionStart compact hook so context survives resets.', es: 'Agrega una convención HANDOFF.md y un hook SessionStart compact para no perder contexto.' },
    freeKit: 'one-source-of-truth',
    paidOffer: 'fullstack-pro-bundle',
    check: (t) => HANDOFF_RE.test(t),
  },
  {
    id: 'security-data-boundary',
    category: 'security',
    weight: 5,
    title: { en: 'Auth, RLS, or input validation boundary', es: 'Límite de auth, RLS o validación de entrada' },
    passMsg: { en: 'Specifies data/auth boundaries (RLS, service_role, input validation, etc.).', es: 'Especifica límites de datos/auth (RLS, service_role, validación de entrada, etc.).' },
    failMsg: { en: 'No auth, RLS, service_role, or input validation boundary mentioned.', es: 'No menciona límites de auth, RLS, service_role ni validación de entrada.' },
    fix: { en: 'Document auth/RLS invariants (e.g. RLS on every table, zod/pydantic at boundaries).', es: 'Documenta invariantes de auth/RLS (ej. RLS en cada tabla, zod/pydantic en bordes).' },
    freeKit: 'nextjs-supabase-cursor-rules',
    paidOffer: 'fullstack-pro-bundle',
    check: (t) => SECURITY_BOUNDARY_RE.test(t),
  },
  {
    id: 'review-and-metadata',
    category: 'hygiene',
    weight: 5,
    title: { en: 'Rule rationale, owner, or review date', es: 'Motivo, responsable o fecha de revisión' },
    passMsg: { en: 'Includes dates, rationale (why:), owner, or review cadence.', es: 'Incluye fechas, motivo (why:), responsable o cadencia de revisión.' },
    failMsg: { en: 'No rule rationale (why:), date (YYYY-MM), or review cadence found.', es: 'No incluye motivo (why:), fecha (YYYY-MM) ni cadencia de revisión.' },
    fix: { en: 'Tag rules with why:/added: YYYY-MM and review monthly so dead rules get deleted.', es: 'Etiqueta reglas con why:/added: YYYY-MM y revisa mensualmente para podar reglas obsoletas.' },
    freeKit: 'agent-setup-audit-checklist',
    paidOffer: 'agent-skills-pack',
    check: (t) => METADATA_RE.test(t),
  },
];

export function scoreBand(score: number): AuditBand {
  if (score >= 80) return 'solid';
  if (score >= 50) return 'needs-work';
  return 'critical';
}

export function auditConfig(text: string): AuditReport {
  const safe = typeof text === 'string' ? text : '';
  const trimmed = safe.trim();
  const lines = trimmed ? trimmed.split(/\r?\n/).length : 0;
  const chars = safe.length;
  const estTokens = Math.ceil(chars / 4);

  const results: AuditRuleResult[] = AUDIT_RULES.map((r) => {
    const passed = r.check(safe);
    return {
      id: r.id,
      category: r.category,
      weight: r.weight,
      passed,
      title: r.title,
      message: passed ? r.passMsg : r.failMsg,
      fix: r.fix,
      freeKit: r.freeKit,
      paidOffer: r.paidOffer,
    };
  });

  const maxScore = AUDIT_RULES.reduce((s, r) => s + r.weight, 0);
  const score = results.reduce((s, r) => s + (r.passed ? r.weight : 0), 0);
  const passedCount = results.filter((r) => r.passed).length;
  const failedCount = results.length - passedCount;

  return {
    score,
    maxScore,
    passedCount,
    failedCount,
    band: scoreBand(score),
    lines,
    chars,
    estTokens,
    results,
  };
}

export const SAMPLE_WEAK = [
  '# Project Rules',
  'Please write clean code following best practices. Make sure everything is robust, scalable, and elegant.',
  'Always use pnpm for packages.',
  'Run npm install if dependencies are missing.',
  'Use @supabase/auth-helpers for authentication.',
  'Local config is in /Users/alex/dev/app/.env',
].join('\n');

export const SAMPLE_SOLID = [
  '# AGENTS.md — single source of truth (@AGENTS.md imported by CLAUDE.md)',
  '<!-- Last checked: 2026-12 · Review monthly -->',
  '',
  '## Stack',
  '- Next.js 15 (App Router) + React 19 + TypeScript 5 + Supabase (@supabase/ssr)',
  '- Package manager: pnpm 9',
  '',
  '## Scope',
  '- App code: src/app/',
  '- Database & RLS policies: supabase/migrations/',
  '',
  '## Commands',
  '- Test: pnpm test',
  '- Build & typecheck: pnpm run build && tsc --noEmit',
  '- Lint: pnpm run lint',
  '',
  '## Never',
  '- Never read .env or .env.* files — why: prevent secret leaks — added: 2026-12 — owner: team — enforced: .claude/settings.json permissions.deny + .cursorignore',
  '- Never run rm -rf or git push --force — why: prevent data loss — added: 2026-12 — enforced: PreToolUse Bash hook',
  '- Never ship tables without Row Level Security (RLS) and zod input validation — why: multi-tenant isolation — added: 2026-12',
  '- Never expose service_role key in client code — why: bypasses RLS — added: 2026-12',
  '',
  '## Done means',
  '- pnpm test and tsc --noEmit exit 0 (enforced by Stop hook).',
  '- For unfinished multi-session work, update HANDOFF.md before ending; SessionStart compact hook re-injects core rules.',
].join('\n');
