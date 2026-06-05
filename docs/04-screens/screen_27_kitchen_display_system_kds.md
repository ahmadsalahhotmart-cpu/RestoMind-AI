# Screen 27 — Kitchen Display System / KDS  
## شاشة المطبخ وإدارة تحضير الطلبات

---

## 1. الهدف من الشاشة

هذه الشاشة هي واجهة المطبخ داخل النظام.

هدفها أن يستطيع فريق المطبخ:

> رؤية الطلبات الجديدة فور وصولها  
> معرفة الطلبات قيد التحضير  
> ترتيب الأولويات  
> متابعة وقت التحضير  
> معرفة الطلبات المتأخرة  
> تجهيز الطلبات حسب المحطات  
> قراءة ملاحظات العميل  
> تحديث حالة الطلب إلى جاهز  
> تنبيه الكاشير أو المندوب عند جاهزية الطلب  

هذه الشاشة ليست مجرد قائمة طلبات، بل هي:

# **Kitchen Execution & Prep Control System**

أي نظام تشغيل وتحكم في تحضير الطلبات داخل المطبخ.

---

## 2. لماذا هذه الشاشة مهمة؟

المطبخ هو نقطة التحويل الأساسية بين الطلب والتسليم.

إذا المطبخ تأخر، كل شيء بعده يتأثر:

- المندوب يتأخر.
- العميل يغضب.
- واتساب يمتلئ بالشكاوى.
- التقييم ينخفض.
- الطلبات تتراكم.
- المدير لا يعرف سبب التأخير.
- التقارير تصبح غير دقيقة.

لذلك شاشة KDS يجب أن تجعل فريق المطبخ يعرف:

```text
ما الطلبات الجديدة؟
ما الطلبات التي بدأت؟
ما الطلبات المتأخرة؟
ما الطلبات الجاهزة؟
من المسؤول؟
كم وقت التحضير؟
```

---

## 3. المستخدمون المستهدفون

### 1. شيف / فريق المطبخ

يريد رؤية الطلبات وتحضيرها بسرعة.

### 2. مشرف المطبخ

يريد متابعة الضغط، التأخير، والجاهزية.

### 3. مدير الفرع

يريد معرفة هل المطبخ سبب التأخير أم التوصيل.

### 4. الكاشير / موظف الطلبات

يريد معرفة حالة تجهيز الطلب.

### 5. المندوب

يريد معرفة هل الطلب جاهز للاستلام.

### 6. صاحب المطعم

يريد قياس أداء المطبخ ووقت التحضير.

---

## 4. الفكرة النفسية للشاشة

فريق المطبخ لا يريد شاشة معقدة.

هو يريد:

- طلب واضح.
- أصناف واضحة.
- ملاحظات واضحة.
- وقت واضح.
- زر واضح لتغيير الحالة.
- لا يريد تقارير طويلة.
- لا يريد حقول كثيرة.
- لا يريد قراءة معلومات لا تخص المطبخ.

لذلك الشاشة يجب أن تكون:

# **سريعة، كبيرة، ملونة، ومناسبة لشاشة مطبخ**

---

## 5. الوعد داخل الشاشة

### الجملة الأساسية

**جهّز الطلبات أسرع، وقلّل التأخير داخل المطبخ.**

### جملة داعمة

**تابع الطلبات الجديدة، قيد التحضير، الجاهزة، والمتأخرة مع مؤقتات واضحة وملاحظات دقيقة لكل طلب.**

---

## 6. Layout العام للشاشة

تقسم الشاشة إلى 12 منطقة رئيسية:

1. **KDS Header**
2. **Kitchen Status Summary**
3. **Order Status Columns**
4. **Incoming Orders**
5. **Preparing Orders**
6. **Ready Orders**
7. **Delayed Orders**
8. **Order Ticket Card**
9. **Station / Item Grouping**
10. **Kitchen Notes & Modifiers**
11. **Prep Time Tracking**
12. **KDS Settings & Display Modes**

