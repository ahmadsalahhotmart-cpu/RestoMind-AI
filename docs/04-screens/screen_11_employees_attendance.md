# Screen 11 — Employees & Attendance  
## شاشة الموظفين والحضور والانصراف

---

## 1. الهدف من الشاشة

هذه الشاشة هي مركز إدارة الموظفين داخل المطعم.

هدفها أن يعرف صاحب المطعم ومدير التشغيل:

> من موجود الآن؟  
> من تأخر؟  
> من غاب؟  
> من يعمل في أي شفت؟  
> من المسؤول عن الطلبات أو المطبخ أو التوصيل؟  
> هل عدد الموظفين مناسب للضغط الحالي؟  
> هل أداء الموظفين يؤثر على سرعة الطلبات والمبيعات؟  
> ما صلاحيات كل موظف داخل النظام؟

هذه الشاشة ليست مجرد حضور وانصراف، بل هي:

# **Restaurant Workforce Operations Center**

أي مركز تشغيل وإدارة فريق المطعم.

---

## 2. موقع الشاشة داخل المنتج

هذه الشاشة مرتبطة مباشرة بـ:

- **Orders Management**
- **Delivery & Drivers**
- **Kitchen Preparation View**
- **Reports Center**
- **Branches**
- **Permissions & Roles**
- **AI Daily Advisor**
- **Sales & Profit Intelligence**

لأن الموظفين يؤثرون على:

- سرعة الرد على واتساب.
- سرعة تجهيز الطلبات.
- تأخير التوصيل.
- جودة الخدمة.
- الهالك والأخطاء.
- ضغط الشفتات.
- التكلفة التشغيلية.

---

## 3. المستخدمون المستهدفون

### 1. صاحب المطعم

يريد رؤية أداء الفريق، الالتزام، والتكلفة التشغيلية.

### 2. مدير الفرع

يريد معرفة من حاضر الآن، ومن متأخر، ومن يحتاج تبديل شفت.

### 3. مدير التشغيل

يريد توزيع الموظفين حسب الضغط والفروع.

### 4. مسؤول الموارد البشرية

يريد متابعة الحضور، الغياب، الإجازات، والرواتب لاحقًا.

### 5. الموظف

يرى شفته، يسجل الحضور والانصراف، ويتابع مهامه.

### 6. المستثمر في Demo Mode

يرى أن النظام يدير التشغيل الداخلي، وليس فقط المبيعات والحملات.

---

## 4. الفكرة النفسية للشاشة

كثير من المطاعم عندها مشاكل تشغيلية بسبب:

- موظف يتأخر ولا يظهر أثره مباشرة.
- شفت ناقص وقت الذروة.
- موظف ممتاز لكن لا يتم قياس أدائه.
- موظف يسبب أخطاء في الطلبات.
- ضغط عالي في الفرع وعدد الموظفين غير كافٍ.
- عدم ربط أداء الموظف بالمبيعات والطلبات.
- صلاحيات مفتوحة أكثر من اللازم.
- متابعة الحضور تتم يدويًا أو عبر واتساب.

هذه الشاشة تقول:

# **الفريق لم يعد أسماء في جدول… الفريق أصبح جزءًا من ذكاء التشغيل**

كل موظف له:

- حالة حضور
- شفت
- دور
- فرع
- صلاحيات
- مهام
- أداء
- أخطاء
- مساهمة في التشغيل
- تنبيهات
- توصيات تحسين

---

## 5. الوعد داخل الشاشة

### الجملة الأساسية

**أدر فريق المطعم، الشفتات، والحضور من مكان واحد.**

### جملة داعمة

**تابع الحضور والانصراف، وزّع الشفتات، راقب الأداء، واربط قوة الفريق بسرعة الطلبات وجودة التشغيل.**

---

## 6. Layout العام للشاشة

تقسم الشاشة إلى 11 منطقة رئيسية:

1. **Top Header & Filters**
2. **Workforce Summary Cards**
3. **Live Attendance Board**
4. **Employees Table**
5. **Shifts Schedule**
6. **Employee Profile Drawer**
7. **Performance & Productivity**
8. **Roles & Permissions**
9. **Attendance Issues & Requests**
10. **AI Staffing Recommendations**
11. **Employee Mobile View Specification**

---

## 7. Top Header & Filters

### الهدف

تصفية الموظفين حسب الفرع، الدور، الحالة، الشفت، والصلاحية.

### العنوان

```text
Employees & Attendance
الموظفون والحضور والانصراف
```

### الفلاتر

- الفرع:
  - كل الفروع
  - الرياض — النرجس
  - جدة — السلامة
  - الدمام — الشاطئ

- الدور:
  - مدير فرع
  - كاشير
  - موظف واتساب
  - شيف
  - مساعد مطبخ
  - مسؤول مخزون
  - مندوب
  - محاسب
  - مسؤول تسويق

