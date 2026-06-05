# Screen 34 — Security, Privacy & Compliance Center  
## مركز الأمان والخصوصية والامتثال

---

## 1. الهدف من الشاشة

هذه الشاشة هي مركز التحكم في أمان حساب المطعم داخل الساس.

هدفها أن يستطيع صاحب المطعم أو الأدمن:

> إدارة الأدوار والصلاحيات  
> حماية الحسابات الحساسة  
> متابعة سجلات الدخول والتعديلات  
> تفعيل المصادقة الثنائية  
> إدارة الجلسات النشطة  
> حماية مفاتيح API  
> مراجعة سجلات التدقيق Audit Logs  
> التحكم في تصدير وحذف البيانات  
> إدارة خصوصية العملاء  
> متابعة سياسات الاحتفاظ بالبيانات  
> مراقبة النشاطات المشبوهة  
> تجهيز النظام لمتطلبات الامتثال  

هذه الشاشة ليست مجرد صفحة إعدادات، بل هي:

# **Security & Trust Control Center**

أي مركز الثقة والأمان داخل النظام.

---

## 2. لماذا هذه الشاشة مهمة؟

RestoMind AI يحتوي على بيانات حساسة جدًا:

- بيانات العملاء.
- أرقام الجوال.
- محادثات واتساب.
- الطلبات.
- المدفوعات.
- تقارير المبيعات.
- صافي الربح.
- الموظفين.
- الشفتات.
- API Keys.
- تكاملات الإعلانات والدفع.
- صلاحيات الفروع.

أي خطأ في الصلاحيات أو الأمان قد يؤدي إلى:

- تسريب بيانات العملاء.
- تعديل أسعار أو خصومات بدون إذن.
- حذف طلبات أو منتجات.
- سرقة API Keys.
- دخول موظف سابق للنظام.
- تصدير بيانات حساسة.
- مشاكل قانونية أو ثقة مع العميل.

لذلك هذه الشاشة تعطي صاحب المطعم شعورًا أن النظام:

```text
آمن
منظم
قابل للمراجعة
وقابل للتحكم
```

---

## 3. المستخدمون المستهدفون

### 1. Owner / صاحب المطعم

يريد التحكم الكامل في الأمان والصلاحيات.

### 2. Admin

يدير المستخدمين والأدوار والجلسات.

### 3. Accountant

يحتاج صلاحيات مالية محددة.

### 4. Branch Manager

يرى صلاحيات فرعه فقط.

### 5. Marketing Manager

يرى الحملات والعملاء بدون بيانات مالية حساسة.

### 6. Developer

يدير API Keys وWebhooks حسب الصلاحية.

### 7. Super Admin

يراقب الأمان على مستوى الساس بالكامل.

---

## 4. الفكرة النفسية للشاشة

الأمان غالبًا يبدو مخيفًا أو تقنيًا.

لكن صاحب المطعم يريد إجابات بسيطة:

- من يستطيع رؤية المبيعات؟
- من يستطيع عمل خصم؟
- من يستطيع حذف طلب؟
- هل موظف سابق ما زال يدخل؟
- هل أحد صدّر بيانات العملاء؟
- هل API Keys آمنة؟
- هل في محاولة دخول غريبة؟
- هل بيانات العملاء قابلة للحذف أو التصدير؟

لذلك الشاشة يجب أن تكون:

# **واضحة، قابلة للتصرف، ولا تستخدم لغة تقنية معقدة بدون شرح.**

---

## 5. الوعد داخل الشاشة

### الجملة الأساسية

**احمِ بيانات مطعمك، موظفيك، وعملاءك من مكان واحد.**

### جملة داعمة

**أدر الصلاحيات، راقب النشاطات، فعّل الحماية، وتحكم في الخصوصية وسجلات التدقيق والـ API Security بسهولة.**

---

## 6. Layout العام للشاشة

تقسم الشاشة إلى 14 منطقة رئيسية:

1. **Security Header**
2. **Security Health Score**
3. **Roles & Permissions**
4. **User Access Management**
5. **Two-Factor Authentication**
6. **Sessions & Devices**
7. **Audit Logs**
8. **Data Privacy Center**
9. **Customer Data Controls**
10. **API Security**
11. **Integration Security**
12. **Data Export / Delete Requests**
13. **Security Alerts**
14. **Compliance & Policies**

---

## 7. Security Header

### الهدف

إظهار ملخص الأمان والوصول للإجراءات المهمة.

## Header Example

```text
Security, Privacy & Compliance Center
مركز الأمان والخصوصية والامتثال

تحكم في صلاحيات المستخدمين، الجلسات، سجلات التدقيق، الخصوصية، وحماية مفاتيح التكامل.
```

