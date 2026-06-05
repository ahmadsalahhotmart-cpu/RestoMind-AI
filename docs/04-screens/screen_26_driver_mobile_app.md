# Screen 26 — Driver Mobile App  
## تطبيق المندوب وإدارة التوصيلات

---

## 1. الهدف من الشاشة

هذه الشاشة هي واجهة المندوب داخل تطبيق الموبايل.

هدفها أن يستطيع المندوب:

> يرى التوصيلات المخصصة له  
> يعرف الطلب الحالي والطلب التالي  
> يستلم الطلب من الفرع  
> يفتح الخريطة  
> يتواصل مع العميل  
> يحدّث حالة التوصيل  
> يثبت التسليم  
> يسجل الكاش أو الدفع  
> يبلغ عن مشكلة  
> يرى أداءه اليومي  

هذه الشاشة ليست مجرد قائمة طلبات، بل هي:

# **Driver Delivery Execution App**

أي تطبيق تنفيذ التوصيل للمندوب.

---

## 2. لماذا هذه الشاشة مهمة؟

في المطاعم، التوصيل هو آخر مرحلة في تجربة العميل، وأي خطأ فيها يضر:

- رضا العميل.
- تقييم المطعم.
- سرعة التسليم.
- احتمالية تكرار الطلب.
- تكلفة التشغيل.
- دقة التقارير.
- أداء المناديب.

لذلك شاشة المندوب يجب أن تكون:

```text
واضحة جدًا
سريعة جدًا
تعمل أثناء الحركة
تركز على الطلب الحالي
وتقلل الضغط على المندوب
```

---

## 3. المستخدمون المستهدفون

### 1. المندوب الداخلي

مندوب تابع للمطعم.

### 2. مندوب جزئي / مؤقت

مندوب يعمل في أوقات الضغط.

### 3. مدير التوصيل

يراقب التوصيلات والمناديب.

### 4. مدير الفرع

يرى أداء مناديب فرعه.

### 5. صاحب المطعم

يرى مؤشرات التوصيل والتأخير.

---

## 4. الفكرة النفسية للشاشة

المندوب لا يحتاج Dashboard.

المندوب يحتاج إجابة سريعة على 5 أسئلة:

- ما الطلب الحالي؟
- أين أذهب؟
- من العميل؟
- ماذا أفعل الآن؟
- كيف أحدث الحالة؟

لذلك تجربة المندوب يجب أن تكون:

# **طلب واحد في التركيز + أزرار كبيرة + خطوات واضحة**

---

## 5. الوعد داخل الشاشة

### الجملة الأساسية

**نفّذ توصيلاتك بسهولة من الاستلام حتى التسليم.**

### جملة داعمة

**اعرف طلبك الحالي، افتح الخريطة، تواصل مع العميل، حدّث الحالة، وثبّت التسليم من تطبيق واحد سريع.**

---

## 6. Layout العام للشاشة

تقسم الشاشة إلى 12 منطقة رئيسية:

1. **Driver Header**
2. **Shift Status**
3. **Current Delivery Card**
4. **Delivery Timeline**
5. **Pickup From Branch**
6. **Navigation & Route**
7. **Customer Contact**
8. **Order Items Summary**
9. **Payment / Cash Collection**
10. **Proof of Delivery**
11. **Issue Reporting**
12. **Driver Performance Summary**

---

## 7. Driver Header

### الهدف

إظهار هوية المندوب وحالته.

## العناصر

```text
اسم المندوب
حالة العمل
الفرع المرتبط
عدد التوصيلات اليوم
زر التنبيهات
زر الدعم
```

## مثال

```text
أهلًا خالد 👋
الحالة: متاح
الفرع: الرياض — النرجس
توصيلات اليوم: 14
```

## Driver Status

- متاح
- في الطريق للفرع
- استلم الطلب
- في الطريق للعميل
- تم التسليم
- في استراحة
- غير متاح
- يحتاج دعم

## Actions

- تغيير الحالة.
- فتح التنبيهات.
- التواصل مع الفرع.
- فتح الدعم.
- إنهاء الشفت.

---

## 8. Shift Status

### الهدف

تحديد هل المندوب يعمل الآن أم لا.

## Shift Card

