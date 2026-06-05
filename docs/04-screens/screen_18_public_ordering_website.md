# Screen 18 — Public Ordering Website / Customer Ordering Page  
## واجهة الطلب العامة للعميل النهائي

---

## 1. الهدف من الشاشة

هذه الشاشة هي واجهة الطلب التي يراها عميل المطعم.

هدفها أن يستطيع العميل:

> يرى المنيو  
> يختار المنتجات  
> يفتح تفاصيل المنتج  
> يضيف للسلة  
> يختار توصيل أو استلام  
> يكتب بياناته  
> يختار طريقة الدفع  
> يؤكد الطلب  
> يتابع حالة الطلب  
> يتواصل عبر واتساب عند الحاجة  

هذه الشاشة ليست مجرد صفحة منيو، بل هي:

# **Direct Ordering Experience**

أي تجربة طلب مباشر مملوكة للمطعم.

---

## 2. لماذا هذه الشاشة مهمة جدًا في الساس؟

لأن فكرة الساس الأساسية ليست فقط إدارة المطعم داخليًا، بل مساعدة المطعم على تقليل الاعتماد على تطبيقات التوصيل.

تطبيقات التوصيل تعطي المطعم:

- طلبات
- ظهور
- توصيل
- دفع

لكنها تأخذ منه:

- عمولة عالية
- بيانات العميل
- علاقة مباشرة مع العميل
- القدرة على إعادة الاستهداف مجانًا
- التحكم في التجربة

هذه الشاشة تعالج ذلك لأنها تخلق قناة مباشرة:

```text
عميل → منيو المطعم المباشر → طلب → واتساب / نظام الطلبات → بيانات عميل → إعادة استهداف
```

---

## 3. المستخدمون المستهدفون

### 1. العميل النهائي

يريد طلبًا سريعًا، واضحًا، وسهلًا من الجوال.

### 2. صاحب المطعم

يريد قناة طلب مباشرة تقلل العمولات وتزيد بيانات العملاء.

### 3. موظف الطلبات

يريد أن يصل الطلب واضحًا داخل النظام أو واتساب.

### 4. مسؤول التسويق

يريد رابطًا يرسله في الإعلانات، واتساب، السوشيال، والـ QR.

### 5. المستثمر

يرى أن الساس لا يدير المطعم فقط، بل يساعده على امتلاك قناة بيع مباشرة.

---

## 4. الفكرة النفسية للشاشة

العميل لا يريد “يتعلم نظام”.

العميل يريد:

- يشوف الأكل بسرعة.
- يعرف السعر.
- يعرف هل التوصيل متاح.
- يطلب بدون تعقيد.
- لا يملأ بيانات كثيرة.
- يحصل على تأكيد واضح.
- يقدر يتواصل مع واتساب بسهولة.

لذلك التجربة يجب أن تكون:

# **سريعة، شهية، مباشرة، ومصممة للموبايل أولًا**

---

## 5. الوعد داخل الشاشة

### الجملة الأساسية

**اطلب من مطعمك المفضل مباشرة خلال دقائق.**

### جملة داعمة

**تصفح المنيو، اختر وجبتك، حدد التوصيل أو الاستلام، وأكد طلبك بسهولة عبر الموقع أو واتساب.**

---

## 6. Layout العام للواجهة

تقسم تجربة العميل إلى 12 منطقة:

1. **Public Store Header**
2. **Hero / Offer Banner**
3. **Branch & Delivery Selector**
4. **Menu Categories**
5. **Product Grid**
6. **Product Details Modal**
7. **Cart Drawer**
8. **Checkout Page**
9. **Delivery / Pickup Details**
10. **Payment / COD Selection**
11. **Order Confirmation**
12. **Order Tracking Page**

---

## 7. Public Store Header

### الهدف

إظهار هوية المطعم ومعلومات الطلب الأساسية.

## العناصر

```text
Logo
اسم المطعم
حالة المطعم: مفتوح / مغلق
وقت التوصيل المتوقع
زر واتساب
زر السلة
اختيار اللغة
```

