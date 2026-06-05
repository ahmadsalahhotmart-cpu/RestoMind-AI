# Screen 10 — Recipe & Cost Control  
## شاشة الوصفات والتحكم في تكلفة المنتجات

---

## 1. الهدف من الشاشة

هذه الشاشة هي مركز حساب تكلفة كل منتج داخل المطعم.

هدفها أن يعرف صاحب المطعم:

> تكلفة المنتج الحقيقية كام؟  
> الهامش الحقيقي كام؟  
> هل السعر الحالي مناسب؟  
> هل المنتج يتحمل خصم؟  
> هل تكلفة مادة خام أثرت على الربح؟  
> هل الوصفة مضبوطه ولا فيها هالك؟  
> هل أحتاج أرفع السعر أو أعدل الكمية أو أغير المورد؟

هذه الشاشة لا تكون مجرد “وصفة طبخ”، بل تكون:

# **Product Cost & Margin Control Center**

أي مركز التحكم في تكلفة المنتج وهامش الربح.

---

## 2. موقع الشاشة داخل المنتج

هذه الشاشة مرتبطة مباشرة بـ:

- **Products & Menu Intelligence**
- **Inventory & Purchases**
- **Sales & Profit Intelligence**
- **AI Campaign Studio**
- **Orders Management**
- **Reports Center**
- **AI Daily Advisor**

لأن أي منتج في المنيو يحتاج معرفة:

- مكوناته
- تكلفة كل مكون
- كمية كل مكون
- إجمالي تكلفة الوصفة
- تكلفة التغليف
- تكلفة التوصيل إن وجدت
- الهامش
- قابلية الخصم
- السعر المقترح

---

## 3. المستخدمون المستهدفون

### 1. صاحب المطعم

يريد معرفة الربح الحقيقي لكل منتج.

### 2. المحاسب

يريد تكلفة المنتج والهامش والتغيرات.

### 3. مدير التشغيل

يريد ضبط الوصفات وتقليل الهالك.

### 4. مسؤول المخزون

يريد ربط المواد الخام بالمنتجات.

### 5. مسؤول التسويق

يريد معرفة المنتجات المناسبة للعروض والحملات.

### 6. المستثمر في Demo Mode

يرى أن النظام لا يحسب المبيعات فقط، بل يفهم تكلفة المنتج من الداخل.

---

## 4. الفكرة النفسية للشاشة

المشكلة الكبيرة في كثير من المطاعم:

> المنتج يبيع كثيرًا… لكن لا أحد يعرف هل يربح فعلًا.

أسباب المشكلة:

- تكلفة المواد تتغير.
- الوصفة غير محسوبة بدقة.
- الكمية المستخدمة في المطبخ تختلف عن الوصفة.
- التغليف غير محسوب.
- الخصومات تقلل الهامش.
- تطبيقات التوصيل تأخذ عمولة.
- السعر لم يتغير رغم ارتفاع التكلفة.
- المنتج يدخل في عروض Combo بدون حساب دقيق.

هذه الشاشة تقول:

# **كل منتج يجب أن يكون له هامش ربح واضح قبل أن نبيعه أو نعمل عليه حملة**

الشعور المطلوب:

> الآن أعرف بالضبط كم يكلفني المنتج، وكم أربح منه، ومتى أرفع السعر أو أوقف الخصم.

---

## 5. الوعد داخل الشاشة

### الجملة الأساسية

**اعرف تكلفة كل منتج قبل أن تخسر من مبيعاته.**

### جملة داعمة

**اربط كل منتج بمكوناته، واحسب تكلفة الوصفة، التغليف، الهالك، والهامش، ودع الذكاء الاصطناعي يقترح السعر والعروض الآمنة.**

---

## 6. Layout العام للشاشة

تقسم الشاشة إلى 11 منطقة رئيسية:

1. **Top Header & Filters**
2. **Recipe Cost Summary Cards**
3. **Products Cost Table**
4. **Recipe Builder**
5. **Ingredient Cost Breakdown**
6. **Margin & Pricing Simulator**
7. **Cost Change Alerts**
8. **Discount & Campaign Safety**
9. **Recipe Version History**
10. **AI Cost Recommendations**
11. **Import / Export / Data Quality**

---

## 7. Top Header & Filters

### الهدف

تصفية المنتجات حسب الفرع، التصنيف، الهامش، وحالة التكلفة.

### العنوان

```text
Recipe & Cost Control
التحكم في الوصفات وتكلفة المنتجات
```

### الفلاتر

- الفرع:
  - كل الفروع
  - الرياض — النرجس
  - جدة — السلامة
  - الدمام — الشاطئ

- التصنيف:
  - برجر
  - بيتزا
  - مشروبات
  - إضافات
  - كومبو
  - حلويات