```text
الشفت الحالي
بدأ: 4:00 م
المدة: 3 ساعات و20 دقيقة
الحالة: نشط
```

## Actions

- بدء الشفت.
- إيقاف مؤقت.
- استراحة.
- إنهاء الشفت.
- مشاركة الموقع.
- إيقاف مشاركة الموقع.

## Important UX

لو المندوب غير نشط، لا تظهر له توصيلات جديدة إلا إذا كان النظام يسمح بذلك.

## Shift States

```text
لم يبدأ الشفت
نشط
استراحة
منتهي
معلّق
```

---

## 9. Current Delivery Card

### الهدف

إظهار الطلب الحالي بأكبر وضوح.

## Current Delivery Example

```text
التوصيلة الحالية
Order #10492

العميل:
أحمد محمد

المنطقة:
النرجس — الرياض

المبلغ:
76 ريال

طريقة الدفع:
الدفع عند الاستلام

الوقت المتوقع:
18 دقيقة

الأولوية:
عادية
```

## Card Actions

- بدء التوصيل.
- فتح الخريطة.
- الاتصال بالعميل.
- واتساب العميل.
- تحديث الحالة.
- إبلاغ عن مشكلة.
- تم التسليم.

## Important UI

الأزرار الرئيسية يجب أن تكون كبيرة وواضحة:

```text
فتح الخريطة
اتصال
تم التسليم
```

---

## 10. Assigned Deliveries List

### الهدف

عرض كل التوصيلات المخصصة للمندوب.

## List Example

| الطلب | المنطقة | الحالة | الوقت | الدفع |
|---|---|---|---|---|
| #10492 | النرجس | الحالي | 18 د | كاش |
| #10496 | الياسمين | التالي | 28 د | مدفوع |
| #10501 | الملقا | بانتظار الاستلام | 42 د | كاش |
| #10508 | الصحافة | مجدول | 60 د | كاش |

## States

- بانتظار الاستلام.
- جاهز للاستلام.
- تم الاستلام.
- في الطريق.
- وصل للعميل.
- تم التسليم.
- فشل التسليم.
- مؤجل.
- ملغي.

## Actions

- فتح الطلب.
- إعادة ترتيب المسار إذا مسموح.
- إبلاغ عن تأخير.
- التواصل مع الفرع.
- تحديث الحالة.

---

## 11. Delivery Timeline

### الهدف

توضيح خطوات التوصيل.

## Timeline Steps

```text
تم تعيين الطلب
جاري تجهيز الطلب
جاهز للاستلام
تم الاستلام
في الطريق للعميل
وصل للعميل
تم التسليم
```

## Current State Example

```text
الحالة الحالية:
في الطريق للعميل
```

## Timeline UX

كل خطوة تظهر:

- الوقت.
- من قام بالتحديث.
- ملاحظة إن وجدت.
- التأخير إن وجد.

## Example

```text
4:12 م — تم تعيين الطلب
4:18 م — جاهز للاستلام
4:24 م — تم الاستلام بواسطة خالد
4:26 م — في الطريق للعميل
```

---

## 12. Pickup From Branch

### الهدف

تأكيد استلام الطلب من الفرع.

## Pickup Card

```text
استلام من:
فرع الرياض — النرجس

حالة الطلب:
جاهز للاستلام

رقم الطلب:
#10492

عدد الأكياس:
2
```

## Pickup Confirmation

```text
هل استلمت الطلب كاملًا؟
```

## Checklist

- تأكد من رقم الطلب.
- تأكد من عدد الأكياس.
- تأكد من المشروبات.
- تأكد من الدفع إذا كاش.
- تأكد من العنوان.

## Actions

- تأكيد الاستلام.
- الطلب غير جاهز.
- الطلب ناقص.
- التواصل مع الفرع.
- إبلاغ عن انتظار.

---

## 13. Navigation & Route

### الهدف

تسهيل الوصول للعميل.

## Route Card

```text
المسافة:
5.2 كم

الوقت المتوقع:
18 دقيقة

الوجهة:
النرجس، الرياض

أفضل مسار:
عبر طريق الملك سلمان
```

## Actions

- فتح Google Maps.
- فتح Apple Maps.
- نسخ العنوان.
- إرسال موقعي الحالي.
- تحديث ETA.
- إعادة حساب المسار.

## Multi-Delivery Route

