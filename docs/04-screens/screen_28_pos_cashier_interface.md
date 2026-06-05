# Screen 28 — POS / Cashier Interface  
## واجهة الكاشير ونقطة البيع

---

## 1. الهدف من الشاشة

هذه الشاشة هي واجهة الكاشير داخل الفرع.

هدفها أن يستطيع الكاشير:

> إنشاء طلب جديد بسرعة  
> اختيار نوع الطلب: صالة / استلام / توصيل  
> إضافة منتجات من المنيو  
> تعديل الكميات والإضافات  
> تطبيق الخصومات والكوبونات  
> اختيار طريقة الدفع  
> طباعة الفاتورة  
> إرسال الطلب للمطبخ  
> إدارة الطلبات المفتوحة  
> إغلاق الشفت وتسوية الكاش  

هذه الشاشة ليست مجرد صفحة بيع، بل هي:

# **Restaurant POS & Cashier Operating Interface**

أي واجهة تشغيل البيع والكاشير داخل المطعم.

---

## 2. لماذا هذه الشاشة مهمة؟

المطعم لا يبيع فقط من الموقع أو واتساب.

هناك طلبات كثيرة تأتي من:

- العميل داخل الفرع.
- اتصال مباشر.
- واتساب تم تحويله لطلب يدوي.
- طلب استلام.
- طلب صالة.
- طلب توصيل داخلي.
- طلب خاص من موظف.

لو النظام لا يحتوي POS، سيضطر المطعم لاستخدام نظام آخر، وبالتالي ستتشتت البيانات.

وجود POS داخل الساس يعني:

```text
كل طلب يدخل نفس الدورة:
POS / Website / WhatsApp / Delivery Apps
→ Orders
→ Kitchen
→ Payment
→ Reports
→ Customers CRM
```

---

## 3. المستخدمون المستهدفون

### 1. الكاشير

ينشئ الطلبات ويستقبل الدفع.

### 2. موظف الطلبات

يحوّل المكالمات أو واتساب إلى طلبات.

### 3. مدير الفرع

يراقب الطلبات، الشفت، الخصومات، والكاش.

### 4. المحاسب

يراجع المدفوعات، الفروقات، والتقارير.

### 5. المطبخ

يستقبل الطلب بعد إرساله من POS.

### 6. صاحب المطعم

يرى مبيعات الفرع بشكل مباشر.

---

## 4. الفكرة النفسية للشاشة

الكاشير يريد السرعة.

لا يريد واجهة جميلة فقط، بل يريد:

- منتج يظهر بسرعة.
- بحث سريع.
- أزرار كبيرة.
- تعديل كميات بسهولة.
- إرسال للمطبخ بضغطة.
- الدفع واضح.
- أقل عدد خطوات.
- خطأ أقل في الطلب.

لذلك الشاشة يجب أن تكون:

# **سريعة، عملية، قليلة الاحتكاك، ومناسبة للضغط العالي**

---

## 5. الوعد داخل الشاشة

### الجملة الأساسية

**أنشئ الطلب، استقبل الدفع، وأرسله للمطبخ بسرعة.**

### جملة داعمة

**واجهة POS مرنة تربط البيع داخل الفرع بالطلبات، المطبخ، العملاء، المدفوعات، والتقارير في نفس النظام.**

---

## 6. Layout العام للشاشة

تقسم الشاشة إلى 12 منطقة رئيسية:

1. **POS Header**
2. **Order Type Selector**
3. **Menu Categories**
4. **Product Grid**
5. **Search & Quick Add**
6. **Current Cart / Order Panel**
7. **Modifiers & Extras**
8. **Discounts & Coupons**
9. **Customer Selection**
10. **Payment Panel**
11. **Receipt & Kitchen Send**
12. **Shift / Cash Drawer Summary**

---

## 7. POS Header

### الهدف

إظهار حالة الكاشير والفرع والشفت.

## العناصر

