# RestoMind AI — Pre-Code Documentation Roadmap  
## الملفات المتبقية قبل الانتقال إلى توليد الأكواد

---

## 1. الهدف من هذا الملف

هذا الملف يحدد بالضبط ما الذي يجب تجهيزه قبل أن نبدأ مرحلة توليد الأكواد باستخدام:

- Claude Code
- Cursor
- Codex
- OpenCode
- أي Agent أو AI Coding Tool

الغرض هو منع التشتت، وتقليل التوكن، وجعل كل أداة ذكاء اصطناعي تفهم المشروع بسرعة من خلال ملفات مرجعية واضحة.

---

## 2. الوضع الحالي

حتى الآن لدينا ملفات قوية جدًا:

### 2.1 ملفات الشاشات

تم توثيق شاشات RestoMind AI حتى:

```text
Screen 01 → Screen 42
```

وتشمل:

- Dashboard
- Orders
- POS
- KDS
- Inventory
- CRM
- Campaigns
- Reports
- AI Daily Brief
- Public Website
- Final System Map

### 2.2 ملف الهوية البصرية

```text
RestoMind_AI_Visual_Identity_Design_Direction_COMPLETE_10_10.md
```

ويحتوي على:

- Visual identity
- UI direction
- Design tokens
- Components
- Light / Dark mode
- Motion
- AI UX
- POS / KDS / Finance patterns
- Claude Design prompts

### 2.3 ملف Skills

```text
RestoMind_AI_Agent_Skills_Installation_Guide.md
```

ويحتوي على:

- 50 Agent Skills
- طريقة تثبيتها
- سكريبت لإنشائها
- طريقة استخدامها مع Claude / Codex / Cursor / OpenCode

---

# 3. السؤال المهم: هل نبدأ كود الآن؟

الإجابة: **ليس بعد بشكل كامل.**

نحن قريبون جدًا، لكن قبل الكود نحتاج مجموعة ملفات تأسيسية حتى لا يبدأ الـ AI بقرارات عشوائية في:

- هيكل المشروع
- قاعدة البيانات
- API
- الصلاحيات
- الموديولات
- مسارات التطبيق
- المكونات
- حالة البيانات
- الأولويات
- طريقة التنفيذ

---

# 4. الملفات المتبقية قبل توليد الأكواد

سأقسمها إلى 5 مستويات:

```text
A. ملفات أساسية إلزامية قبل أي كود
B. ملفات مهمة جدًا قبل بناء الباك اند
C. ملفات مهمة جدًا قبل بناء الفرونت
D. ملفات تساعد على تنظيم التنفيذ مع AI
E. ملفات لاحقة يمكن تأجيلها
```

---

# A) ملفات أساسية إلزامية قبل أي كود

هذه الملفات لازم تتعمل قبل ما نطلب من أي موديل يبدأ بناء المشروع.

---

## File 01 — Master Project Build Brief

### اسم الملف

```text
01_RestoMind_AI_Master_Project_Build_Brief.md
```

### الهدف

هذا هو الملف الذي نرسله لأي أداة كود قبل البدء.

يشرح:

- ما هو RestoMind AI
- ماذا نبني الآن
- ما هو الـ MVP
- ما هو خارج النطاق
- ما هي التقنيات
- ما هي القواعد
- ما هي الملفات المرجعية التي يجب استخدامها
- كيف يتعامل الـ AI مع المشروع

### لماذا مهم؟

لأن أي Agent بدون هذا الملف سيبدأ يسأل أو يقرر بنفسه.

### يجب أن يحتوي على

```text
1. Product definition
2. MVP scope
3. Tech stack
4. User roles
5. Core modules
6. Design system reference
7. Skills reference
8. Coding rules
9. Arabic RTL requirements
10. Light/Dark mode requirements
11. Database strategy
12. API strategy
13. Development phases
14. What NOT to build now
15. How AI tools should work
```

### الأولوية

```text
Critical
```

---

## File 02 — MVP Scope & Build Phases

