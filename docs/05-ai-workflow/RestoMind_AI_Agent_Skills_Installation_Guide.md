# RestoMind AI — Agent Skills Installation & Setup Guide

> هدف الملف: تجهيز Skill Stack كامل لمشروع **RestoMind AI** بحيث تقدر ترسله لأي أداة ذكاء اصطناعي مثل **OpenCode / Claude Code / Codex / Cursor** وتطلب منها تثبيت وتجهيز كل الـ Skills مرة واحدة أو على مراحل.

---

## 0) الفكرة ببساطة

الـ Skills هي ملفات تعليمات منظمة داخل مجلدات، غالبًا بالشكل التالي:

```txt
skill-name/
  SKILL.md
  references/
  scripts/
  assets/
```

الفائدة الأساسية:

```txt
بدل ما تشرح مشروع RestoMind AI كل مرة في البرومبت،
تخلي كل جزء من المعرفة محفوظ في Skill مستقل،
والأداة تستدعي الـ Skill المناسب عند الحاجة.
```

---

## 1) أين نضع الـ Skills داخل المشروع؟

أفضل مكان داخل مشروع RestoMind AI:

```txt
.agents/
  skills/
    restomind-product-vision/
      SKILL.md
    restomind-design-system/
      SKILL.md
    restaurant-domain-expert/
      SKILL.md
```

هذا المسار مناسب كـ **repo-local skills** بحيث تكون الـ Skills مرتبطة بالمشروع نفسه وتنتقل معه على GitHub.

---

## 2) الأدوات المستهدفة

هذا الملف مصمم ليعمل مع:

```txt
Claude Code
OpenCode
Codex
Cursor
Windsurf
GitHub Copilot Agent
وأي Agent يدعم SKILL.md أو Agent Skills
```

---

## 3) طريقة التثبيت العامة

يوجد طريقتان:

### الطريقة A — تثبيت Skills جاهزة من skills.sh / GitHub

مثال عام:

```bash
npx skills add owner/repo -g
```

أو تثبيت Skill محدد من Repo:

```bash
npx skills add owner/repo -s skill-name -g
```

أو تثبيت لأداة معينة:

```bash
npx skills add owner/repo -s skill-name -a cursor -g
```

> مهم: أوامر Skills الجاهزة قد تختلف حسب صفحة كل Skill داخل skills.sh. دائمًا الأفضل فتح صفحة الـ Skill ونسخ أمر التثبيت الرسمي.

---

### الطريقة B — إنشاء Custom Skills محلية داخل المشروع

هذه هي الأهم لمشروع RestoMind AI.

سننشئ ملفات Skills خاصة بنا داخل:

```txt
.agents/skills/
```

وبعدها أي Agent يقرأ المشروع يقدر يستخدمها.

---

# 4) Public Skills المقترحة من skills.sh / GitHub

هذه Skills جاهزة أو محتملة مفيدة.  
لو كانت متاحة في skills.sh، استخدم أمر التثبيت الرسمي من صفحة كل واحدة.

## 4.1 Skills جاهزة مقترحة

```bash
# Frontend / UI
npx skills add anthropics/skills/frontend-design -g
npx skills add vercel-labs/agent-skills/vercel-react-best-practices -g
npx skills add vercel-labs/agent-skills/web-design-guidelines -g

# Database / Backend
npx skills add supabase/agent-skills/supabase-postgres-best-practices -g

# Architecture / Code Review
npx skills add mattpocock/skills/improve-codebase-architecture -g

# Motion / Video
npx skills add remotion-dev/skills/remotion-best-practices -g

# Skill Creator
npx skills add anthropics/skills/skill-creator -g
```

## 4.2 أمر بديل إذا ظهر أن الـ Repo يحتوي Skills متعددة

```bash
npx skills add owner/repo --all -g
```

مثال عام:

```bash
npx skills add SZoloth/skills --all -g
```

