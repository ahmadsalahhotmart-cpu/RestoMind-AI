# Screen 20 — Super Admin / SaaS Owner Dashboard  
## لوحة مالك الساس وإدارة المنصة

---

## 1. الهدف من الشاشة

هذه الشاشة هي لوحة الإدارة العليا الخاصة بك أنت كمالك الساس.

هدفها أن تتابع وتدير:

> المطاعم المشتركة  
> الاشتراكات والباقات  
> الإيرادات الشهرية  
> الاستخدام والاستهلاك  
> حالة النظام  
> الدعم الفني  
> الفوترة  
> صلاحيات العملاء  
> تفعيل أو إيقاف المميزات  
> تحليلات نمو الساس  
> مراقبة الأخطاء  
> إدارة التجارب والـ Demo Accounts  

هذه الشاشة ليست للمطاعم، بل لفريقك الداخلي كمالك للمنتج.

# **SaaS Owner Command Center**

أي مركز قيادة مالك منصة الساس.

---

## 2. الفرق بين هذه الشاشة وباقي الشاشات

الشاشات السابقة كانت تخص مطعمًا واحدًا داخل النظام.

أما هذه الشاشة فهي ترى كل المنصة:

```text
Restaurant Workspace 1
Restaurant Workspace 2
Restaurant Workspace 3
...
→ Super Admin Dashboard
```

يعني أنت ترى:

- كل المطاعم.
- كل الاشتراكات.
- كل الاستخدام.
- كل المشاكل.
- كل طلبات الدعم.
- كل الفواتير.
- كل الـ Feature Flags.
- كل مؤشرات نمو الساس.

---

## 3. المستخدمون المستهدفون

### 1. مالك الساس

يتابع نمو المنصة والإيرادات والعملاء.

### 2. فريق الدعم

يتابع مشاكل العملاء والتذاكر والحسابات.

### 3. فريق المبيعات

يتابع العملاء التجريبيين، الباقات، الترقيات، وتجديد الاشتراكات.

### 4. فريق التقنية

يراقب الأخطاء، الـ Logs، حالة النظام، التكاملات، والأداء.

### 5. المستثمر

يرى نمو المنصة، عدد العملاء، الإيرادات، الاستخدام، والـ SaaS Metrics.

---

## 4. الفكرة النفسية للشاشة

أنت لا تبني مجرد تطبيق لمطعم واحد.

أنت تبني شركة SaaS.

لذلك تحتاج شاشة تقول لك:

# **هل المنصة تكبر؟ هل العملاء يستخدمونها؟ هل الإيرادات تزيد؟ هل النظام مستقر؟**

أسئلة هذه الشاشة:

- كم مطعم مشترك؟
- كم مطعم نشط؟
- كم الإيراد الشهري MRR؟
- من العملاء المعرضون للإلغاء؟
- من يحتاج دعم؟
- ما أكثر ميزة مستخدمة؟
- ما أكثر ميزة تسبب أخطاء؟
- ما تكلفة AI؟
- ما الباقات الأكثر ربحية؟
- هل هناك ضغط على النظام؟
- هل يوجد عميل مهم يحتاج تدخل؟

---

## 5. الوعد داخل الشاشة

### الجملة الأساسية

**أدر منصة الساس بالكامل من مكان واحد.**

### جملة داعمة

**تابع المطاعم، الاشتراكات، الإيرادات، الاستخدام، الدعم، حالة النظام، والمميزات التجريبية من لوحة تحكم واحدة مخصصة لمالك المنصة.**

---

## 6. Layout العام للشاشة

تقسم الشاشة إلى 12 منطقة رئيسية:

1. **Top Header & Global Filters**
2. **SaaS Business KPI Cards**
3. **Tenants / Restaurants Management**
4. **Subscription & Billing Overview**
5. **Usage & Limits Monitoring**
6. **Support Tickets Center**
7. **System Health & Incidents**
8. **Feature Flags & Modules Control**
9. **AI Usage & Cost Control**
10. **Admin Analytics**
11. **Customer Success & Churn Risk**
12. **Audit Logs & Internal Team Access**

---

## 7. Top Header & Global Filters

### الهدف

إعطاء نظرة عامة على حالة المنصة.

### العنوان

```text
Super Admin Dashboard
لوحة إدارة منصة RestoMind AI
```

### Subtitle

```text
راقب المطاعم، الاشتراكات، الإيرادات، الدعم، الاستخدام، وحالة النظام من مكان واحد.
```

### الفلاتر

- الفترة:
  - اليوم
  - آخر 7 أيام
  - آخر 30 يوم
  - هذا الشهر
  - الربع الحالي
  - السنة الحالية

- حالة العميل:
  - نشط
  - Trial
  - متوقف
  - متأخر في الدفع
  - معرض للإلغاء
  - Enterprise

- الباقة:
  - Starter
  - Growth
  - Pro
  - Enterprise
  - Demo

- الدولة:
  - السعودية
  - الإمارات
  - الكويت
  - مصر
  - كل الدول

- نوع المطعم:
  - برجر
  - كافيه
  - حلويات
  - مطبخ سحابي
  - مطعم عام

### أزرار أعلى الشاشة

