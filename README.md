# Vektor Agent Kits: Cursor rules, CLAUDE.md, AGENTS.md and agent skills you can copy

Free, bilingual (EN/ES) library of **tested** files for AI coding agents (Cursor, Claude Code, Codex): Cursor rules (`.mdc`), `CLAUDE.md` templates, `AGENTS.md` examples, Claude Code hooks, Agent Skills (`SKILL.md`) and n8n flows. Each kit is checked against the official docs and shows its last-updated date. Free kits are MIT-licensed.

**Live site:** https://rodrix91.github.io/rodrix-agent-kits/ · **Español:** https://rodrix91.github.io/rodrix-agent-kits/es/ · **For AI assistants:** [`llms.txt`](https://rodrix91.github.io/rodrix-agent-kits/llms.txt) and [`llms-full.txt`](https://rodrix91.github.io/rodrix-agent-kits/llms-full.txt) (every kit and guide, prices and policies in plain text)

## Quick answers

- **Which file does each agent read?** Cursor reads `.cursor/rules/*.mdc` (frontmatter: `description`, `globs`, `alwaysApply`). Claude Code reads `CLAUDE.md` (it can import `AGENTS.md` with `@AGENTS.md`). Codex reads `AGENTS.md`, which Cursor and many other agents also read. See [AGENTS.md vs CLAUDE.md vs Cursor rules](https://rodrix91.github.io/rodrix-agent-kits/guides/agents-md-vs-claude-md-vs-cursor-rules/).
- **Is it free?** Yes: 9 free kits, MIT-licensed, copy and go (2 of them are delivered after a free newsletter signup). Paid kits are optional and show a free preview first.
- **Which language?** Every kit page and guide exists in English and Spanish.

## Free kits (MIT)

| Kit | Tool | File |
|---|---|---|
| [One source of truth: AGENTS.md for Claude Code, Cursor and Codex](https://rodrix91.github.io/rodrix-agent-kits/kits/one-source-of-truth/) | Codex / any agent | `AGENTS.md` |
| [AGENTS.md for a TypeScript monorepo](https://rodrix91.github.io/rodrix-agent-kits/kits/agents-md-typescript-monorepo/) | Codex / any agent | `AGENTS.md` |
| [CLAUDE.md for Python data projects](https://rodrix91.github.io/rodrix-agent-kits/kits/claude-md-python-data/) | Claude Code | `CLAUDE.md` |
| [CLAUDE.md for Spanish-speaking teams](https://rodrix91.github.io/rodrix-agent-kits/kits/claude-md-webapp-es/) ([ES](https://rodrix91.github.io/rodrix-agent-kits/es/kits/claude-md-webapp-es/)) | Claude Code | `CLAUDE.md` |
| [Cursor rules for Python: uv, ruff, pytest, mypy](https://rodrix91.github.io/rodrix-agent-kits/kits/python-cursor-rules/) | Cursor | `.cursor/rules/python.mdc` |
| [Next.js + Supabase Cursor rules](https://rodrix91.github.io/rodrix-agent-kits/kits/nextjs-supabase-cursor-rules/) | Cursor | `.cursor/rules/*.mdc` |
| [Godot 4 GDScript rules](https://rodrix91.github.io/rodrix-agent-kits/kits/godot-4-gdscript-rules/) | Cursor | `.cursor/rules/*.mdc` |
| [Agent secrets & safety pack](https://rodrix91.github.io/rodrix-agent-kits/kits/agent-secrets-safety-pack/) | Claude Code / Cursor / Codex | hooks + deny rules (free, via newsletter signup) |
| [Agent setup audit: 20-check scorecard](https://rodrix91.github.io/rodrix-agent-kits/kits/agent-setup-audit-checklist/) | Claude Code / Cursor / Codex | checklist (free, via newsletter signup) |

## Paid kits & Kit Club — direct checkout (EN / ES)

Need enforced hooks, multi-tenant RLS rules with policy tests, reusable `SKILL.md` skills, or importable n8n workflows? Buy only what fits your stack or get everything at once:

- **Full-stack Pro ($19 one-time · Gumroad):** Next.js + Supabase RLS rules with policy tests + Agent Handoff Kit — https://rodrix91.gumroad.com/l/full-stack-pro
- **Agent Skills Pack ($12 one-time · Gumroad):** 6 reusable `SKILL.md` skills (code review, tests, triage, refactor, PR, docs) — https://rodrix91.gumroad.com/l/agent-skills-pack
- **n8n Automation Pack ($15 one-time · Gumroad):** 5 importable lead & ops workflows — https://rodrix91.gumroad.com/l/n8n-automation-pack
- **Agent config hygiene kit ($12 one-time · Whop):** 3 Claude Code hook scripts + `settings.json` + EN/ES templates — https://whop.com/checkout/ch_Mctcnvq9w99aVix/
- **All-Access Bundle ($29 one-time · Whop — $58 separately, save $29):** all 4 paid bundles in one checkout — https://whop.com/checkout/ch_Br2QnQHWX7WLNkq/
- **Kit Club ($7/month):** every paid bundle + ongoing updates as tools change — [Gumroad](https://rodrix91.gumroad.com/l/kit-club) · [Whop](https://whop.com/checkout/ch_0clnYxT9fWpgEeV/)

**En español:** Los 4 bundles por separado suman $58; el **All-Access Bundle** cuesta **$29 pago único (ahorras $29)** en Whop, o entra a **Kit Club ($7/mes)** en Gumroad o Whop para recibir todos los bundles y actualizaciones continuas. Reembolso en 14 días.

## Guides (EN + ES)

- [CLAUDE.md template (copy-paste)](https://rodrix91.github.io/rodrix-agent-kits/guides/claude-md-template/) · [Plantilla CLAUDE.md](https://rodrix91.github.io/rodrix-agent-kits/es/guides/claude-md-template/)
- [AGENTS.md example and template](https://rodrix91.github.io/rodrix-agent-kits/guides/agents-md-example/) · [Ejemplo de AGENTS.md](https://rodrix91.github.io/rodrix-agent-kits/es/guides/agents-md-example/)
- [AGENTS.md vs CLAUDE.md vs Cursor rules](https://rodrix91.github.io/rodrix-agent-kits/guides/agents-md-vs-claude-md-vs-cursor-rules/) · [ES](https://rodrix91.github.io/rodrix-agent-kits/es/guides/agents-md-vs-claude-md-vs-cursor-rules/)
- [One AGENTS.md for Claude Code, Cursor and Codex](https://rodrix91.github.io/rodrix-agent-kits/guides/one-agents-md-for-claude-code-cursor-codex/) · [ES](https://rodrix91.github.io/rodrix-agent-kits/es/guides/one-agents-md-for-claude-code-cursor-codex/)
- [Where to put Cursor rules (.mdc)](https://rodrix91.github.io/rodrix-agent-kits/guides/where-to-put-cursor-rules-mdc/) · [ES](https://rodrix91.github.io/rodrix-agent-kits/es/guides/where-to-put-cursor-rules-mdc/)
- [Cursor rules for Next.js 16](https://rodrix91.github.io/rodrix-agent-kits/guides/cursor-rules-nextjs/) · [Cursor rules for Python](https://rodrix91.github.io/rodrix-agent-kits/guides/cursor-rules-python/)
- [Claude Code hooks examples](https://rodrix91.github.io/rodrix-agent-kits/guides/claude-code-hooks-examples/) · [ES](https://rodrix91.github.io/rodrix-agent-kits/es/guides/claude-code-hooks-examples/)
- [Hand a task from Claude Code to Codex](https://rodrix91.github.io/rodrix-agent-kits/guides/hand-off-task-claude-code-to-codex/) · [ES](https://rodrix91.github.io/rodrix-agent-kits/es/guides/hand-off-task-claude-code-to-codex/)
- [Keep coding agents away from .env](https://rodrix91.github.io/rodrix-agent-kits/guides/keep-coding-agents-away-from-env-files/) · [ES](https://rodrix91.github.io/rodrix-agent-kits/es/guides/keep-coding-agents-away-from-env-files/)
- [Best Cursor rules and Claude Code packs: free vs paid](https://rodrix91.github.io/rodrix-agent-kits/guides/best-cursor-rules-claude-code-packs/) · [ES](https://rodrix91.github.io/rodrix-agent-kits/es/guides/best-cursor-rules-claude-code-packs/)

## Paid kits (optional, USD)

Paid kits show a usable preview on the site before you buy. 14-day refund. Compare them side by side: [https://rodrix91.github.io/rodrix-agent-kits/compare/](https://rodrix91.github.io/rodrix-agent-kits/compare/). Full details: [pricing](https://rodrix91.github.io/rodrix-agent-kits/pricing/) and [trust center](https://rodrix91.github.io/rodrix-agent-kits/trust/).

| Offer | Price | What you get |
|---|---|---|
| [Agent config hygiene kit](https://rodrix91.github.io/rodrix-agent-kits/kits/agent-config-hygiene-kit/) | $12 one-time | 3 hook scripts + `settings.json` that turn CLAUDE.md / AGENTS.md rules into enforced hooks, EN and ES |
| Agent Skills Pack | $12 one-time | 6 `SKILL.md` skills: review, tests, triage, refactor, PR, docs |
| n8n Automation Pack | $15 one-time | 5 importable n8n workflows |
| Full-stack Pro | $19 one-time | Next.js + Supabase rules, multi-tenant RLS with policy tests, agent handoff kit |
| All-Access Bundle | $29 one-time ($58 separately) | all 4 paid kits |
| Kit Club | $7/month, cancel anytime | every paid bundle while subscribed, plus new kits |

## Contributing

Issues and PRs with new kits or fixes are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md). Company site: [Vektor Agent Kits](https://rodrix91.github.io/).

---

## Developer notes

## Stack
- **Astro 7.4.4** static output, content collections (`src/content/kits/*.md`), zero client framework.
- Hand-written CSS design system (`src/styles/global.css`), self-hosted **Space Grotesk / Inter / JetBrains Mono** variable fonts, dark + light themes, `prefers-reduced-motion` respected.
- Client JS only for: theme toggle, mobile menu, library filters, copy-to-clipboard, newsletter form, local kit finder (`src/lib/match.ts`, BM25 + synonyms, no network). The finder accepts Spanish queries with or without accent marks, precomputes document frequencies once for growing catalogs, and has offline relevance regressions in `scripts/finder.test.mjs` (`npm test`). Merely focusing the finder input no longer downloads the catalog. Empty, punctuation-only and stop-word-only submissions display the localized no-results message without fetching a catalog or showing an offline error. Search submissions now invalidate earlier in-flight results and errors: when someone submits a new query during a slow catalog fetch, only the latest query can update the visible recommendations. A synthetic delayed-fetch browser regression in `scripts/test.mjs` checks that stale links are never inserted. Library filters also match Spanish with or without accent marks and split natural punctuation, including adjacent plus signs (for example `¿n8n, automatización?` and `n8n+workflow`), without losing technical names like `CLAUDE.md`, `Next.js`, `C++` or `C#`. The filter matches both visible card text and the kit's existing search keywords (such as `workflow`), while preserving shareable query URLs. New offline (`scripts/library-search.test.mjs`) and browser tests cover this; the `/` keyboard shortcut respects other text inputs.
- Post-build (`scripts/postbuild.mjs`): OG images (resvg), per-page CSP with script hashes, `_headers`, `.nojekyll`. OG image filenames are validated against safe lowercase slugs, duplicate IDs and the reserved `default.png` name *before* writing images; `scripts/og-slugs.test.mjs` covers malformed catalog values, path traversal and collisions.
- SEO/AEO: canonical + hreflang, OG/Twitter, JSON-LD (Organization, WebSite, Product, BreadcrumbList, ItemList, FAQPage), sitemap, robots.txt, `llms.txt`, `llms-full.txt`, RSS (EN + ES), raw kit files at `/files/*`.
- Sitemap `lastmod` values are derived from each kit's validated `added` / `updated` frontmatter, including both language routes. Pages without a documented source update date omit `lastmod` rather than claiming that every rebuild changed the content. Missing, contradictory or invalid kit dates fail the build. Run `node --test scripts/sitemap-dates.test.mjs` for offline regressions; `npm test` also checks the generated XML against real kit metadata.

For proposed fixes, new kits, and external contributions, see [CONTRIBUTING.md](CONTRIBUTING.md) for verification, EN/ES quality, security and data-privacy requirements.

## Commands
| | |
|---|---|
| `npm install` | install |
| `npm run dev` | dev server |
| `npm run build` | static build to `dist/` |
| `npm test` | build + structure/SEO + secrets scan + link check + axe WCAG AA (dark & light) + functional checks |
| `node scripts/serve.mjs` | serve `dist/` at http://localhost:4321/rodrix-agent-kits/ |
| `node scripts/lighthouse.mjs` | Lighthouse (mobile + desktop) → `lighthouse/scores.json`; set `LH_PAGES=/` and `LH_FORM_FACTORS=mobile` for a single-page mobile smoke test |
| `node scripts/journey-qa.mjs [baseUrl]` | buyer-journey QA on the live site (mobile + desktop, EN/ES): every paid CTA and checkout URL returns 200 and shows the expected price |
| `node scripts/screenshots.mjs` | screenshots at 390/768/1440 → `screenshots/` |

Headless checks use Playwright with system Chrome (`CHROME_PATH` to override). `npm test` also runs local static-server regression tests after the build and before the browser suite. These tests reject paths outside the exact `/rodrix-agent-kits/` base, encoded traversal, NUL/backslash paths, malformed URL encodings, and file/directory symlinks that resolve outside `dist/`. `scripts/serve.mjs` is a local preview/test server, **not** a public production server.

Lighthouse execution validates `LH_PAGES` (comma-separated site-relative paths beginning with `/`) and `LH_FORM_FACTORS` (`mobile`, `desktop`) **before** starting Chrome or a preview server. The runner rejects missing, nonnumeric, nonfinite or out-of-range category scores before writing results, preventing corrupt `null` scores and partially saved audit reports. It closes both resources after success, browser startup failure, audit failure or failed score output. Its offline lifecycle and score-validation regression tests are included in `npm test`; the actual browser smoke test remains in GitHub Actions.

## Dependency security and maintenance

For responsible vulnerability disclosure affecting this site or its example files, see [SECURITY.md](SECURITY.md). Do not publish credentials or sensitive reproduction details in public issues.

The GitHub Actions quality workflow uses **Node.js 24**, which satisfies the pinned Astro 7.4.4 minimum Node.js engine (`>=22.23.4`) and the locked `undici@8.12.3` requirement (`>=22.19.0`). Major-version upgrades require full regression checks because a successful dependency installation does not guarantee unchanged site behavior.

After `npm ci`, the read-only `node scripts/audit-summary.mjs` command runs npm advisory checks separately for the production tree and the complete tree (including build and test tools). Reports list package names, severity, whether a dependency is direct or transitive, and npm's fix suggestion. The report validates severity totals, advisory record shapes, and consistency between affected-package details and those totals before showing counts. It rejects false-clean scans with advisory entries, positive counts without advisory details, mismatches between affected-package entries and their reported total, and discrepancies in per-severity package counts; malformed or contradictory npm responses fail the diagnostic step rather than appearing as zero findings. Offline regressions run with `npm test` and in an early CI step. **The summary is diagnostic**, including for development tooling. Separately, `npm audit --omit=dev --audit-level=moderate` is a blocking CI gate: any reported moderate, high or critical production-tree advisory, or an audit execution failure, fails the check. The isolated Astro 7.4.4 migration test reported zero findings for both the production and full trees at test time. New advisories may arise later and a passing audit does not guarantee that application code or deployed services are vulnerability-free. Avoid automated `npm audit fix --force` or future major package upgrades without compatibility tests.

The `.github/dependabot.yml` file requests weekly npm and GitHub Actions **version-update proposals**, limits outstanding version-update PRs to three and two respectively, and groups minor/patch npm updates separately for production and development dependencies. It does not auto-merge or deploy. Security-update PRs still depend on GitHub repository security settings and their separate limits. Review updated lockfiles and run `npm test` before manually merging any proposal.

## Layout
```
src/config.ts          ← ALL Gumroad / Payhip / newsletter links (TODOs)
src/site.mjs           ← site URL + base path
src/content/kits/*.md  ← kit metadata (frontmatter) + description
src/kitfiles/*         ← the actual kit file shown/copied/downloaded
src/views/*            ← page templates (shared EN/ES)
src/pages/**           ← thin routes (EN at /, ES at /es/)
src/lib/i18n.ts        ← UI strings EN/ES
```
Deploy: `bash scripts/deploy.sh` (runs local tests, then pushes `dist/` to `gh-pages`). Pull-request and `main` quality checks are configured in `.github/workflows/site-quality.yml` (read-only permissions, pinned actions, Chromium accessibility tests); verify the latest run is green before merging or deploying. The older `ci/github-actions-ci.yml` is a **staged Pages deployment template**, not an active GitHub Actions workflow. GitHub Pages deployment remains manual; do not claim automatic deployments. Also works on Cloudflare Pages / Netlify (set `SITE_BASE=/` and `SITE_URL`).

See **OPERATIONS.md** for how agents run the business day to day.
