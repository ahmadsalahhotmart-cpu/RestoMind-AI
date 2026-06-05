# Screen 33 — Data Import / Migration Center  
## مركز استيراد ونقل بيانات المطعم

---

## 1. الهدف من الشاشة

هذه الشاشة هي مركز استيراد وتجهيز بيانات المطعم داخل الساس.

هدفها أن يستطيع صاحب المطعم أو الأدمن:

> رفع بيانات المنتجات  
> رفع بيانات العملاء  
> رفع الطلبات القديمة  
> استيراد ملفات POS  
> استيراد تقارير تطبيقات التوصيل  
> مطابقة الأعمدة  
> تنظيف البيانات  
> اكتشاف التكرارات  
> مراجعة الأخطاء  
> تنفيذ النقل  
> متابعة حالة الاستيراد  
> استخدام البيانات مباشرة في التقارير والـ AI  

هذه الشاشة ليست مجرد Upload Excel، بل هي:

# **Restaurant Data Migration & Cleaning Center**

أي مركز نقل وتنظيف وتجهيز بيانات المطعم قبل التشغيل.

---

## 2. لماذا هذه الشاشة مهمة؟

أي مطعم سينتقل إلى النظام غالبًا عنده بيانات في أماكن مختلفة:

- Excel.
- POS قديم.
- Google Sheets.
- ملفات CSV.
- تقارير تطبيقات التوصيل.
- قائمة عملاء واتساب.
- قوائم منتجات.
- فواتير ومشتريات.
- طلبات قديمة.
- تقارير محاسب.

لو تم إدخال هذه البيانات بشكل خاطئ، ستتأثر:

- التقارير.
- الربحية.
- AI recommendations.
- CRM.
- الحملات.
- المخزون.
- المنتجات.
- الطلبات.
- ثقة العميل في النظام.

لذلك هذه الشاشة هدفها:

```text
رفع البيانات
→ فهم نوع البيانات
→ مطابقة الحقول
→ تنظيف الأخطاء
→ مراجعة النتيجة
→ تنفيذ الاستيراد
```

---

## 3. المستخدمون المستهدفون

### 1. Owner / صاحب المطعم

يريد نقل بياناته القديمة للنظام.

### 2. Admin

يرفع الملفات ويدير الاستيراد.

### 3. Accountant

يرفع المبيعات، الفواتير، وتقارير التوصيل.

### 4. Operations Manager

يرفع المنتجات، الفروع، والمخزون.

### 5. Marketing Manager

يرفع العملاء وقوائم واتساب.

### 6. Implementation Specialist

ينفذ إعداد العميل الجديد داخل الساس.

---

## 4. الفكرة النفسية للشاشة

استيراد البيانات يخيف المستخدم، لأنه يخاف من:

- فقدان البيانات.
- تكرار العملاء.
- إدخال أسعار خاطئة.
- ربط منتجات بشكل غير صحيح.
- تخريب التقارير.
- صعوبة فهم الأعمدة.
- ملفات غير منظمة.

لذلك الشاشة يجب أن تكون مطمئنة جدًا:

# **لن نستورد أي شيء نهائيًا قبل المراجعة والموافقة.**

---

## 5. الوعد داخل الشاشة

### الجملة الأساسية

**انقل بيانات مطعمك للنظام بأمان ووضوح.**

### جملة داعمة

**ارفع ملفات المنتجات، العملاء، الطلبات، POS، وتطبيقات التوصيل، ثم راجع المطابقة والأخطاء قبل اعتماد الاستيراد النهائي.**

---

## 6. Layout العام للشاشة

تقسم الشاشة إلى 14 منطقة رئيسية:

1. **Migration Header**
2. **Import Type Selector**
3. **Upload Area**
4. **Template Download**
5. **File Preview**
6. **Field Mapping**
7. **Data Validation**
8. **Duplicate Detection**
9. **Data Cleaning Suggestions**
10. **Import Summary**
11. **Migration Progress**
12. **Import History**
13. **Rollback / Undo Import**
14. **AI Data Quality Assistant**

---

## 7. Migration Header

### الهدف

توضيح حالة الاستيراد والوصول السريع.

## Header Example

