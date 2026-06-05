# Screen 01 — Main Dashboard + AI Daily Advisor
## الشاشة الرئيسية لصاحب المطعم / المستثمر

---

## 1. Screen Purpose — هدف الشاشة

هذه هي أهم شاشة في التطبيق بالكامل.

هدفها ليس فقط عرض أرقام، بل أن تجعل صاحب المطعم أو المستثمر يفهم فورًا:

> المطعم يبيع من قنوات كثيرة، لكن الربح الحقيقي مختلف عن رقم المبيعات، والذكاء الاصطناعي يعرف أين توجد الفرصة التالية لزيادة الطلبات.

هذه الشاشة يجب أن تجيب على 4 أسئلة بسرعة:

1. كم بعت اليوم؟
2. كم ربحت فعليًا؟
3. أين المشكلة أو الخسارة؟
4. ما القرار أو الحملة المقترحة الآن؟

---

## 2. Target Users — المستخدمون المستهدفون

### Primary User

#### Owner / صاحب المطعم

يرى الصورة الكاملة:

- المبيعات
- الربح
- الطلبات
- العملاء
- القنوات
- التنبيهات
- توصيات الذكاء الاصطناعي

### Other Users

#### Branch Manager / مدير الفرع

يرى بيانات الفرع فقط.

#### Accountant / المحاسب

يرى الأرقام المالية والتكاليف والربح.

#### Marketing Manager / مسؤول التسويق

يرى الفرص والحملات والعملاء.

#### Investor Demo Mode / وضع عرض المستثمر

يرى نسخة تجريبية قوية بالبيانات الوهمية الواقعية لإظهار قوة المنتج.

---

## 3. Emotional Goal — الفكرة النفسية للشاشة

نريد أن يشعر المستخدم بثلاثة أشياء:

### 1. السيطرة

> كل شيء واضح أمامي في مكان واحد.

### 2. الانتباه

> هناك مشاكل وفرص لم أكن أراها.

### 3. الحركة

> النظام لا يعرض بيانات فقط، بل يخبرني ماذا أفعل الآن.

---

## 4. Page Layout — الهيكل العام للشاشة

الشاشة تقسم إلى 8 مناطق رئيسية:

1. Top Header
2. AI Daily Advisor Hero Card
3. Today KPI Cards
4. Profit Snapshot
5. Sales Channels Comparison
6. Growth Opportunities
7. Top Alerts
8. Mini Reports & Charts

---

## 5. Top Header

### الهدف

يعطي المستخدم إحساسًا بالتحكم والسياق الزمني.

### العناصر

- اسم المطعم
- اختيار الفرع
- اختيار الفترة الزمنية
- حالة البيانات
- زر تحديث البيانات
- زر إنشاء تقرير
- زر إنشاء حملة
- صورة المستخدم / الحساب

### Example Content

```text
مطعم برجر هاوس — لوحة التحكم
الفرع: كل الفروع
الفترة: اليوم
آخر تحديث: منذ 12 دقيقة
```

### Date Filters

- اليوم
- أمس
- آخر 7 أيام
- هذا الشهر
- الشهر السابق
- فترة مخصصة

### Branch Filter

- كل الفروع
- فرع الرياض
- فرع جدة
- فرع الدمام

### Data Status

```text
واتساب: متصل
تطبيقات التوصيل: بيانات مرفوعة
الإعلانات: متصل
المخزون: يحتاج تحديث
```

---

## 6. AI Daily Advisor Hero Card

هذه أهم كارت في الشاشة.

### الهدف

يعطي توصية واحدة واضحة وقابلة للتنفيذ.

### Position

يكون كبيرًا ومرئيًا في أعلى الشاشة، بعد الهيدر مباشرة.

### Card Title

```text
توصية الذكاء الاصطناعي اليوم
```

### Main Recommendation Example

```text
اليوم هو أضعف يوم مبيعات في الأسبوع، ولديك 386 عميلًا لم يطلبوا منذ أكثر من 45 يومًا. 
نقترح تشغيل حملة واتساب على منتج "برجر اللحم المدخن" لأنه يحقق هامش ربح 62٪، مع استهداف عملاء أحياء النرجس والياسمين بين 6 و9 مساءً.
```

### Reasoning Section

