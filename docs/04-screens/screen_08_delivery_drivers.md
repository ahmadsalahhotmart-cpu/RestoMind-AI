# Screen 08 — Delivery & Drivers  
## شاشة إدارة التوصيل والمناديب

---

## 1. الهدف من الشاشة

هذه الشاشة هي مركز إدارة التوصيل الخاص بالمطعم.

هدفها أن تساعد المطعم على:

> إسناد الطلب للمندوب الأنسب، متابعة حالة التوصيل، قياس أداء كل مندوب، معرفة المناطق المربحة أو المكلفة، وتقليل التأخير وتكلفة التوصيل.

هذه الشاشة لا تكون مجرد قائمة مناديب، بل تكون:

# **Delivery Operations Intelligence**

أي مركز ذكاء عمليات التوصيل.

---

## 2. موقع الشاشة داخل المنتج

هذه الشاشة تأتي بعد:

```text
Order Ready
→ Assign Driver
→ Driver Picks Up
→ Out for Delivery
→ Delivered
→ Customer Rating
→ Driver Performance Report
```

وترتبط مباشرة بـ:

- **Orders Management**
- **Main Dashboard**
- **Sales & Profit Intelligence**
- **Customers CRM**
- **Reports Center**
- **Branches**
- **AI Daily Advisor**

---

## 3. المستخدمون المستهدفون

### 1. مسؤول التوصيل

يسند الطلبات، يتابع المناديب، يتدخل عند التأخير.

### 2. مدير الفرع

يراقب أداء التوصيل في فرعه.

### 3. صاحب المطعم

يرى تكلفة التوصيل، جودة الخدمة، أداء المناديب، وتأثيرها على الربح.

### 4. المندوب

يرى الطلبات الخاصة به فقط من Driver View أو Mobile View.

### 5. المستثمر في Demo Mode

يرى أن المنتج لا يكتفي بإنشاء الطلب، بل يدير التوصيل ويقيس الأداء.

---

## 4. الفكرة النفسية للشاشة

المطاعم التي تعتمد على توصيل خاص تواجه مشاكل مثل:

- تأخير الطلبات
- سوء توزيع الطلبات
- مناديب مشغولين ومناديب متاحين
- مناطق بعيدة تستهلك تكلفة عالية
- عدم وضوح أداء كل مندوب
- شكاوى بسبب التوصيل
- صعوبة معرفة هل التوصيل الخاص مربح أم مكلف
- عدم وجود ربط بين الطلب والمندوب والعميل والتقييم

هذه الشاشة تقول:

# **التوصيل أصبح عملية قابلة للتحكم والقياس والتحسين**

كل مندوب وكل طلب وكل منطقة لهم:

- حالة
- وقت
- تكلفة
- تقييم
- أداء
- تأخير
- ربحية
- توصية ذكية

---

## 5. الوعد داخل الشاشة

### الجملة الأساسية

**أدر مناديبك وطلبات التوصيل بذكاء من مكان واحد.**

### جملة داعمة

**اسند الطلب للمندوب الأنسب، راقب التأخير والتكلفة، وحسّن أداء التوصيل بناءً على المنطقة والضغط والتقييم.**

---

## 6. Layout العام للشاشة

تقسم الشاشة إلى 10 مناطق رئيسية:

1. **Top Header & Filters**
2. **Delivery Summary Cards**
3. **Live Delivery Map / Area View**
4. **Active Deliveries Table**
5. **Drivers List & Availability**
6. **Driver Details Drawer**
7. **AI Driver Assignment**
8. **Delivery Performance Analytics**
9. **Delivery Issues & Delays**
10. **Driver Mobile View Specification**

---

## 7. Top Header & Filters

### الهدف

تصفية وتتبع التوصيل حسب الفرع والمنطقة والحالة والمندوب.

### العنوان

```text
Delivery & Drivers
إدارة التوصيل والمناديب
```

### الفلاتر

- الفترة:
  - اليوم
  - أمس
  - آخر 7 أيام
  - هذا الشهر
  - فترة مخصصة

- الفرع:
  - كل الفروع
  - الرياض — النرجس
  - جدة — السلامة
  - الدمام — الشاطئ

- حالة الطلب:
  - جاهز للإسناد
  - مسند لمندوب
  - تم الاستلام
  - في الطريق
  - تم التسليم
  - متأخر
  - فشل التسليم
  - يحتاج تدخل

