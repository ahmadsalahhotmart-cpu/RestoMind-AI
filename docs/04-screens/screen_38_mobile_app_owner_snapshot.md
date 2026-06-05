# Screen 38 — Mobile App / Owner Snapshot  
## شاشة الجوال المختصرة لصاحب المطعم

---

## 1. الهدف من الشاشة

هذه الشاشة هي النسخة المختصرة والسريعة لصاحب المطعم على الجوال.

هدفها أن يستطيع صاحب المطعم خلال أقل من دقيقة أن يعرف:

> مبيعات اليوم  
> عدد الطلبات  
> حالة الفروع  
> المشاكل الحرجة  
> الطلبات المتأخرة  
> أداء الحملات  
> ملخص AI اليومي  
> التنبيهات المهمة  
> صافي الربح التقديري  
> أفضل منتج اليوم  
> أسوأ قناة أداء  
> الإجراءات السريعة المطلوبة  

هذه الشاشة ليست نسخة مصغرة من الداشبورد فقط، بل هي:

# **Owner Daily Command Snapshot**

أي لقطة يومية تنفيذية لصاحب المطعم.

---

## 2. لماذا هذه الشاشة مهمة؟

صاحب المطعم لا يجلس دائمًا أمام اللابتوب.

هو يريد من الجوال:

- يفتح التطبيق صباحًا.
- يرى المبيعات.
- يرى هل في مشكلة.
- يعرف أي فرع متأخر.
- يتابع الكاش.
- يعرف هل الحملة شغالة.
- يضغط إجراء سريع.
- يأخذ قرار.

لذلك الجوال لا يجب أن يعرض كل التفاصيل.

بل يعرض:

```text
المهم الآن
الخطر الآن
الفرصة الآن
الإجراء الآن
```

---

## 3. المستخدمون المستهدفون

### 1. Owner / صاحب المطعم

يريد متابعة شاملة وسريعة.

### 2. General Manager

يريد متابعة الفروع والطلبات والمشاكل.

### 3. Investor / Partner

قد يرى Snapshot محدود للأداء.

### 4. Operations Manager

يريد معرفة المشاكل التشغيلية السريعة.

### 5. Marketing Manager

يرى مختصر الحملات والتنبيهات.

---

## 4. الفكرة النفسية للشاشة

الجوال يجب أن يجاوب على 4 أسئلة:

```text
هل اليوم جيد؟
أين المشكلة؟
ما الفرصة؟
ماذا أفعل الآن؟
```

لا نعرض لصاحب المطعم 20 جدول.

نعرض له:

- كروت قوية.
- تنبيهات واضحة.
- ملخص AI.
- أزرار إجراء.
- مقارنة بسيطة مع أمس أو الأسبوع الماضي.

---

## 5. الوعد داخل الشاشة

### الجملة الأساسية

**تابع مطعمك من الجوال في أقل من دقيقة.**

### جملة داعمة

**اعرف مبيعات اليوم، الطلبات، الفروع، التنبيهات، الحملات، وتوصيات AI من شاشة مختصرة مصممة لصاحب القرار.**

---

## 6. Layout العام للشاشة

تقسم الشاشة إلى 12 منطقة رئيسية:

1. **Mobile Header**
2. **Today Snapshot Cards**
3. **AI Daily Brief**
4. **Critical Alerts**
5. **Live Orders Summary**
6. **Branches Status**
7. **Sales & Profit Mini Chart**
8. **Campaign Performance Snapshot**
9. **Top Products**
10. **Quick Actions**
11. **Notifications Feed**
12. **Bottom Navigation**

---

## 7. Mobile Header

### الهدف

إعطاء سياق سريع جدًا.

## Header Example

```text
برجر هاوس

اليوم: الاثنين، 1 يونيو
آخر تحديث: منذ دقيقتين
```

## Header Elements

- اسم المطعم.
- اختيار الفرع أو كل الفروع.
- صورة / شعار صغير.
- زر الإشعارات.
- زر AI Brief.
- حالة النظام.
- آخر تحديث.

## Branch Selector

```text
كل الفروع
الرياض — النرجس
جدة — السلامة
الدمام — الشاطئ
```