- حالة التكلفة:
  - مكتملة
  - ناقصة
  - تحتاج مراجعة
  - تكلفة ارتفعت
  - هامش منخفض
  - لا يصلح للخصم

- الهامش:
  - أعلى من 60٪
  - 40٪ إلى 60٪
  - 25٪ إلى 40٪
  - أقل من 25٪

- القناة:
  - كل القنوات
  - واتساب
  - داخل المطعم
  - تطبيقات التوصيل
  - حملات

### أزرار أعلى الشاشة

```text
+ إنشاء وصفة
ربط منتج بوصفة
استيراد وصفات
تحديث تكاليف المواد
محاكاة التسعير
توليد تقرير التكلفة
اسأل AI
تصدير
```

### حالة البيانات

```text
آخر تحديث: منذ 6 دقائق
عدد المنتجات: 84
منتجات بوصفة مكتملة: 61
منتجات بدون وصفة: 23
دقة تكلفة المنتجات: 78٪
```

---

## 8. Recipe Cost Summary Cards

### الهدف

عرض ملخص سريع لحالة تكاليف المنتجات.

عدد الكروت المقترح: 8.

### Card 1: منتجات بوصفة مكتملة

```text
وصفات مكتملة
61 منتج
من أصل 84
```

### Card 2: منتجات بدون وصفة

```text
بدون وصفة
23 منتج
حساب الربحية غير دقيق
```

### Card 3: متوسط تكلفة المنتج

```text
متوسط تكلفة المنتج
24.6 ريال
```

### Card 4: متوسط هامش الربح

```text
متوسط هامش الربح
43٪
```

### Card 5: منتجات هامشها منخفض

```text
هامش منخفض
14 منتج
أقل من 25٪
```

### Card 6: تكلفة ارتفعت

```text
تكلفة ارتفعت
9 منتجات
بسبب تغير أسعار المواد
```

### Card 7: منتجات لا تصلح للخصم

```text
لا تصلح للخصم
18 منتج
خطر على الربحية
```

### Card 8: فرص رفع سعر

```text
فرص رفع سعر
7 منتجات
طلبها قوي وهامشها مضغوط
```

---

## 9. Products Cost Table

### الهدف

عرض المنتجات مع تكلفة الوصفة والهامش وحالة التسعير.

### الأعمدة المقترحة

| المنتج | التصنيف | السعر | تكلفة الوصفة | التغليف | تكلفة إجمالية | الهامش | هامش بعد تطبيقات التوصيل | الحالة | الإجراء |
|---|---|---:|---:|---:|---:|---:|---:|---|---|
| برجر اللحم المدخن | برجر | 59 | 22 | 3 | 25 | 57.6٪ | 34٪ | جيد | فتح |
| برجر الدجاج الحار | برجر | 42 | 18 | 2.5 | 20.5 | 51.2٪ | 29٪ | جيد | فتح |
| بيتزا عائلية | بيتزا | 69 | 49 | 4 | 53 | 23.1٪ | 8٪ | خطر | مراجعة |
| بطاطس كرسبي | إضافات | 12 | 3 | 0.8 | 3.8 | 68.3٪ | 47٪ | ممتاز | فتح |
| ميلك شيك فانيلا | مشروبات | 19 | 6 | 1 | 7 | 63.1٪ | 42٪ | ممتاز | فتح |
| وجبة أطفال | كومبو | 29 | 20 | 2 | 22 | 24.1٪ | 7٪ | لا يصلح للخصم | مراجعة |

### فلاتر داخل الجدول

- بدون وصفة
- هامش منخفض
- تكلفة ارتفعت
- لا يصلح للخصم
- مناسب للحملة
- مناسب Combo
- سعر يحتاج مراجعة
- مواد ناقصة
- هامش جيد في واتساب وضعيف في التطبيقات

### Actions لكل منتج

- فتح الوصفة
- تعديل الوصفة
- محاكاة السعر
- إنشاء توصية تسعير
- تحديد خطر الخصم
- إرسال للمحاسب
- فتح المنتجات المرتبطة بالمخزون
- إنشاء حملة آمنة

---

## 10. Recipe Builder

### الهدف

إنشاء أو تعديل وصفة المنتج وربطها بالمواد الخام.

## مثال المنتج

```text
برجر اللحم المدخن
السعر الحالي: 59 ريال
```

### Recipe Builder Layout

#### بيانات المنتج

```text
المنتج: برجر اللحم المدخن
التصنيف: برجر
السعر: 59 ريال
القناة الأساسية: واتساب / داخل المطعم
الحالة: نشط
```

#### مكونات الوصفة

