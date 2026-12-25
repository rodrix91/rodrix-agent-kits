// Post-build: OG images, CSP with script hashes, static host files.
import { Resvg } from '@resvg/resvg-js';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { validatedOgKits, wrapOgText } from './og-slugs.mjs';
import { listBuildHtmlFiles, validatePostbuildDestinations, validatePostbuildInputs } from './safe-dist-html.mjs';

const DIST = 'dist';
const fonts = ['scripts/fonts/space-grotesk.ttf', 'scripts/fonts/inter.ttf', 'scripts/fonts/jetbrains-mono.ttf'];
const esc = (s) => s.replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]);


function og(title, sub, tag) {
  const t = wrapOgText(title, 30).slice(0, 3), s = wrapOgText(sub, 62).slice(0, 2);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><radialGradient id="g" cx="50%" cy="0%" r="75%"><stop offset="0" stop-color="#00D1FF" stop-opacity=".20"/><stop offset="1" stop-color="#0B0F14" stop-opacity="0"/></radialGradient>
  <pattern id="p" width="56" height="56" patternUnits="userSpaceOnUse"><path d="M56 0H0V56" fill="none" stroke="#1F2A37" stroke-width="1"/></pattern></defs>
  <rect width="1200" height="630" fill="#0B0F14"/><rect width="1200" height="630" fill="url(#p)" opacity=".65"/><rect width="1200" height="630" fill="url(#g)"/>
  <g transform="translate(80 78)"><rect x="1" y="1" width="40" height="40" rx="10" fill="#131A22" stroke="#1F2A37" stroke-width="2"/><path d="M11 12L21 30L31 12" fill="none" stroke="#00D1FF" stroke-width="3.5" stroke-linecap="square" stroke-linejoin="miter"/><circle cx="21" cy="30" r="2.4" fill="#10B981"/>
  <text x="58" y="30" font-family="Space Grotesk" font-size="28" font-weight="700" fill="#F4F7FA">vektor<tspan fill="#8A99AD">/kits</tspan></text></g>
  ${tag ? `<g transform="translate(80 200)"><rect width="${tag.length * 13 + 36}" height="40" rx="20" fill="#00D1FF" fill-opacity=".12" stroke="#00D1FF" stroke-opacity=".4"/><text x="18" y="26" font-family="JetBrains Mono" font-size="19" fill="#00D1FF">${esc(tag)}</text></g>` : ''}
  ${t.map((l, i) => `<text x="80" y="${310 + i * 76}" font-family="Space Grotesk" font-size="68" font-weight="700" letter-spacing="-2.5" fill="#F4F7FA">${esc(l)}</text>`).join('')}
  ${s.map((l, i) => `<text x="80" y="${330 + t.length * 76 + i * 38}" font-family="Inter" font-size="28" fill="#8A99AD">${esc(l)}</text>`).join('')}
</svg>`;
  return new Resvg(svg, { font: { fontFiles: fonts, loadSystemFonts: false, defaultFontFamily: 'Space Grotesk' } }).render().asPng();
}

// Validate both generated read sources before parsing or copying them.
// A linked JSON catalog could influence published OG images; a linked sitemap
// index could be copied verbatim into a publicly served sitemap.xml.
validatePostbuildInputs(DIST);
// Validate the complete output filename set before any OG image is written.
const kits = validatedOgKits(JSON.parse(readFileSync(join(DIST, 'search-en.json'), 'utf8')));
// Refuse linked/non-regular build paths before any files are written.
const htmlFiles = listBuildHtmlFiles(DIST);
validatePostbuildDestinations(DIST, kits.map((kit) => kit.slug));
mkdirSync(join(DIST, 'og'), { recursive: true });
writeFileSync(join(DIST, 'og/default.png'), og('Agent kits that actually ship.', 'Tested Cursor rules, CLAUDE.md, AGENTS.md, agent skills and n8n flows. EN / ES.', 'Free library · Kit Club $7/mo'));
for (const k of kits) writeFileSync(join(DIST, `og/${k.slug}.png`), og(k.title, k.summary, `${k.tool} · ${k.tier === 'free' ? 'Free' : k.soon ? 'Coming to Full-stack Pro' : '$' + k.price}`));

// CSP: hash every inline <script> (non-JSON) per page.
const policy = (hashes) => [
  "default-src 'self'",
  `script-src 'self' ${hashes.map((h) => `'sha256-${h}'`).join(' ')} https://gumroad.com https://assets.gumroad.com`,
  "style-src 'self' 'unsafe-inline' https://assets.gumroad.com",
  "img-src 'self' data: https:",
  "font-src 'self' https://assets.gumroad.com",
  "connect-src 'self' https:",
  "frame-src https://gumroad.com https://*.gumroad.com",
  "form-action 'self' https:",
  "base-uri 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');
let pages = 0;
for (const f of htmlFiles) {
  let html = readFileSync(f, 'utf8');
  const hashes = [...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => createHash('sha256').update(m[1]).digest('base64'));
  // Enforce rel="noopener noreferrer" on every external <a> tag (including Markdown-rendered links).
  html = html.replace(/<a\b([^>]*)>/g, (tag, attrs) => {
    const hm = attrs.match(/href="(https?:\/\/[^"]+)"/i);
    if (!hm || hm[1].includes('rodrix91.github.io/rodrix-agent-kits')) return tag;
    const rm = attrs.match(/\brel="([^"]*)"/i);
    if (!rm) return `<a${attrs} rel="noopener noreferrer">`;
    const parts = new Set(rm[1].split(/\s+/).filter(Boolean));
    parts.add('noopener'); parts.add('noreferrer');
    return `<a${attrs.replace(/\brel="[^"]*"/i, `rel="${[...parts].join(' ')}"`)}>`;
  });
  html = html.replace('__CSP__', policy([...new Set(hashes)]));
  writeFileSync(f, html); pages++;
}
// Netlify / Cloudflare Pages header file (GitHub Pages ignores it; CSP meta covers the essentials there).
writeFileSync(join(DIST, '_headers'), `/*\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: DENY\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()\n  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload\n  Cross-Origin-Opener-Policy: same-origin\n\n/_astro/*\n  Cache-Control: public, max-age=31536000, immutable\n`);
writeFileSync(join(DIST, '.nojekyll'), '');
// /sitemap.xml alias (some tools guess this path)
writeFileSync(join(DIST, 'sitemap.xml'), readFileSync(join(DIST, 'sitemap-index.xml')));

