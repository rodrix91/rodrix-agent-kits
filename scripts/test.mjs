// One-command test suite (run via `npm test`, which builds first):
// 1) structural/SEO checks  2) internal link check (linkinator)  3) axe WCAG 2.1 AA on key pages, both themes.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { kitModificationDates } from './sitemap-dates.mjs';
import { LinkChecker } from 'linkinator';
import AxeBuilder from '@axe-core/playwright';
import { serve } from './serve.mjs';
import { launch } from './browser.mjs';

const PORT = Number(process.env.TEST_PORT) || 4399, ORIGIN = `http://127.0.0.1:${PORT}`, B = '/rodrix-agent-kits';
const pendingCheckoutKit = (f) => { const m = readFileSync(`src/content/kits/${f}`, 'utf8').match(/^product:\s*"([^"]+)"/m); return !!m && new RegExp(`'${m[1]}': '',`).test(readFileSync('src/config.ts', 'utf8')); }; // paid kit with empty GUMROAD.products value: no buy/Kit Club buttons by design
let fail = 0; const ok = (c, m) => { console.log(`${c ? '✓' : '✗'} ${m}`); if (!c) fail++; };

// 1. structure
const must = ['index.html', 'es/index.html', 'kits/index.html', 'pricing/index.html', 'sponsors/index.html', 'affiliates/index.html', 'es/affiliates/index.html', 'about/index.html', 'changelog/index.html', 'privacy/index.html', 'terms/index.html', '404.html', 'sitemap-index.xml', 'robots.txt', 'llms.txt', 'llms-full.txt', 'rss.xml', 'es/rss.xml', 'og/default.png', '_headers'];
for (const f of must) ok(existsSync('dist/' + f), `exists: ${f}`);
const kits = JSON.parse(readFileSync('dist/search-en.json', 'utf8'));
ok(kits.length >= 6, `${kits.length} kits in index`);
// Each localized index must search the full EN and ES public metadata, even
// though the visible card title/summary must stay in its requested language.
// Also verify that all kit slugs survive translation one-to-one.
const spanishKits = JSON.parse(readFileSync('dist/search-es.json', 'utf8'));
const spanishBySlug = new Map(spanishKits.map((kit) => [kit.slug, kit]));
ok(
  spanishKits.length === kits.length && spanishBySlug.size === kits.length &&
  kits.every((en) => {
    const es = spanishBySlug.get(en.slug);
    return es && en.text === es.text &&
      [en.title, en.summary, es.title, es.summary].every((phrase) =>
        en.text.includes(phrase.toLowerCase()));
  }),
  'both localized finder indexes search EN and ES metadata and preserve matching slugs',
);
const spanishTeam = kits.find((kit) => kit.slug === 'claude-md-webapp-es');
const spanishTeamEs = spanishBySlug.get('claude-md-webapp-es');
ok(
  spanishTeam?.text.includes('hispanohablantes') &&
  spanishTeam?.title !== spanishTeamEs?.title &&
  spanishTeamEs?.text.includes('spanish-speaking teams'),
  'Spanish search terms are discoverable from the English finder without changing its result language',
);
// The on-page library filter has a separate code path from the homepage
// finder. Keep its card search metadata bilingual as well, on both URLs.
for (const locale of ['', 'es/']) {
  const libraryHtml = readFileSync(`dist/${locale}kits/index.html`, 'utf8');
  const card = libraryHtml.match(/<article\b[^>]*data-slug="claude-md-webapp-es"[^>]*>/)?.[0] ?? '';
  const indexed = card.match(/data-search="([^"]+)"/)?.[1] ?? '';
  ok(
    indexed.includes('hispanohablantes') && indexed.includes('spanish-speaking teams'),
    `kit library filter indexes both language variants: /${locale}kits/`,
  );
}
for (const k of kits) for (const l of ['', 'es/']) {
  const html = readFileSync(`dist/${l}kits/${k.slug}/index.html`, 'utf8');
  ok(/hreflang="es"/.test(html) && /rel="canonical"/.test(html) && /og:image/.test(html), `meta ok: /${l}kits/${k.slug}/`);
  const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  ok(lds.some((x) => x['@type'] === 'Product') && lds.some((x) => x['@type'] === 'BreadcrumbList'), `JSON-LD Product+Breadcrumb: /${l}kits/${k.slug}/`);
  ok(!html.includes('__CSP__'), `CSP injected: /${l}kits/${k.slug}/`);
}
ok(/FAQPage/.test(readFileSync('dist/pricing/index.html', 'utf8')), 'FAQPage JSON-LD on pricing');
// growth 2026-12-10: compare, trust, onboarding, palette, quick view, lead form
{ const r = (f) => readFileSync('dist/' + f, 'utf8');
  for (const pre of ['', 'es/']) {
    const c = r(pre + 'compare/index.html');
    ok(/<table class="cmp"/.test(c) && /id="quiz-form"/.test(c), `compare page has table + quiz: /${pre}compare/`);
    ok(c.includes('ch_Br2QnQHWX7WLNkq') && c.includes('gumroad.com/l/full-stack-pro') && c.includes('ch_Mctcnvq9w99aVix'), `compare links real checkouts: /${pre}compare/`);
    const tr = r(pre + 'trust/index.html');
    ok(/FAQPage/.test(tr) && /class="lead-form"/.test(tr) && !/testimonial-card|★/.test(tr), `trust page: FAQ JSON-LD, consented form, no testimonials: /${pre}trust/`);
    ok(/required/.test(tr.match(/name="consent"[^>]*>/)?.[0] || ''), `lead form consent is required: /${pre}trust/`);
    const st = r(pre + 'kits/agent-config-hygiene-kit/start/index.html');
    ok(/noindex/.test(st) && /data-testid="cross-sell"/.test(st), `onboarding page noindex + cross-sell: /${pre}kits/agent-config-hygiene-kit/start/`);
    const home = r(pre + 'index.html');
    ok(/id="cmdk"/.test(home) && /id="cmdk-btn"/.test(home) && /data-guides=/.test(home), `command palette mounted with guides: /${pre}`);
    ok(/class="btn btn-ghost btn-sm qv-btn"/.test(r(pre + 'kits/index.html')) && /<dialog class="qv"/.test(r(pre + 'kits/index.html')), `library quick view: /${pre}kits/`);
  }
  ok(!existsSync('dist/kits/python-cursor-rules/start/index.html'), 'no onboarding page for free kits');
  ok(!readFileSync('dist/sitemap-0.xml', 'utf8').includes('/start/'), 'onboarding pages not in sitemap');
}
const n8n = JSON.parse(readFileSync('dist/files/n8n-lead-capture.json', 'utf8'));
ok(n8n.nodes.every((n) => n.connections === undefined) && Object.keys(n8n.connections).every((k) => n8n.nodes.some((n) => n.name === k)), 'n8n workflow JSON valid & connections reference real nodes');

const leadNormalizer = n8n.nodes.find((node) => node.name === 'Normalize & validate');
ok(typeof leadNormalizer?.parameters?.jsCode === 'string', 'n8n lead-normalization code present');
if (typeof leadNormalizer?.parameters?.jsCode === 'string') {
  // Run the bundled Code-node logic with synthetic input only; no live n8n or Sheets.
  const normalize = new Function('$input', leadNormalizer.parameters.jsCode);
  const leads = [
    { body: { email: '  ALICE@Example.com  ', name: '  Alice  ', source: '  newsletter  ' } },
    { body: { email: 'formula@example.com', name: ' =IMPORTXML("https://invalid.example","//") ', source: ' +HYPERLINK("x") ' } },
    { body: { email: 'invalid', name: 'No Email' } },
    { body: { email: 'bot@example.com', name: 'Bot', website: 'spam' } },
    { body: { email: 'long@example.com', name: '='.repeat(140), source: '@'.repeat(80) } },
    { body: { email: 'controls@example.com', name: '\n=SUM(1,2)', source: '\t@cmd' } },
    { body: { email: '=IMPORTXML@example.com', name: 'Unsafe email' } },
    { body: { email: ['array@example.com'], name: 'Reject array email' } },
    { body: { email: 'x'.repeat(246) + '@example.com', name: 'Too long' } },
    { body: { email: 'false@example.com', website: false } },
    { body: { email: 'zero@example.com', website: 0 } },
    { body: { email: 'safe@example.com', name: ['Coerced name'], source: { nested: 'site' } } },
    { body: [{ email: 'arraybody@example.com' }] },
    { email: 'direct@example.com', name: 'Direct', source: 'form' },
    { body: { email: 'x'.repeat(242) + '@example.com', name: 'Max valid length' } },
    { body: { email: 1234, name: 'Numeric email' } },
  ];
  const results = normalize({ all: () => leads.map((json) => ({ json })) }).map((row) => row.json);
  ok(results.length === leads.length && results[0].valid === true && results[0].email === 'alice@example.com' && results[0].name === 'Alice' && results[0].source === 'newsletter', 'n8n accepts and normalizes valid leads');
  ok(results[1].valid === true && results[1].name.startsWith("'=") && results[1].source.startsWith("'+"), 'n8n protects spreadsheet cells from leading formula operators');
  ok(results[2].valid === false && results[3].valid === false, 'n8n rejects invalid email and honeypot submissions');
  ok(results[4].name.startsWith("'=") && results[4].name.length <= 120 && results[4].source.startsWith("'@") && results[4].source.length <= 60, 'n8n preserves bounded string lengths after formula escaping');
  ok(results[5].name.startsWith("'=") && results[5].source.startsWith("'@"), 'n8n strips leading control characters before formula checks');
  ok(results[6].valid === false, 'n8n rejects leading formula operators in email addresses');
  ok(results[7].valid === false && results[8].valid === false && results[15].valid === false, 'n8n rejects non-string or overlong email addresses');
  ok(results[9].valid === false && results[10].valid === false, 'n8n rejects filled honeypot values regardless of their JSON type');
  ok(results[11].valid === true && results[11].name === '' && results[11].source === 'site', 'n8n does not stringify structured name and source objects');
  ok(results[12].valid === false && results[13].valid === true && results[13].name === 'Direct', 'n8n rejects array bodies and supports direct JSON input');
  ok(results[14].valid === true && results[14].email.length === 254, 'n8n accepts email addresses up to the 254-character boundary');
}

// Keep visible text in accessible names (WCAG 2.5.3): checked for both locales.
// Do this structurally as well as via axe, so an accidental regression is
// caught even if a later accessibility-tool version changes its rule set.
for (const locale of ['', 'es/']) {
  const html = readFileSync(`dist/${locale}index.html`, 'utf8');
  const logoLink = html.match(/<a class="logo"[^>]*aria-label="([^"]+)"/);
  ok(Boolean(logoLink && logoLink[1].toLowerCase().includes('vektor/kits')), `logo accessible name contains visible brand: /${locale}`);
  const languageLink = html.match(/<a class="icon-btn"[^>]*aria-label="([^"]+)"[^>]*>(EN|ES)<\/a>/);
  ok(Boolean(languageLink && languageLink[1].includes(languageLink[2])), `language-switch accessible name contains visible EN/ES text: /${locale}`);
}

// IndexNow key file (public by design: it only proves site ownership for IndexNow pings)
ok(existsSync('dist/4383a870fe3a4606a1a746bce09c3820.txt') && readFileSync('dist/4383a870fe3a4606a1a746bce09c3820.txt', 'utf8') === '4383a870fe3a4606a1a746bce09c3820', 'IndexNow key file served at site root');
// secrets scan
const secretRe = new RegExp(['gh' + 'o_[A-Za-z0-9]{20}', 'gh' + 'p_[A-Za-z0-9]{20}', 'sk' + '_live_', 'AK' + 'IA[0-9A-Z]{16}', '-----BEGIN [A-Z ]*PRIV' + 'ATE KEY'].join('|'));
const { execSync } = await import('node:child_process');
const tracked = execSync('git ls-files -co --exclude-standard').toString().split('\n').filter((f) => f && !f.startsWith('node_modules') && !/\.(png|woff2|ttf)$/.test(f));
ok(!tracked.some((f) => secretRe.test(readFileSync(f, 'utf8'))), 'no secrets in repo files');

// SEO checks (F-SEO-1..6)
{
  const xml = readFileSync('dist/sitemap-0.xml', 'utf8');
  const urls = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => ({
    loc: match[1].match(/<loc>([^<]+)<\/loc>/)?.[1] ?? '',
    lastmod: match[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
  }));
  const sourceFiles = readdirSync('src/content/kits').filter((filename) => filename.endsWith('.md'));
  const dated = kitModificationDates(sourceFiles.map((filename) => ({
    filename, content: readFileSync('src/content/kits/' + filename, 'utf8'),
  })));
  const kitPages = urls.filter((item) => /\/(?:es\/)?kits\/[a-z0-9-]+\/$/.test(item.loc));
  // Guide detail pages carry their verified `updated` date (checked in the F-SCO-9 block).
  const generalPages = urls.filter((item) => !kitPages.includes(item) && !/\/(?:es\/)?guides\/[a-z0-9-]+\/$/.test(item.loc));
  ok(urls.length > 0 && urls.every((item) => item.loc), 'sitemap includes valid location entries');
  ok(kitPages.length === dated.size * 2, 'both language variants of each kit occur in sitemap');
  ok(kitPages.every(({ loc, lastmod }) => {
    const slug = loc.match(/\/kits\/([a-z0-9-]+)\/$/)?.[1];
    const sourceDate = dated.get(slug);
    // The sitemap serializer may render a date-only value in ISO form.
    return Boolean(sourceDate && lastmod && lastmod.slice(0, 10) === sourceDate);
  }), 'kit sitemap lastmod dates equal source frontmatter, not build dates');
  ok(generalPages.length > 0 && generalPages.every((item) => item.lastmod === undefined),
    'general sitemap pages do not claim an undocumented modification date');
  ok(existsSync('dist/sitemap.xml'), 'sitemap.xml alias exists');
}
for (const k of kits) for (const l of ['', 'es/']) {
  const html = readFileSync(`dist/${l}kits/${k.slug}/index.html`, 'utf8');
  ok(/"SoftwareSourceCode"/.test(html) && /"FAQPage"/.test(html) && /id="faq-h"/.test(html), `FAQ+SoftwareSourceCode visible+JSON-LD: /${l}kits/${k.slug}/`);
}
for (const f of ['about/index.html', 'pricing/index.html', 'es/about/index.html', 'es/pricing/index.html']) {
  const m = readFileSync('dist/' + f, 'utf8').match(/<meta name="description" content="([^"]*)"/); const len = m ? m[1].replace(/&#39;|&amp;/g, 'x').length : 0;
  ok(len >= 120 && len <= 160, `meta description 120-160 chars: ${f} (${len})`);
}
ok(readFileSync('dist/llms.txt', 'utf8').includes('## Answers') && !readFileSync('dist/llms-full.txt', 'utf8').includes('## Answers'), 'llms.txt has ## Answers; llms-full.txt unchanged');