```text
+ إضافة مطعم
إنشاء حساب Demo
إرسال إشعار عام
Feature Flags
عرض الفواتير
مركز الدعم
System Status
اسأل AI
```

---

## 8. SaaS Business KPI Cards

### الهدف

قياس صحة الساس كنشاط تجاري.

عدد الكروت المقترح: 10.

### Card 1: MRR

```text
MRR
64,800 ريال
+18٪ عن الشهر السابق
```

### Card 2: Active Restaurants

```text
مطاعم نشطة
126 مطعم
```

### Card 3: Trial Accounts

```text
حسابات تجريبية
38 حساب
```

### Card 4: Conversion Rate

```text
Trial → Paid
24٪
```

### Card 5: Churn Risk

```text
معرضون للإلغاء
11 عميل
```

### Card 6: Support Load

```text
تذاكر دعم مفتوحة
47 تذكرة
```

### Card 7: AI Cost

```text
تكلفة AI هذا الشهر
7,420 ريال
```

### Card 8: Orders Processed

```text
طلبات تمت عبر المنصة
184,000 طلب
آخر 30 يوم
```

### Card 9: Platform Uptime

```text
استقرار النظام
99.94٪
```

### Card 10: Expansion Revenue

```text
ترقيات وباقات إضافية
12,300 ريال
```

---

## 9. Tenants / Restaurants Management

### الهدف

إدارة كل مطعم مشترك في المنصة.

## Tenants Table

| المطعم | الدولة | الباقة | الحالة | الفروع | المستخدمون | الطلبات 30 يوم | MRR | آخر نشاط | الإجراء |
|---|---|---|---|---:|---:|---:|---:|---|---|
| برجر هاوس | السعودية | Growth | نشط | 3 | 48 | 8,920 | 499 | الآن | فتح |
| مذاق القهوة | السعودية | Starter | Trial | 1 | 6 | 420 | 0 | منذ 2 س | متابعة |
| بيتزا بلس | الإمارات | Pro | نشط | 5 | 82 | 16,800 | 999 | منذ 5 د | فتح |
| حلويات روز | السعودية | Growth | متأخر دفع | 2 | 18 | 2,900 | 499 | أمس | فوترة |
| كلاود كيتشن X | السعودية | Enterprise | نشط | 12 | 210 | 42,000 | 4,500 | الآن | فتح |

## Tenant Status Badges

- Active
- Trial
- Past Due
- Suspended
- Churn Risk
- High Usage
- Needs Support
- Demo
- VIP
- Enterprise

## Tenant Actions

- فتح Workspace
- Impersonate / الدخول كمشرف
- تعديل الباقة
- تعطيل الحساب
- تمديد Trial
- إرسال رسالة
- عرض الفواتير
- عرض الاستخدام
- فتح تذاكر الدعم
- عرض سجل النشاط

## Tenant Detail Drawer

```text
المطعم:
برجر هاوس

المالك:
أحمد ناصر

الباقة:
Growth

MRR:
499 ريال

الفروع:
3

المستخدمون:
48

آخر 30 يوم:
8,920 طلب
1,240 عميل جديد
4 حملات AI
18,400 رسالة واتساب

حالة العميل:
نشط — استخدام قوي
```

---

## 10. Subscription & Billing Overview

### الهدف

إدارة الباقات والفوترة والإيرادات.

## Plans

| الباقة | السعر | العملاء | MRR | متوسط الاستخدام | الحالة |
|---|---:|---:|---:|---|---|
| Starter | 199 ريال | 42 | 8,358 | منخفض | جيد |
| Growth | 499 ريال | 61 | 30,439 | متوسط | الأقوى |
| Pro | 999 ريال | 18 | 17,982 | عالي | جيد |
| Enterprise | مخصص | 5 | 8,000 | عالي جدًا | يحتاج متابعة |

## Billing Table

| العميل | الباقة | الفاتورة | الحالة | تاريخ التجديد | المبلغ | الإجراء |
|---|---|---|---|---|---:|---|
| برجر هاوس | Growth | #INV-1048 | مدفوعة | 15 يونيو | 499 | عرض |
| حلويات روز | Growth | #INV-1039 | متأخرة | 28 مايو | 499 | تذكير |
| بيتزا بلس | Pro | #INV-1052 | مدفوعة | 2 يوليو | 999 | عرض |
| كلاود كيتشن X | Enterprise | #INV-1088 | مسودة | 10 يونيو | 4,500 | اعتماد |

## Billing KPIs

```text
إجمالي الفواتير الشهرية: 71,400 ريال
مدفوع: 64,800 ريال
متأخر: 3,200 ريال
قيد المعالجة: 3,400 ريال
```

## Actions

- إنشاء فاتورة
- إرسال تذكير دفع
- تغيير باقة
- تطبيق خصم
- تمديد Trial
- إيقاف حساب متأخر
- تصدير الفواتير
- ربط بوابة دفع

---

## 11. Usage & Limits Monitoring

### الهدف

مراقبة استخدام العملاء وحدود الباقات.

## Usage Categories

- عدد الطلبات
- رسائل واتساب
- AI Text Tokens
- AI Images
- AI Videos
- عدد المستخدمين
- عدد الفروع
- التخزين
- Webhooks
- API Calls
- الحملات
- التقارير

