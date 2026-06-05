# Screen 35 — Admin / Super Admin SaaS Control Panel  
## لوحة تحكم مالك الساس والإدارة العليا

---

## 1. الهدف من الشاشة

هذه الشاشة هي لوحة التحكم الداخلية لمالك الساس وفريق الإدارة.

هدفها أن يستطيع فريق RestoMind AI:

> إدارة كل المطاعم المشتركة  
> متابعة الاشتراكات والباقات  
> مراقبة الاستخدام والاستهلاك  
> متابعة تكاليف الذكاء الاصطناعي  
> مراقبة صحة النظام  
> إدارة الدعم والتذاكر  
> تفعيل أو تعطيل الميزات  
> إدارة الفواتير والمدفوعات  
> متابعة العملاء المعرضين للإلغاء  
> إدارة الـ Tenants  
> مراقبة التكاملات والأخطاء  
> تحليل نمو الساس نفسه  

هذه الشاشة ليست لصاحب المطعم، بل هي:

# **SaaS Internal Command Center**

أي مركز القيادة الداخلي للمنصة.

---

## 2. لماذا هذه الشاشة مهمة؟

أي SaaS قوي يحتاج لوحة Super Admin لأنك كمالك المنتج تحتاج أن تعرف:

- كم عميل نشط؟
- من اقترب من الإلغاء؟
- من يستخدم AI كثيرًا؟
- من يستهلك تكلفة أكثر من اشتراكه؟
- من فشل دفعه؟
- ما الباقات الأكثر مبيعًا؟
- ما الميزات الأكثر استخدامًا؟
- ما التكاملات التي تفشل؟
- ما العملاء الذين يحتاجون دعمًا؟
- ما صحة النظام؟
- ما تكلفة التشغيل؟
- ما الإيرادات المتوقعة؟

بدون هذه الشاشة ستدير الساس بعشوائية.

---

## 3. المستخدمون المستهدفون

### 1. Founder / مالك الساس

يريد رؤية الصورة الكاملة للمنتج والإيرادات والعملاء.

### 2. Super Admin

يدير العملاء، الباقات، الصلاحيات، والدعم.

### 3. Customer Success

يتابع تفعيل العملاء واستخدامهم وخطر الإلغاء.

### 4. Support Team

يتابع المشاكل والتذاكر والأخطاء.

### 5. Finance Team

يتابع الفواتير، المدفوعات، والـ MRR.

### 6. Product Team

يتابع استخدام الميزات وFeature Flags.

### 7. DevOps / Engineering

يتابع صحة النظام، الأخطاء، التكاملات، والـ API.

---

## 4. الفكرة النفسية للشاشة

مالك الساس لا يريد فقط قائمة عملاء.

هو يريد أن يعرف:

```text
هل الساس ينمو؟
هل العملاء يستخدمون المنتج؟
هل التكلفة تحت السيطرة؟
هل يوجد عملاء معرضون للإلغاء؟
هل النظام مستقر؟
هل الدعم متراكم؟
هل الميزات الجديدة مفيدة؟
```

لذلك الشاشة يجب أن تكون:

# **لوحة قيادة أعمال + تشغيل + منتج + دعم + تكاليف**

---

## 5. الوعد داخل الشاشة

### الجملة الأساسية

**أدر منصة RestoMind AI بالكامل من لوحة واحدة.**

### جملة داعمة

**تابع العملاء، الاشتراكات، الاستخدام، تكاليف AI، الدعم، صحة النظام، الميزات، والإيرادات من مركز إدارة داخلي موحد.**

---

## 6. Layout العام للشاشة

تقسم الشاشة إلى 16 منطقة رئيسية:

1. **Super Admin Header**
2. **SaaS Business Overview**
3. **Tenants Management**
4. **Tenant Detail Drawer**
5. **Plans & Subscriptions**
6. **Billing & Payments**
7. **Usage Monitoring**
8. **AI Cost Control**
9. **Support Tickets**
10. **Customer Success / Health Score**
11. **Feature Flags**
12. **System Health**
13. **Integrations Monitoring**
14. **Internal Analytics**
15. **Admin Audit Logs**
16. **Platform Settings**

---

## 7. Super Admin Header

### الهدف

إظهار حالة المنصة بسرعة.

## Header Example

```text
Admin / Super Admin SaaS Control Panel
لوحة تحكم مالك الساس

إدارة العملاء، الاشتراكات، الاستخدام، الدعم، تكاليف AI، وصحة النظام.
```

## Top Actions