---

## 7. KDS Header

### الهدف

إظهار حالة المطبخ والفرع بسرعة.

## العناصر

```text
اسم الفرع
حالة المطبخ
عدد الطلبات المفتوحة
متوسط وقت التحضير
طلبات متأخرة
فلتر القناة
فلتر نوع الطلب
زر تكبير الشاشة
زر الإعدادات
```

## مثال

```text
فرع الرياض — النرجس
المطبخ: نشط
طلبات مفتوحة: 28
متوسط التحضير: 24 دقيقة
متأخر: 6 طلبات
```

## Filters

- كل الطلبات.
- طلبات الصالة.
- طلبات التوصيل.
- طلبات الاستلام.
- طلبات واتساب.
- طلبات الموقع المباشر.
- طلبات تطبيقات التوصيل.
- طلبات VIP.
- الطلبات المتأخرة فقط.

## Actions

- تحديث الشاشة.
- تكبير الشاشة.
- كتم / تشغيل صوت التنبيه.
- تبديل طريقة العرض.
- فتح إعدادات المطبخ.

---

## 8. Kitchen Status Summary

### الهدف

إعطاء مشرف المطبخ ملخصًا سريعًا.

## KPI Cards

### Card 1 — New Orders

```text
طلبات جديدة
9
تحتاج بدء التحضير
```

### Card 2 — Preparing

```text
قيد التحضير
13
```

### Card 3 — Ready

```text
جاهزة
6
بانتظار الاستلام
```

### Card 4 — Delayed

```text
متأخرة
6
تجاوزت الوقت المتوقع
```

### Card 5 — Average Prep Time

```text
متوسط التحضير
24 دقيقة
+5 دقائق عن المعتاد
```

### Card 6 — Kitchen Load

```text
ضغط المطبخ
مرتفع
```

---

## 9. Order Status Columns

### الهدف

إدارة الطلبات بطريقة Kanban واضحة.

## الأعمدة الأساسية

```text
جديد
قيد التحضير
جاهز
متأخر
مكتمل
```

## بديل مناسب للمطبخ

```text
Incoming
Preparing
Ready for Pickup
Delayed
Done
```

## Column Rules

### جديد

طلبات وصلت ولم يبدأ تحضيرها.

### قيد التحضير

طلبات بدأ تجهيزها.

### جاهز

طلبات انتهت من المطبخ وتنتظر الكاشير / المندوب.

### متأخر

طلبات تجاوزت وقت التحضير المتوقع.

### مكتمل

طلبات خرجت من المطبخ.

## Actions داخل الأعمدة

- بدء التحضير.
- وضع جاهز.
- تأخير.
- إرجاع للمرحلة السابقة.
- عرض التفاصيل.
- طباعة التذكرة.
- تنبيه المندوب / الكاشير.

---

## 10. Incoming Orders

### الهدف

عرض الطلبات الجديدة فور وصولها.

## Incoming Ticket Example

```text
Order #10492
قناة الطلب: الموقع المباشر
نوع الطلب: توصيل
وقت الوصول: 4:12 م
الوقت منذ الوصول: 3 دقائق
الأولوية: عادية
```

## معلومات مهمة للمطبخ

- رقم الطلب.
- نوع الطلب.
- القناة.
- وقت وصول الطلب.
- عدد الأصناف.
- ملاحظات العميل.
- وقت التحضير المتوقع.
- هل العميل VIP؟
- هل الطلب مستعجل؟
- هل هناك منتجات تحتاج محطة معينة؟

## Actions

- بدء التحضير.
- طباعة التذكرة.
- رفض بسبب نقص مكون.
- طلب مراجعة من الكاشير.
- إرسال ملاحظة للفرع.

---

## 11. Preparing Orders

### الهدف

متابعة الطلبات الجارية.

## Preparing Ticket Example

