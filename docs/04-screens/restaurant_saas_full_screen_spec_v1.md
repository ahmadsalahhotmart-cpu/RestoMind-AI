# Restaurant SaaS Full Screen Specification — V1

## AI Revenue Operating System for Restaurants

> وثيقة مرجعية شاملة لكل شاشات منصة SaaS المطاعم الذكية. تصلح كـ Project Context مع أدوات الذكاء الاصطناعي مثل Claude / Cursor / ChatGPT / v0 / Lovable / Figma AI.

---

## 1. تعريف المنتج

نحن نبني منصة SaaS ذكية للمطاعم في السوق السعودي والخليجي، هدفها أن تكون **نظام تشغيل ذكي لإيرادات ونمو المطاعم**. المنصة تجمع بيانات المبيعات، الطلبات، العملاء، المنتجات، الفروع، تطبيقات التوصيل، واتساب، الإعلانات، المخزون، المشتريات، الهالك، الموظفين والمناديب، ثم تحولها إلى قرارات وحملات وتقارير ذكية تساعد المطعم على زيادة المبيعات وتحسين صافي الربح وتقليل الاعتماد على تطبيقات التوصيل.

## 2. المبادئ الأساسية للشاشات

- كل شاشة يجب أن تجيب على: ماذا يحدث؟ لماذا يحدث؟ ماذا نفعل الآن؟
- الذكاء الاصطناعي يظهر كمستشار تنفيذي: توصية + سبب + أثر متوقع + زر تنفيذ.
- التصميم Arabic-first، مناسب للسوق السعودي والخليجي، بسيط، فخم، وسهل لصاحب مطعم غير تقني.
- النسخة الاستثمارية يجب أن تُظهر كل الإمكانيات حتى لو بعض التكاملات تستخدم Mock Data واقعية.
- المنتج Modular حتى لا نعيد البرمجة من الصفر لاحقًا.

## 3. الأدوار الرئيسية

- **Super Admin:** مالك منصة SaaS.
- **Restaurant Owner:** صاحب المطعم.
- **Branch Manager:** مدير فرع.
- **Accountant:** المحاسب.
- **Marketing Manager:** مسؤول التسويق.
- **Order Agent:** موظف الطلبات.
- **Inventory Manager:** مسؤول المخزون.
- **Driver:** المندوب.
- **Customer:** العميل النهائي في صفحة الطلب/المنيو.

---
## 4. جدول الشاشات الكامل