| المكون | الكمية | الوحدة | تكلفة الوحدة | التكلفة في المنتج | المصدر |
|---|---:|---|---:|---:|---|
| لحم بقري | 180 | جرام | 42 / كجم | 7.56 | المخزون |
| خبز برجر | 1 | قطعة | 1.2 / قطعة | 1.20 | المخزون |
| جبنة شيدر | 30 | جرام | 31 / كجم | 0.93 | المخزون |
| خس | 20 | جرام | 8 / كجم | 0.16 | المخزون |
| طماطم | 25 | جرام | 6 / كجم | 0.15 | المخزون |
| صوص خاص | 30 | مل | 18 / لتر | 0.54 | المخزون |
| توابل | 5 | جرام | 40 / كجم | 0.20 | المخزون |

#### تكاليف إضافية

| البند | التكلفة |
|---|---:|
| التغليف | 3 ريال |
| نسبة هالك تقديرية | 1.5 ريال |
| تكلفة تحضير تقديرية | 2 ريال |

### Summary داخل Recipe Builder

```text
تكلفة المكونات: 10.74 ريال
تكلفة التغليف: 3 ريال
هالك تقديري: 1.5 ريال
تكلفة تشغيلية تقديرية: 2 ريال
إجمالي تكلفة المنتج: 17.24 ريال
السعر الحالي: 59 ريال
هامش الربح قبل القنوات: 70.7٪
```

> ملاحظة: يمكن أن نستخدم أرقام مختلفة حسب سياسة الحساب. المهم أن الشاشة تفرق بين تكلفة المادة المباشرة والتكاليف الإضافية.

### Actions

```text
حفظ الوصفة
تحديث التكلفة من المخزون
إضافة مكون
حذف مكون
محاكاة السعر
نسخ وصفة
إنشاء نسخة جديدة
```

---

## 11. Ingredient Cost Breakdown

### الهدف

عرض أكثر المكونات تأثيرًا على تكلفة المنتج.

## مثال

```text
أكثر مكونات برجر اللحم المدخن تكلفة:
```

| المكون | التكلفة داخل المنتج | النسبة من التكلفة |
|---|---:|---:|
| لحم بقري | 7.56 ريال | 43.8٪ |
| تغليف | 3 ريال | 17.4٪ |
| تكلفة تحضير | 2 ريال | 11.6٪ |
| خبز برجر | 1.2 ريال | 6.9٪ |
| جبنة شيدر | 0.93 ريال | 5.3٪ |

## AI Insight

```text
اللحم البقري يمثل أكبر جزء من تكلفة المنتج. أي زيادة في سعر اللحم ستؤثر مباشرة على هامش برجر اللحم المدخن. إذا ارتفع سعر اللحم 10٪، ينخفض الهامش بحوالي 1.3 نقطة.
```

## Visual

- Pie chart أو bar chart
- Cost contribution bars
- Ingredient impact badges

---

## 12. Margin & Pricing Simulator

### الهدف

محاكاة السعر والخصم والتكلفة قبل اتخاذ القرار.

## المدخلات

- السعر الحالي
- تكلفة الوصفة
- التغليف
- الهالك
- عمولة القناة
- الخصم
- تكلفة التوصيل
- الكمية المتوقعة
- السعر الجديد

## مثال محاكاة

```text
المنتج:
برجر اللحم المدخن

السعر الحالي:
59 ريال

إجمالي التكلفة:
25 ريال

هامش الربح:
57.6٪

إذا تم عمل خصم 10 ريال:
السعر بعد الخصم: 49 ريال
الهامش الجديد: 48.9٪

إذا تم البيع عبر تطبيق توصيل بعمولة 28٪:
الهامش بعد العمولة: 20.9٪

درجة أمان العرض:
متوسطة
```

## Suggested AI Pricing

```text
السعر المقترح:
62 ريال

السبب:
تكلفة اللحم ارتفعت 8٪ خلال الشهر، والمنتج ما زال لديه طلب قوي وتقييم مرتفع. رفع السعر 3 ريال يحافظ على الهامش دون تأثير كبير متوقع على الطلب.
```

## Actions

- اعتماد السعر الجديد
- إرسال للمراجعة
- إنشاء حملة بدون خصم
- إنشاء Combo بدل الخصم
- فتح Product Intelligence

---

## 13. Cost Change Alerts

### الهدف

تنبيه المستخدم عند تغير تكلفة مادة تؤثر على منتجات.

## Alert 1: ارتفاع تكلفة اللحم

```text
تكلفة اللحم البقري ارتفعت 8٪ هذا الشهر.

المنتجات المتأثرة:
- برجر اللحم المدخن
- كومبو كلاسيك
- Double Burger

الأثر:
انخفاض هامش برجر اللحم المدخن من 62٪ إلى 57.6٪
```

## Alert 2: انخفاض تكلفة التغليف