## مثال

```text
برجر هاوس
مفتوح الآن
التوصيل خلال 35–45 دقيقة
```

## Actions

- فتح واتساب
- عرض السلة
- تغيير الفرع
- تغيير اللغة
- عرض معلومات المطعم

## UX مهم

في الموبايل، الهيدر يجب أن يكون خفيفًا وثابتًا جزئيًا، لكن لا يأخذ مساحة كبيرة من الشاشة.

---

## 8. Hero / Offer Banner

### الهدف

عرض أقوى عرض أو منتج يرفع التحويل.

## مثال Banner

```text
Smoke Combo
برجر مدخن + بطاطس + مشروب
49 ريال فقط
اطلب الآن
```

## أنواع البانرات

- عرض اليوم
- منتج جديد
- الأكثر طلبًا
- توصيل مجاني فوق مبلغ معين
- عرض منطقة
- عرض VIP
- حملة واتساب
- كود خصم
- Combo عالي الهامش

## AI Personalization لاحقًا

لو العميل معروف:

```text
اشتقنا لك يا أحمد 👋
عرضك المفضل Smoke Combo متاح اليوم بسعر خاص.
```

## Actions

- اطلب العرض
- أضف للسلة
- مشاهدة التفاصيل
- فتح واتساب

---

## 9. Branch & Delivery Selector

### الهدف

تحديد هل العميل داخل منطقة التوصيل وأي فرع يخدمه.

## خيارات العميل

```text
طريقة الاستلام:
- توصيل
- استلام من الفرع
```

## لو توصيل

العميل يدخل:

- المدينة
- الحي
- العنوان المختصر
- اللوكيشن
- رقم الجوال

## مثال

```text
حدد منطقتك لمعرفة مدة التوصيل والفرع الأقرب.
```

## Delivery Availability States

### متاح

```text
التوصيل متاح لمنطقتك
الفرع الأقرب: الرياض — النرجس
وقت التوصيل المتوقع: 35–45 دقيقة
رسوم التوصيل: 8 ريال
```

### غير متاح

```text
عذرًا، التوصيل غير متاح لهذه المنطقة حاليًا.
يمكنك اختيار الاستلام من الفرع أو التواصل معنا عبر واتساب.
```

### ضغط عالي

```text
يوجد ضغط طلبات الآن.
وقت التوصيل المتوقع: 55–65 دقيقة
```

## Actions

- تحديد الموقع
- اختيار فرع
- تغيير لطريقة الاستلام
- التواصل واتساب

---

## 10. Menu Categories

### الهدف

تسهيل تصفح المنيو بسرعة.

## التصنيفات

- الأكثر طلبًا
- عروض اليوم
- برجر
- كومبو
- إضافات
- مشروبات
- حلويات
- وجبات أطفال
- جديد
- مناسب للمشاركة

## UX

- التصنيفات تكون Sticky أفقية في الموبايل.
- عند الضغط على تصنيف، ينتقل المستخدم مباشرة للمنتجات.
- التصنيف الحالي يظهر بوضوح.

## AI Ordering

النظام يمكن أن يرتب التصنيفات حسب:

- الأكثر مبيعًا
- الأعلى هامشًا
- الوقت الحالي
- توفر المخزون
- حملة نشطة
- موقع العميل

---

## 11. Product Grid

### الهدف

عرض المنتجات بطريقة شهية وسريعة.

## Product Card يجب أن يحتوي على:

```text
صورة المنتج
اسم المنتج
وصف مختصر
السعر
وسم: الأكثر طلبًا / جديد / عرض
زر إضافة
```

## مثال

```text
برجر اللحم المدخن
لحم بقري مدخن، جبنة، صوص خاص
59 ريال
[إضافة]
```

## Product Badges

- الأكثر طلبًا
- عرض اليوم
- جديد
- مناسب للمشاركة
- عالي التقييم
- متوفر الآن
- نفد مؤقتًا
- حار
- نباتي
- Combo

## Product States

### Available

```text
إضافة للسلة
```

### Out of Stock

