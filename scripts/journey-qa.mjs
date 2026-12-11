// Buyer-journey QA against a base URL (default: live site). Usage: node scripts/journey-qa.mjs [baseUrl]
// For every page type and viewport: home -> library -> kit -> checkout CTAs. Reports each distinct checkout URL,
// where it appears, the price shown next to it on our site, and the HTTP status + price found on the checkout page.
import { chromium } from 'playwright';
const BASE = (process.argv[2] || 'https://rodrix91.github.io/rodrix-agent-kits').replace(/\/$/, '');
const PREFIX = new URL(BASE).pathname.replace(/\/$/, '');
const paid = { 'agent-config-hygiene-kit': 12, 'code-review-agent-skill': 12, 'n8n-lead-capture-flow': 15, 'supabase-rls-security-rules': 19, 'agent-handoff-kit': 19 };
const out = { checkouts: new Map(), problems: [] };
const bad = (m) => { out.problems.push(m); console.log('PROBLEM', m); };
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome' });
const isCheckout = (h) => /^https:\/\/(whop\.com\/checkout\/|[a-z0-9-]+\.gumroad\.com\/l\/)/.test(h);
for (const vp of [{ n: 'mobile', w: 390, h: 844 }, { n: 'desktop', w: 1440, h: 900 }]) {
  const ctx = await b.newContext({ viewport: { width: vp.w, height: vp.h }, isMobile: vp.n === 'mobile' });
  for (const lang of ['', '/es']) {
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    const tag = `${vp.n}${lang || '/en'}`;
    // home -> library by clicking
    await p.goto(`${BASE}${lang}/`, { waitUntil: 'networkidle' });
    const heroBuy = await p.$$eval('a[href]', (as) => as.filter((a) => /whop\.com|gumroad\.com/.test(a.href)).map((a) => ({ href: a.href, text: a.textContent.trim().slice(0, 60) })));
    for (const h of heroBuy) { out.checkouts.set(h.href, [...(out.checkouts.get(h.href) || []), `${tag} home: ${h.text}`]); }
    // go to library via nav link text
    const libHref = await p.$eval(`a[href="${PREFIX}${lang}/kits/"]`, (a) => a.href).catch(() => null);
    if (!libHref) bad(`${tag}: no link to library on home`); else { await p.goto(libHref, { waitUntil: 'networkidle' }); }
    // every paid kit
    for (const [slug, price] of Object.entries(paid)) {
      const url = `${BASE}${lang}/kits/${slug}/`;
      const r = await p.goto(url, { waitUntil: 'networkidle' });
      if (r.status() !== 200) { bad(`${tag} ${slug}: page ${r.status()}`); continue; }
      const info = await p.evaluate(() => {
        const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
        const links = [...document.querySelectorAll('a[href]')].filter((a) => /whop\.com\/checkout|gumroad\.com\/l\//.test(a.href)).map((a) => ({ href: a.href, text: a.textContent.trim().slice(0, 70), visible: vis(a), sticky: !!a.closest('.sticky-cta'), bundle: !!a.closest('[data-testid="bundle-offer"]') }));
        const top = document.querySelector('[data-testid="buy-top"]')?.textContent.replace(/\s+/g, ' ').trim() || '';
        const aside = document.querySelector('.aside .price')?.textContent.replace(/\s+/g, ' ').trim() || '';
        const anchor = document.querySelector('[data-testid="price-anchor"]')?.textContent.trim() || '';
        return { links, top, aside, anchor, h1: document.querySelector('h1')?.textContent || '', overflow: document.documentElement.scrollWidth > innerWidth };
      });
      if (info.overflow) bad(`${tag} ${slug}: horizontal overflow`);
      const own = info.links.filter((l) => !l.bundle);
      if (!own.length) bad(`${tag} ${slug}: no checkout link`);
      if (!own.some((l) => l.visible)) bad(`${tag} ${slug}: no visible checkout link`);
      const priceTxt = `${info.top} ${info.aside}`;
      if (!new RegExp(`\\$${price}\\b`).test(priceTxt) && vp.n === 'mobile') bad(`${tag} ${slug}: expected $${price} in "${priceTxt}"`);
      if (!/\$29/.test(info.anchor) || !/\$58/.test(info.anchor)) bad(`${tag} ${slug}: price anchor "${info.anchor}"`);
      if (vp.n === 'mobile') { const st = info.links.find((l) => l.sticky); if (!st) bad(`${tag} ${slug}: no sticky CTA`); }
      for (const l of info.links) out.checkouts.set(l.href, [...(out.checkouts.get(l.href) || []), `${tag} ${slug}${l.sticky ? ' (sticky)' : l.bundle ? ' (bundle)' : ''}: ${l.text}`]);
      out.checkouts.set('__price__' + slug, [`${price}`]);
    }
    for (const pg of ['/pricing/', '/kits/', '/']) {
      const r = await p.goto(`${BASE}${lang}${pg}`, { waitUntil: 'networkidle' });
      const ls = await p.$$eval('a[href]', (as) => as.filter((a) => /whop\.com\/checkout|gumroad\.com\/l\//.test(a.href)).map((a) => ({ href: a.href, text: a.textContent.trim().slice(0, 70) })));
      for (const l of ls) out.checkouts.set(l.href, [...(out.checkouts.get(l.href) || []), `${tag} ${pg}: ${l.text}`]);
    }
    if (errs.length) bad(`${tag}: page errors ${errs.join('|')}`);
    await p.close();
  }
  await ctx.close();
}
await b.close();
// Expected prices (verified against Gumroad pages and the Whop API: ch_Mctcnvq9w99aVix $12, ch_Br2QnQHWX7WLNkq $29, ch_0clnYxT9fWpgEeV $7/mo)
const EXPECT = { 'rodrix91.gumroad.com/l/full-stack-pro': 19, 'rodrix91.gumroad.com/l/agent-skills-pack': 12, 'rodrix91.gumroad.com/l/n8n-automation-pack': 15, 'rodrix91.gumroad.com/l/kit-club': 7, 'whop.com/checkout/ch_Mctcnvq9w99aVix/': 12, 'whop.com/checkout/ch_Br2QnQHWX7WLNkq/': 29, 'whop.com/checkout/ch_0clnYxT9fWpgEeV/': 7 };
const canon = (h) => { const u = new URL(h); return u.host + u.pathname; };
const merged = new Map();
for (const [href, where] of out.checkouts) { if (href.startsWith('__')) continue; const c = canon(href); merged.set(c, [...(merged.get(c) || []), ...where]); }
const rows = [];
const b2 = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome' });
const pg = await (await b2.newContext({ userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36' })).newPage();
for (const [c, where] of merged) {
  const href = 'https://' + c;
  const resp = await pg.goto(href, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => null);
  const status = resp ? resp.status() : 0;
  await pg.waitForTimeout(1500);
  const text = (await pg.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ');
  const prices = [...new Set([...text.matchAll(/\$\s?(\d{1,3}(?:\.\d{2})?)/g)].map((m) => Number(m[1])))];
  const exp = EXPECT[c];
  const ok = status === 200 && (exp === undefined || prices.includes(exp));
  rows.push({ checkout: c, status, expected: exp ?? '(unknown)', pricesOnPage: prices.slice(0, 6), usedAt: where.length, sample: where[0], ok });
  if (!ok) bad(`checkout ${c}: status ${status}, expected $${exp}, saw ${prices}`);
  if (exp === undefined) bad(`checkout ${c}: no expected price on file`);
}
await b2.close();
console.table(rows.map((r) => ({ ...r, pricesOnPage: r.pricesOnPage.join(',') })));
console.log('PROBLEMS:', out.problems.length ? out.problems : 'none');
process.exitCode = out.problems.length ? 1 : 0;
