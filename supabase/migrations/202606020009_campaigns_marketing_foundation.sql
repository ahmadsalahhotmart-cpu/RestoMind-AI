-- Migration Pack 009: Campaigns & Marketing Foundation
-- Scope: campaign_status enum, campaigns table, indexes, and updated_at trigger.

do $$
begin
  create type public.campaign_status as enum (
    'draft',
    'scheduled',
    'active',
    'paused',
    'completed',
    'cancelled'
  );
exception
  when duplicate_object then null;
end $$;

create table if not exists public.campaigns (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text not null,
  name_ar text,
  type text not null,
  status public.campaign_status not null default 'draft',
  goal text not null,
  channel text not null,
  budget numeric(12,2) not null default 0,
  spend numeric(12,2) not null default 0,
  revenue numeric(12,2) not null default 0,
  orders int not null default 0,
  roas numeric(6,2) not null default 0,
  profit_roas numeric(6,2) not null default 0,
  start_at timestamptz not null,
  end_at timestamptz not null,
  owner_user_id uuid references public.app_users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create index if not exists campaigns_tenant_id_idx on public.campaigns(tenant_id);
create index if not exists campaigns_restaurant_id_idx on public.campaigns(restaurant_id);
create index if not exists campaigns_status_idx on public.campaigns(status);
create index if not exists campaigns_owner_user_id_idx on public.campaigns(owner_user_id);
create index if not exists campaigns_dates_idx on public.campaigns(start_at, end_at);

drop trigger if exists set_campaigns_updated_at on public.campaigns;
create trigger set_campaigns_updated_at
before update on public.campaigns
for each row execute function public.set_updated_at();