```text
نفد مؤقتًا
```

### Limited

```text
متبقي عدد محدود
```

### Not Available in Branch

```text
غير متوفر في هذا الفرع
```

---

## 12. Product Details Modal

### الهدف

عرض تفاصيل المنتج وتخصيصه.

## العناصر

```text
صورة كبيرة
اسم المنتج
الوصف
السعر
الخيارات
الإضافات
الكمية
ملاحظات خاصة
زر إضافة للسلة
```

## خيارات التخصيص

### Size

- عادي
- كبير
- دبل

### Add-ons

- جبنة إضافية
- صوص إضافي
- بطاطس
- مشروب
- لحم إضافي

### Preferences

- بدون بصل
- بدون مخلل
- صوص قليل
- حار
- بدون حار

### Notes

```text
ملاحظات للمطعم
مثال: بدون بصل لو سمحت
```

## Upsell داخل المنتج

```text
أضف بطاطس كرسبي ومشروب بـ 12 ريال فقط
```

## AI Upsell Logic

النظام يقترح إضافات بناءً على:

- المنتج
- هامش الإضافة
- سلوك العملاء
- الطلبات السابقة
- الحملة الحالية

---

## 13. Cart Drawer

### الهدف

عرض السلة بدون إخراج العميل من المنيو.

## عناصر السلة

```text
المنتجات
الكمية
الإضافات
السعر
ملاحظات
حذف / تعديل
المجموع الفرعي
رسوم التوصيل
الخصم
الإجمالي
زر إتمام الطلب
```

## مثال

| المنتج | الكمية | السعر |
|---|---:|---:|
| Smoke Combo | 1 | 49 |
| ميلك شيك | 1 | 19 |

```text
المجموع الفرعي: 68 ريال
رسوم التوصيل: 8 ريال
الإجمالي: 76 ريال
```

## Cart Upsell

```text
أضف 14 ريال فقط واحصل على توصيل مجاني
```

أو:

```text
أضف بطاطس كرسبي مع طلبك؟
```

## Actions

- إتمام الطلب
- متابعة التسوق
- تطبيق كود خصم
- تعديل المنتج
- حذف المنتج

---

## 14. Checkout Page

### الهدف

إنهاء الطلب بأقل احتكاك.

## Checkout Sections

1. بيانات العميل
2. طريقة الاستلام
3. العنوان
4. وقت الطلب
5. طريقة الدفع
6. مراجعة الطلب
7. تأكيد الطلب

## Customer Info Fields

```text
الاسم
رقم الجوال
ملاحظات عامة
```

## Smart Returning Customer

لو العميل معروف من رقم الجوال:

```text
أهلًا بعودتك يا أحمد 👋
هل تريد استخدام آخر عنوان؟
```

## Required vs Optional

### مطلوب

- الاسم
- رقم الجوال
- طريقة الاستلام
- العنوان إذا توصيل

### اختياري

- ملاحظات
- البريد
- كود خصم
- تعليمات للمندوب

---

## 15. Delivery / Pickup Details

### Delivery

```text
المدينة
الحي
العنوان
رابط الموقع
رقم الدور / الشقة
تعليمات للمندوب
```

## Pickup

```text
اختر الفرع
وقت الاستلام
اسم المستلم
رقم الجوال
```

## Delivery Time Options

- الآن
- جدولة لاحقًا
- أقرب وقت متاح
- وقت محدد

## Pickup Copy

```text
سيتم تجهيز طلبك للاستلام من فرع الرياض — النرجس خلال 20–25 دقيقة.
```

---

## 16. Payment / COD Selection

### الهدف

اختيار طريقة الدفع.

## Payment Options

- الدفع عند الاستلام
- تحويل بنكي
- بطاقة / Apple Pay لاحقًا
- مدى لاحقًا
- رابط دفع
- الدفع في الفرع عند الاستلام

## COD Example

```text
الدفع عند الاستلام
ادفع نقدًا أو عبر الشبكة عند وصول الطلب.
```

## Bank Transfer Example