// Affiliate banners (SVG + PNG in Vektor brand palette #0B0F14 / #131A22 / #00D1FF / #10B981)
function affBannerSvg(w, h, title, sub, badge) {
  const isWide = w === 728;
  const isSq = w === 300;
  if (isWide) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="728" height="90" viewBox="0 0 728 90">
  <rect width="728" height="90" fill="#0B0F14"/><rect x="1" y="1" width="726" height="88" rx="10" fill="#131A22" stroke="#1F2A37" stroke-width="2"/>
  <g transform="translate(18 24)"><rect width="40" height="40" rx="9" fill="#0B0F14" stroke="#1F2A37" stroke-width="1.5"/><path d="M10 11L20 29L30 11" fill="none" stroke="#00D1FF" stroke-width="3.2" stroke-linecap="square"/><circle cx="20" cy="29" r="2.2" fill="#10B981"/></g>
  <text x="72" y="42" font-family="Space Grotesk" font-size="22" font-weight="700" fill="#F4F7FA">${esc(title)}</text>
  <text x="72" y="66" font-family="Inter" font-size="14" fill="#9AA9BC">${esc(sub)}</text>
  <rect x="548" y="24" width="160" height="42" rx="10" fill="#00D1FF"/><text x="628" y="50" text-anchor="middle" font-family="Space Grotesk" font-size="15" font-weight="700" fill="#06131A">${esc(badge)}</text>
</svg>`;
  }
  if (isSq) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="250" viewBox="0 0 300 250">
  <rect width="300" height="250" fill="#0B0F14"/><rect x="1" y="1" width="298" height="248" rx="12" fill="#131A22" stroke="#1F2A37" stroke-width="2"/>
  <g transform="translate(22 20)"><rect width="34" height="34" rx="8" fill="#0B0F14" stroke="#1F2A37"/><path d="M8 9L17 25L26 9" fill="none" stroke="#00D1FF" stroke-width="3" stroke-linecap="square"/><circle cx="17" cy="25" r="2" fill="#10B981"/><text x="44" y="24" font-family="Space Grotesk" font-size="18" font-weight="700" fill="#F4F7FA">vektor<tspan fill="#9AA9BC">/kits</tspan></text></g>
  <text x="22" y="96" font-family="Space Grotesk" font-size="24" font-weight="700" fill="#F4F7FA">Tested AI Agent</text>
  <text x="22" y="124" font-family="Space Grotesk" font-size="24" font-weight="700" fill="#00D1FF">Kits (EN / ES)</text>
  <text x="22" y="156" font-family="Inter" font-size="13" fill="#9AA9BC">9 free kits · $12–$29 bundles</text>
  <text x="22" y="176" font-family="Inter" font-size="13" fill="#9AA9BC">Kit Club $7/mo · 14-day refund</text>
  <rect x="22" y="196" width="256" height="36" rx="9" fill="#00D1FF"/><text x="150" y="219" text-anchor="middle" font-family="Space Grotesk" font-size="14" font-weight="700" fill="#06131A">${esc(badge)}</text>
</svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="628" viewBox="0 0 1200 628">
  <defs><pattern id="ap" width="56" height="56" patternUnits="userSpaceOnUse"><path d="M56 0H0V56" fill="none" stroke="#1F2A37" stroke-width="1"/></pattern></defs>
  <rect width="1200" height="628" fill="#0B0F14"/><rect width="1200" height="628" fill="url(#ap)" opacity=".6"/>
  <g transform="translate(76 72)"><rect width="46" height="46" rx="11" fill="#131A22" stroke="#1F2A37" stroke-width="2"/><path d="M12 13L23 33L34 13" fill="none" stroke="#00D1FF" stroke-width="3.8" stroke-linecap="square"/><circle cx="23" cy="33" r="2.6" fill="#10B981"/><text x="64" y="34" font-family="Space Grotesk" font-size="32" font-weight="700" fill="#F4F7FA">Vektor Agent Kits</text></g>
  <text x="76" y="235" font-family="Space Grotesk" font-size="64" font-weight="700" fill="#F4F7FA">${esc(title)}</text>
  <text x="76" y="305" font-family="Inter" font-size="28" fill="#9AA9BC">${esc(sub)}</text>
  <text x="76" y="370" font-family="JetBrains Mono" font-size="22" fill="#10B981">Cursor .mdc · CLAUDE.md · AGENTS.md · SKILL.md · n8n JSON</text>
  <rect x="76" y="438" width="420" height="68" rx="14" fill="#00D1FF"/><text x="286" y="481" text-anchor="middle" font-family="Space Grotesk" font-size="26" font-weight="700" fill="#06131A">${esc(badge)}</text>
  <text x="76" y="566" font-family="Inter" font-size="20" fill="#9AA9BC">9 free MIT kits · Bundles $12–$29 · All-Access $29 · Kit Club $7/mo</text>
</svg>`;
}
mkdirSync(join(DIST, 'affiliates'), { recursive: true });
const affSpecs = [
  ['vektor-banner-1200x628', 1200, 628, 'Tested AI Agent Kits (EN / ES)', 'Stop agents from drifting, leaking .env or breaking RLS.', '9 Free Kits · All-Access $29'],
  ['vektor-banner-728x90', 728, 90, 'Vektor Agent Kits — Cursor, CLAUDE.md, n8n', '9 free MIT kits · $12–$29 bundles · Kit Club $7/mo', 'Get 9 Free Kits'],
  ['vektor-banner-300x250', 300, 250, 'Vektor Agent Kits', '9 free kits · $12–$29 bundles', 'Explore Vektor Kits'],
];
for (const [name, w, h, title, sub, badge] of affSpecs) {
  const svg = affBannerSvg(w, h, title, sub, badge);
  writeFileSync(join(DIST, `affiliates/${name}.svg`), svg);
  writeFileSync(join(DIST, `affiliates/${name}.png`), new Resvg(svg, { font: { fontFiles: fonts, loadSystemFonts: false, defaultFontFamily: 'Space Grotesk' } }).render().asPng());
}

console.log(`postbuild: ${kits.length + 1} OG images, CSP on ${pages} pages`);