```text
اسم الفرع
اسم الكاشير
رقم الشفت
حالة الشفت
الوقت
الطلبات المفتوحة
زر البحث
زر الإعدادات
```

## مثال

```text
فرع الرياض — النرجس
الكاشير: سارة
الشفت: #SHIFT-204
الحالة: نشط
طلبات مفتوحة: 12
```

## Actions

- فتح الشفت.
- إغلاق الشفت.
- عرض الطلبات المفتوحة.
- البحث عن طلب.
- طباعة آخر فاتورة.
- فتح درج الكاش.
- وضع Offline Mode.

---

## 8. Order Type Selector

### الهدف

تحديد نوع الطلب قبل أو أثناء إضافة المنتجات.

## أنواع الطلبات

```text
صالة
استلام
توصيل
واتساب
اتصال
طلب موظف
طلب ضيافة
```

## UI

أزرار كبيرة أعلى أو بجانب السلة:

```text
[صالة] [استلام] [توصيل] [واتساب]
```

## Fields حسب النوع

### صالة

- رقم الطاولة.
- عدد الأشخاص.
- اسم النادل.
- ملاحظات.

### استلام

- اسم العميل.
- رقم الجوال.
- وقت الاستلام.
- ملاحظات.

### توصيل

- اسم العميل.
- رقم الجوال.
- العنوان.
- المنطقة.
- رسوم التوصيل.
- مندوب.

### واتساب / اتصال

- رقم العميل.
- مصدر الطلب.
- الموظف المسؤول.

---

## 9. Menu Categories

### الهدف

تسهيل الوصول للمنتجات.

## التصنيفات

- الأكثر مبيعًا.
- عروض اليوم.
- كومبو.
- برجر.
- دجاج.
- بطاطس.
- مشروبات.
- إضافات.
- حلويات.
- منتجات موسمية.
- غير متوفر.

## Category UI

- Tabs أفقية.
- Icons بسيطة.
- لون واضح للتصنيف المحدد.
- عداد عدد المنتجات داخل التصنيف.

## Important UX

أول تصنيفين يجب أن يكونا:

```text
الأكثر مبيعًا
العروض
```

لأن الكاشير غالبًا يبيع نفس المنتجات كثيرًا.

---

## 10. Product Grid

### الهدف

إضافة المنتجات بسرعة.

## Product Card

```text
Smoke Combo
59 ريال
الأكثر طلبًا
[+]
```

## Product Card Elements

- صورة صغيرة اختيارية.
- اسم المنتج.
- السعر.
- حالة التوفر.
- Badge:
  - الأكثر مبيعًا.
  - عرض.
  - جديد.
  - غير متوفر.
  - يحتاج اختيار إضافات.
- زر إضافة.

## Product States

- متوفر.
- غير متوفر.
- متوفر في فرع آخر.
- ينقصه مكون.
- يحتاج موافقة مدير للبيع.
- سعر خاص.

## Actions

- إضافة للسلة.
- عرض التفاصيل.
- اختيار إضافات.
- إضافة سريع.
- تكرار آخر منتج.
- فتح المنتج البديل.

---

## 11. Search & Quick Add

### الهدف

إضافة المنتجات أو الطلبات بسرعة أثناء الضغط.

## Search Placeholder

```text
ابحث عن منتج، رقم طلب، عميل، أو كود كوبون...
```

## Search Results

- منتجات.
- طلبات.
- عملاء.
- كوبونات.
- فواتير.
- أصناف سريعة.

## Quick Add

```text
+ Smoke Combo
+ بطاطس
+ كولا
+ صوص
```

## Barcode / SKU Support

- قراءة باركود لاحقًا.
- SKU للمنتجات.
- اختصارات لوحة مفاتيح.

## Keyboard Shortcuts

```text
F1 — منتج سريع
F2 — خصم
F3 — دفع
F4 — طباعة
F5 — إرسال للمطبخ
```

---

## 12. Current Cart / Order Panel

### الهدف

عرض الطلب الحالي بوضوح.

## Cart Example