| # | Module | Screen | Purpose | Users | AI Role | Main Actions |
|---:|---|---|---|---|---|---|
| 1 | Super Admin | Super Admin Dashboard | مراقبة منصة SaaS بالكامل: المطاعم، الاشتراكات، الإيرادات، الاستخدام، والتنبيهات. | Super Admin | تلخيص أداء المنصة، كشف المطاعم المعرضة للإلغاء، اقتراح فرص Upsell. | فتح مطعم، تصدير تقرير، تعديل باقة. |
| 2 | Super Admin | Restaurants Management | إدارة كل المطاعم المشتركة وحالتها واستخدامها. | Super Admin | تصنيف المطاعم حسب الاستخدام والربحية واحتمالية الإلغاء. | بحث، فلترة، فتح حساب، تعطيل/تفعيل. |
| 3 | Super Admin | Restaurant Account Details | تفاصيل حساب مطعم واحد من جهة مالك المنصة. | Super Admin | تلخيص حالة المطعم واقتراح تدخل دعم أو ترقية. | تغيير باقة، إضافة Credits، فتح سجل الاستخدام. |
| 4 | Super Admin | Subscription Plans | إدارة الباقات وحدود الاستخدام والـ Add-ons. | Super Admin | تحليل هامش ربح كل باقة واقتراح حدود مناسبة. | إنشاء/تعديل باقة، تفعيل Add-on. |
| 5 | Super Admin | Billing & Payments | إدارة الفواتير والمدفوعات والمتأخرات. | Super Admin / Finance | توقع تأخر الدفع واقتراح رسائل تذكير. | إرسال فاتورة، تسجيل دفعة، إضافة خصم. |
| 6 | Super Admin | AI Usage Monitor | مراقبة تكلفة الذكاء الاصطناعي واستخدام التوكن والصور والرسائل. | Super Admin | كشف الاستخدام المرتفع واقتراح تقليل التكلفة. | تحديد Limits، إضافة Credits، إيقاف ميزة. |
| 7 | Super Admin | Platform Settings | إعدادات المنصة العامة: الدول، العملات، اللغات، الأمان، AI، واتساب. | Super Admin | اقتراح إعدادات حسب الدولة وتحذير من إعدادات ناقصة. | تعديل وحفظ الإعدادات. |
| 8 | Onboarding | Create Restaurant | إنشاء حساب مطعم جديد. | Super Admin / Owner | اقتراح إعدادات أولية حسب نوع المطعم. | إنشاء حساب، حفظ مسودة، إرسال دعوة. |
| 9 | Onboarding | Brand & Identity Setup | إدخال هوية المطعم ليستخدمها AI في المحتوى والحملات. | Owner / Marketing | توليد Brand Voice وVisual Style وتحليل اكتمال الهوية. | رفع شعار، إضافة ألوان، اعتماد النبرة. |
| 10 | Onboarding | Branches Setup | إعداد الفروع ومناطق التوصيل. | Owner / Branch Manager | اقتراح مناطق وتغطية حسب المدينة. | إضافة فرع، تعديل، ربط مدير. |
| 11 | Onboarding | Sales Channels Setup | تحديد مصادر البيع: صالة، سفري، واتساب، تطبيقات، موقع، مناديب. | Owner / Accountant | اقتراح القنوات الأهم للتحليل. | تفعيل قناة، تحديد تكاليف، حفظ. |
| 12 | Onboarding | Delivery Apps Setup | إضافة تطبيقات التوصيل ونسب العمولات. | Owner / Accountant | تحليل أثر العمولة على الربح واقتراح بدائل. | إضافة تطبيق، تعديل عمولة، رفع تقرير. |
| 13 | Onboarding | Products Import | استيراد وإضافة منتجات المنيو. | Owner / Marketing / Inventory | تنظيف وتصنيف المنتجات وكتابة أوصاف أولية. | رفع Excel، إضافة منتج، مراجعة وحفظ. |
| 14 | Onboarding | Customers Import | استيراد قاعدة العملاء من ملفات أو واتساب أو POS. | Owner / Marketing | تنظيف البيانات ودمج المكرر وتصنيف العملاء. | رفع ملف، دمج، حفظ. |
| 15 | Onboarding | AI Brand Training | تدريب AI على اللهجة والهوية والعروض وقواعد البراند. | Owner / Marketing | توليد قواعد نبرة، عروض، رسائل، وبرومبتات بصرية. | اعتماد النبرة، تعديل القواعد، حفظ. |
| 16 | Onboarding | Onboarding Completion | عرض نسبة اكتمال الإعداد وما ينقص قبل الدخول. | Owner | اقتراح الخطوة التالية حسب البيانات الناقصة. | الدخول للداشبورد، إكمال البيانات. |
| 17 | Core | Main Dashboard | أهم شاشة تنفيذية تعرض المبيعات، الربح، الطلبات، القنوات، التنبيهات، والفرص. | Owner / Manager / Accountant / Marketing | توصية اليوم، تفسير الأرقام، كشف مشاكل وفرص. | إنشاء حملة، فتح تقرير، تصدير ملخص. |
| 18 | Core | AI Daily Advisor | مستشار يومي يحدد أهم قرار يجب أخذه اليوم. | Owner / Marketing / Manager | اقتراح منتج، جمهور، توقيت، قناة، وسبب التوصية. | اعتماد، إنشاء حملة، حفظ لاحقًا، رفض. |
| 19 | Core | Notifications & Alerts Center | مركز تنبيهات المبيعات والمخزون والعملاء والحملات والمناديب. | All roles حسب الصلاحية | تصنيف التنبيهات حسب الخطورة واقتراح حل. | فتح المشكلة، تنفيذ الإجراء، تجاهل. |
| 20 | Core | Restaurant Profile | إدارة بيانات المطعم الأساسية. | Owner | تحليل اكتمال البيانات واقتراح تحسين الوصف. | تعديل، حفظ، رفع أصول. |
| 21 | Core | Branches Management | إدارة الفروع ومقارنة أدائها. | Owner / Branch Manager | كشف الفرع الضعيف واقتراح تحسينات. | إضافة فرع، فتح تفاصيل، تصدير. |
| 22 | Core | Team Users | إدارة مستخدمي المطعم وحالاتهم. | Owner | اقتراح صلاحيات حسب الدور وكشف مستخدمين غير نشطين. | دعوة مستخدم، تعديل دور، تعطيل. |
| 23 | Sales & Profit | Sales Overview | تحليل المبيعات عبر الزمن واليوم والأسبوع والشهر. | Owner / Accountant / Manager | توقع نهاية الشهر وشرح أسباب الارتفاع/الانخفاض. | فلترة، مقارنة، تصدير. |
| 24 | Sales & Profit | Sales Channels Comparison | مقارنة ربحية ومبيعات كل قناة بيع. | Owner / Accountant / Marketing | تحديد أفضل وأسوأ قناة ربحية واقتراح تحويل العملاء. | فتح قناة، إنشاء حملة، تصدير. |
| 25 | Sales & Profit | Delivery App Profitability | تحليل ربحية تطبيقات التوصيل والعمولات. | Owner / Accountant | كشف التطبيقات التي تأكل الهامش واقتراح واتساب بديل. | رفع تقرير، تعديل عمولة، إنشاء حملة تحويل. |
| 26 | Sales & Profit | Profit Simulator | محاكاة تأثير السعر والخصم والعمولة والتوصيل على الربح. | Owner / Accountant / Marketing | تقييم سلامة العرض واقتراح خصم آمن. | تشغيل محاكاة، حفظ سيناريو، تحويل لعرض. |
| 27 | Sales & Profit | Financial Reports | تقارير مالية حسب الفترة والفرع والقناة والمنتج. | Owner / Accountant | تلخيص مالي واستخراج تسرب الربح. | تصدير PDF/Excel، إرسال للإدارة. |
| 28 | Orders | Orders Inbox | إدارة كل الطلبات من كل القنوات في مكان واحد. | Order Agent / Manager | كشف التأخير وتوقع ضغط الطلبات. | تغيير حالة، فتح طلب، إسناد مندوب. |
| 29 | Orders | Order Details | تفاصيل طلب واحد: العميل، المنتجات، الدفع، المصدر، الحالة، المندوب. | Order Agent / Manager / Driver | اقتراح Upsell ورد مناسب وكشف عميل VIP. | تحديث حالة، إرسال واتساب، طباعة. |
| 30 | Orders | Kitchen / Preparation Board | لوحة تحضير الطلبات للمطبخ. | Kitchen / Manager | ترتيب الأولويات وتنبيه تأخير التحضير. | بدء التحضير، جاهز، إبلاغ. |
| 31 | Orders | Order Source Analytics | تحليل الطلبات حسب مصدرها. | Owner / Manager / Marketing | كشف المصدر الأعلى جودة ومصدر الإلغاءات. | فلترة، تصدير، إنشاء حملة. |
| 32 | Orders | AI Order Insights | رؤى ذكية من بيانات الطلبات: أوقات، مناطق، منتجات، تأخيرات. | Owner / Manager | تلخيص أنماط الطلب واقتراح تحسينات. | اعتماد توصية، فتح بيانات، تقرير. |
| 33 | Products | Products List | قائمة منتجات المنيو مع السعر والتكلفة والهامش والمبيعات. | Owner / Marketing / Inventory | اقتراح منتجات للتسويق وكشف هامش ضعيف. | إضافة، تعديل، إيقاف، فتح تفاصيل. |
| 34 | Products | Product Details | تفاصيل المنتج وأدائه ومكوناته وعملائه وقنواته. | Owner / Marketing / Inventory | تحليل المنتج، اقتراح عرض/سعر/وصف/صورة. | تعديل، إنشاء حملة، إنشاء محتوى. |
| 35 | Products | Product Intelligence | تصنيف المنتجات: Hero, Profit Stars, Hidden Gems, Discount Risk. | Owner / Marketing | تصنيف تلقائي وشرح السبب واقتراح إجراء. | إنشاء حملة، تحسين منتج. |
| 36 | Products | Menu Optimization | تحسين المنيو لزيادة الربح ومتوسط الطلب. | Owner / Marketing | اقتراح Bundles ورفع أسعار وترتيب منتجات. | اعتماد اقتراح، توليد وصف، تصدير خطة. |
| 37 | Products | AI Product Content | توليد محتوى المنتج: وصف، إعلان، واتساب، بوست، برومبت صورة/فيديو. | Marketing / Designer | توليد نسخ حسب الهوية والقناة. | توليد، نسخ، حفظ للحملة. |
| 38 | Products | Categories & Menu Structure | إدارة تصنيفات المنيو وترتيب المنتجات. | Owner / Marketing | اقتراح إعادة ترتيب المنيو وتصنيفات جديدة. | إضافة تصنيف، ترتيب، حفظ. |
| 39 | Customers CRM | Customers List | قاعدة العملاء الرئيسية. | Marketing / Owner / Order Agent | تصنيف العملاء وكشف المتوقفين وتوقع الرجوع. | بحث، فلترة، فتح عميل، تصدير. |
| 40 | Customers CRM | Customer Profile | ملف عميل تفصيلي وسجل الطلبات والحملات والتفضيلات. | Marketing / Order Agent | اقتراح رسالة وعرض شخصي وتوقع الشراء. | إرسال رسالة، إنشاء طلب، إضافة ملاحظة. |
| 41 | Customers CRM | Customer Segments | شرائح العملاء الجاهزة والمخصصة. | Marketing / Owner | اقتراح حملة لكل شريحة وتوقع حجم الفرصة. | إنشاء حملة، تصدير، تعديل شرط. |
| 42 | Customers CRM | AI Customer Insights | رؤى ذكية حول سلوك العملاء والمناطق والقيمة. | Owner / Marketing | تلخيص السلوك واقتراح Retention Plan. | إنشاء حملة، فتح شريحة، تصدير. |
| 43 | Customers CRM | Loyalty & Retention | إدارة الولاء والاسترجاع والمكافآت. | Marketing / Owner | اقتراح برنامج ولاء وعروض VIP واسترجاع. | إطلاق حملة، إرسال مكافأة، تعديل قواعد. |
| 44 | WhatsApp | WhatsApp Inbox | صندوق محادثات واتساب منظم. | Order Agent / Marketing | تصنيف المحادثات وكشف نية الشراء واقتراح رد. | رد، تحويل لطلب، تعيين موظف. |
| 45 | WhatsApp | AI Reply Assistant | مساعد ردود ذكي حسب العميل والمنتج والعرض والسياسة. | Order Agent / Marketing | توليد رد مناسب واقتراح Upsell. | استخدام الرد، تعديل، حفظ قالب. |
| 46 | WhatsApp | WhatsApp Campaigns | إنشاء حملات واتساب للعملاء والشرائح. | Marketing / Owner | اقتراح رسالة وشريحة وتوقيت وتوقع نتائج. | إنشاء، معاينة، إرسال/تصدير، إيقاف. |
| 47 | WhatsApp | Message Templates | قوالب رسائل واتساب المعتمدة. | Marketing / Order Agent | تحسين النص وتوليد Variations حسب اللهجة. | إنشاء قالب، تعديل، اعتماد. |
| 48 | WhatsApp | WhatsApp Analytics | تحليل واتساب كقناة مبيعات. | Marketing / Owner | تحليل أفضل الرسائل والشرائح واقتراح تحسين. | فتح حملة، تصدير، إنشاء مشابهة. |
| 49 | AI Growth | AI Campaign Studio | مركز إنشاء الحملات الذكية من البيانات. | Marketing / Owner | اقتراح حملة كاملة: منتج، جمهور، قناة، توقيت، ميزانية. | إنشاء، معاينة، حفظ، موافقة. |
| 50 | AI Growth | AI Offer Generator | توليد عروض مربحة وآمنة. | Marketing / Owner | حساب خطورة الخصم واقتراح عرض وبدائل. | اعتماد العرض، تعديل، تحويل لحملة. |
| 51 | AI Growth | Ad Copy Generator | توليد نصوص إعلانية متعددة. | Marketing | نسخ سعودية وفصحى وقصيرة وقوية للبيع. | توليد، نسخ، حفظ. |
| 52 | AI Growth | Creative Prompt Generator | توليد برومبتات صور وفيديو للحملات. | Marketing / Designer | برومبتات حسب الهوية والقناة مع Negative Prompt. | نسخ، حفظ، توليد Variations. |
| 53 | AI Growth | Campaign Preview | معاينة الحملة قبل التنفيذ. | Marketing / Owner | مراجعة جودة الحملة واكتشاف الضعف قبل الإطلاق. | اعتماد، تعديل، إرسال للموافقة. |
| 54 | AI Growth | Campaign Results | تحليل نتائج الحملات. | Marketing / Owner | شرح سبب النجاح/الفشل واقتراح الحملة القادمة. | تصدير، إعادة تشغيل، نسخة محسنة. |
| 55 | AI Growth | Social Media Calendar | تقويم محتوى السوشيال. | Marketing | اقتراح جدول محتوى حسب المبيعات والمناسبات. | إضافة منشور، توليد، جدولة. |
| 56 | AI Growth | Content Generator | توليد محتوى سوشيال كامل. | Marketing | كابشن، ستوري، ريلز، فويس أوفر، هاشتاقات. | توليد، حفظ، إرسال للتقويم. |
| 57 | Inventory | Inventory Dashboard | لوحة المخزون والتنبيهات. | Inventory / Manager / Owner | توقع النقص، اقتراح شراء، كشف استهلاك غير طبيعي. | إضافة مادة، أمر شراء، تصدير. |
| 58 | Inventory | Raw Materials | إدارة المواد الخام والكميات والتكلفة والانتهاء. | Inventory | كشف مواد قاربت الانتهاء وتحليل أثر السعر. | إضافة، تحديث كمية، ربط بوصفة. |
| 59 | Inventory | Purchases | إدارة أوامر الشراء والفواتير. | Inventory / Accountant | اقتراح طلب شراء وتحليل المورد الأفضل. | إنشاء أمر، اعتماد، استلام. |
| 60 | Inventory | Suppliers | إدارة الموردين والأسعار والالتزام. | Inventory / Accountant | كشف المورد الأعلى تكلفة واقتراح تفاوض. | إضافة، تعديل، فتح سجل. |
| 61 | Inventory | Waste Management | تسجيل وتحليل الهالك. | Inventory / Manager / Owner | كشف أسباب الهالك المتكررة واقتراح تقليلها. | إضافة هالك، فتح تقرير. |
| 62 | Cost Control | Recipes | ربط المنتجات بالمواد الخام لحساب التكلفة الدقيقة. | Inventory / Owner | حساب تكلفة المنتج وكشف انخفاض الهامش. | إضافة Recipe، تحديث تكلفة. |
| 63 | Cost Control | Cost Changes | متابعة تغير تكلفة المواد وتأثيرها على المنتجات. | Owner / Accountant / Inventory | تحليل أثر التكلفة واقتراح رفع سعر. | فتح منتج، تعديل سعر، تقرير. |
| 64 | Cost Control | Pricing Advisor | مستشار تسعير ذكي. | Owner / Accountant / Marketing | اقتراح سعر وBundle وتحليل مخاطر الطلب. | اعتماد سعر، حفظ سيناريو. |
| 65 | Delivery | Drivers Dashboard | لوحة متابعة التوصيل والمناديب. | Manager / Owner | كشف ضغط التوصيل واقتراح توزيع. | إسناد طلب، فتح مندوب. |
| 66 | Delivery | Drivers List | قائمة المناديب وأدائهم. | Manager | تصنيف المناديب وكشف الضعف. | إضافة مندوب، تعديل، فتح تفاصيل. |
| 67 | Delivery | Driver Order View | واجهة طلبات المندوب. | Driver | اقتراح ترتيب الطلبات وتنبيه تأخير. | استلام، في الطريق، تم التسليم. |
| 68 | Delivery | Delivery Performance | تحليل أداء التوصيل والمناطق. | Owner / Manager | تحليل التأخير واقتراح توزيع مناطق. | فتح منطقة، فتح مندوب، تقرير. |
| 69 | Employees | Employees List | إدارة الموظفين. | Owner / Manager | كشف ضعف الالتزام واقتراح توزيع. | إضافة، تعديل، إيقاف. |
| 70 | Employees | Attendance | الحضور والانصراف والتأخير. | Manager / Owner | كشف أنماط التأخير وتلخيص الالتزام. | تسجيل، تعديل، اعتماد. |
| 71 | Employees | Shifts | إدارة الورديات. | Manager | اقتراح ورديات حسب ضغط الطلبات. | إنشاء، تعديل، نسخ أسبوع. |
| 72 | Employees | Employee Performance | تحليل أداء الموظفين. | Owner / Manager | تلخيص الأداء وكشف المتميز والمشاكل. | ملاحظة، تقرير، فتح ملف. |
| 73 | Admin | Roles & Permissions | إدارة الصلاحيات التفصيلية. | Owner / Super Admin | اقتراح صلاحيات حسب الدور وتحذير من صلاحيات خطرة. | إنشاء دور، تعديل، تطبيق. |
| 74 | Reports | Reports Center | مركز كل التقارير. | Owner / Accountant / Marketing / Manager | تلخيص التقارير واقتراح أهم تقرير اليوم. | فتح، تصدير، جدولة. |
| 75 | Reports | Owner Daily Report | تقرير يومي لصاحب المطعم. | Owner | أفضل 5 نجاحات، أهم 5 مشاكل، قرار الغد. | تصدير، إرسال، إنشاء حملة. |
| 76 | Reports | Marketing Report | تقرير التسويق والحملات والعملاء. | Marketing / Owner | اقتراح حملة جديدة وتحسين الرسائل. | تصدير، فتح Campaign Studio. |
| 77 | Reports | Finance Report | تقرير مالي تفصيلي. | Accountant / Owner | كشف تسرب الربح واقتراح خفض تكلفة. | تصدير PDF/Excel. |
| 78 | Reports | Operations Report | تقرير تشغيل: مخزون، هالك، موظفين، مناديب. | Manager / Owner | كشف أكبر مشكلة تشغيلية وتوقع ضغط الغد. | تصدير، فتح مشكلة. |
| 79 | Integrations | Integrations Center | ربط الأدوات الخارجية. | Owner / Super Admin | اقتراح تكاملات وكشف اتصال معطل. | ربط، فصل، اختبار اتصال. |
| 80 | Integrations | API & Webhooks | تكاملات تقنية متقدمة. | Technical Admin | تلخيص Logs واقتراح حل للأخطاء. | إنشاء Key، اختبار Webhook. |
| 81 | Settings | Settings | إعدادات حساب المطعم. | Owner | اقتراح إعدادات حسب الدولة وتحذير من نقص. | تعديل، حفظ. |
| 82 | Settings | Subscription & Billing for Restaurant | إدارة اشتراك المطعم واستهلاكه. | Owner | اقتراح ترقية وتحذير من قرب نفاد الرصيد. | ترقية، شراء Credits، تحميل فاتورة. |
| 83 | Mobile | Owner Mobile Dashboard | واجهة موبايل مختصرة لصاحب المطعم. | Owner | تلخيص يومي وتنبيه قرار عاجل. | اعتماد حملة، عرض تقرير. |
| 84 | Mobile | Driver Mobile App | واجهة المندوب للموبايل. | Driver | ترتيب الطلبات وتنبيه تأخير. | استلام، تسليم، مشكلة. |
| 85 | Customer | Customer Ordering Page | صفحة طلب للعميل لتقليل الاعتماد على تطبيقات التوصيل. | Customer | اقتراح منتجات وUpsell حسب السلوك. | إضافة للسلة، إتمام طلب. |
| 86 | Customer | Public Digital Menu | منيو عام قابل للمشاركة. | Customer / Owner | ترتيب المنتجات حسب الشعبية والهامش. | طلب واتساب، مشاركة. |
| 87 | Support | Support & Help Center | مركز الدعم والتعلم. | All Users | مساعد دعم ذكي واقتراح مقال حسب المشكلة. | بحث، فتح تذكرة، مشاهدة شرح. |

