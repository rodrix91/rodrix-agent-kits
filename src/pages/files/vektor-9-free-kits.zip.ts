import { getKits, kitFile } from '../../lib/kits';
import { buildZip } from '../../lib/free-zip';
import { ANCHOR, freeKitOffer, offerCheckout, STANDALONE_BUNDLES } from '../../lib/offers';
import { BRAND } from '../../config';

export async function GET() {
  const freeKits = (await getKits())
    .filter((k) => k.data.tier === 'free')
    .sort((a, b) => a.id.localeCompare(b.id));

  const allAccessUrl = offerCheckout('all-access', 'free-zip', 'readme-all-access');
  const kitClubWhop = offerCheckout('kit-club', 'free-zip', 'readme-kit-club');
  const kitClubGumroad = offerCheckout('kit-club', 'free-zip', 'readme-kit-club-gumroad', true);

  const readme = [
    '# Vektor Agent Kits — All 9 Free Kits (MIT)',
    '',
    'Tested, bilingual (EN/ES) configuration files for Cursor, Claude Code and Codex.',
    'License: MIT for all 9 files in this ZIP (free for personal and commercial client work).',
    '',
    '## Included kits & where to install them',
    '',
    ...freeKits.map((k) => {
      const rec = freeKitOffer(k.id);
      const recUrl = offerCheckout(rec.id, 'free-zip', `readme-${k.id}`);
      return `- **${k.data.en.title}** (\`kits/${k.data.file}\`) -> copy to \`${k.data.installPath}\` | Next step: [${rec.name.en} (${rec.price})](${recUrl})`;
    }),
    '',
    '---',
    '',
    '## Ready for production? (EN)',
    '',
    'These 9 free kits give you a clean baseline. When you want enforced hooks, multi-tenant Supabase RLS with pgTAP tests, 6 reusable Agent Skills and 5 importable n8n workflows:',
    '',
    ...STANDALONE_BUNDLES.map((o) => `- **${o.name.en} ($${o.price} one-time · ${o.store}):** ${o.files.en} -> ${offerCheckout(o.id, 'free-zip', `readme-bundle-${o.id}`)}`),
    `- **All-Access Bundle ($${ANCHOR.bundle} one-time · Whop — save $${ANCHOR.save} vs $${ANCHOR.separately} separately):** all ${ANCHOR.count} paid kits -> ${allAccessUrl}`,
    `- **Kit Club ($7/month · cancel anytime):** all 4 paid kits + continuous updates + new monthly kits -> Whop: ${kitClubWhop} | Gumroad: ${kitClubGumroad}`,
    '',
    'Free browser tools (100% local, zero data sent):',
    '- 20-Rule Config Auditor: https://rodrix91.github.io/rodrix-agent-kits/tools/audit/',
    '- Interactive Stack Generator: https://rodrix91.github.io/rodrix-agent-kits/tools/generator/',
    '',
    '14-day full refund on every paid kit: email ' + BRAND.email + '.',
    '',
    '---',
    '',
    '## ¿Listo para producción? (ES)',
    '',
    'Estos 9 kits gratis te dan una base probada. Cuando necesites hooks ejecutables, reglas RLS multi-tenant para Supabase con tests pgTAP, 6 Agent Skills reutilizables y 5 flujos importables de n8n:',
    '',
    ...STANDALONE_BUNDLES.map((o) => `- **${o.name.es} ($${o.price} pago único · ${o.store}):** ${o.files.es} -> ${offerCheckout(o.id, 'free-zip', `readme-es-bundle-${o.id}`)}`),
    `- **All-Access Bundle ($${ANCHOR.bundle} pago único · Whop — ahorras $${ANCHOR.save} frente a $${ANCHOR.separately} por separado):** los ${ANCHOR.count} kits pagos -> ${allAccessUrl}`,
    `- **Kit Club ($7/mes · cancela cuando quieras):** los 4 kits pagos + actualizaciones continuas + nuevos kits mensuales -> Whop: ${kitClubWhop} | Gumroad: ${kitClubGumroad}`,
    '',
    'Herramientas gratis en tu navegador (100% locales, sin envío de datos):',
    '- Auditor de 20 reglas: https://rodrix91.github.io/rodrix-agent-kits/es/tools/audit/',
    '- Generador interactivo de Stack: https://rodrix91.github.io/rodrix-agent-kits/es/tools/generator/',
    '',
    'Reembolso completo en 14 días en todos los kits pagos: escribe a ' + BRAND.email + '.',
    '',
  ].join('\n');

  const entries = [
    { name: 'vektor-9-free-kits/README.md', content: readme },
    ...freeKits.map((k) => ({
      name: `vektor-9-free-kits/kits/${k.data.file}`,
      content: kitFile(k),
    })),
  ];

  const zip = buildZip(entries);
  return new Response(zip, {
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': 'attachment; filename="vektor-9-free-kits.zip"',
    },
  });
}