```text
طلب جديد — استلام

1× Smoke Combo
- بدون بصل
- صوص إضافي
59 ريال

2× بطاطس كرسبي
24 ريال

1× ميلك شيك فانيلا
17 ريال

Subtotal: 100 ريال
ضريبة: 15 ريال
خصم: 0
الإجمالي: 115 ريال
```

## Cart Actions

- تعديل كمية.
- حذف منتج.
- إضافة ملاحظة.
- تطبيق خصم.
- تعليق الطلب.
- إرسال للمطبخ.
- الدفع.
- إلغاء الطلب.

## Cart States

- مسودة.
- أُرسل للمطبخ.
- بانتظار الدفع.
- مدفوع.
- ملغي.
- مسترد.
- جزئي الدفع.

---

## 13. Modifiers & Extras

### الهدف

إضافة التعديلات بدقة.

## Modifier Modal

```text
Smoke Combo

اختيار اللحم:
- عادي
- دبل +8 ريال

إضافات:
- جبنة +3 ريال
- صوص إضافي +2 ريال
- بطاطس أكبر +5 ريال

إزالة:
- بدون بصل
- بدون مخلل
- بدون صوص
```

## Modifier Types

- Required.
- Optional.
- Multi-select.
- Single-select.
- Paid extra.
- Free remove.
- Kitchen note.
- Allergy note.

## UX Rule

إذا المنتج يحتاج اختيارًا إلزاميًا، لا يسمح بإضافته للسلة بدون الاختيار.

## Example

```text
يرجى اختيار نوع المشروب قبل إضافة الكومبو.
```

---

## 14. Discounts & Coupons

### الهدف

تطبيق الخصومات بشكل مضبوط.

## Discount Types

- نسبة.
- مبلغ ثابت.
- كوبون.
- خصم موظف.
- خصم مدير.
- تعويض عميل.
- عرض Combo.
- Happy Hour.
- Loyalty Points.

## Discount Permission

| نوع الخصم | يحتاج موافقة؟ |
|---|---|
| كوبون صالح | لا |
| خصم حتى 10٪ | لا حسب الصلاحية |
| خصم أكثر من 10٪ | نعم |
| تعويض عميل | نعم |
| خصم موظف | حسب السياسة |

## Coupon Example

```text
SMOKE10
خصم 10٪
صالح على Smoke Combo
```

## Discount Warning

```text
هذا الخصم سيخفض هامش الربح على الطلب إلى أقل من الحد الآمن.
```

## Actions

- تطبيق كوبون.
- طلب موافقة مدير.
- إزالة الخصم.
- استخدام نقاط العميل.
- عرض شروط الكوبون.

---

## 15. Customer Selection

### الهدف

ربط الطلب بالعميل وCRM.

## Customer Fields

```text
رقم الجوال
اسم العميل
العنوان
آخر طلب
نقاط الولاء
تقييم العميل
```

## Customer Search

```text
ابحث برقم الجوال أو الاسم...
```

## Customer Card

```text
أحمد محمد
+9665xxxxxxx
آخر طلب: منذ 12 يوم
نقاط الولاء: 340
الطلبات السابقة: 8
```

## Actions

- ربط العميل بالطلب.
- إنشاء عميل جديد.
- تحديث العنوان.
- عرض الطلبات السابقة.
- إعادة آخر طلب.
- استخدام نقاط.
- إضافة ملاحظة.

## Important UX

في طلبات الصالة السريعة، يمكن تخطي العميل.  
في التوصيل والاستلام، يفضل إدخال رقم العميل.

---

## 16. Payment Panel

### الهدف

إتمام الدفع بسرعة ووضوح.

## Payment Methods

- كاش.
- مدى.
- بطاقة.
- Apple Pay.
- STC Pay.
- تحويل بنكي.
- رابط دفع.
- دفع لاحق.
- مدفوع مسبقًا.
- Split Payment.

## Payment Summary