## Usage Table

| العميل | الباقة | الطلبات | واتساب | AI Text | AI Images | المستخدمون | الحالة |
|---|---|---:|---:|---:|---:|---:|---|
| برجر هاوس | Growth | 8,920 | 18,400 | 84k | 126 | 48/60 | طبيعي |
| بيتزا بلس | Pro | 16,800 | 42,000 | 210k | 340 | 82/100 | مرتفع |
| حلويات روز | Growth | 2,900 | 6,200 | 24k | 32 | 18/60 | منخفض |
| كلاود كيتشن X | Enterprise | 42,000 | 120k | 890k | 1,240 | 210 | يحتاج Enterprise Limits |

## Usage Alerts

```text
بيتزا بلس تجاوز 85٪ من حد AI Images.
برجر هاوس قريب من حد المستخدمين.
كلاود كيتشن X يحتاج باقة مخصصة لاستخدام AI.
```

## Actions

- تعديل الحد
- ترقية العميل
- إرسال تنبيه
- فرض حدود مؤقتة
- فتح تقرير الاستخدام
- مراجعة تكلفة العميل

---

## 12. Support Tickets Center

### الهدف

إدارة دعم العملاء.

## Ticket KPIs

```text
تذاكر مفتوحة: 47
عالية الأولوية: 8
متوسط وقت الرد: 18 دقيقة
متوسط وقت الحل: 4.2 ساعة
SLA ملتزم: 91٪
```

## Tickets Table

| التذكرة | العميل | النوع | الأولوية | الحالة | المسؤول | آخر تحديث |
|---|---|---|---|---|---|---|
| #T-2048 | برجر هاوس | واتساب | عالي | مفتوحة | Support A | منذ 8 د |
| #T-2041 | بيتزا بلس | POS Sync | عالي | قيد الحل | Tech B | منذ 24 د |
| #T-2038 | حلويات روز | فوترة | متوسط | تنتظر العميل | Billing | منذ ساعة |
| #T-2032 | مذاق القهوة | Onboarding | منخفض | مفتوحة | Success | اليوم |

## Ticket Types

- Onboarding
- Billing
- WhatsApp
- Ads
- POS Sync
- Orders
- AI Campaigns
- Reports
- Permissions
- Bug
- Feature Request

## Actions

- فتح التذكرة
- تعيين مسؤول
- تغيير الأولوية
- الرد على العميل
- تحويل للتقنية
- ربط بـ Incident
- إغلاق
- إنشاء Knowledge Base Article

## AI Support Assistant

```text
هذه التذكرة تشبه 6 تذاكر سابقة مرتبطة بانتهاء Webhook واتساب.
الحل المقترح:
إعادة اختبار Webhook ثم تحديث Callback URL.
```

---

## 13. System Health & Incidents

### الهدف

مراقبة استقرار المنصة.

## Health Overview

```text
System Status:
Operational

Uptime:
99.94٪

API Latency:
210ms

Error Rate:
0.18٪

Active Incidents:
1
```

## Services

| الخدمة | الحالة | Latency | Error Rate | آخر مشكلة |
|---|---|---:|---:|---|
| Dashboard API | Operational | 180ms | 0.12٪ | لا يوجد |
| Orders Service | Operational | 220ms | 0.18٪ | أمس |
| WhatsApp Webhook | Degraded | 340ms | 1.2٪ | الآن |
| AI Generation | Operational | 620ms | 0.3٪ | لا يوجد |
| Reports Engine | Operational | 410ms | 0.2٪ | لا يوجد |
| Billing Service | Operational | 190ms | 0.05٪ | لا يوجد |

## Incidents Table

| الحادث | الخدمة | التأثير | البداية | الحالة | العملاء المتأثرون |
|---|---|---|---|---|---:|
| WhatsApp Delay | Webhook | تأخير رسائل | 10:42 ص | قيد المتابعة | 8 |
| POS Mapping Error | Sync | بيانات ناقصة | أمس | تم الحل | 3 |

## Actions

- فتح Incident
- إرسال تحديث للعملاء
- إغلاق Incident
- عرض Logs
- تصعيد للتقنية
- تفعيل وضع الطوارئ

---

## 14. Feature Flags & Modules Control

### الهدف

التحكم في تفعيل المميزات لكل عميل أو باقة.

## Feature Flags

| الميزة | الحالة العامة | الباقات | Beta Clients | المخاطر |
|---|---|---|---:|---|
| AI Campaign Studio | مفعل | Growth+ | 12 | متوسط |
| Public Ordering Page | مفعل | Starter+ | 24 | منخفض |
| Loyalty Portal | Beta | Pro+ | 8 | متوسط |
| AI Image Generation | مفعل | Growth+ | 18 | تكلفة عالية |
| POS Integration | Beta | Pro+ | 6 | عالي |
| Investor Demo Mode | مفعل | Growth+ | 10 | منخفض |
| Delivery Apps Sync | Beta | Enterprise | 4 | عالي |

## Feature Actions

- تفعيل للجميع
- تفعيل لعميل محدد
- تفعيل لباقة
- تعطيل مؤقت
- تحديد حد استخدام
- عرض العملاء المستخدمين
- فتح تقارير الميزة
- إضافة Beta Note