```text
Order #10482
قيد التحضير منذ: 12 دقيقة
الوقت المتوقع المتبقي: 8 دقائق
الأصناف: 4
المحطة: Grill + Drinks
```

## Actions

- وضع جاهز.
- إضافة ملاحظة.
- طلب مساعدة.
- وضع علامة “جزئيًا جاهز”.
- نقل لمحطة أخرى.
- الإبلاغ عن نقص مكون.

## حالة التحضير

- بدأ التحضير.
- قيد التحضير.
- جزء جاهز.
- ينتظر مكون.
- ينتظر مشروب.
- جاهز للتغليف.
- جاهز للاستلام.

---

## 12. Ready Orders

### الهدف

إظهار الطلبات الجاهزة للكاشير أو المندوب.

## Ready Ticket Example

```text
Order #10475
جاهز للاستلام
منذ: 4 دقائق
نوع الطلب: توصيل
المندوب: خالد
عدد الأكياس: 2
```

## Actions

- تنبيه المندوب.
- تنبيه الكاشير.
- طباعة ملصق.
- تأكيد خروج الطلب.
- إرجاع للمطبخ.
- إضافة ملاحظة.

## Ready Alerts

```text
الطلب جاهز منذ 12 دقيقة ولم يستلمه المندوب.
```

---

## 13. Delayed Orders

### الهدف

إبراز الطلبات التي تحتاج تدخلًا.

## Delayed Ticket Example

```text
Order #10422
متأخر 9 دقائق
الوقت المتوقع: 20 دقيقة
الوقت الحالي: 29 دقيقة
سبب التأخير المحتمل: Grill Station
```

## Delay Levels

- قريب من التأخير.
- متأخر.
- متأخر جدًا.
- خطر شكوى.

## Delay Colors

- أصفر: قريب من التأخير.
- برتقالي: متأخر.
- أحمر: متأخر جدًا.
- بنفسجي / داكن: VIP أو شكوى محتملة.

## Actions

- تصعيد لمشرف المطبخ.
- تنبيه مدير الفرع.
- تحديث وقت التوصيل.
- إرسال رسالة للعميل عبر واتساب.
- إعادة ترتيب الأولوية.
- تحديد سبب التأخير.

---

## 14. Order Ticket Card

### الهدف

بطاقة الطلب هي أهم عنصر في شاشة المطبخ.

## Ticket Card Structure

```text
رقم الطلب
القناة
نوع الطلب
وقت الدخول
المؤقت
الأولوية
الأصناف
الملاحظات
الأزرار
```

## Example Full Ticket

```text
Order #10492

القناة:
Public Ordering Page

نوع الطلب:
توصيل

الوقت:
4:12 م

المؤقت:
12:30 دقيقة

الأصناف:
1× Smoke Combo
- بدون بصل
- صوص إضافي

1× ميلك شيك فانيلا

1× بطاطس كرسبي
- Extra crispy

ملاحظة:
يرجى عدم وضع مخلل.

[بدء التحضير] [طباعة] [تفاصيل]
```

## Ticket Badges

- VIP
- Paid
- COD
- Delivery
- Pickup
- Dine-in
- WhatsApp
- Direct
- Urgent
- Has Notes
- Allergy
- Delayed
- Partial Ready

---

## 15. Station / Item Grouping

### الهدف

تقسيم الطلب حسب محطات المطبخ.

## أمثلة المحطات

- Grill
- Fryer
- Drinks
- Desserts
- Packaging
- Salad
- Pizza
- Hot Kitchen
- Cold Kitchen

## Station View Example

```text
Grill Station
- Smoke Burger × 2
- Chicken Burger × 1

Fryer Station
- Fries × 3
- Nuggets × 1

Drinks Station
- Vanilla Milkshake × 1
- Cola × 2
```

## Station Display Modes

### Mode 1 — Full Order View

كل الطلب يظهر ككارت واحد.

### Mode 2 — Station View

كل محطة ترى الأصناف الخاصة بها فقط.