- حالة الحضور:
  - حاضر
  - متأخر
  - غائب
  - في استراحة
  - انتهى الشفت
  - إجازة
  - لم يسجل حضور

- الشفت:
  - صباحي
  - مسائي
  - ذروة
  - مخصص

- الصلاحية:
  - Owner
  - Manager
  - Staff
  - Driver
  - Accountant
  - Marketing

### أزرار أعلى الشاشة

```text
+ إضافة موظف
إنشاء شفت
تسجيل حضور يدوي
إدارة الإجازات
إدارة الصلاحيات
تقرير الحضور
اسأل AI
تصدير
```

### حالة البيانات

```text
آخر تحديث: الآن
إجمالي الموظفين: 48
حاضرون الآن: 31
متأخرون: 5
غياب اليوم: 3
الشفتات النشطة: 6
```

---

## 8. Workforce Summary Cards

### الهدف

عرض الحالة العامة للفريق بسرعة.

عدد الكروت المقترح: 8.

### Card 1: إجمالي الموظفين

```text
إجمالي الموظفين
48 موظف
```

### Card 2: حاضرون الآن

```text
حاضرون الآن
31 موظف
```

### Card 3: متأخرون اليوم

```text
متأخرون
5 موظفين
```

### Card 4: غياب اليوم

```text
غياب اليوم
3 موظفين
```

### Card 5: شفتات نشطة

```text
شفتات نشطة
6 شفتات
```

### Card 6: تغطية الذروة

```text
تغطية وقت الذروة
82٪
تحتاج دعم في الرياض
```

### Card 7: أفضل أداء اليوم

```text
أفضل أداء
سارة
ردود واتساب أسرع بـ 24٪
```

### Card 8: مشاكل تشغيلية

```text
تنبيهات الفريق
7 تنبيهات
تحتاج مراجعة
```

---

## 9. Live Attendance Board

### الهدف

عرض حالة الفريق الآن في كل فرع.

## عرض حسب الفروع

### فرع الرياض — النرجس

```text
الموظفون المطلوبون الآن: 14
الحاضرون: 11
النقص: 3
الحالة: ضغط متوسط
```

### فرع جدة — السلامة

```text
الموظفون المطلوبون الآن: 9
الحاضرون: 9
النقص: 0
الحالة: جيد
```

### فرع الدمام — الشاطئ

```text
الموظفون المطلوبون الآن: 8
الحاضرون: 6
النقص: 2
الحالة: يحتاج دعم
```

## توزيع الأدوار في الفرع

| الدور | المطلوب | الحاضر | النقص | الحالة |
|---|---:|---:|---:|---|
| موظف واتساب | 3 | 2 | 1 | يحتاج دعم |
| مطبخ | 6 | 5 | 1 | متوسط |
| كاشير | 2 | 2 | 0 | جيد |
| توصيل | 4 | 2 | 2 | ضغط |

## AI Insight

```text
فرع الرياض لديه ضغط طلبات مرتفع مع نقص موظف واتساب ومندوبين. هذا قد يرفع وقت الرد والتوصيل خلال الساعة القادمة.
```

## Actions

- نقل موظف من فرع آخر
- طلب موظف احتياطي
- تعديل الشفت
- تنبيه المدير
- فتح الطلبات المتأثرة

---

## 10. Employees Table

### الهدف

عرض كل الموظفين مع حالتهم وصلاحياتهم وأدائهم.

## الأعمدة المقترحة

| الموظف | الدور | الفرع | الحالة | الشفت | وقت الحضور | التأخير | أداء اليوم | الصلاحية | الإجراء |
|---|---|---|---|---|---|---:|---|---|---|
| سارة خالد | واتساب | الرياض | حاضر | مسائي | 3:58 م | 0 د | ممتاز | Staff | عرض |
| أحمد ناصر | شيف | الرياض | حاضر | مسائي | 4:05 م | 5 د | جيد | Kitchen | عرض |
| خالد سالم | مندوب | الرياض | في الطريق | مسائي | 4:00 م | 0 د | ممتاز | Driver | عرض |
| نورة فهد | كاشير | جدة | حاضر | صباحي | 9:01 ص | 1 د | جيد | Staff | عرض |
| ماجد علي | مساعد مطبخ | الدمام | متأخر | مسائي | — | 22 د | يحتاج متابعة | Staff | تنبيه |
| وليد حسن | مسؤول مخزون | الرياض | إجازة | — | — | — | — | Inventory | عرض |

## فلاتر داخل الجدول

- حاضرون الآن
- متأخرون
- غائبون
- أعلى أداء
- يحتاج متابعة
- صلاحيات عالية
- موظفو واتساب
- موظفو المطبخ
- المناديب
- موظفو فرع معين

## Actions لكل موظف