```text
تكلفة أكياس التغليف انخفضت 6٪ بعد آخر أمر شراء.

الأثر:
تحسن هامش منتجات التوصيل بنسبة بسيطة.
```

## Alert 3: منتج بدون وصفة

```text
23 منتجًا لا تحتوي على وصفة مكتملة.
حساب الربحية لهذه المنتجات تقديري وغير دقيق.
```

## Alert 4: وصفة لم تُحدّث منذ فترة

```text
وصفة بيتزا عائلية لم تُحدّث منذ 90 يومًا رغم تغير تكلفة الجبنة والعجينة.
```

## Actions

- تحديث التكاليف
- مراجعة المنتجات المتأثرة
- إنشاء توصية سعر
- إرسال للمحاسب
- تجاهل مؤقتًا

---

## 14. Discount & Campaign Safety

### الهدف

تحديد هل المنتج آمن للعروض والخصومات أم لا.

## Safety Levels

### آمن للخصم

```text
الهامش يسمح بخصم محدود دون النزول تحت الحد الأدنى.
```

### مناسب Combo فقط

```text
لا يفضل خصم السعر مباشرة، لكن يمكن دمجه مع منتج عالي الهامش.
```

### غير مناسب للخصم

```text
الخصم سيجعل الهامش منخفضًا أو خاسرًا.
```

## جدول الأمان

| المنتج | السعر | التكلفة | الهامش | أقصى خصم آمن | حالة الخصم | التوصية |
|---|---:|---:|---:|---:|---|---|
| برجر اللحم المدخن | 59 | 25 | 57.6٪ | 10 ريال | آمن محدود | Combo أفضل |
| بيتزا عائلية | 69 | 53 | 23.1٪ | 0 ريال | خطر | لا تخصم |
| بطاطس كرسبي | 12 | 3.8 | 68.3٪ | 4 ريال | آمن | استخدم كإضافة |
| ميلك شيك | 19 | 7 | 63.1٪ | 5 ريال | آمن | مناسب Upsell |

## AI Insight

```text
لا ننصح بخصم البيتزا العائلية لأنها ستنخفض تحت هامش الربح الآمن. الأفضل إضافة مشروب أو بطاطس بسعر Bundle بدل تخفيض السعر.
```

## Actions

- إنشاء Campaign Safe Offer
- فتح AI Campaign Studio
- إنشاء Combo
- إيقاف خصم
- إرسال تحذير للتسويق

---

## 15. Recipe Version History

### الهدف

تتبع تغيرات الوصفة والتكلفة بمرور الوقت.

## لماذا مهم؟

لأن المنتج قد تتغير تكلفته بسبب:

- تغيير كمية المكونات
- تغيير مورد
- تغيير تكلفة وحدة
- تغيير التغليف
- تقليل أو زيادة الحصة
- تحديث السعر

## جدول النسخ

| التاريخ | النسخة | التغيير | التكلفة السابقة | التكلفة الجديدة | المسؤول |
|---|---|---|---:|---:|---|
| اليوم | v1.4 | تحديث تكلفة اللحم | 23.8 | 25 | النظام |
| 15 مايو | v1.3 | إضافة تغليف جديد | 22.5 | 23.8 | أحمد |
| 1 مايو | v1.2 | تقليل الصوص | 23 | 22.5 | مدير التشغيل |
| 20 أبريل | v1.1 | تحديث وصفة | 24 | 23 | الشيف |

## Actions

- عرض النسخة
- مقارنة النسخ
- استرجاع نسخة
- إضافة ملاحظة
- تصدير تاريخ التغييرات

---

## 16. AI Cost Recommendations

### الهدف

تحويل تحليل التكلفة إلى قرارات واضحة.

## Recommendation 1: رفع سعر

```text
ننصح برفع سعر برجر اللحم المدخن من 59 إلى 62 ريال.

السبب:
تكلفة اللحم ارتفعت، والمنتج لديه طلب قوي وتقييم مرتفع.
```

## Recommendation 2: إيقاف خصم

```text
أوقف خصم البيتزا العائلية.

السبب:
الهامش بعد الخصم ينخفض إلى مستوى خطر، خصوصًا عبر تطبيقات التوصيل.
```

## Recommendation 3: إنشاء Combo

```text
استخدم بطاطس كرسبي وميلك شيك فانيلا داخل Combo.

السبب:
هامشهما مرتفع ويمكنهما رفع متوسط قيمة الطلب دون خصم مباشر.
```

## Recommendation 4: تحديث وصفة

```text
راجع وصفة وجبة الأطفال.

السبب:
تكلفة المكونات مرتفعة مقارنة بالسعر، والهامش أقل من 25٪.
```

## Recommendation 5: مورد بديل

```text
ابحث عن مورد بديل للجبنة.

السبب:
تكلفة الجبنة ارتفعت 7٪ ومورد الأجبان لديه تأخير أعلى من المتوسط.
```