## Status Badge

```text
النظام يعمل
```

أو:

```text
يوجد تنبيه مهم
```

---

## 8. Today Snapshot Cards

### الهدف

أهم أرقام اليوم في أول شاشة.

## Cards

### Sales Today

```text
مبيعات اليوم
18,420 ريال
+12٪ عن أمس
```

### Orders Today

```text
طلبات اليوم
348 طلب
+8٪
```

### Estimated Profit

```text
ربح تقديري
5,840 ريال
هامش 31.7٪
```

### Average Order Value

```text
متوسط الطلب
52.9 ريال
+4٪
```

### Direct Orders

```text
طلبات مباشرة
112
32٪ من الطلبات
```

### WhatsApp Orders

```text
طلبات واتساب
84
تحويل 38٪
```

## Mobile Rule

في الجوال نعرض أولًا 4 كروت فقط، والباقي أفقيًا Swipe.

---

## 9. AI Daily Brief

### الهدف

ملخص ذكي يومي بدل قراءة تقارير طويلة.

## AI Brief Card

```text
ملخص AI اليوم

الأداء جيد حتى الآن.
المبيعات أعلى من أمس بـ 12٪، لكن فرع جدة لديه تأخير متوسط 9 دقائق في التحضير.

أفضل فرصة:
تشغيل عرض سريع على Smoke Combo من 7م إلى 11م لأنه أعلى منتج ربحًا هذا الأسبوع.

إجراء مقترح:
إرسال رسالة واتساب للعملاء غير النشطين خلال آخر 45 يوم.
```

## AI Brief Sections

- حالة اليوم.
- أكبر فرصة.
- أكبر خطر.
- إجراء مقترح.
- تنبيه تشغيل.
- توقع نهاية اليوم.

## Forecast Example

```text
توقع نهاية اليوم:
قد تصل المبيعات إلى 42,000 ريال إذا استمر نفس المعدل.
```

## Actions

- نفّذ التوصية.
- اعرض التفاصيل.
- تجاهل اليوم.
- ذكّرني لاحقًا.
- أرسل لفريق التسويق.

---

## 10. Critical Alerts

### الهدف

إظهار المشاكل التي تحتاج قرار.

## Alert Types

- فرع متأخر.
- طلبات متراكمة.
- مخزون منخفض.
- حملة تخسر.
- فشل دفع.
- واتساب لا يعمل.
- طلب كبير ملغي.
- مندوب متأخر.
- Refund عالي.
- شكوى عميل VIP.
- منتج نفد من المخزون.
- AI Cost مرتفع.

## Alert Card Example

```text
تنبيه عالي

فرع جدة متأخر في التحضير
12 طلب متأخر
متوسط التأخير: 9 دقائق

[اتصل بالمدير] [اعرض الطلبات]
```

## Another Example

```text
مخزون منخفض

بطاطس مجمدة تكفي تقريبًا 6 ساعات فقط.
[افتح المخزون] [أنشئ طلب شراء]
```

## Alert Priorities

- حرج.
- عالي.
- متوسط.
- منخفض.

---

## 11. Live Orders Summary

### الهدف

متابعة الطلبات الحالية بدون تفاصيل كثيرة.

## Summary Cards

```text
طلبات نشطة
42
```

```text
في المطبخ
18
```

```text
جاهزة للتوصيل
9
```

```text
مع المندوب
11
```

```text
متأخرة
4
```

## Mini Funnel

```text
جديد → في التحضير → جاهز → مع المندوب → تم التسليم
```

## Order Alert Example

```text
4 طلبات متأخرة تحتاج متابعة
```

## Actions

- عرض الطلبات.
- عرض المتأخرة فقط.
- الاتصال بمدير الفرع.
- فتح KDS.
- فتح التوصيل.

---

## 12. Branches Status

### الهدف

حالة الفروع في لمحة.

## Branch Cards

### الرياض — النرجس

```text
مبيعات: 8,900 ريال
طلبات: 162
الحالة: جيد
التأخير: 2 د
```

### جدة — السلامة