```text
سبب التوصية:
- يوم الاثنين أقل من متوسط المبيعات بنسبة 24٪
- المنتج المقترح لديه أعلى هامش ربح هذا الأسبوع
- العملاء المستهدفون سبق لهم طلب منتجات مشابهة
- أحياء النرجس والياسمين لديها أعلى متوسط قيمة طلب
```

### Action Buttons

1. إنشاء الحملة الآن
2. عرض التفاصيل
3. تعديل التوصية
4. حفظ لوقت لاحق

### Card Data

```text
المنتج: برجر اللحم المدخن
الجمهور: 386 عميل متوقف
القناة: واتساب + إعلان إعادة استهداف
التوقيت: 6:00 م — 9:00 م
الربح المتوقع: 4,800 ريال
درجة الثقة: 87٪
```

---

## 7. Today KPI Cards

### الهدف

عرض أهم مؤشرات اليوم بسرعة.

### Recommended Count

8 كروت رئيسية.

---

### Card 1: إجمالي المبيعات

```text
إجمالي المبيعات
34,850 ريال
+18٪ عن أمس
```

#### Tooltip

```text
إجمالي المبيعات من كل القنوات قبل خصم التكاليف والعمولات.
```

---

### Card 2: صافي الربح التقديري

```text
صافي الربح التقديري
13,920 ريال
هامش الربح: 39.9٪
```

#### Tooltip

```text
صافي الربح بعد خصم تكلفة المنتجات، عمولات التطبيقات، تكلفة التوصيل، والمصروفات التقديرية.
```

---

### Card 3: عدد الطلبات

```text
عدد الطلبات
482 طلب
+11٪ عن متوسط الأسبوع
```

---

### Card 4: متوسط قيمة الطلب

```text
متوسط قيمة الطلب
72.3 ريال
-4٪ عن أمس
```

---

### Card 5: أفضل قناة ربحية

```text
أفضل قناة ربحية
واتساب
6,200 ريال صافي ربح
```

---

### Card 6: أعلى قناة مبيعات

```text
أعلى قناة مبيعات
تطبيقات التوصيل
15,000 ريال
```

#### Smart Note

```text
لكنها ليست الأعلى ربحية بسبب العمولات.
```

---

### Card 7: العملاء الجدد

```text
عملاء جدد
74 عميل
```

---

### Card 8: عملاء يحتاجون استرجاع

```text
عملاء متوقفون
386 عميل
جاهزون لحملة واتساب
```

---

## 8. Profit Snapshot Section

### الهدف

يبين الفرق بين المبيعات والربح الحقيقي. هذه من أقوى النقاط البيعية في المنتج.

### Financial Breakdown

```text
إجمالي المبيعات: 34,850 ريال
تكلفة المنتجات: 10,430 ريال
عمولات تطبيقات التوصيل: 4,780 ريال
تكلفة التوصيل الخاص: 2,120 ريال
خصومات وعروض: 1,300 ريال
مصروفات تشغيلية تقديرية: 2,300 ريال
صافي الربح التقديري: 13,920 ريال
```

### Visual Breakdown Idea

```text
34,850 مبيعات
↓
24,420 بعد تكلفة المنتجات
↓
19,640 بعد عمولات التطبيقات
↓
17,520 بعد التوصيل
↓
16,220 بعد الخصومات
↓
13,920 صافي ربح تقديري
```

### Smart Insight

```text
ملاحظة ذكية:
رغم أن تطبيقات التوصيل تمثل 43٪ من المبيعات، إلا أنها تمثل 31٪ فقط من صافي الربح بسبب العمولات.
```

### Button

```text
افتح تحليل الربحية الكامل
```

---

## 9. Sales Channels Comparison

### الهدف

مقارنة مصادر البيع بشكل واضح.

| قناة البيع | المبيعات | الطلبات | متوسط الطلب | التكاليف/العمولات | صافي الربح | التقييم |
|---|---:|---:|---:|---:|---:|---|
| واتساب | 8,000 | 120 | 66.6 | 1,800 | 6,200 | ممتاز |
| تطبيقات التوصيل | 15,000 | 250 | 60 | 8,500 | 6,500 | يحتاج تحسين |
| داخل المطعم | 10,000 | 160 | 62.5 | 2,700 | 7,300 | الأفضل ربحية |
| مناديب خاصة | 1,850 | 32 | 57.8 | 650 | 1,200 | جيد |

### Insight

