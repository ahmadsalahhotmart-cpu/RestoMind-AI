# Screen 42 — Final System Map / Master Documentation  
## الخريطة النهائية للنظام والتوثيق الرئيسي

---

## 1. الهدف من الشاشة / الملف

هذه الشاشة هي **الملف التجميعي النهائي** لنظام RestoMind AI.

هدفها أن تجمع كل ما تم بناؤه في الشاشات السابقة داخل وثيقة واحدة واضحة يمكن استخدامها مع:

> المستثمر  
> فريق التصميم  
> فريق البرمجة  
> Claude / Cursor  
> فريق المبيعات  
> فريق التشغيل  
> فريق الدعم  
> الشركاء المحتملين  

هذه ليست شاشة داخل التطبيق فقط، بل هي:

# **Master Product Documentation & System Map**

أي خريطة المنتج النهائية التي تشرح النظام كاملًا من الأعلى إلى الأسفل.

---

## 2. لماذا هذه الشاشة مهمة؟

بعد تصميم أكثر من 40 شاشة، نحتاج وثيقة تربط كل شيء معًا.

بدون هذا الملف سيحدث التالي:

- الشاشات كثيرة لكن غير مترابطة.
- المطور لا يعرف الأولويات.
- المستثمر لا يرى الصورة الكبيرة.
- فريق التصميم قد يكرر أو ينسى موديولات.
- فريق المنتج لا يعرف الـ MVP.
- AI/Claude/Cursor يحتاج Context شامل.
- لا يوجد System Architecture واضح.

لذلك هذه الشاشة/الوثيقة تجيب على:

```text
ما هو النظام؟
ما هي الموديولات؟
من يستخدمه؟
كيف تتحرك البيانات؟
ما دور AI؟
ما أولويات البناء؟
ما الذي يدخل MVP؟
ما الذي يؤجل؟
كيف نشرح المنتج للمستثمر؟
```

---

## 3. تعريف المنتج النهائي

## Product Name

```text
RestoMind AI
```

## Product Category

```text
AI-Powered Restaurant Growth & Operations SaaS
```

## One-line Definition

```text
RestoMind AI هو نظام تشغيل ونمو ذكي للمطاعم يجمع الطلبات، واتساب، صفحة الطلب المباشر، العملاء، الحملات، المخزون، الفروع، التقارير، والذكاء الاصطناعي في منصة واحدة.
```

## Core Promise

```text
ساعد المطاعم على زيادة الطلبات المباشرة، تنظيم التشغيل، فهم الربح الحقيقي، وتقليل الاعتماد على القنوات الخارجية من خلال منصة واحدة مدعومة بالذكاء الاصطناعي.
```

---

## 4. الرؤية الاستراتيجية

## Vision

```text
أن يصبح RestoMind AI عقل التشغيل والنمو للمطاعم في السوق السعودي والخليجي.
```

## Mission

```text
تمكين أصحاب المطاعم من إدارة المبيعات، الطلبات، العملاء، الحملات، الفروع، والقرارات اليومية من منصة واحدة سهلة ومبنية على البيانات.
```

## Market Positioning

```text
ليس POS فقط.
ليس CRM فقط.
ليس AI عام.
ليس منصة طلب فقط.

بل Restaurant Growth & Operations OS للمطاعم.
```

---

## 5. الفئة المستهدفة

### Primary Market

- مطاعم السعودية.
- مطاعم الخليج.
- كافيهات.
- حلويات.
- برجر.
- بيتزا.
- Cloud Kitchens.
- سلاسل مطاعم صغيرة ومتوسطة.

### Ideal Customer Profile

```text
مطعم لديه طلبات من أكثر من قناة، يستخدم واتساب، يعتمد على تطبيقات التوصيل، ويريد زيادة الطلبات المباشرة وفهم الربح الحقيقي.
```

### Best Early Adopters

1. مطعم لديه 1–5 فروع.
2. يستخدم واتساب للطلبات.
3. يدفع عمولات عالية لتطبيقات التوصيل.
4. لديه بيانات عملاء غير منظمة.
5. يشغل حملات لكن لا يعرف الربح الحقيقي.
6. يريد صفحة طلب مباشرة.
7. لديه قابلية لاستخدام AI في التسويق والتشغيل.

