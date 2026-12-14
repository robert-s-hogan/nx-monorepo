-- shopping-list: lock the tables to read-only for the public key.
-- The browser reads `items` and `stores` (and gets Realtime updates) with
-- the anon key, which ships in the page's JavaScript. All writes go through
-- the login-gated /api/items/* routes, which use the service-role key, and
-- that key bypasses row-level security. Until this ran, RLS was off on
-- both tables, so anyone with the anon key could insert, update or delete
-- rows directly.
-- Applied to the shopping-list Supabase project on 2026-12-14. Run it once
-- in that project's SQL editor (not the shared auth project). Keep "Allow
-- new users to sign up" off in that project too, or anyone could become
-- `authenticated` there.

begin;

-- With RLS on, nothing is allowed unless a policy allows it.
alter table public.items  enable row level security;
alter table public.stores enable row level security;

-- Public reads only. The page and its Realtime subscription need these.
create policy "Public read" on public.items  for select to anon, authenticated using (true);
create policy "Public read" on public.stores for select to anon, authenticated using (true);

-- Defense in depth: remove write privileges from the public roles, so
-- writes stay blocked even if a broader policy is added later.
revoke insert, update, delete, truncate on public.items, public.stores from anon, authenticated;

commit;
