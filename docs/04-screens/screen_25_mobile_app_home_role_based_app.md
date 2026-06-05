# Screen 25 — Mobile App Home / Role-Based App  
## واجهة تطبيق الموبايل حسب الدور

---

## 1. الهدف من الشاشة

هذه الشاشة هي الصفحة الرئيسية لتطبيق الموبايل الخاص بالنظام.

هدفها أن يحصل كل مستخدم على تجربة مختلفة حسب دوره:

> صاحب المطعم يرى ملخص المبيعات والربح والتنبيهات  
> مدير الفرع يرى الطلبات والضغط والمخزون والفريق  
> موظف الطلبات يرى الطلبات ومحادثات واتساب  
> المندوب يرى التوصيلات والمسارات والحالات  
> مسؤول التسويق يرى الحملات والفرص ورسائل العملاء  
> المحاسب يرى الإيرادات، المدفوعات، والفواتير  

هذه الشاشة ليست نسخة مصغرة من الداشبورد، بل هي:

# **Role-Based Mobile Command Center**

أي مركز قيادة خفيف على الموبايل حسب دور المستخدم.

---

## 2. لماذا هذه الشاشة مهمة؟

أصحاب المطاعم والمديرون والموظفون لن يكونوا دائمًا أمام اللابتوب.

في الواقع اليومي للمطاعم، أغلب القرارات السريعة تحصل من الجوال:

- صاحب المطعم يريد يعرف: المبيعات اليوم ماشية كيف؟
- مدير الفرع يريد يعرف: أي طلب متأخر؟
- موظف الطلبات يريد يرد على واتساب بسرعة.
- المندوب يريد يعرف: أين الطلب القادم؟
- مسؤول التسويق يريد يوافق على حملة أو عرض.
- المحاسب يريد يراجع دفعة أو فاتورة.

لذلك تطبيق الموبايل يجب أن يكون سريعًا جدًا، لا يعرض كل شيء، بل يعرض:

```text
المهم الآن
→ الإجراء السريع
→ التفاصيل عند الحاجة
```

---

## 3. المستخدمون المستهدفون

### 1. Owner / صاحب المطعم

يريد ملخص تنفيذي سريع.

### 2. Branch Manager / مدير الفرع

يريد التحكم في الفرع لحظة بلحظة.

### 3. Order Agent / موظف الطلبات

يريد متابعة الطلبات ومحادثات واتساب.

### 4. Driver / المندوب

يريد استلام وتسليم الطلبات بسهولة.

### 5. Marketing Manager / مسؤول التسويق

يريد الموافقة على الحملات ومتابعة النتائج.

### 6. Accountant / المحاسب

يريد متابعة المدفوعات والإيرادات والتنبيهات المالية.

---

## 4. الفكرة النفسية للشاشة

الموبايل لا يجب أن يكون مزدحمًا.

المستخدم يفتح التطبيق غالبًا لأنه يريد إجابة سريعة:

- هل كل شيء تمام؟
- ماذا يحتاج مني الآن؟
- هل في طلبات متأخرة؟
- هل في مشكلة؟
- هل في فرصة؟
- ما الإجراء التالي؟

لذلك الصفحة الرئيسية يجب أن تبدأ بـ:

# **Today Snapshot + Priority Actions**

وليس جدول طويل أو داشبورد مزدحم.

---

## 5. الوعد داخل الشاشة

### الجملة الأساسية

**تابع مطعمك من جوالك حسب دورك، واتخذ الإجراء المناسب بسرعة.**

### جملة داعمة

**ملخص يومي، تنبيهات ذكية، طلبات، واتساب، مهام، وتقارير مختصرة في واجهة موبايل بسيطة لكل عضو في الفريق.**

---

## 6. Layout العام للشاشة

تقسم الشاشة إلى 12 منطقة رئيسية:

1. **Mobile Header**
2. **Role-Based Greeting**
3. **Today Snapshot**
4. **Priority Actions**
5. **Quick Metrics Cards**
6. **Live Alerts**
7. **Orders Shortcut**
8. **WhatsApp / Customer Shortcut**
9. **Tasks & Assignments**
10. **AI Daily Brief**
11. **Bottom Navigation**
12. **Role-Based Home Variants**

---

## 7. Mobile Header

### الهدف

إظهار هوية الحساب والوصول السريع.

## العناصر

