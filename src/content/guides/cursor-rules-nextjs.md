---
title: "Cursor rules for Next.js 16 (App Router): .mdc example to copy"
description: "A scoped .cursor/rules/nextjs.mdc for Next.js 16: async request APIs, proxy.ts instead of middleware.ts, Server Components first, Server Action validation. Checked against the Next.js 16 upgrade guide on 2026-12-03."
answer: "Create .cursor/rules/nextjs.mdc with globs for app/ and proxy.ts and alwaysApply false, then list the facts models get wrong: in Next.js 16 params, searchParams, cookies() and headers() are async only, and middleware.ts is renamed proxy.ts. Add your exact test command and keep the rule short and specific."
kits: [nextjs-supabase-cursor-rules, supabase-rls-security-rules, one-source-of-truth]
updated: "2026-12-03"
sources:
  - https://nextjs.org/docs/app/guides/upgrading/version-16
  - https://nextjs.org/docs/app/api-reference/file-conventions/proxy
  - https://cursor.com/docs/rules
howto:
  name: "How to add Next.js rules to Cursor"
  steps:
    - name: "Create the rule file"
      text: "Save the rule below as .cursor/rules/nextjs.mdc (a .md file in that folder is ignored)."
    - name: "Scope it with globs"
      text: "Use globs for app/**/*.tsx, app/**/*.ts and proxy.ts with alwaysApply: false, so it loads only for Next.js files."
    - name: "Replace the commands"
      text: "Put your real test, lint and typecheck commands in the rule."
    - name: "Check it loads"
      text: "Open a file under app/ and ask the agent which rules are active."
faq:
  - q: "Should I still use middleware.ts in Next.js 16?"
    a: "The middleware file convention is deprecated and renamed to proxy (proxy.ts exporting a proxy function), which runs on the Node.js runtime. Next.js says to keep middleware only if you need the Edge runtime."
  - q: "Why does the agent write params.slug without await?"
    a: "Models learned the older synchronous API. In Next.js 16 synchronous access to params, searchParams, cookies(), headers() and draftMode() is removed, so state it in the rule."
  - q: "Does this work with Claude Code or Codex?"
    a: "The rule body is plain Markdown. Copy the bullet points into AGENTS.md so Codex, Claude Code (via @AGENTS.md) and Cursor share them."
---
## Copy-paste rule: `.cursor/rules/nextjs.mdc`

```markdown
---
description: Next.js 16 App Router conventions for this repo
globs: app/**/*.tsx, app/**/*.ts, proxy.ts
alwaysApply: false
---
# Next.js 16 rules

## Facts (do not contradict)
- App Router. Server Components by default; add "use client" only for state, effects or browser APIs.
- params and searchParams are Promises: `const { slug } = await props.params`.
- cookies(), headers() and draftMode() are async: `const store = await cookies()`.
- Request interception lives in proxy.ts exporting `proxy`, not middleware.ts.
- Run `npx next typegen` for PageProps / LayoutProps / RouteContext types.

## Data and mutations
- Fetch in Server Components; pass serializable props to client components.
- Mutations use Server Actions; check auth inside every action and validate input with zod.

## Done means
- `pnpm lint && pnpm typecheck && pnpm test` pass. Paste the output.
- If unsure about an API, say so and link the Next.js docs instead of guessing.
```

## Why these lines

| Line | Mistake it prevents |
|---|---|
| Async params/cookies | `params.slug` and sync `cookies()` break in Next.js 16 |
| proxy.ts | Agents keep generating `middleware.ts` from older examples |
| Auth inside actions | Server Actions are public endpoints; a page-level check is not enough |
| "Done means" | The agent claims success without running anything |

## Using Supabase too?

The free [Next.js + Supabase Cursor rules](../../kits/nextjs-supabase-cursor-rules/) add `@supabase/ssr`, `getUser()` on the server and RLS on every table. That kit was written for Next.js 15; on 16, apply the proxy.ts and async notes above. Row Level Security patterns with tests are in [Full-stack Pro](../../kits/supabase-rls-security-rules/).
