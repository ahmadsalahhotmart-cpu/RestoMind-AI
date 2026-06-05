# Screen 02 — AI Campaign Studio  
## استوديو الحملات الذكية للمطاعم

---

## 1. الهدف من الشاشة

هذه الشاشة هي **محرك النمو الأساسي** داخل الـ SaaS.

هدفها تحويل البيانات والتحليلات إلى حملة جاهزة للتنفيذ.

بدل ما صاحب المطعم أو مسؤول التسويق يفكر:

> أعمل عرض على أي منتج؟  
> أستهدف مين؟  
> أكتب الإعلان إزاي؟  
> أرسل إيه على واتساب؟  
> أختار أي منطقة؟  
> أعمل الخصم كام؟  
> هل العرض مربح ولا هيخسرني؟

النظام يجاوب عليه ويجهز له الحملة بالكامل.

---

## 2. وظيفة الشاشة في رحلة المنتج

هذه الشاشة تأتي بعد:

### Main Dashboard

حيث يرى المستخدم توصية مثل:

> شغّل حملة واتساب على العملاء المتوقفين لمنتج برجر اللحم المدخن.

ثم ينتقل إلى:

# AI Campaign Studio

ليجد الحملة جاهزة تقريبًا، ويستطيع تعديلها أو اعتمادها.

---

## 3. المستخدمون المستهدفون

### 1. صاحب المطعم

يريد حملة سريعة مفهومة بدون تفاصيل تسويقية معقدة.

### 2. مسؤول التسويق

يريد تعديل النصوص والجمهور والقنوات والميزانية.

### 3. مدير الفرع

يريد حملة لفرع معين أو منطقة معينة.

### 4. المستثمر في وضع Demo

يرى كيف يتحول التحليل إلى حملة جاهزة تزيد المبيعات.

---

## 4. الفكرة النفسية للشاشة

نريد أن يشعر المستخدم أن لديه:

## مدير تسويق ذكي داخل النظام

ليس مجرد أداة كتابة إعلانات.

الشاشة يجب أن تقول له:

> بناءً على بيانات مطعمك، هذه هي أفضل حملة اليوم، وهذا سبب اختيارها، وهذه الرسائل والإعلانات والتصاميم والجمهور والتوقيت جاهزة للتنفيذ.

---

## 5. الوعد داخل الشاشة

### الجملة الأساسية

**حوّل بيانات مطعمك إلى حملة جاهزة خلال دقائق.**

### جملة داعمة

**اختر الهدف، ودع الذكاء الاصطناعي يقترح العرض، الجمهور، الرسالة، الإعلان، والتصميم بناءً على المبيعات والعملاء والربحية.**

---

## 6. Layout العام للشاشة

تقسم الشاشة إلى 9 مناطق رئيسية:

1. **Top Header**
2. **Campaign Goal Selector**
3. **AI Recommended Campaign Card**
4. **Campaign Setup Panel**
5. **Offer Generator**
6. **Audience & Segments**
7. **Channels & Content Generator**
8. **Campaign Preview**
9. **Expected Results & Risk Score**

---

## 7. Top Header

### الهدف

يوضح للمستخدم أنه داخل استوديو إنشاء الحملات.

### العناصر

```text
AI Campaign Studio
استوديو الحملات الذكية
```

### عناصر التحكم

- اختيار الفرع
- اختيار الفترة المرجعية
- زر إنشاء حملة جديدة
- زر تحميل توصية من الداشبورد
- زر حفظ كمسودة
- زر اعتماد الحملة

### مثال

```text
الحملة الحالية:
استرجاع العملاء المتوقفين — برجر اللحم المدخن

الفرع:
كل الفروع

مصدر التوصية:
AI Daily Advisor

آخر تحديث للبيانات:
منذ 12 دقيقة
```

---

## 8. Campaign Goal Selector

### الهدف

أول خطوة في بناء الحملة: تحديد الهدف.

### الأهداف المقترحة

#### 1. زيادة الطلبات

```text
زيادة عدد الطلبات خلال فترة محددة.
```

#### 2. استرجاع العملاء المتوقفين

```text
إعادة العملاء الذين لم يطلبوا منذ فترة.
```

#### 3. رفع متوسط قيمة الطلب

```text
تشجيع العملاء على طلب Combo أو إضافات.
```

#### 4. تسويق منتج عالي الربح

```text
دفع منتج يحقق هامش ربح قوي.
```

#### 5. تحسين مبيعات يوم ضعيف

```text
تشغيل عرض مخصص ليوم مبيعاته منخفضة.
```