### Mode 3 — Item Aggregation View

تجميع الأصناف المتكررة:

```text
Smoke Burger × 14
Fries × 21
Vanilla Milkshake × 8
```

## لماذا مهم؟

في أوقات الضغط، المطبخ يحتاج يعرف:

- كم برجر مطلوب الآن؟
- كم بطاطس؟
- كم مشروب؟
- أي محطة متأخرة؟

---

## 16. Kitchen Notes & Modifiers

### الهدف

إظهار تعديلات العميل بوضوح.

## Modifiers Examples

- بدون بصل.
- بدون مخلل.
- صوص إضافي.
- حار.
- بدون حار.
- Well done.
- Extra crispy.
- بدون جبنة.
- إضافة جبنة.
- مشروب بدون ثلج.

## Allergy / Critical Notes

```text
تنبيه حساس:
حساسية من المكسرات
```

أو:

```text
مهم:
بدون مخلل نهائيًا
```

## UI Rule

الملاحظات المهمة يجب أن تظهر بلون واضح داخل Ticket، وليس في التفاصيل فقط.

---

## 17. Prep Time Tracking

### الهدف

قياس وقت التحضير بدقة.

## Prep Timer

لكل طلب:

```text
وقت التحضير المتوقع: 20 دقيقة
الوقت الحالي: 14 دقيقة
المتبقي: 6 دقائق
```

## Timer States

- طبيعي.
- قريب من التأخير.
- متأخر.
- متأخر جدًا.

## Metrics

- متوسط وقت التحضير.
- وقت التحضير حسب المنتج.
- وقت التحضير حسب المحطة.
- وقت التحضير حسب الفرع.
- وقت التأخير حسب الساعة.
- عدد الطلبات التي تجاوزت SLA.

## AI Insight Example

```text
Grill Station سبب 64٪ من تأخير الطلبات خلال آخر ساعة.
نوصي بتحويل موظف إضافي للمحطة أو إيقاف عرض Smoke Combo مؤقتًا.
```

---

## 18. Kitchen Load & Capacity

### الهدف

معرفة ضغط المطبخ.

## Load Card

```text
ضغط المطبخ:
مرتفع

طلبات مفتوحة:
28

متوسط التحضير:
24 دقيقة

التوقع:
زيادة الضغط خلال 30 دقيقة
```

## Load Levels

- منخفض.
- طبيعي.
- مرتفع.
- شديد.
- خطر.

## Actions

- إيقاف استقبال طلبات مؤقتًا.
- زيادة وقت التحضير المتوقع.
- تقليل ظهور عروض معينة.
- تنبيه مدير الفرع.
- توزيع الطلبات على فرع آخر.
- تفعيل وضع الضغط.

## Rush Mode

### ما هو؟

وضع خاص عند ضغط الطلبات.

## عند تفعيله:

- زيادة وقت التحضير المتوقع تلقائيًا.
- إظهار تحذير للطلبات المباشرة.
- تقليل الحملات مؤقتًا.
- تنبيه موظفي واتساب.
- إظهار الأولويات للمطبخ.

---

## 19. Packaging & Handoff

### الهدف

تنظيم مرحلة التغليف وتسليم الطلب للكاشير أو المندوب.

## Packaging Checklist

- المنتجات كاملة.
- المشروبات موجودة.
- الصوصات موجودة.
- الفاتورة / الملصق.
- أدوات الطعام.
- عدد الأكياس.
- ملاحظات العميل.

## Handoff States

- جاهز للتغليف.
- قيد التغليف.
- جاهز للاستلام.
- استلمه الكاشير.
- استلمه المندوب.
- خرج من الفرع.

## Handoff Example

```text
Order #10492
عدد الأكياس: 2
جاهز للاستلام
المندوب: خالد
```

## Actions

- تأكيد التغليف.
- طباعة ملصق.
- تنبيه المندوب.
- تأكيد الاستلام.
- إبلاغ عن نقص.

---