```text
Data Import / Migration Center
مركز استيراد ونقل البيانات

ارفع بيانات مطعمك القديمة، نظفها، وطابقها مع النظام قبل اعتماد الاستيراد.
```

## Top Actions

```text
استيراد جديد
تحميل قالب Excel
عرض سجل الاستيراد
فحص جودة البيانات
استرجاع آخر استيراد
طلب مساعدة
```

## Status Summary

```text
آخر استيراد:
Products CSV

الحالة:
اكتمل بنجاح

آخر تحديث:
منذ 3 ساعات
```

---

## 8. Import Type Selector

### الهدف

تحديد نوع البيانات قبل الرفع.

## Import Types

### 1. Products

```text
المنتجات والمنيو
```

يشمل:

- اسم المنتج.
- التصنيف.
- السعر.
- التكلفة.
- SKU.
- الحالة.
- الفرع.
- الصور.
- المكونات.
- المحطات.

### 2. Customers

```text
العملاء
```

يشمل:

- الاسم.
- رقم الجوال.
- البريد.
- المدينة.
- العنوان.
- تاريخ آخر طلب.
- عدد الطلبات.
- إجمالي الإنفاق.
- Tags.

### 3. Orders

```text
الطلبات القديمة
```

يشمل:

- رقم الطلب.
- التاريخ.
- العميل.
- المنتجات.
- الإجمالي.
- طريقة الدفع.
- القناة.
- الفرع.
- الحالة.

### 4. POS Data

```text
بيانات POS خارجي
```

يشمل:

- المنتجات.
- الطلبات.
- المدفوعات.
- الشفتات.
- الفروع.

### 5. Delivery App Reports

```text
تقارير تطبيقات التوصيل
```

يشمل:

- المبيعات.
- العمولات.
- الخصومات.
- صافي التحويل.
- المنتجات.
- الفروع.
- التقييمات.

### 6. Inventory

```text
المخزون والمشتريات
```

يشمل:

- المواد الخام.
- الكميات.
- الوحدات.
- الموردين.
- التكلفة.
- الهالك.
- أوامر الشراء.

### 7. Staff

```text
الموظفين
```

يشمل:

- الاسم.
- الدور.
- الفرع.
- رقم الجوال.
- الصلاحيات.
- الشفتات.

---

## 9. Upload Area

### الهدف

رفع الملفات بسهولة.

## Upload Box

```text
اسحب الملف هنا أو اضغط للرفع

الصيغ المدعومة:
CSV, XLSX, XLS, Google Sheets Export
```

## File Rules

- الحد الأقصى: 50MB.
- يدعم Arabic / English headers.
- يدعم UTF-8.
- يمكن رفع أكثر من ملف.
- يجب اختيار نوع الاستيراد قبل الرفع.
- يمكن استخدام قالب جاهز.

## Upload Actions

- رفع ملف.
- ربط Google Sheet.
- لصق بيانات مباشرة.
- استيراد من POS.
- استيراد من تقرير تطبيق توصيل.
- تحميل قالب.

## Upload State Example

```text
تم رفع الملف:
products_may_2026.xlsx

عدد الصفوف:
428

عدد الأعمدة:
12

الحالة:
جاهز للمعاينة
```

---

## 10. Template Download

### الهدف

تقليل أخطاء الملفات عبر قوالب جاهزة.

## Templates

| القالب | الاستخدام |
|---|---|
| Products Template | رفع المنيو |
| Customers Template | رفع العملاء |
| Orders Template | رفع الطلبات القديمة |
| Inventory Template | رفع المخزون |
| Staff Template | رفع الموظفين |
| Delivery Apps Template | توحيد تقارير التطبيقات |
| POS Migration Template | نقل بيانات POS |

## Template CTA

```text
غير متأكد من شكل الملف؟
حمّل القالب المناسب واملأ البيانات.
```

## Template Features

- أسماء أعمدة واضحة.
- أمثلة داخل الصف الأول.
- Required fields.
- Optional fields.
- تعليمات لكل عمود.
- صيغة عربية وإنجليزية.

---

## 11. File Preview

### الهدف

إظهار عينة من الملف قبل الاستيراد.

## Preview Table Example