```text
إضافة Tenant جديد
البحث عن مطعم
عرض التذاكر الحرجة
فحص صحة النظام
تصدير تقرير الإيرادات
إدارة Feature Flags
```

## Quick Filters

- الكل.
- عملاء نشطون.
- Trial.
- Past Due.
- High AI Usage.
- Churn Risk.
- Enterprise.
- يحتاج دعم.
- مشاكل تكاملات.

---

## 8. SaaS Business Overview

### الهدف

عرض مؤشرات الساس التجارية.

## KPI Cards

### Active Tenants

```text
المطاعم النشطة
128
+12 هذا الشهر
```

### MRR

```text
MRR
74,820 ريال
+18٪
```

### ARR

```text
ARR
897,840 ريال
```

### Trial Accounts

```text
حسابات Trial
34
```

### Churn Risk

```text
عملاء معرضون للإلغاء
11
```

### Failed Payments

```text
مدفوعات فاشلة
7
```

### AI Cost

```text
تكلفة AI هذا الشهر
12,460 ريال
```

### Gross Margin

```text
هامش الساس التقديري
72٪
```

## Business Summary

```text
النمو جيد، لكن تكلفة AI ارتفعت 21٪ هذا الشهر بسبب زيادة توليد الصور والفيديو لدى 8 عملاء.
```

---

## 9. Tenants Management

### الهدف

إدارة كل المطاعم / الحسابات.

## Tenants Table

| المطعم | الباقة | الحالة | الفروع | الاستخدام | Health | MRR | آخر نشاط |
|---|---|---|---:|---|---|---:|---|
| برجر هاوس | Growth | نشط | 3 | 72٪ | جيد | 499 | منذ 5 د |
| بيتزا روما | Pro | نشط | 8 | 81٪ | ممتاز | 999 | منذ 12 د |
| كافيه لورا | Starter | Trial | 1 | 24٪ | ضعيف | 0 | أمس |
| مذاق الشام | Growth | Past Due | 2 | 64٪ | خطر | 499 | منذ 3 د |
| سويت بوكس | Enterprise | نشط | 22 | 91٪ | جيد | مخصص | الآن |

## Tenant Status

- Active.
- Trial.
- Past Due.
- Suspended.
- Cancelled.
- Onboarding.
- Churn Risk.
- Enterprise.

## Tenant Actions

- فتح الحساب.
- Impersonate بشكل آمن.
- تعديل الباقة.
- إيقاف الحساب.
- تمديد Trial.
- إرسال فاتورة.
- فتح تذكرة دعم.
- عرض الاستخدام.
- عرض التكاملات.
- عرض سجل النشاط.
- تصدير بيانات Tenant.

## Important Security Note

```text
أي دخول لحساب عميل عبر Super Admin يتم تسجيله في Audit Logs.
```

---

## 10. Tenant Detail Drawer

### الهدف

عرض تفاصيل عميل واحد دون مغادرة الصفحة.

## Tenant Profile

```text
Restaurant:
برجر هاوس

Owner:
أحمد محمد

Plan:
Growth

Status:
Active

Branches:
3

Users:
48

MRR:
499 ريال
```

## Tenant Metrics

| المؤشر | القيمة |
|---|---:|
| الطلبات الشهرية | 8,920 |
| رسائل واتساب | 18,400 |
| AI Images | 126 |
| AI Text Tokens | 84k |
| Storage | 12GB |
| Support Tickets | 3 |
| Failed Payments | 0 |
| Last Login | منذ 5 دقائق |

## Tenant Tabs

- Overview.
- Subscription.
- Usage.
- AI Costs.
- Support.
- Integrations.
- Users.
- Audit Logs.
- Feature Flags.
- Notes.

## Admin Notes

```text
العميل مهتم بتفعيل Loyalty Portal.
يحتاج متابعة من Customer Success الأسبوع القادم.
```

---

## 11. Plans & Subscriptions

### الهدف

إدارة الباقات والاشتراكات.

## Plans Table

| الباقة | السعر | العملاء | MRR | متوسط الاستخدام | الحالة |
|---|---:|---:|---:|---:|---|
| Starter | 199 | 42 | 8,358 | 38٪ | نشطة |
| Growth | 499 | 61 | 30,439 | 67٪ | نشطة |
| Pro | 999 | 19 | 18,981 | 74٪ | نشطة |
| Enterprise | مخصص | 6 | 17,042 | 81٪ | نشطة |

## Plan Actions

- إنشاء باقة.
- تعديل السعر.
- تعديل الحدود.
- إخفاء باقة.
- إنشاء خطة مخصصة.
- نقل عميل لباقة.
- تحديد Add-ons.
- تحديد AI Limits.

