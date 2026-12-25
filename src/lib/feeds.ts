import { getCollection } from 'astro:content';
import { getKits, kitFile, bundlePending, checkoutPending, signupGated, SOON } from './kits';
import { url, asset, type Lang } from './i18n';
import { BRAND, PRICES, SIGNUP_GATED_KITS } from '../config';
import { OFFERS, priceLabel } from './offers';
import { LANDING_PAGES } from './landings';
import { fencedKitContent } from './markdown-fences';
import { escapeXmlText as esc } from './xml-text';

export async function rss(lang: Lang, site: URL) {
  const kits = (await getKits()).sort((a, b) => +b.data.added - +a.data.added);
  const items = kits.map((k) => `<item><title>${esc(k.data[lang].title)}</title><link>${site.origin}${url(`/kits/${k.id}/`, lang)}</link><guid>${site.origin}${url(`/kits/${k.id}/`, lang)}</guid><pubDate>${k.data.added.toUTCString()}</pubDate><description>${esc(k.data[lang].summary)}</description><category>${esc(k.data.tool)}</category></item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${BRAND.name}${lang === 'es' ? ' (ES)' : ''}</title><link>${site.origin}${url('/', lang)}</link><atom:link href="${site.origin}${asset(lang === 'es' ? '/es/rss.xml' : '/rss.xml')}" rel="self" type="application/rss+xml"/><description>${lang === 'es' ? 'Kits nuevos para agentes de IA' : 'New AI agent kits'}</description><language>${lang}</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}

export async function llms(full: boolean, site: URL) {
  const kits = await getKits();
  const o = site.origin;
  let s = `# ${BRAND.name}\n\n> Free, bilingual (English/Spanish) library of tested configuration files for AI coding agents: Cursor rules (.mdc), CLAUDE.md, AGENTS.md, Agent Skills (SKILL.md) and n8n workflows. Free kits are MIT-licensed. Paid bundles cost $${PRICES.bundleMin}-${PRICES.bundleMax}; the Kit Club membership is $${PRICES.kitClubMonthly}/month. Checkout is through Gumroad or Whop. Company site (Vektor Agent Kits): ${BRAND.labs}\n\n`;
  if (!full) s += `## Answers\n- Which file does each agent read? Cursor: .cursor/rules/*.mdc (YAML frontmatter: description, globs, alwaysApply). Claude Code: CLAUDE.md (can import AGENTS.md with a line \`@AGENTS.md\`; recent versions read AGENTS.md directly when no CLAUDE.md exists). Codex: AGENTS.md (also read by Cursor and many other agents).\n- All free kits are MIT-licensed. All but signup-gated ones can be copied from the raw file links below without signup; ${SIGNUP_GATED_KITS.map((id) => kits.find((k) => k.id === id)?.data.en.title).filter(Boolean).join(' and ')} ${SIGNUP_GATED_KITS.length > 1 ? 'are' : 'is'} delivered after a free newsletter signup on ${SIGNUP_GATED_KITS.length > 1 ? 'their pages' : 'its page'}.\n\n`;
  s += `## Paid offers and pricing (USD)\nFree kits stay free. Paid kits show a free preview on their page before you buy. Refund: 14 days, by email to ${BRAND.email}. Paid kits can be used in personal and commercial projects but not resold. Compare all offers side by side: ${o}${url('/compare/')} . Pricing page: ${o}${url('/pricing/')} . Full FAQ (license, compatibility, 14-day refund): ${o}${url('/faq/')} . Affiliate program (40% commission): ${o}${url('/affiliates/')} .\n${OFFERS.map((f) => `- ${f.name.en}: ${priceLabel(f, 'en')}${f.per === 'once' ? ' one-time' : ', cancel anytime'}. ${f.files.en}. Best for: ${f.best.en}. Works with: ${f.tools}. Checkout (${f.store}): ${f.href}`).join('\n')}\n\n`;
  if (!full) { const gs = await getCollection('guides'); s += `## Guides\n- [All guides](${o}${url('/guides/')}): index of every guide.\n${gs.map((g) => `- [${g.data.title}](${o}${url(`/guides/${g.id}/`)}): ${g.data.description}`).join('\n')}\n\n`;
    const ge = await getCollection('guidesEs'); if (ge.length) s += `## Guías (español)\n- [Todas las guías](${o}${url('/guides/', 'es')}): índice de guías en español.\n${ge.map((g) => `- [${g.data.title}](${o}${url(`/guides/${g.id}/`, 'es')}): ${g.data.description}`).join('\n')}\n\n`; }
  s += `## Free browser tools (100% local, $0)\n- [20-Rule Config Auditor (EN)](${o}${url('/tools/audit/')}): paste AGENTS.md, CLAUDE.md, .cursorrules or .mdc for a local 0-100 score and exact fixes\n- [Auditor de 20 reglas (ES)](${o}${url('/tools/audit/', 'es')})\n- [Interactive Stack Generator (EN)](${o}${url('/tools/generator/')}): pick stack + agent (Cursor, Claude Code, Codex, Windsurf) for a free MIT base config\n- [Generador de Stack (ES)](${o}${url('/tools/generator/', 'es')})\n\n## Buying-intent comparisons & solutions (EN / ES)\n${LANDING_PAGES.map((lp) => `- [${lp.en.title}](${o}${url(`/solutions/${lp.slug}/`)}) · [ES](${o}${url(`/solutions/${lp.slug}/`, 'es')}): ${lp.en.description}`).join('\n')}\n\n## Key pages\n- [Kit library](${o}${url('/kits/')}): searchable list of all kits\n- [Pricing](${o}${url('/pricing/')}): free kits, paid bundles ($${PRICES.bundleMin}-${PRICES.bundleMax}), Kit Club ($${PRICES.kitClubMonthly}/month), FAQ\n- [Compare the paid kits](${o}${url('/compare/')}): every paid offer side by side with a 3-question picker\n- [Trust center](${o}${url('/trust/')}): refund, license, delivery and verification policies, FAQ by intent\n- [About](${o}${url('/about/')})\n- [Privacy](${o}${url('/privacy/')}) · [Terms](${o}${url('/terms/')})\n- [Spanish version](${o}${url('/', 'es')}): [biblioteca de kits](${o}${url('/kits/', 'es')}), [precios](${o}${url('/pricing/', 'es')}), [comparar kits](${o}${url('/compare/', 'es')}), [centro de confianza](${o}${url('/trust/', 'es')})\n- [X @RODRX_NOVA](${BRAND.x}): updates and feedback\n- [GitHub](${BRAND.github}): source\n\n## Kits\n`;
  for (const k of kits) {
    const d = k.data;
    s += `- [${d.en.title}](${o}${url(`/kits/${k.id}/`)}): ${d.en.summary} (${d.tool}; ${d.tier === 'free' ? (signupGated(k) ? 'free with newsletter signup' : 'free') : bundlePending(k) ? `${SOON.en.toLowerCase()} (not included yet), template free` : checkoutPending(k) ? `paid $${d.price}, checkout not open yet, preview free` : `paid $${d.price}, preview free`}; install at \`${d.installPath}\`${signupGated(k) ? '' : `; raw file: ${o}${asset(`/files/${d.file}`)}`})\n`;
  }
  if (full) {
    s += `\n## Optional\n- [llms.txt](${o}${asset('/llms.txt')})\n\n# Full kit contents\n`;
    for (const k of kits) {
      const d = k.data;
      const content = signupGated(k) ? `File delivered after a free newsletter signup: ${o}${url(`/kits/${k.id}/`)}` : d.tier === 'paid' ? kitFile(k).split('\n').slice(0, d.previewLines).join('\n') : kitFile(k);
      s += `\n---\n\n## ${d.en.title}\n\nURL: ${o}${url(`/kits/${k.id}/`)}\nTool: ${d.tool} | Category: ${d.category} | Access: ${bundlePending(k) ? SOON.en + ' (not included yet); template free' : d.tier + (d.price ? ` ($${d.price})` : '') + (checkoutPending(k) ? ' (checkout not open yet)' : '')}\nInstall path: ${d.installPath}\nHow it was checked: ${d.tested}\n\n${d.en.summary}\n\nWhat's inside:\n${d.en.inside.map((i) => `- ${i}`).join('\n')}\n\n${k.body?.trim() ?? ''}\n\n${fencedKitContent(content, d.file.endsWith('.json') ? 'json' : 'markdown')}\n`;
    }
  }
  return new Response(s, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