## Actions

- اعتماد التوصية
- محاكاة الأثر
- إرسال للمحاسب
- إرسال لمدير التشغيل
- فتح الموردين
- فتح AI Campaign Studio

---

## 17. Import / Export / Data Quality

### الهدف

ضمان دقة التكلفة والوصفات.

## Data Quality Cards

### Card 1: منتجات بدون وصفة

```text
23 منتجًا بدون وصفة
```

### Card 2: مواد بدون تكلفة

```text
15 مادة بدون تكلفة وحدة
```

### Card 3: وصفات قديمة

```text
12 وصفة لم تُحدّث منذ أكثر من 90 يومًا
```

### Card 4: منتجات بدون تغليف محسوب

```text
19 منتجًا لا تحتوي على تكلفة تغليف
```

## Import Options

- رفع Excel للوصفات
- استيراد من المنيو
- استيراد من المخزون
- إنشاء وصفة بالذكاء الاصطناعي من صورة المنتج
- نسخ وصفة من منتج مشابه

## Export Options

- تقرير تكلفة المنتجات
- تقرير الهامش
- تقرير المنتجات الخطرة
- تقرير الخصومات الآمنة
- Excel للوصفات
- PDF للمحاسب

---

## 18. AI Chat داخل الشاشة

### زر

```text
اسأل AI عن التكلفة
```

### أسئلة جاهزة

- ما المنتجات التي تخسرني؟
- ما المنتجات التي لا تصلح للخصم؟
- هل أرفع سعر برجر اللحم المدخن؟
- كم أقصى خصم آمن لهذا المنتج؟
- ما أكثر مكون مؤثر على التكلفة؟
- ما المنتجات التي تأثرت بارتفاع سعر الجبنة؟
- أي Combo يرفع الربح؟
- كيف أحسن هامش البيتزا؟
- ما الوصفات التي يجب مراجعتها اليوم؟

## مثال رد AI

```text
أكثر منتج يحتاج مراجعة الآن هو البيتزا العائلية، لأن تكلفتها الإجمالية 53 ريال وسعرها 69 ريال فقط، والهامش 23.1٪ قبل عمولات التطبيقات. لا ننصح بعمل خصم مباشر عليها. الأفضل رفع السعر أو تعديل الوصفة أو إضافة منتج عالي الهامش في Bundle.
```

أزرار بعد الرد:

- فتح المنتج
- محاكاة السعر
- إنشاء Combo
- إرسال للمحاسب
- إنشاء تقرير

---

## 19. Empty State

لو لا توجد وصفات:

```text
لم تتم إضافة وصفات بعد.
ابدأ بربط المنتجات بالمكونات حتى يتمكن النظام من حساب تكلفة المنتج وهامش الربح بدقة.
```

## Actions

- إنشاء وصفة
- استيراد وصفات Excel
- ربط منتجات بالمخزون
- استخدام بيانات تجريبية
- إنشاء وصفة AI

---

## 20. Loading State

```text
نحسب تكلفة الوصفات...
نحدث أسعار المواد...
نراجع المنتجات منخفضة الهامش...
نحدد المنتجات غير الآمنة للخصم...
نجهز توصيات التسعير...
```

---

## 21. Error State

```text
تعذر حساب بعض تكاليف المنتجات بسبب نقص البيانات.
```

## أمثلة

```text
23 منتجًا بدون وصفة.
15 مادة بدون تكلفة وحدة.
19 منتجًا بدون تكلفة تغليف.
بعض المواد غير مرتبطة بالمخزون.
```

## Actions

- إصلاح البيانات
- إضافة وصفات
- تحديث تكلفة المواد
- عرض الأرقام المتاحة
- تجاهل مؤقتًا

---

## 22. Microcopy مهم

### بجانب هامش المنتج

```text
الهامش محسوب بناءً على السعر الحالي وتكلفة الوصفة والتكاليف الإضافية المتاحة.
```

### بجانب أقصى خصم آمن

```text
أقصى خصم يحافظ على المنتج فوق الحد الأدنى المقبول للهامش.
```

### بجانب تكلفة الوصفة

```text
تكلفة الوصفة تعتمد على أسعار المواد الحالية في المخزون.
```

### بجانب القنوات

```text
نفس المنتج قد يكون مربحًا في واتساب وضعيفًا في تطبيقات التوصيل بسبب العمولات.
```

---

## 23. UX Rules للشاشة

### Rule 1: التكلفة يجب أن تكون مرتبطة بالقرار

لا تعرض تكلفة فقط.  
اعرض معها:

- هل السعر مناسب؟
- هل المنتج آمن للخصم؟
- هل يجب رفع السعر؟
- هل يجب تعديل الوصفة؟