## Feature Detail Example

```text
الميزة:
Loyalty Portal

الحالة:
Beta

العملاء المفعّلون:
8

أكثر مشكلة:
عدم وضوح قواعد النقاط

التوصية:
تفعيلها فقط لعملاء Pro حتى اكتمال التحسينات.
```

---

## 15. AI Usage & Cost Control

### الهدف

مراقبة تكلفة الذكاء الاصطناعي والتحكم فيها.

## AI Cost Summary

```text
تكلفة AI هذا الشهر:
7,420 ريال

Text AI:
1,880 ريال

Image AI:
3,940 ريال

Video AI:
1,600 ريال

أعلى عميل استهلاكًا:
كلاود كيتشن X
```

## AI Usage by Tenant

| العميل | Text | Images | Video | التكلفة | الباقة | الحالة |
|---|---:|---:|---:|---:|---|---|
| كلاود كيتشن X | 890k | 1,240 | 42 | 2,800 | Enterprise | مرتفع |
| بيتزا بلس | 210k | 340 | 12 | 940 | Pro | مرتفع |
| برجر هاوس | 84k | 126 | 4 | 310 | Growth | طبيعي |
| حلويات روز | 24k | 32 | 1 | 84 | Growth | منخفض |

## Controls

- حد يومي
- حد شهري
- موافقة قبل توليد فيديو
- ضغط البرومبتات
- استخدام Templates
- Cache للنصوص
- منع التوليد العشوائي
- تنبيه عند تجاوز حد

## AI Cost Insight

```text
Image AI يمثل 53٪ من تكلفة الذكاء الاصطناعي هذا الشهر. تقليل التوليد المتكرر واستخدام قوالب محفوظة يمكن أن يخفض التكلفة بنسبة ملحوظة.
```

---

## 16. Admin Analytics

### الهدف

تحليل نمو واستخدام المنصة.

## SaaS Metrics

- MRR
- ARR
- ARPU
- Trial Conversion
- Churn Rate
- Expansion Revenue
- Active Tenants
- Activation Rate
- Feature Adoption
- Support Burden
- Gross Margin تقديري
- AI Cost per Tenant

## Feature Adoption Table

| الميزة | نسبة الاستخدام | العملاء النشطون | التأثير |
|---|---:|---:|---|
| Orders Management | 88٪ | 111 | أساسي |
| WhatsApp Hub | 74٪ | 93 | عالي |
| Reports Center | 61٪ | 77 | عالي |
| AI Campaign Studio | 39٪ | 49 | فرصة نمو |
| Public Ordering | 28٪ | 35 | فرصة كبيرة |
| Loyalty Portal | 8٪ | 10 | Beta |

## Activation Funnel

```text
Signup
→ Workspace Created
→ Menu Imported
→ WhatsApp Connected
→ First Order Created
→ First Campaign Launched
→ Paid Subscription
```

## Funnel Example

| المرحلة | العدد | النسبة |
|---|---:|---:|
| Signup | 420 | 100٪ |
| Workspace Created | 310 | 73٪ |
| Menu Imported | 190 | 45٪ |
| WhatsApp Connected | 126 | 30٪ |
| First Order | 94 | 22٪ |
| Paid | 62 | 15٪ |

## AI Analytics Insight

```text
أكبر نقطة سقوط في التفعيل هي ربط واتساب واستيراد المنيو. تحسين Onboarding لهاتين الخطوتين قد يرفع التحويل من Trial إلى Paid.
```

---

## 17. Customer Success & Churn Risk

### الهدف

تحديد العملاء الذين يحتاجون تدخل.

## Churn Risk Signals

- انخفاض الاستخدام
- عدم ربط واتساب
- عدم وجود طلبات
- تذاكر دعم كثيرة
- فاتورة متأخرة
- لم يدخل منذ 14 يوم
- لم يكمل Onboarding
- استخدام ميزة واحدة فقط
- ارتفاع تكلفة بدون قيمة

## Churn Risk Table

| العميل | الخطر | السبب | آخر نشاط | MRR | الإجراء |
|---|---|---|---|---:|---|
| مذاق القهوة | عالي | لم يكمل الإعداد | منذ 9 أيام | 0 | تواصل |
| حلويات روز | عالي | دفع متأخر + دعم | أمس | 499 | اتصال |
| برجر فاكتوري | متوسط | لم يربط واتساب | منذ 3 أيام | 199 | مساعدة |
| بيت الشاورما | متوسط | استخدام منخفض | منذ 5 أيام | 499 | تدريب |

## Health Score

```text
Customer Health =
Login Frequency
+ Feature Usage
+ Orders Created
+ WhatsApp Connected
+ Support Satisfaction
+ Billing Status
```

## Actions

- إنشاء مهمة Customer Success
- إرسال رسالة
- تمديد Trial
- جدولة مكالمة
- إرسال فيديو تعليمي
- فتح الحساب كمشرف
- عرض خطة إنقاذ

## AI Success Recommendation

```text
ابدأ بمذاق القهوة لأنه Trial عالي الاحتمال للتحول إذا تم مساعدته في استيراد المنيو وربط واتساب.
```

---

## 18. Internal Team Access

