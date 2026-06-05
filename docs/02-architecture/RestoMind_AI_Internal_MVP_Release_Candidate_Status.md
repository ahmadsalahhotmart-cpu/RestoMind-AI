# RestoMind AI — Internal MVP Release Candidate Status

> **Classification:** Internal MVP Release Candidate
> **Not for public launch, investor demo, or external distribution.**
> **Status as of:** June 2026 (Post Pack 025 QA Pass)

---

## 1. Overview

This document records the current state of the RestoMind AI internal MVP after all packs through Pack 025 (QA Pass). The application has been verified as stable for internal development demo and manual testing purposes.

The MVP connects a Next.js 16 frontend to a Supabase local development stack using server-side data loaders. All pages are dynamically server-rendered with data retrieved from Supabase tables. Some dashboard sections remain mock-backed pending future seeding work.

---

## 2. Manual QA Status

All 9 core routes were tested manually via curl and browser verification.

| Route | QA Result | HTTP Code | Notes |
|---|---|---|---|
| `/app/dashboard` | ✅ PASS | 200 | KPI grid, branch performance, recent orders real; priority alerts, sales chart, AI brief are mock |
| `/app/orders` | ✅ PASS | 200 | Orders and branches from Supabase; all filters functional |
| `/app/orders/order_1001` | ✅ PASS | 200 | Order details with items, customer, branch panels |
| `/app/orders/invalid-id` | ✅ PASS | 404 | Correct Next.js notFound() behavior |
| `/app/smart-order-desk` | ✅ PASS | 200 | Categories, products, and cart all functional |
| `/app/kds` | ✅ PASS | 200 | Branch selector, station columns, order counts |
| `/app/menu` | ✅ PASS | 200 | Products table with search, category, availability filters |
| `/app/finance` | ✅ PASS | 200 | KPI cards, invoices, transactions all render |
| `/app/ai` | ✅ PASS | 200 | AI daily brief with insights list and risk alerts |

**No critical bugs found. No console errors detected during QA.**

---

## 3. Supabase-Backed Pages

The following pages read from live Supabase tables:

| Page | Getter | Source Tables |
|---|---|---|
| Dashboard (partial) | `getDashboardData` | `dashboard_summary_view`, `branch_performance_view`, `recent_orders_view` |
| Orders List | `getOrdersData` | `orders`, `branches` |
| Order Details | `getOrderDetailsData` | `orders` (with joins to `customers`, `branches`, `order_items`, `order_item_modifiers`) |
| Smart Order Desk | `getSmartOrderDeskData` → `getMenuProductsData` | `menu_categories`, `menu_products` |
| KDS | `getKdsData` | `kds_order_views`, `kitchen_stations` |
| Menu Products | `getMenuProductsData` | `menu_categories`, `menu_products` |
| Finance | `getFinanceOverviewData` | `finance_summary_view`, `finance_transactions_list_view`, `finance_invoices_list_view` |
| AI Daily Brief | `getAiDailyBriefData` | `ai_daily_briefs`, `ai_insights` |

All pages use the Supabase service-role client (`supabaseServer`) via server-side async data loaders. Data is passed to client components through `initialData` props. No service-role key has leaked into any client component.

---

## 4. Remaining Mock-Backed Sections

The following sections are still served from static mock data files, not Supabase:

| Section | Location | Source |
|---|---|---|
| `priorityAlerts` | Dashboard | `data/mock/dashboard.ts` → `mockPriorityAlerts` |
| `salesChart` | Dashboard | `data/mock/dashboard.ts` → `mockSalesChart` |
| `aiBrief` (dashboard card) | Dashboard | `data/mock/ai.ts` → `mockAiDailyBrief` |

These sections are clearly marked with comments in `lib/data/dashboard.ts`:
```ts
// Fallback: mock-backed (not yet seeded from Supabase)
priorityAlerts: mockPriorityAlerts,
```

The dashboard AI brief card is separate from the dedicated `/app/ai` page, which IS fully Supabase-backed.

---

## 5. Known Limitations

### Data & Backend
- **No authentication** — any visitor can access all pages and data
- **No Row Level Security (RLS)** — all tables are accessible with the service-role key
- **No user/tenant isolation** — all data is visible to the service-role client
- **Dashboard sales chart, priority alerts, and AI brief are mock-backed** — not seeded from Supabase yet
- **Possible minor count discrepancies** — some aggregate views may show small differences vs expected seed counts; to be reviewed in a future pass

### Realtime & Polling
- **No realtime updates** — KDS and Orders pages render once on load and do not auto-refresh
- **No polling** — no automatic data refresh mechanism exists
- **Stale data risk** — KDS board will not update until the user hard-refreshes the page

### Data Integrity
- **Legacy ID mapping** — several tables use a `legacy_id` column as the primary external ID. Some lookups (like order details) use `eq("legacy_id", orderId)` which depends on the URL containing the correct legacy ID value
- **No data validation on writes** — the MVP is read-only from the UI perspective; write operations are not implemented

### UI & UX
- **Not production-quality design** — current UI is functional MVP-level, not premium
- **No loading skeletons** — pages render with empty space while data loads server-side
- **No error boundary** — a failed Supabase query will crash the page with a 500, not show a graceful error state
- **RTL layout** — works for Arabic text but has not been deeply tested across all pages