## Plan Limits Example

```text
Growth Plan:
Branches: 5
Users: 60
Orders: 15,000
WhatsApp: 30,000
AI Images: 150
AI Videos: 5
Storage: 50GB
```

---

## 12. Billing & Payments

### الهدف

متابعة الفوترة والمدفوعات على مستوى الساس.

## Billing KPIs

```text
Paid Invoices:
312

Pending:
24

Failed:
7

Past Due Amount:
8,420 ريال
```

## Payments Table

| العميل | الفاتورة | المبلغ | الحالة | التاريخ | الإجراء |
|---|---|---:|---|---|---|
| برجر هاوس | INV-1052 | 499 | مدفوعة | 15 مايو | عرض |
| مذاق الشام | INV-1054 | 499 | فشلت | 15 مايو | إعادة محاولة |
| كافيه لورا | INV-1055 | 199 | معلقة | 1 يونيو | إرسال رابط |
| سويت بوكس | ENT-042 | 6,000 | مدفوعة | 1 يونيو | تحميل |

## Actions

- إعادة محاولة الدفع.
- إرسال رابط دفع.
- تعديل فاتورة.
- إنشاء فاتورة يدوية.
- تطبيق خصم.
- تمديد فترة سماح.
- إيقاف حساب Past Due.
- تصدير CSV.

---

## 13. Usage Monitoring

### الهدف

مراقبة استخدام العملاء للمنصة.

## Usage Dimensions

- Orders.
- WhatsApp Messages.
- AI Text.
- AI Images.
- AI Videos.
- Storage.
- Users.
- Branches.
- API Requests.
- Webhooks.
- Campaigns.
- Direct Ordering Page Visits.

## Usage Table

| العميل | Orders | WhatsApp | AI Images | Storage | API | الحالة |
|---|---:|---:|---:|---:|---:|---|
| برجر هاوس | 8,920 | 18,400 | 126 | 12GB | 42k | طبيعي |
| بيتزا روما | 21,400 | 44,000 | 480 | 38GB | 120k | مرتفع |
| سويت بوكس | 62,000 | 91,000 | 820 | 110GB | 440k | Enterprise |
| كافيه لورا | 420 | 300 | 8 | 1GB | 200 | منخفض |

## Usage Alerts

```text
بيتزا روما اقترب من حد AI Images في باقة Pro.
```

```text
كافيه لورا Trial منخفض الاستخدام وقد يحتاج Onboarding.
```

---

## 14. AI Cost Control

### الهدف

مراقبة تكلفة الذكاء الاصطناعي وحماية هامش الساس.

## AI Cost KPIs

```text
AI Cost This Month:
12,460 ريال

AI Revenue / Add-ons:
18,900 ريال

AI Gross Margin:
34٪

Top AI Cost Driver:
Image Generation
```

## AI Cost Table

| العميل | Text Cost | Image Cost | Video Cost | Total AI Cost | Plan Revenue | Risk |
|---|---:|---:|---:|---:|---:|---|
| بيتزا روما | 80 | 420 | 900 | 1,400 | 999 | عالي |
| سويت بوكس | 220 | 760 | 1,800 | 2,780 | مخصص | طبيعي |
| برجر هاوس | 34 | 96 | 0 | 130 | 499 | طبيعي |
| كافيه لورا | 8 | 12 | 0 | 20 | Trial | طبيعي |

## AI Cost Alerts

```text
بيتزا روما يستهلك AI أعلى من قيمة اشتراكه.
اقترح تفعيل AI Video Pack أو ترقية Enterprise.
```

## AI Control Actions

- تقليل حدود AI.
- تفعيل Pay-as-you-go.
- إجبار موافقة قبل فيديو.
- تعطيل AI Video لباقة معينة.
- إرسال Upsell Add-on.
- مراجعة سوء الاستخدام.
- تحديث أسعار Add-ons.

---

## 15. Support Tickets

### الهدف

إدارة الدعم الفني ونجاح العملاء.

## Support KPI

```text
Open Tickets:
43

Critical:
5

Average First Response:
18 دقيقة

SLA Breaches:
3
```

## Tickets Table

| العميل | الموضوع | الأولوية | الحالة | المسؤول | الزمن |
|---|---|---|---|---|---|
| برجر هاوس | WhatsApp Webhook لا يعمل | عالي | مفتوحة | علي | 32 د |
| مذاق الشام | فشل الدفع | عالي | قيد العمل | سارة | 1 س |
| كافيه لورا | يحتاج Onboarding | متوسط | مفتوحة | مريم | 2 س |
| بيتزا روما | AI Cost مرتفع | متوسط | مراجعة | أحمد | 4 س |