- حالة المندوب:
  - متاح
  - مشغول
  - في الطريق
  - متوقف مؤقتًا
  - خارج الخدمة

- المنطقة:
  - النرجس
  - الياسمين
  - الملقا
  - العليا
  - الروضة

- نوع الطلب:
  - واتساب
  - تطبيقات
  - موقع
  - اتصال
  - داخلي

### أزرار أعلى الشاشة

```text
إسناد تلقائي
إضافة مندوب
عرض الخريطة
تقرير التوصيل
إعدادات المناطق
اسأل AI
تصدير
```

### حالة البيانات

```text
آخر تحديث: الآن
طلبات توصيل نشطة: 58
مناديب متاحون: 9
طلبات متأخرة: 7
متوسط وقت التوصيل: 34 دقيقة
```

---

## 8. Delivery Summary Cards

### الهدف

عرض ملخص فوري لحالة التوصيل.

عدد الكروت المقترح: 8.

### Card 1: طلبات التوصيل النشطة

```text
طلبات توصيل نشطة
58 طلب
```

### Card 2: جاهزة للإسناد

```text
جاهزة للإسناد
14 طلب
تحتاج مندوب
```

### Card 3: مع المناديب

```text
مع المناديب
31 طلب
في الطريق
```

### Card 4: تم التسليم

```text
تم التسليم
326 طلب
اليوم
```

### Card 5: طلبات متأخرة

```text
طلبات متأخرة
7 طلبات
تحتاج تدخل
```

### Card 6: متوسط وقت التوصيل

```text
متوسط وقت التوصيل
34 دقيقة
-8٪ عن أمس
```

### Card 7: تكلفة التوصيل

```text
تكلفة التوصيل
2,120 ريال
اليوم
```

### Card 8: أفضل مندوب اليوم

```text
أفضل مندوب
خالد
42 طلب / تقييم 4.8
```

---

## 9. Live Delivery Map / Area View

### الهدف

عرض ضغط التوصيل حسب المناطق وحالة المناديب والطلبات.

### ملاحظة مهمة

في النسخة الأولى يمكن استخدام **Mock Map / Area Cards** بدل خريطة حقيقية.  
لاحقًا يتم ربط خرائط Google أو Mapbox.

### عناصر الخريطة

- الطلبات الجاهزة
- الطلبات في الطريق
- مواقع المناديب
- المناطق المزدحمة
- الطلبات المتأخرة
- أفضل مسار مقترح
- الفروع

### Area Cards بديلة

| المنطقة | الطلبات النشطة | المتأخرة | متوسط التسليم | التكلفة | الحالة |
|---|---:|---:|---:|---:|---|
| النرجس | 18 | 2 | 29 د | 7 ريال | جيد |
| الياسمين | 21 | 4 | 41 د | 10 ريال | ضغط عالي |
| الملقا | 9 | 1 | 36 د | 9 ريال | متوسط |
| العليا | 6 | 0 | 31 د | 8 ريال | جيد |
| الروضة | 4 | 0 | 27 د | 7 ريال | ممتاز |

### AI Insight

```text
منطقة الياسمين عليها ضغط مرتفع الآن، ويوجد 4 طلبات متأخرة. ننصح بإسناد الطلبات الجديدة إلى خالد وفهد بدل أحمد لأنه يحمل 3 طلبات بالفعل.
```

### Actions

```text
عرض طلبات المنطقة
إسناد تلقائي للمنطقة
إرسال تحديث للعملاء
تنبيه المناديب
```

---

## 10. Active Deliveries Table

### الهدف

عرض كل طلبات التوصيل النشطة.

### الأعمدة المقترحة

| الطلب | العميل | المنطقة | الفرع | المندوب | الحالة | وقت الاستلام | ETA | التأخير | القيمة | الإجراء |
|---|---|---|---|---|---|---|---|---|---:|---|
| #10482 | سارة خالد | الياسمين | الرياض | خالد | في الطريق | 6:35 م | 6:55 م | لا | 69 | تتبع |
| #10480 | عبدالله ناصر | النرجس | الرياض | فهد | جاهز للإسناد | — | — | — | 74 | إسناد |
| #10478 | خالد سالم | الملقا | الدمام | أحمد | متأخر | 6:10 م | 6:35 م | +12 د | 69 | تدخل |
| #10477 | نورة فهد | العليا | جدة | وليد | تم الاستلام | 6:28 م | 6:52 م | لا | 38 | عرض |
| #10476 | محمد العتيبي | النرجس | الرياض | خالد | في الطريق | 6:30 م | 6:48 م | لا | 109 | عرض |