```text
الإجمالي:
115 ريال

طريقة الدفع:
كاش

المبلغ المستلم:
120 ريال

الباقي:
5 ريال
```

## Actions

- دفع كامل.
- دفع جزئي.
- تقسيم الدفع.
- إرسال رابط دفع.
- تأكيد تحويل.
- حفظ كغير مدفوع.
- استرداد.
- طباعة.

## Payment States

- غير مدفوع.
- مدفوع.
- جزئي.
- فشل الدفع.
- بانتظار تحويل.
- مسترد.
- تم الإلغاء.

## Cash Input Buttons

```text
115
120
150
200
مبلغ مخصص
```

---

## 17. Receipt & Kitchen Send

### الهدف

إرسال الطلب للمطبخ وطباعة الفاتورة.

## Actions

```text
إرسال للمطبخ
طباعة فاتورة
طباعة ملصق
إرسال واتساب للعميل
حفظ الطلب
دفع وطباعة
دفع وإرسال للمطبخ
```

## Kitchen Send Logic

### صالة

يرسل للمطبخ فورًا غالبًا.

### استلام

يرسل للمطبخ مع وقت الاستلام.

### توصيل

يرسل للمطبخ ويرتبط بالتوصيل.

### واتساب

يرسل بعد تأكيد العميل أو الدفع حسب الإعداد.

## Receipt Options

- فاتورة عميل.
- تذكرة مطبخ.
- ملصق كيس.
- QR للفاتورة.
- نسخة واتساب.
- نسخة ضريبية.

## Success State

```text
تم إنشاء الطلب بنجاح
Order #10512
تم إرساله للمطبخ
```

---

## 18. Open Orders / Held Orders

### الهدف

إدارة الطلبات المفتوحة أو المعلقة.

## Held Order Example

```text
طلب معلق
Table 4
الإجمالي: 180 ريال
آخر تعديل: منذ 6 دقائق
```

## Open Orders Types

- طلبات صالة مفتوحة.
- طلبات لم تدفع.
- طلبات معلقة.
- طلبات قيد التحضير.
- طلبات جاهزة.
- طلبات تحتاج تعديل.
- طلبات تم إلغاؤها.

## Actions

- فتح الطلب.
- تعديل.
- دفع.
- إرسال للمطبخ.
- دمج طلبات.
- تقسيم فاتورة.
- إلغاء.
- طباعة.

---

## 19. Table Management for Dine-in

### الهدف

إدارة طاولات الصالة.

## Table View

| الطاولة | الحالة | الطلب | الإجمالي | الوقت |
|---|---|---|---:|---|
| Table 1 | مشغولة | #10501 | 120 | 24 د |
| Table 2 | متاحة | — | — | — |
| Table 3 | تنتظر دفع | #10504 | 210 | 52 د |
| Table 4 | قيد الطلب | #10505 | 80 | 12 د |

## Table States

- متاحة.
- مشغولة.
- قيد الطلب.
- تنتظر الدفع.
- تحتاج تنظيف.
- محجوزة.

## Actions

- فتح طاولة.
- نقل طاولة.
- دمج طاولات.
- تقسيم فاتورة.
- إغلاق الطاولة.
- طباعة فاتورة.

---

## 20. Returns, Refunds & Voids

### الهدف

إدارة الإلغاء والاسترداد.

## Void

إلغاء منتج قبل الدفع أو قبل الإرسال للمطبخ.

## Refund

استرداد بعد الدفع.

## Return

مرتجع أو تعويض.

## Required Fields

```text
سبب الإلغاء / الاسترداد
المبلغ
المنتج
الموافقة
ملاحظة
```

## Reasons

- خطأ كاشير.
- طلب العميل.
- منتج غير متوفر.
- تأخير.
- مشكلة جودة.
- دفع خاطئ.
- طلب مكرر.

## Permission Rule

أي Refund بعد الدفع يحتاج صلاحية مدير.

---

## 21. Shift / Cash Drawer Summary

### الهدف

إدارة شفت الكاشير.

## Shift Summary

