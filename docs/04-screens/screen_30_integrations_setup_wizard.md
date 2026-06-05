# Screen 30 — Integrations Setup Wizard  
## معالج ربط التكاملات الخارجية

---

## 1. الهدف من الشاشة

هذه الشاشة هي مركز ربط وإدارة التكاملات داخل الساس.

هدفها أن يستطيع صاحب المطعم أو الأدمن:

> ربط واتساب  
> ربط حسابات الإعلانات  
> ربط وسائل الدفع  
> ربط POS خارجي إن وجد  
> ربط تطبيقات التوصيل  
> ربط Instagram وMeta  
> ربط Snapchat  
> إدارة Webhooks  
> إنشاء API Keys  
> اختبار حالة الاتصال  
> معرفة التكاملات المعطلة  
> إصلاح مشاكل الربط خطوة بخطوة  

هذه الشاشة ليست مجرد صفحة إعدادات، بل هي:

# **Integration Command Center**

أي مركز قيادة التكاملات بين الساس وباقي الأدوات.

---

## 2. لماذا هذه الشاشة مهمة؟

فكرة الساس تعتمد على أنه لا يعمل في عزلة.

المنصة تحتاج أن تجمع بيانات من:

- واتساب.
- الموقع المباشر.
- POS.
- Meta Ads.
- Snapchat Ads.
- Instagram.
- بوابات الدفع.
- تطبيقات التوصيل.
- أدوات التحليلات.
- Webhooks.
- API خارجية.

بدون شاشة تكاملات قوية، سيصبح النظام ناقصًا، لأن الذكاء الاصطناعي يحتاج بيانات حقيقية حتى يقدم توصيات دقيقة.

---

## 3. المستخدمون المستهدفون

### 1. Owner / صاحب المطعم

يريد رؤية ما تم ربطه وما يحتاج ربط.

### 2. Admin

يربط الأدوات ويدير الصلاحيات.

### 3. Marketing Manager

يربط حسابات الإعلانات والسوشيال.

### 4. Operations Manager

يربط POS، الطلبات، والتوصيل.

### 5. Accountant

يربط الدفع والفواتير.

### 6. Support / Implementation Specialist

يساعد العميل في إعداد التكاملات.

---

## 4. الفكرة النفسية للشاشة

الربط التقني يخيف كثيرًا من أصحاب المطاعم.

لذلك الشاشة لا يجب أن تكون تقنية جافة مثل:

```text
API Token
Webhook URL
Secret Key
Callback URL
```

بل يجب أن تقول للمستخدم:

```text
سنرشدك خطوة بخطوة.
اربط الأداة.
اختبر الاتصال.
لو حدث خطأ، سنخبرك كيف تصلحه.
```

# الهدف النفسي: تحويل التكاملات من شيء مخيف إلى خطوات واضحة.

---

## 5. الوعد داخل الشاشة

### الجملة الأساسية

**اربط أدوات مطعمك في خطوات بسيطة.**

### جملة داعمة

**وصّل واتساب، الإعلانات، الدفع، POS، التوصيل، والـ API، وتابع حالة كل تكامل من مكان واحد.**

---

## 6. Layout العام للشاشة

تقسم الشاشة إلى 12 منطقة رئيسية:

1. **Integrations Header**
2. **Integration Health Summary**
3. **Recommended Setup Checklist**
4. **Integration Categories**
5. **WhatsApp Integration Wizard**
6. **Ads Integrations**
7. **Payment Integrations**
8. **POS & Ordering Integrations**
9. **Delivery Apps Integrations**
10. **Webhooks & API Keys**
11. **Connection Testing & Logs**
12. **Integration Troubleshooting Assistant**

---

## 7. Integrations Header

### الهدف

إظهار الحالة العامة للتكاملات.

## العناصر

```text
Integrations Setup Wizard
معالج ربط التكاملات

اربط الأدوات التي يستخدمها مطعمك واجعل البيانات تعمل داخل RestoMind AI.
```

## Top Actions

```text
ربط تكامل جديد
فحص كل الاتصالات
عرض الأخطاء
فتح دليل الربط
طلب مساعدة
اسأل AI
```

## Filters

- الكل.
- متصل.
- يحتاج إعداد.
- به خطأ.
- غير متاح في الباقة.
- موصى به.
- قيد المراجعة.