```text
مبيعات: 5,400 ريال
طلبات: 104
الحالة: يحتاج متابعة
التأخير: 9 د
```

### الدمام — الشاطئ

```text
مبيعات: 4,120 ريال
طلبات: 82
الحالة: مستقر
التأخير: 4 د
```

## Branch Status Types

- ممتاز.
- جيد.
- مستقر.
- يحتاج متابعة.
- خطر.
- مغلق.

## Branch Actions

- فتح تفاصيل الفرع.
- الاتصال بالمدير.
- عرض الطلبات.
- عرض المخزون.
- عرض الموظفين.
- إرسال تنبيه للفرع.

---

## 13. Sales & Profit Mini Chart

### الهدف

عرض ترند سريع وليس تحليل عميق.

## Chart Types

- مبيعات اليوم بالساعة.
- مقارنة أمس.
- مقارنة نفس اليوم الأسبوع الماضي.
- ربح تقديري.
- الطلبات حسب القناة.

## Example

```text
المبيعات بالساعة
12م — 2م: منخفض
2م — 6م: مستقر
6م — 9م: مرتفع
```

## Insight Under Chart

```text
الذروة بدأت أبكر من المعتاد اليوم بـ 40 دقيقة.
```

## Actions

- عرض التقرير الكامل.
- مقارنة الفروع.
- عرض القنوات.
- تصدير مختصر.

---

## 14. Campaign Performance Snapshot

### الهدف

مختصر الحملات من الجوال.

## Campaign Cards

### Active Campaign

```text
Smoke Combo Weekend

الإنفاق:
480 ريال

المبيعات:
3,940 ريال

ROAS:
8.2x

Profit ROAS:
3.1x

الحالة:
جيد
```

### Weak Campaign

```text
Lunch Offer

الإنفاق:
320 ريال

المبيعات:
740 ريال

الحالة:
يحتاج تحسين

AI يقترح إيقاف الإعلان أو تغيير الكريتف.
```

## Actions

- إيقاف حملة.
- زيادة الميزانية.
- عرض التفاصيل.
- إنشاء Variation.
- إرسال لفريق التسويق.
- فتح Campaign Studio.

## Safety Rule

الإجراءات الكبيرة مثل إيقاف حملة أو زيادة ميزانية تحتاج تأكيد.

---

## 15. Top Products

### الهدف

معرفة المنتجات الأفضل والأسوأ بسرعة.

## Top Products Today

| المنتج | الطلبات | المبيعات | الربح |
|---|---:|---:|---:|
| Smoke Combo | 82 | 4,838 | 2,516 |
| Chicken Burger | 64 | 2,048 | 910 |
| Family Box | 21 | 2,079 | 840 |

## Low Performing Products

```text
Crispy Wrap
طلبات قليلة اليوم: 6 فقط
AI يقترح إضافته كـ Upsell مع Combo.
```

## Product Insight

```text
Smoke Combo هو الأعلى ربحًا اليوم ويمثل 27٪ من ربح اليوم.
```

## Actions

- اعمل عرض.
- أرسل واتساب.
- أنشئ كريتف.
- أضف Upsell.
- عرض تفاصيل المنتج.

---

## 16. Quick Actions

### الهدف

تنفيذ قرارات سريعة من الجوال.

## Owner Quick Actions

```text
إرسال تنبيه للفروع
تشغيل عرض سريع
إيقاف حملة
زيادة ميزانية حملة
إرسال واتساب للعملاء
إنشاء تذكرة دعم
الاتصال بمدير فرع
عرض الطلبات المتأخرة
إنشاء أمر شراء
فتح تقرير اليوم
```

## Quick Action Example

### تشغيل عرض سريع

```text
اختر المنتج:
Smoke Combo

مدة العرض:
4 ساعات

القناة:
واتساب + صفحة الطلب

موافقة:
مطلوبة قبل الإرسال
```

## Quick Action Confirmation

```text
هل تريد تشغيل العرض الآن؟
سيتم إرسال الرسالة إلى 1,240 عميل مؤهل.
```

---

## 17. Notifications Feed

### الهدف

تجميع التنبيهات المهمة.