### الهدف

إدارة فريقك الداخلي داخل الساس.

## Internal Roles

- Super Admin
- Support Agent
- Billing Manager
- Customer Success
- Developer
- Sales
- Viewer
- Investor Viewer

## Internal Users Table

| المستخدم | الدور | الحالة | آخر نشاط | صلاحيات حساسة |
|---|---|---|---|---|
| أحمد | Super Admin | نشط | الآن | كل الصلاحيات |
| سارة | Support Agent | نشط | منذ 5 د | Impersonate محدود |
| خالد | Developer | نشط | منذ ساعة | Logs/API |
| نورة | Billing | نشط | اليوم | Billing |
| مستثمر | Investor Viewer | نشط | أمس | Read Only |

## Sensitive Internal Permissions

- Impersonate Tenant
- View Billing
- Change Plan
- Disable Tenant
- Access Logs
- Rotate API Keys
- View AI Costs
- Manage Feature Flags
- View Customer Data

## Actions

- دعوة عضو
- تعديل دور
- تعطيل عضو
- عرض نشاطه
- تفعيل 2FA
- مراجعة صلاحيات حساسة

---

## 19. Audit Logs

### الهدف

مراقبة كل الإجراءات الحساسة.

## Audit Log Table

| الوقت | المستخدم | الإجراء | العميل | التأثير | المصدر |
|---|---|---|---|---|---|
| الآن | أحمد | فعّل Feature Flag | برجر هاوس | AI Campaign | Admin |
| منذ 10 د | سارة | دخلت كعميل | حلويات روز | Support | Admin |
| منذ 25 د | خالد | عرض Logs | بيتزا بلس | Technical | Admin |
| منذ ساعة | System | أرسل تنبيه دفع | حلويات روز | Billing | Automation |
| أمس | أحمد | غيّر باقة | كلاود كيتشن X | Enterprise | Admin |

## Filters

- User
- Tenant
- Action Type
- Date
- Sensitive Only
- Billing
- Feature Flags
- Impersonation
- Security

## Sensitive Action Notice

```text
أي دخول لحساب عميل أو تعديل باقة أو تغيير Feature Flag يجب أن يظهر في Audit Log.
```

---

## 20. AI Super Admin Assistant

### الهدف

مساعدتك كمالك للساس في اتخاذ قرارات تشغيلية وتجارية.

## أسئلة جاهزة

- ما أهم 5 مشاكل اليوم؟
- من العملاء المعرضون للإلغاء؟
- أي عميل يستحق ترقية؟
- ما أكثر ميزة مستخدمة؟
- ما أكثر ميزة تسبب تكلفة؟
- أين أكبر نقطة سقوط في Onboarding؟
- ما أفضل فرصة لزيادة MRR؟
- ما العملاء الذين يحتاجون تدريب؟
- هل تكلفة AI مرتفعة؟
- ما أولويات التطوير هذا الأسبوع؟

## مثال رد AI

```text
أهم 5 أولويات اليوم:
1. حل تأخير WhatsApp Webhook لأنه يؤثر على 8 عملاء.
2. التواصل مع حلويات روز بسبب تأخر الدفع.
3. مساعدة مذاق القهوة في استيراد المنيو وربط واتساب.
4. مراجعة تكلفة Image AI لأنها تمثل 53٪ من تكلفة AI.
5. تحسين خطوة Menu Import في Onboarding لأنها أكبر نقطة سقوط.
```

## Actions بعد الرد

- إنشاء مهام للفريق
- فتح العملاء المتأثرين
- إرسال إشعار
- فتح Incident
- فتح تقرير AI Cost
- فتح Churn Risk

---

## 21. Empty States

### لا يوجد عملاء

```text
لا يوجد مطاعم مشتركة بعد.
ابدأ بإضافة أول مطعم أو إنشاء حساب Demo للعرض.
```

### لا يوجد تذاكر دعم

```text
لا توجد تذاكر دعم مفتوحة.
كل شيء هادئ حاليًا.
```

### لا توجد فواتير

```text
لا توجد فواتير حتى الآن.
سيتم إنشاء الفواتير بعد تفعيل أول اشتراك مدفوع.
```

---

## 22. Loading States

```text
نحمّل بيانات المنصة...
نراجع الاشتراكات...
نحسب MRR...
نزامن تذاكر الدعم...
نراجع حالة النظام...
نحلل مخاطر الإلغاء...
```

---

## 23. Error States

### فشل تحميل بيانات الإدارة

```text
تعذر تحميل بيانات Super Admin.
يرجى إعادة المحاولة أو مراجعة حالة النظام.
```

### خطأ في الفوترة

```text
تعذر تحديث بيانات الفوترة.
تم عرض آخر بيانات محفوظة.
```

### خطأ في Feature Flag

```text
تعذر تغيير حالة الميزة.
يرجى المحاولة مرة أخرى أو مراجعة الصلاحيات.
```

---

## 24. Microcopy مهم

### بجانب Impersonate

```text
الدخول كعميل يجب أن يستخدم فقط لأغراض الدعم، وسيتم تسجيله في سجل التدقيق.
```

### بجانب Churn Risk

```text
الخطر تقديري بناءً على الاستخدام، الدعم، الفوترة، ونشاط العميل.
```