## Top Actions

```text
إضافة دور جديد
مراجعة الصلاحيات
تفعيل 2FA
عرض Audit Logs
إدارة API Keys
تصدير تقرير أمان
```

## Quick Status

```text
Security Score: 84 / 100
2FA: مفعّل للمديرين فقط
Users: 48
Active Sessions: 63
High Risk Alerts: 2
Last Security Review: منذ 12 يوم
```

---

## 8. Security Health Score

### الهدف

إعطاء صاحب المطعم مؤشر سريع عن قوة الأمان.

## Score Card

```text
درجة الأمان
84 / 100

الحالة:
جيد، لكن يحتاج تحسين
```

## Score Factors

| العامل | الحالة | التأثير |
|---|---|---|
| 2FA للمديرين | مفعّل | قوي |
| صلاحيات المستخدمين | تحتاج مراجعة | متوسط |
| API Keys | مفتاح قديم يحتاج تدوير | عالي |
| جلسات نشطة | يوجد أجهزة قديمة | متوسط |
| Audit Logs | مفعلة | قوي |
| Export Controls | مفعلة | قوي |
| موظفون غير نشطين | 5 مستخدمين | متوسط |

## Recommended Fixes

```text
لرفع درجة الأمان إلى 95:
1. فعّل 2FA لكل المدراء والمحاسبين.
2. ألغِ جلسات الأجهزة القديمة.
3. دوّر API Key المستخدم منذ أكثر من 90 يوم.
4. راجع المستخدمين غير النشطين.
```

## CTA

```text
تنفيذ التوصيات
```

---

## 9. Roles & Permissions

### الهدف

إنشاء وإدارة الأدوار داخل المطعم.

## Default Roles

| الدور | الوصف |
|---|---|
| Owner | كل الصلاحيات |
| Admin | إدارة النظام والمستخدمين |
| Branch Manager | إدارة فرع محدد |
| Accountant | المالية والفواتير والمدفوعات |
| Marketing Manager | الحملات والعملاء والكريتف |
| Order Agent | الطلبات وواتساب |
| Kitchen Staff | شاشة المطبخ فقط |
| Driver | توصيلاته فقط |
| Inventory Manager | المخزون والمشتريات |
| Developer | API وWebhooks فقط |

## Permission Groups

### Orders

- عرض الطلبات.
- إنشاء طلب.
- تعديل طلب.
- إلغاء طلب.
- حذف طلب.
- Refund.
- عرض كل الفروع.
- عرض فرع محدد فقط.

### Finance

- عرض المبيعات.
- عرض الربح.
- عرض المدفوعات.
- تصدير التقارير المالية.
- اعتماد Refund.
- تعديل تكلفة منتج.
- إغلاق شفت.

### Customers

- عرض العملاء.
- تعديل عميل.
- تصدير العملاء.
- حذف عميل.
- عرض أرقام الجوال.
- إرسال حملات واتساب.

### Marketing

- إنشاء حملة.
- الموافقة على حملة.
- إطلاق حملة.
- ربط حسابات إعلانية.
- عرض Performance.
- إنشاء كريتف AI.

### Inventory

- عرض المخزون.
- تعديل كمية.
- إنشاء أمر شراء.
- اعتماد أمر شراء.
- تسجيل هالك.
- تعديل تكلفة مادة.

### Settings

- تعديل إعدادات المطعم.
- إدارة الفروع.
- إدارة المستخدمين.
- إدارة التكاملات.
- إدارة الفوترة.
- إدارة الأمان.

### Developer

- إنشاء API Key.
- إدارة Webhooks.
- قراءة Logs.
- إدارة Sandbox.
- عرض Documentation.

## Permission Matrix Example

| الصلاحية | Owner | Admin | Manager | Accountant | Marketing | Driver |
|---|---|---|---|---|---|---|
| View Sales | نعم | نعم | فرعه فقط | نعم | لا | لا |
| Refund | نعم | نعم | بموافقة | نعم | لا | لا |
| Export Customers | نعم | بإذن | لا | لا | بإذن | لا |
| Manage API Keys | نعم | لا | لا | لا | لا | لا |
| Update Delivery Status | لا | لا | لا | لا | لا | توصيلاته فقط |

---

## 10. User Access Management

### الهدف

إدارة المستخدمين والوصول.

## Users Table

| المستخدم | الدور | الفرع | الحالة | آخر دخول | 2FA |
|---|---|---|---|---|---|
| أحمد | Owner | كل الفروع | نشط | منذ 5 د | مفعل |
| سارة | Cashier | الرياض | نشط | منذ 20 د | غير مفعل |
| خالد | Driver | النرجس | نشط | منذ 1 س | غير مطلوب |
| فهد | Accountant | كل الفروع | نشط | أمس | مفعل |
| مريم | Marketing | كل الفروع | نشط | منذ 2 س | مفعل |
| ناصر | Branch Manager | جدة | غير نشط | منذ 45 يوم | غير مفعل |