| product_name | category | price | cost | sku | status |
|---|---|---:|---:|---|---|
| Smoke Combo | Combo | 59 | 28 | SMK-001 | active |
| Chicken Burger | Burgers | 32 | 16 | CHK-002 | active |
| Crispy Fries | Sides | 12 | 4 | FRY-003 | active |

## Preview Actions

- عرض أول 20 صف.
- عرض كل الصفوف.
- فلترة الصفوف الفارغة.
- حذف صفوف.
- تعديل قيمة.
- تخطي أعمدة.
- إعادة رفع الملف.

## Preview Warning Example

```text
تم اكتشاف 18 صفًا بدون SKU.
يمكنك إنشاء SKU تلقائيًا أو تركه فارغًا.
```

---

## 12. Field Mapping

### الهدف

مطابقة أعمدة الملف مع حقول النظام.

## Mapping Example

| عمود الملف | حقل النظام | الحالة |
|---|---|---|
| product_name | Product Name | مطابق |
| category | Category | مطابق |
| price | Selling Price | مطابق |
| cost | Product Cost | مطابق |
| sku | SKU | مطابق |
| branch_name | Branch | يحتاج مراجعة |
| item_status | Availability Status | مطابق |

## Mapping Actions

- Auto Map.
- تعديل المطابقة.
- تجاهل عمود.
- إنشاء حقل مخصص.
- حفظ Mapping كقالب.
- تطبيق Mapping سابق.
- إعادة محاولة AI Mapping.

## AI Mapping Suggestion

```text
AI يقترح ربط عمود "branch_name" بحقل "Branch".
الثقة: 92٪
```

## Required Fields

### Products

- Product Name.
- Category.
- Price.

### Customers

- Phone أو Email.
- Name اختياري لكنه مفضل.

### Orders

- Order ID.
- Date.
- Total.
- Channel.

### Inventory

- Item Name.
- Quantity.
- Unit.

---

## 13. Data Validation

### الهدف

اكتشاف الأخطاء قبل الاستيراد.

## Validation Types

### Required Missing

```text
12 منتج بدون اسم.
```

### Invalid Format

```text
8 أرقام جوال غير صحيحة.
```

### Wrong Data Type

```text
عمود السعر يحتوي على نصوص بدل أرقام في 5 صفوف.
```

### Duplicate Records

```text
تم اكتشاف 34 عميل مكرر بناءً على رقم الجوال.
```

### Invalid Branch

```text
فرع "الخبر" غير موجود في النظام.
```

### Negative Values

```text
3 منتجات تحتوي على تكلفة سالبة.
```

### Suspicious Data

```text
سعر منتج Smoke Combo يبدو أقل من التكلفة.
```

## Validation Summary

```text
إجمالي الصفوف: 428
جاهز للاستيراد: 386
يحتاج مراجعة: 31
أخطاء تمنع الاستيراد: 11
```

---

## 14. Duplicate Detection

### الهدف

منع تكرار العملاء والمنتجات والطلبات.

## Duplicate Logic

### Customers

- رقم الجوال.
- البريد.
- الاسم + المدينة.
- WhatsApp ID.

### Products

- SKU.
- الاسم.
- الاسم + التصنيف.
- باركود.

### Orders

- Order ID.
- القناة + رقم الطلب.
- التاريخ + العميل + الإجمالي.

## Duplicate Example

| السجل الجديد | السجل الموجود | الثقة | الإجراء |
|---|---|---:|---|
| أحمد محمد 050xxx | Ahmed M. 050xxx | 96٪ | دمج |
| Smoke Combo | Smoke Combo | 99٪ | تحديث |
| Order #10492 | Order #10492 | 100٪ | تخطي |

## Actions

- دمج.
- تخطي.
- إنشاء جديد.
- تحديث الموجود.
- مراجعة يدويًا.
- تطبيق على الكل.

---

## 15. Data Cleaning Suggestions

### الهدف

اقتراح إصلاحات ذكية قبل الاستيراد.

## Suggestions

### Phone Normalization

```text
تحويل أرقام الجوال إلى صيغة موحدة:
+9665xxxxxxxx
```

### Category Cleanup

```text
دمج التصنيفات المتشابهة:
Burger / Burgers / برجر
```

### Branch Matching