## 20. Sound & Visual Alerts

### الهدف

تنبيه المطبخ بدون إزعاج زائد.

## أنواع التنبيهات

- طلب جديد.
- طلب VIP.
- طلب تأخر.
- طلب جاهز ولم يستلم.
- نقص مكون.
- إلغاء طلب.
- ملاحظة حساسة.
- تعديل طلب.

## Sound Rules

- صوت خفيف للطلب الجديد.
- صوت واضح للطلب المتأخر.
- صوت مختلف للـ VIP / الحساسية.
- إمكانية كتم مؤقت.
- إمكانية ضبط مستوى الصوت.

## Visual Alerts

- وميض خفيف.
- Badge واضح.
- لون حسب الأولوية.
- تثبيت الطلب المتأخر في الأعلى.

---

## 21. KDS Settings & Display Modes

### الهدف

تخصيص شاشة المطبخ حسب نوع المطعم.

## Settings

- عدد الأعمدة.
- اللغة.
- حجم الخط.
- حجم الكروت.
- إظهار / إخفاء الأسعار.
- إظهار / إخفاء العميل.
- إظهار الملاحظات.
- تفعيل الصوت.
- ترتيب الطلبات.
- وقت التحضير الافتراضي.
- وقت التحذير قبل التأخير.
- وضع الشاشة الكبيرة.
- Station View.

## Display Modes

### Compact

للمطابخ كثيرة الطلبات.

### Large Cards

لشاشات التلفاز.

### Station Mode

لكل محطة.

### Order Mode

للعمل حسب الطلب الكامل.

### Rush Mode

للضغط العالي.

---

## 22. Manager Override

### الهدف

السماح للمشرف بالتدخل عند الحاجة.

## Actions

- تعديل أولوية الطلب.
- إيقاف طلب مؤقتًا.
- إرجاع طلب من جاهز إلى تحضير.
- تحديد سبب التأخير.
- إضافة ملاحظة داخلية.
- إعادة طباعة التذكرة.
- إلغاء من المطبخ مع سبب.
- تصعيد للمدير.

## Override Reason

```text
سبب التعديل:
- نقص مكون
- خطأ في الطلب
- إعادة تحضير
- طلب VIP
- ضغط مطبخ
- تعليمات المدير
```

---

## 23. Empty States

### لا توجد طلبات

```text
لا توجد طلبات حالية.
المطبخ جاهز لاستقبال الطلبات.
```

### لا توجد طلبات متأخرة

```text
ممتاز، لا توجد طلبات متأخرة الآن.
```

### لا توجد طلبات لهذه المحطة

```text
لا توجد أصناف مطلوبة لهذه المحطة حاليًا.
```

---

## 24. Loading States

```text
نحمّل طلبات المطبخ...
نحدث حالات التحضير...
نراجع الطلبات المتأخرة...
نجهز عرض المحطات...
نزامن التذاكر...
```

---

## 25. Error States

### فشل تحميل الطلبات

```text
تعذر تحميل طلبات المطبخ.
يرجى إعادة المحاولة أو استخدام آخر بيانات محفوظة.
```

### فشل تحديث الحالة

```text
تعذر تحديث حالة الطلب.
تم حفظ التحديث وسيتم إرساله عند عودة الاتصال.
```

### تضارب حالة

```text
تم تحديث هذا الطلب من مستخدم آخر.
يرجى تحديث الشاشة.
```

### نقص صلاحية

```text
لا تملك صلاحية تعديل حالة هذا الطلب.
```

---

## 26. Microcopy مهم

### بجانب المؤقت

```text
يتم احتساب الوقت من لحظة قبول الطلب في النظام.
```

### بجانب متأخر

```text
هذا الطلب تجاوز وقت التحضير المتوقع ويحتاج متابعة.
```

### بجانب جاهز

```text
تأكيد الجاهزية سيرسل تنبيهًا للكاشير أو المندوب.
```