### اسم الملف

```text
02_RestoMind_AI_MVP_Scope_and_Build_Phases.md
```

### الهدف

تحديد ما الذي سنبنيه في النسخة الأولى بالضبط.

### لماذا مهم؟

لأن RestoMind AI ضخم جدًا.  
بدون هذا الملف، سنقع في Scope Creep.

### يجب أن يحتوي على

```text
Phase 0 — Project foundation
Phase 1 — SaaS foundation
Phase 2 — Restaurant setup
Phase 3 — Menu + branches + users
Phase 4 — Orders + smart order desk
Phase 5 — Dashboard + reports basic
Phase 6 — AI Daily Brief basic
Phase 7 — KDS / kitchen basic
Phase 8 — Finance basic
Phase 9 — Campaign basic
Phase 10 — Polish + QA
```

### يجب تحديد

```text
MVP
Post-MVP
Premium
Later
Not now
```

### الأولوية

```text
Critical
```

---

## File 03 — Project Folder Structure

### اسم الملف

```text
03_RestoMind_AI_Project_Folder_Structure.md
```

### الهدف

تحديد هيكل ملفات المشروع قبل أن يبدأ AI في توليد الكود.

### لماذا مهم؟

لأن Claude / Cursor / Codex لو بدأ بدون هيكل، سيصنع ملفات عشوائية.

### يجب أن يحتوي على

```text
/app
/components
/components/ui
/components/layout
/components/dashboard
/components/orders
/components/kds
/components/menu
/components/finance
/components/ai
/components/forms
/components/tables
/lib
/lib/api
/lib/auth
/lib/db
/lib/utils
/lib/permissions
/lib/validations
/hooks
/types
/constants
/styles
/data/mock
/server
/prisma أو supabase
.agents/skills
/docs
```

### يجب أيضًا توضيح

```text
ما وظيفة كل فولدر
ما الذي يمنع وضعه فيه
كيف نسمي الملفات
كيف نقسم components
```

### الأولوية

```text
Critical
```

---

## File 04 — Tech Stack Decision

### اسم الملف

```text
04_RestoMind_AI_Tech_Stack_Decision.md
```

### الهدف

حسم التقنيات قبل الكود.

### يجب أن يحدد

```text
Frontend:
Next.js / React / TypeScript

Styling:
Tailwind CSS

Components:
shadcn/ui أو custom components

Database:
Supabase Postgres أو PostgreSQL + Prisma

Auth:
Supabase Auth أو NextAuth

State:
React Query + Zustand حسب الحاجة

Forms:
React Hook Form + Zod

Charts:
Recharts أو ECharts

Tables:
TanStack Table

Icons:
Lucide / Phosphor

Deployment:
Vercel

Realtime:
Supabase Realtime / WebSocket / SSE

File storage:
Supabase Storage أو S3

AI:
OpenAI / Claude / custom AI gateway لاحقًا
```

### الأولوية

```text
Critical
```

---

## File 05 — Coding Rules & AI Agent Instructions

### اسم الملف

```text
05_RestoMind_AI_Coding_Rules_and_AI_Agent_Instructions.md
```

### الهدف

تحديد قوانين صارمة لأي أداة ذكاء اصطناعي تكتب الكود.

### يجب أن يحتوي على

```text
1. Do not create duplicate components
2. Always use TypeScript
3. Always use design tokens
4. Do not hardcode colors
5. Do not ignore RTL
6. Do not build backend logic in UI files
7. Do not create massive files
8. Do not skip loading/error/empty states
9. Do not ignore permissions
10. Always ask before changing architecture
11. Always summarize files changed
12. Always write reusable components
13. Always keep MVP scope
```

### الأولوية

```text
Critical
```

---

# B) ملفات مهمة جدًا قبل بناء الباك اند

---

## File 06 — Database Schema Blueprint

### اسم الملف

```text
06_RestoMind_AI_Database_Schema_Blueprint.md
```

### الهدف

تحديد قاعدة البيانات قبل أي API.