- فتح الملف
- تعديل الشفت
- تسجيل حضور
- تسجيل انصراف
- إرسال تنبيه
- تعديل الصلاحيات
- إضافة ملاحظة
- تقييم الأداء
- إيقاف مؤقت

---

## 11. Shifts Schedule

### الهدف

إدارة الشفتات اليومية والأسبوعية.

## View Modes

- يومي
- أسبوعي
- شهري
- حسب الفرع
- حسب الدور

## مثال جدول الشفتات اليومي

| الشفت | الوقت | الفرع | الموظفون المطلوبون | المعينون | الحالة |
|---|---|---|---:|---:|---|
| صباحي | 9 ص — 4 م | الرياض | 12 | 12 | مكتمل |
| مسائي | 4 م — 12 ص | الرياض | 14 | 11 | ناقص |
| ذروة العشاء | 7 م — 10 م | الرياض | 18 | 15 | يحتاج دعم |
| صباحي | 9 ص — 4 م | جدة | 9 | 9 | مكتمل |
| مسائي | 4 م — 12 ص | الدمام | 8 | 6 | ناقص |

## Shift Card

```text
شفت ذروة العشاء — الرياض
7:00 م إلى 10:00 م

المطلوب:
4 واتساب
7 مطبخ
2 كاشير
5 توصيل

المعين:
3 واتساب
6 مطبخ
2 كاشير
4 توصيل

النقص:
3 موظفين
```

## AI Shift Insight

```text
بناءً على مبيعات آخر 4 أسابيع، يوم الخميس من 7 إلى 10 مساءً يحتاج زيادة 2 موظف مطبخ ومندوب إضافي في فرع الرياض.
```

## Actions

- تعديل الشفت
- إضافة موظف
- نسخ الشفت للأسبوع القادم
- طلب دعم
- إشعار الموظفين
- اعتماد الجدول

---

## 12. Employee Profile Drawer

### الهدف

عرض ملف الموظف بشكل كامل.

## مثال

```text
سارة خالد
الدور: موظفة واتساب
الفرع: الرياض — النرجس
الحالة: حاضر
```

## بيانات أساسية

- الاسم
- رقم الجوال
- البريد
- الفرع
- الدور
- تاريخ الانضمام
- نوع العقد
- الراتب أو التكلفة الشهرية لاحقًا
- المدير المباشر
- الصلاحية داخل النظام

## Attendance KPIs

```text
أيام الحضور هذا الشهر: 22
التأخير: 2 مرة
إجمالي دقائق التأخير: 18 دقيقة
الغياب: 0
الالتزام: 96٪
```

## Performance KPIs حسب الدور

### لموظف واتساب

```text
عدد المحادثات اليوم: 126
متوسط وقت الرد: 38 ثانية
معدل تحويل المحادثات إلى طلبات: 31٪
فرص غير مغلقة: 8
تقييم الجودة: 4.7
```

### لشيف / مطبخ

```text
طلبات تم تجهيزها: 84
متوسط وقت التحضير: 16 دقيقة
أخطاء الطلبات: 2
هالك مرتبط: 120 ريال
تقييم التشغيل: جيد
```

### لمندوب

```text
طلبات تم تسليمها: 42
متوسط وقت التسليم: 24 دقيقة
نسبة التأخير: 2٪
تقييم العملاء: 4.8
```

## سجل الحضور

| التاريخ | الحضور | الانصراف | التأخير | الحالة |
|---|---|---|---:|---|
| اليوم | 3:58 م | — | 0 | حاضر |
| أمس | 4:02 م | 12:01 ص | 2 د | مكتمل |
| 29 مايو | 3:55 م | 12:05 ص | 0 | مكتمل |

## AI Employee Diagnosis

```text
سارة من أفضل موظفي واتساب في فرع الرياض. متوسط وقت الرد أقل من الفريق، ومعدل التحويل أعلى من المتوسط. ننصح بإسناد محادثات الحملات عالية القيمة لها أثناء وقت الذروة.
```

## Suggested Actions

- إسناد محادثات عالية القيمة
- مكافأة أداء
- تدريب موظف جديد معها
- تعديل الشفت
- إرسال إشادة
- متابعة فرص غير مغلقة

---

## 13. Performance & Productivity

### الهدف

ربط أداء الموظفين بالتشغيل الفعلي.

## أقسام الأداء

### 1. WhatsApp Team Performance

| الموظف | المحادثات | وقت الرد | التحويل | المبيعات | التقييم |
|---|---:|---:|---:|---:|---:|
| سارة | 126 | 38 ث | 31٪ | 8,900 | 4.7 |
| أحمد | 98 | 52 ث | 24٪ | 6,100 | 4.4 |
| نورة | 74 | 61 ث | 21٪ | 4,800 | 4.2 |

### 2. Kitchen Team Performance