## 4.3 تثبيت لأداة محددة

```bash
npx skills add owner/repo -s skill-name -a claude -g
npx skills add owner/repo -s skill-name -a cursor -g
npx skills add owner/repo -s skill-name -a codex -g
npx skills add owner/repo -s skill-name -a opencode -g
```

---

# 5) أمر واحد للذكاء الاصطناعي لتثبيت كل شيء

انسخ النص التالي لأي أداة ذكاء اصطناعي تعمل داخل التيرمنال:

```txt
You are working inside the RestoMind AI project repo.

Your task:
1. Inspect the repo structure.
2. Create a local skills directory at .agents/skills.
3. Create all custom RestoMind AI skills listed in this guide.
4. Each skill must include a valid SKILL.md file with frontmatter:
   - name
   - description
5. If npx is available, try to install the public skills listed below using npx skills add.
6. If any public skill install fails, do not stop. Log the failure and continue creating local skills.
7. Do not modify product code except creating .agents/skills and optional SKILLS_INSTALL_LOG.md.
8. After finishing, create .agents/skills/README.md listing all installed/created skills and when to use each one.

Public skills to try:
- anthropics/skills/frontend-design
- vercel-labs/agent-skills/vercel-react-best-practices
- vercel-labs/agent-skills/web-design-guidelines
- supabase/agent-skills/supabase-postgres-best-practices
- mattpocock/skills/improve-codebase-architecture
- remotion-dev/skills/remotion-best-practices
- anthropics/skills/skill-creator

Then create the 50 local RestoMind AI skills from this guide.
```

---

# 6) سكريبت Bash لإنشاء 50 Skills محلية مرة واحدة

> استخدم هذا السكريبت داخل جذر المشروع.  
> سيقوم بإنشاء `.agents/skills` و50 مجلد Skill مع `SKILL.md` لكل واحد.