## User Actions

- دعوة مستخدم.
- تعديل الدور.
- تغيير الفرع.
- تعطيل المستخدم.
- إعادة تعيين كلمة المرور.
- فرض 2FA.
- إنهاء الجلسات.
- عرض نشاط المستخدم.
- حذف المستخدم.
- نقل ملكية.

## Inactive Users Alert

```text
يوجد 5 مستخدمين لم يدخلوا النظام منذ أكثر من 30 يوم.
راجعهم أو عطّل حساباتهم.
```

## Invite User Flow

```text
البريد / رقم الجوال
الدور
الفرع
الصلاحيات الإضافية
هل يتطلب 2FA؟
إرسال الدعوة
```

---

## 11. Two-Factor Authentication

### الهدف

زيادة حماية الحسابات الحساسة.

## 2FA Status

```text
2FA Policy:
مفعّل إجباريًا لـ Owner, Admin, Accountant
اختياري لباقي الأدوار
```

## 2FA Methods

- Authenticator App.
- SMS OTP.
- Email OTP.
- Backup Codes.
- Passkeys لاحقًا.

## Policy Options

```text
إجبار 2FA على:
- Owner
- Admin
- Accountant
- Marketing Manager
- Developer
- كل المستخدمين
```

## User 2FA Table

| المستخدم | الدور | 2FA | آخر تحقق |
|---|---|---|---|
| أحمد | Owner | مفعل | اليوم |
| فهد | Accountant | مفعل | أمس |
| مريم | Marketing | مفعل | اليوم |
| سارة | Cashier | غير مفعل | — |

## Recovery Options

- إنشاء Backup Codes.
- Reset 2FA.
- طلب تحقق من Owner.
- تعطيل مؤقت بصلاحية عالية.

## Warning

```text
تعطيل 2FA لمستخدم مدير يقلل درجة الأمان وقد يزيد مخاطر الدخول غير المصرح.
```

---

## 12. Sessions & Devices

### الهدف

مراقبة الأجهزة والجلسات النشطة.

## Sessions Table

| المستخدم | الجهاز | الموقع التقريبي | آخر نشاط | الحالة |
|---|---|---|---|---|
| أحمد | Chrome / Mac | الرياض | الآن | نشط |
| فهد | Safari / iPhone | جدة | منذ 2 س | نشط |
| سارة | POS Tablet | الرياض | منذ 15 د | نشط |
| ناصر | Chrome / Windows | غير معروف | منذ 45 يوم | قديم |

## Actions

- إنهاء جلسة.
- إنهاء كل الجلسات.
- حظر جهاز.
- تعليم كموثوق.
- طلب تسجيل دخول جديد.
- عرض تفاصيل الجلسة.

## Suspicious Session Alert

```text
تم تسجيل دخول من جهاز جديد وموقع غير معتاد.
```

## Device Trust

- موثوق.
- جديد.
- قديم.
- محظور.
- يحتاج تحقق.

---

## 13. Audit Logs

### الهدف

سجل كامل لكل نشاط حساس.

## Log Types

- تسجيل دخول.
- فشل تسجيل دخول.
- تعديل صلاحية.
- إنشاء مستخدم.
- تعطيل مستخدم.
- تصدير بيانات.
- حذف بيانات.
- تعديل سعر.
- إضافة خصم.
- Refund.
- إنشاء API Key.
- حذف Webhook.
- تغيير إعدادات الدفع.
- تحديث تكامل.
- تشغيل حملة.
- إرسال واتساب جماعي.

## Audit Logs Table

| الوقت | المستخدم | النشاط | الوحدة | التأثير |
|---|---|---|---|---|
| 10:42 ص | فهد | Refund approved | Payments | عالي |
| 10:20 ص | مريم | Campaign launched | Campaigns | متوسط |
| 09:55 ص | أحمد | API Key created | Developer | عالي |
| 09:40 ص | سارة | Order cancelled | Orders | منخفض |
| 09:10 ص | Admin | Export customers | CRM | عالي |

## Filters

- المستخدم.
- الدور.
- الوحدة.
- التأثير.
- التاريخ.
- الفرع.
- نوع النشاط.
- نجاح / فشل.
- IP / Device.

## Log Detail

```text
النشاط:
Export Customers

المستخدم:
مريم

الوقت:
1 يونيو 2026 — 09:10 ص

عدد السجلات:
2,840 عميل

السبب:
حملة واتساب نهاية الأسبوع

الحالة:
تمت الموافقة
```