| الموظف | الطلبات | متوسط التحضير | الأخطاء | الهالك | التقييم |
|---|---:|---:|---:|---:|---:|
| أحمد | 84 | 16 د | 2 | 120 | جيد |
| ماجد | 61 | 21 د | 5 | 260 | يحتاج متابعة |

### 3. Delivery Team Performance

يرتبط بشاشة Delivery & Drivers.

### 4. Attendance vs Operations

```text
عند نقص موظف واتساب واحد في الرياض، ارتفع متوسط وقت الرد من 42 إلى 68 ثانية.
```

## AI Insight

```text
ضعف تغطية الشفت المسائي في الرياض مرتبط بارتفاع وقت الرد وتأخير الطلبات. ننصح بإضافة موظف واتساب واحد ومساعد مطبخ خلال 7–10 مساءً.
```

---

## 14. Roles & Permissions

### الهدف

إدارة صلاحيات الموظفين داخل النظام.

## الأدوار الأساسية

### Owner

يرى كل شيء ويغير كل شيء.

### Branch Manager

يرى فرعه، الموظفين، الطلبات، التقارير التشغيلية.

### Order Agent

يدير الطلبات والمحادثات فقط.

### Kitchen Staff

يرى الطلبات المرسلة للمطبخ، دون الربحية أو بيانات العملاء المالية.

### Delivery Manager

يدير المناديب والتوصيل.

### Driver

يرى طلباته فقط.

### Accountant

يرى المبيعات، التكاليف، التقارير، المشتريات.

### Marketing Manager

يرى الحملات، العملاء، المنتجات المناسبة للتسويق، دون كل التفاصيل المالية الحساسة إلا بإذن.

## Permissions Matrix

| الصلاحية | Owner | Manager | Order Agent | Kitchen | Driver | Accountant | Marketing |
|---|---|---|---|---|---|---|---|
| رؤية المبيعات | نعم | نعم | محدود | لا | لا | نعم | محدود |
| تعديل الطلبات | نعم | نعم | نعم | لا | لا | لا | لا |
| رؤية الربحية | نعم | محدود | لا | لا | لا | نعم | محدود |
| إدارة الموظفين | نعم | فرعه فقط | لا | لا | لا | لا | لا |
| إدارة الحملات | نعم | محدود | لا | لا | لا | لا | نعم |
| تعديل المخزون | نعم | محدود | لا | لا | لا | محدود | لا |
| إدارة الصلاحيات | نعم | لا | لا | لا | لا | لا | لا |

## Actions

- إنشاء دور جديد
- تعديل صلاحية
- نسخ صلاحية
- تعطيل مستخدم
- مراجعة الوصول
- سجل النشاط

---

## 15. Attendance Issues & Requests

### الهدف

إدارة مشاكل الحضور والطلبات الخاصة بالموظفين.

## أنواع الطلبات

- طلب إجازة
- تأخير بعذر
- نسيان تسجيل حضور
- طلب تبديل شفت
- طلب خروج مبكر
- غياب
- مخالفة حضور
- تعديل يدوي

## مثال قائمة

```text
7 طلبات تحتاج مراجعة

- ماجد: تأخير 22 دقيقة بدون عذر
- خالد: طلب تبديل شفت غدًا
- نورة: طلب إجازة يوم الجمعة
- أحمد: نسيان تسجيل انصراف أمس
```

## جدول الطلبات

| الموظف | النوع | التاريخ | الحالة | المسؤول | الإجراء |
|---|---|---|---|---|---|
| ماجد | تأخير | اليوم | يحتاج مراجعة | مدير الفرع | مراجعة |
| خالد | تبديل شفت | غدًا | بانتظار الاعتماد | مدير التشغيل | اعتماد |
| نورة | إجازة | الجمعة | بانتظار الاعتماد | HR | اعتماد |
| أحمد | تعديل انصراف | أمس | يحتاج تحقق | مدير الفرع | مراجعة |

## Actions

- اعتماد
- رفض
- طلب توضيح
- إضافة ملاحظة
- تعديل يدوي
- إرسال تنبيه

---

## 16. AI Staffing Recommendations

### الهدف

تقديم توصيات ذكية لتوزيع الموظفين وتحسين التشغيل.

## Recommendation 1: دعم وقت الذروة

```text
فرع الرياض يحتاج دعمًا إضافيًا اليوم من 7 إلى 10 مساءً.

السبب:
الطلبات المتوقعة أعلى بـ 18٪ من المتوسط، ويوجد نقص في موظفي واتساب والمطبخ.
```

## Recommendation 2: إسناد موظف عالي الأداء

```text
ننصح بإسناد محادثات حملة Smoke Combo إلى سارة.

السبب:
معدل تحويلها في واتساب 31٪، أعلى من متوسط الفريق.
```