لو لدى المندوب أكثر من توصيل:

```text
المسار المقترح:
1. النرجس — #10492
2. الياسمين — #10496
3. الملقا — #10501
```

## AI Route Suggestion

```text
نوصي بتسليم طلب #10492 أولًا لأنه أقرب ولديه دفع عند الاستلام.
```

---

## 14. Customer Contact

### الهدف

تسهيل التواصل مع العميل بدون تعقيد.

## Contact Card

```text
العميل:
أحمد محمد

رقم الجوال:
+9665xxxxxxx

ملاحظة العميل:
الدور الثاني، الاتصال عند الوصول.
```

## Actions

- اتصال.
- واتساب.
- إرسال رسالة وصول.
- إرسال تأخير.
- إرسال طلب موقع.
- فتح ملاحظات العميل.

## Suggested Messages

### عند الانطلاق

```text
مرحبًا، طلبك في الطريق الآن وسيصل خلال حوالي 18 دقيقة.
```

### عند الوصول

```text
مرحبًا، وصلت للموقع. هل يمكنك استلام الطلب؟
```

### عند التأخير

```text
نعتذر، يوجد تأخير بسيط في الطريق. سنصل إليك في أقرب وقت.
```

### طلب الموقع

```text
يرجى إرسال موقعك الحالي لتسهيل الوصول إليك.
```

---

## 15. Order Items Summary

### الهدف

تمكين المندوب من مراجعة الطلب بشكل مختصر.

## Order Items

| المنتج | الكمية | ملاحظات |
|---|---:|---|
| Smoke Combo | 1 | بدون بصل |
| ميلك شيك فانيلا | 1 | — |
| بطاطس كرسبي | 1 | صوص إضافي |

## Important Notes

```text
ملاحظة:
تأكد من وجود المشروب والصوص الإضافي.
```

## UX Rule

لا تظهر تفاصيل مطولة للمندوب إلا عند الحاجة.  
المهم: عدد الأكياس، المبلغ، العنوان، ملاحظات التسليم.

---

## 16. Payment / Cash Collection

### الهدف

تسجيل الدفع عند الاستلام أو حالة الدفع.

## Payment Card

```text
طريقة الدفع:
الدفع عند الاستلام

المبلغ المطلوب:
76 ريال

الحالة:
غير محصل
```

## Actions

- تم تحصيل الكاش.
- تم الدفع عبر الشبكة.
- العميل لم يدفع.
- المبلغ ناقص.
- رفع إثبات.
- إبلاغ المحاسب.

## Payment States

- مدفوع مسبقًا.
- كاش مطلوب.
- تم تحصيل الكاش.
- شبكة عند الاستلام.
- فشل التحصيل.
- بانتظار مراجعة.

## Cash Collection Confirmation

```text
هل تم تحصيل مبلغ 76 ريال؟
```

## Important Rule

لا يمكن إنهاء تسليم طلب كاش بدون تحديد حالة التحصيل.

---

## 17. Proof of Delivery

### الهدف

إثبات أن الطلب تم تسليمه.

## Proof Options

- تأكيد يدوي.
- صورة تسليم.
- توقيع العميل.
- كود OTP من العميل.
- تسجيل ملاحظة.
- موقع GPS.
- وقت التسليم.

## Delivery Confirmation

```text
تأكيد التسليم
هل تم تسليم الطلب للعميل؟
```

## Required Fields حسب الإعداد

- صورة.
- OTP.
- ملاحظة.
- GPS.
- حالة الدفع.

## Success State

```text
تم تسليم الطلب بنجاح 🎉
Order #10492
وقت التسليم: 5:12 م
```

## Actions

- إنهاء الطلب.
- التوصيلة التالية.
- العودة للرئيسية.
- إبلاغ عن مشكلة بعد التسليم.

---

## 18. Issue Reporting

### الهدف

التعامل مع المشاكل أثناء التوصيل.

## Issue Types

- العميل لا يرد.
- العنوان غير واضح.
- العميل غير موجود.
- تأخير في الطريق.
- الطلب ناقص.
- الطلب تالف.
- مشكلة دفع.
- حادث / ظرف طارئ.
- ازدحام شديد.
- رفض العميل الاستلام.

## Issue Form