### بجانب ملاحظات حساسة

```text
راجع الملاحظة قبل تجهيز الطلب لتجنب أخطاء العميل.
```

### بجانب Rush Mode

```text
وضع الضغط يساعد على تقليل الوعود غير الواقعية للعملاء.
```

---

## 27. UX Rules لشاشة KDS

### Rule 1: الوضوح أهم من الجمال

هذه شاشة عمل مباشر داخل مطبخ.

### Rule 2: الخط كبير

الشاشة قد تكون بعيدة عن الفريق.

### Rule 3: الألوان لها معنى

لا تستخدم ألوان كثيرة بدون نظام.

### Rule 4: الطلب المتأخر يظهر فورًا

لا يختفي داخل القائمة.

### Rule 5: الملاحظات الحساسة لا تُدفن

أي Allergy أو تعديل مهم يظهر بوضوح.

### Rule 6: لا تعرض بيانات غير مهمة للمطبخ

لا يحتاج المطبخ معرفة بيانات تسويقية أو مالية.

---

## 28. UI/Visual Direction

الإحساس المطلوب:

```text
شاشة تشغيل مطبخ سريعة، واضحة، ومناسبة للضغط العالي
```

وليس:

```text
داشبورد إداري مليء بالتفاصيل
```

الأسلوب:

- Large cards.
- Clear columns.
- Timers.
- Strong colors.
- Big buttons.
- Minimal clutter.
- Touch-friendly.
- TV screen friendly.
- Station mode ready.
- Arabic RTL واضح.

---

## 29. بيانات تجريبية للشاشة

## Branch

```text
فرع الرياض — النرجس
```

## Summary

```text
طلبات مفتوحة: 28
طلبات جديدة: 9
قيد التحضير: 13
جاهزة: 6
متأخرة: 6
متوسط التحضير: 24 دقيقة
ضغط المطبخ: مرتفع
```

## Sample Tickets

```text
Order #10492
Smoke Combo × 1
ميلك شيك فانيلا × 1
بطاطس كرسبي × 1
ملاحظة: بدون بصل
نوع الطلب: توصيل
الوقت: 12 دقيقة
```

```text
Order #10482
برجر دجاج حار × 2
بطاطس × 2
كولا × 2
ملاحظة: صوص قليل
نوع الطلب: استلام
الوقت: 21 دقيقة
متأخر
```

---

## 30. Flow من هذه الشاشة إلى شاشات أخرى

### Flow 1: Order إلى Kitchen

1. الطلب يدخل من الموقع أو واتساب أو POS.
2. يظهر في KDS كطلب جديد.
3. المطبخ يبدأ التحضير.
4. ينتقل إلى قيد التحضير.

### Flow 2: Kitchen إلى Driver

1. الطلب يصبح جاهزًا.
2. المطبخ يضغط “جاهز”.
3. النظام ينبه المندوب.
4. المندوب يستلم الطلب.

### Flow 3: Delay إلى Alerts

1. الطلب يتأخر.
2. KDS يعلّمه كمتأخر.
3. يظهر في Notifications Center.
4. مدير الفرع يتدخل.

### Flow 4: Inventory Issue

1. المطبخ يكتشف نقص مكون.
2. يضغط “نقص مكون”.
3. المنتج أو الطلب يتأثر.
4. Inventory يتلقى تنبيهًا.

---

## 31. Backend Logic المطلوب

## Order Prep Status

```text
Prep Status =
New
+ Preparing
+ Partial Ready
+ Ready
+ Picked Up
+ Done
```

## Prep Timer

```text
Prep Timer =
Current Time - Kitchen Accepted Time
```

## Delay Detection

```text
Delay =
Prep Timer > Expected Prep Time
```

## Station Routing

```text
Station Routing =
Order Items
+ Product Station Mapping
+ Branch Kitchen Setup
```

## Kitchen Load

```text
Kitchen Load =
Open Orders
+ Active Items
+ Average Prep Time
+ Station Capacity
```