## Recommendation 3: متابعة موظف يحتاج تدريب

```text
ماجد يحتاج متابعة في المطبخ.

السبب:
متوسط التحضير أعلى من الفريق، وعدد أخطاء الطلبات والهالك المرتبط به أعلى من الطبيعي.
```

## Recommendation 4: تعديل شفت

```text
شفت الدمام المسائي ناقص موظفين.

التوصية:
نقل موظف واحد من الشفت الصباحي أو طلب موظف احتياطي.
```

## Recommendation 5: تقليل صلاحيات

```text
يوجد 4 موظفين لديهم صلاحيات أعلى من احتياج دورهم.

التوصية:
مراجعة الصلاحيات لتقليل المخاطر التشغيلية.
```

## Actions

- تطبيق التوصية
- إرسال للمدير
- تعديل الشفت
- فتح الموظف
- فتح الصلاحيات
- تجاهل

---

## 17. Employee Mobile View Specification

### الهدف

تحديد واجهة الموظف البسيطة على الموبايل.

## Home

```text
مرحبًا سارة
شفتك اليوم: 4:00 م — 12:00 ص
الحالة: لم تسجلي حضور بعد
```

## Actions

```text
تسجيل حضور
تسجيل انصراف
بدء استراحة
إنهاء استراحة
عرض الشفت
طلب إجازة
طلب تبديل شفت
عرض المهام
```

## Employee Tasks

لموظف واتساب:

```text
محادثات مسندة لك: 18
فرص تحتاج متابعة: 4
متوسط وقت ردك اليوم: 38 ثانية
```

لموظف مطبخ:

```text
طلبات قيد التحضير: 12
طلبات متأخرة: 2
ملاحظات خاصة: 3
```

## Attendance Confirmation Methods

- زر داخل التطبيق
- PIN
- QR داخل الفرع
- GPS داخل نطاق الفرع لاحقًا
- موافقة المدير للتسجيل اليدوي

## معلومات لا تظهر للموظف

- أرباح المطعم الكاملة
- رواتب الآخرين
- صلاحيات الإدارة
- تقارير حساسة
- بيانات عملاء غير لازمة لدوره

---

## 18. AI Chat داخل الشاشة

### زر

```text
اسأل AI عن الفريق
```

### أسئلة جاهزة

- من المتأخر اليوم؟
- هل الشفت المسائي مكتمل؟
- من أفضل موظف واتساب اليوم؟
- هل لدينا نقص في فرع الرياض؟
- من يحتاج تدريب؟
- هل الصلاحيات آمنة؟
- كيف أوزع الفريق وقت الذروة؟
- ما أثر الغياب على الطلبات اليوم؟
- من الموظفين المناسبين للحملة الحالية؟

## مثال رد AI

```text
فرع الرياض يحتاج دعمًا خلال وقت الذروة من 7 إلى 10 مساءً. يوجد نقص موظف واتساب ومساعد مطبخ، ومع زيادة طلبات Smoke Combo قد يرتفع وقت الرد والتحضير. ننصح بنقل موظف من جدة مؤقتًا أو تمديد شفت سارة وماجد ساعة إضافية.
```

أزرار بعد الرد:

- تعديل الشفت
- تنبيه المدير
- عرض الموظفين المتاحين
- فتح فرع الرياض
- إنشاء مهمة

---

## 19. Empty State

لو لا يوجد موظفون:

```text
لم تتم إضافة موظفين بعد.
ابدأ بإضافة فريقك وتحديد أدوارهم وصلاحياتهم حتى تتمكن من إدارة الحضور والشفتات.
```

## Actions

- إضافة موظف
- استيراد Excel
- إنشاء أدوار
- استخدام بيانات تجريبية

---

## 20. Loading State

```text
نحدث حالة الحضور...
نراجع الشفتات النشطة...
نحلل تغطية الفروع...
نقارن الأداء بالتشغيل...
نجهز توصيات توزيع الفريق...
```

---

## 21. Error State

```text
تعذر تحديث بعض بيانات الحضور.
تم عرض آخر نسخة محفوظة من البيانات.
```

## أسباب محتملة

```text
فشل تسجيل حضور
انقطاع اتصال جهاز الموظف
نقص بيانات الشفت
تعارض في جدول الموظف
```

## Actions

- إعادة التحديث
- تسجيل يدوي
- مراجعة التعارضات
- فتح سجل الأخطاء

---

## 22. Microcopy مهم

### بجانب تغطية الذروة

```text
تغطية الذروة تقارن بين عدد الموظفين المطلوبين والمتاحين بناءً على ضغط الطلبات المتوقع.
```

### بجانب الأداء

```text
مؤشرات الأداء تختلف حسب دور الموظف، مثل الردود لموظف واتساب أو وقت التحضير للمطبخ.
```

### بجانب الصلاحيات