---

## 14. Data Privacy Center

### الهدف

إدارة خصوصية بيانات العملاء والمطعم.

## Privacy Areas

### Customer Data

- الاسم.
- الجوال.
- البريد.
- العنوان.
- الطلبات.
- التفضيلات.
- المحادثات.
- Tags.
- سجل الحملات.

### Business Data

- المبيعات.
- الربح.
- الفواتير.
- المخزون.
- الموردين.
- الموظفين.
- API Logs.

## Privacy Settings

- إخفاء أرقام الجوال عن أدوار معينة.
- منع تصدير العملاء إلا بموافقة.
- تحديد مدة الاحتفاظ بالمحادثات.
- إخفاء الربح عن غير المصرح.
- إخفاء بيانات الدفع.
- تقييد وصول الفروع.
- تسجيل أي Export في Audit Log.

## Example

```text
Order Agent يمكنه رؤية آخر 4 أرقام فقط من رقم العميل.
Marketing Manager يحتاج موافقة لتصدير أكثر من 500 عميل.
```

---

## 15. Customer Data Controls

### الهدف

التحكم في بيانات العملاء حسب طلبات الخصوصية.

## Customer Privacy Actions

- Search Customer Data.
- Export Customer Data.
- Delete Customer Data.
- Anonymize Customer.
- Stop Marketing Messages.
- Update Consent.
- View Consent History.

## Customer Data Request Example

```text
رقم العميل:
+9665xxxxxxx

الإجراء:
تصدير بيانات العميل

السبب:
طلب من العميل
```

## Consent Management

| نوع الموافقة | الحالة | المصدر | التاريخ |
|---|---|---|---|
| WhatsApp Marketing | موافق | صفحة الطلب | 12 مايو |
| Email Marketing | غير موافق | — | — |
| Order Updates | موافق | افتراضي | 12 مايو |

## Opt-out

```text
إذا طلب العميل إيقاف الرسائل، يتم منعه من الحملات التسويقية مع استمرار رسائل الطلبات الضرورية.
```

---

## 16. API Security

### الهدف

حماية مفاتيح API وDeveloper Access.

## API Security Summary

```text
API Keys النشطة:
4

Production Keys:
2

Sandbox Keys:
2

Keys تحتاج تدوير:
1
```

## API Keys Table

| الاسم | البيئة | الصلاحيات | آخر استخدام | الحالة |
|---|---|---|---|---|
| Website API | Production | Orders Write | منذ 3 د | نشط |
| POS Sync | Production | Orders + Products | منذ 12 د | يحتاج تدوير |
| Dev Sandbox | Sandbox | Test Only | أمس | نشط |

## API Actions

- إنشاء Key.
- تدوير Key.
- تعطيل Key.
- حذف Key.
- تعديل الصلاحيات.
- تقييد IP.
- عرض آخر استخدام.
- عرض Logs.

## API Security Rules

- إخفاء Secret بعد الإنشاء.
- لا يمكن مشاهدة المفتاح مرة أخرى.
- تدوير دوري كل 90 يوم.
- تحديد Scope.
- تحديد IP Allowlist.
- Rate Limits.
- Webhook Signature Verification.

## API Warning

```text
هذا المفتاح لم يتم تدويره منذ 126 يومًا.
ننصح بتدويره لتقليل المخاطر.
```

---

## 17. Integration Security

### الهدف

تأمين التكاملات الخارجية.

## Integration Risks

- Meta Token expired.
- WhatsApp Token واسع الصلاحيات.
- Payment Webhook Secret غير محدث.
- POS Integration بدون IP restriction.
- Snapchat Ads access لشخص سابق.
- Webhook endpoint لا يستخدم Secret.

## Integration Security Table

| التكامل | الحالة | الخطر | الإجراء |
|---|---|---|---|
| WhatsApp | متصل | Token طويل المدة | مراجعة |
| Moyasar | متصل | Webhook Secret OK | آمن |
| Meta Ads | يحتاج إعادة ربط | Token expired | إعادة ربط |
| POS Sync | متصل | IP غير مقيد | تقييد IP |

## Actions

- إعادة الربط.
- تدوير Secret.
- تقييد IP.
- اختبار Webhook Signature.
- إلغاء صلاحية.
- عرض Audit.

---

## 18. Data Export / Delete Requests

### الهدف

إدارة طلبات تصدير أو حذف البيانات.

## Export Types

- Customers.
- Orders.
- Reports.
- Invoices.
- Products.
- Inventory.
- Audit Logs.
- Full Account Export.

## Export Approval Rules