---

## 6. User Roles Map

## أدوار المستخدمين داخل النظام

| الدور | الهدف الأساسي |
|---|---|
| Owner | متابعة الأداء واتخاذ القرار |
| Admin | إدارة النظام والإعدادات |
| Branch Manager | إدارة فرع محدد |
| Cashier / Order Agent | إدارة الطلبات اليومية |
| Kitchen Staff | تنفيذ الطلبات داخل المطبخ |
| Driver | إدارة التوصيل |
| Marketing Manager | الحملات، العملاء، الكريتف |
| Accountant | المبيعات، الربح، الفواتير |
| Inventory Manager | المخزون، المشتريات، الهالك |
| Support Team | دعم العميل |
| Super Admin | إدارة الساس والعملاء |
| Sales Team | إدارة Leads والديمو |

---

## 7. Screen Index — فهرس الشاشات

## المجموعة الأولى — Core Restaurant Operations

| رقم | الشاشة | الوظيفة |
|---|---|---|
| 01 | Main Dashboard | لوحة الأداء الرئيسية |
| 02 | Orders Center | إدارة الطلبات |
| 03 | Order Details | تفاصيل الطلب |
| 04 | POS / Cashier Screen | شاشة الكاشير |
| 05 | Kitchen Display System | شاشة المطبخ |
| 06 | Delivery Management | إدارة التوصيل |
| 07 | Branches Management | إدارة الفروع |
| 08 | Staff / Users / Roles | الفريق والصلاحيات |

## المجموعة الثانية — Menu, Products & Inventory

| رقم | الشاشة | الوظيفة |
|---|---|---|
| 09 | Menu / Products Management | إدارة المنيو والمنتجات |
| 10 | Product Details | تفاصيل المنتج |
| 11 | Product Modifiers / Add-ons | الإضافات والخيارات |
| 12 | Inventory Dashboard | لوحة المخزون |
| 13 | Inventory Items | المواد الخام |
| 14 | Purchase Orders | أوامر الشراء |
| 15 | Suppliers Management | الموردين |
| 16 | Waste / Stock Adjustments | الهالك والتسويات |

## المجموعة الثالثة — Customers, CRM & Loyalty

| رقم | الشاشة | الوظيفة |
|---|---|---|
| 17 | CRM Dashboard | لوحة العملاء |
| 18 | Customer Profile | ملف العميل |
| 19 | Customer Segments | الشرائح |
| 20 | Loyalty Program | الولاء |
| 21 | Reviews & Feedback | التقييمات |
| 22 | Customer Journey | رحلة العميل |

## المجموعة الرابعة — Marketing & Growth

| رقم | الشاشة | الوظيفة |
|---|---|---|
| 23 | Campaign Studio | إنشاء الحملات |
| 24 | Campaign Details | تفاصيل الحملة |
| 25 | Coupons & Offers | الكوبونات والعروض |
| 26 | WhatsApp Campaigns | حملات واتساب |
| 27 | AI Creative Generator | مولد الكريتف |
| 28 | Content Calendar | تقويم المحتوى |
| 29 | Ads Integrations | تكاملات الإعلانات |
| 30 | Campaign Analytics | تحليلات الحملات |

## المجموعة الخامسة — Reports, AI & Intelligence

| رقم | الشاشة | الوظيفة |
|---|---|---|
| 31 | Reports Center | مركز التقارير |
| 32 | Profit Analytics | تحليل الربح |
| 33 | Data Import / Migration Center | استيراد البيانات |
| 34 | Security, Privacy & Compliance | الأمان والخصوصية |
| 35 | Super Admin Control Panel | لوحة مالك الساس |
| 36 | Onboarding Wizard | إعداد المطعم الجديد |
| 37 | Help Center | مركز المساعدة |
| 38 | Mobile Owner Snapshot | نسخة الجوال لصاحب المطعم |
| 39 | Notification Center | مركز التنبيهات |
| 40 | AI Daily Brief / Command Assistant | المساعد التنفيذي الذكي |
| 41 | Public Website / Landing Page | صفحة بيع الساس |
| 42 | Final System Map | الخريطة النهائية |

---

## 8. Product Modules Map

## Module 1 — Operations OS

يشمل:

- Orders.
- POS.
- Kitchen.
- Delivery.
- Branches.
- Staff.
- Roles.

### الهدف

```text
تشغيل المطعم اليومي من مكان واحد.
```

---

## Module 2 — Menu & Inventory OS

يشمل:

- Products.
- Categories.
- Modifiers.
- Recipes.
- Raw Materials.
- Stock.
- Suppliers.
- Purchase Orders.
- Waste.

### الهدف

```text
ربط المنيو بالتكلفة والمخزون والربح.
```

---

## Module 3 — Customer & CRM OS

يشمل:

- Customers.
- Segments.
- Loyalty.
- Reviews.
- Feedback.
- Customer Journey.
- Customer Lifetime Value.

### الهدف

```text
تحويل العملاء من طلبات متفرقة إلى قاعدة بيانات قابلة للنمو.
```

---

## Module 4 — Marketing & Growth OS

يشمل:

- Campaign Studio.
- WhatsApp Campaigns.
- Coupons.
- Offers.
- Ads.
- Creative AI.
- Content Calendar.
- Campaign Analytics.

### الهدف

```text
إنشاء حملات مربوطة بالمبيعات والربح، وليس فقط بالكليكات.
```

---

## Module 5 — Intelligence & Reports OS

يشمل:

- Sales Reports.
- Profit Reports.
- Branch Reports.
- Channel Reports.
- Product Reports.
- Campaign Profit ROAS.
- AI Brief.
- Forecasting.
- Alerts.

### الهدف

```text
تحويل البيانات إلى قرارات قابلة للتنفيذ.
```

---

## Module 6 — SaaS Management OS

يشمل:

- Tenants.
- Plans.
- Billing.
- Usage.
- AI Costs.
- Support.
- Feature Flags.
- System Health.
- Internal Analytics.

### الهدف

```text
إدارة الساس نفسه كنظام قابل للنمو والتشغيل.
```

---

## 9. Navigation Map

## Main Sidebar للمطعم

```text
Dashboard
Orders
POS
Kitchen
Delivery
Branches
Menu
Inventory
Customers
Campaigns
WhatsApp
Reports
AI Brief
Notifications
Settings
Help
```

## Settings Navigation

```text
Restaurant Settings
Branches
Users & Roles
Payments
WhatsApp
Integrations
Security
Billing
AI Settings
Data Import
```

## Super Admin Navigation

```text
Overview
Tenants
Subscriptions
Billing
Usage
AI Costs
Support
Feature Flags
System Health
Integrations
Analytics
Admin Logs
Platform Settings
```

## Mobile Navigation

```text
Home
Orders
Alerts
AI
More
```

---

## 10. Data Flow — تدفق البيانات

## Flow 1 — Order Flow

```text
Customer
→ Direct Ordering Page / WhatsApp / POS / Delivery App
→ Orders Center
→ Kitchen Display
→ Delivery / Pickup
→ Payment
→ Customer Profile
→ Reports
→ AI Insights
```

## Flow 2 — Customer Data Flow

```text
Order
→ Customer Record
→ CRM Segment
→ Campaign Audience
→ WhatsApp / Ads
→ New Order
→ Retention Report
```

## Flow 3 — Product Profit Flow

```text
Product
→ Recipe / Cost
→ Order Sale
→ Discounts
→ Channel Fees
→ Profit Calculation
→ Product Report
→ AI Recommendation
```

## Flow 4 — Campaign Flow

```text
Campaign Goal
→ AI Recommendation
→ Audience Segment
→ Offer
→ Creative
→ WhatsApp / Ads
→ Orders
→ Revenue
→ Profit ROAS
→ Learning
```

## Flow 5 — Inventory Flow

```text
Raw Material
→ Recipe
→ Product Sold
→ Stock Deduction
→ Low Stock Alert
→ Purchase Order
→ Supplier
→ Restock
```

## Flow 6 — AI Decision Flow

```text
Data
→ AI Analysis
→ Risk / Opportunity
→ Suggested Action
→ User Approval
→ Execution
→ Decision Log
→ Outcome Learning
```

---

## 11. AI System Map

## AI داخل RestoMind AI لا يعمل كميزة واحدة، بل كطبقة فوق النظام كله.

## AI Capabilities

### 1. AI Daily Brief