```text
نوع المشكلة:
العميل لا يرد

تفاصيل:
اتصلت مرتين ولم يتم الرد.

الإجراء المطلوب:
تواصل من الفرع / إعادة جدولة / إلغاء
```

## Quick Actions

- الاتصال بالفرع.
- إرسال واتساب للعميل.
- انتظار 5 دقائق.
- إعادة الطلب للفرع.
- تصعيد لمدير الفرع.
- إلغاء التوصيل.

## AI Issue Suggestion

```text
اقترح الانتظار 5 دقائق ثم إرسال رسالة واتساب تلقائية. إذا لم يرد العميل، صعّد الطلب لمدير الفرع.
```

---

## 19. Driver Performance Summary

### الهدف

عرض أداء المندوب بشكل بسيط.

## Performance Today

```text
أداء اليوم
التوصيلات: 14
تم التسليم: 10
قيد التوصيل: 2
فشل التسليم: 1
متوسط وقت التوصيل: 24 دقيقة
التقييم: 4.8
```

## Performance Cards

| المؤشر | القيمة |
|---|---:|
| التوصيلات المكتملة | 10 |
| متوسط وقت التوصيل | 24 دقيقة |
| التأخير | 2 |
| تحصيل كاش | 420 ريال |
| التقييم | 4.8 |
| المسافة | 48 كم |

## Actions

- عرض التفاصيل.
- عرض التحصيل.
- تسليم الكاش.
- إنهاء الشفت.
- إرسال تقرير.

---

## 20. Cash Handover

### الهدف

تسليم الكاش للمحاسب أو الفرع.

## Cash Summary

```text
إجمالي الكاش المحصل:
420 ريال

طلبات كاش:
5

تم تسليم الكاش؟
لا
```

## Handover Actions

- تسليم للكاشير.
- تسليم للمحاسب.
- رفع صورة إيصال.
- توقيع الاستلام.
- تأكيد المبلغ.
- إبلاغ عن فرق.

## Cash Difference

```text
المبلغ المتوقع: 420 ريال
المبلغ المسلم: 400 ريال
الفرق: 20 ريال
```

## Important Rule

كل فرق نقدي يجب أن يظهر للمحاسب ومدير الفرع.

---

## 21. Driver Notifications

### الهدف

إشعارات خاصة بالمندوب.

## Examples

```text
تم تعيين طلب جديد لك: #10492
```

```text
طلب #10496 جاهز للاستلام من الفرع.
```

```text
تأخرت عن وقت الوصول المتوقع بـ 8 دقائق.
```

```text
يرجى تسليم الكاش قبل إنهاء الشفت.
```

```text
العميل أرسل موقعًا جديدًا.
```

---

## 22. Offline / Weak Internet Mode

### الهدف

ضمان عمل التطبيق عند ضعف الشبكة.

## Offline Features

- عرض آخر توصيلات مخصصة.
- فتح بيانات الطلب الحالي.
- عرض العنوان.
- الاتصال بالعميل.
- حفظ تحديثات الحالة محليًا.
- رفع التحديثات عند عودة الاتصال.

## Offline Warning

```text
الاتصال ضعيف.
سيتم حفظ تحديثاتك وإرسالها عند عودة الاتصال.
```

## Offline Allowed Actions

- فتح الطلب الحالي.
- الاتصال.
- عرض العنوان.
- تسجيل ملاحظة.
- وضع علامة تم التسليم مؤقتًا.
- رفع إثبات لاحقًا.

## Not Allowed Offline

- إنشاء طلب جديد.
- تغيير تعيينات كثيرة.
- تأكيد دفع حساس بدون مزامنة.
- تعديل بيانات العميل.

---

## 23. Empty States

### لا توجد توصيلات

```text
لا توجد توصيلات مخصصة لك الآن.
سيتم إشعارك عند تعيين طلب جديد.
```

### لا يوجد شفت نشط

```text
ابدأ الشفت حتى تتمكن من استقبال التوصيلات.
```

### لا توجد توصيلات مكتملة

```text
لم تكمل أي توصيلات اليوم بعد.
```

---

## 24. Loading States

```text
نحمّل توصيلاتك...
نراجع الطلب الحالي...
نفتح المسار...
نحدث حالة التوصيل...
نرفع إثبات التسليم...
```

---

## 25. Error States

### فشل تحديث الحالة