### Badges مهمة

- جاهز للإسناد
- مسند
- تم الاستلام
- في الطريق
- تم التسليم
- متأخر
- فشل التسليم
- VIP
- حملة
- عالي القيمة

### Actions لكل طلب

- إسناد مندوب
- تغيير مندوب
- تتبع
- إرسال تحديث للعميل
- اتصال بالمندوب
- تصعيد
- إلغاء التوصيل
- إضافة ملاحظة

---

## 11. Drivers List & Availability

### الهدف

عرض حالة المناديب وأدائهم الفوري.

### الأعمدة المقترحة

| المندوب | الحالة | المنطقة الحالية | الطلبات النشطة | تم التسليم اليوم | متوسط التسليم | التقييم | التأخير | الإجراء |
|---|---|---|---:|---:|---:|---:|---:|---|
| خالد | متاح | النرجس | 1 | 42 | 24 د | 4.8 | 2٪ | إسناد |
| أحمد | مشغول | الياسمين | 3 | 35 | 31 د | 4.5 | 9٪ | عرض |
| فهد | متاح | العليا | 0 | 28 | 27 د | 4.6 | 4٪ | إسناد |
| وليد | في الطريق | جدة | 2 | 31 | 29 د | 4.7 | 3٪ | عرض |
| ماجد | خارج الخدمة | — | 0 | 18 | 34 د | 4.2 | 12٪ | مراجعة |

### Driver Status

- متاح
- مشغول
- في الطريق
- استراحة
- خارج الخدمة
- يحتاج مراجعة

### Actions لكل مندوب

- إسناد طلب
- عرض التفاصيل
- تغيير الحالة
- إرسال رسالة
- عرض المسار
- إيقاف مؤقت
- تقييم الأداء

---

## 12. Driver Details Drawer

### الهدف

عرض تفاصيل أداء المندوب.

### مثال

```text
المندوب: خالد
الحالة: متاح
التقييم: 4.8
```

### KPIs

```text
طلبات اليوم: 42
طلبات مكتملة: 40
طلبات نشطة: 1
متوسط وقت التسليم: 24 دقيقة
نسبة التأخير: 2٪
تقييم العملاء: 4.8
إجمالي العمولة: 320 ريال
```

### Current Orders

| الطلب | المنطقة | الحالة | ETA |
|---|---|---|---|
| #10482 | الياسمين | في الطريق | 6:55 م |

### Performance by Area

| المنطقة | الطلبات | متوسط الوقت | التقييم |
|---|---:|---:|---:|
| النرجس | 18 | 22 د | 4.9 |
| الياسمين | 14 | 27 د | 4.7 |
| العليا | 10 | 25 د | 4.8 |

### AI Driver Diagnosis

```text
خالد هو أفضل مندوب لمناطق النرجس والياسمين اليوم، بسبب انخفاض التأخير وارتفاع التقييم. مناسب لإسناد الطلبات عالية القيمة أو عملاء VIP.
```

### Suggested Actions

- إسناد طلب جديد
- إعطاؤه طلبات VIP
- استخدامه في الياسمين
- عدم تحميله أكثر من طلبين في وقت واحد
- إرسال إشادة للأداء

---

## 13. AI Driver Assignment

### الهدف

اقتراح أفضل مندوب لكل طلب بناءً على البيانات.

### العوامل المستخدمة

- قرب المندوب من الفرع أو العميل
- عدد الطلبات الحالية
- متوسط وقت التسليم
- أداء المندوب في المنطقة
- تقييم العملاء
- حالة العميل VIP أو عادي
- قيمة الطلب
- تأخر الطلب
- تكلفة التوصيل

### مثال توصية

```text
الطلب #10482 — سارة خالد

المندوب المقترح:
خالد

سبب الاختيار:
- الأقرب لمنطقة الياسمين
- لديه طلب واحد فقط حاليًا
- متوسط تسليمه في الياسمين 27 دقيقة
- تقييمه 4.8
- الطلب من حملة استرجاع ويجب تسليمه بسرعة للحفاظ على تجربة العميل
```