```text
التحويل البنكي
سيتم إرسال بيانات التحويل عبر واتساب بعد تأكيد الطلب.
```

## Payment States

- غير مدفوع
- بانتظار الدفع
- مدفوع
- فشل الدفع
- سيتم الدفع عند الاستلام

---

## 17. Order Review

### الهدف

مراجعة الطلب قبل التأكيد.

## Review Summary

```text
الفرع:
الرياض — النرجس

طريقة الطلب:
توصيل

الوقت المتوقع:
35–45 دقيقة

المنتجات:
Smoke Combo × 1
ميلك شيك × 1

المجموع:
76 ريال

طريقة الدفع:
الدفع عند الاستلام
```

## Confirmation Notice

```text
بعد تأكيد الطلب، سيصلك إشعار عبر واتساب بحالة الطلب.
```

## Actions

- تأكيد الطلب
- تعديل السلة
- تعديل العنوان
- العودة للمنيو

---

## 18. Order Confirmation

### الهدف

طمأنة العميل بعد الطلب.

## Success Message

```text
تم استلام طلبك بنجاح 🎉
رقم الطلب: #10482
```

## Details

```text
حالة الطلب:
بانتظار تأكيد المطعم

وقت التوصيل المتوقع:
35–45 دقيقة

الإجمالي:
76 ريال
```

## Actions

- متابعة الطلب
- فتح واتساب
- العودة للمنيو
- مشاركة الرابط
- حفظ بياناتي للطلب القادم

## WhatsApp Confirmation

```text
تم إرسال تفاصيل الطلب عبر واتساب.
```

---

## 19. Order Tracking Page

### الهدف

تمكين العميل من متابعة حالة الطلب.

## Tracking States

```text
تم استلام الطلب
تم تأكيد الطلب
قيد التحضير
جاهز للتوصيل
في الطريق
تم التسليم
```

## Tracking UI

- Timeline واضح
- رقم الطلب
- وقت متوقع
- اسم الفرع
- رقم التواصل
- زر واتساب

## Example

```text
طلبك الآن قيد التحضير
الوقت المتوقع: 25 دقيقة
```

## Delivery Tracking لاحقًا

- موقع المندوب
- وقت وصول تقديري
- رقم المندوب
- تعليمات التواصل

---

## 20. WhatsApp Integration داخل تجربة العميل

### لماذا؟

لأن السوق السعودي والخليجي يعتمد بشكل كبير على واتساب في الطلبات والمتابعة.

## نقاط استخدام واتساب

- سؤال قبل الطلب
- تأكيد الطلب
- متابعة الدفع
- تحديث حالة الطلب
- تعديل الطلب
- التواصل مع الدعم
- إعادة الطلب لاحقًا

## WhatsApp Buttons

```text
تواصل عبر واتساب
تأكيد الطلب عبر واتساب
أرسل موقعي عبر واتساب
متابعة الطلب عبر واتساب
```

## Important Rule

لا تجعل واتساب بديلًا إجباريًا للموقع.

الأفضل:

```text
الموقع ينهي الطلب
واتساب يدعم التأكيد والمتابعة والمحادثة
```

---

## 21. AI Personalization

### الهدف

زيادة التحويل من خلال تخصيص التجربة.

## أمثلة

### عميل جديد

```text
جرّب أكثر وجباتنا طلبًا اليوم.
```

### عميل متكرر

```text
أهلًا بعودتك 👋
تطلب نفس طلبك السابق؟
```

### عميل يحب البرجر

```text
رشحنا لك عروض البرجر لأنك طلبتها سابقًا.
```

### عميل من منطقة معينة

```text
التوصيل متاح لمنطقة النرجس خلال 35 دقيقة.
```

### عميل فتح حملة

```text
عرض Smoke Combo ما زال متاحًا لك حتى 9 مساءً.
```

---

## 22. SEO & Public Page Settings

### الهدف

جعل صفحة الطلب قابلة للمشاركة والظهور.

## SEO Fields