#### 6. استهداف منطقة قوية

```text
تشغيل حملة لمنطقة لديها طلبات أو متوسط إنفاق مرتفع.
```

#### 7. تقليل الاعتماد على تطبيقات التوصيل

```text
تحويل العملاء إلى واتساب أو قناة مباشرة.
```

#### 8. إطلاق منتج جديد

```text
تعريف العملاء بمنتج جديد في المنيو.
```

### UX مهم

الأهداف لا تظهر كقائمة مملة.  
تظهر كـ Cards ذكية.

كل Card يحتوي:

- اسم الهدف
- وصف قصير
- متى يستخدم؟
- مثال
- درجة توصية AI

مثال:

```text
استرجاع العملاء المتوقفين
386 عميل مناسب لهذه الحملة
درجة التوصية: عالية
```

---

## 9. AI Recommended Campaign Card

هذه أهم منطقة في الشاشة.

### الهدف

يعرض الحملة المقترحة تلقائيًا من النظام.

### مثال

```text
الحملة المقترحة من الذكاء الاصطناعي

استرجاع عملاء البرجر المتوقفين

السبب:
لديك 386 عميلًا لم يطلبوا خلال آخر 45 يومًا، وسبق لهم طلب منتجات برجر أو كومبو. منتج برجر اللحم المدخن يحقق هامش ربح 62٪، ويوم الاثنين أقل من متوسط المبيعات بنسبة 24٪.

القناة المقترحة:
واتساب + إعلان إعادة استهداف

الفترة المقترحة:
الاثنين من 6:00 م إلى 9:00 م

النتيجة المتوقعة:
92 طلبًا إضافيًا
مبيعات متوقعة: 8,900 ريال
صافي ربح متوقع: 4,800 ريال

درجة الثقة:
87٪
```

### أزرار الإجراءات

- استخدام هذه الحملة
- تعديل الحملة
- توليد اقتراح آخر
- عرض تحليل السبب

---

## 10. Campaign Setup Panel

### الهدف

ضبط بيانات الحملة الأساسية.

### الحقول

#### Campaign Name

```text
اسم الحملة:
استرجاع عملاء البرجر المتوقفين
```

#### Campaign Type

```text
نوع الحملة:
استرجاع عملاء
```

#### Branch

```text
الفروع:
كل الفروع / فرع الرياض / فرع جدة
```

#### Product

```text
المنتج:
برجر اللحم المدخن
```

#### Offer Type

خيارات:

- خصم نسبة
- خصم مبلغ
- كومبو
- توصيل مجاني
- منتج إضافي مجاني
- عرض لفترة محدودة
- عرض VIP
- بدون خصم — قيمة مضافة

#### Campaign Duration

```text
مدة الحملة:
3 ساعات / يوم واحد / 3 أيام / أسبوع
```

#### Campaign Timing

```text
الوقت:
6:00 م — 9:00 م
```

---

## 11. Offer Generator

### الهدف

إنشاء عرض مربح، وليس مجرد خصم.

هذه نقطة مهمة جدًا.

النظام لا يقول فقط:  
“اعمل خصم 20٪”.

بل يحلل:

- سعر المنتج
- تكلفة المنتج
- هامش الربح
- متوسط الطلب
- حساسية الخصم
- العملاء المستهدفين
- توقيت الحملة

ثم يقترح عرضًا آمنًا.

### العناصر

#### العرض المقترح

```text
عرض Smoke Combo

برجر اللحم المدخن + بطاطس كرسبي + مشروب
بسعر 49 ريال بدلًا من 59 ريال
متاح اليوم من 6 إلى 9 مساءً فقط
```

#### سبب اختيار العرض

```text
- يحافظ على هامش ربح جيد
- يرفع متوسط قيمة الطلب
- مناسب للعملاء الذين طلبوا برجر سابقًا
- محدود بزمن لزيادة الاستجابة
```

#### Profit Safety Score

```text
درجة أمان الربح:
82٪ — آمن
```

#### Margin Impact

```text
الهامش قبل العرض:
62٪

الهامش بعد العرض:
48٪

الحد الأدنى المقبول:
35٪
```

### بدائل عروض

النظام يعرض 3 بدائل:

#### Option A — عرض آمن

```text
Combo بسعر 49 ريال
هامش متوقع: 48٪
مناسب للربحية
```

#### Option B — عرض هجومي

```text
خصم 20٪ لفترة محدودة
هامش متوقع: 36٪
مناسب لزيادة الطلبات بسرعة
```