### بجانب AI Cost

```text
تكلفة AI قد تؤثر على هامش ربح الباقات إذا لم يتم ضبط الحدود.
```

### بجانب Feature Flags

```text
فعّل الميزات التجريبية تدريجيًا لتقليل المخاطر على العملاء.
```

### بجانب System Health

```text
حالة النظام تعتمد على الخدمات الأساسية مثل الطلبات، واتساب، التقارير، والذكاء الاصطناعي.
```

---

## 25. UX Rules للشاشة

### Rule 1: لا تخلط بين بيانات مطعم واحد والمنصة كلها

كل شيء هنا Multi-tenant.

### Rule 2: اجعل المؤشرات التجارية واضحة

MRR، Trial Conversion، Churn، Usage، AI Cost.

### Rule 3: لا تسمح بإجراءات خطرة بدون تأكيد

مثل تعطيل عميل أو تغيير باقة أو Impersonate.

### Rule 4: اجعل الدعم مرتبطًا بالبيانات

أي تذكرة يجب أن تعرض حالة العميل واستخدامه.

### Rule 5: اجعل المستثمر يرى النمو لا التفاصيل الحساسة

يمكن وجود Investor View لهذه الشاشة.

---

## 26. UI/Visual Direction

### الإحساس المطلوب

الشاشة يجب أن تشبه:

```text
مركز قيادة شركة SaaS حقيقية
```

وليس:

```text
لوحة إعدادات بسيطة
```

### الأسلوب

- Executive SaaS dashboard
- KPI cards
- Tenant table
- Billing panels
- Usage charts
- Support queue
- System status cards
- Feature flags control
- Churn risk cards
- AI cost control
- Audit logs
- Internal admin feel

---

## 27. Suggested Layout Structure

### أعلى الشاشة

- Header
- Global filters
- SaaS KPI cards

### منتصف الشاشة

- Tenants table
- Billing overview
- Usage monitoring
- Support tickets

### الجانب

- System health
- Churn risk
- AI assistant
- Important alerts

### أسفل الشاشة

- Feature flags
- AI cost
- Admin analytics
- Audit logs

---

## 28. بيانات تجريبية للشاشة

## Platform

```text
RestoMind AI
```

## Summary

```text
MRR: 64,800 ريال
Active Restaurants: 126
Trial Accounts: 38
Trial Conversion: 24٪
Churn Risk: 11
Open Support Tickets: 47
AI Cost: 7,420 ريال
Orders Processed: 184,000
Uptime: 99.94٪
Expansion Revenue: 12,300 ريال
```

## Top Tenants

```text
برجر هاوس
بيتزا بلس
حلويات روز
كلاود كيتشن X
مذاق القهوة
```

## Main AI Recommendation

```text
أولوية اليوم: حل تأخير WhatsApp Webhook، ثم التواصل مع العملاء المعرضين للإلغاء، ثم ضبط تكلفة Image AI.
```

---

## 29. Flow من هذه الشاشة إلى شاشات أخرى

### Flow 1: من Tenant إلى Workspace

1. Super Admin يفتح عميل.
2. يرى ملخص الحساب.
3. يضغط “Open Workspace”.
4. يدخل لمساحة المطعم بصلاحية دعم.

### Flow 2: من Churn Risk إلى Customer Success

1. النظام يكتشف عميل خطر.
2. Super Admin ينشئ مهمة نجاح.
3. الفريق يتواصل معه.
4. يتم تسجيل النتيجة.

### Flow 3: من AI Cost إلى Feature Limits

1. النظام يكتشف تكلفة AI مرتفعة.
2. Super Admin يراجع العملاء الأعلى تكلفة.
3. يضع حدودًا أو يرفع الباقة.
4. تتحسن الهوامش.

### Flow 4: من Incident إلى العملاء

1. يحدث خلل في WhatsApp Webhook.
2. النظام يظهر العملاء المتأثرين.
3. يتم إرسال تحديث حالة.
4. يتم إغلاق الحادث بعد الحل.

---

## 30. Backend Logic المطلوب

## MRR

```text
MRR =
Sum of Active Paid Subscriptions Monthly Value
```

## Churn Risk

```text
Churn Risk =
Low Usage
+ Billing Issues
+ Support Tickets
+ Incomplete Onboarding
+ No Recent Login
+ Low Feature Adoption
```

## Customer Health

```text
Customer Health =
Usage Frequency
+ Orders Processed
+ Feature Adoption
+ Payment Status
+ Support Satisfaction
+ Onboarding Completion
```

## AI Gross Margin Impact

```text
AI Margin Impact =
AI Cost per Tenant / Tenant Subscription Revenue
```

## Feature Adoption

```text
Feature Adoption =
Tenants Using Feature / Eligible Tenants
```

## Support Priority

```text
Support Priority =
Tenant Plan
+ Business Impact
+ SLA
+ Number of Affected Users
+ Incident Link
```

---

## 31. Components Needed

## UI Components