```text
اسم المطعم
اسم الفرع أو كل الفروع
صورة المستخدم
الدور
جرس التنبيهات
تغيير الفرع
حالة النظام
```

## مثال

```text
برجر هاوس
كل الفروع
أهلًا أحمد 👋
Owner
```

## Actions

- فتح التنبيهات.
- تغيير الفرع.
- فتح الملف الشخصي.
- تبديل Workspace.
- فتح البحث.
- تواصل مع الدعم.

## UX مهم

الهيدر لا يأخذ مساحة كبيرة.  
في الموبايل أهم شيء هو إظهار “ما يحتاج إجراء”.

---

## 8. Role-Based Greeting

### الهدف

جعل الصفحة شخصية حسب الدور.

## Owner Greeting

```text
أهلًا أحمد 👋
مبيعات اليوم جيدة، لكن عندك 3 تنبيهات تحتاج قرار.
```

## Branch Manager Greeting

```text
أهلًا ناصر 👋
فرع الرياض عليه ضغط طلبات أعلى من المعتاد.
```

## Order Agent Greeting

```text
أهلًا سارة 👋
لديك 12 محادثة واتساب تنتظر ردًا.
```

## Driver Greeting

```text
أهلًا خالد 👋
لديك 4 توصيلات نشطة اليوم.
```

## Marketing Greeting

```text
أهلًا مريم 👋
حملة Smoke Combo تحتاج موافقة قبل الإطلاق.
```

## Accountant Greeting

```text
أهلًا فهد 👋
هناك 3 دفعات تحتاج مراجعة اليوم.
```

---

## 9. Today Snapshot

### الهدف

إظهار ملخص اليوم حسب الدور.

## Owner Snapshot

```text
مبيعات اليوم: 18,420 ريال
صافي ربح تقديري: 5,860 ريال
الطلبات: 342
متوسط الطلب: 53.8 ريال
```

## Branch Manager Snapshot

```text
طلبات الفرع اليوم: 126
طلبات متأخرة: 8
متوسط التحضير: 24 دقيقة
ضغط الفرع: مرتفع
```

## Order Agent Snapshot

```text
محادثات واتساب: 86
بانتظار الرد: 12
طلبات من واتساب: 34
معدل التحويل: 39٪
```

## Driver Snapshot

```text
توصيلات اليوم: 14
تم التسليم: 10
قيد التوصيل: 2
التالي: طلب #10492
```

## Marketing Snapshot

```text
حملات نشطة: 4
مبيعات من الحملات: 6,420 ريال
Profit ROAS: 2.8x
فرص AI: 3
```

## Accountant Snapshot

```text
مدفوعات اليوم: 14,220 ريال
غير مدفوع: 1,840 ريال
تحويلات تنتظر تأكيد: 3
مصروفات جديدة: 6
```

---

## 10. Priority Actions

### الهدف

عرض أهم الإجراءات المطلوبة الآن.

## مثال عام

```text
ما يحتاج إجراء الآن
```

## Owner Actions

- اعتماد أمر شراء عاجل.
- مراجعة حملة قابلة للتوسيع.
- متابعة طلبات متأخرة.
- الموافقة على عرض AI.
- مراجعة انخفاض ربح منتج.

## Branch Manager Actions

- معالجة 8 طلبات متأخرة.
- توزيع الطلبات على المناديب.
- مراجعة ضغط المطبخ.
- اعتماد تبديل مخزون من فرع آخر.
- الرد على شكوى عميل.

## Order Agent Actions

- الرد على محادثات متأخرة.
- تحويل 3 محادثات إلى طلبات.
- متابعة شكوى.
- إرسال رابط دفع.
- تأكيد طلب واتساب.

## Driver Actions

- استلام الطلب التالي.
- تحديث حالة التوصيل.
- فتح الخريطة.
- الاتصال بالعميل.
- إثبات التسليم.

## Marketing Actions

- مراجعة حملة AI.
- الموافقة على كريتف.
- إيقاف إعلان ضعيف.
- إرسال حملة واتساب.
- جدولة عرض اليوم.

## Accountant Actions

- تأكيد تحويل بنكي.
- مراجعة فاتورة مورد.
- تصنيف مصروف.
- تصدير تقرير مبيعات.
- مراجعة طلب غير مدفوع.

---

## 11. Quick Metrics Cards

### الهدف

مقاييس صغيرة قابلة للمس.