---

## 6. What Is Safe for Internal Demo / Testing

The following are considered safe for internal use, manual testing, and development demo:

- All 8 application pages load without crashes
- Supabase data is correctly mapped to UI types
- Filters and search work on Orders, Menu, and Finance pages
- KDS branch selector and station columns render correctly
- Smart Order Desk category filter and cart work end-to-end
- AI Daily Brief page renders with real data
- Order details page shows correct data for valid order IDs
- Invalid order IDs correctly show a 404 page
- Dashboard shows KPI grid, branch performance cards, and recent orders from Supabase

---

## 7. What Is NOT Safe for Investor or Public Launch

The following must be addressed before any investor demo or public-facing deployment:

1. **Authentication** — there is no login, no user sessions, no role-based access
2. **Authorization / RLS** — all data is accessible to anyone with the service-role key; no tenant isolation
3. **UI design** — the current interface is MVP-functional, not investor-demo ready; a dedicated redesign pass is required
4. **Error states** — no graceful error UI for failed Supabase queries; pages crash with 500s
5. **Loading states** — no skeleton loaders or loading indicators for async data
6. **Realtime data** — KDS board requires manual refresh; no live updates
7. **Dashboard AI section** — still reads from mock data, not Supabase, making the dashboard AI card non-representative of a real AI pipeline
8. **Data completeness** — only a subset of tables are seeded; many views and relationships may not reflect a complete production dataset

---

## 8. Security Status

| Concern | Status |
|---|---|
| Authentication | ❌ None — no auth implemented |
| Row Level Security | ❌ Not enabled — all tables accessible |
| Service-role key exposure | ✅ Protected — `server-only` guard on `lib/supabase/service-role.ts`, never imported in client components |
| Client-side key exposure | ⚠️ Anon key is in `.env.local` with `NEXT_PUBLIC_` prefix — standard for Supabase client usage |
| Environment | ⚠️ Running on local Supabase stack (`127.0.0.1:54321`) — not accessible externally |
| Deployment | ❌ Not deployed — local development only at this stage |

**Summary:** This MVP is a fully open internal application. It is not suitable for any environment where data access must be restricted.

---

## 9. UI Status

- **Functional:** All pages render and are interactable
- **Not premium:** No dedicated design system pass has been done; components use basic Tailwind styling
- **Redesign required:** A full UI/UX redesign pass (including dark mode polish, RTL consistency, loading states, premium component styling) is required before an investor demo or public launch
- **Dashboard specifically** needs a premium redesign: the current dashboard shows a mixed state (real KPIs alongside mock chart/alerts/AI) which would be confusing in a demo setting

---

## 10. Data Status

| Check | Status |
|---|---|
| Supabase local connected | ✅ Connected at `http://127.0.0.1:54321` |
| Seed data validated | ✅ Orders, branches, menu products, AI briefs all accessible via API |
| Seed count | ⚠️ 2 orders, 2 branches, multiple menu products, 1 AI brief — sufficient for MVP testing |
| Mock data | ✅ Present for fallback sections, clearly marked in code |
| Data shape mismatch | ✅ Mapped via `toNumber()` and `legacy_id` resolution; no type errors in build |
| Minor count discrepancies | ⚠️ Possible — noted for future review |

---

## 11. Recommended Next Roadmap

The following items are recommended for future packs, in approximate priority order:

### High Priority (before any demo)
1. **Error and empty state polish** — wrap data loaders in try/catch; add graceful error UI and empty state fallbacks on all pages
2. **Loading state implementation** — add skeleton loaders or `useLoading` indicators for async data rendering

### Medium Priority (for investor demo quality)
3. **UI/UX redesign strategy** — define design system, component library, and premium token set; engage a designer or use an established component library (e.g., shadcn/ui, Tailwind UI)
4. **Dashboard premium redesign** — address mixed mock/real state; make AI section live from Supabase; implement proper chart component (not hardcoded bar divs)
5. **Auth and RLS planning** — design authentication flow (Supabase Auth), define RLS policies per table, establish tenant/user isolation model

### Lower Priority (production readiness)
6. **KDS/Orders realtime or polling** — implement Supabase realtime subscriptions or React Query polling for live kitchen updates
7. **Staging/deployment prep** — configure Supabase production project, set up CI/CD, configure environment variables for deployed host
8. **Playwright test suite** — install `@playwright/test`, write regression tests for all core routes to prevent future regressions

---

## 12. Pack History

| Pack | Description | Status |
|---|---|---|
| Pack 020 | Initial AI page conversion | ✅ Complete |
| Pack 021 | Further AI/data layer work | ✅ Complete |
| Pack 022 | AI daily brief Supabase conversion | ✅ Complete |
| Pack 023 | Internal Supabase QA pass | ✅ Complete |
| Pack 024 | Internal MVP cleanup pass | ✅ Complete |
| Pack 025 | Manual browser QA execution | ✅ Complete |
| **Pack 026** | **MVP Release Candidate Documentation** | **This document** |

---

*This document is to be updated whenever a significant milestone is reached (e.g., first Supabase migration, first auth implementation, first deployment). It serves as the single source of truth for the current MVP state.*