#### Option C — عرض بدون خصم

```text
هدية بطاطس مع الطلب
هامش متوقع: 52٪
مناسب لحماية الربح
```

---

## 12. Audience & Segments

### الهدف

اختيار الجمهور المناسب للحملة.

### الشرائح المقترحة

#### Segment 1: العملاء المتوقفون

```text
386 عميل
لم يطلبوا منذ أكثر من 45 يومًا
```

#### Segment 2: عملاء البرجر السابقون

```text
612 عميل
طلبوا منتجات برجر خلال آخر 120 يومًا
```

#### Segment 3: عملاء المناطق القوية

```text
248 عميل
من أحياء النرجس والياسمين
```

#### Segment 4: عملاء متوسط إنفاق مرتفع

```text
124 عميل
متوسط الطلب أعلى من 85 ريال
```

#### Segment 5: عملاء تطبيقات التوصيل المحتمل تحويلهم

```text
190 عميل
تم التعرف عليهم من قنوات غير مباشرة أو بيانات حملات سابقة
```

### AI Audience Recommendation

```text
نوصي باستهداف:
العملاء المتوقفين + عملاء البرجر السابقين في أحياء النرجس والياسمين.

السبب:
هذه الشريحة لديها أعلى احتمالية للرجوع، ومتوسط قيمة طلبها أعلى من المتوسط بنسبة 18٪.
```

---

## 13. Channels & Content Generator

### الهدف

توليد محتوى الحملة لكل قناة.

القنوات:

1. WhatsApp
2. Meta Ads
3. Snapchat Ads
4. Instagram Story
5. Instagram Post
6. SMS لاحقًا
7. Push Notification لاحقًا
8. Email لاحقًا

---

### 13.1 WhatsApp Message Generator

#### الرسالة المقترحة

```text
هلا بك 👋
اشتقنا لطلبك من برجر هاوس!

اليوم عندنا عرض خاص على Smoke Combo:
برجر اللحم المدخن + بطاطس كرسبي + مشروب
بسعر 49 ريال فقط بدل 59 ريال 🔥

العرض متاح اليوم من 6 إلى 9 مساءً فقط.
تحب نجهز لك الطلب؟
```

#### نسخ بديلة

##### نسخة مباشرة

```text
عرض اليوم من برجر هاوس 🔥
Smoke Combo بسعر 49 ريال بدل 59 ريال.
متاح من 6 إلى 9 مساءً فقط.
اطلب الآن عبر واتساب.
```

##### نسخة ودية

```text
وحشتنا طلباتك 😍
جهزنا لك عرض خاص اليوم على Smoke Combo من برجر هاوس.
برجر + بطاطس + مشروب بسعر 49 ريال فقط.
تبغى نجهزه لك؟
```

##### نسخة فاخرة

```text
استمتع اليوم بتجربة Smoke Combo من برجر هاوس:
برجر اللحم المدخن، بطاطس كرسبي، ومشروب بسعر خاص 49 ريال.
العرض متاح لفترة محدودة من 6 إلى 9 مساءً.
```

---

### 13.2 Meta Ad Copy Generator

#### Primary Text

```text
جرب Smoke Combo من برجر هاوس 🔥
برجر اللحم المدخن + بطاطس كرسبي + مشروب بسعر خاص 49 ريال بدل 59 ريال.

العرض متاح اليوم فقط من 6 إلى 9 مساءً.
اطلب الآن عبر واتساب وخله يوصل لك بسرعة.
```

#### Headline

```text
Smoke Combo بسعر خاص اليوم
```

#### Description

```text
عرض محدود من برجر هاوس — اطلب الآن
```

#### CTA

```text
راسلنا على واتساب
```

---

### 13.3 Snapchat Ad Copy

```text
جوعان؟ 🔥
Smoke Combo من برجر هاوس اليوم بسعر 49 ريال
برجر + بطاطس + مشروب
اطلبه الآن على واتساب
```

---

### 13.4 Instagram Story Text

```text
عرض اليوم 🔥
Smoke Combo
49 ريال فقط

من 6 إلى 9 مساءً
اطلب عبر واتساب
```

---

### 13.5 Social Post Caption

```text
للي يحبون طعم البرجر المدخن الحقيقي 🔥

عرض Smoke Combo اليوم في برجر هاوس:
برجر اللحم المدخن + بطاطس كرسبي + مشروب
بسعر 49 ريال بدل 59 ريال.

العرض متاح اليوم فقط من 6 إلى 9 مساءً.
راسلنا على واتساب وخلينا نجهز طلبك.
```