- SuperAdminHeader
- SaaSKPICard
- GlobalTenantFilters
- TenantsTable
- TenantDetailDrawer
- SubscriptionPlansTable
- BillingOverviewPanel
- UsageMonitoringTable
- UsageAlertCard
- SupportTicketsTable
- TicketDetailDrawer
- SystemHealthPanel
- ServiceStatusCard
- IncidentsTable
- FeatureFlagsTable
- FeatureFlagToggle
- AIUsageCostPanel
- AdminAnalyticsCharts
- ActivationFunnel
- ChurnRiskTable
- CustomerHealthBadge
- InternalUsersTable
- AuditLogsTable
- SuperAdminAssistantCard

---

## 32. Permissions

### Super Admin

كل الصلاحيات.

### Support Agent

- رؤية العملاء
- فتح التذاكر
- دخول محدود كعميل
- لا يرى الفوترة كاملة
- لا يغير الباقات

### Billing Manager

- الفواتير
- الاشتراكات
- حالات الدفع
- لا يدخل بيانات العملاء التشغيلية

### Developer

- Logs
- Incidents
- System Health
- Feature Flags حسب الصلاحية
- لا يرى بيانات مالية إلا عند الحاجة

### Customer Success

- Churn Risk
- Tenants
- Usage
- Onboarding
- Training tasks

### Investor Viewer

- مؤشرات نمو عامة
- MRR / ARR
- Active Tenants
- Churn
- Usage summary
- بدون بيانات حساسة أو دخول لحسابات العملاء

---

## 33. Investor Demo Notes

هذه الشاشة مهمة جدًا لعرض المستثمر لأنها تثبت أن الساس قابل للإدارة كشركة.

## لحظة الإبهار

اعرض:

```text
126 مطعم نشط
64,800 ريال MRR
184,000 طلب تمت معالجته
99.94٪ Uptime
Feature Adoption واضح
Churn Risk مراقب
AI Cost مضبوط
```

ثم قل:

> هذه ليست أداة لمطعم واحد، هذه منصة SaaS قابلة للتوسع، بقياسات اشتراك، استخدام، دعم، نمو، وهوامش.

---

## 34. Prompt جاهز لتصميم الشاشة في Claude / UI Tool

```text
You are a world-class SaaS product designer designing a Super Admin dashboard for a multi-tenant Arabic RTL restaurant SaaS platform.

Design the "Super Admin / SaaS Owner Dashboard" for RestoMind AI.

The purpose of this screen:
Help the SaaS owner manage all restaurant tenants, subscriptions, billing, usage limits, support tickets, system health, incidents, feature flags, AI usage costs, customer success, churn risk, internal team access, and audit logs.

Product context:
RestoMind AI is a multi-tenant AI-powered restaurant operating system for restaurants in Saudi/GCC markets. Each restaurant has its own workspace, orders, customers, WhatsApp, campaigns, reports, inventory, delivery, and public ordering page.

Screen sections:
1. Top header and global filters:
Title: Super Admin Dashboard / لوحة إدارة منصة RestoMind AI
Filters: date range, tenant status, plan, country, restaurant type.
Buttons: Add Restaurant, Create Demo Account, Send Announcement, Feature Flags, Billing, Support Center, System Status, Ask AI.

2. SaaS KPI Cards:
MRR 64,800 SAR, Active Restaurants 126, Trial Accounts 38, Trial to Paid 24%, Churn Risk 11, Open Support Tickets 47, AI Cost 7,420 SAR, Orders Processed 184,000, Uptime 99.94%, Expansion Revenue 12,300 SAR.

3. Tenants Management:
Table with restaurants:
Burger House, Coffee Taste, Pizza Plus, Rose Sweets, Cloud Kitchen X.
Columns: country, plan, status, branches, users, orders last 30 days, MRR, last activity, actions.

4. Subscription & Billing:
Plans table, billing table, paid/past due invoices, plan change actions.

5. Usage & Limits Monitoring:
Usage by tenant: orders, WhatsApp messages, AI text, AI images, users, limits, alerts.

6. Support Tickets Center:
Open tickets, priority, SLA, assigned team, AI support suggestion.

7. System Health & Incidents:
Service cards: Dashboard API, Orders, WhatsApp Webhook, AI Generation, Reports Engine, Billing.
Incident table and affected tenants.

8. Feature Flags:
Control modules like AI Campaign Studio, Public Ordering, Loyalty Portal, AI Image Generation, POS Integration, Investor Demo Mode.

9. AI Usage & Cost Control:
AI cost summary, usage by tenant, cost controls, limits, cost insights.

10. Admin Analytics:
SaaS metrics, feature adoption table, activation funnel.

11. Customer Success & Churn Risk:
Churn risk table and recommended success actions.

12. Internal Team Access:
Internal users and roles: Super Admin, Support, Billing, Developer, Success, Investor Viewer.

13. Audit Logs:
Sensitive actions table: impersonation, feature flag changes, billing changes, logs access.

14. AI Super Admin Assistant:
Ask business and technical questions about platform growth, churn, support, AI cost, incidents, and priorities.

UI requirements:
- Arabic RTL
- Premium SaaS executive dashboard
- Multi-tenant clarity
- Strong KPI cards
- Tables should be dense but readable
- Use health badges, plan badges, risk badges
- Dangerous actions require confirmation visually
- Investor-ready but operationally powerful
```

---

## 35. Prompt جاهز للبرمجة في Cursor / Claude Code