```text
تعذر تحديث حالة الطلب الآن.
سيتم حفظ التحديث وإعادة المحاولة تلقائيًا.
```

### فشل فتح الخريطة

```text
تعذر فتح الخريطة.
يمكنك نسخ العنوان أو إعادة المحاولة.
```

### فشل رفع الإثبات

```text
تعذر رفع إثبات التسليم.
سيتم حفظه مؤقتًا حتى يعود الاتصال.
```

### مشكلة صلاحية

```text
لا تملك صلاحية تعديل هذا الطلب.
يرجى التواصل مع مدير الفرع.
```

---

## 26. Microcopy مهم

### بجانب تم التسليم

```text
تأكد من تسليم الطلب للعميل وتحصيل المبلغ إن وجد قبل إنهاء الطلب.
```

### بجانب الكاش

```text
سيظهر هذا المبلغ في تقرير التحصيل الخاص بك.
```

### بجانب الاتصال

```text
استخدم الاتصال فقط عند الحاجة أو عند الوصول للموقع.
```

### بجانب المشكلة

```text
الإبلاغ المبكر عن المشكلة يساعد الفرع على التصرف قبل تأثر العميل.
```

### بجانب Offline

```text
لا تقلق، سنحفظ التحديثات ونزامنها عند عودة الاتصال.
```

---

## 27. UX Rules لتطبيق المندوب

### Rule 1: الطلب الحالي هو البطل

لا تشتت المندوب بعشرات البيانات.

### Rule 2: الأزرار كبيرة

المندوب غالبًا يستخدم التطبيق أثناء الحركة.

### Rule 3: الحالات واضحة

لا تجعل المندوب يخمن ما الخطوة التالية.

### Rule 4: دعم Offline مهم

التوصيل يحدث في أماكن قد يكون فيها الإنترنت ضعيفًا.

### Rule 5: الدفع والكاش يجب أن يكونا واضحين

أي خطأ في التحصيل يؤثر على الحسابات.

---

## 28. UI/Visual Direction

الإحساس المطلوب:

```text
تطبيق توصيل سريع وواضح ومناسب للاستخدام أثناء الحركة
```

وليس:

```text
لوحة إدارة مصغرة للمندوب
```

الأسلوب:

- Mobile-first.
- Current delivery focus.
- Big action buttons.
- Clear status timeline.
- Map-first actions.
- Minimal text.
- Strong payment state.
- Proof of delivery flow.
- Offline warning.
- RTL friendly.

---

## 29. بيانات تجريبية للشاشة

```text
Driver: خالد
Branch: الرياض — النرجس
Status: نشط
Deliveries Today: 14
Completed: 10
Active: 2
Cash Collected: 420 ريال
Rating: 4.8
```

## Current Delivery

```text
Order #10492
Customer: أحمد محمد
Area: النرجس
Payment: Cash on Delivery
Amount: 76 ريال
ETA: 18 دقيقة
Bags: 2
Notes: الدور الثاني، الاتصال عند الوصول
```

## Next Deliveries

```text
#10496 — الياسمين — مدفوع — 28 دقيقة
#10501 — الملقا — كاش — 42 دقيقة
#10508 — الصحافة — كاش — 60 دقيقة
```

---

## 30. Flow من هذه الشاشة إلى شاشات أخرى

### Flow 1: Driver Pickup

1. الطلب يصبح جاهزًا.
2. يتم تعيينه للمندوب.
3. المندوب يفتح الطلب.
4. يؤكد الاستلام من الفرع.
5. الحالة تصبح “في الطريق للعميل”.

### Flow 2: Delivery Completion

1. المندوب يصل للعميل.
2. يضغط “وصلت”.
3. يحصل الكاش إن وجد.
4. يثبت التسليم.
5. الطلب يصبح “تم التسليم”.

### Flow 3: Issue Reporting

1. العميل لا يرد.
2. المندوب يبلغ عن مشكلة.
3. النظام ينبه الفرع.
4. يتم اتخاذ قرار: انتظار / إعادة جدولة / إلغاء.

### Flow 4: Cash Handover

1. المندوب ينهي الشفت.
2. يرى إجمالي الكاش.
3. يسلم المبلغ للكاشير.
4. المحاسب يؤكد الاستلام.

---