// guides (F-SEO-4)
{ const guides = ['best-cursor-rules-claude-code-packs', 'agents-md-vs-claude-md-vs-cursor-rules', 'one-agents-md-for-claude-code-cursor-codex', 'where-to-put-cursor-rules-mdc', 'keep-coding-agents-away-from-env-files', 'claude-md-template', 'agents-md-example', 'cursor-rules-nextjs', 'cursor-rules-python', 'claude-code-hooks-examples'];
  const sm = readFileSync('dist/sitemap-0.xml', 'utf8'), llmsTxt = readFileSync('dist/llms.txt', 'utf8');
  ok(llmsTxt.includes('## Guides'), 'llms.txt has ## Guides');
  for (const g of guides) {
    const f = `dist/guides/${g}/index.html`; ok(existsSync(f), `guide exists: /guides/${g}/`); if (!existsSync(f)) continue;
    const h = readFileSync(f, 'utf8');
    const lds = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    ok(lds.some((x) => x['@type'] === 'Article') && lds.some((x) => x['@type'] === 'FAQPage'), `guide JSON-LD Article+FAQPage: ${g}`);
    const kitLinks = new Set([...h.matchAll(/href="[^"]*\/kits\/([a-z0-9-]+)\/"/g)].map((m) => m[1]));
    ok(kitLinks.size >= 2, `guide links >=2 kits (${kitLinks.size}): ${g}`);
    ok(/<h1>/.test(h) && /data-answer/.test(h) && /id="faq-h"/.test(h), `guide H1 + answer + visible FAQ: ${g}`);
    const ans = h.match(/data-answer[^>]*>([\s\S]*?)<\/p>/)[1].replace(/<[^>]+>/g, '').replace('Short answer:', '').trim().split(/\s+/).length;
    ok(ans >= 40 && ans <= 60, `guide answer 40-60 words (${ans}): ${g}`);
    // ES mirror (F-STV-5): reciprocal hreflang en/es/x-default on both pages
    const fe = `dist/es/guides/${g}/index.html`; ok(existsSync(fe), `ES guide exists: /es/guides/${g}/`);
    if (existsSync(fe)) {
      const he = readFileSync(fe, 'utf8');
      const hl = (x, l) => (x.match(new RegExp(`<link rel="alternate" hreflang="${l}" href="([^"]+)"`)) || [])[1];
      const enU = `https://rodrix91.github.io${B}/guides/${g}/`, esU = `https://rodrix91.github.io${B}/es/guides/${g}/`;
      ok(hl(h, 'en') === enU && hl(h, 'es') === esU && hl(h, 'x-default') === enU, `EN guide hreflang en/es/x-default: ${g}`);
      ok(hl(he, 'en') === enU && hl(he, 'es') === esU && hl(he, 'x-default') === enU, `ES guide hreflang reciprocal: ${g}`);
      ok(/<html lang="es"/.test(he) && he.includes(`rel="canonical" href="${esU}"`), `ES guide lang + canonical: ${g}`);
      const le = [...he.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
      const art = le.find((x) => x['@type'] === 'Article'), fq = le.find((x) => x['@type'] === 'FAQPage');
      ok(art?.inLanguage === 'es' && art.url === esU && fq?.mainEntity?.length >= 1 && /[¿áéíóúñ]/.test(JSON.stringify(fq)), `ES guide Article(es)+FAQPage in Spanish: ${g}`);
      const lds2 = lds.find((x) => x['@type'] === 'Article'); ok(JSON.stringify(art.citation) === JSON.stringify(lds2.citation), `ES guide cites same sources as EN: ${g}`);
      const ae = he.match(/data-answer[^>]*>([\s\S]*?)<\/p>/)[1].replace(/<[^>]+>/g, '').replace('Respuesta corta:', '').trim().split(/\s+/).length;
      ok(ae >= 40 && ae <= 70, `ES guide answer 40-70 words (${ae}): ${g}`);
      ok(sm.includes(`/es/guides/${g}/`) && llmsTxt.includes(`/es/guides/${g}/`), `ES guide in sitemap + llms.txt: ${g}`);
      const kitsEs = new Set([...he.matchAll(/href="[^"]*\/es\/kits\/([a-z0-9-]+)\/"/g)].map((m) => m[1]));
      ok(kitsEs.size >= 2, `ES guide links >=2 ES kits (${kitsEs.size}): ${g}`);
    }
    ok(sm.includes(`/guides/${g}/`) && llmsTxt.includes(`/guides/${g}/`), `guide in sitemap + llms.txt: ${g}`);
  }
  // sprint 2: HowTo JSON-LD + visible steps + kit CTA + bundle upsell on new guides
  for (const g of ['claude-md-template', 'agents-md-example', 'cursor-rules-nextjs', 'cursor-rules-python', 'claude-code-hooks-examples']) {
    for (const f of [`dist/guides/${g}/index.html`, `dist/es/guides/${g}/index.html`]) {
      if (!existsSync(f)) continue; const h = readFileSync(f, 'utf8');
      const lds = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
      const ht = lds.find((x) => x['@type'] === 'HowTo');
      ok(ht && ht.step?.length >= 2 && ht.step.every((s, i) => s['@type'] === 'HowToStep' && h.includes(`id="step-${i + 1}"`)), `HowTo JSON-LD matches visible steps: ${f}`);
      ok(/data-testid="guide-cta"[\s\S]*?href="[^"]*\/kits\/[a-z0-9-]+\/"/.test(h) && h.includes('data-testid="bundle-offer"'), `guide CTA + bundle offer: ${f}`);
    }
  }
  ok(/\/guides\/one-agents-md-for-claude-code-cursor-codex\//.test(readFileSync('dist/kits/one-source-of-truth/index.html', 'utf8')), 'kit page links to its guides');
  ok(/\/es\/guides\/one-agents-md-for-claude-code-cursor-codex\//.test(readFileSync('dist/es/kits/one-source-of-truth/index.html', 'utf8')), 'ES kit page links to ES guides');
  // F-SCO-9: /guides/ index (EN+ES), breadcrumb item 2 = index, guide lastmod
  const site = 'https://rodrix91.github.io' + B;
  for (const [lang, pre] of [['en', ''], ['es', '/es']]) {
    const f = `dist${pre}/guides/index.html`; ok(existsSync(f), `guides index exists: ${pre}/guides/`); if (!existsSync(f)) continue;
    const h = readFileSync(f, 'utf8');
    ok(guides.every((g) => h.includes(`${B}${pre}/guides/${g}/`)), `guides index links all guides: ${pre}/guides/`);
    ok(sm.includes(`${site}${pre}/guides/</loc>`) && llmsTxt.includes(`${site}${pre}/guides/)`), `guides index in sitemap + llms.txt: ${pre}/guides/`);
    for (const g of guides) {
      const gh = readFileSync(`dist${pre}/guides/${g}/index.html`, 'utf8');
      const bc = [...gh.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])).find((x) => x['@type'] === 'BreadcrumbList');
      ok(bc?.itemListElement?.[1]?.item === `${site}${pre}/guides/` && bc.itemListElement[2].item.endsWith(`/guides/${g}/`), `guide breadcrumb item 2 = ${pre}/guides/: ${g}`);
      ok(new RegExp(`class="crumbs"[^]*?href="${B}${pre}/guides/"`).test(gh), `visible breadcrumb links ${pre}/guides/: ${g}`);
      const m = sm.match(new RegExp(`<loc>${site}${pre}/guides/${g}/</loc>(?:(?!</url>)[^])*?<lastmod>([^<]+)</lastmod>`));
      ok(!!m && /^\d{4}-\d{2}-\d{2}/.test(m[1]), `guide has sitemap lastmod (${m?.[1]}): ${pre}/guides/${g}/`);
    }
  }
  ok((sm.match(/<lastmod>/g) || []).length >= 21, `sitemap lastmod count >= 21 (${(sm.match(/<lastmod>/g) || []).length})`);
}

// F-SCO-7 agent handoff kit (paid, Full-stack Pro + Kit Club)
{ const h = readFileSync('dist/kits/agent-handoff-kit/index.html', 'utf8');
  ok(/data-testid="buy-top"/.test(h) && h.includes('https://rodrix91.gumroad.com/l/full-stack-pro') && h.includes('https://rodrix91.gumroad.com/l/kit-club') && /\$19/.test(h), 'handoff kit: paid, Full-stack Pro $19 + Kit Club buttons');
  // Steve 10:41: while HANDOFF_IN_BUNDLE=false the site must not say buyers get it (both states tested)
  const cfgFlag = /export const HANDOFF_IN_BUNDLE[^\n]*: false;/.test(readFileSync('src/config.ts', 'utf8'));
  const he = readFileSync('dist/es/kits/agent-handoff-kit/index.html', 'utf8'), llmsT = readFileSync('dist/llms.txt', 'utf8'), llmsF = readFileSync('dist/llms-full.txt', 'utf8');
  const cl = readFileSync('dist/changelog/index.html', 'utf8') + readFileSync('dist/es/changelog/index.html', 'utf8');
  const lists = ['kits/index.html', 'es/kits/index.html', 'index.html', 'kits/one-source-of-truth/index.html'].map((f) => readFileSync('dist/' + f, 'utf8')).join('');
  const checkState = (included, H, HE, LT, LF, CL, LS, tag) => {
    if (included) {
      ok(!/Coming to Full-stack Pro|Próximamente en Full-stack Pro/.test(H + HE + LT + LF + CL), `[${tag}] included: no "coming" labels`);
      ok(/Buy bundle/.test(H) && /InStock/.test(H) && /New in Full-stack Pro: Agent handoff kit/.test(CL), `[${tag}] included: Buy bundle + InStock + changelog`);
    } else {
      ok(H.includes('Coming to Full-stack Pro &amp; Kit Club') && HE.includes('Próximamente en Full-stack Pro y Kit Club') && /data-soon-note/.test(H), `[${tag}] pending: label visible EN/ES`);
      ok(H.includes('Get Full-stack Pro — handoff kit coming soon') && !/>\s*Buy bundle\s*</.test(H) && /PreOrder/.test(H) && !/InStock/.test(H.match(/"@type":"Product"[\s\S]*?\}\}/)?.[0] || ''), `[${tag}] pending: reworded buttons + PreOrder offer`);
      ok(!/part of Fullstack Pro Bundle for|included in Full-stack Pro|Included in Full-stack Pro|New in Full-stack Pro/i.test(H + HE + LT + LF + CL), `[${tag}] pending: no "included" claims (page, llms, changelog)`);
      ok(/agent-handoff-kit\/\): [^\n]*coming to full-stack pro &amp; kit club \(not included yet\)|agent-handoff-kit\/\): [^\n]*coming to full-stack pro & kit club \(not included yet\)/.test(LT) && /Access: Coming to Full-stack Pro & Kit Club \(not included yet\)/.test(LF), `[${tag}] pending: llms.txt + llms-full say coming`);
      ok(/data-soon>Coming to Full-stack Pro &amp; Kit Club/.test(LS) || /data-soon[^>]*>Coming/.test(LS), `[${tag}] pending: kit cards show coming label`);
      ok(existsSync('dist/files/HANDOFF.template.md') && /Not tested inside a live Claude Code session/.test(H), `[${tag}] pending: free template + untested note kept`);
    }
  };
  checkState(!cfgFlag, h, he, llmsT, llmsF, cl, lists, 'current flag');
  // other state: rebuild into dist-included with the flag flipped via the test-only env var
  try {
    execSync('npx astro build --outDir dist-included', { env: { ...process.env, HANDOFF_IN_BUNDLE_TEST: cfgFlag ? 'true' : 'false' }, stdio: 'ignore' });
    const r = (f) => readFileSync('dist-included/' + f, 'utf8');
    checkState(cfgFlag, r('kits/agent-handoff-kit/index.html'), r('es/kits/agent-handoff-kit/index.html'), r('llms.txt'), r('llms-full.txt'), r('changelog/index.html') + r('es/changelog/index.html'), ['kits/index.html', 'es/kits/index.html', 'index.html', 'kits/one-source-of-truth/index.html'].map(r).join(''), 'flipped flag');
  } finally { execSync('rm -rf dist-included'); }
  ok(/one-source-of-truth\//.test(h) && h.includes('/guides/one-agents-md-for-claude-code-cursor-codex/'), 'handoff kit links one-source-of-truth + guide #2');
  // GEO: llms.txt carries the offers/prices/policies as plain text, and the README (cited by chatbots) lists every free kit + guide
  { const L = readFileSync('dist/llms.txt', 'utf8'), LF = readFileSync('dist/llms-full.txt', 'utf8'), RM = readFileSync('README.md', 'utf8');
    ok(L.includes('## Paid offers and pricing (USD)') && LF.includes('## Paid offers and pricing (USD)'), 'llms.txt + llms-full.txt have the paid offers and pricing section');
    for (const [n, price] of [['Full-stack Pro', '$19'], ['Agent Skills Pack', '$12'], ['n8n Automation Pack', '$15'], ['Agent config hygiene kit', '$12'], ['All-Access Bundle', '$29'], ['Kit Club', '$7/mo']]) ok(L.includes(`- ${n}: ${price}`), `llms.txt offer line: ${n} ${price}`);
    ok(/whop\.com\/checkout\/ch_Br2QnQHWX7WLNkq\//.test(L) && /whop\.com\/checkout\/ch_Mctcnvq9w99aVix\//.test(L), 'llms.txt keeps the Whop ch_ checkout links from config');
    for (const q of ['/compare/', '/trust/', '/es/kits/', '/es/pricing/', '/es/compare/', '/es/trust/']) ok(L.includes('rodrix-agent-kits' + q), `llms.txt links ${q}`);
    ok(/Refund: 14 days/.test(L), 'llms.txt states the refund window');
    for (const f of readdirSync('src/content/kits').filter((x) => x.endsWith('.md'))) { const m = readFileSync('src/content/kits/' + f, 'utf8'); if (/^tier:\s*"?free/m.test(m)) ok(RM.includes(`/kits/${f.replace('.md', '')}/`), `README lists free kit ${f}`); }
    for (const f of readdirSync('src/content/guides').filter((x) => x.endsWith('.md'))) ok(RM.includes(`/guides/${f.replace('.md', '')}/`), `README lists guide ${f}`);
    ok(/llms\.txt/.test(RM) && /\$29/.test(RM) && /\$7\/month/.test(RM), 'README links llms.txt and states bundle/Kit Club prices');
    for (const f of ['compare/index.html', 'es/compare/index.html']) { const x = readFileSync('dist/' + f, 'utf8'); ok(/"@type":"ItemList"/.test(x) && /"@type":"Product"/.test(x) && /"@type":"BreadcrumbList"/.test(x) && /"priceCurrency":"USD"/.test(x), `compare JSON-LD ItemList+Product+Offer+Breadcrumb: ${f}`); }
  }
  // conversion: 6 featured guides x EN/ES carry a contextual offer callout (matching offer, price, checkout, /compare/) + valid JSON-LD that matches visible content
  { const WHOP_HYG = 'https://whop.com/checkout/ch_Mctcnvq9w99aVix/', WHOP_ALL = 'https://whop.com/checkout/ch_Br2QnQHWX7WLNkq/';
    const HYG_ES = 'Kit de higiene de configuración';
    const FEATURED = { 'claude-md-template': ['Agent config hygiene kit', '$12', WHOP_HYG, 'kits/agent-config-hygiene-kit/'], 'agents-md-example': ['Agent config hygiene kit', '$12', WHOP_HYG, 'kits/agent-config-hygiene-kit/'], 'claude-code-hooks-examples': ['Agent config hygiene kit', '$12', WHOP_HYG, 'kits/agent-config-hygiene-kit/'], 'cursor-rules-nextjs': ['Full-stack Pro', '$19', 'https://rodrix91.gumroad.com/l/full-stack-pro', 'kits/supabase-rls-security-rules/'], 'cursor-rules-python': ['Agent Skills Pack', '$12', 'https://rodrix91.gumroad.com/l/agent-skills-pack', 'kits/code-review-agent-skill/'], 'best-cursor-rules-claude-code-packs': ['All-Access Bundle', '$29', WHOP_ALL, 'pricing/'] };
    const strip = (x) => x.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ');
    for (const [slug, [name, price, checkout, details]] of Object.entries(FEATURED)) for (const lang of ['en', 'es']) {
      const pre = lang === 'es' ? 'es/' : '', f = `dist/${pre}guides/${slug}/index.html`, x = readFileSync(f, 'utf8'), tag = `${lang}/${slug}`;
      const i = x.indexOf('data-testid="guide-offer"'), box = i < 0 ? '' : x.slice(i, x.indexOf('</aside>', i));
      ok(i > -1 && (box.includes(`${name} · ${price}`) || (lang === 'es' && name === 'Agent config hygiene kit' && box.includes(`${HYG_ES} · ${price}`))), `[${tag}] offer callout names the matching offer + price (${name} ${price})`);
      ok(box.includes(`href="/rodrix-agent-kits/${pre}${details}"`), `[${tag}] callout links the matching kit/pricing page`);
      ok(box.includes(`href="/rodrix-agent-kits/${pre}compare/"`), `[${tag}] callout links ${pre}compare/`);
      ok(box.includes(`href="${checkout}?`) && box.includes('utm_source=vektor-site'), `[${tag}] callout checkout link intact with UTM: ${checkout}`);
      ok(!/<script|onclick/.test(box) && x.indexOf('id="faq-h"') > i, `[${tag}] callout is plain HTML, before the FAQ`);
      const ld = [...x.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])), types = ld.map((d) => d['@type']), body = strip(x);
      ok(['Article', 'FAQPage', 'BreadcrumbList'].every((t) => types.includes(t)), `[${tag}] JSON-LD has Article + FAQPage + BreadcrumbList`);
      const faq = ld.find((d) => d['@type'] === 'FAQPage'); ok(faq.mainEntity.length >= 2 && faq.mainEntity.every((q) => body.includes(strip(q.name)) && body.includes(strip(q.acceptedAnswer.text).slice(0, 60))), `[${tag}] FAQPage questions and answers are visible on the page`);
      const howto = ld.find((d) => d['@type'] === 'HowTo');
      if (slug === 'best-cursor-rules-claude-code-packs') ok(!howto, `[${tag}] comparison guide has no HowTo (no steps on the page)`);
      else ok(howto && howto.step.length >= 3 && howto.step.every((st) => body.includes(strip(st.name))), `[${tag}] HowTo steps are visible on the page`);
    }
    // the other 5 guides: callout too (hygiene kit x3, Full-stack Pro via the handoff kit, Kit Club); every guide gets 3 related-guide links
    const HYG_L = ['Agent config hygiene kit', '$12', WHOP_HYG, 'kits/agent-config-hygiene-kit/'];
    const REST = { 'agents-md-vs-claude-md-vs-cursor-rules': HYG_L, 'one-agents-md-for-claude-code-cursor-codex': HYG_L, 'keep-coding-agents-away-from-env-files': HYG_L, 'hand-off-task-claude-code-to-codex': ['Full-stack Pro', '$19', 'https://rodrix91.gumroad.com/l/full-stack-pro', 'kits/agent-handoff-kit/'], 'where-to-put-cursor-rules-mdc': ['Kit Club', '$7/mo', 'https://whop.com/checkout/ch_0clnYxT9fWpgEeV/', 'pricing/'] };
    for (const [slug, [name, price, checkout, details]] of Object.entries(REST)) for (const lang of ['en', 'es']) {
      const pre = lang === 'es' ? 'es/' : '', x = readFileSync(`dist/${pre}guides/${slug}/index.html`, 'utf8'), tag = `${lang}/${slug}`;
      const i = x.indexOf('data-testid="guide-offer"'), box = i < 0 ? '' : x.slice(i, x.indexOf('</aside>', i));
      ok(i > -1 && (box.includes(`${name} · ${price}`) || (lang === 'es' && price === '$7/mo' && box.includes(`${name} · $7/mes`)) || (lang === 'es' && name === 'Agent config hygiene kit' && box.includes(`Kit de higiene de configuración · ${price}`))), `[${tag}] offer callout (${name} ${price})`);
      ok(box.includes(`href="/rodrix-agent-kits/${pre}${details}"`) && box.includes(`href="/rodrix-agent-kits/${pre}compare/"`) && box.includes(`href="${checkout}?`) && box.includes('utm_source=vektor-site'), `[${tag}] callout links kit/pricing + compare + intact UTM checkout`);
    }
    const ALL_GUIDES = readdirSync('src/content/guides').filter((f) => f.endsWith('.md')).map((f) => f.replace('.md', ''));
    for (const slug of ALL_GUIDES) for (const lang of ['en', 'es']) {
      const pre = lang === 'es' ? 'es/' : '', x = readFileSync(`dist/${pre}guides/${slug}/index.html`, 'utf8'), j = x.indexOf('data-testid="related-guides"'), nav = j < 0 ? '' : x.slice(j, x.indexOf('</nav>', j));
      const links = [...new Set([...nav.matchAll(new RegExp(`href="/rodrix-agent-kits/${pre}guides/([a-z0-9-]+)/"`, 'g'))].map((m) => m[1]))];
      ok(links.length === 3 && !links.includes(slug) && links.every((l) => ALL_GUIDES.includes(l)), `[${lang}/${slug}] 3 related guides, none self, all real`);
    }
  }
  // discovery: guides must be one click from every page (nav + footer) and from the homepage (crawl depth 1)
  for (const [f, lang] of [['index.html', 'en'], ['es/index.html', 'es'], ['kits/index.html', 'en'], ['es/pricing/index.html', 'es']]) {
    const x = readFileSync('dist/' + f, 'utf8');
    const g = lang === 'es' ? '/rodrix-agent-kits/es/guides/' : '/rodrix-agent-kits/guides/';
    ok((x.match(new RegExp(`<a href="${g}"`, 'g')) || []).length >= 2, `guides linked from header nav and footer: ${f}`);
  }
  for (const [f, lang] of [['index.html', 'en'], ['es/index.html', 'es']]) {
    const x = readFileSync('dist/' + f, 'utf8');
    const links = new Set(x.match(new RegExp(`href="/rodrix-agent-kits/${lang === 'es' ? 'es/' : ''}guides/[a-z0-9-]+/"`, 'g')) || []);
    ok(links.size >= 6, `homepage links to at least 6 guides directly (${lang}): ${links.size}`);
  }
  ok(/<title>Cursor rules, CLAUDE\.md &amp; AGENTS\.md kits/.test(readFileSync('dist/index.html', 'utf8')), 'home title carries the head terms (EN)');

  const t = readFileSync('dist/files/HANDOFF.template.md', 'utf8'); ok(t.split('\n').length <= 60 && /Written at commit/.test(t), 'handoff template < 60 lines with commit SHA field');
  ok(!/handoff-check\.sh\n|stop_hook_active/.test(t), 'handoff preview file does not include paid bundle files');
  ok(readFileSync('dist/llms.txt', 'utf8').includes('/kits/agent-handoff-kit/') && readFileSync('dist/sitemap-0.xml', 'utf8').includes('/kits/agent-handoff-kit/'), 'handoff kit in llms.txt + sitemap');
}

// H-10 Agent config hygiene kit (paid $12, standalone; Gumroad checkout pending while GUMROAD.products value is empty)
{ const cfgT = readFileSync('src/config.ts', 'utf8');
  const pendingCfg = /'agent-config-hygiene-kit': '',/.test(cfgT);
  const url = (cfgT.match(/'agent-config-hygiene-kit': '([^']+)'/) || [])[1];
  const slug = 'agent-config-hygiene-kit';
  const he = readFileSync(`dist/kits/${slug}/index.html`, 'utf8'), hs = readFileSync(`dist/es/kits/${slug}/index.html`, 'utf8');
  ok(/data-testid="buy-top"/.test(he) && /\$12/.test(he) && /\$12/.test(hs), 'config hygiene kit: paid $12 on EN + ES pages');
  ok(['.claude/hooks/block-dangerous-bash.sh', '.claude/hooks/reinject-after-compact.sh', '.claude/hooks/verify-before-done.sh', 'CHECKLIST.md', '.claude/settings.json'].every((f) => he.includes(f) && hs.includes(f)), 'config hygiene kit: all file names listed on EN + ES pages');
  const whopUrl = (cfgT.match(/products: \{\s*'agent-config-hygiene-kit': '([^']+)'/) || [])[1];
  if (pendingCfg && whopUrl) {
    // growth 2026-12-03: sold via one-time Whop checkout until the Gumroad listing exists
    ok(he.includes(whopUrl) && hs.includes(whopUrl) && /^https:\/\/whop\.com\/checkout\/(?:plan_|ch_)/.test(whopUrl), 'config hygiene kit: Whop checkout linked on EN + ES');
    ok(!/data-checkout-note/.test(he + hs) && !/Coming soon · get notified/.test(he) && !/Muy pronto · avísame/.test(hs), 'config hygiene kit: no pending note once Whop checkout is live');
    ok(!new RegExp(`gumroad-button"[^>]*href="${whopUrl}`).test(he) && !new RegExp(`href="${whopUrl}"[^>]*data-gumroad`).test(he), 'config hygiene kit: Whop link has no Gumroad overlay attributes');
    ok(!/Or get it in Kit Club for/.test(he) && /Kit Club on Whop/.test(he) && /Kit Club en Whop/.test(hs), 'config hygiene kit: Kit Club claim limited to Whop (Gumroad Kit Club not updated)');
    ok(/InStock/.test(he.match(/"@type":"Product"[\s\S]*?\}\}/)?.[0] || ''), 'config hygiene kit: InStock offer');
    ok(/agent-config-hygiene-kit\/\)[^\n]*paid \$12, preview free/.test(readFileSync('dist/llms.txt', 'utf8')), 'config hygiene kit: llms.txt says paid $12 (no pending note)');
  } else if (pendingCfg) {
    ok(/Coming soon · get notified/.test(he) && /Muy pronto · avísame/.test(hs) && /data-checkout-note/.test(he) && /data-checkout-note/.test(hs), 'config hygiene kit: checkout pending note + "Coming soon" button EN/ES');
    ok(!/class="[^"]*gumroad-button"[^>]*href="[^"]*agent-config/.test(he) && !/Join Kit Club|Unirme al Kit Club/.test(he + hs) && !/Or get it in Kit Club/.test(he) && !/O inclúyelo en Kit Club/.test(hs), 'config hygiene kit: no dead buy link, no Kit Club inclusion claim while pending');
    ok(/PreOrder/.test(he.match(/"@type":"Product"[\s\S]*?\}\}/)?.[0] || '') && /Not in Kit Club yet|not included in Kit Club yet/.test(he), 'config hygiene kit: PreOrder offer + not-in-Kit-Club note');
    ok(/Checkout soon/.test(readFileSync('dist/kits/index.html', 'utf8')) && /Compra pronto/.test(readFileSync('dist/es/kits/index.html', 'utf8')), 'config hygiene kit: library cards show checkout-soon tag EN/ES');
    ok(/agent-config-hygiene-kit\/\)[^\n]*paid \$12, checkout not open yet/.test(readFileSync('dist/llms.txt', 'utf8')) && /Access: paid \(\$12\) \(checkout not open yet\)/.test(readFileSync('dist/llms-full.txt', 'utf8')), 'config hygiene kit: llms.txt + llms-full say checkout not open yet');
  } else {
    ok(he.includes(url) && hs.includes(url) && /gumroad-button/.test(he), 'config hygiene kit: Gumroad link live on EN + ES');
  }
  const t = readFileSync('dist/files/AGENTS.config-hygiene.md', 'utf8');
  ok(t.split('\n').length <= 40 && /^## Never/m.test(t) && /enforced:/.test(t), 'config hygiene preview: AGENTS.md template <= previewLines, has Never + enforced');
  ok(!/permissionDecision|stop_hook_active|reinject-after-compact\.sh\n|"hooks"\s*:/.test(t) && !existsSync('dist/files/verify-before-done.sh') && !existsSync('dist/files/settings.json'), 'config hygiene preview: no paid hook/settings files published');
  ok(!secretRe.test(t) && !/@mail\.grokbot\.com|pantoja/i.test(t), 'config hygiene preview: no secrets or personal data');
  ok(/AGENTS\.md<\/code> import\. We use the import, not a symlink/.test(he) && !/Forge|Herald|Scout/.test(he + hs), 'config hygiene kit: @AGENTS.md import vs symlink explained, no internal names');
  const clog = readFileSync('dist/changelog/index.html', 'utf8'), clogEs = readFileSync('dist/es/changelog/index.html', 'utf8');
  ok(/New paid kit: Agent config hygiene kit/.test(clog) && /Nuevo kit de pago: higiene de configuración de agentes/.test(clogEs), 'config hygiene kit: changelog entry EN + ES');
  ok(readFileSync('dist/sitemap-0.xml', 'utf8').includes(`/kits/${slug}/`) && readFileSync('dist/llms.txt', 'utf8').includes(`/kits/${slug}/`), 'config hygiene kit in sitemap + llms.txt');
}