## Card Structure

```text
العنوان
القيمة
التغيير
الحالة
```

## Owner Cards

| الكارت | القيمة | الحالة |
|---|---:|---|
| المبيعات | 18,420 ريال | +12٪ |
| الطلبات | 342 | طبيعي |
| الربح | 5,860 ريال | تقديري |
| التأخير | 18 طلب | يحتاج متابعة |

## Branch Manager Cards

| الكارت | القيمة | الحالة |
|---|---:|---|
| طلبات الفرع | 126 | مرتفع |
| التأخير | 8 | عالي |
| المطبخ | 31 دقيقة | بطيء |
| المناديب | 5 نشط | جيد |

## Marketing Cards

| الكارت | القيمة | الحالة |
|---|---:|---|
| حملات نشطة | 4 | جيد |
| مبيعات الحملات | 6,420 | +18٪ |
| CPA | 12.4 ريال | مرتفع |
| فرص AI | 3 | جاهزة |

---

## 12. Live Alerts

### الهدف

إظهار التنبيهات العاجلة فقط.

## Alert Card

```text
نقص خبز البرجر خلال 4 ساعات
الأولوية: حرجة
التأثير: قد يتوقف Smoke Combo
[إنشاء أمر شراء]
```

## Alert Types

- طلبات متأخرة.
- نقص مخزون.
- حملة تحتاج موافقة.
- عميل VIP ينتظر.
- دفعة فشلت.
- مندوب متأخر.
- شكوى عميل.
- تكامل معطل.
- فرصة AI.

## UX Rule

لا تعرض أكثر من 3–5 تنبيهات في الصفحة الرئيسية.  
زر “عرض الكل” يفتح Notifications Center.

---

## 13. Orders Shortcut

### الهدف

وصول سريع للطلبات.

## Owner / Manager View

```text
الطلبات الآن
قيد التحضير: 18
جاهز للتوصيل: 7
في الطريق: 12
متأخر: 8
```

## Order Agent View

```text
طلبات تحتاج تأكيد
5 طلبات
```

## Driver View

```text
التوصيلة التالية
Order #10492
النرجس — الرياض
الوقت المتوقع: 18 دقيقة
```

## Actions

- فتح الطلبات.
- فتح الطلب المتأخر.
- تحديث الحالة.
- تعيين مندوب.
- بدء التوصيل.
- الاتصال بالعميل.

---

## 14. WhatsApp / Customer Shortcut

### الهدف

اختصار المحادثات والعملاء.

## Order Agent View

```text
واتساب
بانتظار الرد: 12
محادثات نشطة: 34
فرص بيع: 5
شكاوى: 2
```

## Owner / Marketing View

```text
عملاء اليوم
عملاء جدد: 48
عملاء متكررون: 76
عملاء VIP: 12
عملاء يحتاجون استرجاع: 23
```

## Actions

- فتح WhatsApp Hub.
- فتح محادثة عاجلة.
- إرسال رد AI.
- فتح CRM.
- إطلاق حملة استرجاع.

---

## 15. Tasks & Assignments

### الهدف

عرض المهام الخاصة بالمستخدم.

## Task Card

```text
اعتماد أمر شراء خبز البرجر
الأولوية: حرجة
الموعد: الآن
مرتبط بتنبيه مخزون
```

## Task States

- مفتوحة.
- قيد العمل.
- تنتظر موافقة.
- مكتملة.
- مؤجلة.

## Actions

- فتح المهمة.
- إكمال.
- تأجيل.
- تعليق.
- تحويل لشخص آخر.
- فتح المصدر.

---

## 16. AI Daily Brief

### الهدف

ملخص ذكي سريع.

## Owner Brief

```text
ملخص AI اليوم:
1. مبيعات اليوم أعلى من متوسط الأسبوع بـ 12٪.
2. Smoke Combo أفضل منتج من حيث الربح.
3. نقص خبز البرجر قد يوقف 5 منتجات خلال 4 ساعات.
4. حملة Meta تحقق Profit ROAS جيد ويمكن توسيعها.
5. فرع الرياض لديه تأخير أعلى من المعتاد.
```

## Branch Manager Brief

```text
ملخص فرع الرياض:
1. ضغط الطلبات مرتفع بعد 7 مساءً.
2. متوسط التحضير زاد 9 دقائق.
3. 8 طلبات تحتاج متابعة.
4. المندوب خالد لديه أعلى تأخير اليوم.
```