```bash
mkdir -p .agents/skills

create_skill () {
  NAME="$1"
  DESC="$2"
  BODY="$3"

  DIR=".agents/skills/$NAME"
  mkdir -p "$DIR/references" "$DIR/scripts" "$DIR/assets"

  cat > "$DIR/SKILL.md" <<EOF
---
name: $NAME
description: $DESC
---

# $NAME

$BODY

## When to use this skill

Use this skill whenever the task relates to its domain inside RestoMind AI.

## Always do

- Preserve the RestoMind AI product vision.
- Respect the master design system.
- Keep Arabic RTL and English LTR in mind.
- Keep light and dark mode readiness.
- Prefer practical, production-ready output.
- Keep the result modular, reusable, and maintainable.

## Avoid

- Generic SaaS assumptions that ignore restaurant operations.
- Overcomplicating MVP features.
- Hardcoding UI that should be a reusable component.
- Ignoring accessibility, responsive behavior, or real operational speed.

EOF
}

create_skill "restomind-product-vision" "Use for any product, scope, planning, screen, architecture, or review task in RestoMind AI." "RestoMind AI is a premium AI-powered restaurant operating ecosystem connecting executive intelligence, operational management, smart ordering, KDS/kitchen execution, prep planning, inventory readiness, finance, invoices, staff scheduling, campaign growth, and customer ordering experiences."

create_skill "restaurant-domain-expert" "Use when designing or coding any restaurant-specific feature or workflow." "Covers restaurant operations: dine-in, takeaway, delivery, tables, POS-like workflows, KDS, kitchen queues, menu items, modifiers, stock, prep, suppliers, offers, delivery apps, customer reactivation, and direct ordering."

create_skill "saas-mvp-scope-controller" "Use before adding or expanding features to control MVP scope." "Classify features into MVP, Phase 2, Premium, or Later. Prevent scope creep and recommend the smallest strong version first."

create_skill "feature-prioritization" "Use to rank tasks, modules, and features by impact, effort, risk, and dependency." "Produce practical prioritization using Impact/Effort/Risk/Dependency and recommend execution order."

create_skill "investor-grade-product-thinking" "Use when improving product value, demo quality, or investor-facing clarity." "Make outputs feel fundable, commercially sharp, operationally valuable, and clearly differentiated."

create_skill "restomind-design-system" "Use before designing or implementing any UI for RestoMind AI." "Apply the RestoMind AI visual identity: premium calm SaaS, deep teal/emerald core, warm neutrals, context accents, soft cards, strong hierarchy, RTL/LTR, light/dark, desktop/tablet/mobile modes, and motion rules."

create_skill "premium-saas-ui" "Use for premium SaaS interface decisions and UI quality review." "Ensure spacing, hierarchy, cards, shadows, typography, states, and polish feel premium and not generic or cheap."

create_skill "dashboard-ui-patterns" "Use for dashboards, KPI pages, executive summaries, widgets, and analytics screens." "Covers KPI cards, charts, insight cards, filters, date ranges, widget grids, tables, export, and progressive reveal."

create_skill "data-table-design" "Use for advanced tables, operational lists, dense rows, and management screens." "Covers filters, search, pagination, bulk actions, row actions, status badges, tags, source icons, and responsive table behavior."

create_skill "component-library-builder" "Use when creating reusable UI components." "Build components as reusable, typed, composable pieces with variants, states, accessibility, and design tokens."

create_skill "responsive-ui-rules" "Use when adapting screens across desktop, tablet, and mobile." "Desktop is for deep control, tablet for POS/KDS/cashier workflows, mobile for monitoring, alerts, and quick approvals."

create_skill "rtl-arabic-ui" "Use for Arabic RTL screens, bilingual UI, Arabic copy, and RTL implementation." "Ensure correct RTL layout, Arabic typography, number handling, spacing, icon direction, form alignment, and microcopy."

create_skill "dark-mode-design" "Use when creating or reviewing dark mode screens." "Dark mode is especially important for KDS, finance, invoices, executive command views, and high-focus dashboards."

create_skill "accessibility-checker" "Use to review contrast, keyboard navigation, focus states, ARIA, and inclusive UI." "Ensure WCAG-friendly contrast, accessible forms, keyboard paths, visible focus, semantic structure, and readable states."

create_skill "motion-interaction-system" "Use when designing animation, transitions, loading, and microinteractions." "Motion must be calm, subtle, fast, and useful: clarify state changes, guide user attention, and avoid decorative distraction."

create_skill "nextjs-app-router-best-practices" "Use for Next.js App Router architecture and implementation." "Covers route groups, layouts, server/client components, metadata, loading/error states, data fetching, and clean file structure."

create_skill "react-component-architecture" "Use when building React features and screens." "Prefer composition, typed props, clear state boundaries, extracted components, controlled components, and testable UI pieces."

create_skill "tailwind-design-tokens" "Use to implement the design system in Tailwind." "Convert colors, spacing, radius, shadows, typography, and states into Tailwind tokens and reusable class patterns."

create_skill "shadcn-customization" "Use when building or customizing shadcn/ui components." "Adapt shadcn components to RestoMind AI tokens, states, dark mode, RTL, and premium SaaS quality."

create_skill "frontend-state-management" "Use when planning client state for filters, carts, orders, dashboards, and UI state." "Choose simple local state first, then Zustand/React Query when needed. Keep server state, UI state, and form state separate."

create_skill "forms-validation" "Use for forms, wizards, validation, and input UX." "Use React Hook Form + Zod style patterns, clear validation messages, Arabic/English support, and stepper flow validation."

create_skill "charts-data-visualization" "Use for charts, gauges, heatmaps, and analytics visualizations." "Use clear chart hierarchy, helpful tooltips, correct visualization types, and no misleading data representation."

create_skill "frontend-performance" "Use to optimize frontend performance." "Covers lazy loading, code splitting, memoization, virtualization, image optimization, bundle control, and responsive performance."

create_skill "frontend-error-handling" "Use for UI error states and client resilience." "Covers error boundaries, retry states, toast messages, offline handling, empty states, and integration failure states."

create_skill "ui-testing" "Use for frontend testing strategy." "Covers component tests, interaction tests, visual regression, accessibility tests, and critical user flows."

create_skill "backend-architecture" "Use for backend module, service, and API architecture." "Keep boundaries clear: orders, menus, inventory, finance, users, branches, integrations, reports, AI. Use modular services and predictable API contracts."

create_skill "database-schema-design" "Use before creating or changing database schema." "Design multi-tenant schemas for restaurants, branches, users, roles, menus, products, modifiers, orders, payments, inventory, campaigns, finance, and audit logs."

create_skill "supabase-postgres-best-practices" "Use when implementing Supabase/Postgres." "Covers RLS, policies, indexes, migrations, functions, realtime, storage, auth, and tenant isolation."

create_skill "prisma-schema-review" "Use when reviewing Prisma schemas and migrations." "Check relations, enums, indexes, constraints, naming, migrations, and seed data."

create_skill "api-design-rest" "Use when designing REST API endpoints." "Covers resource naming, pagination, filtering, sorting, validation, status codes, errors, idempotency, and versioning."

create_skill "realtime-architecture" "Use for KDS, order queues, live dashboards, and realtime status." "Plan WebSocket/SSE/Supabase Realtime patterns for order state changes, kitchen updates, alerts, and dashboard refresh."

create_skill "auth-rbac-permissions" "Use for authentication, roles, permissions, and access control." "Roles: owner, admin, branch manager, cashier, kitchen, marketer, accountant, staff, super admin. Enforce tenant and branch boundaries."

create_skill "multi-tenant-saas" "Use for tenant isolation and SaaS account structure." "Every core data record should be scoped by restaurant/account and often branch. Avoid data leakage and design for plans, subscriptions, and permissions."

create_skill "audit-logs-events" "Use for event tracking and audit history." "Track important changes: order status, payment, refund, menu availability, inventory adjustments, integration changes, role changes, and AI actions."

create_skill "backend-testing" "Use for backend test coverage." "Covers unit tests, API integration tests, database fixtures, seed data, permissions tests, and critical workflow tests."

create_skill "orders-domain" "Use for order lifecycle, statuses, and operational order logic." "Covers new, accepted, preparing, ready, served, delivered, cancelled, refunded, delayed, failed, and source-specific order states."

create_skill "smart-order-desk" "Use for POS-inspired ordering and order entry screens." "Covers product grid, category filters, cart/order detail panel, dine-in/takeaway/delivery, modifiers, voucher, customer/table controls, and send-to-kitchen."

create_skill "kds-kitchen-system" "Use for kitchen display, order queues, stations, and prep execution." "Covers recent orders, cooking status, ready/delayed orders, station columns, timers, item counts, table/mode chips, and urgent states."

create_skill "menu-inventory-domain" "Use for menu, products, stock, modifiers, and availability." "Covers categories, items, variants, modifiers, stock dependencies, channel visibility, low stock, unavailable items, and cost/margin."

create_skill "prep-planning" "Use for kitchen prep, ingredient planning, and procurement." "Connect expected demand, ingredient requirements, prep tasks, shopping lists, suppliers, and AI demand forecasting."

create_skill "finance-cashflow" "Use for finance, cashflow, expenses, payouts, and restaurant profitability." "Covers revenue, expenses, budgets, settlements, supplier payments, ad spend, delivery app fees, refunds, and transactions."

create_skill "campaign-growth" "Use for marketing campaigns, offers, upsells, and growth workflows." "Covers campaign goals, channels, audiences, ROAS, profit ROAS, product promotions, customer reactivation, and direct ordering growth."

create_skill "customer-ordering-storefront" "Use for customer-facing ordering pages and direct ordering flows." "Covers hero offers, categories, menu cards, cart, checkout, mobile ordering, promos, upsells, and conversion-focused storefront design."

create_skill "staff-scheduling" "Use for staff operations, shifts, attendance, payroll estimates, and roles." "Covers employee list, shift calendar, documents, vacations, sickness, branch assignments, performance stats, and time states."

create_skill "reports-insights" "Use for reports, dashboards, exports, and AI insights." "Covers executive summaries, insight-first reports, performance breakdowns, forecast, risk, opportunity, export, and action recommendations."

create_skill "ai-command-bar" "Use for universal AI assistant, prompt input, and AI navigation." "Covers AI prompt bar, attachments, context selector, model selector, loading states, response cards, and insight-to-action workflows."

create_skill "ai-daily-brief" "Use for daily AI summaries and operational briefings." "Summarize sales, orders, kitchen speed, stock risks, campaign performance, finance warnings, and suggested actions."

create_skill "ai-insight-to-action" "Use when turning analysis into tasks, campaigns, alerts, or operational actions." "Every AI insight should suggest a practical next step: create task, launch campaign, update menu, alert branch, or prepare stock."

create_skill "ai-prompt-engineering-for-product" "Use when writing prompts for Claude/Cursor/Codex to generate screens, code, or documents." "Create concise, context-rich prompts that include role, goal, constraints, design system, output format, and quality checklist."

create_skill "ai-output-quality-review" "Use to review AI-generated code, screens, docs, and architecture." "Check alignment with product vision, design system, code quality, UX, accessibility, data model, security, and MVP scope."

cat > .agents/skills/README.md <<'EOF'
# RestoMind AI Local Skills

This folder contains 50 local Agent Skills for the RestoMind AI project.

Use these skills with Claude Code, OpenCode, Codex, Cursor, or any agent that supports SKILL.md-based skills.

Core recommended starting skills:
1. restomind-product-vision
2. restomind-design-system
3. restaurant-domain-expert
4. nextjs-app-router-best-practices
5. react-component-architecture
6. tailwind-design-tokens
7. rtl-arabic-ui
8. dashboard-ui-patterns
9. data-table-design
10. smart-order-desk
11. kds-kitchen-system
12. backend-architecture
13. database-schema-design
14. auth-rbac-permissions
15. ai-command-bar
EOF

echo "✅ Created 50 RestoMind AI local skills in .agents/skills"
```