## Notification Types

- طلب متأخر.
- فرع يحتاج متابعة.
- حملة وصلت حد الإنفاق.
- مخزون منخفض.
- مراجعة عميل سلبية.
- فشل دفع.
- تذكرة دعم.
- AI Recommendation.
- Daily Summary.
- Weekly Report Ready.

## Feed Example

```text
منذ 5 دقائق
فرع جدة لديه 4 طلبات متأخرة.

منذ 12 دقيقة
AI يقترح حملة على Smoke Combo الليلة.

منذ 25 دقيقة
مخزون البطاطس منخفض في فرع الرياض.

منذ 40 دقيقة
حملة Lunch Offer تحقق ROAS منخفض.
```

## Actions Per Notification

- فتح.
- تعليم كمقروء.
- تجاهل.
- تنفيذ.
- إرسال لشخص.
- إنشاء مهمة.

---

## 18. Push Notifications

### الهدف

إشعارات الجوال المهمة خارج التطبيق.

## Push Types

### Critical

- النظام لا يستقبل طلبات.
- الدفع لا يعمل.
- واتساب متوقف.
- فرع متأخر جدًا.
- حملة تخسر بسرعة.

### Important

- مخزون منخفض.
- تذكرة دعم تحتاج رد.
- طلب VIP ملغي.
- AI Recommendation.

### Summary

- ملخص صباحي.
- ملخص نهاية اليوم.
- تقرير أسبوعي.
- إنجاز هدف مبيعات.

## Push Example

```text
تنبيه مهم من برجر هاوس
فرع جدة لديه 12 طلبًا متأخرًا ومتوسط التأخير 9 دقائق.
```

## Notification Settings

- تشغيل / إيقاف.
- حسب الفرع.
- حسب الأولوية.
- حسب الوقت.
- عدم الإزعاج.
- ملخص بدل تنبيهات كثيرة.

---

## 19. Bottom Navigation

### الهدف

تنقل بسيط للجوال.

## Tabs

1. الرئيسية
2. الطلبات
3. التنبيهات
4. AI
5. المزيد

## More Menu

- الفروع.
- الحملات.
- التقارير.
- العملاء.
- المخزون.
- الدعم.
- الإعدادات.

## Rule

لا نضع كل النظام في Bottom Nav. فقط ما يحتاجه صاحب المطعم يوميًا.

---

## 20. Owner Mobile Detail Screens

### الهدف

فتح تفاصيل مختصرة عند الضغط.

## Detail Screens

### Sales Detail

- مبيعات اليوم.
- مقارنة أمس.
- حسب الفرع.
- حسب القناة.
- أفضل ساعة.

### Orders Detail

- الطلبات النشطة.
- المتأخرة.
- المكتملة.
- الملغاة.
- حسب الفرع.

### Alert Detail

- سبب التنبيه.
- البيانات المرتبطة.
- الإجراء المقترح.
- المسؤول المقترح.

### AI Detail

- ملخص اليوم.
- التوصيات.
- السبب.
- الأثر المتوقع.
- الإجراء.

### Campaign Detail

- الإنفاق.
- المبيعات.
- ROAS.
- الربح.
- الكريتف.
- التوصيات.

---

## 21. Mobile Permissions

### الهدف

تحديد ما يظهر لكل مستخدم على الجوال.

## Owner

يرى كل شيء.

## General Manager

يرى التشغيل والفروع والطلبات، وقد لا يرى تفاصيل الربح.

## Marketing Manager

يرى الحملات وAI والعملاء، لا يرى كل المالية.

## Branch Manager

يرى فرعه فقط.

## Accountant

يرى المالية والمدفوعات والفواتير.

## Driver / Kitchen

لا يستخدم Owner Snapshot، لهم تطبيقات أبسط.

---

## 22. Empty States

### لا توجد مبيعات اليوم

```text
لا توجد مبيعات حتى الآن اليوم.
ستظهر الأرقام عند وصول أول طلب.
```

### لا توجد تنبيهات

```text
كل شيء مستقر الآن.
لا توجد تنبيهات مهمة.
```

### لا توجد حملات نشطة