## 31. Backend Logic المطلوب

## Driver Assignment

```text
Driver Assignment =
Order Ready
+ Driver Availability
+ Driver Location
+ Delivery Zone
+ Current Load
+ Priority
```

## Delivery ETA

```text
ETA =
Distance
+ Traffic Estimate
+ Current Driver Load
+ Preparation Delay
```

## Status Update

```text
Status Update =
Order ID
+ Driver ID
+ New Status
+ Timestamp
+ Location
+ Notes
```

## Proof of Delivery

```text
Proof =
Order ID
+ Driver ID
+ Delivery Time
+ GPS
+ Payment State
+ Photo / OTP / Signature
```

## Cash Collection

```text
Cash Collection =
Cash Orders
+ Collected Amount
+ Expected Amount
+ Handover Status
+ Difference
```

---

## 32. Components Needed

- DriverHeader
- ShiftStatusCard
- CurrentDeliveryCard
- AssignedDeliveriesList
- DeliveryTimeline
- PickupConfirmationCard
- RouteCard
- CustomerContactCard
- OrderItemsSummary
- PaymentCollectionCard
- ProofOfDeliveryModal
- IssueReportForm
- DriverPerformanceCard
- CashHandoverPanel
- DriverNotificationCard
- OfflineModeBanner
- DriverBottomNavigation

---

## 33. Permissions

### Driver

- يرى التوصيلات المخصصة له فقط.
- يحدّث حالة التوصيل.
- يتواصل مع العميل.
- يسجل التحصيل.
- يرفع إثبات التسليم.
- يبلغ عن مشكلة.

### Branch Manager

- يرى كل توصيلات الفرع.
- يعيد تعيين المندوب.
- يتابع التأخير.
- يراجع المشاكل.

### Accountant

- يرى تحصيل الكاش.
- يؤكد تسليم المبالغ.
- يراجع الفروقات.

### Owner

- يرى أداء كل المناديب والمؤشرات العامة.

---

## 34. Investor Demo Notes

هذه الشاشة تثبت أن النظام يغطي مرحلة التوصيل فعليًا، وليس فقط الطلبات والتقارير.

## لحظة الإبهار

اعرض:

```text
طلب جاهز
→ تعيين مندوب
→ استلام من الفرع
→ فتح الخريطة
→ تواصل مع العميل
→ تحصيل كاش
→ إثبات تسليم
→ تحديث التقارير تلقائيًا
```

ثم قل:

> هنا التوصيل الخاص بالمطعم يصبح قابلًا للقياس، وليس مجرد مكالمات عشوائية بين الفرع والمندوب.

---

## 35. Prompt جاهز لتصميم الشاشة في Claude / UI Tool

```text
You are a world-class mobile delivery app UX designer designing an Arabic RTL driver app for an AI-powered restaurant operating system.

Design the "Driver Mobile App" screen for RestoMind AI.

The purpose:
Help restaurant drivers manage assigned deliveries, pick up orders from branch, navigate to customer, contact customer, update delivery status, collect cash, prove delivery, report issues, and view performance.

Required sections:
1. Driver header:
Driver name, status, branch, deliveries today, notifications, support.

2. Shift status:
Start shift, break, active, end shift, location sharing.

3. Current delivery card:
Order number, customer, area, payment method, amount, ETA, priority, main actions.

4. Assigned deliveries list:
Current, next, waiting pickup, scheduled orders with status and payment.

5. Delivery timeline:
Assigned, preparing, ready for pickup, picked up, on the way, arrived, delivered.

6. Pickup from branch:
Branch name, order ready status, bags count, pickup checklist, confirm pickup.

7. Navigation and route:
Distance, ETA, destination, map actions, multi-delivery route suggestion.

8. Customer contact:
Call, WhatsApp, send arrival message, delay message, request location.

9. Order items summary:
Products, quantities, notes, important checks.

10. Payment / cash collection:
COD amount, payment state, confirm cash, card on delivery, failed collection.

11. Proof of delivery:
Photo, OTP, signature, GPS, delivery note, confirm delivery.

12. Issue reporting:
Customer not answering, unclear address, missing item, payment issue, traffic, refusal.

13. Driver performance:
Deliveries today, completed, active, failed, average delivery time, rating, cash collected.

14. Cash handover:
Expected cash, handed amount, difference, receipt upload, accountant confirmation.

15. Offline mode:
Weak internet warning and locally saved updates.

UI requirements:
- Arabic RTL
- Mobile-first
- Big action buttons
- Current delivery is the hero
- Minimal distractions
- Clear status timeline
- Map-first actions
- Strong cash/payment clarity
- Proof of delivery flow
- Offline-friendly
```