---

## 14. Creative Prompt Generator

### الهدف

توليد برومبتات جاهزة لصناعة صور وفيديوهات بالذكاء الاصطناعي.

### 14.1 Image Prompt — Offer Design

```text
Create a premium Saudi restaurant promotional design for a smoked beef burger combo offer. 
The design should feature a realistic juicy smoked beef burger, crispy fries, and a cold soft drink on a modern dark warm background with subtle smoke, appetizing lighting, and premium fast-food styling. 
Arabic text layout should include:
"عرض اليوم"
"Smoke Combo"
"برجر اللحم المدخن + بطاطس + مشروب"
"49 ريال فقط"
"من 6 إلى 9 مساءً"
"اطلب الآن عبر واتساب"
Use a modern Arabic typography style, strong visual hierarchy, appetizing food photography look, clean composition, premium restaurant advertising style, suitable for Instagram Story and Snapchat ads.
```

---

### 14.2 Image Prompt — Product Hero

```text
Ultra-realistic studio food photography of a smoked beef burger with melted cheese, grilled beef patty, fresh lettuce, tomato, glossy bun, crispy fries, and a soft drink. 
Warm dramatic lighting, subtle smoke, premium fast food commercial photography, shallow depth of field, clean modern restaurant background, appetizing and realistic, high detail, vertical 4:5 composition.
```

---

### 14.3 Video Prompt — Short Reel

```text
Create a 10-second cinematic vertical food ad for a smoked beef burger combo. 
Scene 1: close-up of smoked beef burger with steam and melted cheese.
Scene 2: crispy fries falling into a box.
Scene 3: cold drink with condensation.
Scene 4: full combo reveal on a premium dark warm background.
Scene 5: Arabic offer text appears: "Smoke Combo — 49 ريال فقط — من 6 إلى 9 مساءً".
Style: premium Saudi fast-food ad, cinematic lighting, realistic food motion, appetizing, high contrast, smooth camera movement, social media ready.
```

---

### 14.4 Design Direction Notes

```text
Visual style:
- Premium fast food
- Warm dark background
- Realistic food
- Strong appetite appeal
- Smoke and grilled feeling
- Saudi/GCC market taste
- Modern Arabic typography
- Clear CTA
- Minimal but strong composition
```

---

## 15. Campaign Preview

### الهدف

عرض الحملة كما ستظهر قبل التنفيذ.

### Preview Tabs

- WhatsApp
- Meta Ad
- Snapchat
- Instagram Story
- Instagram Post
- Design Prompt
- Video Prompt

### WhatsApp Preview

يشبه شاشة محادثة واتساب.

يعرض:

- اسم المطعم
- الرسالة
- زر طلب الآن
- رابط المنيو
- وقت الإرسال

### Meta Ad Preview

يعرض:

- صورة الحملة
- Primary Text
- Headline
- CTA
- رابط واتساب

### Snapchat Preview

يعرض نسخة ستوري عمودية.

---

## 16. Expected Results & Risk Score

### الهدف

توضيح توقعات الحملة قبل التنفيذ.

### مؤشرات متوقعة

```text
الجمهور المستهدف: 386 عميل
معدل الرد المتوقع: 18٪
عدد الطلبات المتوقع: 92 طلب
متوسط قيمة الطلب المتوقع: 96 ريال
المبيعات المتوقعة: 8,900 ريال
صافي الربح المتوقع: 4,800 ريال
تكلفة الحملة المتوقعة: 350 ريال
ROAS المتوقع: 12.7x
درجة أمان الربح: 82٪
درجة الثقة: 87٪
```

### Risk Analysis

#### Low Risk

```text
العرض يحافظ على هامش ربح أعلى من الحد الأدنى.
```

#### Medium Risk

```text
إذا زادت تكلفة التوصيل عن المتوسط، قد ينخفض الربح.
```

#### Recommendation

```text
ننصح بتفعيل العرض لمدة 3 ساعات فقط ومراقبة الطلبات أول ساعة.
```

---

## 17. AI Explanation Panel

### الهدف

شفافية الذكاء الاصطناعي.

صاحب المطعم يجب أن يعرف لماذا اقترح النظام هذه الحملة.

### محتوى اللوحة

```text
لماذا اقترحنا هذه الحملة؟

1. يوم الاثنين هو أضعف يوم مبيعات خلال آخر 8 أسابيع.
2. برجر اللحم المدخن لديه أعلى هامش ربح بين منتجات البرجر.
3. العملاء المستهدفون سبق لهم شراء منتجات مشابهة.
4. أحياء النرجس والياسمين تحقق متوسط طلب أعلى من باقي المناطق.
5. حملة واتساب أقل تكلفة من الإعلانات الممولة لهذه الشريحة.
6. العرض المقترح يحافظ على هامش ربح آمن.
```