```text
عنوان الصفحة:
منيو برجر هاوس — اطلب أونلاين

Meta Description:
اطلب ألذ برجر مدخن وكومبو من برجر هاوس مباشرة عبر الموقع أو واتساب.

Slug:
burgerhouse.sa/order
```

## Social Share Preview

- صورة المطعم
- عنوان العرض
- وصف مختصر
- زر CTA

## QR Support

كل فرع يمكن أن يكون له QR:

```text
/order?branch=riyadh-alnarjis
```

---

## 23. Empty States

### لا توجد منتجات

```text
لا توجد منتجات متاحة حاليًا.
يمكنك التواصل معنا عبر واتساب.
```

### الفرع مغلق

```text
المطعم مغلق الآن.
يمكنك جدولة طلبك أو التواصل معنا عبر واتساب.
```

### التوصيل غير متاح

```text
التوصيل غير متاح لمنطقتك حاليًا.
يمكنك اختيار الاستلام من الفرع.
```

### السلة فارغة

```text
سلتك فارغة.
ابدأ بإضافة وجبتك المفضلة من المنيو.
```

---

## 24. Loading States

```text
نحمّل المنيو...
نراجع توفر المنتجات...
نحسب رسوم التوصيل...
نجهز السلة...
نؤكد الطلب...
```

---

## 25. Error States

### فشل إنشاء الطلب

```text
تعذر إنشاء الطلب الآن.
يرجى إعادة المحاولة أو التواصل معنا عبر واتساب.
```

### المنتج لم يعد متوفرًا

```text
عذرًا، هذا المنتج لم يعد متوفرًا.
تم تحديث السلة.
```

### مشكلة في العنوان

```text
لم نتمكن من تحديد منطقتك.
يرجى تعديل العنوان أو إرسال الموقع عبر واتساب.
```

### الدفع فشل

```text
فشلت عملية الدفع.
يمكنك إعادة المحاولة أو اختيار الدفع عند الاستلام.
```

---

## 26. Microcopy مهم

### بجانب التوصيل

```text
مدة التوصيل تقديرية وقد تتغير حسب ضغط الطلبات.
```

### بجانب الدفع عند الاستلام

```text
يمكنك الدفع عند وصول الطلب.
```

### بجانب كود الخصم

```text
سيتم تطبيق الخصم إذا كان صالحًا لهذا الطلب.
```

### بجانب رقم الجوال

```text
نستخدم رقم الجوال لإرسال تأكيد الطلب وتحديثات الحالة.
```

### بجانب واتساب

```text
يمكنك التواصل معنا عبر واتساب لأي تعديل أو استفسار.
```

---

## 27. UX Rules للشاشة

### Rule 1: Mobile First

أغلب العملاء سيطلبون من الجوال.

### Rule 2: أقل عدد خطوات

لا تجعل العميل ينتقل بين صفحات كثيرة.

### Rule 3: المنتج هو البطل

الصور والأسعار والزر يجب أن تكون واضحة.

### Rule 4: لا تطلب تسجيل حساب

الطلب يجب أن يتم كضيف.

### Rule 5: واتساب مساعد وليس عائق

لا تجبر العميل على ترك الموقع لإكمال الطلب إلا إذا اختار ذلك.

### Rule 6: اجعل إعادة الطلب سهلة

للعملاء المتكررين:

```text
إعادة طلبك السابق
```

---

## 28. UI/Visual Direction

### الإحساس المطلوب

الشاشة يجب أن تشبه:

```text
تجربة طلب شهية وسريعة ومباشرة
```

وليس:

```text
صفحة منيو PDF جامدة
```

### الأسلوب

- Mobile-first
- صور طعام كبيرة
- أزرار واضحة
- Sticky cart
- Sticky categories
- Cart drawer
- Checkout سريع
- ألوان من Brand Kit
- CTA واضح
- واتساب حاضر لكن غير مزعج

---

## 29. Suggested Layout Structure

### Mobile

1. Header صغير
2. Banner عرض
3. اختيار الفرع / التوصيل
4. تصنيفات Sticky
5. Product cards
6. Cart sticky button
7. Product modal
8. Checkout steps