## Ticket Actions

- فتح التذكرة.
- تعيين مسؤول.
- تغيير الأولوية.
- الرد.
- إغلاق.
- تحويل لـ Engineering.
- ربط بـ Tenant.
- إنشاء Task داخلي.
- عرض سجل العميل.

---

## 16. Customer Success / Health Score

### الهدف

تحديد العملاء الأقوياء والمعرضين للإلغاء.

## Health Score Factors

- تسجيل الدخول.
- استخدام الميزات.
- عدد الطلبات.
- ربط التكاملات.
- استخدام WhatsApp.
- استخدام Campaign Studio.
- تذاكر الدعم.
- فشل الدفع.
- انخفاض الاستخدام.
- Trial activation.

## Health Scores

| العميل | Health Score | السبب | الإجراء |
|---|---:|---|---|
| بيتزا روما | 92 | استخدام قوي | Upsell |
| برجر هاوس | 84 | مستقر | متابعة |
| كافيه لورا | 38 | Trial منخفض | Onboarding |
| مذاق الشام | 31 | Past Due + دعم | تدخل سريع |

## Churn Risk Signals

- لم يسجل دخول منذ 14 يوم.
- لم يربط واتساب.
- لم يستقبل طلبات.
- أكثر من 3 تذاكر في أسبوع.
- فشل دفع.
- إلغاء بدأ ولم يكتمل.
- استخدام AI بدون نتائج.

## Customer Success Actions

- إرسال رسالة متابعة.
- جدولة مكالمة.
- تمديد Trial.
- فتح Onboarding Checklist.
- إرسال فيديو شرح.
- تقديم Add-on مجاني مؤقتًا.
- Escalate للـ Founder.

---

## 17. Feature Flags

### الهدف

تفعيل أو تعطيل الميزات حسب العملاء أو الباقات.

## Feature Flags Table

| الميزة | الحالة | الباقات | العملاء | Rollout |
|---|---|---|---|---:|
| AI Video Generator | Beta | Pro+ | 12 | 20٪ |
| Loyalty Portal | Beta | Pro | 8 | 15٪ |
| Advanced Inventory Forecast | Off | Enterprise | 2 | 0٪ |
| New Dashboard V2 | On | All | 128 | 100٪ |
| Arabic Voice Agent | Beta | Enterprise | 3 | 5٪ |

## Actions

- إنشاء Feature Flag.
- تفعيل لعميل محدد.
- تفعيل لباقة.
- Rollout تدريجي.
- إيقاف سريع.
- مشاهدة الاستخدام.
- مشاهدة الأخطاء.
- إضافة ملاحظة Release.

## Feature Flag Use Cases

- تجربة ميزة جديدة.
- إتاحة Beta لعملاء محددين.
- إغلاق ميزة تسبب خطأ.
- اختبار سعر Add-on.
- تقسيم A/B.

---

## 18. System Health

### الهدف

مراقبة صحة المنصة تقنيًا.

## Health KPIs

```text
API Status:
Operational

Database:
Operational

Queue:
Delayed 4 min

AI Services:
Degraded

Payments:
Operational

WhatsApp Webhooks:
Partial Issue
```

## System Components

| المكون | الحالة | آخر فحص | ملاحظات |
|---|---|---|---|
| Core API | Operational | الآن | — |
| Database | Operational | الآن | — |
| Background Jobs | Delayed | منذ 2 د | Queue delay |
| AI Image Service | Degraded | منذ 4 د | Slow response |
| WhatsApp Webhooks | Partial | منذ 8 د | Some failures |
| Payments | Operational | الآن | — |
| File Storage | Operational | الآن | — |

## Actions

- فتح Incident.
- إعادة تشغيل Queue.
- عرض Logs.
- إرسال Status Update.
- تعطيل Feature مؤقتًا.
- تصعيد لـ Engineering.

---

## 19. Integrations Monitoring

### الهدف

مراقبة التكاملات على مستوى كل العملاء.

## Integration Health Table

| التكامل | العملاء المتصلون | أخطاء | معدل النجاح | الحالة |
|---|---:|---:|---:|---|
| WhatsApp | 84 | 12 | 96٪ | جيد |
| Meta Ads | 41 | 5 | 94٪ | جيد |
| Moyasar | 28 | 2 | 98٪ | ممتاز |
| Stripe | 12 | 0 | 99٪ | ممتاز |
| POS Sync | 19 | 7 | 88٪ | يحتاج تحسين |
| Snapchat | 23 | 4 | 91٪ | جيد |