```text
الفرصة:
لو تم تحويل 15٪ فقط من طلبات تطبيقات التوصيل إلى واتساب، يمكن زيادة صافي الربح التقديري بمقدار 2,100 ريال أسبوعيًا.
```

### Buttons

- تحليل القنوات
- إنشاء حملة تحويل العملاء للواتساب
- مقارنة الفروع

---

## 10. Growth Opportunities

### الهدف

إظهار الفرص التي يمكن تحويلها إلى مبيعات.

---

### Opportunity 1: استرجاع عملاء

```text
استرجاع 386 عميلًا متوقفًا
فرصة مبيعات متوقعة: 9,700 ريال
الإجراء المقترح: حملة واتساب
```

Button:

```text
إنشاء حملة استرجاع
```

---

### Opportunity 2: منتج عالي الربح

```text
منتج عالي الربح لا يحصل على تسويق كافٍ
برجر اللحم المدخن
هامش الربح: 62٪
```

Button:

```text
إنشاء عرض لهذا المنتج
```

---

### Opportunity 3: يوم ضعيف

```text
يوم الاثنين أقل من متوسط المبيعات بنسبة 24٪
الإجراء المقترح: عرض لمدة 3 ساعات
```

Button:

```text
توليد عرض اليوم الضعيف
```

---

### Opportunity 4: منطقة قوية

```text
حي النرجس لديه أعلى متوسط قيمة طلب
متوسط الطلب: 91 ريال
```

Button:

```text
استهداف المنطقة
```

---

### Opportunity 5: رفع متوسط الطلب

```text
متوسط قيمة الطلب انخفض 4٪
الإجراء المقترح: Combo Offer
```

Button:

```text
توليد عرض Combo
```

---

## 11. Top Alerts

### الهدف

تنبيه المستخدم للمشاكل التي تحتاج انتباه.

### Alert 1: ربحية منخفضة

```text
تنبيه ربحية
تطبيقات التوصيل حققت مبيعات مرتفعة، لكن هامش الربح انخفض إلى 28٪.
```

### Alert 2: مخزون

```text
تنبيه مخزون
مخزون صدور الدجاج يكفي لمدة يومين فقط بناءً على معدل البيع الحالي.
```

### Alert 3: منتج خطر

```text
تنبيه منتج
عرض البيتزا العائلية يحقق مبيعات جيدة لكن هامش الربح أقل من 18٪.
```

### Alert 4: عميل VIP توقف

```text
تنبيه عملاء
23 عميلًا عالي القيمة لم يطلبوا خلال آخر 30 يومًا.
```

### Alert 5: مندوب متأخر

```text
تنبيه توصيل
متوسط تأخير المندوبين في فرع الرياض ارتفع إلى 14 دقيقة.
```

### Alert Priority Levels

- عالي
- متوسط
- منخفض

### Alert Actions

- عرض التفاصيل
- إنشاء إجراء
- تجاهل
- تعيين لشخص

---

## 12. Mini Reports & Charts

### الهدف

إظهار الاتجاهات بصريًا بدون ازدحام.

### Chart 1: Sales Trend

يعرض مبيعات آخر 7 أيام.

Insight:

```text
الاثنين هو أضعف يوم، والجمعة هي الأعلى مبيعات.
```

### Chart 2: Profit by Channel

يعرض صافي الربح حسب القناة.

Insight:

```text
داخل المطعم وواتساب أعلى ربحية من تطبيقات التوصيل.
```

### Chart 3: Orders by Area

يعرض أكثر المناطق طلبًا.

Top Areas:

```text
النرجس
الياسمين
الملقا
العليا
الروضة
```

### Chart 4: New vs Returning Customers

يقارن:

- عملاء جدد
- عملاء عائدون

Insight:

```text
نسبة العملاء العائدين 37٪ فقط. يمكن رفعها عبر حملات واتساب.
```

---

## 13. AI Interaction داخل الشاشة

لازم يكون الذكاء الاصطناعي حاضر لكن بشكل عملي.

### AI Actions

#### Ask AI Button

```text
اسأل الذكاء الاصطناعي عن أداء المطعم
```

### Suggested Questions

- لماذا انخفض الربح اليوم؟
- ما أفضل منتج أعمل عليه عرض؟
- ما العملاء الذين يجب استهدافهم؟
- ما القناة الأقل ربحية؟
- كيف أزيد مبيعات الغد؟
- ما أهم مشاكل اليوم؟
- ما أفضل حملة الآن؟