### Desktop

1. Header
2. Hero banner
3. Categories sidebar أو top bar
4. Product grid
5. Cart sidebar
6. Checkout modal/page

---

## 30. بيانات تجريبية للشاشة

## Restaurant

```text
برجر هاوس
```

## Branch

```text
الرياض — النرجس
```

## Products

```text
Smoke Combo — 49 ريال
برجر اللحم المدخن — 59 ريال
برجر الدجاج الحار — 42 ريال
بطاطس كرسبي — 12 ريال
ميلك شيك فانيلا — 19 ريال
وجبة أطفال — 29 ريال
```

## Cart Example

```text
Smoke Combo × 1 = 49
ميلك شيك × 1 = 19
رسوم التوصيل = 8
الإجمالي = 76 ريال
```

## Order

```text
Order #10482
الحالة: قيد التحضير
الوقت المتوقع: 25 دقيقة
```

---

## 31. Flow من هذه الشاشة إلى شاشات أخرى

### Flow 1: طلب جديد إلى Orders Management

1. العميل يطلب من صفحة الطلب.
2. الطلب يدخل Orders Management.
3. يظهر للموظف والمطبخ.
4. يتم تحديث حالة الطلب.

### Flow 2: عميل جديد إلى Customers CRM

1. العميل يكتب اسمه ورقمه.
2. النظام ينشئ Customer Profile.
3. يتم حفظ المنتجات المطلوبة.
4. يمكن استهدافه لاحقًا.

### Flow 3: حملة إلى صفحة الطلب

1. AI Campaign Studio ينشئ حملة Smoke Combo.
2. الإعلان أو واتساب يرسل رابط العرض.
3. العميل يفتح صفحة المنتج أو العرض.
4. الطلب ينسب للحملة.

### Flow 4: Order Tracking إلى WhatsApp

1. العميل يؤكد الطلب.
2. النظام يرسل رسالة واتساب.
3. العميل يتابع الحالة من الرابط.
4. أي تعديل يتم عبر واتساب أو النظام.

---

## 32. Backend Logic المطلوب

## Order Creation

```text
Order =
Customer Info
+ Branch
+ Items
+ Add-ons
+ Delivery/Pickup
+ Payment Method
+ Source
+ Campaign Attribution
```

## Delivery Availability

```text
Delivery Availability =
Customer Area
+ Branch Delivery Zones
+ Branch Open Status
+ Driver Capacity
+ Current Order Load
```

## Product Availability

```text
Product Availability =
Product Active
+ Branch Availability
+ Inventory Availability
+ Time Availability
```

## Cart Total

```text
Cart Total =
Items Total
+ Add-ons
+ Delivery Fee
- Discounts
+ Taxes if enabled
```

## Campaign Attribution

```text
Campaign Attribution =
UTM Source
+ Campaign ID
+ Customer Phone
+ Order ID
```

## Returning Customer Detection

```text
Returning Customer =
Phone Number Match
+ Previous Orders
+ Saved Addresses
+ Preferred Products
```

---

## 33. Components Needed

## UI Components

- PublicStoreHeader
- OfferHeroBanner
- BranchDeliverySelector
- MenuCategoryTabs
- ProductCard
- ProductDetailsModal
- AddOnsSelector
- QuantitySelector
- CartDrawer
- CartSummary
- CheckoutForm
- DeliveryDetailsForm
- PickupDetailsForm
- PaymentMethodSelector
- OrderReviewCard
- OrderConfirmationScreen
- OrderTrackingTimeline
- WhatsAppSupportButton
- ReorderPreviousOrderCard

---

## 34. Permissions / Public Access

هذه الواجهة عامة ولا تحتاج تسجيل دخول.

لكن النظام الداخلي يتحكم في:

- المنتجات المعروضة
- الفروع المتاحة
- الأسعار
- العروض
- طرق الدفع
- مناطق التوصيل
- حالة المطعم
- ربط الطلبات بالحملات

## Admin Controls

من داخل الساس، المطعم يستطيع:

- تفعيل / إيقاف صفحة الطلب
- تخصيص الرابط
- تخصيص الهوية
- تحديد المنتجات المعروضة
- تفعيل COD
- تفعيل الدفع الإلكتروني
- تفعيل أو إيقاف العروض
- ربط الصفحة بواتساب
- ربط الصفحة بالإعلانات

---

## 35. Investor Demo Notes

هذه الشاشة مهمة جدًا للمستثمر لأنها تثبت أن المنتج لا يكتفي بإدارة داخلية، بل يملك قناة بيع مباشرة.

## لحظة الإبهار

اعرض:

```text
حملة Smoke Combo
→ رابط طلب مباشر
→ العميل يفتح المنيو
→ يضيف للسلة
→ يؤكد الطلب
→ الطلب يدخل النظام
→ العميل يدخل CRM
→ الحملة تظهر في التقارير
```

ثم قل:

> هنا المطعم لا يعتمد فقط على تطبيقات التوصيل؛ هو يمتلك قناة بيع مباشرة وبيانات عملائه.

---

## 36. Prompt جاهز لتصميم الشاشة في Claude / UI Tool

```text
You are a world-class mobile-first e-commerce and food ordering UX designer designing an Arabic RTL public ordering website for a Saudi restaurant SaaS platform.

Design the "Public Ordering Website / Customer Ordering Page" for an AI-powered restaurant SaaS called RestoMind AI.

The purpose of this screen:
Allow restaurant customers to browse menu, choose products, customize items, add to cart, choose delivery or pickup, enter customer details, select payment/COD, confirm order, receive WhatsApp confirmation, and track order status.

Product context:
This public page is connected to the restaurant SaaS backend: Orders Management, Customers CRM, WhatsApp Sales Hub, AI Campaign Studio, Reports, Products, Delivery, and Payments.

Screen sections:
1. Public Store Header:
Logo, restaurant name, open/closed status, delivery time, WhatsApp button, cart button, language switch.

2. Hero / Offer Banner:
Feature Smoke Combo offer:
برجر مدخن + بطاطس + مشروب — 49 ريال فقط
CTA: اطلب الآن

3. Branch & Delivery Selector:
Delivery or pickup, branch selection, area check, delivery availability states, estimated delivery time, delivery fee.

4. Menu Categories:
Sticky horizontal category tabs:
الأكثر طلبًا، عروض اليوم، برجر، كومبو، إضافات، مشروبات، حلويات، وجبات أطفال.

5. Product Grid:
Product cards with image, name, short description, price, badges, add button.
Products:
Smoke Combo, smoked beef burger, spicy chicken burger, crispy fries, vanilla milkshake, kids meal.

6. Product Details Modal:
Large image, description, size, add-ons, preferences, notes, quantity, add to cart, upsell suggestions.

7. Cart Drawer:
Items, quantities, add-ons, subtotal, delivery fee, discount, total, checkout button, upsell message.

8. Checkout Page:
Customer info, delivery/pickup, address, order time, payment method, review, confirm order.

9. Delivery / Pickup Details:
Delivery address fields and pickup branch/time fields.

10. Payment / COD Selection:
Cash on delivery, bank transfer, card/Apple Pay later, payment link.

11. Order Review:
Branch, order type, expected time, items, total, payment method, confirmation notice.

12. Order Confirmation:
Success screen with order number, status, expected time, total, WhatsApp confirmation, tracking button.

13. Order Tracking Page:
Timeline:
received, confirmed, preparing, ready, on the way, delivered.
WhatsApp support button.

UI requirements:
- Arabic RTL
- Mobile-first
- Very appetizing food ordering experience
- Fast checkout
- No account required
- Sticky cart button
- Sticky categories
- WhatsApp support visible but not intrusive
- Use brand colors
- Make product images prominent
- Clear delivery availability and order confirmation
```

---

## 37. Prompt جاهز للبرمجة في Cursor / Claude Code

