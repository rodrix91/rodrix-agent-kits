/**
 * Paid offers shown on /compare/, the quiz, pricing, onboarding and free-kit upsell blocks.
 * Every price and checkout URL comes from config.ts (the single source for money links);
 * every kit list matches the kit `product` field. Nothing here is a testimonial or a sales figure.
 *
 * Primary checkout policy: Whop wherever the product exists on Whop (All-Access, Hygiene Kit, Kit Club);
 * Gumroad where Whop does not yet sell the standalone bundle (Full-stack Pro, Agent Skills Pack, n8n Pack).
 */
import { GUMROAD, WHOP, BUNDLE, PRICES } from '../config';
import type { Lang } from './i18n';

export type OfferId = 'fullstack-pro-bundle' | 'agent-skills-pack' | 'n8n-automation-pack' | 'agent-config-hygiene-kit' | 'all-access' | 'kit-club';
type Bi = { en: string; es: string };
export interface Offer {
  id: OfferId; name: Bi; price: number; per: 'once' | 'month'; href: string; store: 'Gumroad' | 'Whop';
  secondaryHref?: string; secondaryStore?: 'Gumroad' | 'Whop';
  kits: string[]; tools: string; stack: Bi; best: Bi; files: Bi; updates: Bi;
}

const fullKits = ['supabase-rls-security-rules', 'agent-handoff-kit'];
// Whop first when available; fall back to Gumroad for bundles not yet on Whop.
const one = (id: string) => WHOP.products[id] || GUMROAD.products[id] || '';
const store = (id: string): 'Gumroad' | 'Whop' => (WHOP.products[id] ? 'Whop' : 'Gumroad');
const minor: Bi = { en: 'Minor updates included', es: 'Updates menores incluidos' };

export const OFFERS: Offer[] = [
  { id: 'fullstack-pro-bundle', name: { en: 'Full-stack Pro', es: 'Full-stack Pro' }, price: 19, per: 'once', href: one('fullstack-pro-bundle'), store: store('fullstack-pro-bundle'), kits: fullKits,
    tools: 'Cursor · Claude Code · Codex', stack: { en: 'Next.js + Supabase', es: 'Next.js + Supabase' },
    best: { en: 'Shipping a multi-tenant Next.js + Supabase app with agents', es: 'Construir una app multi-tenant con Next.js + Supabase usando agentes' },
    files: { en: 'RLS rules with policy tests, Next.js rules, agent handoff kit', es: 'Reglas RLS con tests de políticas, reglas Next.js, kit de handoff' }, updates: minor },
  { id: 'agent-skills-pack', name: { en: 'Agent Skills Pack', es: 'Agent Skills Pack' }, price: 12, per: 'once', href: one('agent-skills-pack'), store: store('agent-skills-pack'), kits: ['code-review-agent-skill'],
    tools: 'Claude Code · Agent Skills', stack: { en: 'Any language', es: 'Cualquier lenguaje' },
    best: { en: 'Reusable review, test, triage, refactor, PR and docs skills', es: 'Skills reutilizables de review, tests, triage, refactor, PR y docs' },
    files: { en: '6 SKILL.md skills', es: '6 skills SKILL.md' }, updates: minor },
  { id: 'n8n-automation-pack', name: { en: 'n8n Automation Pack', es: 'n8n Automation Pack' }, price: 15, per: 'once', href: one('n8n-automation-pack'), store: store('n8n-automation-pack'), kits: ['n8n-lead-capture-flow'],
    tools: 'n8n', stack: { en: 'No-code / low-code', es: 'No-code / low-code' },
    best: { en: 'Importable lead and ops workflows for n8n', es: 'Flujos importables de leads y operaciones para n8n' },
    files: { en: '5 importable n8n workflows', es: '5 flujos importables de n8n' }, updates: minor },
  { id: 'agent-config-hygiene-kit', name: { en: 'Agent config hygiene kit', es: 'Kit de higiene de configuración' }, price: 12, per: 'once', href: one('agent-config-hygiene-kit'), store: store('agent-config-hygiene-kit'), kits: ['agent-config-hygiene-kit'],
    tools: 'Claude Code · Cursor · Codex', stack: { en: 'Any repo (needs jq)', es: 'Cualquier repo (requiere jq)' },
    best: { en: 'Turning CLAUDE.md / AGENTS.md rules into enforced hooks', es: 'Convertir reglas de CLAUDE.md / AGENTS.md en hooks que se cumplen' },
    files: { en: '3 hook scripts + settings.json, EN and ES', es: '3 scripts de hooks + settings.json, EN y ES' }, updates: minor },
  { id: 'all-access', name: { en: 'All-Access Bundle', es: 'All-Access Bundle' }, price: BUNDLE.price, per: 'once', href: WHOP.bundle, store: 'Whop', kits: [...fullKits, 'code-review-agent-skill', 'n8n-lead-capture-flow', 'agent-config-hygiene-kit'],
    tools: 'Cursor · Claude Code · Codex · n8n', stack: { en: 'All of the above', es: 'Todo lo anterior' },
    best: { en: 'Every paid kit in one purchase, no subscription', es: 'Todos los kits de pago en una sola compra, sin suscripción' },
    files: { en: 'All 4 paid bundles (save $29 vs separate)', es: 'Los 4 bundles de pago (ahorras $29 frente a por separado)' }, updates: minor },
  { id: 'kit-club', name: { en: 'Kit Club', es: 'Kit Club' }, price: PRICES.kitClubMonthly, per: 'month',
    href: WHOP.kitClub || GUMROAD.kitClub, store: WHOP.kitClub ? 'Whop' : 'Gumroad',
    secondaryHref: WHOP.kitClub ? GUMROAD.kitClub : undefined, secondaryStore: WHOP.kitClub ? 'Gumroad' : undefined,
    kits: [],
    tools: 'Cursor · Claude Code · Codex · n8n', stack: { en: 'All current & future kits', es: 'Todos los kits actuales y futuros' },
    best: { en: 'Ongoing updates as Cursor, Claude Code and Codex ship changes', es: 'Actualizaciones continuas cuando cambian Cursor, Claude Code y Codex' },
    files: { en: 'Every paid bundle while subscribed + new monthly kits', es: 'Todos los bundles de pago mientras estés suscrito + nuevos kits mensuales' }, updates: { en: 'All updates while subscribed', es: 'Todos los updates mientras estés suscrito' } },
];