### يجب أن يحتوي على الجداول الأساسية

```text
tenants
restaurants
branches
users
roles
permissions
staff_profiles
customers
customer_segments
categories
products
product_variants
modifiers
modifier_groups
orders
order_items
payments
refunds
tables
kitchen_stations
inventory_items
ingredients
recipes
suppliers
purchase_orders
campaigns
coupons
notifications
tasks
ai_recommendations
ai_decision_logs
invoices
subscriptions
audit_logs
integrations
files
settings
```

### يجب أن يوضح

```text
relations
indexes
tenant_id
branch_id
created_by
status enums
soft delete
audit fields
```

### الأولوية

```text
Critical قبل الباك اند
```

---

## File 07 — Entity Relationship Map

### اسم الملف

```text
07_RestoMind_AI_Entity_Relationship_Map.md
```

### الهدف

شرح العلاقة بين الكيانات بشكل مفهوم.

### مثال

```text
Tenant has many Restaurants
Restaurant has many Branches
Branch has many Orders
Order has many OrderItems
Order belongs to Customer
Product belongs to Category
Product may affect Inventory through Recipes
Campaign targets CustomerSegments
AIRecommendation may create Task or Campaign
```

### الأولوية

```text
High
```

---

## File 08 — API Routes Specification

### اسم الملف

```text
08_RestoMind_AI_API_Routes_Specification.md
```

### الهدف

تحديد API قبل التنفيذ.

### يجب أن يحتوي على

```text
Auth APIs
Restaurant APIs
Branch APIs
User/Role APIs
Menu/Product APIs
Order APIs
KDS APIs
Customer APIs
Campaign APIs
Inventory APIs
Finance APIs
Report APIs
AI APIs
Notification APIs
Task APIs
Integration APIs
```

### لكل API

```text
endpoint
method
request body
response
permissions
validation
errors
pagination/filtering
```

### الأولوية

```text
Critical قبل الباك اند
```

---

## File 09 — Auth, Roles & Permissions Matrix

### اسم الملف

```text
09_RestoMind_AI_Auth_Roles_Permissions_Matrix.md
```

### الهدف

تحديد من يرى ماذا ومن يستطيع فعل ماذا.

### الأدوار

```text
Owner
Admin
Branch Manager
Cashier
Kitchen Staff
Driver
Marketing Manager
Accountant
Inventory Manager
Support
Super Admin
```

### يجب أن يحتوي على

```text
screens access
actions access
data scope
branch scope
finance visibility
AI action permissions
export permissions
delete permissions
approval permissions
```

### الأولوية

```text
Critical
```

---

## File 10 — Multi-Tenant SaaS Rules

### اسم الملف

```text
10_RestoMind_AI_Multi_Tenant_SaaS_Rules.md
```

### الهدف

منع اختلاط بيانات العملاء.

### يجب أن يحتوي على

```text
tenant isolation
restaurant isolation
branch-level access
super admin access
subscription plan limits
feature flags
usage limits
AI usage tracking
data export rules
```

### الأولوية

```text
Critical
```

---

## File 11 — Backend Module Architecture

### اسم الملف

```text
11_RestoMind_AI_Backend_Module_Architecture.md
```

### الهدف

تقسيم الباك اند إلى Modules واضحة.

### Modules

```text
auth
tenants
restaurants
branches
users
roles
menus
orders
kds
inventory
customers
campaigns
finance
reports
ai
notifications
tasks
integrations
billing
audit
```

### الأولوية

```text
High
```

---

## File 12 — Data Seed & Mock Data Plan

### اسم الملف

```text
12_RestoMind_AI_Data_Seed_and_Mock_Data_Plan.md
```

### الهدف

تجهيز بيانات تجريبية واقعية.

### يجب أن يحتوي على

```text
Demo restaurant
Branches
Users
Products
Categories
Orders
Customers
Campaigns
Inventory
Finance
KDS
Reports
AI recommendations
```

### لماذا مهم؟

حتى تظهر الواجهات قوية أثناء التطوير.