---

## 8. Integration Health Summary

### الهدف

عرض صحة التكاملات بسرعة.

## KPI Cards

### Connected

```text
متصل
7 تكاملات
```

### Needs Setup

```text
يحتاج إعداد
4 تكاملات
```

### Errors

```text
أخطاء
2 تكاملات
```

### Recommended

```text
موصى به
5 تكاملات
```

### Data Sync

```text
آخر مزامنة
منذ 8 دقائق
```

### AI Readiness

```text
جاهزية AI
72٪
```

## AI Readiness Meaning

```text
كلما زادت التكاملات المرتبطة، زادت قدرة AI على تحليل الطلبات، العملاء، الحملات، والربح بدقة.
```

---

## 9. Recommended Setup Checklist

### الهدف

إرشاد العميل للتكاملات الأساسية.

## Checklist

| الخطوة | الحالة | الأهمية | الإجراء |
|---|---|---|---|
| ربط واتساب | غير مكتمل | ضروري | ابدأ |
| ربط صفحة الطلب المباشر | مكتمل | ضروري | عرض |
| ربط Meta Ads | غير مكتمل | مهم | ربط |
| ربط الدفع | مكتمل | ضروري | اختبار |
| ربط POS | اختياري | حسب الاستخدام | ربط |
| ربط Snapchat | غير مكتمل | تسويق | ربط |
| إنشاء API Key | غير مكتمل | متقدم | إنشاء |

## Setup Progress

```text
اكتمل 42٪ من إعداد التكاملات الأساسية.
```

## Recommended Order

```text
1. WhatsApp
2. Payment
3. Direct Ordering
4. Meta Ads
5. POS
6. Snapchat
7. Delivery Apps
```

---

## 10. Integration Categories

### الهدف

تنظيم التكاملات حسب الاستخدام.

## Categories

### 1. Messaging

- WhatsApp Business API.
- SMS Provider.
- Email Provider.

### 2. Ads & Social

- Meta Ads.
- Instagram.
- Snapchat Ads.
- TikTok Ads.
- Google Ads.

### 3. Payments

- Stripe.
- Moyasar.
- HyperPay.
- PayTabs.
- Tap Payments.
- Bank Transfer.
- Cash on Delivery.

### 4. Ordering

- Direct Ordering Page.
- POS.
- Call Center.
- WhatsApp Orders.

### 5. Delivery

- Internal Drivers.
- Delivery Apps.
- Courier API.
- Maps.

### 6. Accounting

- Xero.
- Zoho Books.
- QuickBooks.
- Excel Export.

### 7. Analytics

- Google Analytics.
- Meta Pixel.
- TikTok Pixel.
- Snapchat Pixel.
- Server-side events.

### 8. Developer

- Webhooks.
- API Keys.
- OAuth Apps.
- Data Export.
- Sandbox.

---

## 11. Integration Card Structure

### شكل الكارت

```text
اسم التكامل
الوصف
الحالة
آخر مزامنة
البيانات التي يرسلها / يستقبلها
الباقة المطلوبة
زر الإجراء
```

## Example

```text
WhatsApp Business API

اربط رقم واتساب لاستقبال المحادثات، الردود، الطلبات، ورسائل إعادة الاستهداف.

الحالة: غير متصل
الأهمية: ضروري

[ابدأ الربط]
```

## Status Badges

- متصل.
- غير متصل.
- يحتاج صلاحيات.
- خطأ في الاتصال.
- التوكن منتهي.
- قيد المراجعة.
- غير متاح في الباقة.
- تجريبي.

---

# 12. WhatsApp Integration Wizard

---

## 12.1 الهدف

ربط واتساب كقناة مبيعات وخدمة عملاء.

## بيانات مطلوبة

```text
رقم واتساب
Business ID
Phone Number ID
Access Token
Webhook Verify Token
Webhook URL
قوالب الرسائل
```

## خطوات الربط

### Step 1 — اختيار طريقة الربط

```text
كيف تريد ربط واتساب؟
```

- Meta WhatsApp Cloud API.
- مزود خارجي.
- رقم Sandbox للتجربة.
- أحتاج مساعدة في الإعداد.

### Step 2 — إدخال بيانات Meta

```text
Business ID
Phone Number ID
Access Token
```