| نوع التصدير | يحتاج موافقة؟ |
|---|---|
| تقرير مبيعات بسيط | لا حسب الدور |
| بيانات العملاء | نعم |
| كل الطلبات | نعم |
| بيانات مالية كاملة | نعم |
| Audit Logs | Owner فقط |

## Export Request Example

```text
طلب تصدير:
Customers CRM

عدد السجلات:
18,400

بواسطة:
Marketing Manager

الحالة:
بانتظار موافقة Owner
```

## Delete Request Types

- حذف عميل.
- حذف مستخدم.
- حذف بيانات فرع.
- حذف حساب كامل.
- إخفاء بيانات عميل.
- Anonymize.

## Safety

```text
حذف البيانات قد يؤثر على التقارير والـ AI.
يمكن استخدام إخفاء الهوية بدل الحذف الكامل في بعض الحالات.
```

---

## 19. Security Alerts

### الهدف

التنبيه عند وجود خطر.

## Alert Types

- Login من جهاز جديد.
- محاولات دخول فاشلة كثيرة.
- Export كبير لبيانات العملاء.
- API Key قديم.
- Webhook فشل عدة مرات.
- صلاحيات عالية لمستخدم جديد.
- 2FA غير مفعل لمستخدم حساس.
- موظف غير نشط ما زال لديه صلاحية.
- تكامل يحتاج إعادة ربط.
- Refund كبير.
- خصم كبير غير معتاد.

## Alert Example

```text
تنبيه عالي:
تم تصدير 2,840 عميل بواسطة Marketing Manager.

الإجراء المطلوب:
مراجعة السبب أو إلغاء الصلاحية.
```

## Alert Actions

- مراجعة.
- تجاهل.
- إغلاق.
- تعليق المستخدم.
- إنهاء الجلسات.
- طلب 2FA.
- فتح Audit Log.
- إرسال للمالك.

---

## 20. Compliance & Policies

### الهدف

تجهيز النظام لسياسات الخصوصية والامتثال.

## Policy Areas

- Privacy Policy.
- Terms of Service.
- Data Processing Agreement.
- Cookie Policy.
- Data Retention Policy.
- Incident Response Policy.
- Backup Policy.
- Access Control Policy.
- AI Usage Policy.
- Marketing Consent Policy.

## Compliance Checklist

| البند | الحالة |
|---|---|
| سياسة الخصوصية مفعلة | مكتمل |
| شروط الخدمة | مكتمل |
| سجل الموافقات | مكتمل |
| Audit Logs | مكتمل |
| Data Export Process | مكتمل |
| Data Delete Process | يحتاج مراجعة |
| 2FA للمديرين | مكتمل |
| API Key Rotation | يحتاج تحسين |
| Backup Policy | مكتمل |

## Compliance Report

```text
تقرير الامتثال
آخر تحديث: 1 يونيو 2026
الحالة العامة: جيد
```

## Actions

- تحميل تقرير.
- تحديث سياسة.
- إضافة رابط سياسة.
- مراجعة الموافقات.
- تصدير Audit.
- طلب مراجعة قانونية.

---

## 21. Backup & Recovery

### الهدف

إظهار سياسات النسخ الاحتياطي والاسترجاع.

## Backup Status

```text
آخر نسخة احتياطية:
اليوم 03:00 ص

الحالة:
ناجحة

الاحتفاظ:
30 يوم

التشفير:
مفعل
```

## Recovery Options

- استرجاع سجل محذوف.
- استرجاع Import.
- استرجاع إعدادات.
- طلب Backup كامل.
- Restore Point قبل تغييرات كبيرة.

## Restore Point Example

```text
تم إنشاء نقطة استرجاع قبل استيراد المنتجات في 1 يونيو 2026.
```

---

## 22. AI Security & Data Usage

### الهدف

توضيح كيف يستخدم AI بيانات المطعم.

## AI Data Usage Settings

- السماح لـ AI بتحليل الطلبات.
- السماح لـ AI بتحليل العملاء.
- السماح لـ AI بتحليل المحادثات.
- السماح باستخدام بيانات مجهولة لتحسين النموذج.
- منع AI من الوصول للبيانات المالية الحساسة.
- إخفاء بيانات العملاء قبل إرسالها لموديلات خارجية.

## AI Privacy Options

```text
Mask Customer Phone Numbers before AI Processing
```

```text
Do not use customer names in generated prompts
```

```text
Restrict AI access to financial profit reports
```

## AI Data Notice

```text
نستخدم بيانات مطعمك لتوليد توصيات داخل حسابك فقط حسب إعدادات الخصوصية والصلاحيات.
```

---

## 23. Empty States

### لا توجد تنبيهات أمنية