```text
امنح كل موظف أقل صلاحية يحتاجها لأداء دوره.
```

### بجانب التسجيل اليدوي

```text
التسجيل اليدوي يحتاج موافقة مدير لتجنب أخطاء الحضور.
```

---

## 23. UX Rules للشاشة

### Rule 1: لا تجعلها HR فقط

الشاشة يجب أن تكون تشغيلية، مرتبطة بالطلبات والضغط والأداء.

### Rule 2: الحالة الحالية أهم من التاريخ

أول شيء يريد المدير معرفته:

- من حاضر الآن؟
- أين النقص؟
- ما أثر ذلك على التشغيل؟

### Rule 3: الأداء حسب الدور

لا تقارن الشيف بموظف واتساب بنفس المؤشرات.

### Rule 4: الصلاحيات جزء أساسي

لأن المنصة تحتوي بيانات مالية وتشغيلية حساسة.

### Rule 5: اجعل توصيات AI قابلة للتنفيذ

لا تقل “هناك نقص”، بل اقترح من أين نعوضه ومتى.

---

## 24. UI/Visual Direction

### الإحساس المطلوب

الشاشة يجب أن تشبه:

```text
غرفة إدارة الفريق والتشغيل
```

وليس:

```text
نظام HR تقليدي
```

### الأسلوب

- Cards لحالة الفريق
- Attendance board مباشر
- جدول موظفين قوي
- Shifts scheduler واضح
- Profile drawer غني
- Permissions matrix
- AI staffing cards
- Badges للحضور والتأخير والصلاحيات
- RTL SaaS احترافي

---

## 25. Suggested Layout Structure

### أعلى الشاشة

- Header + Filters
- Workforce Summary Cards

### منتصف الشاشة

- Live Attendance Board
- Employees Table
- Shifts Schedule

### جانب الشاشة

- AI Staffing Recommendations
- Attendance Issues
- Role/Permission Alerts

### Drawer

- Employee Profile
- Attendance History
- Performance
- Permissions

---

## 26. بيانات تجريبية للشاشة

## Restaurant

```text
برجر هاوس
```

## Summary

```text
إجمالي الموظفين: 48
حاضرون الآن: 31
متأخرون اليوم: 5
غياب اليوم: 3
شفتات نشطة: 6
تغطية وقت الذروة: 82٪
أفضل أداء: سارة
تنبيهات الفريق: 7
```

## Main Employee

```text
سارة خالد
الدور: موظفة واتساب
الفرع: الرياض — النرجس
الحالة: حاضر
متوسط وقت الرد: 38 ثانية
معدل التحويل: 31٪
الأداء: ممتاز
```

## Main AI Recommendation

```text
فرع الرياض يحتاج موظف واتساب إضافي ومساعد مطبخ خلال 7–10 مساءً بسبب ضغط حملة Smoke Combo.
```

---

## 27. Flow من هذه الشاشة إلى شاشات أخرى

### Flow 1: من نقص شفت إلى تعديل التشغيل

1. AI يكتشف نقصًا في فرع الرياض.
2. المدير يفتح الشفت المسائي.
3. يضيف موظفًا أو ينقل موظفًا من فرع آخر.
4. يتم إشعار الموظف.
5. تنخفض مؤشرات التأخير في الطلبات.

### Flow 2: من أداء واتساب إلى حملة

1. النظام يكتشف أن سارة أفضل موظفة تحويل.
2. AI Campaign Studio يقترح إسناد محادثات الحملة لها.
3. WhatsApp Sales Hub يوجه فرص عالية القيمة إليها.
4. يتم قياس التحويل.

### Flow 3: من تأخير مطبخ إلى تدريب

1. النظام يكتشف أن موظفًا يسبب تأخيرًا أو أخطاء.
2. يظهر في Performance.
3. يتم إنشاء مهمة تدريب.
4. تتم متابعة التحسن.

### Flow 4: من صلاحية عالية إلى مراجعة

1. النظام يكتشف صلاحيات غير مناسبة.
2. المدير يفتح Permissions.
3. يقلل الصلاحية.
4. يسجل النظام التغيير.

---

## 28. Backend Logic المطلوب

## Attendance Status

```text
Attendance Status =
Scheduled Shift
+ Check-in Time
+ Check-out Time
+ Break Status
```

## Late Minutes

```text
Late Minutes =
Actual Check-in Time - Scheduled Start Time
```

## Shift Coverage

```text
Shift Coverage =
Available Staff / Required Staff
```

## Required Staff Forecast

```text
Required Staff =
Expected Orders
+ Active Campaign Pressure
+ Historical Peak Load
+ Role-Based Productivity
```

## Employee Performance Score

```text
Employee Performance Score =
Role-Specific KPIs
+ Attendance Reliability
+ Task Completion
- Errors
- Delay Impact
```

## Permission Risk