```text
الشفت: #SHIFT-204
الكاشير: سارة
بدأ: 3:00 م
مدة الشفت: 5 ساعات

إجمالي المبيعات:
8,420 ريال

كاش:
2,140 ريال

بطاقات:
5,860 ريال

تحويل:
420 ريال

فروقات:
0 ريال
```

## Cash Drawer

- بداية الكاش.
- الكاش المحصل.
- المصروفات.
- السحب.
- الإيداع.
- الكاش المتوقع.
- الكاش الفعلي.
- الفرق.

## Close Shift Flow

1. إدخال الكاش الفعلي.
2. مقارنة المتوقع بالفعلي.
3. تسجيل الفرق إن وجد.
4. طباعة تقرير الشفت.
5. إرسال للمحاسب.
6. إغلاق الشفت.

---

## 22. POS Offline Mode

### الهدف

استمرار البيع عند ضعف الإنترنت.

## Offline Capabilities

- إنشاء طلبات محلية.
- طباعة إيصالات.
- حفظ المدفوعات النقدية.
- حفظ طلبات للمزامنة.
- عرض منتجات محفوظة مسبقًا.

## Offline Restrictions

- لا يمكن تأكيد دفع إلكتروني.
- لا يمكن استخدام كوبونات تحتاج تحقق.
- لا يمكن تحديث مخزون فوري.
- لا يمكن إرسال واتساب.
- لا يمكن مزامنة KDS إلا عند عودة الاتصال أو شبكة محلية.

## Warning

```text
الاتصال ضعيف.
سيتم حفظ الطلبات محليًا ومزامنتها عند عودة الاتصال.
```

---

## 23. POS Alerts

### أنواع التنبيهات

- منتج غير متوفر.
- خصم يحتاج موافقة.
- طلب لم يرسل للمطبخ.
- دفع فشل.
- شفت مفتوح طويلًا.
- فرق كاش.
- طابعة غير متصلة.
- KDS غير متصل.
- مخزون منخفض لمنتج شائع.

## Example

```text
تنبيه: طابعة الفواتير غير متصلة.
يمكنك حفظ الطلب وإعادة الطباعة لاحقًا.
```

---

## 24. Empty States

### لا توجد منتجات

```text
لا توجد منتجات في هذا التصنيف.
```

### لا توجد طلبات مفتوحة

```text
لا توجد طلبات مفتوحة حاليًا.
```

### لا يوجد شفت

```text
ابدأ الشفت حتى تتمكن من إنشاء الطلبات.
```

---

## 25. Loading States

```text
نحمّل المنيو...
ننشئ الطلب...
نرسل للمطبخ...
نعالج الدفع...
نطبع الفاتورة...
نغلق الشفت...
```

---

## 26. Error States

### فشل الدفع

```text
تعذر إتمام الدفع.
يرجى المحاولة مرة أخرى أو اختيار طريقة دفع أخرى.
```

### فشل الإرسال للمطبخ

```text
تم حفظ الطلب، لكن تعذر إرساله للمطبخ الآن.
سيتم إعادة المحاولة تلقائيًا.
```

### فشل الطباعة

```text
تعذر الطباعة.
تحقق من اتصال الطابعة أو أعد المحاولة.
```

### منتج غير متوفر

```text
هذا المنتج غير متوفر حاليًا ولا يمكن إضافته للطلب.
```

---

## 27. Microcopy مهم

### بجانب إرسال للمطبخ

```text
بعد إرسال الطلب للمطبخ قد تحتاج صلاحية لتعديله.
```

### بجانب الخصم

```text
بعض الخصومات تحتاج موافقة مدير حسب سياسة الفرع.
```

### بجانب الشفت

```text
كل المبيعات والمدفوعات سيتم ربطها بهذا الشفت.
```

### بجانب الدفع الجزئي

```text
سيظل الطلب ظاهرًا كجزئي الدفع حتى يتم تحصيل المبلغ المتبقي.
```

### بجانب Offline