---

# 7) سكريبت اختياري لتثبيت Public Skills

> هذا السكريبت يحاول تثبيت Skills جاهزة. لو فشل أي أمر، سيكمل بدون إيقاف.

```bash
cat > install_public_skills.sh <<'EOF'
#!/usr/bin/env bash
set +e

echo "Installing public skills if available..."

npx skills add anthropics/skills/frontend-design -g
npx skills add vercel-labs/agent-skills/vercel-react-best-practices -g
npx skills add vercel-labs/agent-skills/web-design-guidelines -g
npx skills add supabase/agent-skills/supabase-postgres-best-practices -g
npx skills add mattpocock/skills/improve-codebase-architecture -g
npx skills add remotion-dev/skills/remotion-best-practices -g
npx skills add anthropics/skills/skill-creator -g

echo "Done. Review any failed installs above and copy official install commands from skills.sh if needed."
EOF

chmod +x install_public_skills.sh
./install_public_skills.sh
```

---

# 8) أهم 15 Skill تبدأ بهم لو لا تريد الـ 50 الآن

لو تحب تبدأ بحزمة صغيرة:

```txt
1. restomind-product-vision
2. restomind-design-system
3. restaurant-domain-expert
4. nextjs-app-router-best-practices
5. react-component-architecture
6. tailwind-design-tokens
7. rtl-arabic-ui
8. dashboard-ui-patterns
9. data-table-design
10. smart-order-desk
11. kds-kitchen-system
12. backend-architecture
13. database-schema-design
14. auth-rbac-permissions
15. ai-command-bar
```