## Common Errors

- Token expired.
- Webhook failed.
- Rate limit.
- Invalid credentials.
- Permission revoked.
- Provider downtime.
- Field mapping mismatch.

## Actions

- عرض العملاء المتأثرين.
- إرسال تنبيه جماعي.
- إعادة محاولة Sync.
- تعطيل Integration مؤقتًا.
- فتح دليل إصلاح.
- إنشاء Incident.

---

## 20. Internal Analytics

### الهدف

تحليل استخدام المنتج داخليًا.

## Product Analytics

| الميزة | المستخدمون النشطون | الاستخدام | النمو |
|---|---:|---:|---:|
| Orders Center | 118 | عالي | +12٪ |
| WhatsApp Hub | 84 | عالي | +18٪ |
| Campaign Studio | 46 | متوسط | +22٪ |
| Creative Generator | 39 | متوسط | +31٪ |
| Inventory | 52 | متوسط | +8٪ |
| KDS | 34 | منخفض | +5٪ |
| POS | 22 | منخفض | +4٪ |
| Reports | 101 | عالي | +15٪ |

## Insights

```text
Creative Generator ينمو بسرعة لكنه يحتاج Onboarding لأن 40٪ من المستخدمين يفتحونه ولا يكملون توليد حملة.
```

## Analytics Actions

- إنشاء تجربة Onboarding.
- تفعيل Tooltip.
- إرسال Email تعليمي.
- تحسين UX.
- إنشاء Feature Flag Test.
- مشاركة Insight مع Product Team.

---

## 21. Admin Audit Logs

### الهدف

تسجيل أنشطة فريق الساس الداخلي.

## Admin Logs Table

| الوقت | الأدمن | النشاط | العميل | التأثير |
|---|---|---|---|---|
| 11:20 ص | Super Admin | Impersonated Tenant | برجر هاوس | عالي |
| 10:55 ص | Support | Updated WhatsApp Token | كافيه لورا | متوسط |
| 10:30 ص | Finance | Extended Trial | مذاق الشام | متوسط |
| 09:50 ص | Product | Enabled Feature Flag | بيتزا روما | منخفض |
| 09:10 ص | Admin | Suspended Tenant | عميل قديم | عالي |

## Important Rule

```text
أي دخول أو تعديل على حساب عميل من فريق الساس يجب أن يسجل مع السبب.
```

## Required Admin Reason

```text
سبب الإجراء:
حل تذكرة دعم #SUP-1042
```

---

## 22. Platform Settings

### الهدف

إدارة إعدادات الساس العامة.

## Settings Categories

### General

- اسم المنصة.
- الدومين.
- البريد الرسمي.
- لغة النظام.
- المنطقة الزمنية الافتراضية.

### Billing

- العملة.
- الضرائب.
- فترة السماح.
- سياسات Trial.
- طريقة الفوترة.
- Add-ons.

### AI

- مزودي AI.
- حدود الاستخدام.
- أسعار AI Packs.
- سياسة التوليد.
- Safety rules.

### Security

- 2FA لفريق الساس.
- IP allowlist.
- Admin session timeout.
- Audit retention.
- Tenant impersonation policy.

### Support

- SLA.
- تصنيف التذاكر.
- قنوات الدعم.
- Auto assignment.

### Feature Management

- Beta users.
- Flags.
- Release notes.
- Maintenance mode.

---

## 23. Tenant Impersonation

### الهدف

تمكين الدعم من دخول حساب العميل بأمان لحل المشاكل.

## Impersonation Flow

1. الأدمن يختار Tenant.
2. يكتب سبب الدخول.
3. يحدد مدة الجلسة.
4. النظام يرسل إشعارًا داخليًا.
5. يتم تسجيل كل النشاط.
6. تنتهي الجلسة تلقائيًا.

## Impersonation Warning

```text
أنت على وشك الدخول إلى حساب عميل.
سيتم تسجيل كل نشاطك في Admin Audit Logs.
```

## Allowed Actions أثناء Impersonation

- مشاهدة المشكلة.
- تعديل إعداد مرتبط بالتذكرة.
- اختبار التكامل.
- لا يسمح بتصدير بيانات حساسة إلا بصلاحية خاصة.
- لا يسمح بحذف بيانات بدون موافقة.

---

## 24. Empty States

### لا يوجد Tenants

