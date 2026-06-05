-- Migration Pack 052: RLS Phase 1 Core SaaS Tables
-- Scope: SELECT-only RLS policies for core SaaS/auth tables.
-- No write policies. No FORCE ROW LEVEL SECURITY. No operational tables.

-- ============================================================
-- ENABLE RLS
-- ============================================================

alter table public.tenants enable row level security;
alter table public.restaurants enable row level security;
alter table public.branches enable row level security;
alter table public.app_users enable row level security;
alter table public.roles enable row level security;
alter table public.user_roles enable row level security;
alter table public.permissions enable row level security;

-- ============================================================
-- CLEAN RE-RUN SAFETY
-- ============================================================

drop policy if exists "authenticated_users_can_read_own_tenants"
on public.tenants;

drop policy if exists "authenticated_users_can_read_tenant_restaurants"
on public.restaurants;

drop policy if exists "authenticated_users_can_read_tenant_branches"
on public.branches;

drop policy if exists "authenticated_users_can_read_visible_app_users"
on public.app_users;

drop policy if exists "authenticated_users_can_read_tenant_roles"
on public.roles;

drop policy if exists "authenticated_users_can_read_visible_user_roles"
on public.user_roles;

drop policy if exists "authenticated_users_can_read_permissions"
on public.permissions;

-- ============================================================
-- SELECT POLICIES
-- ============================================================

create policy "authenticated_users_can_read_own_tenants"
on public.tenants
for select
to authenticated
using (
  id in (select public.current_user_tenant_ids())
  and deleted_at is null
);

create policy "authenticated_users_can_read_tenant_restaurants"
on public.restaurants
for select
to authenticated
using (
  tenant_id in (select public.current_user_tenant_ids())
  and deleted_at is null
);

create policy "authenticated_users_can_read_tenant_branches"
on public.branches
for select
to authenticated
using (
  tenant_id in (select public.current_user_tenant_ids())
  and deleted_at is null
);

create policy "authenticated_users_can_read_visible_app_users"
on public.app_users
for select
to authenticated
using (
  deleted_at is null
  and (
    id = public.current_app_user_id()
    or (
      tenant_id in (select public.current_user_tenant_ids())
      and public.has_permission('users.read')
    )
  )
);

create policy "authenticated_users_can_read_tenant_roles"
on public.roles
for select
to authenticated
using (
  tenant_id is null
  or tenant_id in (select public.current_user_tenant_ids())
);

create policy "authenticated_users_can_read_visible_user_roles"
on public.user_roles
for select
to authenticated
using (
  user_id = public.current_app_user_id()
  or (
    tenant_id in (select public.current_user_tenant_ids())
    and public.has_permission('users.read')
  )
);

create policy "authenticated_users_can_read_permissions"
on public.permissions
for select
to authenticated
using (true);