```text
Build a production-ready Arabic RTL "Public Ordering Website / Customer Ordering Page" for an AI-powered restaurant SaaS platform called RestoMind AI.

Tech assumptions:
- Next.js / React
- Tailwind CSS
- Mobile-first responsive design
- Mock data only
- No backend integration yet
- Arabic RTL
- Public page, no login required

Page goal:
A customer can browse a restaurant menu, view product details, add items to cart, choose delivery or pickup, enter details, choose payment/COD, confirm order, and track order.

Required sections/components:

1. Public Store Header:
- Logo placeholder
- Restaurant name: برجر هاوس
- Status: مفتوح الآن
- Delivery estimate: 35–45 دقيقة
- WhatsApp button
- Cart button
- Language switch

2. Hero Offer Banner:
- Smoke Combo
- Text: برجر مدخن + بطاطس + مشروب
- Price: 49 ريال فقط
- CTA: اطلب الآن

3. Branch & Delivery Selector:
- Toggle: توصيل / استلام
- Branch: الرياض — النرجس
- Delivery area check
- Delivery fee 8 SAR
- Delivery estimate 35–45 minutes

4. Menu Categories:
Sticky horizontal tabs:
الأكثر طلبًا، عروض اليوم، برجر، كومبو، إضافات، مشروبات، حلويات، وجبات أطفال.

5. Product Grid:
Products:
- Smoke Combo — 49 SAR
- برجر اللحم المدخن — 59 SAR
- برجر الدجاج الحار — 42 SAR
- بطاطس كرسبي — 12 SAR
- ميلك شيك فانيلا — 19 SAR
- وجبة أطفال — 29 SAR
Each product card:
image placeholder, name, description, price, badge, add button.

6. Product Details Modal:
For Smoke Combo:
Large image, description, size selector, add-ons, preferences, notes, quantity, add to cart.
Upsell: add milkshake or crispy fries.

7. Cart Drawer:
Items:
Smoke Combo x1, Vanilla Milkshake x1.
Subtotal 68 SAR, delivery 8 SAR, total 76 SAR.
Buttons:
إتمام الطلب، متابعة التسوق، تطبيق كود خصم.

8. Checkout Form:
Customer name, phone, notes.
Delivery/pickup selection.
Delivery address fields:
city, district, address, location link, apartment/floor, driver notes.
Pickup fields:
branch, pickup time, recipient name.

9. Payment Method Selector:
COD, bank transfer, card/Apple Pay later, payment link.
Default: الدفع عند الاستلام.

10. Order Review:
Show branch, order type, expected time, items, total, payment method.
Confirm order button.

11. Order Confirmation Screen:
Message:
تم استلام طلبك بنجاح
Order number #10482
Status: بانتظار تأكيد المطعم
Expected time: 35–45 دقيقة
Buttons:
متابعة الطلب، فتح واتساب، العودة للمنيو.

12. Order Tracking Page:
Timeline:
تم استلام الطلب، تم تأكيد الطلب، قيد التحضير، جاهز للتوصيل، في الطريق، تم التسليم.
Show current state: قيد التحضير.
WhatsApp support button.

Design requirements:
- Arabic RTL
- Mobile-first
- Modern premium food ordering UI
- App-like checkout
- Sticky categories and sticky cart button
- Large appetizing product cards
- Clear CTAs
- Minimal form fields
- No account creation
- Use reusable components:
PublicStoreHeader, OfferHeroBanner, BranchDeliverySelector, MenuCategoryTabs, ProductCard, ProductDetailsModal, CartDrawer, CartSummary, CheckoutForm, DeliveryDetailsForm, PickupDetailsForm, PaymentMethodSelector, OrderReviewCard, OrderConfirmationScreen, OrderTrackingTimeline, WhatsAppSupportButton.
```

---

## 38. ملخص الشاشة في سطر واحد

**Public Ordering Website / Customer Ordering Page هي واجهة الطلب المباشر التي تجعل المطعم يبيع من خلال رابطه الخاص، ويحوّل العملاء والطلبات إلى بيانات مملوكة داخل الساس بدل الاعتماد الكامل على تطبيقات التوصيل.**