يلخص:

- المبيعات.
- الطلبات.
- الفروع.
- الحملات.
- المخزون.
- المخاطر.
- الفرص.
- القرارات المقترحة.

### 2. AI Recommendations

يقترح:

- عروض.
- حملات.
- منتجات تحتاج دفع.
- شرائح عملاء.
- تحسين أسعار.
- تقليل خسائر.
- تنبيهات تشغيلية.

### 3. AI Creative Generator

ينتج:

- أفكار كريتف.
- نصوص إعلانية.
- رسائل واتساب.
- برومبتات صور وفيديو.
- محتوى سوشيال.

### 4. AI Support Assistant

يساعد في:

- الدعم.
- الشروحات.
- التذاكر.
- تشخيص الأخطاء.
- توجيه المستخدم للشاشة المناسبة.

### 5. AI Forecasting

يتوقع:

- مبيعات نهاية اليوم.
- ضغط الطلبات.
- نفاد المخزون.
- نتائج الحملات.
- خطر الإلغاء.
- فرص النمو.

---

## 12. AI Safety Rules

## قواعد الثقة

AI يمكنه:

- التحليل.
- الاقتراح.
- التلخيص.
- كتابة المسودات.
- إنشاء خطة.
- تجهيز حملة كمسودة.

AI لا ينفذ بدون موافقة في:

- إرسال رسائل جماعية.
- إطلاق حملة.
- زيادة ميزانية.
- إيقاف حملة.
- تغيير أسعار.
- حذف بيانات.
- Refund.
- إيقاف فرع.
- تعديل صلاحيات.
- تصدير بيانات.

## Approval Principle

```text
AI suggests.
Human approves.
System executes.
Decision is logged.
```

---

## 13. Core Business Metrics

## Metrics للمطعم

- Total Sales.
- Orders Count.
- Average Order Value.
- Direct Orders.
- WhatsApp Orders.
- Delivery App Orders.
- Gross Profit.
- Net Profit Estimate.
- Profit Margin.
- ROAS.
- Profit ROAS.
- Repeat Customers.
- Customer Lifetime Value.
- Branch Performance.
- Product Profit.
- Campaign Profit.
- Inventory Waste.
- Delivery Time.
- Preparation Time.

## Metrics للساس

- Active Tenants.
- MRR.
- ARR.
- Churn.
- Trial Conversion.
- AI Cost.
- Gross Margin.
- Support Tickets.
- Usage.
- Feature Adoption.
- Failed Payments.
- Customer Health Score.

---

## 14. MVP Priority

## MVP Phase 1 — Must Build First

```text
هدف المرحلة:
تشغيل مطعم واحد أو عدة مطاعم بشكل عملي مع طلبات مباشرة وواتساب وتقارير أساسية.
```

### Must-have Screens

1. Dashboard.
2. Orders Center.
3. Order Details.
4. Menu / Products.
5. Branches.
6. Users & Roles.
7. Direct Ordering Page.
8. WhatsApp Hub Basic.
9. Payment Setup Basic.
10. Reports Basic.
11. Onboarding Wizard.
12. Help Center Basic.
13. Notifications Basic.
14. Public Landing Page.
15. Super Admin Basic.

### Must-have AI

- AI Daily Brief Basic.
- AI Campaign Copy.
- AI Product Description.
- AI Support Basic.
- AI Recommendations Basic.

---

## MVP Phase 2 — Growth Layer

### Screens / Features

- Campaign Studio.
- CRM Segments.
- WhatsApp Campaigns.
- Coupons.
- Campaign Analytics.
- Profit ROAS.
- AI Creative Generator.
- Mobile Owner Snapshot.
- Notification Rules.
- Data Import.
- Advanced Reports.

---

## MVP Phase 3 — Operations Depth

### Screens / Features

- Kitchen Display.
- Delivery Management.
- Inventory.
- Purchase Orders.
- Suppliers.
- Waste.
- Staff Scheduling.
- Advanced Permissions.
- API.
- POS Integration.

---

## MVP Phase 4 — Scale & Enterprise

### Screens / Features

- Enterprise Tenants.
- Advanced Security.
- Compliance.
- Feature Flags.
- AI Cost Management.
- Custom Integrations.
- Multi-brand Groups.
- Advanced Forecasting.
- SLA Support.
- White Label.