---

## 36. Prompt جاهز للبرمجة في Cursor / Claude Code

```text
Build a production-ready Arabic RTL "Driver Mobile App" screen for RestoMind AI, an AI-powered restaurant SaaS platform.

Tech assumptions:
- React / Next.js mobile preview or React Native-style layout
- Tailwind CSS
- Mock data only
- Arabic RTL
- Mobile-first

Page goal:
A restaurant driver can manage assigned deliveries, confirm pickup, navigate to customer, contact customer, collect cash, confirm delivery, report issues, and view daily performance.

Required components:

1. DriverHeader:
Driver: خالد
Branch: الرياض — النرجس
Status: نشط
Deliveries today: 14
Notifications and support icons.

2. ShiftStatusCard:
Started at 4:00 PM
Active for 3h 20m
Buttons: استراحة، إنهاء الشفت.

3. CurrentDeliveryCard:
Order #10492
Customer: أحمد محمد
Area: النرجس — الرياض
Payment: الدفع عند الاستلام
Amount: 76 SAR
ETA: 18 minutes
Priority: عادية
Buttons:
فتح الخريطة، اتصال، واتساب، تم التسليم، إبلاغ عن مشكلة.

4. AssignedDeliveriesList:
#10492 current
#10496 next
#10501 waiting pickup
#10508 scheduled

5. DeliveryTimeline:
تم تعيين الطلب، جاهز للاستلام، تم الاستلام، في الطريق، وصل للعميل، تم التسليم.

6. PickupConfirmationCard:
Branch pickup details, bags count 2, checklist, confirm pickup, report not ready.

7. RouteCard:
Distance 5.2 km, ETA 18 minutes, destination, buttons for Google Maps, Apple Maps, copy address.

8. CustomerContactCard:
Customer phone, notes:
الدور الثاني، الاتصال عند الوصول.
Suggested messages.

9. OrderItemsSummary:
Smoke Combo x1 بدون بصل
Vanilla milkshake x1
Crispy fries x1 صوص إضافي

10. PaymentCollectionCard:
COD amount 76 SAR
States:
غير محصل، تم تحصيل الكاش، تم الدفع عبر الشبكة، فشل التحصيل.

11. ProofOfDeliveryModal:
Confirm delivery with options:
photo, OTP, signature, GPS, notes.

12. IssueReportForm:
Issue types:
العميل لا يرد، العنوان غير واضح، الطلب ناقص، مشكلة دفع، ازدحام، رفض الاستلام.
Submit and escalate buttons.

13. DriverPerformanceCard:
Deliveries 14, completed 10, active 2, failed 1, average delivery time 24 minutes, cash collected 420 SAR, rating 4.8.

14. CashHandoverPanel:
Expected cash 420 SAR, handed amount, difference, receipt upload, confirm handover.

15. OfflineModeBanner:
Show weak connection message and saved update behavior.

16. DriverBottomNavigation:
الرئيسية، التوصيلات، الخريطة، الأداء، الحساب.

Design requirements:
- Arabic RTL
- Mobile app UI
- Current delivery focus
- Big thumb-friendly buttons
- Clear payment state
- Delivery timeline
- Bottom navigation
- Use reusable components:
DriverHeader, ShiftStatusCard, CurrentDeliveryCard, AssignedDeliveriesList, DeliveryTimeline, PickupConfirmationCard, RouteCard, CustomerContactCard, OrderItemsSummary, PaymentCollectionCard, ProofOfDeliveryModal, IssueReportForm, DriverPerformanceCard, CashHandoverPanel, DriverNotificationCard, OfflineModeBanner, DriverBottomNavigation.
```

---

## 37. ملخص الشاشة في سطر واحد

**Driver Mobile App هي شاشة تنفيذ التوصيل للمندوب، من استلام الطلب وفتح المسار إلى التواصل مع العميل والتحصيل وإثبات التسليم.**