### أزرار

```text
إسناد لخالد
عرض بدائل
إسناد تلقائي
إسناد يدوي
```

### بدائل

| المندوب | السبب | الدرجة |
|---|---|---:|
| خالد | أقرب وأفضل تقييم | 92٪ |
| فهد | متاح لكن أبعد | 81٪ |
| أحمد | قريب لكن مشغول | 64٪ |

---

## 14. Delivery Performance Analytics

### الهدف

تحليل أداء التوصيل بشكل أعمق.

### الأقسام

#### 1. Delivery Time Trend

يعرض متوسط وقت التوصيل يوميًا.

```text
متوسط التوصيل انخفض من 39 إلى 34 دقيقة خلال آخر 7 أيام.
```

#### 2. Delivery Cost by Area

| المنطقة | الطلبات | التكلفة | متوسط التكلفة | الربحية |
|---|---:|---:|---:|---|
| النرجس | 180 | 1,260 | 7 | جيد |
| الياسمين | 210 | 2,100 | 10 | يحتاج تحسين |
| الملقا | 95 | 855 | 9 | متوسط |

#### 3. Driver Leaderboard

| المندوب | الطلبات | متوسط الوقت | التقييم | التأخير |
|---|---:|---:|---:|---:|
| خالد | 42 | 24 د | 4.8 | 2٪ |
| وليد | 31 | 29 د | 4.7 | 3٪ |
| فهد | 28 | 27 د | 4.6 | 4٪ |

#### 4. Delayed Deliveries Analysis

```text
أغلب التأخير يحدث في منطقة الياسمين بين 7 و9 مساءً.
```

#### 5. Profit Impact

```text
تكلفة التوصيل في الياسمين أعلى بنسبة 28٪ من متوسط المناطق، مما يقلل هامش ربح الطلبات الصغيرة.
```

---

## 15. Delivery Issues & Delays

### الهدف

إدارة مشاكل التوصيل بشكل سريع.

### أنواع المشاكل

- مندوب متأخر
- عنوان غير واضح
- العميل لا يرد
- طلب لم يتم استلامه
- فشل التسليم
- شكوى من المندوب
- شكوى من العميل
- تكلفة توصيل عالية
- منطقة مزدحمة
- مندوب غير متاح

### مثال

```text
7 طلبات متأخرة
4 في منطقة الياسمين
2 بسبب عدم رد العميل
1 بسبب عنوان ناقص
```

### AI Prioritization

```text
ابدأ بالطلبات المتأخرة لعملاء VIP أو الطلبات القادمة من حملات مدفوعة، لأنها تؤثر على ولاء العملاء ونتائج الحملات.
```

### Actions

- إرسال رسالة للعميل
- الاتصال بالمندوب
- تغيير المندوب
- تحديث ETA
- تصعيد لمدير
- تعويض العميل
- إغلاق المشكلة

---

## 16. Driver Mobile View Specification

### الهدف

تحديد شاشة المندوب سواء كتطبيق موبايل أو Web Mobile View.

### شاشة المندوب الرئيسية

#### Header

```text
مرحبًا خالد
طلباتك اليوم: 42
طلبات نشطة: 1
```

#### Active Order Card

```text
طلب #10482
العميل: سارة خالد
المنطقة: الياسمين
العنوان: يظهر للمندوب
الإجمالي: 69 ريال
الدفع: عند الاستلام
الحالة: في الطريق
ETA: 6:55 م
```

#### Actions للمندوب

```text
تم استلام الطلب
في الطريق
وصلت للعميل
تم التسليم
تعذر التسليم
اتصال بالعميل
فتح الخريطة
إضافة ملاحظة
```

### معلومات لا يجب إظهارها للمندوب

- صافي ربح الطلب
- تكلفة المنتج
- بيانات الحملات
- قيمة العميل المالية الكاملة
- تحليلات المطعم

### Delivery Proof

- كود تسليم
- صورة اختيارية
- توقيع لاحقًا
- تأكيد GPS لاحقًا

---

## 17. AI Chat داخل الشاشة

### زر

```text
اسأل AI عن التوصيل
```

### أسئلة جاهزة

