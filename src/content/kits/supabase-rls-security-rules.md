---
en:
  title: "Supabase RLS & security rules (Full-stack Pro)"
  summary: "Production RLS patterns your agent applies to every migration. Part of the Full-stack Pro bundle."
  inside:
    - "Table template with RLS + indexes"
    - "Per-operation policies done right"
    - "security definer + storage hardening"
    - "Bundle: multi-tenant roles, audit logs, pgTAP tests"
es:
  title: "Reglas de RLS y seguridad para Supabase (Full-stack Pro)"
  summary: "Patrones RLS de producción que tu agente aplica en cada migración. Parte del bundle Full-stack Pro."
  inside:
    - "Plantilla de tabla con RLS + índices"
    - "Políticas por operación bien hechas"
    - "Endurecimiento de security definer + storage"
    - "Bundle: roles multi-tenant, auditoría, tests pgTAP"
tool: "Cursor"
category: "Security"
languages: ["en"]
file: "supabase-rls.mdc"
installPath: ".cursor/rules/supabase-rls.mdc"
tier: "paid"
product: "fullstack-pro-bundle"
price: 19
previewLines: 60
featured: true
added: "2026-10-30"
tested: "Policy patterns follow Supabase's RLS performance guide ((select auth.uid()), indexed policy columns)."
extras:
  tree:
    en: |
      rodrix-full-stack-pro/
      ├── README.md
      ├── LICENSE.md
      ├── AGENTS.md                      # stack, commands, definition of done, never list
      ├── CLAUDE.md                      # Claude Code entry point (imports AGENTS.md)
      ├── .cursor/rules/
      │   ├── 01-nextjs-supabase.mdc     # App Router + @supabase/ssr, getUser() on the server
      │   ├── 02-supabase-rls.mdc        # RLS rules, multi-tenant roles, definer hardening, audit, rate limit
      │   ├── 03-testing.mdc             # Vitest / Playwright / pgTAP strategy
      │   ├── 04-server-actions-security.mdc
      │   └── 05-stripe-webhooks.mdc     # signed, idempotent webhooks
      └── supabase/
          ├── migrations/0001_multitenant.sql   # orgs, members, projects, audit log, rate limiter
          └── tests/rls_multitenant.test.sql    # pgTAP: members can, outsiders cannot
    es: |
      rodrix-full-stack-pro/
      ├── README.md
      ├── LICENSE.md
      ├── AGENTS.md                      # stack, comandos, definición de terminado, lista de nunca
      ├── CLAUDE.md                      # entrada para Claude Code (importa AGENTS.md)
      ├── .cursor/rules/
      │   ├── 01-nextjs-supabase.mdc     # App Router + @supabase/ssr, getUser() en el servidor
      │   ├── 02-supabase-rls.mdc        # reglas RLS, roles multi-tenant, endurecimiento, auditoría, rate limit
      │   ├── 03-testing.mdc             # estrategia Vitest / Playwright / pgTAP
      │   ├── 04-server-actions-security.mdc
      │   └── 05-stripe-webhooks.mdc     # webhooks firmados e idempotentes
      └── supabase/
          ├── migrations/0001_multitenant.sql   # orgs, miembros, proyectos, auditoría, rate limiter
          └── tests/rls_multitenant.test.sql    # pgTAP: los miembros pueden, los externos no
  ba:
    title:
      en: "Before and after: a table with no policy vs. a table in the kit's pattern"
      es: 'Antes y después: una tabla sin política vs. una tabla con el patrón del kit'
    beforeLabel:
      en: 'Before: a table created without RLS'
      es: 'Antes: una tabla creada sin RLS'
    afterLabel:
      en: "After: the kit's pattern (excerpt of 0001_multitenant.sql and the pgTAP test)"
      es: 'Después: el patrón del kit (extracto de 0001_multitenant.sql y del test pgTAP)'
    beforeNote:
      en: 'Supabase exposes tables in the public schema through its API. Without row level security, anyone holding your anon key can read and write every row.'
      es: 'Supabase expone las tablas del esquema public mediante su API. Sin row level security, cualquiera que tenga tu anon key puede leer y escribir todas las filas.'
    afterNote:
      en: 'Every row belongs to an org, RLS is on, and access goes through a role helper. The pgTAP file checks that a member sees the project and an outsider does not. Excerpts of the real files; the migration was executed on Postgres (PGlite) with a stubbed auth schema, and the pgTAP file itself needs the Supabase CLI to run.'
      es: 'Cada fila pertenece a una organización, RLS está activo y el acceso pasa por una función de roles. El archivo pgTAP comprueba que un miembro ve el proyecto y un externo no. Extractos de los archivos reales; la migración se ejecutó en Postgres (PGlite) con un esquema auth simulado, y el propio archivo pgTAP necesita la CLI de Supabase para correr.'
    before: |
      create table public.projects (
        id uuid primary key default gen_random_uuid(),
        org_id uuid,
        title text
      );
      -- no `enable row level security`, no policies
    after: |
      create table public.projects (
        id uuid primary key default gen_random_uuid(),
        org_id uuid not null references public.orgs(id) on delete cascade,
        title text not null check (char_length(title) between 1 and 120),
        created_by uuid not null default auth.uid() references auth.users(id),
        created_at timestamptz not null default now()
      );
      create index projects_org_idx on public.projects (org_id);
      alter table public.projects enable row level security;
      create policy "projects: members read" on public.projects for select to authenticated
        using (public.has_org_role(org_id, array['owner','admin','member']));

      -- rls_multitenant.test.sql
      select is((select count(*)::int from public.projects), 0, 'B cannot read A''s projects');
      select throws_ok($$ insert into public.projects (org_id, title)
        values ('11111111-1111-1111-1111-111111111111', 'hack') $$, '42501', null, 'B cannot insert into A''s org');
keywords: ["supabase", "rls", "security", "postgres", "sql", "policies", "multi-tenant", "auth", "database", "saas"]
---
The free preview below is fully usable. The Full-stack Pro bundle adds multi-tenant organization policies, audit-log triggers, a rate-limit table, pgTAP tests for your policies and a Stripe webhook idempotency pattern.