### Rule 2: لا تجعل الوصفة معقدة للشيف فقط

الشاشة يجب أن تخدم صاحب المطعم والمحاسب والتسويق أيضًا.

### Rule 3: فرق بين تكلفة الوصفة وتكلفة البيع

تكلفة الوصفة شيء، وتكلفة البيع عبر قناة معينة شيء آخر.

### Rule 4: اجعل التغيير واضحًا

لو تكلفة مادة تغيرت، أظهر المنتجات المتأثرة مباشرة.

### Rule 5: اربط هذه الشاشة بالحملات

لا تسمح بحملة على منتج غير آمن للخصم بدون تحذير.

---

## 24. UI/Visual Direction

### الإحساس المطلوب

الشاشة يجب أن تشبه:

```text
مختبر الربحية والتكلفة
```

وليس:

```text
دفتر وصفات مطبخ
```

### الأسلوب

- جداول واضحة
- Recipe Builder منظم
- Cost breakdown بصري
- Simulator بارز
- Badges للهامش والخطر
- Alerts للتغيرات
- AI recommendations عملية
- RTL SaaS احترافي

---

## 25. Suggested Layout Structure

### أعلى الشاشة

- Header + Filters
- Recipe Cost Summary Cards

### منتصف الشاشة

- Products Cost Table
- Recipe Builder
- Ingredient Cost Breakdown

### جانب الشاشة

- Pricing Simulator
- Discount Safety
- AI Recommendations

### أسفل الشاشة

- Cost Change Alerts
- Version History
- Data Quality

---

## 26. بيانات تجريبية للشاشة

## Restaurant

```text
برجر هاوس
```

## Summary

```text
منتجات بوصفة مكتملة: 61
منتجات بدون وصفة: 23
متوسط تكلفة المنتج: 24.6 ريال
متوسط هامش الربح: 43٪
منتجات هامش منخفض: 14
تكلفة ارتفعت: 9 منتجات
منتجات لا تصلح للخصم: 18
فرص رفع سعر: 7
```

## Main Product

```text
برجر اللحم المدخن
السعر: 59 ريال
تكلفة الوصفة: 22 ريال
التغليف: 3 ريال
إجمالي التكلفة: 25 ريال
الهامش: 57.6٪
أقصى خصم آمن: 10 ريال
السعر المقترح: 62 ريال
```

---

## 27. Flow من هذه الشاشة إلى شاشات أخرى

### Flow 1: من ارتفاع تكلفة إلى تعديل سعر

1. تكلفة اللحم ترتفع.
2. النظام يكتشف المنتجات المتأثرة.
3. يقترح رفع سعر.
4. المستخدم يحاكي السعر.
5. يعتمد التغيير أو يرسله للمراجعة.

### Flow 2: من حملة إلى فحص أمان الخصم

1. المستخدم يريد حملة على منتج.
2. AI Campaign Studio يطلب Safety Check.
3. Recipe & Cost Control يحسب أقصى خصم آمن.
4. يرسل النتيجة للحملة.

### Flow 3: من منتج بدون وصفة إلى دقة ربح

1. المنتج يظهر بدون وصفة.
2. المستخدم يضيف المكونات.
3. النظام يحسب التكلفة.
4. Sales & Profit تصبح أدق.

### Flow 4: من مورد إلى هامش

1. مورد الجبنة يرفع السعر.
2. Inventory يحدث تكلفة المادة.
3. Recipe يحسب أثرها على المنتجات.
4. Products Intelligence يعرض التنبيه.

---

## 28. Backend Logic المطلوب

## Recipe Cost

```text
Recipe Cost =
Sum(Ingredient Quantity Used × Ingredient Unit Cost)
```

## Total Product Cost

```text
Total Product Cost =
Recipe Cost
+ Packaging Cost
+ Estimated Waste Cost
+ Preparation Cost
```

## Product Margin

```text
Product Margin =
(Selling Price - Total Product Cost) / Selling Price
```

## Channel Adjusted Margin

```text
Channel Adjusted Margin =
(Selling Price - Total Product Cost - Channel Commission - Delivery Cost - Discount) / Selling Price
```

## Max Safe Discount

```text
Max Safe Discount =
Selling Price - Total Product Cost - Minimum Required Profit
```

## Cost Change Impact

```text
Cost Change Impact =
New Ingredient Cost Impact - Previous Ingredient Cost Impact
```

## Pricing Recommendation

```text
Pricing Recommendation =
Cost Increase
+ Demand Strength
+ Product Rating
+ Competitor Range
+ Minimum Margin Target
```

---

## 29. Components Needed

## UI Components