```text
لا يوجد عملاء بعد.
ابدأ بإضافة أول Tenant أو إنشاء Demo Tenant.
```

### لا توجد تذاكر

```text
لا توجد تذاكر دعم مفتوحة.
كل شيء هادئ الآن.
```

### لا توجد أخطاء نظام

```text
كل مكونات النظام تعمل بشكل طبيعي.
```

---

## 25. Loading States

```text
نحمّل بيانات العملاء...
نحسب MRR...
نراجع تكاليف AI...
نقرأ صحة النظام...
نحمّل تذاكر الدعم...
نراجع التكاملات...
```

---

## 26. Error States

### Failed Tenants Load

```text
تعذر تحميل قائمة العملاء.
يرجى المحاولة مرة أخرى.
```

### Billing Sync Failed

```text
تعذر مزامنة بيانات الفوترة.
قد تكون بعض الأرقام غير محدثة.
```

### AI Cost Load Failed

```text
تعذر تحميل تكاليف AI الحالية.
نعرض آخر بيانات محفوظة.
```

### System Health Failed

```text
تعذر قراءة حالة بعض الخدمات.
يرجى مراجعة Logs.
```

---

## 27. Microcopy مهم

### بجانب Impersonate

```text
استخدم الدخول لحساب العميل فقط عند الحاجة وبسبب واضح.
```

### بجانب AI Cost

```text
راقب تكلفة AI باستمرار حتى لا تستهلك هوامش الاشتراكات.
```

### بجانب Health Score

```text
انخفاض Health Score يعني أن العميل قد يحتاج تدخل Customer Success.
```

### بجانب Feature Flags

```text
استخدم Feature Flags لإطلاق الميزات تدريجيًا وتقليل المخاطر.
```

### بجانب System Health

```text
أي مشكلة في Webhooks أو Queues قد تؤثر على الطلبات والتنبيهات.
```

---

## 28. UX Rules للشاشة

### Rule 1: افصل بين إدارة العميل وإدارة النظام

Tenants شيء، System Health شيء آخر.

### Rule 2: لا تجعل Impersonation سهلًا بلا سبب

يجب كتابة سبب وتسجيل Audit.

### Rule 3: راقب AI Cost بوضوح

AI قد يكون أكبر تكلفة تشغيلية في المنتج.

### Rule 4: Customer Health أهم من عدد العملاء

عميل لا يستخدم المنتج = Churn قادم.

### Rule 5: Feature Flags ضرورية

لا تطلق كل ميزة لكل العملاء دفعة واحدة.

---

## 29. UI/Visual Direction

الإحساس المطلوب:

```text
لوحة قيادة داخلية قوية لمالك SaaS محترف
```

وليس:

```text
جدول عملاء بسيط بدون تحكم حقيقي
```

الأسلوب:

- Executive SaaS admin dashboard.
- Dense but organized.
- KPI cards.
- Tenant table.
- Drawers for details.
- Health badges.
- Cost monitoring.
- Support queue.
- Feature flag controls.
- System status panels.
- Arabic RTL with technical English labels where useful.

---

## 30. بيانات تجريبية للشاشة

```text
Active Tenants: 128
MRR: 74,820 SAR
ARR: 897,840 SAR
Trials: 34
Churn Risk: 11
Failed Payments: 7
AI Cost: 12,460 SAR
Gross Margin: 72%
Open Tickets: 43
Critical Tickets: 5
System Status: Partial Issues
```

---

## 31. Flow من هذه الشاشة إلى شاشات أخرى

### Flow 1: Tenant Support

1. Support يرى تذكرة WhatsApp.
2. يفتح Tenant Detail.
3. يدخل Impersonation بسبب التذكرة.
4. يختبر Webhook.
5. يسجل الحل.

### Flow 2: AI Cost Risk

1. النظام يكتشف عميل AI Cost أعلى من الاشتراك.
2. يظهر Alert.
3. Customer Success يرسل Upsell.
4. يتم تفعيل AI Add-on.

### Flow 3: Churn Risk

1. Health Score منخفض.
2. يتم إنشاء مهمة متابعة.
3. يتم جدولة Onboarding.
4. يتحسن الاستخدام.

### Flow 4: Feature Rollout

1. Product يفعل ميزة Beta لـ 10٪ من العملاء.
2. يراقب الأخطاء والاستخدام.
3. يزيد Rollout تدريجيًا.
4. يطلقها لكل العملاء.

---

## 32. Backend Logic المطلوب

## Tenant Health Score