### AI Quick Commands

```text
حلل اليوم
اقترح حملة
اكتب رسالة واتساب
ولّد عرض
اشرح سبب انخفاض الربح
اعطني تقرير مختصر
```

### AI Response Example

User asks:

```text
كيف أزيد مبيعات الغد؟
```

AI replies:

```text
أفضل فرصة لزيادة مبيعات الغد هي حملة استرجاع عبر واتساب للعملاء المتوقفين منذ 45 يومًا، مع عرض محدود على برجر اللحم المدخن. السبب أن المنتج يحقق هامش ربح مرتفع، والعملاء المستهدفون سبق لهم شراء منتجات مشابهة، كما أن يوم الثلاثاء أقل من متوسط المبيعات بنسبة 19٪.
```

Actions:

- إنشاء الحملة
- تعديل العرض
- اختيار منتج آخر
- عرض العملاء المستهدفين

---

## 14. Empty State

لو المطعم جديد ولا توجد بيانات كافية.

### Message

```text
لوحة التحكم ستصبح أكثر ذكاءً بعد إضافة بيانات المبيعات والعملاء.
ابدأ برفع ملف المبيعات أو إضافة منتجاتك وقنوات البيع.
```

### Actions

- رفع ملف مبيعات
- إضافة المنتجات
- إضافة العملاء
- ربط واتساب
- إدخال بيانات تجريبية

### Investor Demo Mode Button

```text
تجربة بيانات تجريبية
```

---

## 15. Loading State

أثناء تحليل البيانات:

```text
نحلل مبيعاتك وقنوات الربح...
نقارن أداء المنتجات...
نبحث عن فرص نمو اليوم...
نجهز توصيات الذكاء الاصطناعي...
```

---

## 16. Error State

لو فشل تحديث البيانات:

```text
تعذر تحديث بعض مصادر البيانات.
تم عرض آخر نسخة محفوظة من التقرير.
```

With source status:

```text
واتساب: متصل
تطبيقات التوصيل: فشل رفع آخر ملف
الإعلانات: يحتاج إعادة ربط
```

Actions:

- إعادة المحاولة
- عرض آخر تقرير
- إصلاح الربط

---

## 17. Important Microcopy

### بجانب صافي الربح

```text
تقديري بناءً على البيانات المتاحة. يمكن تحسين الدقة بإضافة تكلفة المنتجات والمصروفات.
```

### بجانب توصيات AI

```text
التوصيات مبنية على بيانات المبيعات والعملاء والمنتجات، وليست ضمانًا للنتائج.
```

### بجانب قنوات البيع

```text
قارن القنوات حسب الربح، وليس المبيعات فقط.
```

### بجانب العملاء المتوقفين

```text
عملاء اشتروا سابقًا ولم يطلبوا خلال الفترة المحددة.
```

---

## 18. UX Rules

### Rule 1

لا تعرض أرقام كثيرة بدون تفسير.

كل رقم مهم يجب أن يكون بجانبه:

- مقارنة
- سبب
- توصية
- إجراء

### Rule 2

الأولوية للربح وليس المبيعات.

لا تجعل أعلى رقم مبيعات يبدو كأنه الأفضل دائمًا.

### Rule 3

كل Insight يجب أن يتحول إلى Action.

Example:

```text
386 عميل متوقف
```

لا يكفي. يجب أن يكون معه:

```text
إنشاء حملة واتساب
```

### Rule 4

اجعل الذكاء الاصطناعي “مستشارًا” وليس “روبوت دردشة”.

لا يكون مجرد Chatbot في الزاوية، بل يظهر داخل القرار.

### Rule 5

الشاشة يجب أن تنفع للمطعم الصغير والكبير.

لذلك نستخدم:

- Filters
- Branch View
- Channel View
- Time Periods

---

## 19. UI / Visual Direction

### Visual Style

- SaaS حديث
- نظيف
- Premium
- عربي RTL
- مناسب للسوق السعودي والخليجي
- ليس طفوليًا
- ليس مزدحمًا
- ألوان ذكية تدل على المال والنمو والذكاء

### UI Components

- Cards واضحة
- Charts بسيطة
- AI Card مميز
- تنبيهات ملونة حسب الأهمية
- جداول مختصرة
- أزرار Action واضحة
- Sidebar ثابت
- Header مرن
- Filters سهلة

### Desired Feeling

