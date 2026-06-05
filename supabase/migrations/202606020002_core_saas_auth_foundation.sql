-- Migration Pack 002: Core SaaS & Auth Foundation
-- Scope: core SaaS/auth tables, indexes, updated_at triggers, and safe helper functions.

create table if not exists public.tenants (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  name text not null,
  slug text not null unique,
  status public.tenant_status not null default 'trial',
  plan_code text not null default 'starter',
  currency text not null default 'SAR',
  country text not null default 'Saudi Arabia',
  timezone text not null default 'Asia/Riyadh',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.restaurants (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  name text not null,
  name_ar text,
  slug text not null,
  description text,
  description_ar text,
  country text not null default 'Saudi Arabia',
  city text,
  currency text not null default 'SAR',
  timezone text not null default 'Asia/Riyadh',
  language text not null default 'ar',
  status public.restaurant_status not null default 'active',
  logo_url text,
  brand_color text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (tenant_id, slug)
);

create table if not exists public.branches (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text not null,
  name_ar text,
  slug text not null,
  city text,
  area text,
  address text,
  phone text,
  status public.branch_status not null default 'active',
  health_score int not null default 100,
  manager_user_id uuid,
  opening_hours jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (restaurant_id, slug)
);

create table if not exists public.app_users (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  auth_user_id uuid unique references auth.users(id) on delete set null,
  name text not null,
  name_ar text,
  email text,
  phone text,
  avatar_url text,
  status public.user_status not null default 'active',
  locale text not null default 'ar',
  theme_preference text not null default 'system',
  primary_branch_id uuid references public.branches(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (tenant_id, email)
);

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'branches_manager_user_id_fkey'
      and conrelid = 'public.branches'::regclass
  ) then
    alter table public.branches
      add constraint branches_manager_user_id_fkey
      foreign key (manager_user_id)
      references public.app_users(id)
      on delete set null;
  end if;
end $$;

create table if not exists public.roles (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid references public.tenants(id) on delete cascade,
  name text not null,
  name_ar text,
  code text not null,
  description text,
  scope public.role_scope not null,
  is_system_role boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.permissions (
  id uuid primary key default extensions.gen_random_uuid(),
  code text not null unique,
  name text not null,
  description text,
  module text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.role_permissions (
  id uuid primary key default extensions.gen_random_uuid(),
  role_id uuid not null references public.roles(id) on delete cascade,
  permission_id uuid not null references public.permissions(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (role_id, permission_id)
);

create table if not exists public.user_roles (
  id uuid primary key default extensions.gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  user_id uuid not null references public.app_users(id) on delete cascade,
  role_id uuid not null references public.roles(id) on delete cascade,
  restaurant_id uuid references public.restaurants(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete cascade,
  scope public.role_scope not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint user_roles_scope_target_check check (
    (scope = 'tenant' and restaurant_id is null and branch_id is null)
    or (scope = 'restaurant' and restaurant_id is not null and branch_id is null)
    or (scope = 'branch' and branch_id is not null)
  )
);

create index if not exists restaurants_tenant_id_idx on public.restaurants(tenant_id);

create index if not exists branches_tenant_id_idx on public.branches(tenant_id);
create index if not exists branches_restaurant_id_idx on public.branches(restaurant_id);
create index if not exists branches_manager_user_id_idx on public.branches(manager_user_id);

create index if not exists app_users_tenant_id_idx on public.app_users(tenant_id);
create index if not exists app_users_auth_user_id_idx on public.app_users(auth_user_id);
create index if not exists app_users_primary_branch_id_idx on public.app_users(primary_branch_id);
create index if not exists app_users_tenant_email_idx on public.app_users(tenant_id, email);

create index if not exists roles_tenant_id_idx on public.roles(tenant_id);
create unique index if not exists roles_system_code_unique
  on public.roles(code)
  where tenant_id is null;
create unique index if not exists roles_tenant_code_unique
  on public.roles(tenant_id, code)
  where tenant_id is not null;

create index if not exists permissions_module_idx on public.permissions(module);

create index if not exists role_permissions_role_id_idx on public.role_permissions(role_id);
create index if not exists role_permissions_permission_id_idx on public.role_permissions(permission_id);

create index if not exists user_roles_tenant_id_idx on public.user_roles(tenant_id);
create index if not exists user_roles_user_id_idx on public.user_roles(user_id);
create index if not exists user_roles_role_id_idx on public.user_roles(role_id);
create index if not exists user_roles_restaurant_id_idx on public.user_roles(restaurant_id);
create index if not exists user_roles_branch_id_idx on public.user_roles(branch_id);
create unique index if not exists user_roles_tenant_scope_unique
  on public.user_roles(tenant_id, user_id, role_id)
  where scope = 'tenant';
create unique index if not exists user_roles_restaurant_scope_unique
  on public.user_roles(tenant_id, user_id, role_id, restaurant_id)
  where scope = 'restaurant';
create unique index if not exists user_roles_branch_scope_unique
  on public.user_roles(tenant_id, user_id, role_id, branch_id)
  where scope = 'branch';

drop trigger if exists set_tenants_updated_at on public.tenants;
create trigger set_tenants_updated_at
before update on public.tenants
for each row execute function public.set_updated_at();

drop trigger if exists set_restaurants_updated_at on public.restaurants;
create trigger set_restaurants_updated_at
before update on public.restaurants
for each row execute function public.set_updated_at();

drop trigger if exists set_branches_updated_at on public.branches;
create trigger set_branches_updated_at
before update on public.branches
for each row execute function public.set_updated_at();

drop trigger if exists set_app_users_updated_at on public.app_users;
create trigger set_app_users_updated_at
before update on public.app_users
for each row execute function public.set_updated_at();

drop trigger if exists set_roles_updated_at on public.roles;
create trigger set_roles_updated_at
before update on public.roles
for each row execute function public.set_updated_at();

drop trigger if exists set_permissions_updated_at on public.permissions;
create trigger set_permissions_updated_at
before update on public.permissions
for each row execute function public.set_updated_at();

drop trigger if exists set_user_roles_updated_at on public.user_roles;
create trigger set_user_roles_updated_at
before update on public.user_roles
for each row execute function public.set_updated_at();

create or replace function public.current_app_user_id()
returns uuid
language sql
stable
security definer
set search_path = public, auth
as $$
  select au.id
  from public.app_users au
  where au.auth_user_id = auth.uid()
    and au.status = 'active'
    and au.deleted_at is null
  order by au.created_at asc
  limit 1;
$$;

create or replace function public.current_user_tenant_ids()
returns setof uuid
language sql
stable
security definer
set search_path = public, auth
as $$
  select distinct au.tenant_id
  from public.app_users au
  where au.auth_user_id = auth.uid()
    and au.status = 'active'
    and au.deleted_at is null;
$$;

create or replace function public.current_user_restaurant_ids()
returns setof uuid
language sql
stable
security definer
set search_path = public, auth
as $$
  select distinct ur.restaurant_id
  from public.user_roles ur
  join public.app_users au on au.id = ur.user_id
  where au.auth_user_id = auth.uid()
    and au.status = 'active'
    and au.deleted_at is null
    and ur.restaurant_id is not null;
$$;

create or replace function public.current_user_branch_ids()
returns setof uuid
language sql
stable
security definer
set search_path = public, auth
as $$
  select distinct branch_id
  from (
    select au.primary_branch_id as branch_id
    from public.app_users au
    where au.auth_user_id = auth.uid()
      and au.status = 'active'
      and au.deleted_at is null
      and au.primary_branch_id is not null

    union

    select ur.branch_id
    from public.user_roles ur
    join public.app_users au on au.id = ur.user_id
    where au.auth_user_id = auth.uid()
      and au.status = 'active'
      and au.deleted_at is null
      and ur.branch_id is not null
  ) scoped_branches;
$$;

create or replace function public.has_permission(permission_code text)
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1
    from public.app_users au
    join public.user_roles ur on ur.user_id = au.id
    join public.roles r on r.id = ur.role_id
    join public.role_permissions rp on rp.role_id = r.id
    join public.permissions p on p.id = rp.permission_id
    where au.auth_user_id = auth.uid()
      and au.status = 'active'
      and au.deleted_at is null
      and p.code = permission_code
  );
$$;