- RecipeSummaryCard
- ProductCostTable
- RecipeBuilder
- IngredientRow
- IngredientCostBreakdown
- MarginSimulator
- CostChangeAlert
- DiscountSafetyTable
- RecipeVersionHistory
- AICostRecommendationCard
- DataQualityCard
- ImportRecipeModal
- ProductCostDrawer
- SafeDiscountBadge

---

## 30. Permissions

### Owner

يرى كل شيء ويعتمد تغييرات الأسعار.

### Accountant

يمكنه:

- تعديل تكلفة المواد
- مراجعة تكلفة المنتجات
- تصدير تقارير
- اعتماد تكلفة الوصفات

### Operations Manager

يمكنه:

- تعديل الوصفات
- تحديث المكونات
- مراجعة الهالك
- إرسال تغييرات للموافقة

### Marketing Manager

يرى:

- أمان الخصم
- المنتجات المناسبة للحملات
- أقصى خصم آمن

ولا يعدل تكلفة الوصفة.

### Branch Manager

يرى منتجات وتكاليف فرعه حسب الصلاحية.

---

## 31. Investor Demo Notes

هذه الشاشة قوية جدًا للمستثمر لأنها تثبت أن المنصة عميقة وليست مجرد CRM أو Dashboard.

## لحظة الإبهار

اعرض:

```text
تكلفة اللحم ارتفعت 8٪
→ النظام عرف المنتجات المتأثرة
→ حسب انخفاض الهامش
→ اقترح رفع السعر 3 ريال
→ منع خصم غير آمن
→ اقترح Combo بدل الخصم
```

ثم قل:

> هنا المنتج يحمي الربح قبل أن تتحول المبيعات إلى خسائر مخفية.

---

## 32. Prompt جاهز لتصميم الشاشة في Claude / UI Tool

```text
You are a world-class SaaS product designer and UI/UX expert designing an Arabic RTL AI-powered restaurant operating system for the Saudi/GCC market.

Design the "Recipe & Cost Control" screen for a premium restaurant SaaS platform.

The purpose of this screen:
Help restaurants calculate real product costs by linking menu products to raw ingredients, packaging, waste, and preparation costs. The screen should show product margins, safe discount limits, pricing recommendations, cost change alerts, and AI recommendations.

Product context:
The SaaS connects products, inventory, orders, campaigns, profit, and pricing decisions. It helps restaurants protect profit by knowing exact product cost before launching offers or campaigns.

Screen sections:
1. Top header and filters:
- Title: Recipe & Cost Control / التحكم في الوصفات وتكلفة المنتجات
- Branch filter
- Category filter
- Cost status filter
- Margin filter
- Channel filter
- Buttons: Create Recipe, Link Product to Recipe, Import Recipes, Update Ingredient Costs, Pricing Simulator, Generate Cost Report, Ask AI, Export
- Data status

2. Recipe Cost Summary Cards:
- Complete recipes: 61
- Products without recipe: 23
- Average product cost: 24.6 SAR
- Average margin: 43%
- Low-margin products: 14
- Cost increased: 9 products
- Unsafe for discount: 18
- Price increase opportunities: 7

3. Products Cost Table:
Columns:
Product, category, price, recipe cost, packaging, total cost, margin, delivery app adjusted margin, status, action.
Rows:
Smoked beef burger, spicy chicken burger, family pizza, crispy fries, vanilla milkshake, kids meal.

4. Recipe Builder:
For smoked beef burger:
Show product details, ingredients table, quantity, unit, unit cost, cost inside product, source.
Include additional costs: packaging, waste, preparation.
Show total cost and margin summary.

5. Ingredient Cost Breakdown:
Show largest cost contributors and AI insight.

6. Margin & Pricing Simulator:
Allow changing price, discount, channel commission, delivery cost, and expected quantity.
Show current margin, margin after discount, app channel margin, safety score, suggested price.

7. Cost Change Alerts:
Show alerts for beef cost increase, packaging decrease, products without recipes, outdated recipe.

8. Discount & Campaign Safety:
Show safe discount table:
Safe, combo only, unsafe for discount.
Include max safe discount and recommendations.

9. Recipe Version History:
Show recipe versions, cost changes, responsible user, compare/restore actions.

10. AI Cost Recommendations:
Cards:
Raise price, stop discount, create combo, update recipe, find alternative supplier.

11. Data Quality:
Products without recipe, materials without unit cost, old recipes, products without packaging cost.

UI requirements:
- Arabic RTL
- Premium SaaS dashboard
- Make it feel like a profit and cost laboratory
- Clean but detailed
- Use tables, builder, simulator, alerts, badges, and AI recommendations
- Every cost insight should lead to a pricing, campaign, or recipe action
```

---

## 33. Prompt جاهز للبرمجة في Cursor / Claude Code