## Marketing Brief

```text
ملخص التسويق:
1. Smoke Combo أفضل حملة اليوم.
2. إعلان رقم 3 ضعيف ويحتاج تبديل كريتف.
3. شريحة العملاء المتوقفين جاهزة لحملة واتساب.
```

## Actions

- اسأل AI.
- تنفيذ توصية.
- فتح التقرير.
- تحويل لمهمة.
- مشاركة الملخص.

---

## 17. Bottom Navigation

### الهدف

تنقل سريع حسب الدور.

## Owner Navigation

```text
الرئيسية
التقارير
التنبيهات
الحملات
المزيد
```

## Branch Manager Navigation

```text
الرئيسية
الطلبات
الفريق
المخزون
التنبيهات
```

## Order Agent Navigation

```text
الرئيسية
واتساب
الطلبات
العملاء
المهام
```

## Driver Navigation

```text
الرئيسية
التوصيلات
الخريطة
الأرباح / الأداء
الحساب
```

## Marketing Navigation

```text
الرئيسية
الحملات
الكريتف
العملاء
التقارير
```

## Accountant Navigation

```text
الرئيسية
المدفوعات
الفواتير
التقارير
المزيد
```

---

# 18. Role-Based Home Variants

---

## 18.1 Owner Mobile Home

### الهدف

صورة تنفيذية للمطعم.

## Sections

1. Greeting.
2. Today Sales.
3. Profit Snapshot.
4. Critical Alerts.
5. AI Daily Brief.
6. Top Products.
7. Branch Performance.
8. Campaign Snapshot.
9. Quick Actions.

## Owner Quick Actions

```text
فتح التقارير
مراجعة التنبيهات
اعتماد شراء
مراجعة الحملات
عرض الفروع
اسأل AI
```

## Owner Sample Home

```text
أهلًا أحمد 👋
مبيعات اليوم: 18,420 ريال
الطلبات: 342
الربح التقديري: 5,860 ريال

أهم إجراء:
اعتماد أمر شراء خبز البرجر خلال 4 ساعات.
```

---

## 18.2 Branch Manager Mobile Home

### الهدف

متابعة الفرع وتشغيله.

## Sections

1. Branch status.
2. Orders pressure.
3. Delayed orders.
4. Kitchen performance.
5. Drivers status.
6. Inventory warnings.
7. Staff attendance.
8. Tasks.

## Branch Manager Quick Actions

```text
فتح الطلبات
تعيين مندوب
مراجعة التأخير
فتح المخزون
متابعة الفريق
إرسال تنبيه
```

---

## 18.3 Order Agent Mobile Home

### الهدف

إدارة الطلبات والمحادثات.

## Sections

1. Waiting conversations.
2. Orders needing confirmation.
3. Active WhatsApp chats.
4. AI suggested replies.
5. Payment links.
6. Customer issues.
7. Tasks.

## Quick Actions

```text
فتح واتساب
إنشاء طلب
إرسال رابط دفع
رد AI
تصعيد للمشرف
فتح العملاء
```

---

## 18.4 Driver Mobile Home

### الهدف

تنفيذ التوصيل بسهولة.

## Sections

1. Current delivery.
2. Next delivery.
3. Map shortcut.
4. Delivery timeline.
5. Customer contact.
6. Proof of delivery.
7. Performance today.

## Driver Quick Actions

```text
بدء التوصيل
فتح الخريطة
اتصال بالعميل
تحديث الحالة
تم التسليم
إبلاغ عن مشكلة
```

## Driver Current Delivery Example

```text
طلبك الحالي
#10492

العنوان:
النرجس، الرياض

الوقت المتوقع:
18 دقيقة

الإجراء:
فتح الخريطة
```

---

## 18.5 Marketing Mobile Home

### الهدف

قرارات تسويقية سريعة.

## Sections

1. Campaign performance.
2. AI campaign approvals.
3. Creative alerts.
4. WhatsApp campaign opportunities.
5. Top products for promotion.
6. Customer segments.
7. Reports snapshot.

## Quick Actions

```text
مراجعة حملة
إطلاق واتساب
توليد كريتف
فتح العملاء
فتح التقارير
اسأل AI
```

---

## 18.6 Accountant Mobile Home

### الهدف

متابعة مالية مختصرة.

## Sections