---

## 18. Campaign Actions

### الأزرار النهائية

#### Primary Action

```text
اعتماد الحملة
```

#### Secondary Actions

```text
حفظ كمسودة
تعديل العرض
تغيير الجمهور
توليد نسخة أخرى
تصدير الحملة
إرسال للمراجعة
```

#### Advanced Actions

```text
إنشاء تصميم
إنشاء فيديو
إرسال واتساب
إنشاء إعلان Meta
جدولة الحملة
```

---

## 19. Campaign Status

بعد إنشاء الحملة، تظهر حالات:

- Draft
- Ready for Review
- Approved
- Scheduled
- Running
- Paused
- Completed
- Failed

بالعربي:

- مسودة
- جاهزة للمراجعة
- معتمدة
- مجدولة
- نشطة
- متوقفة
- مكتملة
- فشلت

---

## 20. Empty State

لو لا توجد بيانات كافية:

```text
لا توجد بيانات كافية لتوليد حملة دقيقة.
ارفع بيانات المبيعات والعملاء أو اختر إنشاء حملة يدوية.
```

### إجراءات

- رفع بيانات المبيعات
- إضافة العملاء
- اختيار منتج يدويًا
- استخدام بيانات تجريبية
- إنشاء حملة عامة

---

## 21. Loading State

أثناء توليد الحملة:

```text
نحلل بيانات العملاء...
نراجع هامش ربح المنتجات...
نحدد أفضل جمهور...
نقترح العرض الأنسب...
نكتب رسائل واتساب...
نجهز نصوص الإعلان...
نحسب توقعات النتائج...
```

---

## 22. Error State

إذا فشل التوليد:

```text
تعذر توليد الحملة الآن.
يمكنك إعادة المحاولة أو إنشاء حملة يدويًا.
```

### أسباب محتملة

- نقص بيانات المنتج
- لا توجد تكلفة منتج
- لا توجد شريحة عملاء
- فشل اتصال AI
- فشل تحميل بيانات الحملة

---

## 23. Microcopy مهم

### بجانب Profit Safety Score

```text
تقيس هذه الدرجة مدى أمان العرض على هامش الربح المتوقع.
```

### بجانب Expected Results

```text
الأرقام تقديرية بناءً على بيانات الحملات السابقة وسلوك العملاء.
```

### بجانب AI Recommendation

```text
يمكنك تعديل أي جزء من الحملة قبل اعتمادها.
```

### بجانب Audience

```text
اختيار الجمهور الصحيح أهم من زيادة عدد المستهدفين.
```

---

## 24. UX Rules للشاشة

### Rule 1: لا تجعل المستخدم يبدأ من الصفر

يجب أن يجد اقتراحات جاهزة.

### Rule 2: كل Campaign لها سبب

لا تعرض حملة بدون “لماذا”.

### Rule 3: لا تجعل الخصم هو الحل الوحيد

قد يكون الحل:

- Combo
- هدية
- قيمة مضافة
- توقيت محدود
- استرجاع
- توصيل مجاني
- رفع متوسط الطلب

### Rule 4: اربط كل حملة بالربح

لا تعرض مبيعات متوقعة فقط.  
اعرض صافي ربح متوقع.

### Rule 5: اجعل النصوص قابلة للتعديل

المستخدم قد يريد تغيير اللهجة أو الأسلوب.

### Rule 6: اجعل التصميم والفيديو جزءًا من الحملة

لأن المنتج يعتمد على AI في صناعة الكرييتف.

---

## 25. UI/Visual Direction

### الإحساس المطلوب

الشاشة يجب أن تشبه:

```text
غرفة تحكم تسويقية ذكية
```

وليس:

```text
نموذج إنشاء إعلان تقليدي
```

### الأسلوب

- Premium SaaS
- Cards منظمة
- Step-by-step flow
- AI Recommendation بارز
- Preview واضح
- نتائج متوقعة بجانب الحملة
- Arabic RTL
- Clean but powerful

---

## 26. Suggested Layout Structure

### Desktop Layout

#### العمود الأيمن

- Campaign Goal
- Setup
- Audience
- Channels

#### المنتصف

- AI Recommended Campaign
- Offer Generator
- Content Generator

#### العمود الأيسر