- من أفضل مندوب لهذا الطلب؟
- لماذا تأخرت طلبات الياسمين؟
- ما المنطقة الأعلى تكلفة؟
- أي مندوب يحتاج متابعة؟
- كيف أقلل وقت التوصيل اليوم؟
- ما الطلبات التي تحتاج تدخل فوري؟
- هل التوصيل الخاص مربح؟
- من أفضل مندوب اليوم؟
- ما أفضل توزيع للطلبات الحالية؟

### مثال رد AI

```text
أفضل توزيع الآن هو إسناد طلبات الياسمين إلى خالد وفهد، وترك أحمد يكمل الطلبات الحالية لأنه يحمل 3 طلبات بالفعل. منطقة الياسمين عليها ضغط مرتفع وتسبب 57٪ من التأخيرات الحالية.
```

أزرار بعد الرد:

- تطبيق التوزيع
- عرض الطلبات
- إرسال تحديث للعملاء
- تنبيه المناديب

---

## 18. Empty State

لو لا يوجد مناديب:

```text
لم تتم إضافة مناديب بعد.
أضف مناديبك أو استخدم وضع التجربة لعرض بيانات توصيل تجريبية.
```

### Actions

- إضافة مندوب
- استيراد مناديب
- إعداد مناطق التوصيل
- استخدام بيانات تجريبية

---

## 19. Loading State

```text
نحدث مواقع المناديب...
نراجع الطلبات الجاهزة للتسليم...
نحسب أفضل مندوب لكل طلب...
نحلل التأخيرات...
نجهز توصيات التوصيل...
```

---

## 20. Error State

```text
تعذر تحديث بيانات التوصيل.
تم عرض آخر نسخة محفوظة من البيانات.
```

### أسباب محتملة

```text
فشل تحديث موقع المندوب
فشل مزامنة حالة الطلب
انقطاع الاتصال بتطبيق المندوب
نقص بيانات العنوان
```

### Actions

- إعادة التحديث
- إسناد يدوي
- فتح الطلبات الناقصة
- الاتصال بالمندوب

---

## 21. Microcopy مهم

### بجانب AI Assignment

```text
اقتراح المندوب مبني على القرب، عدد الطلبات الحالية، الأداء السابق في المنطقة، والتقييم.
```

### بجانب تكلفة التوصيل

```text
تكلفة التوصيل تؤثر مباشرة على هامش ربح الطلب، خصوصًا في الطلبات الصغيرة أو المناطق البعيدة.
```

### بجانب التأخير

```text
يتم اعتبار الطلب متأخرًا عند تجاوز وقت الوصول المتوقع.
```

### بجانب Driver Rating

```text
تقييم المندوب يعتمد على سرعة التسليم، شكاوى العملاء، ونسبة الالتزام.
```

---

## 22. UX Rules للشاشة

### Rule 1: الإسناد يجب أن يكون سريعًا

لا تجعل مسؤول التوصيل يبحث كثيرًا.  
اعرض أفضل مندوب مباشرة.

### Rule 2: لا تعرض المناديب كأسماء فقط

اعرض:

- الحالة
- الحمل الحالي
- المنطقة
- الأداء
- التقييم

### Rule 3: التأخير يجب أن يكون واضحًا جدًا

الطلبات المتأخرة تحتاج لون وتنبيه وإجراء فوري.

### Rule 4: اربط التوصيل بالربح

منطقة توصيل مكلفة قد تقتل هامش الطلب.

### Rule 5: Driver View يجب أن يكون بسيطًا جدًا

المندوب لا يحتاج Dashboard، يحتاج تنفيذ سريع.

---

## 23. UI/Visual Direction

### الإحساس المطلوب

الشاشة يجب أن تشبه:

```text
غرفة عمليات التوصيل الحي
```

وليس:

```text
قائمة مناديب تقليدية
```

### الأسلوب

- Live operations feel
- Map أو Area View
- Cards للمناديب
- Table للطلبات النشطة
- AI recommendation واضح
- Badges للحالة والتأخير
- Panel لتفاصيل المندوب
- Driver Mobile View بسيط
- RTL SaaS احترافي

---

## 24. Suggested Layout Structure

### Desktop Layout

#### أعلى الشاشة

- Header + Filters
- Delivery Summary Cards

#### منتصف الشاشة

- Live Map / Area View
- Active Deliveries Table

#### جانب الشاشة

- Drivers List
- AI Driver Assignment
- Issues & Delays

#### Drawer

- Driver Details
- Delivery Details
- Performance by Area