---

# 9) طريقة استخدام الـ Skills داخل أي Prompt

بعد تثبيت/إنشاء الـ Skills، استخدم هذا في كل مهمة:

```txt
Use the relevant local RestoMind AI skills before answering or coding.
Start by identifying which skills apply.
Then implement the task according to those skills.
```

مثال:

```txt
Use these skills:
- restomind-product-vision
- restomind-design-system
- rtl-arabic-ui
- dashboard-ui-patterns
- frontend-screen-builder

Now build the Branch Dashboard screen according to the design system.
```

---

# 10) Prompt جاهز لإرساله إلى Claude / Cursor / Codex / OpenCode

```txt
You are inside the RestoMind AI repository.

I have attached a file called:
RestoMind_AI_Agent_Skills_Installation_Guide.md

Your task:
1. Read the guide.
2. Create .agents/skills.
3. Generate all 50 local skills exactly as described.
4. Try installing the public skills if npx skills is available.
5. If public installation fails, continue and write failures to SKILLS_INSTALL_LOG.md.
6. Create .agents/skills/README.md with a short summary of all skills.
7. Do not change app code.
8. After finishing, tell me:
   - how many local skills were created
   - which public skills installed successfully
   - which failed
   - how to use the skills in future prompts
```

---

# 11) Prompt جاهز لتحديث Skills لاحقًا من ملف الهوية