### Step 3 — إعداد Webhook

```text
Webhook URL:
https://api.restomind.ai/webhooks/whatsapp/{tenant_id}

Verify Token:
RESTOMIND_VERIFY_XXXX
```

### Step 4 — اختبار الاتصال

- إرسال رسالة اختبار.
- استقبال رسالة اختبار.
- التأكد من Webhook.
- التأكد من صلاحيات Token.

### Step 5 — تفعيل القوالب

- رسالة ترحيب.
- تأكيد طلب.
- تحديث حالة الطلب.
- رابط دفع.
- حملة استرجاع.
- طلب تقييم.

### Step 6 — ربط واتساب بالطلبات

```text
عند وصول رسالة طلب:
AI يقرأ الرسالة
→ يقترح طلب
→ الموظف يؤكد
→ الطلب يدخل Orders
```

## WhatsApp Connected State

```text
واتساب متصل
الرقم: +9665xxxxxxx
آخر رسالة مستقبلة: منذ 3 دقائق
Webhook: يعمل
Templates: 12 مفعل
```

## WhatsApp Error Examples

```text
Access Token منتهي.
يرجى توليد Token جديد من Meta Business.
```

```text
Webhook لا يستقبل الرسائل.
تأكد من Verify Token وCallback URL.
```

---

# 13. Ads Integrations

---

## 13.1 Meta Ads Integration

### الهدف

ربط الحملات بالمبيعات والواتساب والطلبات.

## البيانات المطلوبة

- Meta Business Manager.
- Ad Account ID.
- Page ID.
- Instagram Account.
- Pixel ID.
- Access Token.
- Permissions.

## What It Enables

- قراءة الحملات.
- قياس رسائل واتساب.
- ربط الحملة بالطلب.
- حساب ROAS.
- حساب Profit ROAS.
- AI Optimization Suggestions.
- إنشاء Campaign Drafts.

## Setup Steps

1. تسجيل الدخول بحساب Meta.
2. اختيار Business Manager.
3. اختيار Ad Account.
4. اختيار Page / Instagram.
5. اختيار Pixel.
6. منح الصلاحيات.
7. اختبار الاتصال.
8. ربط الحملات الحالية.

## Connected State

```text
Meta Ads متصل
Ad Account: Burger House KSA
آخر مزامنة: منذ 12 دقيقة
الحملات النشطة: 4
```

---

## 13.2 Snapchat Ads Integration

### الهدف

ربط حملات سناب شات بالمبيعات والطلبات.

## What It Enables

- قراءة الحملات.
- تتبع Lead Forms.
- تتبع Swipe Ups.
- ربط الحملات بواتساب.
- حساب تكلفة العميل.
- توصيات AI للكريتف.

## Setup Steps

1. تسجيل الدخول بحساب Snapchat Ads.
2. اختيار Ad Account.
3. ربط Pixel / Events.
4. ربط Lead Forms.
5. اختبار Conversion Events.
6. مزامنة الحملات.

---

## 13.3 Instagram Integration

### الهدف

ربط الرسائل والمحتوى والبيانات الاجتماعية.

## Enables

- قراءة الرسائل.
- تحويل الرسائل إلى Leads.
- ربط التعليقات بحملات.
- تحليل التفاعل.
- اقتراح محتوى AI.
- متابعة Bio Link.

---

# 14. Payment Integrations

---

## الهدف

ربط بوابات الدفع لتفعيل الدفع الإلكتروني.

## Payment Providers

- Stripe.
- Moyasar.
- HyperPay.
- PayTabs.
- Tap Payments.
- Apple Pay.
- Mada.
- STC Pay.
- Bank Transfer.
- Cash on Delivery.

## Payment Wizard Steps

### Step 1 — اختيار مزود الدفع

```text
اختر بوابة الدفع التي تريد ربطها.
```

### Step 2 — إدخال المفاتيح

```text
Public Key
Secret Key
Webhook Secret
Merchant ID
```

### Step 3 — إعداد Webhook

```text
Payment Webhook URL:
https://api.restomind.ai/webhooks/payments/{provider}/{tenant_id}
```

### Step 4 — اختبار الدفع

- إنشاء عملية اختبار.
- فحص نجاح الدفع.
- فحص فشل الدفع.
- فحص الاسترداد.
- فحص Webhook.