```text
مطابقة "Riyadh" مع "فرع الرياض — النرجس"
```

### Product Name Cleanup

```text
توحيد أسماء المنتجات المتكررة:
Smoke Combo / سموك كومبو
```

### Price Check

```text
مراجعة المنتجات التي سعرها أقل من التكلفة.
```

### Empty Rows

```text
حذف 9 صفوف فارغة.
```

## Cleaning Actions

- تطبيق الاقتراح.
- تطبيق كل الاقتراحات الآمنة.
- تجاهل.
- تعديل يدوي.
- حفظ قاعدة تنظيف.
- عرض قبل / بعد.

---

## 16. Import Summary

### الهدف

مراجعة نهائية قبل التنفيذ.

## Summary Example

```text
نوع الاستيراد:
Products

الملف:
products_may_2026.xlsx

الصفوف:
428

سيتم إنشاء:
312 منتج جديد

سيتم تحديث:
74 منتج موجود

سيتم تخطي:
31 صف

أخطاء تمنع الاستيراد:
11 صف
```

## Confirmation Checklist

```text
أفهم أن الاستيراد سيعدل بيانات المنتجات.
تمت مراجعة الأخطاء.
تمت مراجعة التكرارات.
أريد حفظ نسخة احتياطية قبل الاستيراد.
```

## CTA

```text
بدء الاستيراد
```

## Safety Note

```text
لن يتم تنفيذ أي تغيير نهائي قبل الضغط على بدء الاستيراد.
يمكنك التراجع عن هذا الاستيراد خلال 24 ساعة.
```

---

## 17. Migration Progress

### الهدف

متابعة تقدم الاستيراد.

## Progress Steps

```text
1. قراءة الملف
2. مطابقة الحقول
3. تنظيف البيانات
4. فحص التكرارات
5. إنشاء السجلات
6. تحديث السجلات الموجودة
7. فهرسة البيانات للبحث
8. تحديث AI context
9. إنهاء الاستيراد
```

## Progress Example

```text
جاري استيراد المنتجات...
68٪

تم إنشاء:
212 / 312

تم تحديث:
48 / 74

الأخطاء:
3
```

## Actions أثناء الاستيراد

- إيقاف مؤقت.
- إلغاء.
- عرض التفاصيل.
- تحميل سجل الأخطاء.
- تشغيل في الخلفية.
- إرسال إشعار عند الانتهاء.

---

## 18. Import Results

### الهدف

عرض النتيجة بعد انتهاء الاستيراد.

## Success Result

```text
تم الاستيراد بنجاح

تم إنشاء:
312 منتج

تم تحديث:
74 منتج

تم تخطي:
31 صف

أخطاء:
11 صف
```

## Result Actions

- عرض المنتجات المستوردة.
- تحميل تقرير الاستيراد.
- تحميل ملف الأخطاء.
- استيراد ملف آخر.
- التراجع عن الاستيراد.
- فتح Dashboard.
- تحديث AI Analysis.

## Partial Success

```text
اكتمل الاستيراد جزئيًا.
تم استيراد 386 صفًا، ويوجد 42 صفًا يحتاج مراجعة.
```

---

## 19. Import History

### الهدف

سجل كل عمليات الاستيراد.

## History Table

| التاريخ | النوع | الملف | بواسطة | الحالة | السجلات |
|---|---|---|---|---|---:|
| 1 يونيو 2026 | Products | products.xlsx | Admin | مكتمل | 386 |
| 30 مايو 2026 | Customers | customers.csv | Marketing | جزئي | 2,840 |
| 28 مايو 2026 | Delivery Apps | jahez.csv | Accountant | مكتمل | 1,240 |
| 25 مايو 2026 | Orders | orders.xlsx | Admin | فشل | 0 |

## Actions

- عرض التفاصيل.
- تحميل التقرير.
- تحميل الأخطاء.
- تكرار الاستيراد.
- استخدام نفس Mapping.
- التراجع إن متاح.

---

## 20. Rollback / Undo Import

### الهدف

تقليل خوف المستخدم من الخطأ.

## Rollback Rules