```text
Permission Risk =
Access Level
- Role Required Access
+ Sensitive Data Exposure
```

---

## 29. Components Needed

## UI Components

- WorkforceSummaryCard
- LiveAttendanceBoard
- BranchStaffCoverageCard
- EmployeesTable
- EmployeeStatusBadge
- ShiftScheduleTable
- ShiftCard
- EmployeeProfileDrawer
- AttendanceHistoryTable
- EmployeePerformancePanel
- PermissionsMatrix
- AttendanceRequestsTable
- AIStaffingRecommendationCard
- EmployeeMobilePreview
- AddEmployeeModal
- CreateShiftModal

---

## 30. Permissions

### Owner

يرى ويدير كل شيء.

### Operations Manager

يدير:

- الشفتات
- الحضور
- توزيع الموظفين
- الأداء
- طلبات الإجازة

### Branch Manager

يدير موظفي فرعه فقط.

### HR / Admin

يدير:

- بيانات الموظفين
- الحضور
- الإجازات
- التقارير

### Employee

يرى بياناته فقط، شفته، حضوره، مهامه.

### Accountant

يرى الحضور المرتبط بالرواتب لاحقًا، ولا يرى تفاصيل الأداء إلا بإذن.

---

## 31. Investor Demo Notes

هذه الشاشة تثبت أن المنصة تدير العنصر البشري في التشغيل.

## لحظة الإبهار

اعرض:

```text
حملة Smoke Combo زادت الطلبات
→ وقت الذروة يحتاج موظفين أكثر
→ AI اكتشف نقصًا في واتساب والمطبخ
→ اقترح تعديل الشفت
→ ربط ذلك بانخفاض التأخير وزيادة التحويل
```

ثم قل:

> هنا المنصة لا تدير الطلبات فقط، بل تفهم أن نمو المبيعات يحتاج فريقًا مناسبًا في الوقت المناسب.

---

## 32. Prompt جاهز لتصميم الشاشة في Claude / UI Tool

```text
You are a world-class SaaS product designer and UI/UX expert designing an Arabic RTL AI-powered restaurant operating system for the Saudi/GCC market.

Design the "Employees & Attendance" screen for a premium restaurant SaaS platform.

The purpose of this screen:
Help restaurant owners and managers manage employees, attendance, shifts, roles, permissions, and operational performance. The screen should connect workforce coverage with order pressure, WhatsApp response times, kitchen delays, delivery performance, and role-based productivity.

Product context:
The SaaS helps restaurants manage sales, WhatsApp, orders, delivery, inventory, costs, and team operations in one AI-powered operating system.

Screen sections:
1. Top header and filters:
- Title: Employees & Attendance / الموظفون والحضور والانصراف
- Branch filter
- Role filter
- Attendance status filter
- Shift filter
- Permission filter
- Buttons: Add Employee, Create Shift, Manual Check-in, Leave Management, Manage Permissions, Attendance Report, Ask AI, Export
- Data status

2. Workforce Summary Cards:
- Total employees: 48
- Present now: 31
- Late today: 5
- Absences today: 3
- Active shifts: 6
- Peak coverage: 82%
- Best performer today: Sara
- Team alerts: 7

3. Live Attendance Board:
Show branch coverage cards for Riyadh, Jeddah, Dammam.
Include required staff, present staff, shortage, status.
Include role distribution table.

4. Employees Table:
Rows:
Sara Khaled, Ahmed Nasser, Khaled Salem, Nora Fahad, Majed Ali, Waleed Hassan.
Columns:
Employee, role, branch, status, shift, check-in time, late minutes, today performance, permission, action.

5. Shifts Schedule:
Daily/weekly shift schedule.
Show morning, evening, dinner peak shifts, required staff, assigned staff, shortage, status.
Include AI shift insight.

6. Employee Profile Drawer:
For Sara Khaled:
Basic info, branch, role, status, attendance KPIs, WhatsApp performance KPIs, attendance history, AI diagnosis, suggested actions.

7. Performance & Productivity:
Role-specific performance:
WhatsApp team, kitchen team, delivery team.
Show attendance vs operations insight.

8. Roles & Permissions:
Permission matrix for Owner, Manager, Order Agent, Kitchen, Driver, Accountant, Marketing.
Include actions to edit roles and review access.

9. Attendance Issues & Requests:
Leave requests, late excuses, missed check-in, shift swap, early leave.
Include table and approve/reject actions.

10. AI Staffing Recommendations:
Cards:
- Add staff during peak hours
- Assign high-value WhatsApp conversations to Sara
- Train underperforming kitchen staff
- Fix evening shift shortage
- Review excessive permissions

11. Employee Mobile View:
Simple mobile preview for employee check-in, check-out, break, shift view, leave request, task view.

UI requirements:
- Arabic RTL
- Premium SaaS dashboard
- Operational workforce management, not traditional HR only
- Connect people to business operations
- Use cards, attendance board, tables, shift scheduler, drawer, permission matrix, and AI recommendations
```

