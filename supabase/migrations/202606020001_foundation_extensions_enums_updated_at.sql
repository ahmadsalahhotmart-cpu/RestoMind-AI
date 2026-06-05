-- Migration Pack 001: Foundation
-- Scope: pgcrypto extension, approved enum types, and updated_at trigger helper.

create extension if not exists pgcrypto with schema extensions;

do $$
begin
  create type public.tenant_status as enum ('active', 'trial', 'inactive', 'suspended', 'cancelled');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.restaurant_status as enum ('active', 'inactive', 'suspended');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.branch_status as enum ('active', 'inactive', 'maintenance');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.user_status as enum ('active', 'invited', 'inactive', 'suspended');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.role_scope as enum ('tenant', 'restaurant', 'branch');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.order_source as enum ('smart_order_desk', 'whatsapp', 'direct_ordering', 'delivery_apps', 'dine_in', 'phone');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.order_mode as enum ('dine_in', 'takeaway', 'delivery');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.order_status as enum ('new', 'accepted', 'preparing', 'ready', 'served', 'delivered', 'cancelled', 'refunded', 'delayed');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.payment_status as enum ('paid', 'pending', 'failed', 'refunded', 'partially_refunded');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.fulfillment_status as enum ('new', 'in_kitchen', 'preparing', 'ready', 'completed');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.kds_item_status as enum ('new', 'preparing', 'ready', 'delayed', 'cancelled');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.kds_priority as enum ('low', 'normal', 'high');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.product_stock_status as enum ('in_stock', 'low_stock', 'out_of_stock');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.inventory_status as enum ('healthy', 'low_stock', 'out_of_stock', 'overstock', 'expiring_soon');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.transaction_type as enum ('income', 'expense');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.transaction_source as enum ('direct_ordering', 'supplier', 'ads', 'delivery_apps');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.transaction_status as enum ('pending', 'completed', 'failed');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.invoice_status as enum ('due_soon', 'overdue', 'paid', 'pending');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.invoice_type as enum ('supplier', 'customer');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.ai_insight_type as enum ('operations', 'growth', 'inventory');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.ai_priority as enum ('low', 'medium', 'high');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.ai_action_type as enum ('create_task', 'create_campaign', 'create_purchase_task');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.task_status as enum ('open', 'in_progress', 'completed', 'cancelled');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.notification_status as enum ('read', 'unread');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.priority_level as enum ('low', 'medium', 'high', 'urgent', 'critical');
exception
  when duplicate_object then null;
end $$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
