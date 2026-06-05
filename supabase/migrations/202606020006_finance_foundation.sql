-- Migration Pack 006: Finance Foundation
-- Scope: suppliers, invoices, finance transactions, indexes, and updated_at triggers.

create table if not exists public.suppliers (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text not null,
  name_ar text,
  contact_name text,
  phone text,
  email text,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.invoices (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete set null,
  supplier_id uuid references public.suppliers(id) on delete set null,
  customer_id uuid references public.customers(id) on delete set null,
  order_id uuid references public.orders(id) on delete set null,
  type public.invoice_type not null,
  invoice_number text not null,
  supplier_name_snapshot text,
  supplier_name_ar_snapshot text,
  customer_name_snapshot text,
  status public.invoice_status not null default 'pending',
  subtotal numeric(12,2) not null default 0,
  tax_total numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  currency text not null default 'SAR',
  issued_at date not null,
  due_date date,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (tenant_id, invoice_number)
);

create table if not exists public.finance_transactions (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete set null,
  order_id uuid references public.orders(id) on delete set null,
  payment_id uuid references public.payments(id) on delete set null,
  invoice_id uuid references public.invoices(id) on delete set null,
  supplier_id uuid references public.suppliers(id) on delete set null,
  type public.transaction_type not null,
  source public.transaction_source not null,
  description text not null,
  description_ar text,
  amount numeric(12,2) not null default 0,
  currency text not null default 'SAR',
  status public.transaction_status not null default 'pending',
  transaction_date timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create index if not exists suppliers_tenant_id_idx on public.suppliers(tenant_id);
create index if not exists suppliers_restaurant_id_idx on public.suppliers(restaurant_id);
create index if not exists suppliers_phone_idx on public.suppliers(phone);

create index if not exists invoices_tenant_id_idx on public.invoices(tenant_id);
create index if not exists invoices_restaurant_id_idx on public.invoices(restaurant_id);
create index if not exists invoices_branch_id_idx on public.invoices(branch_id);
create index if not exists invoices_supplier_id_idx on public.invoices(supplier_id);
create index if not exists invoices_customer_id_idx on public.invoices(customer_id);
create index if not exists invoices_order_id_idx on public.invoices(order_id);
create index if not exists invoices_status_idx on public.invoices(status);
create index if not exists invoices_due_date_idx on public.invoices(due_date);

create index if not exists finance_transactions_tenant_id_idx on public.finance_transactions(tenant_id);
create index if not exists finance_transactions_restaurant_id_idx on public.finance_transactions(restaurant_id);
create index if not exists finance_transactions_branch_id_idx on public.finance_transactions(branch_id);
create index if not exists finance_transactions_order_id_idx on public.finance_transactions(order_id);
create index if not exists finance_transactions_payment_id_idx on public.finance_transactions(payment_id);
create index if not exists finance_transactions_invoice_id_idx on public.finance_transactions(invoice_id);
create index if not exists finance_transactions_supplier_id_idx on public.finance_transactions(supplier_id);
create index if not exists finance_transactions_type_idx on public.finance_transactions(type);
create index if not exists finance_transactions_source_idx on public.finance_transactions(source);
create index if not exists finance_transactions_status_idx on public.finance_transactions(status);
create index if not exists finance_transactions_date_idx on public.finance_transactions(transaction_date desc);

drop trigger if exists set_suppliers_updated_at on public.suppliers;
create trigger set_suppliers_updated_at
before update on public.suppliers
for each row execute function public.set_updated_at();

drop trigger if exists set_invoices_updated_at on public.invoices;
create trigger set_invoices_updated_at
before update on public.invoices
for each row execute function public.set_updated_at();

drop trigger if exists set_finance_transactions_updated_at on public.finance_transactions;
create trigger set_finance_transactions_updated_at
before update on public.finance_transactions
for each row execute function public.set_updated_at();