---

## 33. Prompt جاهز للبرمجة في Cursor / Claude Code

```text
Build a production-ready Arabic RTL "Employees & Attendance" page for an AI-powered restaurant SaaS platform called RestoMind AI.

Tech assumptions:
- React / Next.js
- Tailwind CSS
- Component-based architecture
- Mock data only for now
- No backend integration yet
- RTL Arabic layout
- Responsive desktop-first SaaS dashboard

Page goal:
The page helps restaurant teams manage employees, attendance, shifts, role-based performance, and permissions.

Required sections:

1. Sidebar navigation:
Dashboard, Sales & Profit, Orders, Products, Customers, WhatsApp Hub, AI Campaign Studio, Ads & Social, Inventory, Delivery, Employees, Reports, Integrations, Settings.

2. Top Header:
- Title: الموظفون والحضور والانصراف
- Subtitle: أدر فريق المطعم، الشفتات، والحضور من مكان واحد
- Filters: الفرع، الدور، حالة الحضور، الشفت، الصلاحية
- Buttons: إضافة موظف، إنشاء شفت، تسجيل حضور يدوي، إدارة الإجازات، إدارة الصلاحيات، تقرير الحضور، اسأل AI، تصدير

3. Workforce Summary Cards:
- إجمالي الموظفين: 48
- حاضرون الآن: 31
- متأخرون اليوم: 5
- غياب اليوم: 3
- شفتات نشطة: 6
- تغطية وقت الذروة: 82%
- أفضل أداء: سارة
- تنبيهات الفريق: 7

4. Live Attendance Board:
Branch cards:
- الرياض: required 14, present 11, shortage 3, medium pressure
- جدة: required 9, present 9, no shortage, good
- الدمام: required 8, present 6, shortage 2, needs support
Role distribution table:
WhatsApp, kitchen, cashier, delivery.

5. Employees Table:
Rows:
سارة خالد, أحمد ناصر, خالد سالم, نورة فهد, ماجد علي, وليد حسن.
Columns:
الموظف، الدور، الفرع، الحالة، الشفت، وقت الحضور، التأخير، أداء اليوم، الصلاحية، الإجراء.

6. Shifts Schedule:
Table for shifts:
صباحي، مسائي، ذروة العشاء by branch.
Show required staff, assigned staff, shortage, status.
Include shift card for dinner peak Riyadh.

7. Employee Profile Drawer:
For سارة خالد:
- Role: WhatsApp employee
- Branch: Riyadh
- Attendance KPIs
- WhatsApp KPIs: conversations 126, response time 38 sec, conversion 31%, open opportunities 8, quality rating 4.7
- Attendance history
- AI diagnosis
- Suggested actions

8. Performance & Productivity:
Tables for:
- WhatsApp team performance
- Kitchen team performance
- Delivery team performance summary
- Attendance vs operations insight

9. Roles & Permissions:
Permission matrix for Owner, Manager, Order Agent, Kitchen, Driver, Accountant, Marketing.
Actions to edit, clone, disable, review access.

10. Attendance Issues & Requests:
Table:
Majed late, Khaled shift swap, Nora leave request, Ahmed missed checkout.
Actions: approve, reject, ask for clarification.

11. AI Staffing Recommendations:
Cards:
- Riyadh needs extra peak staff
- Assign Smoke Combo campaign conversations to Sara
- Majed needs kitchen training
- Dammam evening shift shortage
- Review high permissions

12. Employee Mobile View Preview:
Mobile card:
Welcome Sara, today shift, check-in status.
Buttons:
تسجيل حضور، تسجيل انصراف، بدء استراحة، إنهاء استراحة، عرض الشفت، طلب إجازة، طلب تبديل شفت، عرض المهام.

Design requirements:
- Premium Arabic RTL SaaS dashboard
- Operational workforce management feel
- Strong live attendance board
- Clear role-based performance
- Permissions matrix should be clean
- Use reusable components:
WorkforceSummaryCard, LiveAttendanceBoard, BranchStaffCoverageCard, EmployeesTable, EmployeeStatusBadge, ShiftScheduleTable, ShiftCard, EmployeeProfileDrawer, AttendanceHistoryTable, EmployeePerformancePanel, PermissionsMatrix, AttendanceRequestsTable, AIStaffingRecommendationCard, EmployeeMobilePreview.
```

---

## 34. ملخص الشاشة في سطر واحد

**Employees & Attendance هي الشاشة التي تدير الموظفين والحضور والشفتات والصلاحيات، وتربط قوة الفريق مباشرة بسرعة الرد، التحضير، التوصيل، وجودة التشغيل داخل المطعم.**