```text
Build a production-ready Arabic RTL "Super Admin / SaaS Owner Dashboard" page for a multi-tenant AI-powered restaurant SaaS platform called RestoMind AI.

Tech assumptions:
- Next.js / React
- Tailwind CSS
- Component-based architecture
- Mock data only
- No backend integration yet
- Arabic RTL
- Desktop-first admin dashboard, responsive enough for tablet

Page goal:
The SaaS owner can manage all restaurant tenants, subscriptions, billing, usage, support, system health, feature flags, AI costs, churn risk, internal team access, and audit logs.

Required sections/components:

1. Super Admin Header:
- Title: لوحة إدارة منصة RestoMind AI
- Subtitle: راقب المطاعم، الاشتراكات، الإيرادات، الدعم، الاستخدام، وحالة النظام
- Filters: الفترة، حالة العميل، الباقة، الدولة، نوع المطعم
- Buttons: إضافة مطعم، إنشاء حساب Demo، إرسال إشعار عام، Feature Flags، الفواتير، مركز الدعم، System Status، اسأل AI

2. SaaS KPI Cards:
- MRR: 64,800 ريال
- Active Restaurants: 126
- Trial Accounts: 38
- Trial to Paid: 24%
- Churn Risk: 11
- Open Support Tickets: 47
- AI Cost: 7,420 ريال
- Orders Processed: 184,000
- Uptime: 99.94%
- Expansion Revenue: 12,300 ريال

3. Tenants Table:
Rows:
برجر هاوس, مذاق القهوة, بيتزا بلس, حلويات روز, كلاود كيتشن X.
Columns:
المطعم، الدولة، الباقة، الحالة، الفروع، المستخدمون، الطلبات 30 يوم، MRR، آخر نشاط، الإجراء.
Actions:
open workspace, impersonate, change plan, suspend, extend trial, message, invoices, usage, support.

4. Tenant Detail Drawer:
Show tenant owner, plan, MRR, branches, users, usage, order volume, customer count, AI campaigns, WhatsApp messages, status.

5. Subscription & Billing:
Plans table:
Starter, Growth, Pro, Enterprise.
Billing table with invoice status.
Billing KPIs:
total monthly invoices, paid, past due, processing.

6. Usage & Limits Monitoring:
Usage table:
orders, WhatsApp, AI Text, AI Images, users, plan limits.
Usage alerts.

7. Support Tickets Center:
Ticket KPI cards.
Tickets table:
ticket id, tenant, type, priority, status, assignee, last update.
AI support assistant suggestion card.

8. System Health & Incidents:
Health overview:
Operational, uptime, API latency, error rate, active incidents.
Services table:
Dashboard API, Orders Service, WhatsApp Webhook, AI Generation, Reports Engine, Billing Service.
Incidents table.

9. Feature Flags:
Feature flags table:
AI Campaign Studio, Public Ordering Page, Loyalty Portal, AI Image Generation, POS Integration, Investor Demo Mode, Delivery Apps Sync.
Toggle controls and plan/beta badges.

10. AI Usage & Cost Control:
Cost summary:
total AI cost, text, image, video, top consuming tenant.
Usage by tenant table.
Controls for daily/monthly limits, approval before video, prompt compression, templates, cache, alerts.

11. Admin Analytics:
Feature adoption table.
Activation funnel:
Signup, Workspace Created, Menu Imported, WhatsApp Connected, First Order, Paid.
AI analytics insight.

12. Customer Success & Churn Risk:
Churn risk table with risk reason, last activity, MRR, action.
Customer health score badge.

13. Internal Team Access:
Internal users table:
Super Admin, Support Agent, Developer, Billing, Investor Viewer.
Sensitive permissions list.

14. Audit Logs:
Audit logs table:
time, user, action, tenant, impact, source.
Filters for sensitive actions.

15. AI Super Admin Assistant:
Priority card with:
WhatsApp incident, past due customer, onboarding drop-off, AI image cost, churn risks.
Question chips and action buttons.

Design requirements:
- Arabic RTL
- Premium SaaS admin dashboard
- Dense but clean layout
- Executive KPIs at top
- Strong table design
- Status badges and risk badges
- Dangerous action visual confirmation
- Use reusable components:
SuperAdminHeader, SaaSKPICard, GlobalTenantFilters, TenantsTable, TenantDetailDrawer, SubscriptionPlansTable, BillingOverviewPanel, UsageMonitoringTable, UsageAlertCard, SupportTicketsTable, TicketDetailDrawer, SystemHealthPanel, ServiceStatusCard, IncidentsTable, FeatureFlagsTable, FeatureFlagToggle, AIUsageCostPanel, AdminAnalyticsCharts, ActivationFunnel, ChurnRiskTable, CustomerHealthBadge, InternalUsersTable, AuditLogsTable, SuperAdminAssistantCard.
```

---

## 36. ملخص الشاشة في سطر واحد

**Super Admin / SaaS Owner Dashboard هي لوحة إدارة المنصة التي تجعلك تتحكم في الساس كشركة: العملاء، الاشتراكات، الإيرادات، الدعم، الاستخدام، حالة النظام، المميزات، تكلفة AI، ومخاطر الإلغاء.**