- Campaign Preview
- Expected Results
- Risk Score

أو حسب RTL يمكن عكس الترتيب بصريًا بما يناسب التصميم.

---

## 27. بيانات تجريبية للشاشة

### Campaign

```text
اسم الحملة:
استرجاع عملاء البرجر المتوقفين
```

### Product

```text
برجر اللحم المدخن
```

### Offer

```text
Smoke Combo
برجر اللحم المدخن + بطاطس كرسبي + مشروب
49 ريال بدل 59 ريال
```

### Audience

```text
386 عميل متوقف
```

### Areas

```text
النرجس — الياسمين
```

### Channel

```text
واتساب + Meta Retargeting
```

### Timing

```text
الاثنين — 6:00 م إلى 9:00 م
```

### Expected Results

```text
92 طلب إضافي
8,900 ريال مبيعات
4,800 ريال صافي ربح
ROAS متوقع: 12.7x
ثقة AI: 87٪
```

---

## 28. Flow من Dashboard إلى Campaign Studio

### Step 1

المستخدم يرى توصية في Dashboard:

```text
شغّل حملة واتساب على العملاء المتوقفين.
```

### Step 2

يضغط:

```text
إنشاء الحملة الآن
```

### Step 3

يفتح AI Campaign Studio والحملة جاهزة مسبقًا.

### Step 4

المستخدم يراجع:

- العرض
- الجمهور
- الرسالة
- الإعلان
- التصميم
- النتائج المتوقعة

### Step 5

يضغط:

```text
اعتماد الحملة
```

### Step 6

النظام يحفظ الحملة أو يرسلها للتنفيذ حسب التكاملات المتاحة.

---

## 29. Backend Logic المطلوب

### Campaign Recommendation Score

```text
Campaign Score =
Dormant Customers Count
+ Product Margin Score
+ Weak Day Factor
+ Area Performance Score
+ Historical Purchase Match
+ Channel Cost Efficiency
```

### Profit Safety Score

```text
Profit Safety Score =
Expected Margin After Offer
- Minimum Acceptable Margin
+ Average Order Value Impact
- Delivery Cost Risk
```

### Expected Revenue

```text
Expected Revenue =
Target Audience Count
× Expected Conversion Rate
× Expected Average Order Value
```

### Expected Profit

```text
Expected Profit =
Expected Revenue
- Product Costs
- Campaign Cost
- Delivery Cost
- Discount Cost
```

### Audience Match

```text
Audience Match =
Past Product Purchases
+ Location Relevance
+ Recency Score
+ Spending Score
+ Engagement Score
```

---

## 30. Components Needed

### UI Components

- CampaignGoalCard
- AIRecommendedCampaignCard
- CampaignSetupForm
- OfferOptionCard
- ProfitSafetyBadge
- AudienceSegmentCard
- ChannelSelector
- ContentGeneratorTabs
- WhatsAppPreview
- AdPreview
- CreativePromptBox
- ExpectedResultsPanel
- RiskScorePanel
- AIExplanationPanel
- CampaignActionBar

---

## 31. Permissions

### Owner

يمكنه:

- إنشاء حملة
- اعتماد حملة
- تعديل الميزانية
- تشغيل/إيقاف الحملة
- رؤية الربح المتوقع

### Marketing Manager

يمكنه:

- إنشاء حملة
- تعديل المحتوى
- اختيار الجمهور
- إرسال للمراجعة

لكن قد يحتاج موافقة صاحب المطعم على التنفيذ.

### Branch Manager

يمكنه:

- إنشاء حملة لفرعه
- رؤية نتائج فرعه
- إرسال للمراجعة

### Accountant

يرى:

- الربح المتوقع
- تأثير الخصم
- تكلفة الحملة

ولا يعدل المحتوى التسويقي إلا بصلاحية.

---

## 32. Investor Demo Notes

هذه الشاشة مهمة جدًا للمستثمر لأنها تثبت أن المنتج:

- ليس مجرد Dashboard
- ليس مجرد ChatGPT داخل تطبيق
- ليس فقط CRM
- بل يحول البيانات إلى حملة جاهزة للبيع

### لحظة الإبهار

أظهر للمستثمر:

1. AI اختار منتجًا عالي الربح.
2. اختار عملاء مناسبين.
3. اختار توقيتًا ضعيفًا يحتاج تنشيط.
4. حسب الربح المتوقع.
5. كتب رسائل واتساب وإعلانات.
6. ولّد برومبت صورة وفيديو.
7. جهز Preview للحملة.
8. أعطى Risk Score.