### الأولوية

```text
High
```

---

# C) ملفات مهمة جدًا قبل بناء الفرونت

---

## File 13 — Frontend Architecture Blueprint

### اسم الملف

```text
13_RestoMind_AI_Frontend_Architecture_Blueprint.md
```

### الهدف

تحديد طريقة بناء الفرونت.

### يجب أن يحتوي على

```text
App layout
Route groups
Dashboard shell
Public website shell
Auth shell
Restaurant app shell
Super admin shell
Component layers
State management
Data fetching
Error boundaries
Loading patterns
RTL handling
Theme provider
```

### الأولوية

```text
Critical قبل الفرونت
```

---

## File 14 — Routes & Navigation Map

### اسم الملف

```text
14_RestoMind_AI_Routes_and_Navigation_Map.md
```

### الهدف

تحديد جميع روابط التطبيق.

### أمثلة

```text
/
 /login
 /register
 /onboarding
 /app
 /app/dashboard
 /app/orders
 /app/orders/[id]
 /app/smart-order-desk
 /app/kds
 /app/menu
 /app/menu/products/[id]
 /app/inventory
 /app/customers
 /app/campaigns
 /app/reports
 /app/finance
 /app/staff
 /app/ai
 /app/settings
 /admin
 /admin/tenants
 /admin/billing
 /store/[restaurantSlug]
```

### الأولوية

```text
Critical
```

---

## File 15 — Component Inventory

### اسم الملف

```text
15_RestoMind_AI_Component_Inventory.md
```

### الهدف

تحديد كل components قبل بنائها.

### يجب أن يحتوي على

```text
AppShell
Sidebar
Topbar
Button
Input
Select
Tabs
Badge
Card
KpiCard
DataTable
FilterBar
Modal
Drawer
Dropdown
CommandPalette
AICommandBar
AIResponseCard
ChartCard
GaugeCard
Calendar
KanbanBoard
OrderQueueCard
ProductMenuCard
CartPanel
KDSOrderCard
FinanceCard
StaffScheduleCard
NotificationCard
EmptyState
LoadingSkeleton
```

### لكل component

```text
props
variants
states
responsive behavior
dark mode
RTL notes
```

### الأولوية

```text
Critical
```

---

## File 16 — Design Tokens Implementation Guide

### اسم الملف

```text
16_RestoMind_AI_Design_Tokens_Implementation_Guide.md
```

### الهدف

تحويل الهوية إلى كود.

### يجب أن يحتوي على

```text
colors
typography
spacing
radius
shadows
z-index
breakpoints
motion durations
state colors
chart colors
dark mode tokens
```

### الأولوية

```text
Critical
```

---

## File 17 — Screen-to-Component Mapping

### اسم الملف

```text
17_RestoMind_AI_Screen_to_Component_Mapping.md
```

### الهدف

ربط كل شاشة بالمكونات المطلوبة.

### مثال

```text
Dashboard screen:
- AppShell
- Sidebar
- Topbar
- KpiCard
- ChartCard
- AIInsightCard
- DataTable
- AlertCard
```

### لماذا مهم؟

يجعل البناء أسرع ويمنع تكرار components.

### الأولوية

```text
High
```

---

## File 18 — Frontend State Management Plan

### اسم الملف

```text
18_RestoMind_AI_Frontend_State_Management_Plan.md
```

### الهدف

تحديد أين نستخدم state.

### يجب أن يوضح

```text
server state
client UI state
form state
cart/order state
filter state
theme state
auth state
AI prompt state
dashboard widget state
```

### الأولوية

```text
High
```

---

## File 19 — UI States Guide

### اسم الملف

```text
19_RestoMind_AI_UI_States_Guide.md
```

### الهدف

تحديد كل حالات الواجهة.

### يجب أن يحتوي على

```text
loading
skeleton
empty
error
success
disabled
locked
permission denied
integration missing
no data
offline
syncing
saving
saved
AI generating
AI failed
order delayed
payment failed
```