## Rush Mode Trigger

```text
Rush Mode =
Kitchen Load High
OR Delayed Orders Above Threshold
OR Average Prep Time Above SLA
```

---

## 32. Components Needed

- KDSHeader
- KitchenStatusSummary
- KDSColumnBoard
- KDSColumn
- KitchenOrderTicket
- OrderTimerBadge
- PrepStatusBadge
- DelayBadge
- StationView
- ItemAggregationPanel
- KitchenNotesBlock
- ModifiersList
- PickupPackagingChecklist
- ReadyForPickupPanel
- KitchenLoadCard
- RushModeBanner
- SoundAlertSettings
- KDSSettingsPanel
- ManagerOverrideModal

---

## 33. Permissions

### Kitchen Staff

- يرى الطلبات.
- يبدأ التحضير.
- يضع جاهز.
- يضيف ملاحظة داخلية.
- يبلغ عن نقص مكون.

### Kitchen Supervisor

- كل صلاحيات الطاقم.
- تعديل الأولوية.
- إرجاع الطلب.
- تحديد سبب التأخير.
- تفعيل Rush Mode.

### Branch Manager

- يرى أداء المطبخ.
- يتدخل في التأخير.
- يراجع الضغط.
- يربط مع التوصيل.

### Owner

- يرى التقارير والمؤشرات.
- لا يحتاج تعديل مباشر غالبًا.

---

## 34. Investor Demo Notes

هذه الشاشة تثبت أن الساس يغطي قلب التشغيل داخل المطعم.

## لحظة الإبهار

اعرض:

```text
طلب مباشر
→ يظهر في المطبخ فورًا
→ يبدأ التحضير
→ المؤقت يعمل
→ يتأخر فيظهر كتنبيه
→ يصبح جاهزًا
→ المندوب يستلم
→ التقرير يسجل وقت التحضير تلقائيًا
```

ثم قل:

> هنا لا ندير الطلب فقط، بل نقيس وقت التحضير ونفصل هل التأخير من المطبخ أم التوصيل.

---

## 35. Prompt جاهز لتصميم الشاشة في Claude / UI Tool

```text
You are a world-class restaurant kitchen display system UX designer designing an Arabic RTL KDS screen for an AI-powered restaurant operating system.

Design the "Kitchen Display System / KDS" screen for RestoMind AI.

The purpose:
Help kitchen staff see incoming orders, start preparation, track prep time, handle station-based items, mark orders ready, manage delayed orders, read modifiers and kitchen notes, and notify drivers/cashiers when ready.

Required sections:
1. KDS Header:
Branch name, kitchen status, open orders, average prep time, delayed orders, channel filters, order type filters, fullscreen, sound, settings.

2. Kitchen Status Summary:
New orders, preparing, ready, delayed, average prep time, kitchen load.

3. Kanban Columns:
New, Preparing, Ready, Delayed, Done.

4. Incoming Orders:
New tickets with order number, channel, type, received time, timer, priority, items, notes, actions.

5. Preparing Orders:
Active tickets with prep timer, remaining expected time, station badges, partial ready state.

6. Ready Orders:
Ready for pickup tickets, driver/cashier notification, bags count, pickup waiting time.

7. Delayed Orders:
Delayed tickets with delay level, reason, escalation actions.

8. Order Ticket Card:
Order number, channel, type, timer, priority, items, modifiers, notes, badges, actions.

9. Station / Item Grouping:
Station view: Grill, Fryer, Drinks, Packaging.
Item aggregation view.

10. Kitchen Notes & Modifiers:
Customer notes, allergy notes, modifiers, critical warnings.

11. Prep Time Tracking:
Expected prep time, current timer, delay colors, station performance, AI insight.

12. Kitchen Load & Rush Mode:
Load level, open orders, average prep time, activate rush mode.

13. Packaging & Handoff:
Checklist, bags count, ready for pickup, driver handoff.

14. Sound & Visual Alerts:
New order, delayed order, VIP, allergy, cancellation.

15. KDS Settings:
Card size, font size, columns, language, sounds, station mode, rush mode.

UI requirements:
- Arabic RTL
- Large cards
- Kitchen-screen friendly
- Touch-friendly
- Clear colors by status
- Big timers
- Minimal clutter
- Station mode support
- Fullscreen mode
- Works on tablet or TV display
```