- متاح لمدة 24 ساعة افتراضيًا.
- لا يمكن التراجع إذا تم تعديل السجلات يدويًا بعد الاستيراد إلا بحذر.
- يمكن التراجع عن السجلات الجديدة فقط.
- يمكن استرجاع نسخة احتياطية.
- يحتاج صلاحية Admin أو Owner.

## Rollback Confirmation

```text
هل تريد التراجع عن هذا الاستيراد؟

سيتم حذف السجلات الجديدة التي تم إنشاؤها، وإرجاع السجلات المحدثة إلى حالتها السابقة إن أمكن.
```

## Actions

- تراجع كامل.
- تراجع عن السجلات الجديدة فقط.
- تحميل Backup.
- إلغاء.

---

## 21. AI Data Quality Assistant

### الهدف

استخدام AI لمساعدة المستخدم في فهم جودة البيانات.

## AI Summary Example

```text
جودة البيانات: 82 / 100

المشاكل الرئيسية:
1. بعض المنتجات بدون تكلفة.
2. تصنيفات المنتجات غير موحدة.
3. 34 عميل مكرر.
4. بعض أرقام الجوال تحتاج تنسيق.
5. 11 صفًا يمنع الاستيراد.

أفضل إجراء الآن:
طبّق اقتراحات التنظيف الآمنة، ثم راجع الصفوف التي تحتوي على سعر أقل من التكلفة.
```

## AI Questions

- ما الأخطاء التي تمنع الاستيراد؟
- هل الملف جاهز؟
- كيف أنظف أرقام العملاء؟
- هل يوجد منتجات مكررة؟
- هل الأسعار منطقية؟
- كيف أوحد التصنيفات؟
- هل يمكن استيراد هذا الملف بأمان؟

## AI Actions

- شرح الأخطاء.
- اقتراح إصلاح.
- إنشاء Mapping.
- توحيد أسماء.
- اكتشاف القيم الشاذة.
- إنشاء تقرير جودة.

---

## 22. Delivery App Report Import

### الهدف

استيراد تقارير تطبيقات التوصيل لفهم صافي الربح.

## Supported Report Types

- Daily sales report.
- Settlement report.
- Commission report.
- Item sales report.
- Branch performance report.
- Customer rating report.

## Import Fields

| الحقل | الوصف |
|---|---|
| Gross Sales | إجمالي المبيعات |
| Commission | عمولة التطبيق |
| Discounts | الخصومات |
| Delivery Fee | رسوم التوصيل |
| Net Settlement | صافي التحويل |
| Order Count | عدد الطلبات |
| Branch | الفرع |
| Product | المنتج |
| Rating | التقييم |

## AI Insight

```text
تطبيق Jahez حقق مبيعات عالية، لكن صافي الربح أقل من القناة المباشرة بسبب العمولة والخصومات.
```

---

## 23. POS Migration Special Flow

### الهدف

نقل بيانات POS خارجي بشكل منظم.

## Steps

1. اختيار نوع POS.
2. رفع المنتجات.
3. رفع الطلبات.
4. رفع المدفوعات.
5. رفع الشفتات.
6. مطابقة الفروع.
7. مطابقة المنتجات.
8. اختبار عينة.
9. تنفيذ النقل.
10. مراجعة التقارير.

## POS Mapping

```text
External Product ID → Product SKU
External Branch ID → Branch
External Payment Type → Payment Method
External Order Status → Order Status
```

## POS Warning

```text
بعض أنظمة POS تستخدم أسماء منتجات مختلفة بين الفروع.
راجع المطابقة قبل الاستيراد.
```

---

## 24. Empty States

### لا توجد عمليات استيراد

```text
لم يتم تنفيذ أي عملية استيراد بعد.
ابدأ برفع ملف المنتجات أو العملاء.
```

### لا يوجد ملف مرفوع

```text
اختر نوع البيانات ثم ارفع الملف للبدء.
```

### لا توجد أخطاء

```text
ممتاز، لا توجد أخطاء تمنع الاستيراد.
```

---

## 25. Loading States

```text
نقرأ الملف...
نحلل الأعمدة...
نطابق الحقول...
نفحص التكرارات...
نراجع جودة البيانات...
نجهز ملخص الاستيراد...
```

---

## 26. Error States

### Unsupported File