### الأولوية

```text
High
```

---

# D) ملفات تساعد على التنفيذ مع AI

---

## File 20 — AI Coding Workflow Playbook

### اسم الملف

```text
20_RestoMind_AI_AI_Coding_Workflow_Playbook.md
```

### الهدف

طريقة استخدام Claude/Cursor/Codex/OpenCode يوميًا.

### يجب أن يحتوي على

```text
How to start a task
How to attach context
Which files to attach
Which skills to call
How to review output
How to prevent hallucination
How to ask for diffs
How to run tests
How to commit changes
```

### الأولوية

```text
High
```

---

## File 21 — Prompt Library for Code Generation

### اسم الملف

```text
21_RestoMind_AI_Prompt_Library_for_Code_Generation.md
```

### الهدف

مكتبة برومبتات جاهزة.

### يجب أن يحتوي على prompts لـ

```text
create component
create screen
create API route
create database schema
review code
refactor component
fix bug
add dark mode
add RTL
add loading states
add tests
```

### الأولوية

```text
High
```

---

## File 22 — Code Review Checklist

### اسم الملف

```text
22_RestoMind_AI_Code_Review_Checklist.md
```

### الهدف

مراجعة كل كود قبل اعتماده.

### يجب أن يحتوي على

```text
TypeScript
component reuse
design system compliance
RTL
dark mode
accessibility
performance
security
permissions
error handling
empty states
tests
API validation
database safety
```

### الأولوية

```text
High
```

---

## File 23 — QA & Testing Plan

### اسم الملف

```text
23_RestoMind_AI_QA_and_Testing_Plan.md
```

### الهدف

اختبار المنتج.

### يجب أن يحتوي على

```text
unit tests
component tests
integration tests
E2E tests
visual tests
accessibility tests
performance tests
security checks
manual QA checklist
critical flows
```

### الأولوية

```text
Medium to High
```

---

## File 24 — Git Workflow & Branching Strategy

### اسم الملف

```text
24_RestoMind_AI_Git_Workflow_and_Branching_Strategy.md
```

### الهدف

تنظيم العمل بالكود.

### يجب أن يحتوي على

```text
main
develop
feature branches
commit style
PR checklist
versioning
release notes
rollback rules
```

### الأولوية

```text
Medium
```

---

## File 25 — Environment Variables & Config Guide

### اسم الملف

```text
25_RestoMind_AI_Environment_Variables_and_Config_Guide.md
```

### الهدف

تحديد ملفات البيئة.

### يجب أن يحتوي على

```text
.env.example
NEXT_PUBLIC_APP_URL
DATABASE_URL
SUPABASE_URL
SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
OPENAI_API_KEY
ANTHROPIC_API_KEY
STRIPE_SECRET_KEY
WHATSAPP_API_TOKEN
STORAGE_BUCKET
```

### الأولوية

```text
High قبل التشغيل
```

---

# E) ملفات يمكن تأجيلها قليلًا

---

## File 26 — Public Website SEO & Copy Guide

### اسم الملف

```text
26_RestoMind_AI_Public_Website_SEO_Copy_Guide.md
```

### الهدف

تحسين الموقع الخارجي.

### الأولوية

```text
Later unless starting public website now
```

---

## File 27 — Pricing & Billing Rules

### اسم الملف

```text
27_RestoMind_AI_Pricing_and_Billing_Rules.md
```

### الهدف

تحديد الباقات والحدود.

### الأولوية

```text
Later / قبل billing
```

---

## File 28 — Integration Strategy

### اسم الملف

```text
28_RestoMind_AI_Integration_Strategy.md
```

### الهدف

خطة ربط:

```text
WhatsApp
Payment gateways
Delivery apps
POS
Meta Ads
Google Ads
Accounting
```

### الأولوية

```text
Later unless integration starts now
```

---

## File 29 — Security & Compliance Plan

### اسم الملف

```text
29_RestoMind_AI_Security_and_Compliance_Plan.md
```

### الهدف

الأمان والخصوصية.