1. Today payments.
2. Unpaid orders.
3. Bank transfers pending.
4. Expenses needing category.
5. Supplier invoices.
6. Profit alerts.
7. Export reports.

## Quick Actions

```text
تأكيد تحويل
فتح الفواتير
تصنيف مصروف
تصدير تقرير
مراجعة الربح
فتح الدفع
```

---

## 19. Mobile Notifications

### الهدف

تنبيهات خفيفة وسريعة.

## Push Notification Examples

### Owner

```text
تنبيه مهم: نقص خبز البرجر قد يؤثر على Smoke Combo خلال 4 ساعات.
```

### Branch Manager

```text
فرع الرياض لديه 8 طلبات متأخرة تحتاج متابعة.
```

### Driver

```text
تم تعيين طلب جديد لك: #10492 — النرجس.
```

### Marketing

```text
حملة Smoke Combo جاهزة للمراجعة والموافقة.
```

### Order Agent

```text
عميل VIP ينتظر ردًا منذ 12 دقيقة.
```

---

## 20. Mobile Empty States

### لا توجد تنبيهات

```text
كل شيء مستقر الآن.
لا توجد تنبيهات تحتاج إجراء.
```

### لا توجد مهام

```text
لا توجد مهام مخصصة لك اليوم.
```

### لا توجد طلبات

```text
لا توجد طلبات نشطة حاليًا.
```

### لا توجد توصيلات

```text
لا توجد توصيلات مخصصة لك الآن.
```

---

## 21. Mobile Loading States

```text
نجهز ملخص اليوم...
نراجع التنبيهات...
نحمّل الطلبات...
نقرأ مهامك...
نجهز توصيات AI...
```

---

## 22. Mobile Error States

```text
تعذر تحميل بيانات الصفحة الرئيسية.
تحقق من الاتصال أو حاول مرة أخرى.
```

## Actions

- إعادة المحاولة.
- فتح آخر بيانات محفوظة.
- تواصل مع الدعم.
- تحديث التطبيق.

---

## 23. Microcopy مهم

### بجانب الربح

```text
الربح تقديري حتى يتم إكمال تكلفة المنتجات والوصفات.
```

### بجانب AI Brief

```text
هذه توصيات مبنية على بيانات اليوم، راجعها قبل تنفيذ قرارات مؤثرة.
```

### بجانب التنبيهات

```text
نعرض لك أهم التنبيهات فقط حتى لا تتشتت.
```

### بجانب تغيير الفرع

```text
تغيير الفرع يغيّر الطلبات والتنبيهات والمهام المعروضة.
```

---

## 24. UX Rules للموبايل

### Rule 1: لا تنقل الداشبورد كاملًا للموبايل

اعرض المختصرات والإجراءات فقط.

### Rule 2: كل دور يرى ما يخصه

لا تجعل المندوب يرى تقارير الربح، ولا موظف الطلبات يرى إعدادات حساسة.

### Rule 3: الأولوية للإجراء

كل كارت مهم يجب أن يحتوي زر واضح.

### Rule 4: قابلية الاستخدام بيد واحدة

الأزرار المهمة في الجزء السفلي أو منتصف الشاشة.

### Rule 5: Offline Friendly للمندوب

المندوب قد يحتاج رؤية آخر طلب حتى مع ضعف الشبكة.

---

## 25. UI/Visual Direction

الإحساس المطلوب:

```text
تطبيق موبايل سريع، ذكي، ومصمم للعمل اليومي داخل المطعم
```

وليس:

```text
داشبورد ديسكتوب مصغر داخل شاشة صغيرة
```

الأسلوب:

- Mobile-first.
- Cards كبيرة وواضحة.
- Bottom navigation.
- Short insights.
- Quick actions.
- Role-based layout.
- Minimal charts.
- Strong alerts.
- Thumb-friendly buttons.
- RTL polished app.

---

## 26. بيانات تجريبية للشاشة

```text
Restaurant: برجر هاوس
User: أحمد
Role: Owner
Today Sales: 18,420 ريال
Orders: 342
Estimated Profit: 5,860 ريال
Critical Alerts: 7
Delayed Orders: 18
WhatsApp Waiting: 34
AI Opportunities: 9
```

Driver Example:

```text
Driver: خالد
Deliveries Today: 14
Completed: 10
Active: 2
Next Order: #10492
Area: النرجس
ETA: 18 دقيقة
```

