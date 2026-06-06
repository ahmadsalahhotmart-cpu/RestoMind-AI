# RestoMind AI Final Staging Approval and Investor Demo Handoff

> Classification: Internal - Controlled Demo Approved
> Status: Final staging approval after Pack 057B
> Last updated: June 2026

---

## 1. Staging URL

Staging preview:

```text
https://resto-mind-ai.vercel.app
```

This URL is approved for controlled investor and stakeholder walkthroughs only. It is not a public launch URL.

---

## 2. Demo Credentials

Use the approved hosted Supabase demo account:

```text
Email: demo@restomind.sa
Password: DemoPassword123!
```

The demo account is linked to `public.app_users.user_owner` in hosted Supabase staging.

---

## 3. Final Readiness Score

```text
9.6/10
```

Final recommendation:

```text
Approved for controlled investor/stakeholder demo.
Not approved for public launch.
```

---

## 4. Confirmed Working Routes and Interactions

### Routes

| Route | Status | Notes |
|---|---|---|
| `/login` | Pass | Login page renders and accepts hosted demo credentials |
| `/app/dashboard` | Pass | Dashboard renders after login |
| `/app/orders` | Pass | Orders workspace renders |
| `/app/orders/order_1001` | Pass | Order detail renders as order `#1001` |
| `/app/kds` | Pass | Kitchen display workspace renders |
| `/app/menu` | Pass | Menu workspace renders |
| `/app/smart-order-desk` | Pass | Smart Order Desk renders |
| `/app/finance` | Pass | Finance workspace renders |
| `/app/ai` | Pass | AI workspace renders |

### Auth and Session

| Check | Status |
|---|---|
| Logged-out protected route redirect | Pass |
| Login with `demo@restomind.sa` | Pass |
| Topbar displays session email | Pass |
| Logout | Pass |
| Protected route redirect after logout | Pass |

### Interactions

| Interaction | Status |
|---|---|
| Desktop sidebar navigation | Pass |
| Mobile navigation basics | Pass |
| Global search opens and navigates | Pass |
| Smart Order Desk add-to-cart | Pass |
| Smart Order Desk place-order demo toast | Pass |
| KDS action toasts | Pass |
| AI approve/dismiss action toasts | Pass |

### Runtime and Network QA

| Check | Status |
|---|---|
| Browser console errors | None detected |
| `500` network errors | None detected |
| `401` network errors | None detected |
| `403` network errors | None detected |

---

## 5. Investor Demo Script

1. Open `https://resto-mind-ai.vercel.app/login`.
2. Sign in with the approved demo credentials.
3. Start at `/app/dashboard`.
4. Show KPI cards, revenue overview, branch performance, and AI daily brief.
5. Open `/app/orders`.
6. Demonstrate order filtering, status tabs, branch filtering, and the orders table.
7. Open `/app/orders/order_1001`.
8. Show customer details, branch details, payment summary, items, and order timeline.
9. Open `/app/kds`.
10. Show kitchen station columns and click an action to demonstrate toast feedback.
11. Open `/app/menu`.
12. Show product catalog, filters, availability, and product presentation.
13. Open `/app/smart-order-desk`.
14. Add items to cart, select an order mode, and place a demo order to show confirmation feedback.
15. Open `/app/finance`.
16. Show revenue, cashflow, invoices, and finance overview.
17. Open `/app/ai`.
18. Show AI daily brief, insights, risk status, approve/dismiss actions, and feedback toasts.
19. Demonstrate global search navigation.
20. Logout and show protected app routes redirect back to login.

---

## 6. Demo Caveats

The staging preview is designed for a guided demo. The following items are demo-mode only:

| Area | Demo-mode behavior |
|---|---|
| Smart Order Desk submission | Shows confirmation feedback; does not create a hosted Supabase order |
| KDS actions | Shows action feedback; does not mutate kitchen/order state |
| AI approve/dismiss actions | Shows action feedback; does not persist AI workflow state |
| Some secondary buttons | Intentionally simulated for presentation |
| Data loading | Current pages still use server-side service-role reads |

Use clear demo framing and avoid presenting simulated interactions as production write workflows.

---

## 7. Security Status

| Security area | Status |
|---|---|
| App login | Enabled and verified |
| Hosted Supabase Auth | Enabled and verified |
| Demo user link | `demo@restomind.sa` linked to `public.app_users.user_owner` |
| RLS Phase 1 | Enabled and verified on core SaaS tables |
| Anonymous REST access | Returns zero rows for Phase 1 tables |
| Authenticated demo REST access | Returns expected Phase 1 rows |
| Service-role key exposure | `SUPABASE_SERVICE_ROLE_KEY` remains server-side only |
| Service-role page reads | Still used server-side for current page data loading |
| Public launch status | Not approved |

RLS Phase 1 tables:

```text
tenants
restaurants
branches
app_users
roles
user_roles
permissions
```

Important security note:

```text
The staging app is protected by application login and validated RLS Phase 1, but current app pages still rely on server-side service-role reads. This is acceptable for controlled staging only and must be addressed before public production release.
```

---

## 8. Not Production-Ready Items

The following work remains required before any public launch:

| Area | Required work |
|---|---|
| RLS Phase 2 | Expand policies beyond Phase 1 core tables |
| Data loaders | Convert current service-role page reads to user-scoped anon/RLS reads |
| Write-back workflows | Implement real writes for Smart Order Desk, KDS, AI actions, and related workflows |
| Realtime operations | Add realtime or polling for KDS/orders where needed |
| Production hardening | Monitoring, logging, rate limits, error reporting, and operational controls |
| Role and permission QA | Broaden QA across non-owner roles |
| Public launch controls | Final security review, production env review, and launch checklist |

---

## 9. Recommended Demo Framing

Recommended framing:

```text
RestoMind AI is a protected staging preview demonstrating the end-to-end operating experience for restaurant teams: dashboard, orders, kitchen display, menu, finance, smart ordering, and AI workflow support.
```

Recommended clarification:

```text
This is a controlled demo environment. Core Auth and Phase 1 RLS are active, while write-back workflows, realtime operations, and production hardening are scheduled for the next technical phase.
```

Avoid claiming:

```text
Production-ready
Live customer data
Realtime operational system
Fully automated AI decisioning
Public launch ready
```

---

## 10. Next Roadmap Packs

Recommended next technical packs:

| Pack | Focus | Priority |
|---|---|---|
| RLS Phase 2 Planning | Expand RLS coverage beyond core SaaS tables | High |
| Data Loader Conversion | Move page reads from service-role to user-scoped RLS reads | High |
| Write-back Workflows | Implement real mutations for orders, KDS, and AI actions | High |
| Realtime KDS/Orders | Add realtime or polling for operational freshness | Medium |
| Production Hardening | Monitoring, logging, rate limits, launch controls | High |
| Role/Permission QA | Validate scoped access for non-owner roles | Medium |

---

## 11. Final Recommendation

```text
Approved for controlled investor/stakeholder demo.
Not approved for public launch.
```

RestoMind AI staging is ready for guided investor and stakeholder walkthroughs with demo framing. The current preview reliably demonstrates the product experience, hosted Auth, staged Supabase connectivity, core RLS controls, protected routes, and key demo interactions.

Public production release should wait until RLS Phase 2, data loader conversion, write-back workflows, realtime operational flows, and production hardening are complete.