```text
Tenant Health =
Login Frequency
+ Feature Usage
+ Orders Volume
+ Integration Setup
+ Support Tickets
+ Payment Status
+ Usage Trend
```

## AI Cost Risk

```text
AI Cost Risk =
Tenant AI Cost
- Tenant Subscription Revenue
+ Add-on Revenue
```

## MRR

```text
MRR =
Active Paid Subscriptions
+ Recurring Add-ons
- Discounts
```

## Feature Flag Evaluation

```text
Feature Enabled =
Tenant ID
+ Plan
+ Rollout Percentage
+ Beta Group
+ Override Rules
```

## System Health

```text
System Health =
Service Status
+ Queue Delay
+ Error Rate
+ Provider Status
+ Incident State
```

---

## 33. Components Needed

- SuperAdminHeader
- SaaSBusinessOverview
- TenantsTable
- TenantDetailDrawer
- TenantHealthBadge
- PlansSubscriptionsPanel
- BillingPaymentsTable
- UsageMonitoringTable
- AICostControlPanel
- SupportTicketsQueue
- CustomerSuccessHealthPanel
- FeatureFlagsTable
- SystemHealthPanel
- IntegrationsMonitoringPanel
- InternalAnalyticsPanel
- AdminAuditLogsTable
- PlatformSettingsPanel
- TenantImpersonationModal

---

## 34. Permissions

### Founder

كل الصلاحيات.

### Super Admin

إدارة كل العملاء والنظام مع Audit.

### Support

قراءة العملاء والدخول المحدود لحل التذاكر.

### Customer Success

Health Score، Onboarding، Notes، متابعة العملاء.

### Finance

Billing، Payments، Invoices، MRR.

### Product

Feature Flags، Analytics، Usage.

### Engineering

System Health، Logs، Integrations، Incidents.

### Sales

Tenants، Trials، Plans، Demo فقط.

---

## 35. Investor Demo Notes

هذه الشاشة تثبت أن المنتج ليس فقط مطعم SaaS، بل منصة قابلة للإدارة والتوسع.

## لحظة الإبهار

اعرض:

```text
128 عميل نشط
→ MRR واضح
→ AI Cost مراقب
→ Churn Risk معروف
→ Feature Flags موجودة
→ System Health مراقب
→ Support مرتبط بالعملاء
→ كل دخول عميل مسجل Audit
```

ثم قل:

> هذه ليست لوحة عميل فقط؛ هذه بنية SaaS حقيقية قابلة للتشغيل والنمو والإدارة من الداخل.

---

## 36. Prompt جاهز لتصميم الشاشة في Claude / UI Tool

```text
You are a world-class SaaS admin dashboard UX designer designing an Arabic RTL Super Admin control panel for an AI-powered restaurant SaaS platform.

Design the "Admin / Super Admin SaaS Control Panel" screen for RestoMind AI.

The purpose:
Help the SaaS owner and internal teams manage tenants, subscriptions, billing, usage, AI costs, support, customer health, feature flags, system health, integrations, internal analytics, audit logs, and platform settings.

Required sections:
1. Super Admin Header:
Actions: add tenant, search restaurant, critical tickets, system health, revenue report, feature flags.

2. SaaS Business Overview:
Active tenants 128, MRR 74,820 SAR, ARR 897,840 SAR, trials 34, churn risk 11, failed payments 7, AI cost 12,460 SAR, gross margin 72%.

3. Tenants Management:
Tenant table with restaurant, plan, status, branches, usage, health, MRR, last activity, actions.

4. Tenant Detail Drawer:
Overview, subscription, usage, AI costs, support, integrations, users, audit logs, feature flags, notes.

5. Plans & Subscriptions:
Plan table: Starter, Growth, Pro, Enterprise with customers, MRR, limits.

6. Billing & Payments:
Paid, pending, failed invoices, payment table, retry, payment link, manual invoice.

7. Usage Monitoring:
Orders, WhatsApp, AI text, AI images, AI videos, storage, users, branches, API requests.

8. AI Cost Control:
AI cost by tenant, revenue vs cost, risk alerts, controls.

9. Support Tickets:
Open, critical, SLA, ticket queue, assignment, escalation.

10. Customer Success / Health Score:
Health score table, churn risk signals, onboarding actions.

11. Feature Flags:
Flags table, rollout, beta users, plan access, usage, errors, kill switch.

12. System Health:
API, database, queue, AI services, payments, WhatsApp webhooks, storage.

13. Integrations Monitoring:
WhatsApp, Meta, Moyasar, Stripe, POS Sync, Snapchat health across tenants.

14. Internal Analytics:
Feature usage, growth, drop-off insights.

15. Admin Audit Logs:
Internal admin actions, impersonation logs, required reason.

16. Platform Settings:
General, billing, AI, security, support, feature management.

17. Tenant Impersonation:
Secure flow with reason, duration, audit logging, restricted actions.

UI requirements:
- Arabic RTL
- Executive SaaS admin dashboard
- Dense but organized
- KPI cards
- Tenant table with drawer
- Health badges
- AI cost monitoring
- Support queue
- Feature flag controls
- System health panels
```