### Step 5 — تفعيل طرق الدفع

- بطاقة.
- مدى.
- Apple Pay.
- STC Pay.
- رابط دفع.
- دفع عند الاستلام.

## Payment Connected State

```text
Moyasar متصل
طرق الدفع: مدى، بطاقة، Apple Pay
آخر عملية ناجحة: منذ 22 دقيقة
Webhook: يعمل
```

## Payment Error Example

```text
Webhook لا يرسل حالة الدفع.
يرجى التأكد من Secret Key وإعدادات المزود.
```

---

# 15. POS & Ordering Integrations

---

## 15.1 Direct Ordering Page

### الهدف

ربط صفحة الطلب المباشر بالنظام.

## Status

```text
صفحة الطلب المباشر مفعلة
الرابط:
burgerhouse.restomind.ai
```

## Enables

- استقبال طلبات مباشرة.
- ربط العميل بـ CRM.
- دفع إلكتروني.
- إرسال للمطبخ.
- تتبع الحملة.
- إعادة الاستهداف.

## Actions

- فتح الصفحة.
- تعديل الدومين.
- اختبار طلب.
- ربط Pixel.
- ربط الدفع.
- ربط واتساب.

---

## 15.2 External POS Integration

### الهدف

لو المطعم يستخدم POS خارجي.

## Data Sync

- المنتجات.
- الطلبات.
- المدفوعات.
- الفروع.
- المخزون.
- العملاء إن وجد.
- الشفتات.

## Setup Methods

- API.
- CSV Import.
- Webhook.
- Manual Export.
- Middleware.

## Fields Mapping

| RestoMind Field | External POS Field |
|---|---|
| Product Name | item_name |
| SKU | sku |
| Price | price |
| Order ID | order_no |
| Payment Method | payment_type |
| Branch | location_id |

## Actions

- ربط POS.
- رفع ملف.
- مطابقة الحقول.
- اختبار مزامنة.
- جدولة المزامنة.
- عرض الأخطاء.

---

# 16. Delivery Apps Integrations

---

## الهدف

قراءة بيانات تطبيقات التوصيل أو إدخالها يدويًا للمقارنة.

## Supported Modes

### Mode 1 — Manual Import

رفع تقرير يومي / أسبوعي من التطبيق.

### Mode 2 — API Integration

ربط مباشر إن متاح.

### Mode 3 — Semi-Automated

Email parsing / CSV sync.

## Data Needed

- المبيعات.
- العمولات.
- الطلبات.
- الخصومات.
- الفروع.
- المنتجات.
- التقييمات.
- أوقات التوصيل.

## Why Important

```text
الهدف ليس استبدال تطبيقات التوصيل فورًا، بل معرفة الربح الحقيقي ومقارنة القنوات.
```

## Delivery Apps Examples

- HungerStation.
- Jahez.
- Talabat.
- Careem.
- Deliveroo.
- Noon Food.
- ToYou.

## Actions

- رفع تقرير.
- ربط API.
- مطابقة المنتجات.
- مقارنة العمولة.
- عرض صافي الربح.
- إنشاء تقرير قناة.

---

# 17. Webhooks & API Keys

---

## الهدف

تمكين المطاعم أو المطورين من ربط أنظمة أخرى.

## API Keys Panel

```text
API Keys
Production Key
Sandbox Key
Created By
Last Used
Permissions
```

## API Key Actions

- إنشاء Key.
- نسخ Key.
- تدوير Key.
- تعطيل Key.
- حذف Key.
- تحديد الصلاحيات.
- عرض آخر استخدام.

## API Permissions

- Orders Read.
- Orders Write.
- Customers Read.
- Customers Write.
- Products Read.
- Products Write.
- Payments Read.
- Webhooks Manage.
- Reports Read.

## Webhook Events

```text
order.created
order.updated
order.paid
order.cancelled
customer.created
payment.succeeded
payment.failed
campaign.approved
inventory.low_stock
driver.delivered
```

## Webhook Setup

```text
Endpoint URL
Secret
Events
Retry Policy
Status
Last Delivery
```

## Webhook Logs

| الحدث | الحالة | الوقت | المحاولة |
|---|---|---|---:|
| order.created | ناجح | منذ 2 د | 1 |
| payment.failed | فشل | منذ 8 د | 3 |
| inventory.low_stock | ناجح | منذ 12 د | 1 |