```text
صيغة الملف غير مدعومة.
يرجى رفع CSV أو XLSX.
```

### File Too Large

```text
حجم الملف أكبر من الحد المسموح.
قسّم الملف إلى أكثر من جزء أو تواصل مع الدعم.
```

### Encoding Error

```text
تعذر قراءة بعض النصوص العربية.
جرّب حفظ الملف بصيغة UTF-8.
```

### Required Mapping Missing

```text
يوجد حقول إلزامية لم تتم مطابقتها بعد.
```

### Import Failed

```text
فشل الاستيراد.
لم يتم تطبيق أي تغييرات نهائية.
يمكنك تحميل سجل الأخطاء والمحاولة مرة أخرى.
```

---

## 27. Microcopy مهم

### بجانب الاستيراد

```text
لن يتم تغيير بياناتك الحالية قبل المراجعة والتأكيد.
```

### بجانب التكرارات

```text
دمج التكرارات يساعد في منع تشتت بيانات العملاء والمنتجات.
```

### بجانب التكلفة

```text
إضافة تكلفة المنتج تساعد AI على حساب الربحية بدقة.
```

### بجانب Delivery Apps

```text
تقارير تطبيقات التوصيل تساعدك على مقارنة إجمالي المبيعات بصافي الربح الحقيقي.
```

### بجانب Rollback

```text
التراجع متاح لفترة محدودة بعد الاستيراد حسب إعدادات النظام.
```

---

## 28. UX Rules للشاشة

### Rule 1: لا تستورد مباشرة

اعرض Preview وValidation وSummary أولًا.

### Rule 2: اشرح الأخطاء بلغة بسيطة

لا تعرض Error Code فقط.

### Rule 3: اجعل Auto Mapping ذكي لكن قابل للتعديل

المستخدم يجب أن يراجع.

### Rule 4: وفر Rollback

حتى يشعر المستخدم بالأمان.

### Rule 5: اربط الاستيراد بـ AI

اشرح أن جودة البيانات تؤثر على جودة التوصيات.

---

## 29. UI/Visual Direction

الإحساس المطلوب:

```text
مركز نقل بيانات آمن، واضح، ومنظم للمطاعم
```

وليس:

```text
صفحة رفع ملفات عشوائية
```

الأسلوب:

- Step-by-step wizard.
- Upload cards.
- Mapping table.
- Validation badges.
- Data quality score.
- Preview table.
- Progress tracker.
- History table.
- Rollback safety.
- AI assistant panel.

---

## 30. بيانات تجريبية للشاشة

```text
Import Type: Products
File: products_may_2026.xlsx
Rows: 428
Columns: 12
Ready: 386
Needs Review: 31
Blocking Errors: 11
Duplicates Found: 18
Data Quality Score: 82/100
```

## Import Result Demo

```text
Created: 312 products
Updated: 74 products
Skipped: 31 rows
Errors: 11 rows
```

---

## 31. Flow من هذه الشاشة إلى شاشات أخرى

### Flow 1: Products إلى Menu

1. يرفع المستخدم ملف المنتجات.
2. يطابق الحقول.
3. ينفذ الاستيراد.
4. المنتجات تظهر في Menu / Products.

### Flow 2: Customers إلى CRM

1. يرفع قائمة عملاء.
2. يتم تنظيف أرقام الجوال.
3. يتم دمج المكررات.
4. العملاء يظهرون في CRM.

### Flow 3: Delivery Reports إلى Reports

1. يرفع تقرير Jahez.
2. النظام يقرأ المبيعات والعمولات.
3. التقرير يظهر في Profit by Channel.
4. AI يقارن القناة المباشرة بالتطبيق.

### Flow 4: POS إلى Unified Orders

1. يتم استيراد POS.
2. تطابق المنتجات والفروع.
3. الطلبات تظهر في Orders.
4. التقارير تصبح موحدة.

---

## 32. Backend Logic المطلوب

## Import Job

```text
Import Job =
Tenant ID
+ Import Type
+ File
+ Mapping
+ Validation Result
+ Status
+ Created By
```

## Field Mapping

```text
Mapping =
Source Column
+ Target Field
+ Confidence
+ Required
+ Transform Rule
```

## Data Validation