```text
لا توجد تنبيهات أمنية حاليًا.
كل شيء مستقر.
```

### لا توجد Audit Logs

```text
لا توجد سجلات حتى الآن.
ستظهر الأنشطة المهمة هنا.
```

### لا توجد API Keys

```text
لم يتم إنشاء أي API Keys بعد.
أنشئ مفتاحًا فقط إذا كنت تحتاج ربطًا تقنيًا.
```

---

## 24. Loading States

```text
نراجع إعدادات الأمان...
نحمّل سجلات التدقيق...
نراجع الجلسات...
نحسب درجة الأمان...
نقرأ سياسات الخصوصية...
نراجع API Keys...
```

---

## 25. Error States

### Failed Logs

```text
تعذر تحميل سجلات التدقيق.
يرجى المحاولة مرة أخرى.
```

### Permission Denied

```text
لا تملك صلاحية الوصول إلى إعدادات الأمان.
```

### 2FA Setup Failed

```text
تعذر تفعيل المصادقة الثنائية.
تحقق من الكود وحاول مرة أخرى.
```

### API Key Rotation Failed

```text
تعذر تدوير API Key الآن.
لم يتم تغيير المفتاح الحالي.
```

### Export Blocked

```text
تم منع التصدير لأن الطلب يحتاج موافقة Owner.
```

---

## 26. Microcopy مهم

### بجانب الصلاحيات

```text
أعطِ كل مستخدم أقل صلاحية يحتاجها لتنفيذ عمله فقط.
```

### بجانب Audit Logs

```text
سجلات التدقيق تساعدك على معرفة من فعل ماذا ومتى.
```

### بجانب API Keys

```text
عامل مفاتيح API مثل كلمات المرور. لا تشاركها إلا مع مطور موثوق.
```

### بجانب Export

```text
تصدير بيانات العملاء نشاط حساس ويتم تسجيله دائمًا.
```

### بجانب AI Privacy

```text
يمكنك التحكم في نوع البيانات التي يستخدمها AI داخل حسابك.
```

---

## 27. UX Rules للشاشة

### Rule 1: اجعل الأمان مفهومًا

لا تستخدم مصطلحات تقنية بدون شرح.

### Rule 2: الصلاحيات يجب أن تكون دقيقة

كل دور يرى ما يحتاجه فقط.

### Rule 3: سجلات التدقيق لا تُحذف بسهولة

Audit Logs عنصر ثقة.

### Rule 4: حماية API Keys أولوية

لا تعرض الأسرار كاملة بعد الإنشاء.

### Rule 5: الخصوصية مرتبطة بالثقة

اجعل تصدير وحذف البيانات واضحًا ومراقبًا.

---

## 28. UI/Visual Direction

الإحساس المطلوب:

```text
مركز أمان احترافي يعطي ثقة وتحكم كامل
```

وليس:

```text
صفحة إعدادات مخيفة أو تقنية جدًا
```

الأسلوب:

- Clean security dashboard.
- Risk score.
- Permission matrix.
- Audit log table.
- Alert cards.
- Session cards.
- API security cards.
- Privacy controls.
- Compliance checklist.
- Arabic RTL SaaS style.
- ألوان واضحة للمخاطر: منخفض / متوسط / عالي.

---

## 29. بيانات تجريبية للشاشة

```text
Security Score: 84/100
Users: 48
Active Sessions: 63
High Risk Alerts: 2
API Keys: 4
Keys Need Rotation: 1
Inactive Users: 5
2FA Enforced Roles: Owner, Admin, Accountant
Last Security Review: 12 days ago
```

## Sample Alerts

```text
API Key لم يتم تدويره منذ 126 يومًا.
```

```text
تم تصدير 2,840 عميل بواسطة Marketing Manager.
```

---

## 30. Flow من هذه الشاشة إلى شاشات أخرى

### Flow 1: Role Permissions

1. Owner يفتح Roles.
2. يراجع Marketing Manager.
3. يمنع Export Customers.
4. يتم تسجيل التعديل في Audit Logs.

### Flow 2: Suspicious Export

1. النظام يكتشف تصدير عملاء كبير.
2. يظهر Security Alert.
3. Owner يراجع Audit Log.
4. يقرر السماح أو تعديل الصلاحية.

### Flow 3: API Key Rotation

1. يظهر تنبيه Key قديم.
2. Developer ينشئ Key جديد.
3. يحدث التكامل.
4. يعطل Key القديم.

### Flow 4: Customer Privacy Request

1. عميل يطلب حذف بياناته.
2. Admin يبحث عن العميل.
3. يختار Delete أو Anonymize.
4. يسجل الطلب في Audit Logs.

---