```text
راجع الطلبات غير المتزامنة بعد عودة الاتصال.
```

---

## 28. UX Rules لشاشة POS

### Rule 1: السرعة أهم من كثرة الخيارات

لا تخفي المنتجات الأكثر استخدامًا.

### Rule 2: السلة يجب أن تكون واضحة دائمًا

الكاشير يحتاج يرى الطلب والإجمالي باستمرار.

### Rule 3: الدفع لا يجب أن يكون معقدًا

أزرار دفع سريعة ومبلغ مستلم وباقي واضح.

### Rule 4: الأخطاء الخطيرة تحتاج موافقة

خصم كبير، استرداد، إلغاء بعد المطبخ.

### Rule 5: POS يجب أن يعمل في الضغط

أزرار كبيرة، اختصارات، بحث سريع، Offline Mode.

---

## 29. UI/Visual Direction

الإحساس المطلوب:

```text
واجهة كاشير سريعة وعملية مصممة للضغط داخل الفرع
```

وليس:

```text
داشبورد إداري بطيء ومعقد
```

الأسلوب:

- Split layout.
- Product grid.
- Cart panel ثابت.
- Payment drawer.
- Big buttons.
- Touch-friendly.
- Keyboard shortcuts.
- Clear totals.
- Fast category tabs.
- RTL polished POS.

---

## 30. بيانات تجريبية للشاشة

```text
Branch: فرع الرياض — النرجس
Cashier: سارة
Shift: #SHIFT-204
Open Orders: 12
```

## Products

```text
Smoke Combo — 59 ريال
Chicken Burger — 32 ريال
Crispy Fries — 12 ريال
Vanilla Milkshake — 17 ريال
Cola — 8 ريال
Special Sauce — 2 ريال
```

## Current Cart

```text
1× Smoke Combo — 59
2× Crispy Fries — 24
1× Vanilla Milkshake — 17
Subtotal: 100
VAT: 15
Total: 115 ريال
```

---

## 31. Flow من هذه الشاشة إلى شاشات أخرى

### Flow 1: POS إلى Kitchen

1. الكاشير ينشئ الطلب.
2. يضيف المنتجات.
3. يضغط إرسال للمطبخ.
4. الطلب يظهر في KDS.

### Flow 2: POS إلى Payment

1. الكاشير يضغط دفع.
2. يختار طريقة الدفع.
3. يتم تأكيد الدفع.
4. يتم طباعة الفاتورة.

### Flow 3: POS إلى CRM

1. الكاشير يربط رقم العميل.
2. الطلب يضاف لسجل العميل.
3. نقاط الولاء تتحدث.
4. العميل يمكن استهدافه لاحقًا.

### Flow 4: POS إلى Reports

1. كل عملية بيع تسجل.
2. التقرير يعرض مبيعات الفرع.
3. المحاسب يرى تفاصيل الشفت.
4. صاحب المطعم يرى الأداء.

---

## 32. Backend Logic المطلوب

## POS Order

```text
POS Order =
Branch
+ Cashier
+ Shift
+ Order Type
+ Items
+ Modifiers
+ Customer
+ Payment
+ Kitchen Status
```

## Payment Validation

```text
Payment Valid =
Total Amount
= Paid Amount + Remaining Amount
```

## Discount Validation

```text
Discount Valid =
Coupon Rules
+ User Permission
+ Product Eligibility
+ Profit Safety
```

## Shift Cash

```text
Expected Cash =
Opening Cash
+ Cash Sales
- Cash Refunds
- Cash Withdrawals
```

## Kitchen Send

```text
Kitchen Ticket =
Order Items
+ Modifiers
+ Kitchen Notes
+ Station Mapping
```

---

## 33. Components Needed

- POSHeader
- OrderTypeSelector
- MenuCategoryTabs
- ProductGrid
- ProductCard
- POSSearchBar
- CurrentCartPanel
- CartItemRow
- ModifierModal
- DiscountCouponPanel
- CustomerSelectionPanel
- PaymentPanel
- ReceiptActions
- OpenOrdersDrawer
- TableManagementView
- RefundVoidModal
- ShiftSummaryPanel
- CashDrawerPanel
- OfflineModeBanner
- POSAlertBanner