---

# 18. Connection Testing & Logs

---

## الهدف

اختبار التكاملات وفهم الأخطاء.

## Test Actions

- Test Connection.
- Send Test Webhook.
- Sync Now.
- Validate Token.
- Refresh Token.
- Pull Latest Data.
- Push Test Order.
- Create Test Payment.

## Connection Log

| التكامل | الحدث | الحالة | الوقت | الرسالة |
|---|---|---|---|---|
| WhatsApp | Webhook Test | ناجح | منذ 3 د | Received OK |
| Meta Ads | Token Check | ناجح | منذ 8 د | Valid |
| Payment | Test Payment | فشل | منذ 12 د | Invalid Secret |
| POS | Product Sync | تحذير | منذ 30 د | 4 products unmatched |

## Log Detail

```text
Error:
Invalid Secret Key

Suggested Fix:
تأكد من نسخ Secret Key من لوحة مزود الدفع بدون مسافات.
```

---

# 19. Integration Troubleshooting Assistant

## الهدف

مساعدة المستخدم في إصلاح الربط.

## أسئلة جاهزة

- لماذا واتساب لا يستقبل رسائل؟
- لماذا الدفع لا يرسل Webhook؟
- لماذا Meta Ads لا تظهر الحملات؟
- لماذا المنتجات لم تتزامن من POS؟
- لماذا Pixel لا يسجل الطلبات؟
- كيف أجد Access Token؟
- كيف أختبر Webhook؟
- ما التكاملات الضرورية لبداية التشغيل؟

## Example AI Answer

```text
مشكلة واتساب غالبًا بسبب واحد من هذه الأسباب:

1. Access Token منتهي.
2. Webhook URL غير مضاف في Meta.
3. Verify Token غير مطابق.
4. صلاحيات التطبيق ناقصة.

ابدأ بالخطوة التالية:
اضغط "اختبار Webhook"، وإذا فشل، افتح إعدادات Meta وتأكد من Callback URL.
```

## Actions

- فتح التكامل.
- تشغيل اختبار.
- فتح دليل الربط.
- نسخ Webhook URL.
- إنشاء تذكرة دعم.

---

# 20. Integration Security

## الهدف

حماية مفاتيح الربط والبيانات.

## Security Rules

- لا تظهر Secret Keys كاملة بعد الحفظ.
- إمكانية تدوير المفاتيح.
- سجل لكل تعديل.
- صلاحيات منفصلة لإدارة التكاملات.
- تشفير المفاتيح.
- تنبيه عند فشل متكرر.
- تنبيه عند استخدام Key من IP غريب.
- فصل Production عن Sandbox.

## Sensitive Key Display

```text
Secret Key:
••••••••••••••••••••••••4242
```

## Actions

- Rotate Key.
- Revoke Access.
- View Audit Log.
- Require Admin Approval.

---

# 21. Integration Status Page

## Status Types

### Connected

```text
متصل ويعمل بشكل طبيعي.
```

### Needs Attention

```text
متصل لكن يحتاج إجراء.
```

### Error

```text
يوجد خطأ يمنع عمل التكامل.
```

### Not Connected

```text
لم يتم ربط هذا التكامل بعد.
```

### Locked

```text
هذا التكامل غير متاح في باقتك الحالية.
```

---

# 22. Empty States

### لا توجد تكاملات متصلة

```text
لم تقم بربط أي تكامل بعد.
ابدأ بواتساب والدفع وصفحة الطلب المباشر.
```

### لا توجد أخطاء

```text
كل التكاملات تعمل بشكل طبيعي.
```

### لا توجد Logs

```text
لا توجد سجلات لهذا التكامل حتى الآن.
```

---

# 23. Loading States

```text
نراجع حالة التكاملات...
نختبر الاتصال...
نزامن البيانات...
نجهز Webhook...
نقرأ الحملات...
نراجع الدفع...
```

---

# 24. Error States

### Token Expired

```text
انتهت صلاحية Access Token.
يرجى إعادة الربط أو تحديث التوكن.
```

### Webhook Failed

```text
فشل اختبار Webhook.
راجع Callback URL وVerify Token.
```

### Permission Missing