---

## 25. بيانات تجريبية للشاشة

### Restaurant

```text
برجر هاوس
```

### Summary

```text
طلبات توصيل نشطة: 58
جاهزة للإسناد: 14
مع المناديب: 31
تم التسليم: 326
طلبات متأخرة: 7
متوسط التوصيل: 34 دقيقة
تكلفة التوصيل: 2,120 ريال
أفضل مندوب: خالد
```

### Main Driver

```text
خالد
الحالة: متاح
طلبات اليوم: 42
متوسط التسليم: 24 دقيقة
التقييم: 4.8
نسبة التأخير: 2٪
أفضل منطقة: النرجس والياسمين
```

### Main Delivery

```text
طلب #10482
العميل: سارة خالد
المنطقة: الياسمين
الحالة: في الطريق
المندوب: خالد
ETA: 6:55 م
القيمة: 69 ريال
```

---

## 26. Flow من هذه الشاشة إلى شاشات أخرى

### Flow 1: من Order Ready إلى إسناد مندوب

1. الطلب يصبح جاهزًا في Orders Management.
2. يظهر في Delivery & Drivers.
3. AI يقترح أفضل مندوب.
4. مسؤول التوصيل يعتمد.
5. المندوب يستلم الطلب.

### Flow 2: من تأخير إلى تدخل

1. طلب يتأخر.
2. يظهر في Issues & Delays.
3. AI يقترح إجراء.
4. يتم إرسال تحديث للعميل أو تغيير المندوب.

### Flow 3: من التسليم إلى التقرير

1. المندوب يضغط “تم التسليم”.
2. الطلب يكتمل.
3. يتم تحديث Orders, Customer Profile, Sales & Profit.
4. يدخل تقييم المندوب في Performance.

---

## 27. Backend Logic المطلوب

### Driver Availability

```text
Driver Availability =
Online Status
+ Current Orders Count
+ Last Activity
```

### Delivery ETA

```text
ETA =
Distance Time
+ Driver Current Load
+ Area Traffic Factor
+ Preparation Completion Time
```

### Driver Score

```text
Driver Score =
Availability
+ Distance Proximity
+ Area Performance
+ Average Delivery Time
+ Rating
- Current Load
- Delay Risk
```

### Delivery Delay

```text
Delivery Delay =
Current Time > Estimated Delivery Time
```

### Delivery Cost Impact

```text
Delivery Cost Impact =
Delivery Cost / Order Gross Profit
```

### Best Driver Recommendation

```text
Best Driver =
Highest Driver Score for selected order
```

---

## 28. Components Needed

### UI Components

- DeliverySummaryCard
- LiveDeliveryMap
- AreaPerformanceCard
- ActiveDeliveriesTable
- DeliveryStatusBadge
- DriversList
- DriverStatusBadge
- DriverDetailsDrawer
- DriverPerformanceTable
- AIDriverAssignmentCard
- DeliveryIssuesCenter
- DeliveryAnalyticsChart
- DriverMobileOrderCard
- AssignDriverModal
- DeliveryTimeline

---

## 29. Permissions

### Owner

يرى كل بيانات التوصيل، التكلفة، الأداء، والتقارير.

### Branch Manager

يرى توصيلات فرعه والمناديب المرتبطين به.

### Delivery Manager

يمكنه:

- إسناد الطلبات
- تغيير المندوب
- تحديث الحالة
- حل المشاكل
- عرض التقارير

### Driver

يرى:

- طلباته فقط
- بيانات العميل اللازمة للتسليم
- العنوان
- الاتصال
- تحديث الحالة

ولا يرى:

- الربحية
- تفاصيل الحملات
- قيمة العميل
- تقارير الإدارة

### Order Agent

يرى حالة التوصيل ويرسل تحديث للعميل، لكنه لا يغير توزيع المناديب إلا بصلاحية.

---

## 30. Investor Demo Notes

هذه الشاشة تثبت أن المنتج يغلق العملية بعد البيع.

### لحظة الإبهار

اعرض:

```text
طلب #10482 جاهز للتسليم
AI يقترح خالد بنسبة 92٪
السبب: الأقرب + أقل حمل + أفضل تقييم في المنطقة
```

ثم:

```text
إسناد لخالد
→ تحديث حالة الطلب
→ إرسال تحديث للعميل
→ التسليم
→ تحديث التقارير
```