## 31. Backend Logic المطلوب

## Permission Check

```text
Permission Check =
User Role
+ Branch Access
+ Resource Type
+ Action
+ Approval Required
```

## Audit Log Event

```text
Audit Log =
User ID
+ Action
+ Resource
+ Timestamp
+ IP
+ Device
+ Impact Level
```

## Security Score

```text
Security Score =
2FA Coverage
+ Permission Hygiene
+ API Key Age
+ Active Sessions
+ Alert Severity
+ Compliance Status
```

## Export Approval

```text
Export Approval =
Data Type
+ Record Count
+ User Role
+ Risk Level
+ Owner Approval
```

## AI Privacy Filter

```text
AI Privacy Filter =
User Permission
+ Data Sensitivity
+ Masking Rules
+ AI Access Policy
```

---

## 32. Components Needed

- SecurityHeader
- SecurityHealthScoreCard
- SecurityRecommendationsPanel
- RolesPermissionsMatrix
- RoleEditorDrawer
- UserAccessTable
- InviteUserModal
- TwoFactorPolicyPanel
- SessionsDevicesTable
- AuditLogsTable
- AuditLogDetailDrawer
- DataPrivacyCenter
- CustomerDataControlsPanel
- ConsentManagementTable
- APISecurityPanel
- APIKeysTable
- IntegrationSecurityPanel
- DataExportRequestsTable
- SecurityAlertsPanel
- ComplianceChecklist
- BackupRecoveryPanel
- AISecurityDataUsagePanel

---

## 33. Permissions

### Owner

كل الصلاحيات الأمنية والخصوصية.

### Admin

إدارة المستخدمين والأدوار، لكن بعض الإجراءات تحتاج Owner.

### Accountant

يرى سجلات مالية وفواتير، ولا يدير API.

### Marketing Manager

يرى صلاحيات التسويق والعملاء حسب القيود.

### Developer

يدير API وWebhooks فقط.

### Branch Manager

يرى صلاحيات فرعه وفريقه فقط.

### Staff

لا يرى شاشة الأمان.

---

## 34. Investor Demo Notes

هذه الشاشة تثبت أن المنتج جاهز لاستخدام مؤسسي وليس مجرد MVP بسيط.

## لحظة الإبهار

اعرض:

```text
دور كل موظف محدد
→ أي تصدير بيانات يتم تسجيله
→ API Keys محمية
→ الجلسات مراقبة
→ 2FA للأدوار الحساسة
→ AI لديه إعدادات خصوصية
→ كل نشاط حساس يظهر في Audit Logs
```

ثم قل:

> لأن النظام سيتعامل مع مبيعات وبيانات عملاء ومدفوعات، بنينا طبقة أمان وخصوصية من البداية، وليس كإضافة لاحقة.

---

## 35. Prompt جاهز لتصميم الشاشة في Claude / UI Tool

```text
You are a world-class SaaS security and privacy UX designer designing an Arabic RTL security, privacy, and compliance center for an AI-powered restaurant SaaS platform.

Design the "Security, Privacy & Compliance Center" screen for RestoMind AI.

The purpose:
Help restaurant owners/admins manage roles, permissions, user access, 2FA, sessions, audit logs, customer privacy, API security, integration security, data export/delete requests, security alerts, compliance policies, backups, and AI data usage settings.

Required sections:
1. Security Header:
Security score, users, active sessions, high-risk alerts, last security review, quick actions.

2. Security Health Score:
Score 84/100 with factors and recommendations.

3. Roles & Permissions:
Default roles and permission matrix for orders, finance, customers, marketing, inventory, settings, developer.

4. User Access Management:
Users table with role, branch, status, last login, 2FA, actions.

5. Two-Factor Authentication:
2FA policy by role, methods, user 2FA table, recovery options.

6. Sessions & Devices:
Active sessions, devices, approximate location, last activity, trust status, terminate session.

7. Audit Logs:
Sensitive activity logs with filters and detail drawer.

8. Data Privacy Center:
Customer/business data privacy controls, masking, export restrictions, branch access.

9. Customer Data Controls:
Search/export/delete/anonymize customer data, marketing consent, opt-out.

10. API Security:
API keys, production/sandbox, scopes, last used, rotate/revoke, IP allowlist.

11. Integration Security:
Review tokens, webhook secrets, expired integrations, IP restrictions.

12. Data Export/Delete Requests:
Request table, approval rules, export types, delete/anonymize flows.

13. Security Alerts:
Suspicious login, large export, old API key, failed login, high refund, unusual discount.

14. Compliance & Policies:
Privacy policy, terms, DPA, retention, audit logs, AI usage policy, compliance checklist.

15. Backup & Recovery:
Last backup, retention, encryption, restore points.

16. AI Security & Data Usage:
Controls for AI access to orders, customers, conversations, financial reports, masking.

UI requirements:
- Arabic RTL
- Trustworthy security dashboard
- Risk score
- Permission matrix
- Clear alerts
- Audit logs table
- API key protection
- Privacy controls
- Compliance checklist
- Not too technical; explain clearly
```