```text
الصلاحيات غير كافية.
يرجى منح الصلاحيات المطلوبة لهذا التكامل.
```

### Provider Down

```text
المزود الخارجي لا يستجيب الآن.
سنحاول مرة أخرى لاحقًا.
```

### Plan Locked

```text
هذا التكامل غير متاح في باقتك الحالية.
يمكنك الترقية لتفعيله.
```

---

# 25. Microcopy مهم

### بجانب WhatsApp

```text
واتساب هو أهم تكامل لتحويل المحادثات إلى طلبات قابلة للتتبع.
```

### بجانب Meta Ads

```text
ربط الإعلانات يساعدك على معرفة الحملات التي تحقق طلبات وربحًا فعليًا.
```

### بجانب Payment

```text
اختبر الدفع قبل تفعيل الطلبات المباشرة للعملاء.
```

### بجانب API Keys

```text
عامل API Keys ككلمات مرور. لا تشاركها إلا مع مطور موثوق.
```

### بجانب Webhooks

```text
Webhooks تسمح بإرسال الأحداث للأنظمة الخارجية فور حدوثها.
```

---

# 26. UX Rules للشاشة

### Rule 1: ابدأ بالأهم

اعرض واتساب، الدفع، وصفحة الطلب أولًا.

### Rule 2: لا تعرض المصطلحات التقنية بدون شرح

كل Token أو Webhook يحتاج شرح بسيط.

### Rule 3: كل تكامل يحتاج Test Button

لا يكفي حفظ البيانات فقط.

### Rule 4: الأخطاء يجب أن تكون قابلة للإصلاح

قل للمستخدم ماذا يفعل، لا تعرض Error فقط.

### Rule 5: حماية المفاتيح أهم من الراحة

لا تعرض الأسرار كاملة بعد الحفظ.

---

# 27. UI/Visual Direction

الإحساس المطلوب:

```text
معالج تكاملات واضح واحترافي يجعل الربط سهلًا وآمنًا
```

وليس:

```text
صفحة إعدادات تقنية مخيفة
```

الأسلوب:

- Setup wizard.
- Integration cards.
- Health badges.
- Progress checklist.
- Step-by-step forms.
- Test connection buttons.
- Logs drawer.
- Troubleshooting assistant.
- Security-first.
- Arabic RTL SaaS style.

---

# 28. بيانات تجريبية للشاشة

```text
Connected Integrations: 7
Needs Setup: 4
Errors: 2
Recommended: 5
Last Sync: 8 minutes ago
AI Readiness: 72%
```

## Connected

```text
Direct Ordering Page
Moyasar Payments
Instagram
Google Analytics
Internal Drivers
Email Provider
Meta Pixel
```

## Needs Setup

```text
WhatsApp Business API
Meta Ads
Snapchat Ads
External POS
```

## Errors

```text
Payment Webhook Invalid Secret
POS Product Sync Unmatched Items
```

---

# 29. Flow من هذه الشاشة إلى شاشات أخرى

### Flow 1: WhatsApp إلى WhatsApp Hub

1. الأدمن يربط واتساب.
2. يختبر Webhook.
3. تصل رسالة اختبار.
4. WhatsApp Hub يصبح نشطًا.

### Flow 2: Meta Ads إلى Campaign Studio

1. يربط Meta Ads.
2. تتم مزامنة الحملات.
3. Campaign Studio يبدأ قراءة الأداء.
4. AI يقترح تحسينات.

### Flow 3: Payment إلى Direct Ordering

1. يربط مزود الدفع.
2. يختبر عملية دفع.
3. يفعّل الدفع في صفحة الطلب.
4. العميل يستطيع الدفع أونلاين.

### Flow 4: POS إلى Reports

1. يربط POS خارجي.
2. يطابق الحقول.
3. تتم مزامنة الطلبات.
4. التقارير تعرض مبيعات موحدة.

---

# 30. Backend Logic المطلوب

## Integration Status

```text
Integration Status =
Connection State
+ Token Validity
+ Last Sync
+ Error Count
+ Required Permissions
```

## AI Readiness

```text
AI Readiness =
Connected Data Sources
+ Data Quality
+ Sync Frequency
+ Required Integrations Completed
```

## Webhook Delivery

```text
Webhook Delivery =
Event
+ Endpoint
+ Secret
+ Retry Count
+ Response Status
```