```text
لا توجد حملات نشطة حاليًا.
يمكنك تشغيل حملة سريعة من AI.
```

### لا توجد فروع نشطة

```text
لا يوجد فرع نشط.
فعّل فرعًا واحدًا على الأقل لمتابعة الأداء.
```

---

## 23. Loading States

```text
نحمّل ملخص اليوم...
نراجع الطلبات...
نحدّث التنبيهات...
نجهز ملخص AI...
نقرأ حالة الفروع...
```

---

## 24. Error States

### Failed Snapshot

```text
تعذر تحميل ملخص اليوم.
اسحب للأسفل للتحديث.
```

### Partial Data

```text
بعض البيانات غير محدثة.
نعرض آخر أرقام محفوظة.
```

### Offline

```text
أنت غير متصل بالإنترنت.
سيتم تحديث البيانات عند عودة الاتصال.
```

### Permission Denied

```text
لا تملك صلاحية عرض هذه البيانات.
```

---

## 25. Microcopy مهم

### بجانب AI Brief

```text
هذا الملخص يساعدك على اتخاذ قرار سريع، ويمكنك فتح التفاصيل عند الحاجة.
```

### بجانب الربح التقديري

```text
الربح تقديري بناءً على تكاليف المنتجات المدخلة.
```

### بجانب الحملات

```text
Profit ROAS أدق من ROAS لأنه يراعي هامش الربح.
```

### بجانب التنبيهات

```text
نعرض فقط التنبيهات التي تحتاج انتباهك كصاحب قرار.
```

### بجانب Quick Actions

```text
بعض الإجراءات تحتاج تأكيدًا قبل تنفيذها.
```

---

## 26. UX Rules للشاشة

### Rule 1: الجوال ليس نسخة مصغرة من الويب

اعرض الزبدة فقط.

### Rule 2: كل كارت يجب أن يجيب سؤالًا

لا تضع رقمًا بلا معنى.

### Rule 3: التنبيهات أهم من الجداول

صاحب المطعم يهتم بما يحتاج تدخل.

### Rule 4: AI يجب أن يشرح السبب

لا تقل “شغل حملة” فقط؛ قل لماذا.

### Rule 5: الإجراءات الكبيرة تحتاج تأكيد

خصوصًا الميزانيات، الحملات، الرسائل الجماعية.

---

## 27. UI/Visual Direction

الإحساس المطلوب:

```text
تطبيق جوال تنفيذي سريع لصاحب المطعم
```

وليس:

```text
داشبورد ويب مضغوط داخل شاشة صغيرة
```

الأسلوب:

- Mobile-first.
- Cards.
- Swipeable KPIs.
- Bottom navigation.
- AI brief prominent.
- Alerts prioritized.
- One-thumb actions.
- Clear typography.
- Arabic RTL.
- Dark/light support.

---

## 28. بيانات تجريبية للشاشة

```text
Restaurant: برجر هاوس
Date: 1 June 2026
Sales Today: 18,420 SAR
Orders: 348
Estimated Profit: 5,840 SAR
AOV: 52.9 SAR
Direct Orders: 112
WhatsApp Orders: 84
Active Orders: 42
Late Orders: 4
Top Product: Smoke Combo
Best Branch: Riyadh
Branch Needs Attention: Jeddah
Active Campaign Revenue: 3,940 SAR
AI Forecast End of Day: 42,000 SAR
```

---

## 29. Flow من هذه الشاشة إلى شاشات أخرى

### Flow 1: Alert إلى Orders

1. يظهر تنبيه طلبات متأخرة.
2. يضغط صاحب المطعم.
3. يرى الطلبات المتأخرة.
4. يتصل بمدير الفرع أو يرسل تنبيه.

### Flow 2: AI Brief إلى Campaign

1. AI يقترح عرض Smoke Combo.
2. يضغط “نفّذ التوصية”.
3. يراجع الرسالة والجمهور.
4. يوافق على إرسال واتساب أو إنشاء حملة.

### Flow 3: Branch Card إلى Branch Detail