```text
Validation =
Required Fields
+ Format Checks
+ Duplicate Checks
+ Business Rules
+ Permission Rules
```

## Rollback

```text
Rollback =
Import Job ID
+ Created Records
+ Updated Records Previous State
+ Time Window
```

## Data Quality Score

```text
Data Quality =
Completeness
+ Consistency
+ Duplicate Rate
+ Valid Format
+ Business Logic Accuracy
```

---

## 33. Components Needed

- MigrationHeader
- ImportTypeSelector
- UploadArea
- TemplateDownloadPanel
- FilePreviewTable
- FieldMappingTable
- DataValidationPanel
- DuplicateDetectionTable
- DataCleaningSuggestions
- ImportSummaryCard
- MigrationProgressTracker
- ImportResultsPanel
- ImportHistoryTable
- RollbackModal
- AIDataQualityAssistant
- DeliveryAppReportImporter
- POSMigrationFlow
- ErrorRowsTable
- DataQualityScoreCard

---

## 34. Permissions

### Owner

يرى كل الاستيرادات ويعتمد النقل.

### Admin

يرفع وينفذ الاستيراد.

### Accountant

يستورد تقارير المبيعات والتوصيل والفواتير.

### Marketing Manager

يستورد العملاء وقوائم واتساب.

### Operations Manager

يستورد المنتجات والمخزون والفروع.

### Staff

لا يرى الاستيراد إلا بصلاحية.

---

## 35. Investor Demo Notes

هذه الشاشة تثبت أن النظام جاهز لاستقبال مطاعم حقيقية لديها بيانات قديمة.

## لحظة الإبهار

اعرض:

```text
ملف Excel غير منظم
→ AI يطابق الأعمدة
→ النظام يكتشف الأخطاء
→ ينظف الأرقام والتصنيفات
→ يدمج المكررات
→ يستورد البيانات
→ تصبح جاهزة للـ CRM والتقارير والAI
```

ثم قل:

> جودة AI تبدأ من جودة البيانات، لذلك بنينا مركز استيراد لا ينقل البيانات فقط، بل ينظفها ويجعلها قابلة للاستخدام التجاري.

---

## 36. Prompt جاهز لتصميم الشاشة في Claude / UI Tool

```text
You are a world-class SaaS data migration UX designer designing an Arabic RTL data import and migration center for an AI-powered restaurant SaaS platform.

Design the "Data Import / Migration Center" screen for RestoMind AI.

The purpose:
Help restaurant owners/admins import products, customers, orders, POS data, delivery app reports, inventory, and staff from Excel/CSV/Google Sheets into the system safely with preview, field mapping, validation, duplicate detection, data cleaning, import history, rollback, and AI data quality assistant.

Required sections:
1. Migration Header:
Title, subtitle, actions: new import, download template, import history, data quality check, rollback, support.

2. Import Type Selector:
Products, Customers, Orders, POS Data, Delivery App Reports, Inventory, Staff.

3. Upload Area:
Drag/drop file upload, supported formats CSV/XLSX/XLS/Google Sheets export, upload state.

4. Template Download:
Templates for products, customers, orders, inventory, staff, delivery apps, POS migration.

5. File Preview:
Preview first rows, filter empty rows, edit values, skip columns.

6. Field Mapping:
Source columns mapped to target fields, auto map, AI suggestions, required fields.

7. Data Validation:
Missing required fields, invalid format, wrong type, duplicates, invalid branch, negative values, suspicious values.

8. Duplicate Detection:
Customers, products, orders duplicate matching with confidence and merge/skip/create actions.

9. Data Cleaning Suggestions:
Phone normalization, category cleanup, branch matching, product name cleanup, price check, empty rows.

10. Import Summary:
Rows, create/update/skip/error counts, confirmation checklist, safety note.

11. Migration Progress:
Step progress, created/updated/errors, pause/cancel/details.

12. Import Results:
Success/partial success results, download report/errors, rollback, open imported data.

13. Import History:
History table with date, type, file, user, status, records, actions.

14. Rollback:
Undo import flow with confirmation and rules.

15. AI Data Quality Assistant:
Data quality score, top issues, suggested fixes, Q&A.

16. Delivery App Report Import:
Import gross sales, commission, discounts, net settlement, order count, branch, products.

17. POS Migration Special Flow:
External POS mapping for products, orders, payments, shifts, branches.

UI requirements:
- Arabic RTL
- Step-by-step wizard
- Safe and reassuring UX
- Preview before import
- Mapping table
- Validation badges
- Data quality score
- AI cleaning suggestions
- Rollback safety
```