---

## 34. Permissions

### Cashier

- إنشاء طلب.
- تعديل قبل الإرسال للمطبخ.
- تحصيل دفع.
- طباعة.
- فتح الطلبات الخاصة بالشفت.

### Branch Manager

- إلغاء بعد الإرسال للمطبخ.
- اعتماد خصومات.
- عمل Refund.
- إغلاق شفت.
- مراجعة الفروقات.

### Accountant

- مراجعة الشفت.
- مراجعة المدفوعات.
- مراجعة الفروقات.
- تصدير التقارير.

### Owner

- رؤية كل الفروع والشفتات.
- ضبط صلاحيات الخصم.
- مراجعة المبيعات.

---

## 35. Investor Demo Notes

هذه الشاشة تثبت أن المنتج يمكنه العمل كنظام تشغيل داخل الفرع، وليس فقط SaaS تحليلي.

## لحظة الإبهار

اعرض:

```text
عميل داخل الفرع
→ الكاشير ينشئ الطلب
→ يضيف المنتجات والإضافات
→ يستقبل الدفع
→ يرسل للمطبخ
→ الطلب يظهر في KDS
→ المبيعات تدخل التقارير
→ العميل يدخل CRM
```

ثم قل:

> بهذه الطريقة كل مصادر الطلبات تصبح داخل نفس النظام، مما يجعل التقارير والربحية والـ CRM أكثر دقة.

---

## 36. Prompt جاهز لتصميم الشاشة في Claude / UI Tool

```text
You are a world-class restaurant POS and cashier UX designer designing an Arabic RTL POS interface for an AI-powered restaurant operating system.

Design the "POS / Cashier Interface" screen for RestoMind AI.

The purpose:
Help cashiers create orders, select order type, add products, choose modifiers, apply discounts, select customer, take payment, print receipt, send order to kitchen, manage open orders, tables, refunds, and shift cash drawer.

Required sections:
1. POS Header:
Branch, cashier, shift number, shift status, time, open orders, search, settings.

2. Order Type Selector:
Dine-in, pickup, delivery, WhatsApp, phone, staff meal, hospitality.

3. Menu Categories:
Best sellers, offers, combos, burgers, chicken, fries, drinks, extras, desserts, unavailable.

4. Product Grid:
Product cards with name, price, image, availability, badges, add button.

5. Search & Quick Add:
Search products, orders, customers, coupons.
Quick add shortcuts.

6. Current Cart:
Items, quantities, modifiers, notes, subtotal, VAT, discount, total.
Actions: edit, delete, hold, send to kitchen, pay, cancel.

7. Modifiers & Extras:
Required modifiers, optional extras, removals, allergy notes, kitchen notes.

8. Discounts & Coupons:
Coupon, percentage, fixed amount, manager approval, loyalty points, profit warning.

9. Customer Selection:
Search by phone/name, customer card, previous orders, loyalty points, reorder last order.

10. Payment Panel:
Cash, card, Mada, Apple Pay, STC Pay, bank transfer, payment link, split payment.
Cash received and change.

11. Receipt & Kitchen Send:
Print receipt, kitchen ticket, label, WhatsApp receipt, send to kitchen.

12. Open Orders / Held Orders:
Open dine-in, unpaid, held, preparing, ready orders.

13. Table Management:
Tables, status, merge/split bills, close table.

14. Returns / Refunds / Voids:
Void item, refund payment, reason, manager approval.

15. Shift & Cash Drawer:
Opening cash, cash sales, card sales, expected cash, actual cash, difference, close shift.

16. Offline Mode:
Save orders locally and sync later.

UI requirements:
- Arabic RTL
- Fast cashier workflow
- Touch-friendly
- Product grid + fixed cart panel
- Large buttons
- Clear totals
- Payment drawer
- Works under pressure
- Supports tablet/desktop POS
```

