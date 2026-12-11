/**
 * ONE place for every money / signup link.
 * TODO(Rodrigo): create each product in Gumroad, then paste its URL here.
 * While a value is empty the site shows an honest "Coming soon — get notified" button instead of a broken buy link.
 */
export const BRAND = {
  name: 'Rodrix Agent Kits',
  short: 'Rodrix',
  x: 'https://x.com/RODRX_NOVA',
  github: 'https://github.com/rodrix91/rodrix-agent-kits',
  labs: 'https://rodrix91.github.io/', // institutional site (Rodrix Labs · AI Agent Kits), separate repo rodrix91/rodrix91.github.io
  email: 'rodrixlabs@mail.grokbot.com', // public support/contact email (Rodrix Labs)
};

/**
 * Agent handoff kit (F-SCO-7): true once its files are uploaded to the Gumroad Full-stack Pro
 * and Kit Club products. While false the site says "Coming to Full-stack Pro & Kit Club" and
 * never claims buyers get it today. Flip to true (one change) after the upload.
 */
export const HANDOFF_IN_BUNDLE: boolean = typeof process !== 'undefined' && process.env?.HANDOFF_IN_BUNDLE_TEST ? process.env.HANDOFF_IN_BUNDLE_TEST === 'true' : true; // the flag; env var is only for the both-states test
/** Paid kits whose bundle files are not on Gumroad yet (derived from the flags above). */
export const BUNDLE_PENDING_KITS: string[] = HANDOFF_IN_BUNDLE ? [] : ['agent-handoff-kit'];

export const GUMROAD = {
  /** Kit Club membership, $7/month recurring. TODO: e.g. 'https://rodrix.gumroad.com/l/kit-club' */
  kitClub: 'https://rodrix91.gumroad.com/l/kit-club',
  /** Paid bundles keyed by kit `product` field. TODO: fill after creating products. */
  products: {
    'fullstack-pro-bundle': 'https://rodrix91.gumroad.com/l/full-stack-pro',
    'agent-skills-pack': 'https://rodrix91.gumroad.com/l/agent-skills-pack',
    'n8n-automation-pack': 'https://rodrix91.gumroad.com/l/n8n-automation-pack',
    // Standalone $12 kit (H-10). No Gumroad listing yet: empty = page shows "Coming soon · get notified" and says checkout is pending.
    // TODO(Rodrigo): create the Gumroad product (permalink e.g. agent-config-hygiene-kit), then paste its URL here.
    'agent-config-hygiene-kit': '',
  } as Record<string, string>,
  /** Use Gumroad's free overlay checkout (gumroad.js) when links exist. */
  overlay: true,
};

/**
 * Whop: secondary Kit Club checkout (F-WHOP-1, Steve 2026-11-09). Plan plan_wl0RBfMmENiah = $7/month,
 * same price as PRICES.kitClubMonthly (checked read-only on whop.com 2026-11-09). Gumroad stays primary.
 * Empty = no Whop link rendered.
 */
export const WHOP = {
  kitClub: 'https://whop.com/checkout/ch_0clnYxT9fWpgEeV/',
  /**
   * One-time Whop checkouts keyed by kit `product` (Steve, growth 2026-12-03). Used only when the Gumroad
   * value is empty, so a paid kit can sell before its Gumroad listing exists. Files are delivered in the
   * product's members-only Whop area. The Whop Kit Club also includes these kits.
   */
  products: {
    'agent-config-hygiene-kit': 'https://whop.com/checkout/ch_Mctcnvq9w99aVix/', // prod_npwoYeEr3oOtA, $12 one-time
  } as Record<string, string>,
  /** All-Access Bundle: every paid kit, one-time (prod_fSupRJMVw1qte). Empty = bundle offer hidden. */
  bundle: 'https://whop.com/checkout/ch_Br2QnQHWX7WLNkq/',
};

/** All-Access Bundle price and the honest anchor: sum of the 4 paid kits bought separately (19 + 12 + 15 + 12). */
export const BUNDLE = { price: 29, separately: 58 };

/**
 * Free kits delivered after a newsletter signup (F-W45-3). The kit page shows the Buttondown form
 * instead of the file; submitting opens Buttondown (confirm there) and sends this tab to the
 * noindex thanks page, which has the download. Empty list = every free kit is downloadable directly.
 */
export const SIGNUP_GATED_KITS: string[] = ['agent-secrets-safety-pack', 'agent-setup-audit-checklist'];
export const thanksPath = (kitId: string) => `/kits/${kitId}/thanks/`;

export const PAYHIP = {
  /** Optional mirror store. TODO: e.g. 'https://payhip.com/rodrix' */
  store: '',
};

/** Search engine verification tokens (HTML-tag method). Empty = no tag emitted. */
export const GOOGLE_SITE_VERIFICATION = 'ZtPoEPg8NinMyCsJ78acEyxd46AO3bJxT2z6dfDGVHA';
export const BING_SITE_VERIFICATION = '';

/**
 * GoatCounter page-view counting (F-W45-2, approved by Steve 2026-11-02; site code 2026-11-06).
 * No-JS image pixel only: no script, no cookies, no CSP change (img-src already allows https:).
 * Empty code = no pixel emitted.
 */
export const GOATCOUNTER = { code: 'launchlatam' };
export const goatcounterPixel = (path: string) =>
  GOATCOUNTER.code ? `https://${GOATCOUNTER.code}.goatcounter.com/count?p=${encodeURIComponent(path)}` : '';

/**
 * First-party measurement (2026-12-04, Rodrigo-approved sprint 3). Beacon to our own Cloudflare Worker
 * (repo rodrix91/rodrix-platform, POST /m). Sends only: page path, referrer DOMAIN, and click events on
 * checkout/CTA links. No cookies, no IP/UA stored, no visitor id; skipped for Do Not Track, Global Privacy
 * Control and automated browsers. Empty endpoint = no beacon.
 */
export const ANALYTICS = { endpoint: 'https://rodrix-kits-hooks.comercio-global.workers.dev/m', leads: 'https://rodrix-kits-hooks.comercio-global.workers.dev/leads' };

export const NEWSLETTER = {
  /**
   * Buttondown free account `rodrixlabs` (Steve, 2026-11-02). Plain POST form, field `email`.
   * Empty action = 'opens soon' fallback (RSS + X) renders instead of a live form.
   */
  action: 'https://buttondown.com/api/emails/embed-subscribe/rodrixlabs',
  publicPage: 'https://buttondown.com/rodrixlabs',
  emailField: 'email',
};

export const PRICES = { kitClubMonthly: 7, bundleMin: 12, bundleMax: 29 };