---

## 15. Recommended Build Order

## Sprint 1 — Foundation

```text
Auth
Tenants
Roles
Restaurant Settings
Branches
Menu
Products
```

## Sprint 2 — Ordering

```text
Direct Ordering Page
Cart
Checkout
Orders Center
Order Details
Basic Status Flow
```

## Sprint 3 — WhatsApp & Customers

```text
WhatsApp Integration Basic
Customer Profiles
CRM Basic
Order Notifications
```

## Sprint 4 — Reports

```text
Dashboard
Sales Reports
Branch Reports
Product Reports
Basic Profit
```

## Sprint 5 — AI Layer

```text
AI Brief
AI Recommendations
AI Copy Generator
AI Support Assistant
```

## Sprint 6 — Growth

```text
Campaign Studio
WhatsApp Campaigns
Coupons
Campaign Analytics
```

## Sprint 7 — Admin & SaaS

```text
Super Admin
Plans
Billing
Usage
Support
Feature Flags Basic
```

---

## 16. Investor Pitch Summary

## Problem

```text
المطاعم تعتمد على قنوات كثيرة: واتساب، تطبيقات توصيل، صالة، إعلانات، POS.
لكن البيانات مشتتة، الربح غير واضح، والحملات غير مربوطة بالأثر الحقيقي.
```

## Solution

```text
RestoMind AI يجمع التشغيل والنمو في منصة واحدة للمطاعم، مع AI يحلل البيانات ويقترح قرارات قابلة للتنفيذ.
```

## Why Now

```text
المطاعم تحتاج تقليل الاعتماد على تطبيقات التوصيل، امتلاك بيانات العملاء، واستخدام AI عملي لزيادة الطلبات والربحية.
```

## Product

```text
Restaurant Growth & Operations OS:
Orders + WhatsApp + Direct Ordering + CRM + Campaigns + Reports + AI Brief.
```

## Business Model

```text
اشتراكات شهرية SaaS:
Starter / Growth / Pro / Enterprise
+ Add-ons
+ AI Usage Packs
+ Onboarding / Setup Fees
```

## Moat

```text
كلما زادت بيانات المطعم داخل النظام، أصبحت توصيات AI أدق، وأصبح المنتج أصعب استبدالًا.
```

## Expansion

```text
من مطعم واحد إلى فروع، من الطلبات إلى الحملات، من التقارير إلى الذكاء التنفيذي، ومن السوق السعودي إلى الخليج.
```

---

## 17. Monetization Map

## Subscription Plans

- Starter.
- Growth.
- Pro.
- Enterprise.

## Add-ons

- AI Image Pack.
- AI Video Pack.
- WhatsApp Messages Pack.
- Extra Branches.
- Extra Users.
- Advanced Reports.
- Premium Support.
- Onboarding Setup.
- Custom Integration.
- White Label.

## Usage-based Revenue

- AI generation.
- WhatsApp volume.
- Storage.
- API requests.
- Advanced forecasting.

---

## 18. Risk Map

## Product Risks

- المنتج كبير جدًا.
- Scope creep.
- صعوبة التكاملات.
- تكلفة AI.
- اعتماد العملاء على POS موجود.
- اختلاف احتياجات المطاعم.

## Mitigation

```text
ابدأ بـ MVP واضح:
طلبات مباشرة + واتساب + منيو + تقارير + AI Brief.
ثم أضف العمق تدريجيًا.
```

## Business Risks

- طول دورة البيع.
- صعوبة Onboarding.
- حساسية الأسعار.
- منافسة POS.
- مقاومة التغيير.

## Mitigation

```text
بيع النتيجة:
زيادة الطلبات المباشرة + تنظيم واتساب + فهم الربح.
وليس بيع "برنامج إدارة" فقط.
```

---

## 19. Product Differentiation

## مقارنة ذهنية

| النوع | ماذا يقدم؟ | ما الذي ينقصه؟ |
|---|---|---|
| POS | بيع وفواتير | نمو وAI وCRM |
| Delivery Apps | طلبات خارجية | بيانات العميل والهامش |
| CRM | عملاء وحملات | تشغيل وطلبات |
| Marketing Tools | حملات | ربط بالربح الحقيقي |
| AI Tools عامة | نصوص وصور | بيانات المطعم والتنفيذ |
| RestoMind AI | تشغيل + نمو + AI | منصة شاملة متخصصة |