---

## 37. Prompt جاهز للبرمجة في Cursor / Claude Code

```text
Build a production-ready Arabic RTL "POS / Cashier Interface" screen for RestoMind AI, an AI-powered restaurant SaaS platform.

Tech assumptions:
- Next.js / React
- Tailwind CSS
- Tablet/Desktop POS layout
- Mock data only
- Arabic RTL

Page goal:
Cashier can create an order, select order type, add products, apply modifiers/discounts, select customer, take payment, print receipt, send to kitchen, and manage shift.

Required components:

1. POSHeader:
Branch: فرع الرياض — النرجس
Cashier: سارة
Shift: #SHIFT-204
Status: نشط
Open orders: 12
Actions: open orders, last receipt, cash drawer, settings.

2. OrderTypeSelector:
صالة، استلام، توصيل، واتساب، اتصال، طلب موظف.

3. MenuCategoryTabs:
الأكثر مبيعًا، العروض، كومبو، برجر، دجاج، بطاطس، مشروبات، إضافات، حلويات.

4. ProductGrid:
Products:
Smoke Combo 59 SAR
Chicken Burger 32 SAR
Crispy Fries 12 SAR
Vanilla Milkshake 17 SAR
Cola 8 SAR
Special Sauce 2 SAR.
Cards show price, badges, add button.

5. POSSearchBar:
Search placeholder:
ابحث عن منتج، رقم طلب، عميل، أو كود كوبون...

6. CurrentCartPanel:
Cart:
1× Smoke Combo with modifiers
2× Crispy Fries
1× Vanilla Milkshake
Subtotal 100
VAT 15
Total 115 SAR
Actions:
خصم، تعليق، إرسال للمطبخ، دفع، إلغاء.

7. ModifierModal:
For Smoke Combo:
double meat, cheese, extra sauce, no onion, no pickles, drink choice.

8. DiscountCouponPanel:
Coupon SMOKE10, fixed discount, percentage, manager approval, profit warning.

9. CustomerSelectionPanel:
Customer:
أحمد محمد
Phone
Loyalty points 340
Previous orders 8
Actions: select, create, reorder last.

10. PaymentPanel:
Methods:
Cash, Mada, Card, Apple Pay, STC Pay, Bank Transfer, Payment Link, Split.
Cash received quick buttons and change calculation.

11. ReceiptActions:
Print receipt, kitchen ticket, label, WhatsApp receipt, send to kitchen.

12. OpenOrdersDrawer:
Held/open orders, unpaid orders, preparing, ready.

13. TableManagementView:
Tables with status:
available, occupied, waiting payment, cleaning.

14. RefundVoidModal:
Reason, amount, manager approval.

15. ShiftSummaryPanel:
Sales total 8,420 SAR
Cash 2,140
Cards 5,860
Transfers 420
Difference 0
Close shift button.

16. OfflineModeBanner:
Weak connection warning and sync later.

Design requirements:
- Arabic RTL
- Fast POS UI
- Split layout: product grid + cart panel
- Touch-friendly large buttons
- Clear totals and payment actions
- Use reusable components:
POSHeader, OrderTypeSelector, MenuCategoryTabs, ProductGrid, ProductCard, POSSearchBar, CurrentCartPanel, CartItemRow, ModifierModal, DiscountCouponPanel, CustomerSelectionPanel, PaymentPanel, ReceiptActions, OpenOrdersDrawer, TableManagementView, RefundVoidModal, ShiftSummaryPanel, CashDrawerPanel, OfflineModeBanner, POSAlertBanner.
```

---

## 38. ملخص الشاشة في سطر واحد

**POS / Cashier Interface هي شاشة الكاشير التي تسمح بإنشاء الطلبات داخل الفرع، تحصيل الدفع، طباعة الفاتورة، وإرسال الطلب للمطبخ وربطه بالتقارير والـ CRM.**