1. يضغط على فرع جدة.
2. يرى سبب التأخير.
3. يتابع الطلبات والمطبخ.
4. يتخذ إجراء.

### Flow 4: Campaign Snapshot إلى Campaign Studio

1. يرى حملة ضعيفة.
2. يضغط “إنشاء Variation”.
3. يفتح Campaign Studio.
4. يولد كريتف جديد.

---

## 30. Backend Logic المطلوب

## Owner Snapshot

```text
Owner Snapshot =
Today Sales
+ Orders
+ Profit Estimate
+ Active Alerts
+ Branch Status
+ Campaign Performance
+ AI Brief
```

## Alert Priority

```text
Alert Priority =
Impact
+ Urgency
+ Affected Branch
+ Revenue Risk
+ Customer Experience Risk
```

## AI Brief

```text
AI Brief =
Sales Trend
+ Branch Issues
+ Product Performance
+ Campaign Performance
+ Inventory Risks
+ Recommended Action
```

## Push Notification Trigger

```text
Push Trigger =
Critical Alert
+ User Notification Settings
+ Role Permission
+ Quiet Hours
```

## Mobile Permission Filter

```text
Mobile Data =
User Role
+ Branch Access
+ Financial Permission
+ Feature Access
```

---

## 31. Components Needed

- MobileOwnerHeader
- BranchSelector
- TodaySnapshotCards
- SwipeableKPICards
- AIDailyBriefCard
- CriticalAlertsList
- LiveOrdersSummary
- OrdersMiniFunnel
- BranchStatusCards
- SalesProfitMiniChart
- CampaignPerformanceSnapshot
- TopProductsList
- QuickActionsGrid
- NotificationsFeed
- PushNotificationSettings
- BottomNavigation
- MobileDetailSheet
- ConfirmationModal

---

## 32. Investor Demo Notes

هذه الشاشة تثبت أن المنتج قابل للاستخدام الحقيقي يوميًا من صاحب المطعم.

## لحظة الإبهار

اعرض:

```text
صاحب المطعم يفتح الجوال
→ يرى المبيعات والربح
→ يرى أن فرع جدة متأخر
→ AI يقترح حملة Smoke Combo
→ يضغط تنفيذ
→ يرسل لفريق التسويق أو يعتمد الحملة
```

ثم قل:

> الويب لإدارة التفاصيل، والجوال لاتخاذ القرارات السريعة. هذا يجعل المنتج قريبًا من صاحب المطعم يوميًا.

---

## 33. Prompt جاهز لتصميم الشاشة في Claude / UI Tool

```text
You are a world-class mobile SaaS UX designer designing an Arabic RTL mobile owner snapshot app for an AI-powered restaurant SaaS platform.

Design the "Mobile App / Owner Snapshot" screen for RestoMind AI.

The purpose:
Help restaurant owners quickly monitor today’s sales, orders, profit, alerts, branches, campaigns, AI daily brief, top products, and take quick actions from mobile.

Required sections:
1. Mobile Header:
Restaurant name, date, last updated, branch selector, notification icon, system status.

2. Today Snapshot Cards:
Sales today 18,420 SAR, orders 348, estimated profit 5,840 SAR, AOV 52.9 SAR, direct orders 112, WhatsApp orders 84.
Use swipeable KPI cards.

3. AI Daily Brief:
Daily summary, biggest opportunity, biggest risk, suggested action, forecast end of day.

4. Critical Alerts:
Late branch, low stock, weak campaign, payment issue, WhatsApp issue.
Action buttons.

5. Live Orders Summary:
Active orders, kitchen, ready, with driver, late orders, mini funnel.

6. Branches Status:
Branch cards for Riyadh, Jeddah, Dammam with sales, orders, delay, status.

7. Sales & Profit Mini Chart:
Hourly sales trend, comparison to yesterday, insight.

8. Campaign Performance Snapshot:
Active campaign ROAS/Profit ROAS, weak campaign, actions.

9. Top Products:
Top products today, low performing product, product insight, actions.

10. Quick Actions:
Send branch alert, run quick offer, pause campaign, increase budget, send WhatsApp, create support ticket, call branch manager, view late orders, create purchase order.

11. Notifications Feed:
Important alerts and AI recommendations.

12. Push Notification Settings:
Critical, important, summary, quiet hours.

13. Bottom Navigation:
Home, Orders, Alerts, AI, More.

UI requirements:
- Arabic RTL
- Mobile-first
- Executive snapshot
- Cards
- Swipeable KPIs
- Prominent AI brief
- Prioritized alerts
- One-thumb actions
- Bottom navigation
- Clean typography
- Dark/light support
```