---
## 5. تفاصيل تصميم كل شاشة — Template إلزامي عند التنفيذ

عند البدء في تصميم أو برمجة أي شاشة من الجدول، يجب تحويلها للتفصيل التالي:

```markdown
# Screen Name

## الهدف
ما المشكلة التي تحلها الشاشة؟

## المستخدمون
من يرى هذه الشاشة؟ وما الذي لا يجب أن يراه؟

## Layout
- Header
- Primary KPI Cards
- Main Table / Chart / Board
- AI Recommendation Card
- Filters
- Actions

## البيانات المطلوبة
- الحقول
- الجداول
- العلاقات
- Mock Data للنسخة الاستثمارية

## AI Behavior
- Input Data
- Prompt Purpose
- Output Format
- Confidence / Reasoning Summary
- Suggested Action

## الحالات
- Empty State
- Loading State
- Error State
- Permission Denied

## Microcopy
نصوص الأزرار، التنبيهات، الرسائل، وتفسير الأرقام.

## API Requirements
Endpoints المطلوبة لاحقًا.

## UX Notes
كيف نجعل الشاشة بسيطة ومبهرة وسهلة؟
```

---
## 6. الشاشات الأعلى أولوية بصريًا للنسخة الاستثمارية

1. Main Dashboard
2. AI Daily Advisor
3. Sales Channels Comparison
4. Delivery App Profitability
5. Product Intelligence
6. Customer Segments
7. WhatsApp Campaigns
8. AI Campaign Studio
9. Campaign Preview
10. Campaign Results
11. Inventory Dashboard
12. Reports Center
13. Super Admin Dashboard