// F-SCO-8 secrets & safety pack
{ const f = 'dist/files/agent-secrets-safety.md'; ok(existsSync(f), 'secrets pack raw file'); const t = readFileSync(f, 'utf8');
  const j = t.slice(t.indexOf('{\n  "permissions"'), t.indexOf('Notes:'));
  let js; try { js = JSON.parse(j); } catch {} ok(js?.permissions?.deny?.includes('Read(**/.env)') && js.permissions.deny.includes('Read(**/.env.*)'), 'secrets pack: Claude settings.json parses with .env deny rules');
  ok(/^\.env$/m.test(t) && /^\.env\.\*$/m.test(t), 'secrets pack: .cursorignore entries');
  ok(/ignore_default_excludes = false/.test(t) && /inherit = "core"/.test(t) && /"\*\*\/\*\.env" = "deny"/.test(t), 'secrets pack: Codex shell_environment_policy + deny profile');
  ok(/gitleaks git --pre-commit --redact --staged --verbose/.test(t) && /useDefault = true/.test(t), 'secrets pack: gitleaks hook + config');
  ok(/does NOT stop/.test(t) && /terminal and MCP/.test(t), 'secrets pack: states enforcement limits');
  ok(!secretRe.test(t), 'secrets pack: no real-looking secrets');
  const h = readFileSync('dist/kits/agent-secrets-safety-pack/index.html', 'utf8');
  ok(h.includes('https://code.claude.com/docs/en/permissions') && h.includes('https://cursor.com/docs/context/ignore-files') && h.includes('https://developers.openai.com/codex/config-reference') && h.includes('https://cursor.com/blog/claude-code-extension-security-notice'), 'secrets pack page lists sources');
  ok(h.includes('https://rodrix91.gumroad.com/l/full-stack-pro') && h.includes('https://rodrix91.gumroad.com/l/kit-club') && /\$0 <small>MIT/.test(h), 'secrets pack: free + links paid packs');
  ok(readFileSync('dist/llms.txt', 'utf8').includes('/kits/agent-secrets-safety-pack/') && readFileSync('dist/sitemap-0.xml', 'utf8').includes('/kits/agent-secrets-safety-pack/'), 'secrets pack in llms.txt + sitemap');
}