بعد ما يكون عندك ملف الهوية:

```txt
Read the attached RestoMind AI design direction file.
Update the following skills with accurate project-specific details:
- restomind-product-vision
- restomind-design-system
- premium-saas-ui
- motion-interaction-system
- smart-order-desk
- kds-kitchen-system
- finance-cashflow
- rtl-arabic-ui

Do not overwrite the whole skill unless needed.
Append useful reference notes into each SKILL.md.
```

---

# 12) Checklist بعد التثبيت

تأكد أن هذه الملفات موجودة:

```txt
.agents/skills/restomind-product-vision/SKILL.md
.agents/skills/restomind-design-system/SKILL.md
.agents/skills/restaurant-domain-expert/SKILL.md
.agents/skills/smart-order-desk/SKILL.md
.agents/skills/kds-kitchen-system/SKILL.md
.agents/skills/finance-cashflow/SKILL.md
.agents/skills/ai-command-bar/SKILL.md
.agents/skills/README.md
```

واختبرها بهذا Prompt:

```txt
List the available local RestoMind AI skills.
Then use restomind-product-vision and restomind-design-system to propose the correct structure for the Executive Dashboard.
```

---

# 13) ملاحظة مهمة

لا تعتمد على الـ Public Skills وحدها.

الأهم في مشروع RestoMind AI هو الـ Custom Skills الخاصة بنا لأنها تحمل:

```txt
هوية المنتج
قواعد التصميم
منطق المطاعم
RTL
POS
KDS
Finance
AI workflows
```

الـ Public Skills ممتازة كإضافة، لكن الـ Custom Skills هي التي ستجعل النتائج ثابتة ومخصصة للمشروع.

---

# 14) الخلاصة التنفيذية

نفذ بالترتيب:

```txt
1. أرسل هذا الملف للأداة.
2. اطلب منها إنشاء .agents/skills.
3. اطلب منها تشغيل سكريبت إنشاء الـ 50 Skills.
4. بعد ذلك ارفع ملف الهوية COMPLETE 10/10 داخل references الخاصة بـ restomind-design-system.
5. استخدم skills في كل مهمة تطوير قادمة.
```

أفضل تركيب سريع:

```txt
Public Skills for general engineering quality
+
Local RestoMind Skills for product-specific intelligence
=
أعلى جودة + أقل توكن + ثبات في كل الشاشات والكود
```