export const offer = (id: OfferId) => OFFERS.find((o) => o.id === id)!;
export const offerForKit = (product?: string) => OFFERS.find((o) => o.id === product);
export const priceLabel = (o: Offer, lang: Lang) => `$${o.price}${o.per === 'month' ? (lang === 'es' ? '/mes' : '/mo') : ''}`;

/**
 * Standardized UTM tagging for every outbound Whop / Gumroad checkout link.
 * Single source so analytics, links and tests stay 100% consistent.
 */
export function withUtm(href: string, opts: { medium: string; campaign: string; content: string }): string {
  if (!href) return '';
  try {
    const u = new URL(href);
    const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
    u.searchParams.set('utm_source', 'vektor-site');
    u.searchParams.set('utm_medium', clean(opts.medium) || 'site');
    u.searchParams.set('utm_campaign', clean(opts.campaign) || 'offer');
    u.searchParams.set('utm_content', clean(opts.content) || 'cta');
    return u.toString();
  } catch {
    return href;
  }
}

export function offerCheckout(id: OfferId, medium: string, content: string, useSecondary = false): string {
  const o = offer(id);
  const raw = useSecondary && o.secondaryHref ? o.secondaryHref : o.href;
  return withUtm(raw, { medium, campaign: id, content });
}

/** Standalone one-time paid bundles included in All-Access. Derived from OFFERS (single source of truth). */
export const STANDALONE_BUNDLES = OFFERS.filter((o) => o.per === 'once' && o.id !== 'all-access');
const separateTotal = STANDALONE_BUNDLES.reduce((sum, o) => sum + o.price, 0);

/** Real price-anchor math for All-Access Bundle vs buying every standalone paid bundle separately. */
export const ANCHOR = {
  count: STANDALONE_BUNDLES.length,
  separately: separateTotal,
  bundle: BUNDLE.price,
  save: separateTotal - BUNDLE.price,
} as const;

/** Most relevant paid offer for each of the 9 free kits (Trojan-horse contextual upsell). */
export const FREE_KIT_UPSELL: Record<string, OfferId> = {
  'claude-md-webapp-es': 'agent-config-hygiene-kit',
  'one-source-of-truth': 'agent-config-hygiene-kit',
  'agent-secrets-safety-pack': 'fullstack-pro-bundle',
  'agents-md-typescript-monorepo': 'fullstack-pro-bundle',
  'nextjs-supabase-cursor-rules': 'fullstack-pro-bundle',
  'godot-4-gdscript-rules': 'agent-skills-pack',
  'python-cursor-rules': 'agent-skills-pack',
  'claude-md-python-data': 'agent-skills-pack',
  'agent-setup-audit-checklist': 'agent-config-hygiene-kit',
};

export const freeKitOffer = (kitId: string): Offer => offer(FREE_KIT_UPSELL[kitId] ?? 'all-access');

export const KIT_CLUB_LINKS = {
  primary: WHOP.kitClub || GUMROAD.kitClub,
  secondary: WHOP.kitClub ? GUMROAD.kitClub : '',
  whop: WHOP.kitClub,
  gumroad: GUMROAD.kitClub,
} as const;

/**
 * Deterministic "which kit fits me" rules. Same answers -> same recommendation, no randomness, no tracking.
 * stack: nextjs | python | n8n | other; goal: ship | review | automate | guardrails | everything; budget: low | any | monthly.
 */
export function recommend(a: { stack: string; goal: string; budget: string }): { primary: OfferId | 'free'; alt?: OfferId; free?: string } {
  if (a.budget === 'free') return { primary: 'free', free: a.stack === 'python' ? 'python-cursor-rules' : a.stack === 'nextjs' ? 'nextjs-supabase-cursor-rules' : 'agent-secrets-safety-pack', alt: 'all-access' };
  if (a.budget === 'monthly') return { primary: 'kit-club', alt: 'all-access' };
  if (a.goal === 'everything') return { primary: 'all-access', alt: 'kit-club' };
  const byGoal: Record<string, OfferId> = { review: 'agent-skills-pack', automate: 'n8n-automation-pack', guardrails: 'agent-config-hygiene-kit' };
  if (byGoal[a.goal]) return { primary: byGoal[a.goal], alt: 'all-access' };
  // goal = ship: pick by stack
  if (a.stack === 'nextjs') return { primary: 'fullstack-pro-bundle', alt: 'all-access' };
  if (a.stack === 'n8n') return { primary: 'n8n-automation-pack', alt: 'all-access' };
  if (a.stack === 'python') return { primary: 'agent-skills-pack', alt: 'agent-config-hygiene-kit', free: 'python-cursor-rules' };
  return { primary: 'agent-config-hygiene-kit', alt: 'all-access' };
}
