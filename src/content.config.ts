import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const bil = z.object({ en: z.string(), es: z.string() });
const loc = z.object({ title: z.string(), summary: z.string(), inside: z.array(z.string()) });

const kits = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/kits' }),
  schema: z.object({
    en: loc,
    es: loc,
    tool: z.enum(['Cursor', 'Claude Code', 'Codex / any agent', 'n8n', 'Agent Skills']),
    category: z.enum(['Web', 'Data', 'Monorepo', 'Game dev', 'Security', 'Code review', 'Automation', 'General']),
    languages: z.array(z.enum(['en', 'es'])),
    file: z.string(), // file in src/kitfiles
    installPath: z.string(), // where the user puts it
    tier: z.enum(['free', 'paid']),
    product: z.string().optional(), // key in GUMROAD.products
    price: z.number().optional(),
    previewLines: z.number().default(40),
    tested: z.string(), // honest note on how it was checked
    keywords: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    added: z.coerce.date(),
    updated: z.coerce.date().optional(),
    compat: z.string().optional(), // FAQ: does it work with other agents?
    // Product-page depth for paid kits: real file tree + before/after excerpts (all taken from the shipped files)
    extras: z.object({ tree: bil, ba: z.object({ title: bil, beforeLabel: bil, afterLabel: bil, beforeNote: bil, afterNote: bil, before: z.string(), after: z.string() }) }).optional(),
  }),
});

const guideSchema = z.object({
    title: z.string(), description: z.string(), answer: z.string(),
    kits: z.array(z.string()).min(2), updated: z.coerce.date(), sources: z.array(z.string().url()).min(1),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).min(1),
    // optional HowTo steps (schema.org HowTo JSON-LD + visible numbered list)
    howto: z.object({ name: z.string(), steps: z.array(z.object({ name: z.string(), text: z.string() })).min(2) }).optional(),
  });
// Spanish mirrors of /guides/: same slug, served at /es/guides/<slug>/ (hreflang pairs).
const guidesEs = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/guides-es' }), schema: guideSchema });
const guides = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guides' }),
  schema: guideSchema,
});

export const collections = { kits, guides, guidesEs };