---

## 36. Prompt جاهز للبرمجة في Cursor / Claude Code

```text
Build a production-ready Arabic RTL "Security, Privacy & Compliance Center" screen for RestoMind AI, an AI-powered restaurant SaaS platform.

Tech assumptions:
- Next.js / React
- Tailwind CSS
- Mock data only
- Arabic RTL
- Desktop-first responsive SaaS dashboard

Page goal:
Owner/admin can manage security score, roles, permissions, users, 2FA, sessions, audit logs, privacy controls, customer data requests, API security, integration security, export approvals, alerts, compliance, backups, and AI data usage settings.

Required components:

1. SecurityHeader:
Title: مركز الأمان والخصوصية والامتثال
Security Score 84/100
Users 48
Active Sessions 63
High Risk Alerts 2
Last Security Review 12 days ago
Buttons: إضافة دور جديد، مراجعة الصلاحيات، تفعيل 2FA، Audit Logs، API Keys، تصدير تقرير أمان.

2. SecurityHealthScoreCard:
Factors:
2FA managers enabled, permissions need review, old API key, old sessions, inactive users.
Recommendations list.

3. RolesPermissionsMatrix:
Default roles:
Owner, Admin, Branch Manager, Accountant, Marketing Manager, Order Agent, Kitchen Staff, Driver, Inventory Manager, Developer.
Permission groups:
Orders, Finance, Customers, Marketing, Inventory, Settings, Developer.

4. UserAccessTable:
Users:
أحمد Owner, سارة Cashier, خالد Driver, فهد Accountant, مريم Marketing, ناصر Branch Manager.
Show branch, status, last login, 2FA, actions.

5. TwoFactorPolicyPanel:
2FA enforced for Owner, Admin, Accountant.
Methods: authenticator app, SMS OTP, email OTP, backup codes.

6. SessionsDevicesTable:
Show active sessions and actions to terminate, block, trust device.

7. AuditLogsTable:
Logs:
Refund approved, campaign launched, API key created, order cancelled, customers exported.
Filters and detail drawer.

8. DataPrivacyCenter:
Controls:
mask phone numbers, require approval for export, hide profit by role, branch access restrictions.

9. CustomerDataControlsPanel:
Search customer, export, delete, anonymize, stop marketing, update consent.

10. ConsentManagementTable:
WhatsApp marketing, email marketing, order updates.

11. APISecurityPanel:
API keys:
Website API, POS Sync, Dev Sandbox.
Actions: create, rotate, revoke, restrict IP.

12. IntegrationSecurityPanel:
WhatsApp, Moyasar, Meta Ads, POS Sync security states.

13. DataExportRequestsTable:
Pending export request for 18,400 CRM customers by Marketing Manager.

14. SecurityAlertsPanel:
Alerts:
old API key 126 days, large customer export, suspicious login, inactive users.

15. ComplianceChecklist:
Privacy policy, terms, consent logs, audit logs, export process, delete process, 2FA, API rotation, backup policy.

16. BackupRecoveryPanel:
Last backup today 03:00, retention 30 days, encrypted.

17. AISecurityDataUsagePanel:
Controls for AI access to orders, customers, conversations, financial reports, masking customer phone numbers.

Design requirements:
- Arabic RTL
- Clean trust-focused SaaS UI
- Cards + tables + matrix
- Risk colors for low/medium/high
- Clear microcopy
- Use reusable components:
SecurityHeader, SecurityHealthScoreCard, SecurityRecommendationsPanel, RolesPermissionsMatrix, RoleEditorDrawer, UserAccessTable, InviteUserModal, TwoFactorPolicyPanel, SessionsDevicesTable, AuditLogsTable, AuditLogDetailDrawer, DataPrivacyCenter, CustomerDataControlsPanel, ConsentManagementTable, APISecurityPanel, APIKeysTable, IntegrationSecurityPanel, DataExportRequestsTable, SecurityAlertsPanel, ComplianceChecklist, BackupRecoveryPanel, AISecurityDataUsagePanel.
```

---

## 37. ملخص الشاشة في سطر واحد

**Security, Privacy & Compliance Center هي شاشة التحكم في الأمان والصلاحيات والخصوصية والامتثال، لحماية بيانات المطعم والعملاء والتكاملات وAI داخل الساس.**