يجب أن يشعر المستخدم أنها:

```text
لوحة قيادة مطعم ذكي
```

وليس:

```text
جدول محاسبة
```

---

## 20. Sidebar Navigation

القائمة الجانبية أثناء وجود الشاشة:

1. Dashboard
2. Sales & Profit
3. Orders
4. Products
5. Customers
6. WhatsApp Hub
7. AI Campaign Studio
8. Ads & Social
9. Inventory
10. Delivery
11. Employees
12. Reports
13. Integrations
14. Settings

---

## 21. Top Actions

أزرار مهمة أعلى الشاشة:

```text
+ إنشاء حملة
رفع بيانات
توليد تقرير
اسأل AI
```

---

## 22. Demo Data for Investor Version

### Demo Restaurant Name

```text
Burger House KSA
```

أو بالعربي:

```text
برجر هاوس
```

### Branches

- الرياض — النرجس
- جدة — السلامة
- الدمام — الشاطئ

### Products

- برجر اللحم المدخن
- برجر الدجاج الحار
- وجبة كومبو كلاسيك
- بطاطس كرسبي
- ميلك شيك فانيلا
- بيتزا عائلية
- وجبة أطفال

### Sales Channels

- واتساب
- تطبيقات التوصيل
- داخل المطعم
- مناديب خاصة
- إعلان Meta

### Demo Numbers

```text
إجمالي المبيعات: 34,850 ريال
صافي الربح: 13,920 ريال
الطلبات: 482
عملاء متوقفون: 386
أعلى قناة مبيعات: تطبيقات التوصيل
أفضل قناة ربحية: داخل المطعم
أفضل منتج هامشًا: برجر اللحم المدخن
أضعف يوم: الاثنين
أفضل منطقة: النرجس
```

---

## 23. Action Flows

### Flow 1: إنشاء حملة من توصية AI

1. المستخدم يرى التوصية.
2. يضغط “إنشاء الحملة الآن”.
3. ينتقل إلى AI Campaign Studio.
4. الحملة تكون جاهزة مسبقًا.
5. يراجع:
   - العرض
   - الرسالة
   - الإعلان
   - الجمهور
   - التوقيت
6. يضغط حفظ أو تنفيذ.

### Flow 2: فتح تحليل قناة مبيعات

1. المستخدم يرى أن تطبيقات التوصيل مبيعاتها عالية وربحها ضعيف.
2. يضغط “تحليل القنوات”.
3. ينتقل إلى Sales Channels.
4. يرى تفاصيل العمولات.
5. النظام يقترح حملة تحويل عملاء للواتساب.

### Flow 3: استرجاع العملاء

1. المستخدم يرى 386 عميل متوقف.
2. يضغط “إنشاء حملة استرجاع”.
3. يفتح Customer Segment جاهز.
4. AI يولد رسالة.
5. المستخدم يراجع ويرسل/يصدر.

### Flow 4: مشكلة مخزون

1. النظام يظهر تنبيه نقص مادة.
2. المستخدم يضغط “عرض التفاصيل”.
3. يفتح Inventory.
4. يرى توقع النقص.
5. ينشئ أمر شراء.

---

## 24. Data Requirements

### Sales Data

- التاريخ
- القناة
- الفرع
- إجمالي المبيعات
- عدد الطلبات
- الخصومات
- الرسوم
- العمولات

### Product Data

- المنتج
- السعر
- التكلفة
- الكمية المباعة
- التصنيف
- الفرع

### Customer Data

- العميل
- الجوال
- المنطقة
- آخر طلب
- عدد الطلبات
- إجمالي الإنفاق

### Delivery Data

- المندوب
- وقت التسليم
- تكلفة التوصيل
- المنطقة
- الحالة

### Inventory Data

- المادة
- الكمية
- متوسط الاستهلاك
- تكلفة المادة

---

## 25. Backend Logic

### Total Sales

```text
Total Sales = Sum of all completed orders revenue
```

### Estimated Net Profit

```text
Estimated Net Profit =
Total Sales
- Product Costs
- Delivery App Commissions
- Delivery Costs
- Discounts
- Estimated Operating Costs
```

### Best Profit Channel

```text
Channel Net Profit = Channel Sales - Channel Costs - Channel Commissions
```

### Dormant Customers

```text
Dormant Customers =
Customers where last_order_date > selected_period_threshold
```

### Product Margin