---

## 36. Prompt جاهز للبرمجة في Cursor / Claude Code

```text
Build a production-ready Arabic RTL "Kitchen Display System / KDS" screen for RestoMind AI, an AI-powered restaurant SaaS platform.

Tech assumptions:
- Next.js / React
- Tailwind CSS
- Tablet/TV friendly responsive dashboard
- Mock data only
- Arabic RTL

Page goal:
Kitchen staff can view incoming orders, start preparation, track timers, mark ready, handle delayed orders, see modifiers/notes, and use station view.

Required components:

1. KDSHeader:
Branch: فرع الرياض — النرجس
Kitchen status: نشط
Open orders: 28
Average prep time: 24 minutes
Delayed orders: 6
Filters: channel, order type
Buttons: fullscreen, sound, settings.

2. KitchenStatusSummary:
Cards:
طلبات جديدة 9
قيد التحضير 13
جاهزة 6
متأخرة 6
متوسط التحضير 24 دقيقة
ضغط المطبخ مرتفع

3. KDSColumnBoard:
Columns:
جديد
قيد التحضير
جاهز
متأخر
مكتمل

4. KitchenOrderTicket:
Mock tickets:
Order #10492, Order #10482, Order #10475, Order #10422.
Each ticket includes:
order number, channel, order type, timer, priority, items, modifiers, notes, badges, action buttons.

5. Incoming Orders:
Buttons:
بدء التحضير، طباعة، تفاصيل.

6. Preparing Orders:
Buttons:
جاهز، جزئيًا جاهز، إضافة ملاحظة، نقص مكون.

7. Ready Orders:
Show bags count, driver, waiting time, buttons:
تنبيه المندوب، تأكيد خروج.

8. Delayed Orders:
Show delay time, expected time, likely station reason, escalation actions.

9. StationView:
Stations:
Grill, Fryer, Drinks, Packaging.
Show items grouped by station.

10. ItemAggregationPanel:
Smoke Burger x14, Fries x21, Vanilla Milkshake x8.

11. KitchenNotesBlock:
Show modifiers:
بدون بصل، صوص إضافي، Extra crispy.
Show allergy/critical note style.

12. KitchenLoadCard:
Load: مرتفع
Open orders 28
Average prep 24 minutes
Rush mode button.

13. PackagingChecklist:
products complete, drinks, sauces, label, cutlery, bags count.

14. KDSSettingsPanel:
Card size, font size, sounds, columns, station mode, rush mode.

15. ManagerOverrideModal:
Priority change, delay reason, internal note, reprint ticket.

Design requirements:
- Arabic RTL
- Tablet/TV friendly
- Large cards and timers
- Clear status colors
- Minimal clutter
- Touch-friendly buttons
- Use reusable components:
KDSHeader, KitchenStatusSummary, KDSColumnBoard, KDSColumn, KitchenOrderTicket, OrderTimerBadge, PrepStatusBadge, DelayBadge, StationView, ItemAggregationPanel, KitchenNotesBlock, ModifiersList, PickupPackagingChecklist, ReadyForPickupPanel, KitchenLoadCard, RushModeBanner, SoundAlertSettings, KDSSettingsPanel, ManagerOverrideModal.
```

---

## 37. ملخص الشاشة في سطر واحد

**Kitchen Display System / KDS هي شاشة تشغيل المطبخ التي تعرض الطلبات الواردة، قيد التحضير، الجاهزة، والمتأخرة مع مؤقتات وملاحظات ومحطات عمل واضحة.**