هذه هي القيمة.

---

## 33. Prompt جاهز لتصميم الشاشة في Claude / UI Tool

```text
You are a world-class SaaS product designer and UI/UX expert designing an Arabic RTL AI-powered restaurant operating system for the Saudi/GCC market.

Design the "AI Campaign Studio" screen for a premium restaurant SaaS platform.

The purpose of this screen:
Turn restaurant data and AI insights into a complete ready-to-launch marketing campaign. The screen should help restaurant owners and marketing managers generate offers, WhatsApp messages, ad copy, creative prompts, audience segments, timing, expected results, and profit safety analysis.

Product context:
The SaaS helps restaurants understand real profit, compare sales channels, own customer data, reduce dependency on delivery apps, and increase orders using AI-generated WhatsApp and ad campaigns based on restaurant data.

Screen sections:
1. Top header:
- Title: AI Campaign Studio / استوديو الحملات الذكية
- Restaurant: برجر هاوس
- Branch selector
- Data updated status
- Buttons: Create New Campaign, Load Dashboard Recommendation, Save Draft, Approve Campaign

2. Campaign Goal Selector:
Cards for:
- Increase Orders
- Win Back Dormant Customers
- Increase Average Order Value
- Promote High-Margin Product
- Improve Weak Day Sales
- Target Strong Area
- Reduce Delivery App Dependency
- Launch New Product

3. AI Recommended Campaign Card:
Show a recommended campaign:
"استرجاع عملاء البرجر المتوقفين"
Include:
- Reasoning
- Product: برجر اللحم المدخن
- Audience: 386 dormant customers
- Channel: WhatsApp + Meta Retargeting
- Time: Monday 6 PM - 9 PM
- Expected orders: 92
- Expected revenue: 8,900 SAR
- Expected net profit: 4,800 SAR
- AI confidence: 87%
Buttons:
Use Campaign, Edit, Generate Another, View Reasoning

4. Campaign Setup Panel:
Fields:
- Campaign name
- Campaign type
- Branch
- Product
- Offer type
- Duration
- Timing

5. Offer Generator:
Show suggested offer:
Smoke Combo:
برجر اللحم المدخن + بطاطس كرسبي + مشروب
49 ريال بدل 59 ريال
Include:
- Profit Safety Score: 82%
- Margin before: 62%
- Margin after: 48%
- Offer alternatives:
Safe Combo, Aggressive Discount, No-Discount Value Add

6. Audience & Segments:
Cards:
- Dormant customers: 386
- Past burger buyers: 612
- Strong area customers: 248
- High AOV customers: 124
- Delivery app conversion potential: 190
Include AI audience recommendation.

7. Channels & Content Generator:
Tabs:
- WhatsApp
- Meta Ads
- Snapchat
- Instagram Story
- Instagram Post
- Creative Prompt
- Video Prompt
Show generated Arabic content for each channel.

8. Campaign Preview:
Preview WhatsApp message, Meta ad, Snapchat story, Instagram post.

9. Expected Results & Risk Score:
Show:
- Target audience: 386
- Expected response rate: 18%
- Expected orders: 92
- Expected AOV: 96 SAR
- Expected sales: 8,900 SAR
- Expected profit: 4,800 SAR
- Estimated campaign cost: 350 SAR
- Expected ROAS: 12.7x
- Profit safety: 82%
- AI confidence: 87%

10. AI Explanation Panel:
Explain why this campaign was recommended.

UI requirements:
- Arabic RTL
- Premium SaaS dashboard
- Investor-ready polish
- Step-by-step but not boring
- Clear campaign preview
- Strong AI recommendation card
- Clean cards, tabs, badges, side panels
- Focus on profit, not just sales
- Make AI feel like a smart marketing strategist, not a chatbot
```

---

## 34. Prompt جاهز للبرمجة في Cursor / Claude Code