```text
Product Margin =
(Product Price - Product Cost) / Product Price
```

### Campaign Opportunity Score

```text
Campaign Opportunity Score =
Product Margin
+ Dormant Customer Count
+ Historical Purchase Match
+ Weak Day Factor
+ Area Performance
```

---

## 26. Components Needed

### UI Components

- KPI Card
- AI Advisor Card
- Profit Breakdown
- Channel Table
- Alert Card
- Opportunity Card
- Line Chart
- Bar Chart
- Donut Chart
- Date Filter
- Branch Filter
- Status Badge
- Action Button
- AI Chat Drawer
- Report Modal
- Upload Data Modal

---

## 27. Permissions

### Owner

يرى كل شيء.

### Branch Manager

يرى بيانات فرعه فقط.

### Accountant

يرى:

- المبيعات
- الربح
- التكاليف
- التقارير

ولا يرى بالضرورة:

- إعدادات AI
- بيانات الاشتراك

### Marketing Manager

يرى:

- العملاء
- الحملات
- القنوات
- الفرص
- الرسائل

ولا يرى كل تفاصيل المصروفات العميقة إلا بإذن.

---

## 28. Investor Demo Notes

هذه الشاشة يجب أن تكون أول شاشة في العرض.

### Message للمستثمر

> هذه ليست لوحة أرقام فقط. المنصة تفهم بيانات المطعم وتحوّلها إلى قرارات وحملات جاهزة للبيع.

### Key Investor Moment

إظهار المقارنة:

```text
تطبيقات التوصيل = أعلى مبيعات
لكن واتساب/داخل المطعم = أعلى ربحية
```

ثم إظهار:

```text
AI يقترح حملة لتحويل العملاء للواتساب وزيادة الربح.
```

هذه اللحظة تشرح قيمة المنتج كله.

---

## 29. Design Prompt for Claude / UI Tool

```text
You are a world-class SaaS product designer and UI/UX expert building an Arabic RTL AI-powered restaurant operating system for the Saudi/GCC market.

Design the Main Dashboard screen for an AI Revenue Operating System for restaurants.

The screen should feel premium, modern, clean, investor-ready, and suitable for restaurant owners. It should not look like a generic admin panel. It should communicate profit intelligence, AI recommendations, and growth opportunities.

Core concept:
The platform helps restaurant owners understand real profit, compare sales channels, reduce dependency on delivery apps, own customer data, and generate AI-powered WhatsApp/ad campaigns.

Screen sections:
1. Top header with restaurant name, branch selector, date range, data status, update button, create campaign button.
2. Large AI Daily Advisor hero card with a powerful daily recommendation, reasoning, confidence score, suggested product, target customers, channel, timing, expected profit, and action buttons.
3. KPI cards for total sales, estimated net profit, orders, average order value, best profit channel, top sales channel, new customers, dormant customers.
4. Profit Snapshot showing sales-to-net-profit breakdown.
5. Sales Channels Comparison table comparing WhatsApp, delivery apps, dine-in, private drivers by sales, orders, commissions/costs, net profit, and rating.
6. Growth Opportunities cards for dormant customers, high-margin product, weak day campaign, strong area, and combo offer.
7. Top Alerts cards for low profitability, inventory shortage, risky product discount, VIP dormant customers, delivery delays.
8. Mini charts for sales trend, profit by channel, orders by area, and new vs returning customers.
9. Fixed or accessible AI assistant drawer with quick commands.

Use realistic demo data:
Restaurant: Burger House KSA
Sales: 34,850 SAR
Estimated net profit: 13,920 SAR
Orders: 482
Average order value: 72.3 SAR
Dormant customers: 386
Best profit channel: Dine-in or WhatsApp
Top sales channel: Delivery apps
Recommended product: Smoked Beef Burger
Target areas: Al Narjis and Al Yasmin
Suggested campaign time: 6 PM - 9 PM
Expected profit: 4,800 SAR
AI confidence: 87%

UI requirements:
- Arabic RTL layout
- Premium SaaS design
- Clear visual hierarchy
- Large AI recommendation card
- Clean cards and charts
- Elegant sidebar
- Action-oriented insights
- Avoid clutter
- Use modern spacing, rounded cards, soft shadows, professional dashboard style
- Make it look like a final investor-ready SaaS screen, not a wireframe.
```

---

## 30. Development Prompt for Cursor / Claude Code