---

## 27. Flow من هذه الشاشة إلى شاشات أخرى

### Flow 1: Owner إلى Reports

1. يفتح التطبيق.
2. يرى انخفاض ربح منتج.
3. يضغط فتح التقرير.
4. ينتقل إلى Reports Center.

### Flow 2: Manager إلى Orders

1. يرى 8 طلبات متأخرة.
2. يضغط فتح.
3. ينتقل إلى Orders filtered by delayed.
4. يعين مسؤول أو يرسل تحديثًا.

### Flow 3: Driver إلى Delivery

1. يرى الطلب الحالي.
2. يفتح الخريطة.
3. يبدأ التوصيل.
4. يحدث الحالة إلى تم التسليم.

### Flow 4: Marketing إلى Campaign

1. يرى حملة تحتاج موافقة.
2. يفتح الحملة.
3. يراجع الكريتف والرسالة.
4. يوافق أو يطلب تعديل.

---

## 28. Backend Logic المطلوب

## Role-Based Home

```text
Mobile Home =
User Role
+ Branch Access
+ Permissions
+ Assigned Tasks
+ Relevant Alerts
+ Today Metrics
```

## Mobile Priority

```text
Mobile Priority =
Urgency
+ Role Relevance
+ Business Impact
+ Assigned Ownership
```

## Offline Cache

```text
Offline Cache =
Last Active Orders
+ Assigned Deliveries
+ User Tasks
+ Critical Alerts
```

## Push Notification Routing

```text
Push Routing =
Alert Type
+ User Role
+ Branch Access
+ Notification Preferences
```

---

## 29. Components Needed

- MobileAppHeader
- RoleGreetingCard
- TodaySnapshotCard
- PriorityActionsList
- QuickMetricCard
- LiveAlertCard
- MobileOrdersShortcut
- MobileWhatsAppShortcut
- MobileTasksList
- AIDailyBriefCard
- RoleBasedBottomNavigation
- OwnerMobileHome
- BranchManagerMobileHome
- OrderAgentMobileHome
- DriverMobileHome
- MarketingMobileHome
- AccountantMobileHome
- MobileNotificationCard
- MobileEmptyState
- MobileErrorState

---

## 30. Permissions

### Owner

يرى كل الفروع وكل المؤشرات.

### Branch Manager

يرى فرعه والموظفين والطلبات والمخزون المرتبط به.

### Order Agent

يرى الطلبات والمحادثات والعملاء المرتبطين بدوره.

### Driver

يرى توصيلاته فقط.

### Marketing Manager

يرى الحملات والعملاء والتقارير التسويقية.

### Accountant

يرى المدفوعات والفواتير والتقارير المالية.

---

## 31. Investor Demo Notes

هذه الشاشة مهمة لأنها تثبت أن المنتج قابل للاستخدام اليومي وليس مجرد داشبورد كبير.

## لحظة الإبهار

اعرض:

```text
نفس التطبيق
→ صاحب المطعم يرى المبيعات والربح
→ مدير الفرع يرى الطلبات والتأخير
→ موظف الطلبات يرى واتساب
→ المندوب يرى التوصيلات
→ التسويق يرى الحملات
```

ثم قل:

> قوة المنتج أنه يعطي كل شخص ما يحتاجه فقط، في اللحظة المناسبة، من الموبايل.

---

## 32. Prompt جاهز لتصميم الشاشة في Claude / UI Tool