---

## 34. Prompt جاهز للبرمجة في Cursor / Claude Code

```text
Build a production-ready Arabic RTL mobile-first "Mobile App / Owner Snapshot" screen for RestoMind AI, an AI-powered restaurant SaaS platform.

Tech assumptions:
- React / Next.js responsive mobile layout
- Tailwind CSS
- Mock data only
- Arabic RTL
- Mobile-first, can be previewed in browser at mobile width

Page goal:
Restaurant owner can quickly see today’s performance, sales, orders, estimated profit, active alerts, AI brief, branch status, campaign performance, top products, and quick actions.

Required components:

1. MobileOwnerHeader:
Restaurant: برجر هاوس
Date: الاثنين، 1 يونيو
Last update: منذ دقيقتين
Branch selector: كل الفروع
Notification icon
System status badge.

2. TodaySnapshotCards:
Swipeable cards:
مبيعات اليوم 18,420 SAR +12%
طلبات اليوم 348 +8%
ربح تقديري 5,840 SAR
متوسط الطلب 52.9 SAR
طلبات مباشرة 112
طلبات واتساب 84

3. AIDailyBriefCard:
Summary:
sales up 12%, Jeddah branch delay 9 min, opportunity Smoke Combo 7PM–11PM, suggested WhatsApp campaign, forecast 42,000 SAR.

4. CriticalAlertsList:
Alert:
Jeddah branch late, 12 delayed orders, avg delay 9 min.
Alert:
Frozen fries stock low, 6 hours left.
Actions.

5. LiveOrdersSummary:
Active 42, Kitchen 18, Ready 9, With Driver 11, Late 4.
Mini funnel.

6. BranchStatusCards:
Riyadh, Jeddah, Dammam with sales, orders, delay, status.

7. SalesProfitMiniChart:
Simple mobile chart/card with hourly sales insight.

8. CampaignPerformanceSnapshot:
Smoke Combo Weekend:
Spend 480, Sales 3,940, ROAS 8.2x, Profit ROAS 3.1x.
Weak campaign Lunch Offer.

9. TopProductsList:
Smoke Combo, Chicken Burger, Family Box.
Low performing product Crispy Wrap.

10. QuickActionsGrid:
Send branch alert, run quick offer, pause campaign, increase budget, send WhatsApp, create ticket, call manager, view late orders.

11. NotificationsFeed:
List of recent notifications.

12. PushNotificationSettings:
Critical, important, summary, quiet hours.

13. BottomNavigation:
الرئيسية، الطلبات، التنبيهات، AI، المزيد.

14. MobileDetailSheet and ConfirmationModal:
For actions like campaign pause or WhatsApp send.

Design requirements:
- Arabic RTL
- Mobile-first
- Clean card-based UI
- Large readable numbers
- Prominent AI brief
- Alert priority styles
- Sticky bottom nav
- One-thumb action design
- Use reusable components:
MobileOwnerHeader, BranchSelector, TodaySnapshotCards, SwipeableKPICards, AIDailyBriefCard, CriticalAlertsList, LiveOrdersSummary, OrdersMiniFunnel, BranchStatusCards, SalesProfitMiniChart, CampaignPerformanceSnapshot, TopProductsList, QuickActionsGrid, NotificationsFeed, PushNotificationSettings, BottomNavigation, MobileDetailSheet, ConfirmationModal.
```

---

## 35. ملخص الشاشة في سطر واحد

**Mobile App / Owner Snapshot هي شاشة الجوال التنفيذية التي تعطي صاحب المطعم ملخص اليوم، أهم التنبيهات، توصيات AI، وحركة سريعة لاتخاذ القرار.**