---

## 37. Prompt جاهز للبرمجة في Cursor / Claude Code

```text
Build a production-ready Arabic RTL "Data Import / Migration Center" screen for RestoMind AI, an AI-powered restaurant SaaS platform.

Tech assumptions:
- Next.js / React
- Tailwind CSS
- Mock data only
- Arabic RTL
- Desktop-first responsive SaaS dashboard

Page goal:
Admins can import products, customers, orders, POS files, delivery app reports, inventory, and staff safely using upload, preview, field mapping, validation, duplicate detection, cleaning suggestions, progress, history, and rollback.

Required components:

1. MigrationHeader:
Title: مركز استيراد ونقل البيانات
Subtitle: ارفع بيانات مطعمك القديمة، نظفها، وطابقها مع النظام قبل اعتماد الاستيراد.
Buttons: استيراد جديد، تحميل قالب Excel، سجل الاستيراد، فحص جودة البيانات، استرجاع آخر استيراد، طلب مساعدة.

2. ImportTypeSelector:
Cards:
Products, Customers, Orders, POS Data, Delivery App Reports, Inventory, Staff.

3. UploadArea:
Drag and drop file:
products_may_2026.xlsx
Rows 428, Columns 12, status ready.

4. TemplateDownloadPanel:
Templates for products, customers, orders, inventory, staff, delivery apps, POS.

5. FilePreviewTable:
Show sample product rows:
Smoke Combo, Chicken Burger, Crispy Fries with price/cost/SKU/status.

6. FieldMappingTable:
Map product_name -> Product Name
category -> Category
price -> Selling Price
cost -> Product Cost
sku -> SKU
branch_name -> Branch needs review.

7. DataValidationPanel:
Summary:
Total rows 428
Ready 386
Needs review 31
Blocking errors 11.
Show validation issues.

8. DuplicateDetectionTable:
Show duplicates with confidence and actions merge/skip/create/update.

9. DataCleaningSuggestions:
Phone normalization, category cleanup, branch matching, product name cleanup, price check, empty rows.

10. ImportSummaryCard:
Created 312, Updated 74, Skipped 31, Errors 11.
Confirmation checklist and start import button.

11. MigrationProgressTracker:
Steps from reading file to AI context update.

12. ImportResultsPanel:
Success and partial success states with report download and rollback.

13. ImportHistoryTable:
Rows for Products, Customers, Delivery Apps, Orders imports.

14. RollbackModal:
Undo import confirmation and options.

15. AIDataQualityAssistant:
Score 82/100 and top issues/suggested actions.

16. DeliveryAppReportImporter:
Fields for gross sales, commission, discounts, net settlement, orders, branch, product.

17. POSMigrationFlow:
External product ID, branch ID, payment type, order status mapping.

18. ErrorRowsTable:
Rows with blocking errors and editable fixes.

Design requirements:
- Arabic RTL
- Clean SaaS migration wizard
- Upload + preview + mapping + validation sections
- Strong safety copy
- Data quality score
- Progress tracker
- Use reusable components:
MigrationHeader, ImportTypeSelector, UploadArea, TemplateDownloadPanel, FilePreviewTable, FieldMappingTable, DataValidationPanel, DuplicateDetectionTable, DataCleaningSuggestions, ImportSummaryCard, MigrationProgressTracker, ImportResultsPanel, ImportHistoryTable, RollbackModal, AIDataQualityAssistant, DeliveryAppReportImporter, POSMigrationFlow, ErrorRowsTable, DataQualityScoreCard.
```

---

## 38. ملخص الشاشة في سطر واحد

**Data Import / Migration Center هي شاشة نقل وتنظيف بيانات المطعم من Excel وPOS وتطبيقات التوصيل إلى النظام مع معاينة ومطابقة وفحص أخطاء وتراجع آمن.**