وقل:

> هنا المنصة لا تكتفي بزيادة الطلبات، بل تساعد المطعم على تسليمها بكفاءة وتقليل التأخير والتكلفة.

---

## 31. Prompt جاهز لتصميم الشاشة في Claude / UI Tool

```text
You are a world-class SaaS product designer and UI/UX expert designing an Arabic RTL AI-powered restaurant operating system for the Saudi/GCC market.

Design the "Delivery & Drivers" screen for a premium restaurant SaaS platform.

The purpose of this screen:
Help restaurants manage private delivery operations, assign orders to the best drivers, monitor live deliveries, reduce delays, compare driver performance, analyze delivery cost by area, and improve customer experience.

Product context:
The SaaS helps restaurants manage orders, WhatsApp sales, delivery, customer data, and profitability in one AI-powered operating system.

Screen sections:
1. Top header and filters:
- Title: Delivery & Drivers / إدارة التوصيل والمناديب
- Date filter
- Branch filter
- Order status filter
- Driver status filter
- Area filter
- Order source filter
- Buttons: Auto Assign, Add Driver, Map View, Delivery Report, Area Settings, Ask AI, Export
- Data status

2. Delivery Summary Cards:
- Active deliveries: 58
- Ready to assign: 14
- With drivers: 31
- Delivered today: 326
- Delayed deliveries: 7
- Average delivery time: 34 minutes
- Delivery cost: 2,120 SAR
- Best driver: Khaled

3. Live Delivery Map / Area View:
Show area cards for Al Narjis, Al Yasmin, Al Malqa, Al Olaya, Al Rawdah.
Include active orders, delayed orders, average delivery time, cost, and status.
Include AI insight about pressure in Al Yasmin.

4. Active Deliveries Table:
Rows:
#10482 Sarah Khaled, Al Yasmin, Riyadh, driver Khaled, Out for Delivery, ETA 6:55 PM.
#10480 Abdullah Nasser, Al Narjis, Ready to Assign.
#10478 Khaled Salem, Al Malqa, delayed.
Columns:
Order, customer, area, branch, driver, status, pickup time, ETA, delay, value, action.

5. Drivers List & Availability:
Rows:
Khaled, Ahmed, Fahad, Waleed, Majed.
Show status, current area, active orders, delivered today, average delivery time, rating, delay rate, action.

6. Driver Details Drawer:
Show Khaled's profile:
Status, rating, orders today, completed orders, active orders, average delivery time, delay rate, customer rating, commission, current orders, performance by area, AI diagnosis, suggested actions.

7. AI Driver Assignment:
Show recommended driver for order #10482:
Khaled, score 92%.
Show reasons and alternatives.

8. Delivery Performance Analytics:
Charts/tables for:
Delivery time trend, delivery cost by area, driver leaderboard, delayed deliveries analysis, profit impact.

9. Delivery Issues & Delays:
List delayed orders, unclear addresses, unreachable customers, failed delivery, complaints, high delivery cost.
Include AI prioritization and action buttons.

10. Driver Mobile View:
Design a simple driver-facing mobile view:
Active order, customer, address, ETA, actions: picked up, on the way, arrived, delivered, failed delivery, call customer, open map, add note.

UI requirements:
- Arabic RTL
- Premium SaaS dashboard
- Live operations feeling
- Map or area cards
- Clear driver status and delivery status badges
- AI assignment should be prominent and explainable
- Make it practical for daily operations and impressive for investors
```

---

## 32. Prompt جاهز للبرمجة في Cursor / Claude Code