```text
Build a production-ready Arabic RTL "Recipe & Cost Control" page for an AI-powered restaurant SaaS platform called RestoMind AI.

Tech assumptions:
- React / Next.js
- Tailwind CSS
- Component-based architecture
- Mock data only for now
- No backend integration yet
- RTL Arabic layout
- Responsive desktop-first SaaS dashboard

Page goal:
The page helps restaurant teams calculate product recipe cost, total product cost, margin, safe discount level, and pricing recommendations.

Required sections:

1. Sidebar navigation:
Dashboard, Sales & Profit, Orders, Products, Customers, WhatsApp Hub, AI Campaign Studio, Ads & Social, Inventory, Delivery, Employees, Reports, Integrations, Settings.

2. Top Header:
- Title: التحكم في الوصفات وتكلفة المنتجات
- Subtitle: اعرف تكلفة كل منتج قبل أن تخسر من مبيعاته
- Filters: الفرع، التصنيف، حالة التكلفة، الهامش، القناة
- Buttons: إنشاء وصفة، ربط منتج بوصفة، استيراد وصفات، تحديث تكاليف المواد، محاكاة التسعير، توليد تقرير التكلفة، اسأل AI، تصدير

3. Recipe Summary Cards:
- وصفات مكتملة: 61
- بدون وصفة: 23
- متوسط تكلفة المنتج: 24.6 ريال
- متوسط هامش الربح: 43%
- هامش منخفض: 14
- تكلفة ارتفعت: 9
- لا تصلح للخصم: 18
- فرص رفع سعر: 7

4. Products Cost Table:
Rows:
- برجر اللحم المدخن
- برجر الدجاج الحار
- بيتزا عائلية
- بطاطس كرسبي
- ميلك شيك فانيلا
- وجبة أطفال
Columns:
المنتج، التصنيف، السعر، تكلفة الوصفة، التغليف، تكلفة إجمالية، الهامش، هامش بعد تطبيقات التوصيل، الحالة، الإجراء.

5. Recipe Builder:
For برجر اللحم المدخن:
Show product info and ingredient table:
لحم بقري, خبز برجر, جبنة شيدر, خس, طماطم, صوص خاص, توابل.
Columns:
المكون، الكمية، الوحدة، تكلفة الوحدة، التكلفة في المنتج، المصدر.
Additional costs:
تغليف، هالك تقديري، تكلفة تحضير.
Summary:
ingredient cost, packaging, waste, prep cost, total cost, current price, margin.

6. Ingredient Cost Breakdown:
Show biggest contributors:
لحم بقري, تغليف, تكلفة تحضير, خبز, جبنة.
Include AI insight.

7. Margin & Pricing Simulator:
Show current price 59 SAR, total cost 25 SAR, current margin 57.6%, discount scenario 10 SAR, app commission 28%, suggested price 62 SAR.
Buttons:
اعتماد السعر الجديد، إرسال للمراجعة، إنشاء Combo بدل الخصم.

8. Cost Change Alerts:
Cards:
تكلفة اللحم ارتفعت 8%
تكلفة التغليف انخفضت 6%
23 منتجًا بدون وصفة
وصفة بيتزا عائلية لم تحدث منذ 90 يومًا

9. Discount & Campaign Safety:
Table:
برجر اللحم المدخن, بيتزا عائلية, بطاطس كرسبي, ميلك شيك.
Columns:
السعر، التكلفة، الهامش، أقصى خصم آمن، حالة الخصم، التوصية.

10. Recipe Version History:
Table with versions v1.4, v1.3, v1.2, v1.1.

11. AI Cost Recommendations:
Cards:
رفع سعر برجر اللحم المدخن
إيقاف خصم البيتزا العائلية
إنشاء Combo مع بطاطس وميلك شيك
تحديث وصفة وجبة الأطفال
مورد بديل للجبنة

12. Data Quality:
Cards:
23 products without recipe, 15 materials without unit cost, 12 old recipes, 19 products without packaging cost.

Design requirements:
- Premium Arabic RTL SaaS dashboard
- Detailed but clean
- Strong visual hierarchy
- Use badges for margin status and discount safety
- Recipe builder should be practical and easy to understand
- Simulator should be prominent
- Reusable components:
RecipeSummaryCard, ProductCostTable, RecipeBuilder, IngredientRow, IngredientCostBreakdown, MarginSimulator, CostChangeAlert, DiscountSafetyTable, RecipeVersionHistory, AICostRecommendationCard, DataQualityCard.
```

---

## 34. ملخص الشاشة في سطر واحد

**Recipe & Cost Control هي الشاشة التي تربط المنتجات بالمواد الخام والتغليف والهالك، وتحسب تكلفة المنتج وهامشه وأقصى خصم آمن، حتى تحمي المطعم من مبيعات تبدو قوية لكنها تخفي ربحًا ضعيفًا أو خسارة.**