---

## 37. Prompt جاهز للبرمجة في Cursor / Claude Code

```text
Build a production-ready Arabic RTL "Admin / Super Admin SaaS Control Panel" screen for RestoMind AI, an AI-powered restaurant SaaS platform.

Tech assumptions:
- Next.js / React
- Tailwind CSS
- Mock data only
- Arabic RTL
- Desktop-first internal admin dashboard

Page goal:
Internal SaaS team can manage tenants, billing, usage, AI costs, support tickets, customer health, feature flags, system health, integrations, analytics, audit logs, platform settings, and secure tenant impersonation.

Required components:

1. SuperAdminHeader:
Title: لوحة تحكم مالك الساس
Buttons:
إضافة Tenant جديد، البحث عن مطعم، التذاكر الحرجة، صحة النظام، تقرير الإيرادات، Feature Flags.

2. SaaSBusinessOverview:
Cards:
Active Tenants 128
MRR 74,820 SAR
ARR 897,840 SAR
Trials 34
Churn Risk 11
Failed Payments 7
AI Cost 12,460 SAR
Gross Margin 72%

3. TenantsTable:
Rows:
برجر هاوس Growth Active 3 branches health good MRR 499
بيتزا روما Pro Active 8 branches health excellent MRR 999
كافيه لورا Starter Trial health weak
مذاق الشام Growth Past Due health risk
سويت بوكس Enterprise Active 22 branches.
Actions: open, impersonate, change plan, suspend, extend trial, invoice, support.

4. TenantDetailDrawer:
Show tenant profile, metrics, tabs, admin notes.

5. PlansSubscriptionsPanel:
Plans table Starter, Growth, Pro, Enterprise with customers, MRR, average usage.

6. BillingPaymentsTable:
Invoices paid/pending/failed, retry payment, send payment link, manual invoice.

7. UsageMonitoringTable:
Orders, WhatsApp, AI Images, Storage, API usage and status.

8. AICostControlPanel:
AI cost KPIs, tenant cost table, risk alerts, controls.

9. SupportTicketsQueue:
Open tickets 43, critical 5, SLA breaches 3, tickets table.

10. CustomerSuccessHealthPanel:
Health score table and churn risk signals.

11. FeatureFlagsTable:
AI Video Generator, Loyalty Portal, Advanced Inventory Forecast, New Dashboard V2, Arabic Voice Agent.
Rollout and controls.

12. SystemHealthPanel:
Core API, Database, Background Jobs, AI Image Service, WhatsApp Webhooks, Payments, File Storage.

13. IntegrationsMonitoringPanel:
WhatsApp, Meta Ads, Moyasar, Stripe, POS Sync, Snapchat health.

14. InternalAnalyticsPanel:
Feature usage table and insights.

15. AdminAuditLogsTable:
Impersonated tenant, updated token, extended trial, enabled feature flag, suspended tenant.

16. PlatformSettingsPanel:
General, billing, AI, security, support, feature management.

17. TenantImpersonationModal:
Reason required, duration, audit warning, restricted actions.

Design requirements:
- Arabic RTL
- Internal admin dashboard
- Dense but readable
- KPI cards and tables
- Drawers/modals
- Health/risk badges
- Use reusable components:
SuperAdminHeader, SaaSBusinessOverview, TenantsTable, TenantDetailDrawer, TenantHealthBadge, PlansSubscriptionsPanel, BillingPaymentsTable, UsageMonitoringTable, AICostControlPanel, SupportTicketsQueue, CustomerSuccessHealthPanel, FeatureFlagsTable, SystemHealthPanel, IntegrationsMonitoringPanel, InternalAnalyticsPanel, AdminAuditLogsTable, PlatformSettingsPanel, TenantImpersonationModal.
```

---

## 38. ملخص الشاشة في سطر واحد

**Admin / Super Admin SaaS Control Panel هي لوحة القيادة الداخلية لمالك الساس لإدارة العملاء والباقات والفوترة والاستخدام وتكاليف AI والدعم وصحة النظام والنمو.**
