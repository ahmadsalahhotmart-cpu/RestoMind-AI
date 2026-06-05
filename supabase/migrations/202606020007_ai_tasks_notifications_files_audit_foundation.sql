-- Migration Pack 007: AI, Tasks, Notifications, Files & Audit Foundation
-- Scope: ai_daily_briefs, tasks, ai_insights, notifications, files, audit_logs, indexes, and updated_at triggers.

create table if not exists public.ai_daily_briefs (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete set null,
  brief_date date not null,
  title text not null,
  title_ar text,
  summary text not null,
  summary_ar text,
  confidence numeric(4,3),
  model_name text,
  source_context jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.tasks (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid references public.restaurants(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete cascade,
  title text not null,
  title_ar text,
  description text,
  description_ar text,
  status public.task_status not null default 'open',
  priority public.priority_level not null default 'medium',
  source text,
  source_id text,
  assigned_to_user_id uuid references public.app_users(id) on delete set null,
  created_by_user_id uuid references public.app_users(id) on delete set null,
  due_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ai_insights (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete set null,
  ai_daily_brief_id uuid references public.ai_daily_briefs(id) on delete cascade,
  type public.ai_insight_type not null,
  priority public.ai_priority not null default 'medium',
  title text not null,
  title_ar text,
  description text,
  description_ar text,
  suggested_action text,
  suggested_action_ar text,
  action_type public.ai_action_type not null,
  estimated_impact text,
  status text not null default 'new',
  related_order_id uuid references public.orders(id) on delete set null,
  related_product_id uuid references public.menu_products(id) on delete set null,
  created_task_id uuid references public.tasks(id) on delete set null,
  approved_by_user_id uuid references public.app_users(id) on delete set null,
  dismissed_by_user_id uuid references public.app_users(id) on delete set null,
  approved_at timestamptz,
  dismissed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid references public.restaurants(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete cascade,
  user_id uuid references public.app_users(id) on delete cascade,
  type text not null,
  title text not null,
  title_ar text,
  message text,
  message_ar text,
  priority public.priority_level not null default 'medium',
  status public.notification_status not null default 'unread',
  action_url text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.files (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid references public.restaurants(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete cascade,
  uploaded_by_user_id uuid references public.app_users(id) on delete set null,
  name text not null,
  bucket text,
  path text,
  url text,
  mime_type text,
  size_bytes bigint,
  entity_type text,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default extensions.gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete cascade,
  user_id uuid references public.app_users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  old_values jsonb,
  new_values jsonb,
  ip_address text,
  user_agent text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists ai_daily_briefs_tenant_id_idx on public.ai_daily_briefs(tenant_id);
create index if not exists ai_daily_briefs_restaurant_id_idx on public.ai_daily_briefs(restaurant_id);
create index if not exists ai_daily_briefs_branch_id_idx on public.ai_daily_briefs(branch_id);
create index if not exists ai_daily_briefs_date_idx on public.ai_daily_briefs(brief_date);

create index if not exists tasks_tenant_id_idx on public.tasks(tenant_id);
create index if not exists tasks_restaurant_id_idx on public.tasks(restaurant_id);
create index if not exists tasks_branch_id_idx on public.tasks(branch_id);
create index if not exists tasks_status_idx on public.tasks(status);
create index if not exists tasks_priority_idx on public.tasks(priority);
create index if not exists tasks_assigned_to_user_id_idx on public.tasks(assigned_to_user_id);
create index if not exists tasks_due_at_idx on public.tasks(due_at);

create index if not exists ai_insights_tenant_id_idx on public.ai_insights(tenant_id);
create index if not exists ai_insights_restaurant_id_idx on public.ai_insights(restaurant_id);
create index if not exists ai_insights_branch_id_idx on public.ai_insights(branch_id);
create index if not exists ai_insights_brief_id_idx on public.ai_insights(ai_daily_brief_id);
create index if not exists ai_insights_type_idx on public.ai_insights(type);
create index if not exists ai_insights_priority_idx on public.ai_insights(priority);
create index if not exists ai_insights_status_idx on public.ai_insights(status);

create index if not exists notifications_tenant_id_idx on public.notifications(tenant_id);
create index if not exists notifications_restaurant_id_idx on public.notifications(restaurant_id);
create index if not exists notifications_branch_id_idx on public.notifications(branch_id);
create index if not exists notifications_user_id_idx on public.notifications(user_id);
create index if not exists notifications_status_idx on public.notifications(status);
create index if not exists notifications_created_at_idx on public.notifications(created_at desc);

create index if not exists files_tenant_id_idx on public.files(tenant_id);
create index if not exists files_restaurant_id_idx on public.files(restaurant_id);
create index if not exists files_branch_id_idx on public.files(branch_id);
create index if not exists files_entity_idx on public.files(entity_type, entity_id);

create index if not exists audit_logs_tenant_id_idx on public.audit_logs(tenant_id);
create index if not exists audit_logs_user_id_idx on public.audit_logs(user_id);
create index if not exists audit_logs_entity_idx on public.audit_logs(entity_type, entity_id);
create index if not exists audit_logs_created_at_idx on public.audit_logs(created_at desc);

drop trigger if exists set_ai_daily_briefs_updated_at on public.ai_daily_briefs;
create trigger set_ai_daily_briefs_updated_at
before update on public.ai_daily_briefs
for each row execute function public.set_updated_at();

drop trigger if exists set_tasks_updated_at on public.tasks;
create trigger set_tasks_updated_at
before update on public.tasks
for each row execute function public.set_updated_at();

drop trigger if exists set_ai_insights_updated_at on public.ai_insights;
create trigger set_ai_insights_updated_at
before update on public.ai_insights
for each row execute function public.set_updated_at();