---

## 20. System Architecture High Level

## Core Entities

```text
Tenant
Restaurant
Branch
User
Role
Permission
Product
Category
Modifier
Order
Order Item
Customer
Segment
Campaign
Coupon
Payment
Delivery
Inventory Item
Supplier
Purchase Order
Report
Notification
AI Recommendation
Decision Log
Support Ticket
Subscription
Plan
Usage
```

## Core Relationships

```text
Tenant has Restaurants
Restaurant has Branches
Branch has Orders
Order belongs to Customer
Order has Products
Product has Cost
Product affects Inventory
Customer belongs to Segments
Segment receives Campaign
Campaign creates Orders
Orders generate Reports
Reports feed AI
AI creates Recommendations
Recommendations create Decisions
Decisions create Tasks / Actions
```

---

## 21. Data Ownership & Privacy

## Principles

- المطعم يملك بياناته.
- بيانات العملاء لا تصدر إلا بصلاحية.
- AI يستخدم البيانات حسب الصلاحيات.
- كل Export حساس يتم تسجيله.
- كل إجراء Admin يتم تسجيله.
- الصلاحيات حسب الدور والفرع.
- يمكن إخفاء بيانات حساسة مثل أرقام الجوال والربح.

## Important Trust Line

```text
RestoMind AI يساعدك على استخدام بيانات مطعمك للنمو، مع الحفاظ على التحكم والصلاحيات والخصوصية.
```

---

## 22. Final Product Story

## Narrative

```text
صاحب مطعم لديه طلبات من واتساب، تطبيقات توصيل، فروع، حملات، وعملاء غير منظمين.

يدخل RestoMind AI.

يضيف مطعمه وفروعه ومنيوه.
ينشئ صفحة طلب مباشرة.
يربط واتساب.
تبدأ الطلبات تدخل في مكان واحد.
العملاء يتحولون إلى CRM.
الحملات ترتبط بالمبيعات.
التقارير توضح الربح الحقيقي.
AI يعطيه ملخص يومي:
ما المشكلة؟
ما الفرصة؟
ما القرار؟
ثم ينفذ بعد موافقته.

هكذا يتحول المطعم من تشغيل مشتت إلى نظام نمو ذكي.
```

---

## 23. Master Prompt for Claude / Cursor

```text
You are building RestoMind AI, an Arabic RTL AI-powered Restaurant Growth & Operations SaaS for Saudi and GCC restaurants.

The product is not just a POS, CRM, or AI chatbot. It is a Restaurant Growth & Operations OS that combines:

- Orders
- POS
- Direct Ordering Page
- WhatsApp Hub
- Kitchen Display
- Delivery Management
- Branches
- Staff & Roles
- Menu & Products
- Inventory
- Customers & CRM
- Loyalty
- Reviews
- Campaign Studio
- WhatsApp Campaigns
- AI Creative Generator
- Reports
- Profit Analytics
- Notifications
- AI Daily Brief
- Super Admin SaaS Control Panel
- Onboarding
- Help Center
- Public Landing Page

The product must be:
- Arabic RTL first
- Saudi/GCC restaurant focused
- Clean premium SaaS design
- Practical and business-focused
- Built around direct orders, customer ownership, profit visibility, and AI-assisted growth
- Designed with permissions, branches, and multi-tenant SaaS structure

Core philosophy:
Data → Insight → Decision → Action

AI can analyze, suggest, draft, and prepare actions, but sensitive actions require user approval.

Build the product as modular reusable components, with strong mock data, realistic restaurant workflows, and clear navigation.
```

---

## 24. Final Investor One-liner

```text
RestoMind AI is an AI-powered Restaurant Growth & Operations OS that helps restaurants own their direct orders, organize WhatsApp, understand real profit, and turn daily data into growth decisions.
```

---

## 25. Final Summary

**Final System Map / Master Documentation هي الوثيقة النهائية التي تربط كل شاشات RestoMind AI، وتوضح الموديولات، الأدوار، تدفق البيانات، دور AI، أولويات MVP، وخطاب المستثمر.**