## Sync Health

```text
Sync Health =
Last Successful Sync
+ Failed Attempts
+ Data Mismatch Count
+ Provider Availability
```

## Integration Recommendation

```text
Recommended Integrations =
Tenant Goals
+ Current Missing Data
+ Enabled Features
+ Plan Access
```

---

# 31. Components Needed

- IntegrationsHeader
- IntegrationHealthSummary
- RecommendedSetupChecklist
- IntegrationCategoryTabs
- IntegrationCard
- IntegrationStatusBadge
- WhatsAppIntegrationWizard
- MetaAdsIntegrationWizard
- SnapchatIntegrationWizard
- PaymentIntegrationWizard
- POSIntegrationWizard
- DeliveryAppsIntegrationPanel
- WebhooksPanel
- APIKeysPanel
- ConnectionTestPanel
- IntegrationLogsDrawer
- TroubleshootingAssistant
- SecuritySettingsPanel
- FieldMappingTable
- SyncStatusCard

---

# 32. Permissions

### Owner

يرى كل التكاملات ويوافق على الربط.

### Admin

يربط ويدير التكاملات حسب الصلاحية.

### Marketing Manager

يربط Meta, Snapchat, Instagram, Pixels.

### Accountant

يرى ويدير تكاملات الدفع والفواتير.

### Operations Manager

يرى POS، التوصيل، الطلبات.

### Developer

يدير API Keys وWebhooks.

### Staff

لا يرى التكاملات الحساسة.

---

# 33. Investor Demo Notes

هذه الشاشة تثبت أن النظام قابل للربط والتوسع.

## لحظة الإبهار

اعرض:

```text
واتساب
+ الدفع
+ Meta Ads
+ صفحة الطلب
+ POS
+ Webhooks
كلها تتدفق داخل نظام واحد
```

ثم قل:

> قوة المنصة ليست فقط في الشاشات، بل في قدرتها على جمع البيانات من الأدوات التي يستخدمها المطعم بالفعل.

---

# 34. Prompt جاهز لتصميم الشاشة في Claude / UI Tool

```text
You are a world-class SaaS integrations UX designer designing an Arabic RTL integrations setup wizard for an AI-powered restaurant SaaS platform.

Design the "Integrations Setup Wizard" screen for RestoMind AI.

The purpose:
Help restaurant owners/admins connect WhatsApp, ads, payments, POS, delivery apps, direct ordering, webhooks, and API keys in a guided, secure, step-by-step way.

Required sections:
1. Header:
Title: Integrations Setup Wizard / معالج ربط التكاملات
Actions: connect new integration, test all connections, show errors, open guide, request help, ask AI.

2. Integration Health Summary:
Connected 7, needs setup 4, errors 2, recommended 5, last sync 8 minutes ago, AI readiness 72%.

3. Recommended Setup Checklist:
WhatsApp, Direct Ordering, Meta Ads, Payment, POS, Snapchat, API Key.

4. Integration Categories:
Messaging, Ads & Social, Payments, Ordering, Delivery, Accounting, Analytics, Developer.

5. Integration Cards:
Each card shows name, description, status, last sync, data exchanged, plan requirement, action.

6. WhatsApp Integration Wizard:
Connection method, Business ID, Phone Number ID, Access Token, Webhook URL, Verify Token, test connection, templates.

7. Ads Integrations:
Meta Ads, Snapchat Ads, Instagram.
Connect ad account, pixel, campaigns, permissions, sync.

8. Payment Integrations:
Stripe, Moyasar, HyperPay, PayTabs, Tap, Apple Pay, Mada, STC Pay.
Keys, webhook, test payment.

9. POS & Ordering:
Direct ordering page, external POS integration, field mapping, product/order sync.

10. Delivery Apps:
Manual import, API mode, CSV reports, commissions, profit comparison.

11. Webhooks & API Keys:
Create API keys, permissions, webhook events, endpoint, secret, logs.

12. Connection Testing & Logs:
Test connection, sync now, validate token, send test webhook, logs table.

13. Troubleshooting Assistant:
AI help for token, webhook, permissions, ads sync, payment errors.

14. Security:
Hidden secret keys, rotate keys, revoke access, audit log.

UI requirements:
- Arabic RTL
- Guided setup wizard
- Friendly for non-technical users
- Technical details explained simply
- Integration health badges
- Test connection buttons
- Logs drawer
- Security-first design
```