---
## 7. سيناريو المستثمر الأساسي

مطعم برجر سعودي لديه 3 فروع. النظام يوضح أن تطبيقات التوصيل تحقق مبيعات مرتفعة لكنها أقل ربحية بسبب العمولات. يكتشف AI أن هناك 386 عميلًا متوقفًا في واتساب، وأن منتج البرجر المدخن عالي الهامش وضعيف المبيعات يوم الاثنين. النظام يقترح حملة، يولد العرض، رسالة واتساب، إعلان Meta، برومبت تصميم، الجمهور، الميزانية، والتوقيت. بعد الحملة يعرض النتائج: عدد الرسائل، الردود، الطلبات، المبيعات، صافي الربح، وROAS.

---
## 8. Master Prompt للاستخدام مع أدوات AI

```text
You are building an investor-ready AI SaaS platform for restaurants in the Saudi/GCC market. The product is an AI Revenue Operating System for restaurants. It includes modules for Super Admin, onboarding, dashboards, sales and profit intelligence, orders, products, customers CRM, WhatsApp sales, AI campaign studio, ads and social content, inventory, purchases, recipe costing, pricing, delivery drivers, employees, roles, reports, integrations, owner mobile dashboard, driver app, customer ordering page, and public digital menu.

Use the attached full screen specification as the single source of truth. For any screen, follow its purpose, users, AI role, and actions. The UI should be Arabic-first, premium, simple, data-driven, suitable for Saudi/GCC restaurant owners, and strong enough to impress investors. AI should act as an executive advisor that turns restaurant data into decisions, campaigns, offers, WhatsApp messages, and operational recommendations.
```

---
## 9. المرحلة التالية

بعد هذه الوثيقة، يتم تفصيل كل شاشة واحدة واحدة إلى: Layout كامل، مكونات UI، بيانات Mock، نصوص Microcopy، حالات Empty/Loading/Error، الصلاحيات، الـ APIs، والبرومبتات الداخلية للذكاء الاصطناعي.