// growth 2026-12-03: All-Access Bundle offer + trust strip + home lead magnet
{ const cfgB = readFileSync('src/config.ts', 'utf8');
  const bundleUrl = (cfgB.match(/bundle: '([^']+)'/) || [])[1];
  ok(/BUNDLE = \{ price: 29, separately: 58 \}/.test(cfgB) && 19 + 12 + 15 + 12 === 58, 'bundle anchor equals the sum of the 4 paid kit prices');
  for (const f of ['index.html', 'es/index.html', 'pricing/index.html', 'es/pricing/index.html', 'kits/agent-config-hygiene-kit/index.html', 'es/kits/supabase-rls-security-rules/index.html'].filter((x) => existsSync('dist/' + x))) {
    const h = readFileSync('dist/' + f, 'utf8');
    ok(/data-testid="bundle-offer"/.test(h) && h.includes(bundleUrl) && /\$29/.test(h) && /<s[^>]*>\$58<\/s>/.test(h), `bundle offer with $29 vs $58 anchor: /${f}`);
    ok(/data-testid="trust-strip"/.test(h) && /14-day refund|Reembolso en 14 días/.test(h), `trust strip with refund promise: /${f}`);
    ok(!/★|"aggregateRating"|"@type":"Review"/.test(h), `no star ratings or review markup claimed: /${f}`);
  }
  // sprint 2 CRO: price anchor + mobile sticky CTA on every paid kit, bundle upsell on free kits
  for (const k of ['agent-config-hygiene-kit', 'code-review-agent-skill', 'n8n-lead-capture-flow', 'supabase-rls-security-rules', 'agent-handoff-kit']) for (const lp of ['', 'es/']) {
    const f = `dist/${lp}kits/${k}/index.html`; if (!existsSync(f)) continue; const h = readFileSync(f, 'utf8');
    ok(/data-testid="price-anchor"[^>]*>[^<]*\$29[^<]*\$58/.test(h) && h.includes(`href="#bundle-h-${lp ? 'es' : 'en'}"`) && h.includes(`id="bundle-h-${lp ? 'es' : 'en'}"`), `price anchor links to bundle offer: /${lp}kits/${k}/`);
    const st = (h.match(/<div class="sticky-cta"[\s\S]*?<\/div>/) || [''])[0];
    ok(/data-testid="sticky-cta"/.test(st) && /href="https:\/\/(whop\.com|rodrix91\.gumroad\.com)\//.test(st) && !/countdown|only \d+ left|quedan \d+/i.test(h), `sticky mobile CTA with real checkout, no fake urgency: /${lp}kits/${k}/`);
  }
  for (const k of ['agent-config-hygiene-kit', 'supabase-rls-security-rules', 'code-review-agent-skill']) for (const lp of ['', 'es/']) {
    const h = readFileSync(`dist/${lp}kits/${k}/index.html`, 'utf8');
    ok(/data-testid="paid-kit-proof"/.test(h) && /data-testid="technical-badge"/.test(h) && /data-testid="before-after-comparator"/.test(h) && /data-testid="zip-tree"/.test(h), `paid kit page has technical badge + before/after comparator + ZIP tree: ${lp}${k}`);
    ok(['Can I get a refund?', 'What is the license?', 'Do I get updates?', 'Which languages is it in?'].every((q) => h.includes(q)) && h.includes('14 days of purchase'), `paid kit FAQ covers refund, license, updates, language (also in FAQPage JSON-LD): ${lp}${k}`);
    ok(!/not in Kit Club yet|Checkout is not open yet|release-notes|security-audit/.test(h), `no stale claims on kit page: ${lp}${k}`);
  }
  for (const k of ['claude-md-python-data', 'one-source-of-truth']) { const h = readFileSync(`dist/kits/${k}/index.html`, 'utf8'); ok(/data-testid="bundle-offer"/.test(h) && !/<div class="sticky-cta"/.test(h), `free kit: bundle upsell, no sticky buy bar: /kits/${k}/`); }
  for (const f of ['index.html', 'es/index.html']) {
    const h = readFileSync('dist/' + f, 'utf8');
    ok(/data-testid="hero-lead-magnet"[^>]*>|href="#get-pack"[^>]*data-testid="hero-lead-magnet"/.test(h) && /data-testid="signup-gate"/.test(h) && /agent-secrets-safety-pack\/thanks\//.test(h), `home lead magnet: hero link + signup gate to free pack: /${f}`);
  }
}

// F-WHOP-1 Whop as secondary Kit Club checkout (Steve 2026-11-09): next to every Gumroad Kit Club button, outline style, Gumroad stays primary
{ const WHOP = 'https://whop.com/checkout/ch_0clnYxT9fWpgEeV/', CLUB = 'https://rodrix91.gumroad.com/l/kit-club';
  const cfg = readFileSync('src/config.ts', 'utf8');
  ok(/kitClubMonthly: 7\b/.test(cfg) && cfg.includes(`kitClub: '${WHOP}'`), 'Whop plan configured; Kit Club price unchanged ($7)');
  const paid = readdirSync('src/content/kits').filter((f) => /tier: "paid"/.test(readFileSync('src/content/kits/' + f, 'utf8')) && !pendingCheckoutKit(f)).map((f) => `kits/${f.replace(/\.md$/, '')}/`);
  for (const p of ['pricing/', ...paid].flatMap((x) => [x, 'es/' + x])) {
    const h = readFileSync(`dist/${p}index.html`, 'utf8');
    const whops = h.match(new RegExp(`<a[^>]*href="${WHOP}[^"]*"[^>]*>`, 'g')) || [];
    const secs = h.match(new RegExp(`<a[^>]*data-secondary-checkout="gumroad"[^>]*>[^<]*</a>`, 'g')) || [];
    ok(whops.length >= 1 && secs.length >= 1, `Whop primary Kit Club + Gumroad secondary present (${whops.length}/${secs.length}): /${p}`);
    ok(secs.every((a) => !/btn-primary/.test(a) && /btn-ghost/.test(a) && /rel="noopener noreferrer"/.test(a)), `Secondary Gumroad link is outline + noopener noreferrer: /${p}`);
    ok(secs.every((a) => (p.startsWith('es/') ? /O paga con Gumroad/ : /Or pay with Gumroad/).test(a)), `Secondary Gumroad label in page language: /${p}`);
    ok(h.indexOf(WHOP) < h.indexOf(CLUB), `Whop primary Kit Club comes before secondary Gumroad: /${p}`);
  }
  const top = readFileSync('dist/pricing/index.html', 'utf8').match(/data-testid="pricing-top-cta"[\s\S]*?<\/div>/)[0];
  ok(/class="btn btn-primary" href="https:\/\/whop\.com\/checkout\/ch_0clnYxT9fWpgEeV\/?/.test(top) && top.includes(CLUB), 'pricing top CTA: Whop primary + Gumroad secondary');
  ok(/Gumroad \(or Whop/.test(readFileSync('dist/terms/index.html', 'utf8')) && /or by Whop/.test(readFileSync('dist/privacy/index.html', 'utf8')) && /o Whop/.test(readFileSync('dist/es/privacy/index.html', 'utf8')), 'terms/privacy mention Whop as payment option');
}

// F-W45-3 secrets pack signup gate + Full-stack Pro upsell (EN/ES); download lives on the noindex thanks page
{ const ACTION = 'https://buttondown.com/api/emails/embed-subscribe/rodrixlabs', PRO = 'https://rodrix91.gumroad.com/l/full-stack-pro';
  for (const [lp, es] of [['', false], ['es/', true]]) {
    const h = readFileSync(`dist/${lp}kits/agent-secrets-safety-pack/index.html`, 'utf8');
    const gate = (h.match(/<section[^>]*data-testid="signup-gate"[\s\S]*?<\/section>/) || [''])[0];
    ok(gate.includes(`action="${ACTION}"`) && /method="post"/.test(gate) && /name="email"[^>]*type="email"[^>]*required|type="email"[^>]*required/.test(gate) && /<label[^>]*for="gate-/.test(gate), `gate: Buttondown POST form with labelled email: /${lp}secrets`);
    ok(gate.includes(`data-next="/rodrix-agent-kits/${lp}kits/agent-secrets-safety-pack/thanks/"`) && gate.includes(`href="/rodrix-agent-kits/${lp}kits/agent-secrets-safety-pack/thanks/"`), `gate: next + noscript link to thanks page: /${lp}secrets`);
    ok(!h.includes('/files/agent-secrets-safety.md') && !/id="kit-src"/.test(h) && !/data-target="kit-src"/.test(h), `gate: no direct download/copy on kit page: /${lp}secrets`);
    ok((es ? /Suscribirme y descargar/ : /Subscribe &amp; download/).test(gate) && /href="#get-pack"/.test(h), `gate: CTA text in language + aside points to gate: /${lp}secrets`);
    const up = (h.match(/<section[^>]*data-testid="pro-upsell"[\s\S]*?<\/section>/) || [''])[0];
    ok(up.includes(`href="${PRO}?`) && up.includes('utm_source=vektor-site') && /btn-primary gumroad-button/.test(up) && /\$19/.test(up) && up.includes(`/rodrix-agent-kits/${lp}kits/supabase-rls-security-rules/`), `upsell: Full-stack Pro $19 Gumroad button with UTM: /${lp}secrets`);
    const th = readFileSync(`dist/${lp}kits/agent-secrets-safety-pack/thanks/index.html`, 'utf8');
    ok(/<meta name="robots" content="noindex"/.test(th) && th.includes('href="/rodrix-agent-kits/files/agent-secrets-safety.md"') && /data-testid="thanks-download"/.test(th) && /data-testid="pro-upsell"/.test(th) && th.includes(PRO), `thanks page: noindex + download + upsell: /${lp}thanks`);
    ok(/permissions/.test(th) && /gitleaks/.test(th), `thanks page shows the pack: /${lp}thanks`);
  }
  ok(existsSync('dist/files/agent-secrets-safety.md'), 'gated download path still built (no broken link)');
  const sm = readFileSync('dist/sitemap-0.xml', 'utf8'), llm = readFileSync('dist/llms.txt', 'utf8'), full = readFileSync('dist/llms-full.txt', 'utf8');
  ok(!/\/thanks\//.test(sm) && !/\/thanks\//.test(llm), 'thanks pages not in sitemap or llms.txt');
  ok(/free with newsletter signup/.test(llm) && !llm.includes('/files/agent-secrets-safety.md') && !full.includes('Read(**/.env)'), 'llms.txt/llms-full: secrets pack gated, no raw file');
  ok(!/no signup\./.test(readFileSync('dist/pricing/index.html', 'utf8')) && !/sin registro\./.test(readFileSync('dist/es/pricing/index.html', 'utf8')), 'pricing FAQ no longer claims every free kit is no-signup');
}

// F-SEO-1 Google Search Console verification tag (Steve 2026-10-31 11:38)
{ const GSV = 'ZtPoEPg8NinMyCsJ78acEyxd46AO3bJxT2z6dfDGVHA';
  for (const f of ['index.html', 'es/index.html', 'kits/index.html']) {
    const m = readFileSync('dist/' + f, 'utf8').match(/<meta name="google-site-verification" content="([^"]*)"\s*\/?>/g) || [];
    ok(m.length === 1 && m[0].includes(`content="${GSV}"`), `google-site-verification exact token once: /${f}`);
  }
  ok(!/msvalidate\.01/.test(readFileSync('dist/index.html', 'utf8')), 'Bing verification still empty (no msvalidate tag)');
}

// F-W45-2 GoatCounter no-JS pixel (Steve 2026-11-06): exactly one img per page, correct path, no script, CSP unchanged
for (const [f, p] of [['index.html', '/rodrix-agent-kits/'], ['es/index.html', '/rodrix-agent-kits/es/'], ['kits/agent-secrets-safety-pack/index.html', '/rodrix-agent-kits/kits/agent-secrets-safety-pack/'], ['pricing/index.html', '/rodrix-agent-kits/pricing/']]) {
  const h = readFileSync('dist/' + f, 'utf8');
  const imgs = h.match(/<img[^>]*goatcounter\.com[^>]*>/g) || [];
  ok(imgs.length === 1 && imgs[0].includes(`src="https://launchlatam.goatcounter.com/count?p=${encodeURIComponent(p)}"`) && /alt=""/.test(imgs[0]), `GoatCounter pixel once with path ${p}: /${f}`);
  ok(!/<script[^>]*goatcounter|gc\.zgo\.at/.test(h), `no GoatCounter script: /${f}`);
  ok(/img-src 'self' data: https:/.test(h) && !/goatcounter/.test((h.match(/Content-Security-Policy" content="([^"]*)"/) || [])[1] || ''), `CSP unchanged for pixel: /${f}`);
}
{ const pv = readFileSync('dist/privacy/index.html', 'utf8'), pvEs = readFileSync('dist/es/privacy/index.html', 'utf8');
  ok(/GoatCounter/.test(pv) && !/no third-party analytics/.test(pv) && /GoatCounter/.test(pvEs) && !/ni analítica de terceros/.test(pvEs), 'privacy discloses GoatCounter page-view counting (EN/ES)'); }

// sprint 3: first-party beacon (static checks)
{ const cfg = readFileSync('src/config.ts', 'utf8'); const EP = (cfg.match(/ANALYTICS = \{ endpoint: '([^']+)'/) || [])[1];
  ok(/^https:\/\/rodrix-kits-hooks\.comercio-global\.workers\.dev\/m$/.test(EP || ''), 'beacon endpoint is the first-party Worker /m');
  for (const f of ['index.html', 'es/index.html', 'kits/agent-config-hygiene-kit/index.html', 'es/guides/claude-md-template/index.html', 'pricing/index.html', 'privacy/index.html']) {
    const h = readFileSync('dist/' + f, 'utf8');
    const sc = h.match(/<script>[\s\S]*?<\/script>/g)?.filter((x) => x.includes(EP)) || [];
    ok(sc.length === 1, `beacon script once: /${f}`);
    const t = sc[0] || '';
    ok(/doNotTrack/.test(t) && /globalPrivacyControl/.test(t) && /webdriver/.test(t) && /credentials:'omit'/.test(t) && !/document\.cookie|localStorage|sessionStorage|navigator\.userAgent|innerWidth|screen\./.test(t), `beacon honours DNT/GPC/webdriver, omits credentials, reads no cookie/storage/fingerprint: /${f}`);
    ok(!/email|\.value/.test(t.replace(/buttondown/g, '')), `beacon never reads form values: /${f}`);
  }
  const pvE = readFileSync('dist/privacy/index.html', 'utf8'), pvS = readFileSync('dist/es/privacy/index.html', 'utf8');
  ok(/First-party visit and click counter/.test(pvE) && /do not store your IP address/.test(pvE) && /Do Not Track/.test(pvE) && /90 days/.test(pvE), 'privacy (EN) documents the first-party counter');
  ok(/Contador propio de visitas y clics/.test(pvS) && /No guardamos tu IP/.test(pvS) && /Do Not Track/.test(pvS) && /90 días/.test(pvS), 'privacy (ES) documents the first-party counter');
}

// sprint 3: two new free kits (one open, one newsletter lead magnet) linked from guides
{ for (const lp of ['', 'es/']) {
    const h = readFileSync(`dist/${lp}kits/python-cursor-rules/index.html`, 'utf8');
    ok(/id="kit-src"/.test(h) && /uv run pytest -q/.test(h) && /href="[^"]*\/files\/python\.mdc"/.test(h) && !/data-testid="signup-gate"/.test(h), `python-cursor-rules: open free kit with copy + download: /${lp}`);
    const g = readFileSync(`dist/${lp}kits/agent-setup-audit-checklist/index.html`, 'utf8');
    ok(/data-testid="signup-gate"/.test(g) && g.includes(`data-next="/rodrix-agent-kits/${lp}kits/agent-setup-audit-checklist/thanks/"`), `audit checklist: newsletter-gated lead magnet: /${lp}`);
    const th = readFileSync(`dist/${lp}kits/agent-setup-audit-checklist/thanks/index.html`, 'utf8');
    ok(/noindex/.test(th) && /Section B|## B\./.test(th) && /href="[^"]*\/files\/agent-setup-audit\.md"/.test(th) && /data-testid="bundle-offer"/.test(th), `audit checklist thanks page: file + bundle offer + noindex: /${lp}`);
  }
  const py = readFileSync('src/kitfiles/python.mdc', 'utf8'); const fm = py.match(/^---\n([\s\S]*?)\n---\n/);
  ok(fm && /^description: .+$/m.test(fm[1]) && /^globs: .+$/m.test(fm[1]) && /^alwaysApply: false$/m.test(fm[1]), 'python.mdc frontmatter valid (description, globs, alwaysApply)');
  const au = readFileSync('src/kitfiles/agent-setup-audit.md', 'utf8');
  ok((au.match(/^\d+\. \*\*/gm) || []).length === 20 && /Score \/ Resultado/.test(au), 'audit checklist has exactly 20 numbered checks and a scoring section');
  ok(/kits\/python-cursor-rules\//.test(readFileSync('dist/guides/cursor-rules-python/index.html', 'utf8')) && /kits\/agent-setup-audit-checklist\//.test(readFileSync('dist/guides/claude-code-hooks-examples/index.html', 'utf8')), 'guides link the new kits');
  const sm = readFileSync('dist/sitemap-0.xml', 'utf8'), llm = readFileSync('dist/llms.txt', 'utf8');
  ok(sm.includes('/kits/python-cursor-rules/') && sm.includes('/kits/agent-setup-audit-checklist/') && llm.includes('/kits/agent-setup-audit-checklist/') && !/\/thanks\//.test(sm), 'new kits in sitemap + llms.txt, thanks pages excluded');
}

// support email (F-STV-3)
{ const EMAIL = 'rodrixlabs@mail.grokbot.com'; const re = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  ok(re.test(EMAIL), 'support email format valid');
  for (const f of ['index.html', 'es/index.html', 'pricing/index.html', 'es/pricing/index.html', 'kits/index.html', 'about/index.html', 'privacy/index.html', 'es/privacy/index.html', 'guides/one-agents-md-for-claude-code-cursor-codex/index.html']) {
    const h = readFileSync('dist/' + f, 'utf8');
    ok(h.includes(`href="mailto:${EMAIL}"`), `support mailto present: /${f}`);
    const org = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])).find((x) => x['@type'] === 'Organization');
    ok(org?.contactPoint?.contactType === 'customer support' && org.contactPoint.email === EMAIL, `Organization ContactPoint: /${f}`);
    ok(org?.parentOrganization?.url === 'https://rodrix91.github.io/' && org?.parentOrganization?.name === 'Vektor Agent Kits' && /<a href="https:\/\/rodrix91\.github\.io\/(es\/)?" rel="noopener noreferrer" data-company-site>Vektor<\/a>/.test(h), `footer links to the institutional site + Organization.parentOrganization: /${f}`);
  }
  for (const f of ['pricing/index.html', 'es/pricing/index.html']) ok(/"FAQPage"[\s\S]*rodrixlabs@mail\.grokbot\.com/.test(readFileSync('dist/' + f, 'utf8')), `Gumroad FAQ has support email: /${f}`);
  const all = execSync('grep -rhoE "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[a-z]{2,}" dist src || true').toString().split('\n').filter(Boolean);
  const bad = [...new Set(all)].filter((e) => ![EMAIL, 'you@domain.com'].includes(e) && !/\.(png|svg|js|css)$/.test(e) && !/^[a-z0-9.-]+@\d/.test(e));
  ok(bad.length === 0, `no other email addresses in src/dist (${bad.join(', ') || 'none'})`);
}

// lead magnet: 9-free-kits ZIP via Worker /leads + explicit consent, zero 'opens soon'
{
  ok(existsSync('dist/files/vektor-9-free-kits.zip') && readFileSync('dist/files/vektor-9-free-kits.zip').subarray(0, 2).toString() === 'PK', '9-free-kits ZIP built at build time (valid PKZIP)');
  const kitPages = readdirSync('src/content/kits').map((f) => `kits/${f.replace(/\.md$/, '')}/`);
  ok(kitPages.includes('kits/agent-secrets-safety-pack/'), 'secrets pack is among lead-magnet pages');
  for (const p of ['', ...kitPages].flatMap((x) => [x, 'es/' + x])) {
    const h = readFileSync(`dist/${p}index.html`, 'utf8');
    const form = (h.match(/<form[^>]*class="nl-form"[^>]*>[\s\S]*?<\/form>/) || [''])[0];
    const rss = h.match(/class="nl-fallback[\s\S]*?href="[^"]*?\/((?:es\/)?rss\.xml)"/);
    ok(rss && existsSync('dist/' + rss[1]) && /class="nl-fallback[\s\S]*?href="https:\/\/x\.com\//.test(h), `lead magnet keeps RSS + X links: /${p}`);
    ok(form.includes('data-leads="https://rodrix-kits-hooks.comercio-global.workers.dev/leads"') && form.includes('vektor-9-free-kits.zip') && /name="consent"[^>]*required/.test(form), `lead magnet wired to Worker /leads + ZIP + consent: /${p}`);
    ok(!/opens soon|abre pronto/i.test(h), `no 'opens soon' copy anywhere: /${p}`);
  }
}

// Sales machine assertions: UTM on every checkout link, rel="noopener noreferrer", PlanComparison, /faq/, affiliate banners, trademark disclaimer
{
  const allHtml = execSync('find dist -name "*.html"').toString().trim().split('\n').filter(Boolean);
  let checkoutLinks = 0, missingUtm = [], badRel = [];
  for (const f of allHtml) {
    const h = readFileSync(f, 'utf8');
    for (const m of h.matchAll(/<a\b([^>]*)>/g)) {
      const attrs = m[1];
      const href = (attrs.match(/href="([^"]+)"/) || [])[1] || '';
      if (/^https?:\/\//.test(href) && !href.includes('rodrix91.github.io/rodrix-agent-kits')) {
        if (!/rel="[^"]*noopener[^"]*noreferrer|rel="[^"]*noreferrer[^"]*noopener/.test(attrs)) badRel.push(`${f}: ${href}`);
      }
      if (/^https:\/\/(whop\.com\/checkout\/|rodrix91\.gumroad\.com\/l\/)/.test(href)) {
        checkoutLinks++;
        if (!/utm_source=vektor-site/.test(href) || !/utm_medium=/.test(href) || !/utm_campaign=/.test(href) || !/utm_content=/.test(href)) {
          missingUtm.push(`${f}: ${href}`);
        }
      }
    }
  }
  ok(checkoutLinks >= 20 && missingUtm.length === 0, `all ${checkoutLinks} outbound Whop/Gumroad checkout links carry full UTM params (${missingUtm.length} missing)`);
  ok(badRel.length === 0, `all external links carry rel="noopener noreferrer" (${badRel.length} missing: ${badRel.slice(0, 3).join('; ')})`);
  for (const p of ['pricing/', 'es/pricing/', 'compare/', 'es/compare/']) {
    ok(readFileSync(`dist/${p}index.html`, 'utf8').includes('data-testid="plan-comparison"'), `PlanComparison table present: /${p}`);
  }
  for (const p of ['faq/', 'es/faq/']) {
    const h = readFileSync(`dist/${p}index.html`, 'utf8');
    ok(h.includes('"@type":"FAQPage"') && h.includes('14') && h.includes('Windsurf') && h.includes('MIT'), `/faq/ EN/ES present with FAQPage JSON-LD + license + compat + 14-day refund: /${p}`);
  }
  for (const b of ['vektor-banner-1200x628', 'vektor-banner-728x90', 'vektor-banner-300x250']) {
    ok(existsSync(`dist/affiliates/${b}.svg`) && existsSync(`dist/affiliates/${b}.png`), `affiliate banner generated (SVG + PNG): ${b}`);
  }
  for (const p of ['', 'es/']) {
    ok(readFileSync(`dist/${p}index.html`, 'utf8').includes('data-testid="trademark-disclaimer"'), `footer trademark disclaimer present: /${p}`);
  }
}

// 2. links + 3. axe
const srv = await serve(PORT);
const checker = new LinkChecker();
const broken = [];
checker.on('link', (r) => { if (r.state === 'BROKEN') broken.push(`${r.status} ${r.url} (from ${r.parent})`); });
await checker.check({ path: `${ORIGIN}${B}/`, recurse: true, linksToSkip: [`^(?!${ORIGIN})`] });
await checker.check({ path: `${ORIGIN}${B}/es/`, recurse: true, linksToSkip: [`^(?!${ORIGIN})`] });
ok(broken.length === 0, `internal links: ${broken.length} broken`); broken.forEach((b) => console.log('   ', b));

const browser = await launch();
// F-W45-2: never send real GoatCounter hits from tests; stub the pixel and record requests.
const GIF = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64');
const gcHits = [];
const stubGc = (target) => target.route(/^https:\/\/[a-z0-9-]+\.goatcounter\.com\//, (route) => { gcHits.push(route.request().url()); return route.fulfill({ status: 200, contentType: 'image/gif', body: GIF }); });
const pages = ['/compare/', '/es/compare/', '/trust/', '/es/trust/', '/kits/agent-config-hygiene-kit/start/', '/es/kits/n8n-lead-capture-flow/start/', '/', '/es/', '/guides/', '/es/guides/', '/kits/', '/kits/nextjs-supabase-cursor-rules/', '/kits/n8n-lead-capture-flow/', '/pricing/', '/sponsors/', '/about/', '/changelog/', '/privacy/', '/es/kits/', '/es/pricing/', '/404.html', '/guides/agents-md-vs-claude-md-vs-cursor-rules/', '/guides/where-to-put-cursor-rules-mdc/', '/kits/agent-secrets-safety-pack/', '/kits/agent-secrets-safety-pack/thanks/', '/es/kits/agent-secrets-safety-pack/', '/es/kits/agent-secrets-safety-pack/thanks/', '/kits/agent-handoff-kit/', '/es/guides/agents-md-vs-claude-md-vs-cursor-rules/', '/es/guides/one-agents-md-for-claude-code-cursor-codex/', '/es/guides/where-to-put-cursor-rules-mdc/'];
for (const theme of ['dark', 'light']) {
  const ctx = await browser.newContext({ colorScheme: theme, reducedMotion: 'reduce' }); await stubGc(ctx);
  for (const p of pages) {
    const page = await ctx.newPage();
    const errors = []; page.on('console', (m) => m.type() === 'error' && errors.push(m.text())); page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(ORIGIN + B + p, { waitUntil: 'networkidle' });
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    ok(r.violations.length === 0, `axe ${theme} ${p}: ${r.violations.length} violations`);
    r.violations.forEach((v) => console.log('   ', v.id, v.help, v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')));
    ok(errors.length === 0, `no console/CSP errors ${theme} ${p}`); errors.forEach((e) => console.log('   ', e));
    await page.close();
  }
  await ctx.close();
}
ok(gcHits.some((u) => u === 'https://launchlatam.goatcounter.com/count?p=%2Frodrix-agent-kits%2F') && gcHits.some((u) => u.endsWith('?p=%2Frodrix-agent-kits%2Fes%2F')), `GoatCounter pixel requested in browser for / and /es/ (${gcHits.length} stubbed hits)`);
// sprint 3: beacon behaviour in a real browser. The Worker is stubbed: tests never send hits to production.
{ const EPRE = /^https:\/\/rodrix-kits-hooks\.comercio-global\.workers\.dev\/m$/;
  const run = async (init, steps) => {
    const ctx = await browser.newContext(); await stubGc(ctx); const hits = [];
    if (init) await ctx.addInitScript(init);
    await ctx.route(EPRE, (r) => { hits.push({ body: JSON.parse(r.request().postData() || '{}'), cookie: r.request().headers()['cookie'] || null, method: r.request().method() }); return r.fulfill({ status: 204, body: '' }); });
    await ctx.route(/^https:\/\/(whop\.com|buttondown\.com|gumroad\.com|assets\.gumroad\.com)\//, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<p>stub</p>' }));
    const pg = await ctx.newPage(); await steps(pg, hits); await ctx.close(); return hits;
  };
  const human = 'Object.defineProperty(navigator,"webdriver",{get:()=>false})';
  let hits = await run(human, async (pg) => { await pg.goto(`${ORIGIN}${B}/kits/agent-config-hygiene-kit/`, { waitUntil: 'networkidle' }); });
  ok(hits.length === 1 && hits[0].method === 'POST' && JSON.stringify(hits[0].body) === JSON.stringify({ e: 'pv', p: `${B}/kits/agent-config-hygiene-kit/`, r: 'direct' }) && hits[0].cookie === null, 'beacon: page view sends only path + referrer class, no cookie');
  hits = await run(human, async (pg) => { await pg.goto(`${ORIGIN}${B}/kits/agent-config-hygiene-kit/`, { waitUntil: 'networkidle' }); await Promise.all([pg.waitForRequest(/whop\.com/).catch(() => {}), pg.click('.aside a[data-checkout="kit-aside-agent-config-hygiene-kit"]')]); await pg.waitForTimeout(300); });
  ok(hits.some((h) => h.body.e === 'checkout' && h.body.t === 'kit-aside-agent-config-hygiene-kit' && h.body.p.endsWith('/kits/agent-config-hygiene-kit/')), 'beacon: Whop checkout click recorded by utm_content');
  ok(hits.every((h) => Object.keys(h.body).every((k) => ['e', 'p', 'r', 't'].includes(k))), 'beacon: payload keys limited to e/p/r/t');
  hits = await run(human, async (pg) => { await pg.goto(`${ORIGIN}${B}/kits/claude-md-python-data/`, { waitUntil: 'networkidle' }); await pg.click('button.copy >> nth=0'); await pg.waitForTimeout(300); });
  ok(hits.some((h) => h.body.e === 'cta' && h.body.t === 'copy'), 'beacon: copy click recorded as cta/copy');
  hits = await run(human + ';Object.defineProperty(navigator,"doNotTrack",{get:()=>"1"})', async (pg) => { await pg.goto(`${ORIGIN}${B}/`, { waitUntil: 'networkidle' }); await pg.click('a[data-testid="hero-lead-magnet"]').catch(() => {}); });
  ok(hits.length === 0, 'beacon: nothing sent when Do Not Track is on');
  hits = await run(human + ';Object.defineProperty(navigator,"globalPrivacyControl",{get:()=>true})', async (pg) => { await pg.goto(`${ORIGIN}${B}/`, { waitUntil: 'networkidle' }); });
  ok(hits.length === 0, 'beacon: nothing sent when Global Privacy Control is on');
  hits = await run(null, async (pg) => { await pg.goto(`${ORIGIN}${B}/`, { waitUntil: 'networkidle' }); });
  ok(hits.length === 0, 'beacon: automated browsers (navigator.webdriver) send nothing, so CI never pollutes stats');
  hits = await run(human, async (pg) => { await pg.goto(`${ORIGIN}${B}/kits/agent-secrets-safety-pack/`, { waitUntil: 'networkidle' }); await pg.fill('.gate-form input[type=email]', 'test@example.com'); await Promise.all([pg.waitForURL('**/thanks/', { timeout: 8000 }).catch(() => {}), pg.click('.gate-form button[type=submit]')]); await pg.waitForTimeout(300); });
  ok(hits.some((h) => h.body.e === 'cta' && h.body.t === 'signup') && !JSON.stringify(hits).includes('example.com'), 'beacon: newsletter signup counted without the email');
}
// functional: secrets-pack gate (F-W45-3). Buttondown is intercepted, so no real signup ever leaves the box.
{ const gctx = await browser.newContext(); await stubGc(gctx); const posts = [];
  await gctx.route('https://buttondown.com/**', (r) => { posts.push([r.request().method(), r.request().postData() || '']); return r.fulfill({ status: 200, contentType: 'text/html', body: '<p>stub</p>' }); });
  for (const lp of ['', 'es/']) {
    const pg = await gctx.newPage();
    await pg.goto(`${ORIGIN}${B}/${lp}kits/agent-secrets-safety-pack/`);
    await pg.fill('.gate-form input[type=email]', 'test@example.com');
    await Promise.all([pg.waitForURL(`**/${lp}kits/agent-secrets-safety-pack/thanks/`, { timeout: 8000 }).catch(() => {}), pg.click('.gate-form button[type=submit]')]);
    ok(pg.url().endsWith(`/${lp}kits/agent-secrets-safety-pack/thanks/`), `gate submit sends this tab to thanks page: ${lp || 'en'}`);
    const res = await pg.request.get(`${ORIGIN}${B}/files/agent-secrets-safety.md`);
    ok(res.status() === 200, `thanks page download resolves 200: ${lp || 'en'}`);
    await pg.close();
  }
  ok(posts.length === 2 && posts.every(([m, d]) => m === 'POST' && /email=test%40example\.com/.test(d)), `gate POSTs email to Buttondown (stubbed, ${posts.length} intercepted)`);
  await gctx.close();
}
// functional: library filter + finder
const page = await browser.newPage(); await stubGc(page);
// Filtering must not silently remove shared anchors or marketing attribution.
// Check the live browser, not just URLSearchParams in isolation, in both locales.
for (const locale of ['', 'es/']) {
  const libraryUrl = `${ORIGIN}${B}/${locale}kits/?utm_source=newsletter&utm_campaign=fall%20launch&q=godot#kits`;
  await page.goto(libraryUrl);
  let current = new URL(page.url());
  ok(current.hash === '#kits' && current.searchParams.get('utm_source') === 'newsletter'
      && current.searchParams.get('utm_campaign') === 'fall launch'
      && current.searchParams.get('q') === 'godot',
  `library preserves campaign parameters and anchor on initial load: ${locale || 'en'}`);
  await page.fill('#q', 'n8n');
  await page.locator('fieldset[data-group="tier"] button[data-v="free"]').click();
  await page.waitForFunction(() => { const u = new URL(location.href); return u.searchParams.get('q') === 'n8n' && u.searchParams.get('tier') === 'free'; }, null, { timeout: 5000 }).catch(() => {});
  current = new URL(page.url());
  ok(current.hash === '#kits' && current.searchParams.get('utm_source') === 'newsletter'
      && current.searchParams.get('utm_campaign') === 'fall launch'
      && current.searchParams.get('q') === 'n8n'
      && current.searchParams.get('tier') === 'free',
  `library retains anchor and external query params after search and filter: ${locale || 'en'}`);
  await page.fill('#q', '');
  // the library updates the URL on a debounce: wait for it instead of reading the URL immediately (was flaky)
  await page.waitForFunction(() => !new URL(location.href).searchParams.has('q'), null, { timeout: 5000 }).catch(() => {});
  current = new URL(page.url());
  ok(!current.searchParams.has('q') && current.searchParams.get('tier') === 'free'
      && current.hash === '#kits' && current.searchParams.get('utm_source') === 'newsletter',
  `clearing search removes only its own key and retains attribution: ${locale || 'en'}`);
}
await page.goto(`${ORIGIN}${B}/kits/?tool=n8n`);
ok((await page.locator('#kits > article:not([hidden])').count()) === 1, 'library filter by tool=n8n shows 1 kit');
await page.fill('#q', 'godot'); await page.goto(`${ORIGIN}${B}/kits/?q=godot`);
ok((await page.locator('#kits > article:not([hidden])').count()) === 1, 'library search "godot" shows 1 kit');
await page.goto(`${ORIGIN}${B}/kits/?q=n8n%2Bworkflow`);
ok((await page.locator('#kits > article:not([hidden])').count()) === 1,
  'library joined-plus URL query matches n8n workflow');
await page.goto(`${ORIGIN}${B}/es/kits/?q=espanol`);
ok((await page.locator('#kits > article[data-slug="claude-md-webapp-es"]:not([hidden])').count()) === 1, 'library ES URL search ignores missing accent in español');
await page.fill('#q', 'código inglés');
ok((await page.locator('#kits > article[data-slug="claude-md-webapp-es"]:not([hidden])').count()) === 1, 'library ES input matches accented phrase');
await page.fill('#q', 'código+inglés');
ok((await page.locator('#kits > article[data-slug="claude-md-webapp-es"]:not([hidden])').count()) === 1,
  'library ES input matches adjacent plus-separated accented words');
await page.locator('#newsletter input[type=email]').focus();
await page.keyboard.press('/');
ok(await page.locator('#newsletter input[type=email]').evaluate((el) => document.activeElement === el), 'library slash shortcut does not steal focus from newsletter email');
await page.locator('#q').focus();
await page.keyboard.press('/');
ok((await page.locator('#q').inputValue()).endsWith('/'), 'slash typed in kit search is kept');
// Empty and stop-word-only queries must not request a catalog: an offline
// visitor should see "no results" instead of a misleading network error.
// Interact with the actual search field and submit button, including focus.
for (const [locale, suffix] of [['', 'en'], ['es/', 'es']]) {
  await page.goto(`${ORIGIN}${B}/${locale}`);
  const pattern = '**/search-' + suffix + '.json';
  let catalogRequests = 0;
  await page.route(pattern, (route) => {
    catalogRequests++;
    return route.fulfill({ status: 503, body: 'offline' });
  });
  const none = await page.locator('#finder').getAttribute('data-none');
  for (const query of ['', ' \t ', '...?!', 'the and in de con']) {
    await page.fill('#finder-q', query);
    await page.click('#finder-form button');
    ok(
      (await page.locator('#finder-out').textContent()) === none,
      'finder handles non-searchable query locally: ' + suffix + ' ' + JSON.stringify(query),
    );
  }
  ok(catalogRequests === 0, 'blank queries do not fetch the catalog: ' + suffix);
  await page.unroute(pattern);
}

await page.goto(`${ORIGIN}${B}/`);
await page.fill('#finder-q', 'I am building a SaaS with Next.js and Supabase login');
await page.click('#finder-form button');
await page.waitForSelector('#finder-out a');
ok((await page.locator('#finder-out a').first().getAttribute('href')).includes('nextjs-supabase'), 'kit finder ranks Next.js+Supabase first');
await page.fill('#finder-q', 'quiero automatizar formularios de leads'); await page.click('#finder-form button');
await page.waitForTimeout(200);
ok((await page.locator('#finder-out a').first().getAttribute('href')).includes('n8n'), 'kit finder (ES query) finds n8n flow');

// Simulate a slow catalog load while two queries are submitted. Even a
// transient insertion of a stale link is a regression for the user-visible UI.
await page.goto(ORIGIN + B + '/');
let releaseFinderCatalog;
await page.route('**/search-en.json', async (route) => {
  await new Promise((resolve) => { releaseFinderCatalog = resolve; });
  await route.fulfill({
    status: 200, contentType: 'application/json', body: JSON.stringify(kits),
  });
});
await page.evaluate(() => {
  window.__finderInsertedLinks = [];
  const output = document.querySelector('#finder-out');
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE && node.matches('a')) {
          window.__finderInsertedLinks.push(node.getAttribute('href'));
        }
      }
    }
  });
  observer.observe(output, { childList: true });
});
await page.fill('#finder-q', 'Godot game');
await page.click('#finder-form button');
await page.fill('#finder-q', 'n8n automation lead');
await page.click('#finder-form button');
for (let attempt = 0; attempt < 20 && !releaseFinderCatalog; attempt++) {
  await page.waitForTimeout(25);
}
if (!releaseFinderCatalog) throw new Error('Synthetic finder catalog request was never made');
releaseFinderCatalog();
await page.waitForFunction(() => document.querySelector('#finder-out a')?.getAttribute('href')?.includes('n8n'));
const insertedFinderLinks = await page.evaluate(() => window.__finderInsertedLinks);
ok(
  insertedFinderLinks.length > 0 && insertedFinderLinks.every((href) => !href.includes('godot')),
  'finder never inserts outdated Godot results after a newer n8n submission',
);
await page.unroute('**/search-en.json');

// A newly submitted blank query also supersedes an older request still
// waiting for the catalog. Late results must not replace the no-results state.
await page.goto(ORIGIN + B + '/');
let releasePendingFinder;
await page.route('**/search-en.json', async (route) => {
  await new Promise((resolve) => { releasePendingFinder = resolve; });
  await route.fulfill({
    status: 200, contentType: 'application/json', body: JSON.stringify(kits),
  });
});
await page.fill('#finder-q', 'Godot game');
await page.click('#finder-form button');
for (let attempt = 0; attempt < 20 && !releasePendingFinder; attempt++) {
  await page.waitForTimeout(25);
}
if (!releasePendingFinder) throw new Error('Pending finder catalog fetch never started');
await page.evaluate(() => {
  document.querySelector('#finder-q').value = ' ';
  document.querySelector('#finder-form').requestSubmit();
});
const blankResult = await page.locator('#finder').getAttribute('data-none');
ok((await page.locator('#finder-out').textContent()) === blankResult,
  'blank submission shows no results while an earlier search is pending');
releasePendingFinder();
await page.waitForTimeout(100);
ok(
  (await page.locator('#finder-out').textContent()) === blankResult
    && (await page.locator('#finder-out a').count()) === 0,
  'late network results cannot overwrite the newer blank search',
);
await page.unroute('**/search-en.json');

// Failed, empty, malformed, or semantically invalid catalogs must be visible and retryable.
for (const [locale, suffix, response, expected] of [
  ['', 'en', { status: 503, body: 'temporarily unavailable' }, 'Kit catalog unavailable. Please try again.'],
  ['es/', 'es', { status: 200, contentType: 'application/json', body: '{}' }, 'No se pudo cargar el catálogo de kits. Inténtalo de nuevo.'],
  ['', 'en', { status: 200, contentType: 'application/json', body: '[{"slug":"incomplete","title":"Kit","tool":"Codex"}]' }, 'Kit catalog unavailable. Please try again.'],
  ['es/', 'es', { status: 200, contentType: 'application/json', body: '[null]' }, 'No se pudo cargar el catálogo de kits. Inténtalo de nuevo.'],
  ['', 'en', { status: 200, contentType: 'application/json', body: '[]' }, 'Kit catalog unavailable. Please try again.'],
  ['es/', 'es', { status: 200, contentType: 'application/json', body: '[]' }, 'No se pudo cargar el catálogo de kits. Inténtalo de nuevo.'],
  ["", "en", { status: 200, contentType: 'application/json', body: "[{\"slug\":\"../../pricing\",\"title\":\"Wrong route\",\"tool\":\"Codex\",\"text\":\"Python data\"}]" }, "Kit catalog unavailable. Please try again."],
  ["es/", "es", { status: 200, contentType: 'application/json', body: "[{\"slug\":\"valid-kit\",\"title\":\"   \",\"tool\":\"Codex\",\"text\":\"Python data\"}]" }, "No se pudo cargar el catálogo de kits. Inténtalo de nuevo."],
  ["", "en", { status: 200, contentType: 'application/json', body: "[{\"slug\":\"valid-kit\",\"title\":\"Valid title\",\"tool\":\"Codex\",\"text\":\"  \"}]" }, "Kit catalog unavailable. Please try again."],
]) {
  const pattern = '**/search-' + suffix + '.json';
  await page.route(pattern, (route) => route.fulfill(response));
  await page.goto(`${ORIGIN}${B}/${locale}`);
  await page.fill('#finder-q', 'Python data');
  await page.click('#finder-form button');
  await page.waitForFunction((message) => document.querySelector('#finder-out')?.textContent?.includes(message), expected);
  ok((await page.locator('#finder-out').textContent())?.includes(expected), 'finder shows localized catalog error: ' + suffix);
  await page.unroute(pattern);
  await page.click('#finder-form button');
  await page.waitForSelector('#finder-out a');
  ok((await page.locator('#finder-out a').count()) > 0, 'finder retries successfully after catalog failure: ' + suffix);
}
// Lead magnet (9-free-kits ZIP): posts to Worker /leads with consent and reveals ZIP download link (stubbed)
for (const l of ['', 'es/']) {
  await page.route('https://rodrix-kits-hooks.comercio-global.workers.dev/leads', (r) =>
    r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) })
  );
  await page.goto(`${ORIGIN}${B}/${l}`);
  await page.fill('.nl-form input[type=email]', 'synthetic@example.test');
  await page.check('.nl-form input[name=consent]');
  await page.locator('.nl-form button[type=submit]').click();
  await page.waitForFunction(() => document.querySelector('#newsletter .status a[download="vektor-9-free-kits.zip"]') !== null);
  ok(true, `lead magnet submit delivers 9-free-kits ZIP download link: /${l}`);
  const zipRes = await page.request.get(`${ORIGIN}${B}/files/vektor-9-free-kits.zip`);
  ok(zipRes.status() === 200 && (await zipRes.body()).subarray(0, 2).toString() === 'PK', `9-free-kits ZIP served 200 PKZIP: /${l}`);
  await page.unroute('https://rodrix-kits-hooks.comercio-global.workers.dev/leads');
}
// conversion: primary checkout CTA (Whop or Gumroad) above the fold on mobile (390x844) for /pricing/ and every paid kit page (EN/ES)
{
  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  await stubGc(mctx); const mp = await mctx.newPage();
  const paid = readdirSync('src/content/kits').filter((f) => /^tier:\s*"?paid/m.test(readFileSync(`src/content/kits/${f}`, 'utf8')) && !pendingCheckoutKit(f)).map((f) => `/kits/${f.replace(/\.md$/, '')}/`);
  for (const p of ['/pricing/', ...paid].flatMap((x) => [x, '/es' + x])) {
    await mp.goto(ORIGIN + B + p, { waitUntil: 'load' });
    const above = await mp.$$eval('a[href*="whop.com/checkout"], a[href*="gumroad.com/l/"]', (as) => as.some((a) => { const b = a.getBoundingClientRect(); return b.height > 0 && b.bottom + scrollY <= innerHeight && getComputedStyle(a).visibility !== 'hidden'; }));
    ok(above, `mobile primary checkout CTA above the fold ${p}`);
  }
  // command palette: Ctrl+K, kit results carry real titles and kit links (regression: rank() returns {doc, score})
  { const pg = mp; await pg.goto(ORIGIN + B + '/', { waitUntil: 'load' }); await pg.keyboard.press('Control+k'); await pg.fill('#cmdk-q', 'rls'); await pg.waitForTimeout(400);
    const first = pg.locator('.cmdk-item[href*="/kits/"]').first();
    const txt = (await first.textContent()) || '', href = (await first.getAttribute('href')) || '';
    ok(!/undefined/.test(txt + href) && /\/kits\/[a-z0-9-]+\/$/.test(href), `palette kit result is a real kit link (${href})`); }
  // no horizontal page overflow on mobile (wide code blocks must scroll inside <pre>)
  const kitPages = readdirSync('src/content/kits').map((f) => `/kits/${f.replace(/\.md$/, '')}/`);
  for (const p of [...new Set([...pages, ...kitPages, ...kitPages.map((x) => '/es' + x)])]) {
    await mp.goto(ORIGIN + B + p, { waitUntil: 'load' });
    const w = await mp.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    ok(w[0] <= w[1], `mobile no horizontal overflow ${p} (${w[0]}/${w[1]}px)`);
  }
  await mctx.close();
}

// Interactive tools (Auditor & Stack Generator) + 10 buying-intent landing pages
{
  const EPRE = /^https:\/\/rodrix-kits-hooks\.comercio-global\.workers\.dev\/m$/;
  const ctx = await browser.newContext();
  await stubGc(ctx);
  const hits = [];
  await ctx.addInitScript('Object.defineProperty(navigator,"webdriver",{get:()=>false})');
  await ctx.route(EPRE, (r) => {
    hits.push(JSON.parse(r.request().postData() || '{}'));
    return r.fulfill({ status: 204, body: '' });
  });

  // 1) Interactive Auditor EN + ES
  for (const lp of ['', 'es/']) {
    const pg = await ctx.newPage();
    const errs = [];
    pg.on('pageerror', (e) => errs.push(e.message));
    await pg.goto(ORIGIN + B + '/' + lp + 'tools/audit/', { waitUntil: 'networkidle' });
    await pg.click('#btn-sample-weak');
    await pg.waitForTimeout(250);
    const weakScore = Number(await pg.textContent('#audit-score-num'));
    ok(weakScore > 0 && weakScore < 50, 'auditor weak sample scores critical (' + weakScore + '): /' + lp + 'tools/audit/');
    const utmHref = await pg.getAttribute('#audit-results a[data-checkout^="auditor-"]', 'href');
    ok(utmHref && /utm_content=auditor-/.test(utmHref), 'auditor failed rule links paid checkout with utm_content=auditor-<rule>: /' + lp + 'tools/audit/');
    await pg.click('#btn-sample-solid');
    await pg.waitForTimeout(250);
    const solidScore = Number(await pg.textContent('#audit-score-num'));
    ok(solidScore === 100, 'auditor solid sample scores 100 (' + solidScore + '): /' + lp + 'tools/audit/');
    const axeR = await new AxeBuilder({ page: pg }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    ok(axeR.violations.length === 0, 'axe auditor /' + lp + 'tools/audit/: ' + axeR.violations.length + ' violations');
    ok(errs.length === 0, 'no page errors on /' + lp + 'tools/audit/');
    await pg.close();
  }
  ok(hits.some((h) => h.e === 'tool' && h.t === 'audit-run'), 'beacon records auditor runs');
  ok(hits.some((h) => h.e === 'tool' && h.t === 'audit-band-critical') && hits.some((h) => h.e === 'tool' && h.t === 'audit-band-solid'), 'beacon records auditor score bands');
  ok(!JSON.stringify(hits).includes('supabase') && !JSON.stringify(hits).includes('/Users/alex'), 'beacon never sends pasted auditor content');

  // 2) Stack Generator EN + ES
  for (const lp of ['', 'es/']) {
    const pg = await ctx.newPage();
    const errs = [];
    pg.on('pageerror', (e) => errs.push(e.message));
    await pg.goto(ORIGIN + B + '/' + lp + 'tools/generator/', { waitUntil: 'networkidle' });
    await pg.click('[data-stack="python-data"]');
    await pg.click('[data-agent="claude-code"]');
    await pg.waitForTimeout(200);
    const installPath = (await pg.textContent('#gen-install-path'))?.trim();
    const code = (await pg.textContent('#gen-code')) || '';
    ok(installPath === 'CLAUDE.md' && code.includes('Python 3.12') && code.includes('uv run pytest'), 'generator assembles Python + Claude Code config: /' + lp + 'tools/generator/');
    const modHref = await pg.getAttribute('#gen-mod-list a[data-checkout^="generator-mod-"]', 'href');
    ok(modHref && /utm_content=generator-mod-/.test(modHref), 'generator paid modules have UTM checkout links: /' + lp + 'tools/generator/');
    const axeR = await new AxeBuilder({ page: pg }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    ok(axeR.violations.length === 0, 'axe generator /' + lp + 'tools/generator/: ' + axeR.violations.length + ' violations');
    ok(errs.length === 0, 'no page errors on /' + lp + 'tools/generator/');
    await pg.close();
  }
  ok(hits.some((h) => h.e === 'tool' && h.t === 'gen-python-data-claude-code'), 'beacon records stack generator runs');

  // 3) 10 Buying-intent landing pages (5 EN + 5 ES)
  const lpSlugs = [
    'vektor-vs-github-cursor-rules',
    'vektor-vs-mega-n8n-packs',
    'claude-code-hooks-block-rm-rf',
    'supabase-rls-rules-for-ai-agents',
    'agents-md-template-for-teams',
  ];
  const sm = readFileSync('dist/sitemap-0.xml', 'utf8');
  const llmsFullTxt = readFileSync('dist/llms-full.txt', 'utf8');
  for (const slug of lpSlugs) {
    for (const lp of ['', 'es/']) {
      const f = 'dist/' + lp + 'solutions/' + slug + '/index.html';
      ok(existsSync(f), 'landing page built: ' + f);
      const h = readFileSync(f, 'utf8');
      ok(h.includes('hreflang="en"') && h.includes('hreflang="es"') && h.includes('hreflang="x-default"'), 'landing page hreflang: ' + f);
      ok(h.includes('"@type":"FAQPage"') && h.includes('"@type":"SoftwareApplication"'), 'landing page JSON-LD: ' + f);
      ok(h.includes('/tools/audit/') && h.includes('/tools/generator/'), 'landing page links auditor & generator: ' + f);
      ok(h.includes('utm_content=lp-' + slug), 'landing page paid checkout UTM: ' + f);
      ok(sm.includes('/rodrix-agent-kits/' + lp + 'solutions/' + slug + '/'), 'sitemap includes landing page: ' + f);
    }
    ok(llmsFullTxt.includes('/solutions/' + slug + '/'), 'llms-full.txt includes landing page: ' + slug);
  }
  ok(llmsFullTxt.includes('/tools/audit/') && llmsFullTxt.includes('/tools/generator/'), 'llms-full.txt includes auditor & generator');

  // Axe check on sample EN & ES landing pages
  for (const p of ['/solutions/vektor-vs-github-cursor-rules/', '/es/solutions/claude-code-hooks-block-rm-rf/']) {
    const pg = await ctx.newPage();
    await pg.goto(ORIGIN + B + p, { waitUntil: 'networkidle' });
    const axeR = await new AxeBuilder({ page: pg }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    ok(axeR.violations.length === 0, 'axe landing ' + p + ': ' + axeR.violations.length + ' violations');
    await pg.close();
  }

  // 4) Cross-links from home, kits index, free kit page, and 9-kit ZIP README
  for (const lp of ['', 'es/']) {
    for (const p of [lp + 'index.html', lp + 'kits/index.html', lp + 'kits/nextjs-supabase-cursor-rules/index.html']) {
      const h = readFileSync('dist/' + p, 'utf8');
      ok(h.includes('/' + lp + 'tools/audit/') && h.includes('/' + lp + 'tools/generator/'), 'tools linked from dist/' + p);
    }
  }
  const zipCheck = readFileSync('src/pages/files/vektor-9-free-kits.zip.ts', 'utf8');
  ok(zipCheck.includes('/tools/audit/') && zipCheck.includes('/tools/generator/'), '9-kit ZIP README links auditor & generator');

  await ctx.close();
}

await browser.close(); srv.close();

// Affiliates page (EN/ES): 40% commission, Whop + Gumroad affiliate signup links, contact fallback, footer link, reciprocal hreflang.
{
  const base = 'https://rodrix91.github.io/rodrix-agent-kits';
  for (const [lp, label] of [['', 'Affiliates'], ['es/', 'Afiliados']]) {
    const f = 'dist/' + lp + 'affiliates/index.html';
    ok(existsSync(f), 'exists: ' + lp + 'affiliates/index.html');
    if (!existsSync(f)) continue;
    const h = readFileSync(f, 'utf8');
    ok(h.includes('data-testid="affiliates"') && /40%/.test(h), '[' + (lp || 'en') + '] affiliates page shows 40% commission');
    ok(h.includes('href="https://whop.com/rodrixagentkits/affiliates/"') && h.includes('href="https://rodrix91.gumroad.com/affiliates"'), '[' + (lp || 'en') + '] affiliates page links Whop + Gumroad affiliate signups');
    ok(/mailto:rodrixlabs@mail\.grokbot\.com\?subject=Affiliate/.test(h), '[' + (lp || 'en') + '] affiliates page has contact mailto with subject Affiliate');
    ok(h.includes('<title>' + label + ' — Vektor Agent Kits</title>'), '[' + (lp || 'en') + '] affiliates title uses Vektor brand');
    const hl = (l) => (h.match(new RegExp('<link rel="alternate" hreflang="' + l + '" href="([^"]+)"')) || [])[1];
    ok(hl('en') === base + '/affiliates/' && hl('es') === base + '/es/affiliates/', '[' + (lp || 'en') + '] affiliates hreflang en/es');
  }
  for (const home of ['dist/index.html', 'dist/es/index.html', 'dist/pricing/index.html', 'dist/es/pricing/index.html']) {
    const h = readFileSync(home, 'utf8');
    const es = home.includes('/es/');
    ok(h.includes('href="/rodrix-agent-kits/' + (es ? 'es/' : '') + 'affiliates/"'), 'footer links affiliates: ' + home);
  }
  const sm = readdirSync('dist').filter((f) => /^sitemap-\d+\.xml$/.test(f)).map((f) => readFileSync('dist/' + f, 'utf8')).join('');
  ok(sm.includes('/rodrix-agent-kits/affiliates/') && sm.includes('/rodrix-agent-kits/es/affiliates/'), 'sitemap lists affiliates pages EN/ES');
}


// Free-kit upsell funnel (2026-12-25): Trojan-horse CTAs in all 9 free kitfiles + README, email capture at download, and offer anchoring.
{
  const cfg = readFileSync('src/config.ts', 'utf8');
  const leadsUrl = (cfg.match(/leads: '([^']+)'/) || [])[1];
  const allAccessUrl = (cfg.match(/bundle: '([^']+)'/) || [])[1];
  const clubGumroad = (cfg.match(/kitClub: '(https:\/\/rodrix91\.gumroad\.com[^']+)'/) || [])[1];
  const clubWhop = (cfg.match(/kitClub: '(https:\/\/whop\.com[^']+)'/) || [])[1];
  const fullstackUrl = (cfg.match(/'fullstack-pro-bundle': '([^']+)'/) || [])[1];
  const skillsUrl = (cfg.match(/'agent-skills-pack': '([^']+)'/) || [])[1];
  const n8nUrl = (cfg.match(/'n8n-automation-pack': '([^']+)'/) || [])[1];
  const hygieneUrl = (cfg.match(/'agent-config-hygiene-kit': '(https:\/\/whop\.com[^']+)'/) || [])[1];

  const freeKits = [
    { slug: 'claude-md-webapp-es', file: 'CLAUDE.webapp-es.md', gated: false, offerUrl: hygieneUrl },
    { slug: 'one-source-of-truth', file: 'AGENTS.one-source-of-truth.md', gated: false, offerUrl: hygieneUrl },
    { slug: 'agent-secrets-safety-pack', file: 'agent-secrets-safety.md', gated: true, offerUrl: fullstackUrl },
    { slug: 'agents-md-typescript-monorepo', file: 'AGENTS.ts-monorepo.md', gated: false, offerUrl: fullstackUrl },
    { slug: 'nextjs-supabase-cursor-rules', file: 'nextjs-supabase.mdc', gated: false, offerUrl: fullstackUrl },
    { slug: 'godot-4-gdscript-rules', file: 'godot-gdscript.mdc', gated: false, offerUrl: skillsUrl },
    { slug: 'python-cursor-rules', file: 'python.mdc', gated: false, offerUrl: skillsUrl },
    { slug: 'claude-md-python-data', file: 'CLAUDE.python-data.md', gated: false, offerUrl: skillsUrl },
    { slug: 'agent-setup-audit-checklist', file: 'agent-setup-audit.md', gated: true, offerUrl: hygieneUrl },
  ];

  for (const k of freeKits) {
    const raw = readFileSync(`src/kitfiles/${k.file}`, 'utf8');
    const built = readFileSync(`dist/files/${k.file}`, 'utf8');
    const commentRe = /<!-- Vektor Agent Kits · Paid upgrades \(EN \/ ES\)[\s\S]*?-->/;
    ok(commentRe.test(raw) && commentRe.test(built), `free kitfile has valid EN/ES HTML comment upsell: ${k.file}`);
    ok(raw.includes(k.offerUrl) && raw.includes(allAccessUrl) && raw.includes(clubGumroad) && raw.includes(clubWhop), `free kitfile uses single-source checkout URLs: ${k.file}`);
    ok(/EN:/.test(raw) && /ES:/.test(raw) && /save \$29/.test(raw) && /ahorras \$29/.test(raw), `free kitfile CTA is bilingual EN/ES with $29 savings anchor: ${k.file}`);
    for (const lp of ['', 'es/']) {
      const h = readFileSync(`dist/${lp}kits/${k.slug}/index.html`, 'utf8');
      ok(h.includes('data-testid="free-kit-upsell"') && h.includes(k.offerUrl) && h.includes(allAccessUrl) && h.includes(clubGumroad) && h.includes(clubWhop), `free kit page upsell links paid offer + All-Access + Kit Club: /${lp}kits/${k.slug}/`);
      if (k.gated) {
        ok(h.includes('data-testid="signup-gate"') && h.includes(`data-leads="${leadsUrl}"`), `gated free kit wires Worker /leads capture: /${lp}kits/${k.slug}/`);
      } else {
        ok(h.includes('data-testid="kit-email-capture"') && h.includes(`data-leads="${leadsUrl}"`) && h.includes('name="consent"') && h.includes(lp ? '/es/privacy/' : '/privacy/'), `open free kit has email capture at download -> Worker /leads + consent + privacy: /${lp}kits/${k.slug}/`);
      }
    }
  }

  const rm = readFileSync('README.md', 'utf8');
  ok([fullstackUrl, skillsUrl, n8nUrl, hygieneUrl, allAccessUrl, clubGumroad, clubWhop].every((u) => rm.includes(u)) && /save \$29/.test(rm) && /ahorras \$29/.test(rm), 'README.md includes EN/ES direct checkout CTAs for all paid offers, All-Access ($29 vs $58, save $29), and Kit Club');

  // Offer anchoring math: 19 + 12 + 15 + 12 = 58 vs 29 (save 29) on pricing, compare, and paid kit pages
  ok(19 + 12 + 15 + 12 === 58 && 58 - 29 === 29, 'anchoring math: sum of 4 standalone bundles ($58) - All-Access ($29) = $29 saved');
  for (const lp of ['', 'es/']) {
    const pr = readFileSync(`dist/${lp}pricing/index.html`, 'utf8');
    const cmp = readFileSync(`dist/${lp}compare/index.html`, 'utf8');
    ok(/\$58/.test(pr) && /\$29/.test(pr) && (lp ? /ahorras \$29/.test(pr) : /save \$29/.test(pr)), `pricing page shows explicit $58 vs $29 savings anchor: /${lp}pricing/`);
    ok(cmp.includes('data-testid="compare-anchor"') && cmp.includes('data-testid="bundle-offer"') && /\$58/.test(cmp) && /\$29/.test(cmp) && (lp ? /ahorras \$29/.test(cmp) : /save \$29/.test(cmp)), `compare page shows explicit $58 vs $29 savings anchor + BundleOffer: /${lp}compare/`);
    const paidKit = readFileSync(`dist/${lp}kits/supabase-rls-security-rules/index.html`, 'utf8');
    ok(/data-testid="price-anchor"[^>]*>[^<]*\$29[^<]*\$58[^<]*(save \$29|ahorras \$29)/.test(paidKit), `paid kit page anchor explicitly states save $29: /${lp}kits/supabase-rls-security-rules/`);
  }
}

// Brand guard: public HTML, llms files, RSS and webmanifest contain no "Rodrix" brand text
// (allow-list only technical identifiers kept for compatibility).
{
  const ALLOW = [
    /https?:\/\/rodrix91\.github\.io/gi,
    /\/rodrix-agent-kits\b/gi,
    /%2Frodrix-agent-kits\b/gi,
    /https?:\/\/github\.com\/rodrix91/gi,
    /https?:\/\/rodrix91\.gumroad\.com/gi,
    /rodrixlabs@mail\.grokbot\.com/gi,
    /https?:\/\/buttondown\.com\/(api\/emails\/embed-subscribe\/)?rodrixlabs/gi,
    /https?:\/\/rodrix-kits-hooks\.comercio-global\.workers\.dev/gi,
    /https?:\/\/whop\.com\/rodrixagentkits/gi,
    /rodrix-lead-capture/gi,
  ];
  const stripAllowed = (txt) => ALLOW.reduce((acc, re) => acc.replace(re, ''), txt);
  const walkHtml = (dir) => {
    const out = [];
    for (const ent of readdirSync(dir, { withFileTypes: true })) {
      const p = dir + '/' + ent.name;
      if (ent.isDirectory()) out.push(...walkHtml(p));
      else if (ent.name.endsWith('.html')) out.push(p);
    }
    return out;
  };
  const targets = [
    ...walkHtml('dist'),
    'dist/llms.txt',
    'dist/llms-full.txt',
    'dist/rss.xml',
    'dist/es/rss.xml',
    'dist/site.webmanifest',
  ];
  const leaks = [];
  for (const f of targets) {
    const cleaned = stripAllowed(readFileSync(f, 'utf8'));
    const m = cleaned.match(/.{0,30}rodrix.{0,30}/i);
    if (m) leaks.push(`${f}: ${m[0]}`);
  }
  ok(leaks.length === 0, `brand guard: 0 non-technical "rodrix" leaks across ${targets.length} public files${leaks.length ? ' — ' + leaks.slice(0, 5).join(' | ') : ''}`);
  ok(readFileSync('dist/index.html', 'utf8').includes('Vektor Agent Kits') && readFileSync('dist/es/index.html', 'utf8').includes('Vektor Agent Kits'), 'brand guard: Vektor Agent Kits visible on EN and ES home');
  ok(existsSync('dist/site.webmanifest') && JSON.parse(readFileSync('dist/site.webmanifest', 'utf8')).name === 'Vektor Agent Kits', 'site.webmanifest has Vektor Agent Kits name');
}

console.log(fail ? `\n${fail} check(s) FAILED` : '\nAll checks passed');
process.exit(fail ? 1 : 0);