### الأولوية

```text
High قبل production
```

---

## File 30 — Deployment & DevOps Guide

### اسم الملف

```text
30_RestoMind_AI_Deployment_and_DevOps_Guide.md
```

### الهدف

النشر على Vercel / Supabase / production.

### الأولوية

```text
Before deployment
```

---

# 5. أقل مجموعة ملفات نحتاجها قبل بدء الكود

لو نريد نبدأ بسرعة لكن بشكل منظم، نحتاج أولًا هذه الـ 10 ملفات فقط:

```text
01_Master_Project_Build_Brief
02_MVP_Scope_and_Build_Phases
03_Project_Folder_Structure
04_Tech_Stack_Decision
05_Coding_Rules_and_AI_Agent_Instructions
06_Database_Schema_Blueprint
09_Auth_Roles_Permissions_Matrix
13_Frontend_Architecture_Blueprint
14_Routes_and_Navigation_Map
15_Component_Inventory
```

هذه هي **Minimum Pre-Code Pack**.

---

# 6. الترتيب المقترح للعمل

## Step 1 — تجهيز ملفات القرار الأساسية

```text
01 Master Project Build Brief
02 MVP Scope
03 Folder Structure
04 Tech Stack
05 Coding Rules
```

## Step 2 — تجهيز الباك اند

```text
06 Database Schema
07 Entity Relationship
08 API Routes
09 Permissions Matrix
10 Multi-Tenant Rules
11 Backend Architecture
```

## Step 3 — تجهيز الفرونت

```text
13 Frontend Architecture
14 Routes Map
15 Component Inventory
16 Design Tokens Implementation
17 Screen-to-Component Mapping
18 State Management
19 UI States Guide
```

## Step 4 — تجهيز AI Workflow

```text
20 AI Coding Workflow
21 Prompt Library
22 Code Review Checklist
23 QA Plan
```

## Step 5 — التنفيذ

```text
Initialize project
Install dependencies
Setup design tokens
Build base layout
Build auth
Build database
Build first MVP screens
```

---

# 7. أفضل قرار عملي الآن

قبل توليد الأكواد، نعمل ملفين كبار بدل 30 ملف منفصل في البداية:

## ملف 1 — Pre-Code Master Pack

يجمع الملفات من 01 إلى 05:

```text
RestoMind_AI_Pre_Code_Master_Pack.md
```

## ملف 2 — Technical Architecture Pack

يجمع الملفات من 06 إلى 19:

```text
RestoMind_AI_Technical_Architecture_Pack.md
```

وبعدها نعمل ملف ثالث:

```text
RestoMind_AI_AI_Coding_Workflow_Pack.md
```

هذا سيكون أسهل في الاستخدام مع أدوات الذكاء الاصطناعي.

---

# 8. التوصية النهائية

لا نبدأ الكود قبل تجهيز هذه الملفات الثلاثة:

```text
1. RestoMind_AI_Pre_Code_Master_Pack.md
2. RestoMind_AI_Technical_Architecture_Pack.md
3. RestoMind_AI_AI_Coding_Workflow_Pack.md
```

وبداخلها نضع كل التفاصيل المطلوبة.

بعدها نبدأ الكود بهذا الترتيب:

```text
1. Project initialization
2. Design tokens
3. Base components
4. App shell
5. Auth
6. Database schema
7. Seed data
8. Dashboard MVP
9. Orders MVP
10. Menu MVP
```

---

# 9. الخلاصة التنفيذية

المتبقي قبل الكود ليس تصميمات جديدة فقط، بل **ملفات قرار وتنفيذ**.

لدينا الآن:

```text
Screens
Visual Identity
Skills
```

المتبقي:

```text
Build Brief
MVP Scope
Folder Structure
Tech Stack
Coding Rules
Database Schema
Permissions
Frontend Architecture
Routes
Component Inventory
AI Workflow
```

بعد هذه الحزمة، نكون جاهزين ندخل مرحلة الكود بثقة عالية جدًا.