```text
Build a production-ready Arabic RTL Main Dashboard page for an AI-powered restaurant SaaS platform called "RestoMind AI".

Tech assumptions:
- React / Next.js
- Tailwind CSS
- Component-based architecture
- Arabic RTL support
- Clean responsive dashboard layout
- Use mock data for now
- No backend integration yet

Page goal:
This dashboard helps restaurant owners understand real sales, estimated profit, sales channels, AI recommendations, customer opportunities, and operational alerts.

Required layout:
1. Sidebar navigation with:
Dashboard, Sales & Profit, Orders, Products, Customers, WhatsApp Hub, AI Campaign Studio, Ads & Social, Inventory, Delivery, Employees, Reports, Integrations, Settings.

2. Top Header:
- Restaurant name: برجر هاوس
- Branch selector
- Date range selector
- Data status badges
- Update data button
- Create campaign button
- User profile

3. AI Daily Advisor Hero Card:
- Title: توصية الذكاء الاصطناعي اليوم
- Recommendation text in Arabic
- Reason bullets
- Product: برجر اللحم المدخن
- Audience: 386 عميل متوقف
- Channel: واتساب + إعلان إعادة استهداف
- Time: 6:00 م — 9:00 م
- Expected profit: 4,800 ريال
- Confidence: 87%
- Buttons: إنشاء الحملة الآن، عرض التفاصيل، تعديل التوصية، حفظ لاحقًا

4. KPI Cards:
- إجمالي المبيعات: 34,850 ريال
- صافي الربح التقديري: 13,920 ريال
- عدد الطلبات: 482
- متوسط قيمة الطلب: 72.3 ريال
- أفضل قناة ربحية: واتساب
- أعلى قناة مبيعات: تطبيقات التوصيل
- عملاء جدد: 74
- عملاء متوقفون: 386

5. Profit Snapshot:
Show breakdown:
Total Sales, Product Costs, Delivery App Commissions, Private Delivery Costs, Discounts, Operating Costs, Estimated Net Profit.

6. Sales Channels Comparison Table:
Rows:
واتساب, تطبيقات التوصيل, داخل المطعم, مناديب خاصة.
Columns:
المبيعات, الطلبات, متوسط الطلب, التكاليف/العمولات, صافي الربح, التقييم.

7. Growth Opportunities:
Cards:
- استرجاع 386 عميلًا متوقفًا
- منتج عالي الربح لا يحصل على تسويق كافٍ
- يوم الاثنين أقل من متوسط المبيعات
- حي النرجس لديه أعلى متوسط قيمة طلب
- متوسط قيمة الطلب انخفض ويحتاج Combo Offer

8. Top Alerts:
Cards:
- انخفاض ربحية تطبيقات التوصيل
- نقص مخزون صدور الدجاج
- منتج يحقق مبيعات لكن هامشه ضعيف
- 23 عميل VIP توقفوا
- تأخير المناديب في فرع الرياض

9. Mini Charts:
Use simple mock charts for:
- Sales trend last 7 days
- Profit by channel
- Orders by area
- New vs returning customers

10. AI Assistant Drawer:
Include button "اسأل AI" and quick commands:
حلل اليوم، اقترح حملة، اكتب رسالة واتساب، ولّد عرض، اشرح انخفاض الربح، اعطني تقرير مختصر.

Design requirements:
- RTL Arabic
- Premium, modern SaaS dashboard
- Responsive
- Clean cards
- Clear hierarchy
- Investor-ready polish
- Use reusable components:
Sidebar, Header, KPICard, AIAdvisorCard, ProfitSnapshot, ChannelComparisonTable, OpportunityCard, AlertCard, ChartCard, AIAssistantDrawer.

Use realistic mock data.
Do not connect to backend.
Prepare code so data can later be replaced by API responses.
```

---

## 31. One-Line Screen Summary

**Main Dashboard هي شاشة القيادة التي تعرض الربح الحقيقي، مصادر المبيعات، فرص النمو، وتنبيه الذكاء الاصطناعي الذي يحول البيانات إلى حملة جاهزة لزيادة الطلبات.**

---

## 32. Next Recommended Screen

الشاشة التالية المقترحة:

# Screen 02 — AI Campaign Studio

لأنها تكمل أهم Flow في المنتج:

**Dashboard Recommendation → Generate Campaign → WhatsApp/Ad Execution**