```text
Build a production-ready Arabic RTL "AI Campaign Studio" page for an AI-powered restaurant SaaS platform called RestoMind AI.

Tech assumptions:
- React / Next.js
- Tailwind CSS
- Component-based architecture
- Mock data only for now
- No backend integration yet
- RTL Arabic layout
- Clean responsive dashboard UI

Page goal:
The page helps restaurant owners and marketing managers turn restaurant data into a ready-to-launch marketing campaign using AI. It should generate offers, WhatsApp messages, ad copy, creative prompts, audience segments, campaign previews, expected results, and profit safety analysis.

Required sections:

1. Sidebar navigation:
Dashboard, Sales & Profit, Orders, Products, Customers, WhatsApp Hub, AI Campaign Studio, Ads & Social, Inventory, Delivery, Employees, Reports, Integrations, Settings.

2. Top Header:
- Title: استوديو الحملات الذكية
- Subtitle: حوّل بيانات مطعمك إلى حملة جاهزة خلال دقائق
- Restaurant: برجر هاوس
- Branch selector
- Data status
- Buttons: حملة جديدة، تحميل توصية الداشبورد، حفظ كمسودة، اعتماد الحملة

3. Campaign Goal Selector:
Create goal cards:
- زيادة الطلبات
- استرجاع العملاء المتوقفين
- رفع متوسط قيمة الطلب
- تسويق منتج عالي الربح
- تحسين مبيعات يوم ضعيف
- استهداف منطقة قوية
- تقليل الاعتماد على تطبيقات التوصيل
- إطلاق منتج جديد
Each card should include title, short description, AI recommendation level.

4. AI Recommended Campaign Card:
Campaign:
- Name: استرجاع عملاء البرجر المتوقفين
- Product: برجر اللحم المدخن
- Audience: 386 عميل متوقف
- Channel: واتساب + إعلان إعادة استهداف
- Timing: الاثنين 6:00 م — 9:00 م
- Expected orders: 92
- Expected sales: 8,900 ريال
- Expected net profit: 4,800 ريال
- AI confidence: 87%
Include reasoning bullets and action buttons.

5. Campaign Setup Panel:
Fields:
- اسم الحملة
- نوع الحملة
- الفرع
- المنتج
- نوع العرض
- مدة الحملة
- وقت الحملة

6. Offer Generator:
Suggested offer:
Smoke Combo:
برجر اللحم المدخن + بطاطس كرسبي + مشروب
49 ريال بدل 59 ريال
Include:
- Profit safety score: 82%
- Margin before: 62%
- Margin after: 48%
- Minimum acceptable margin: 35%
Offer alternatives:
- عرض آمن
- عرض هجومي
- عرض بدون خصم

7. Audience Segments:
Cards:
- العملاء المتوقفون: 386
- عملاء البرجر السابقون: 612
- عملاء المناطق القوية: 248
- عملاء متوسط إنفاق مرتفع: 124
- عملاء يمكن تحويلهم من تطبيقات التوصيل: 190

8. Content Generator Tabs:
Tabs:
- واتساب
- Meta Ads
- Snapchat
- Instagram Story
- Instagram Post
- برومبت صورة
- برومبت فيديو
Show generated Arabic copy and prompt text in each tab.

9. Campaign Preview:
Create preview cards:
- WhatsApp message preview
- Meta ad preview
- Snapchat story preview
- Instagram post preview

10. Expected Results Panel:
Show:
- الجمهور المستهدف: 386
- معدل الرد المتوقع: 18%
- الطلبات المتوقعة: 92
- متوسط قيمة الطلب: 96 ريال
- المبيعات المتوقعة: 8,900 ريال
- صافي الربح المتوقع: 4,800 ريال
- تكلفة الحملة المتوقعة: 350 ريال
- ROAS المتوقع: 12.7x
- درجة أمان الربح: 82%
- درجة ثقة AI: 87%

11. AI Explanation Panel:
Explain why the campaign was recommended:
- Monday is weak day
- Product has high margin
- Customers bought similar products before
- Target areas have high AOV
- WhatsApp is low cost for this segment
- Offer maintains healthy margin

12. Campaign Action Bar:
Buttons:
- اعتماد الحملة
- حفظ كمسودة
- تعديل العرض
- تغيير الجمهور
- توليد نسخة أخرى
- تصدير الحملة

Design requirements:
- Premium Arabic RTL SaaS interface
- Clean cards and panels
- Responsive desktop-first layout
- Strong visual hierarchy
- Highlight AI recommendation
- Keep data mock-driven and easy to replace with API later
- Create reusable components:
Sidebar, Header, CampaignGoalCard, AIRecommendedCampaignCard, CampaignSetupPanel, OfferGenerator, AudienceSegmentCard, ContentTabs, CampaignPreview, ExpectedResultsPanel, AIExplanationPanel, CampaignActionBar.
```

---

## 35. ملخص الشاشة في سطر واحد

**AI Campaign Studio هي الشاشة التي تحول بيانات المطعم وتوصيات الذكاء الاصطناعي إلى حملة واتساب/إعلانات كاملة، مع عرض مربح، جمهور مناسب، محتوى جاهز، تصميم مقترح، وتوقعات مالية قبل التنفيذ.**