```text
Build a production-ready Arabic RTL "Delivery & Drivers" page for an AI-powered restaurant SaaS platform called RestoMind AI.

Tech assumptions:
- React / Next.js
- Tailwind CSS
- Component-based architecture
- Mock data only for now
- No real map integration yet; use area cards or a mock map placeholder
- RTL Arabic layout
- Responsive desktop-first SaaS dashboard

Page goal:
The page helps restaurant teams manage private delivery operations, assign orders to the best drivers, monitor active deliveries, reduce delays, and analyze driver and area performance.

Required sections:

1. Sidebar navigation:
Dashboard, Sales & Profit, Orders, Products, Customers, WhatsApp Hub, AI Campaign Studio, Ads & Social, Inventory, Delivery, Employees, Reports, Integrations, Settings.

2. Top Header:
- Title: إدارة التوصيل والمناديب
- Subtitle: اسند الطلب للمندوب الأنسب وتابع التوصيل بذكاء
- Filters: الفترة، الفرع، حالة الطلب، حالة المندوب، المنطقة، المصدر
- Buttons: إسناد تلقائي، إضافة مندوب، عرض الخريطة، تقرير التوصيل، إعدادات المناطق، اسأل AI، تصدير

3. Delivery Summary Cards:
- طلبات توصيل نشطة: 58
- جاهزة للإسناد: 14
- مع المناديب: 31
- تم التسليم: 326
- طلبات متأخرة: 7
- متوسط وقت التوصيل: 34 دقيقة
- تكلفة التوصيل: 2,120 ريال
- أفضل مندوب: خالد

4. Live Area View:
Create area cards:
- النرجس: 18 active, 2 delayed, 29 min avg, 7 SAR avg cost, جيد
- الياسمين: 21 active, 4 delayed, 41 min avg, 10 SAR avg cost, ضغط عالي
- الملقا: 9 active, 1 delayed, 36 min avg, 9 SAR avg cost, متوسط
- العليا: 6 active, 0 delayed, 31 min avg, 8 SAR avg cost, جيد
- الروضة: 4 active, 0 delayed, 27 min avg, 7 SAR avg cost, ممتاز
Include AI insight about Al Yasmin pressure.

5. Active Deliveries Table:
Rows:
#10482 سارة خالد, الياسمين, الرياض, خالد, في الطريق, pickup 6:35 PM, ETA 6:55 PM, no delay, 69 SAR.
#10480 عبدالله ناصر, النرجس, الرياض, no driver, جاهز للإسناد, 74 SAR.
#10478 خالد سالم, الملقا, الدمام, أحمد, متأخر, +12 minutes, 69 SAR.
#10477 نورة فهد, العليا, جدة, وليد, تم الاستلام, 38 SAR.
#10476 محمد العتيبي, النرجس, الرياض, خالد, في الطريق, 109 SAR.

6. Drivers List:
Rows:
خالد, أحمد, فهد, وليد, ماجد.
Columns:
المندوب، الحالة، المنطقة الحالية، الطلبات النشطة، تم التسليم اليوم، متوسط التسليم، التقييم، التأخير، الإجراء.

7. Driver Details Drawer:
For خالد show:
- Status: متاح
- Orders today: 42
- Completed: 40
- Active: 1
- Avg delivery: 24 min
- Delay rate: 2%
- Rating: 4.8
- Commission: 320 SAR
- Current orders
- Performance by area
- AI diagnosis
- Suggested actions

8. AI Driver Assignment:
For order #10482 recommend خالد with score 92%.
Show reasons and alternatives:
خالد 92%, فهد 81%, أحمد 64%.

9. Delivery Performance Analytics:
Cards/charts:
- Delivery time trend
- Delivery cost by area
- Driver leaderboard
- Delayed deliveries analysis
- Profit impact

10. Delivery Issues & Delays:
Show:
7 delayed orders, 4 in Al Yasmin, 2 unreachable customers, 1 missing address.
Include AI prioritization and action buttons.

11. Driver Mobile View Preview:
Simple mobile card for Khaled:
Order #10482, customer Sarah, area Al Yasmin, total 69 SAR, COD, ETA 6:55.
Buttons:
تم استلام الطلب، في الطريق، وصلت للعميل، تم التسليم، تعذر التسليم، اتصال، فتح الخريطة، إضافة ملاحظة.

Design requirements:
- Premium Arabic RTL SaaS dashboard
- Live operations feeling
- Clean cards, tables, badges, drawer
- AI driver assignment should stand out
- Make delay states clear
- Use reusable components:
DeliverySummaryCard, AreaPerformanceCard, ActiveDeliveriesTable, DeliveryStatusBadge, DriversList, DriverStatusBadge, DriverDetailsDrawer, AIDriverAssignmentCard, DeliveryIssuesCenter, DriverMobileOrderCard.
```

---

## 33. ملخص الشاشة في سطر واحد

**Delivery & Drivers هي الشاشة التي تدير مرحلة التوصيل بعد جاهزية الطلب، من إسناد أفضل مندوب إلى تتبع التسليم وقياس التأخير والتكلفة والأداء حسب المندوب والمنطقة.**