---

# 35. Prompt جاهز للبرمجة في Cursor / Claude Code

```text
Build a production-ready Arabic RTL "Integrations Setup Wizard" screen for RestoMind AI, an AI-powered restaurant SaaS platform.

Tech assumptions:
- Next.js / React
- Tailwind CSS
- Mock data only
- Arabic RTL
- Desktop-first responsive dashboard

Page goal:
Restaurant admins can connect and manage integrations: WhatsApp, Meta Ads, Snapchat, Instagram, payments, POS, delivery apps, webhooks, and API keys.

Required components:

1. IntegrationsHeader:
Title: معالج ربط التكاملات
Subtitle: اربط الأدوات التي يستخدمها مطعمك واجعل البيانات تعمل داخل RestoMind AI.
Buttons:
ربط تكامل جديد، فحص كل الاتصالات، عرض الأخطاء، فتح دليل الربط، طلب مساعدة، اسأل AI.

2. IntegrationHealthSummary:
Connected 7
Needs Setup 4
Errors 2
Recommended 5
Last Sync 8 minutes ago
AI Readiness 72%

3. RecommendedSetupChecklist:
Rows:
ربط واتساب، صفحة الطلب المباشر، Meta Ads، الدفع، POS، Snapchat، API Key.
Show status, importance, action.

4. IntegrationCategoryTabs:
Messaging, Ads & Social, Payments, Ordering, Delivery, Accounting, Analytics, Developer.

5. IntegrationCard:
Cards for:
WhatsApp Business API, Meta Ads, Snapchat Ads, Instagram, Moyasar Payments, Direct Ordering Page, External POS, Delivery Apps, Webhooks, API Keys.
Each card has status badge, description, last sync, action.

6. WhatsAppIntegrationWizard:
Steps:
Connection method, Business ID, Phone Number ID, Access Token, Webhook URL, Verify Token, test, templates.

7. MetaAdsIntegrationWizard:
Business Manager, Ad Account, Page, Instagram, Pixel, permissions, sync campaigns.

8. SnapchatIntegrationWizard:
Ad Account, Pixel/Events, Lead Forms, Conversion Events.

9. PaymentIntegrationWizard:
Provider selection, Public Key, Secret Key, Webhook Secret, test payment, methods.

10. POSIntegrationWizard:
External POS setup, field mapping table, sync schedule, unmatched products warning.

11. DeliveryAppsIntegrationPanel:
Manual import, API mode, CSV upload, commissions, profit comparison.

12. WebhooksPanel:
Events:
order.created, order.updated, order.paid, payment.failed, inventory.low_stock, driver.delivered.
Endpoint URL, secret, retry policy.

13. APIKeysPanel:
Production key, sandbox key, permissions, last used, rotate/revoke.

14. ConnectionTestPanel:
Test connection, sync now, validate token, send test webhook.

15. IntegrationLogsDrawer:
Logs table with success, warning, error.

16. TroubleshootingAssistant:
Suggested questions and AI answer.

17. SecuritySettingsPanel:
Masked secrets, rotate keys, audit log.

Design requirements:
- Arabic RTL
- Clean integrations dashboard
- Wizard-style setup
- Cards + logs + test buttons
- Friendly non-technical copy
- Use reusable components:
IntegrationsHeader, IntegrationHealthSummary, RecommendedSetupChecklist, IntegrationCategoryTabs, IntegrationCard, IntegrationStatusBadge, WhatsAppIntegrationWizard, MetaAdsIntegrationWizard, SnapchatIntegrationWizard, PaymentIntegrationWizard, POSIntegrationWizard, DeliveryAppsIntegrationPanel, WebhooksPanel, APIKeysPanel, ConnectionTestPanel, IntegrationLogsDrawer, TroubleshootingAssistant, SecuritySettingsPanel, FieldMappingTable, SyncStatusCard.
```

---

## 36. ملخص الشاشة في سطر واحد

**Integrations Setup Wizard هي شاشة ربط وإدارة التكاملات التي تجعل واتساب، الإعلانات، الدفع، POS، التوصيل، Webhooks وAPI تعمل داخل RestoMind AI بشكل آمن ومنظم.**