```text
You are a world-class mobile SaaS product designer designing an Arabic RTL role-based mobile app home for an AI-powered restaurant operating system.

Design the "Mobile App Home / Role-Based App" for RestoMind AI.

The purpose:
Create a mobile-first home screen that changes based on user role: owner, branch manager, order agent, driver, marketing manager, accountant.

Required sections:
1. Mobile header:
Restaurant name, branch selector, user avatar, role, notifications, system status.

2. Role-based greeting:
Personalized message based on role.

3. Today Snapshot:
Owner: sales, orders, estimated profit.
Branch manager: branch orders, delayed orders, prep time, branch pressure.
Order agent: WhatsApp conversations, waiting replies, WhatsApp orders, conversion.
Driver: deliveries today, completed, active, next order.
Marketing: active campaigns, campaign sales, Profit ROAS, AI opportunities.
Accountant: payments, unpaid, pending transfers, expenses.

4. Priority Actions:
Role-specific action cards.

5. Quick Metrics Cards:
Small metric cards per role.

6. Live Alerts:
Only top 3–5 important alerts with CTA.

7. Orders Shortcut:
Active orders, delayed orders, current delivery depending on role.

8. WhatsApp / Customer Shortcut:
Waiting chats, active conversations, customers, VIP, churn customers.

9. Tasks & Assignments:
Assigned tasks with priority, due date, source.

10. AI Daily Brief:
Short AI summary with top 5 insights and actions.

11. Bottom Navigation:
Different nav items per role.

12. Role Variants:
Owner Mobile Home, Branch Manager Mobile Home, Order Agent Mobile Home, Driver Mobile Home, Marketing Mobile Home, Accountant Mobile Home.

UI requirements:
- Arabic RTL
- Mobile-first
- App-like experience
- Not a compressed desktop dashboard
- Large clear cards
- Thumb-friendly CTAs
- Role-based content
- Minimal charts
- Strong priority actions
- Bottom navigation
- Clean premium SaaS mobile style
```

---

## 33. Prompt جاهز للبرمجة في Cursor / Claude Code

```text
Build a production-ready Arabic RTL "Mobile App Home / Role-Based App" screen for RestoMind AI, an AI-powered restaurant SaaS platform.

Tech assumptions:
- React / Next.js or React Native-like responsive mobile layout
- Tailwind CSS
- Mock data only
- Arabic RTL
- Mobile-first

Page goal:
Show a role-based mobile home screen for different restaurant users: Owner, Branch Manager, Order Agent, Driver, Marketing Manager, Accountant.

Required components:

1. MobileAppHeader:
Restaurant: برجر هاوس
Branch selector: كل الفروع
User: أحمد
Role: Owner
Notification bell
System status indicator

2. RoleGreetingCard:
Owner greeting:
أهلًا أحمد 👋
مبيعات اليوم جيدة، لكن عندك 3 تنبيهات تحتاج قرار.

3. TodaySnapshotCard:
Owner metrics:
مبيعات اليوم 18,420 ريال
الطلبات 342
الربح التقديري 5,860 ريال
متوسط الطلب 53.8 ريال

4. PriorityActionsList:
Owner actions:
اعتماد أمر شراء عاجل
مراجعة حملة قابلة للتوسيع
متابعة طلبات متأخرة
الموافقة على عرض AI

5. QuickMetricCards:
المبيعات، الطلبات، الربح، التأخير.

6. LiveAlertCards:
نقص خبز البرجر خلال 4 ساعات
18 طلب متأخر في فرع الرياض
عميل VIP ينتظر رد

7. OrdersShortcut:
قيد التحضير 18
جاهز للتوصيل 7
في الطريق 12
متأخر 8

8. WhatsAppCustomerShortcut:
بانتظار الرد 12
محادثات نشطة 34
فرص بيع 5
شكاوى 2

9. MobileTasksList:
Task cards:
اعتماد أمر شراء خبز البرجر
مراجعة حملة Smoke
الرد على شكوى

10. AIDailyBriefCard:
Top 5 AI insights for the day.

11. RoleBasedBottomNavigation:
For Owner:
الرئيسية، التقارير، التنبيهات، الحملات، المزيد.

12. Role variants:
Implement mock tabs or selector to preview:
Owner
Branch Manager
Order Agent
Driver
Marketing Manager
Accountant

Each role should change:
greeting, snapshot, actions, quick metrics, bottom nav.

Design requirements:
- Arabic RTL
- Mobile-only width preview
- Premium app UI
- Big cards and readable typography
- Sticky bottom navigation
- Clear CTAs
- Use reusable components:
MobileAppHeader, RoleGreetingCard, TodaySnapshotCard, PriorityActionsList, QuickMetricCard, LiveAlertCard, MobileOrdersShortcut, MobileWhatsAppShortcut, MobileTasksList, AIDailyBriefCard, RoleBasedBottomNavigation, OwnerMobileHome, BranchManagerMobileHome, OrderAgentMobileHome, DriverMobileHome, MarketingMobileHome, AccountantMobileHome.
```

---

## 34. ملخص الشاشة في سطر واحد

**Mobile App Home / Role-Based App هي واجهة الموبايل الرئيسية التي تعطي كل مستخدم داخل المطعم ملخصًا وتنبيهات ومهامًا وإجراءات تناسب دوره فقط.**
