# RestoMind AI — Mock Data Specification  
## مواصفات البيانات التجريبية للواجهات والـ MVP

---

## 0. الهدف من هذا الملف

هذا الملف يحدد كل البيانات التجريبية التي سيتم استخدامها في بناء النسخة الأولى من **RestoMind AI** قبل ربط قاعدة البيانات الحقيقية.

الغرض من الـ Mock Data:

```text
إظهار الواجهات بشكل قوي وواقعي
اختبار الـ UI والـ UX قبل الباك اند
تسهيل بناء الشاشات بسرعة
تقليل الاعتماد المبكر على API
مساعدة Claude / Cursor / Codex على توليد واجهات أفضل
تجهيز Seed Data لاحقًا لقاعدة البيانات
```

---

## 1. قواعد عامة للـ Mock Data

## 1.1 يجب أن تكون البيانات واقعية

لا تستخدم بيانات مثل:

```text
Test 1
Product A
User 1
Lorem ipsum
```

استخدم بيانات مطاعم حقيقية الطابع.

---

## 1.2 السوق المستهدف

البيانات التجريبية يجب أن تناسب:

```text
السوق السعودي
مطاعم وكافيهات
طلبات داخلية وخارجية
واتساب
طلب مباشر
تطبيقات توصيل
```

---

## 1.3 اللغة

الواجهة قد تكون عربية أو إنجليزية، لكن في الـ MVP نفضل استخدام:

```text
Arabic-first data
English-friendly keys
```

مثال:

```ts
name: "Smoke Combo"
nameAr: "كومبو سموك"
```

---

## 1.4 العملة

```text
SAR
```

---

## 1.5 التوقيت

استخدم timezone:

```text
Asia/Riyadh
```

---

# 2. Demo Tenant

## 2.1 Tenant

```ts
export const mockTenant = {
  id: "tenant_smoke_house",
  name: "Smoke House Group",
  slug: "smoke-house-group",
  status: "active",
  plan: "growth",
  currency: "SAR",
  country: "Saudi Arabia",
  timezone: "Asia/Riyadh",
  createdAt: "2026-01-10T08:00:00.000Z"
}
```

---

# 3. Demo Restaurant

## 3.1 Restaurant

```ts
export const mockRestaurant = {
  id: "rest_smoke_house",
  tenantId: "tenant_smoke_house",
  name: "Smoke House",
  nameAr: "سموك هاوس",
  slug: "smoke-house",
  description: "Premium smoked burgers, grilled meals, and direct ordering experiences.",
  descriptionAr: "مطعم متخصص في البرجر المدخن والوجبات المشوية وتجربة الطلب المباشر.",
  country: "Saudi Arabia",
  city: "Riyadh",
  currency: "SAR",
  timezone: "Asia/Riyadh",
  language: "ar",
  status: "active",
  logoUrl: "/assets/mock/logos/smoke-house-logo.svg",
  brandColor: "#0F4F4A",
  createdAt: "2026-01-10T08:00:00.000Z"
}
```

---

# 4. Branches

## 4.1 Branch List

نحتاج 3 فروع رئيسية:

```ts
export const mockBranches = [
  {
    id: "branch_riyadh",
    tenantId: "tenant_smoke_house",
    restaurantId: "rest_smoke_house",
    name: "Riyadh Branch",
    nameAr: "فرع الرياض",
    city: "Riyadh",
    area: "Al Olaya",
    address: "Olaya Street, Riyadh",
    phone: "+966500000001",
    status: "active",
    healthScore: 92,
    managerUserId: "user_branch_manager_riyadh",
    openingHours: {
      saturday: "12:00-02:00",
      sunday: "12:00-02:00",
      monday: "12:00-02:00",
      tuesday: "12:00-02:00",
      wednesday: "12:00-02:00",
      thursday: "12:00-03:00",
      friday: "13:00-03:00"
    }
  },
  {
    id: "branch_jeddah",
    tenantId: "tenant_smoke_house",
    restaurantId: "rest_smoke_house",
    name: "Jeddah Branch",
    nameAr: "فرع جدة",
    city: "Jeddah",
    area: "Al Rawdah",
    address: "Al Rawdah District, Jeddah",
    phone: "+966500000002",
    status: "active",
    healthScore: 78,
    managerUserId: "user_branch_manager_jeddah",
    openingHours: {
      saturday: "12:00-02:00",
      sunday: "12:00-02:00",
      monday: "12:00-02:00",
      tuesday: "12:00-02:00",
      wednesday: "12:00-02:00",
      thursday: "12:00-03:00",
      friday: "13:00-03:00"
    }
  },
  {
    id: "branch_dammam",
    tenantId: "tenant_smoke_house",
    restaurantId: "rest_smoke_house",
    name: "Dammam Branch",
    nameAr: "فرع الدمام",
    city: "Dammam",
    area: "Al Faisaliyah",
    address: "Al Faisaliyah, Dammam",
    phone: "+966500000003",
    status: "active",
    healthScore: 84,
    managerUserId: "user_branch_manager_dammam",
    openingHours: {
      saturday: "12:00-01:00",
      sunday: "12:00-01:00",
      monday: "12:00-01:00",
      tuesday: "12:00-01:00",
      wednesday: "12:00-01:00",
      thursday: "12:00-02:00",
      friday: "13:00-02:00"
    }
  }
]
```

---

# 5. Users & Roles

## 5.1 Roles

```ts
export const mockRoles = [
  {
    id: "role_owner",
    name: "Owner",
    nameAr: "المالك",
    code: "owner",
    scope: "tenant"
  },
  {
    id: "role_admin",
    name: "Admin",
    nameAr: "مدير النظام",
    code: "admin",
    scope: "restaurant"
  },
  {
    id: "role_branch_manager",
    name: "Branch Manager",
    nameAr: "مدير الفرع",
    code: "branch_manager",
    scope: "branch"
  },
  {
    id: "role_cashier",
    name: "Cashier",
    nameAr: "كاشير",
    code: "cashier",
    scope: "branch"
  },
  {
    id: "role_kitchen",
    name: "Kitchen Staff",
    nameAr: "فريق المطبخ",
    code: "kitchen_staff",
    scope: "branch"
  },
  {
    id: "role_marketing",
    name: "Marketing Manager",
    nameAr: "مدير التسويق",
    code: "marketing_manager",
    scope: "restaurant"
  },
  {
    id: "role_accountant",
    name: "Accountant",
    nameAr: "محاسب",
    code: "accountant",
    scope: "restaurant"
  },
  {
    id: "role_inventory",
    name: "Inventory Manager",
    nameAr: "مسؤول المخزون",
    code: "inventory_manager",
    scope: "branch"
  }
]
```

## 5.2 Users

```ts
export const mockUsers = [
  {
    id: "user_owner",
    tenantId: "tenant_smoke_house",
    name: "Fahad Al-Qahtani",
    nameAr: "فهد القحطاني",
    email: "owner@smokehouse.sa",
    phone: "+966511111111",
    role: "owner",
    avatarUrl: "/assets/mock/avatars/owner.png",
    status: "active",
    branchId: null
  },
  {
    id: "user_branch_manager_riyadh",
    tenantId: "tenant_smoke_house",
    name: "Noura Al-Harbi",
    nameAr: "نورة الحربي",
    email: "riyadh.manager@smokehouse.sa",
    phone: "+966522222221",
    role: "branch_manager",
    avatarUrl: "/assets/mock/avatars/noura.png",
    status: "active",
    branchId: "branch_riyadh"
  },
  {
    id: "user_branch_manager_jeddah",
    tenantId: "tenant_smoke_house",
    name: "Abdullah Al-Shehri",
    nameAr: "عبدالله الشهري",
    email: "jeddah.manager@smokehouse.sa",
    phone: "+966522222222",
    role: "branch_manager",
    avatarUrl: "/assets/mock/avatars/abdullah.png",
    status: "active",
    branchId: "branch_jeddah"
  },
  {
    id: "user_cashier_riyadh",
    tenantId: "tenant_smoke_house",
    name: "Sara Al-Otaibi",
    nameAr: "سارة العتيبي",
    email: "cashier.riyadh@smokehouse.sa",
    phone: "+966533333331",
    role: "cashier",
    avatarUrl: "/assets/mock/avatars/sara.png",
    status: "active",
    branchId: "branch_riyadh"
  },
  {
    id: "user_kitchen_riyadh",
    tenantId: "tenant_smoke_house",
    name: "Khaled Al-Mutairi",
    nameAr: "خالد المطيري",
    email: "kitchen.riyadh@smokehouse.sa",
    phone: "+966544444441",
    role: "kitchen_staff",
    avatarUrl: "/assets/mock/avatars/khaled.png",
    status: "active",
    branchId: "branch_riyadh"
  },
  {
    id: "user_marketing",
    tenantId: "tenant_smoke_house",
    name: "Lama Al-Zahrani",
    nameAr: "لمى الزهراني",
    email: "marketing@smokehouse.sa",
    phone: "+966555555551",
    role: "marketing_manager",
    avatarUrl: "/assets/mock/avatars/lama.png",
    status: "active",
    branchId: null
  },
  {
    id: "user_accountant",
    tenantId: "tenant_smoke_house",
    name: "Omar Al-Dossari",
    nameAr: "عمر الدوسري",
    email: "finance@smokehouse.sa",
    phone: "+966566666661",
    role: "accountant",
    avatarUrl: "/assets/mock/avatars/omar.png",
    status: "active",
    branchId: null
  }
]
```

---

# 6. Menu Categories

## 6.1 Categories

```ts
export const mockCategories = [
  {
    id: "cat_burgers",
    name: "Burgers",
    nameAr: "برجر",
    slug: "burgers",
    imageUrl: "/assets/mock/categories/burgers.png",
    sortOrder: 1,
    isActive: true
  },
  {
    id: "cat_grilled",
    name: "Grilled Meals",
    nameAr: "وجبات مشوية",
    slug: "grilled-meals",
    imageUrl: "/assets/mock/categories/grilled.png",
    sortOrder: 2,
    isActive: true
  },
  {
    id: "cat_combos",
    name: "Combos",
    nameAr: "كومبو",
    slug: "combos",
    imageUrl: "/assets/mock/categories/combos.png",
    sortOrder: 3,
    isActive: true
  },
  {
    id: "cat_sides",
    name: "Sides",
    nameAr: "إضافات جانبية",
    slug: "sides",
    imageUrl: "/assets/mock/categories/sides.png",
    sortOrder: 4,
    isActive: true
  },
  {
    id: "cat_drinks",
    name: "Drinks",
    nameAr: "مشروبات",
    slug: "drinks",
    imageUrl: "/assets/mock/categories/drinks.png",
    sortOrder: 5,
    isActive: true
  },
  {
    id: "cat_desserts",
    name: "Desserts",
    nameAr: "حلويات",
    slug: "desserts",
    imageUrl: "/assets/mock/categories/desserts.png",
    sortOrder: 6,
    isActive: true
  }
]
```

---

# 7. Products

## 7.1 Product Status Rules

كل منتج يجب أن يحتوي على:

```text
id
categoryId
name
nameAr
description
descriptionAr
imageUrl
basePrice
costPrice
marginPercentage
preparationTimeMinutes
isAvailable
isActive
popularityScore
stockStatus
tags
```

## 7.2 Products List

```ts
export const mockProducts = [
  {
    id: "prod_smoke_burger",
    categoryId: "cat_burgers",
    name: "Smoke Burger",
    nameAr: "سموك برجر",
    description: "Smoked beef patty, cheddar, caramelized onion, smoky sauce.",
    descriptionAr: "قطعة لحم مدخنة، شيدر، بصل مكرمل، وصوص سموكي.",
    imageUrl: "/assets/mock/products/smoke-burger.png",
    basePrice: 39,
    costPrice: 16,
    marginPercentage: 58.9,
    preparationTimeMinutes: 12,
    isAvailable: true,
    isActive: true,
    popularityScore: 94,
    stockStatus: "in_stock",
    tags: ["best_seller", "high_profit"]
  },
  {
    id: "prod_double_smoke",
    categoryId: "cat_burgers",
    name: "Double Smoke Burger",
    nameAr: "دبل سموك برجر",
    description: "Double smoked beef, double cheese, pickles, signature sauce.",
    descriptionAr: "قطعتان لحم مدخن، جبن مضاعف، مخلل، وصوص خاص.",
    imageUrl: "/assets/mock/products/double-smoke.png",
    basePrice: 49,
    costPrice: 22,
    marginPercentage: 55.1,
    preparationTimeMinutes: 14,
    isAvailable: true,
    isActive: true,
    popularityScore: 89,
    stockStatus: "in_stock",
    tags: ["popular"]
  },
  {
    id: "prod_brisket_burger",
    categoryId: "cat_burgers",
    name: "Brisket Burger",
    nameAr: "برجر بريسكيت",
    description: "Slow-cooked brisket, BBQ sauce, crispy onions.",
    descriptionAr: "بريسكيت مطهو ببطء، صوص باربكيو، وبصل مقرمش.",
    imageUrl: "/assets/mock/products/brisket-burger.png",
    basePrice: 57,
    costPrice: 31,
    marginPercentage: 45.6,
    preparationTimeMinutes: 16,
    isAvailable: true,
    isActive: true,
    popularityScore: 82,
    stockStatus: "low_stock",
    tags: ["premium", "low_stock"]
  },
  {
    id: "prod_grilled_chicken",
    categoryId: "cat_grilled",
    name: "Grilled Chicken Plate",
    nameAr: "طبق دجاج مشوي",
    description: "Charcoal grilled chicken served with rice and salad.",
    descriptionAr: "دجاج مشوي على الفحم يقدم مع أرز وسلطة.",
    imageUrl: "/assets/mock/products/grilled-chicken.png",
    basePrice: 42,
    costPrice: 18,
    marginPercentage: 57.1,
    preparationTimeMinutes: 18,
    isAvailable: true,
    isActive: true,
    popularityScore: 76,
    stockStatus: "in_stock",
    tags: ["lunch"]
  },
  {
    id: "prod_ribs_plate",
    categoryId: "cat_grilled",
    name: "Smoked Ribs Plate",
    nameAr: "طبق ريبز مدخن",
    description: "Smoked ribs with fries, coleslaw, and BBQ sauce.",
    descriptionAr: "ريبز مدخن مع بطاطس، كولسلو، وصوص باربكيو.",
    imageUrl: "/assets/mock/products/ribs-plate.png",
    basePrice: 68,
    costPrice: 39,
    marginPercentage: 42.6,
    preparationTimeMinutes: 22,
    isAvailable: false,
    isActive: true,
    popularityScore: 70,
    stockStatus: "out_of_stock",
    tags: ["premium", "out_of_stock"]
  },
  {
    id: "prod_smoke_combo",
    categoryId: "cat_combos",
    name: "Smoke Combo",
    nameAr: "كومبو سموك",
    description: "Smoke Burger, fries, drink, and smoky dip.",
    descriptionAr: "سموك برجر، بطاطس، مشروب، وصوص سموكي.",
    imageUrl: "/assets/mock/products/smoke-combo.png",
    basePrice: 59,
    costPrice: 25,
    marginPercentage: 57.6,
    preparationTimeMinutes: 15,
    isAvailable: true,
    isActive: true,
    popularityScore: 97,
    stockStatus: "in_stock",
    tags: ["best_seller", "ai_recommended", "high_profit"]
  },
  {
    id: "prod_family_box",
    categoryId: "cat_combos",
    name: "Family Smoke Box",
    nameAr: "بوكس العائلة المدخن",
    description: "4 burgers, 4 fries, 4 drinks, and 4 sauces.",
    descriptionAr: "٤ برجر، ٤ بطاطس، ٤ مشروبات، و٤ صوصات.",
    imageUrl: "/assets/mock/products/family-box.png",
    basePrice: 189,
    costPrice: 91,
    marginPercentage: 51.9,
    preparationTimeMinutes: 25,
    isAvailable: true,
    isActive: true,
    popularityScore: 83,
    stockStatus: "in_stock",
    tags: ["family", "weekend"]
  },
  {
    id: "prod_fries",
    categoryId: "cat_sides",
    name: "Crispy Fries",
    nameAr: "بطاطس مقرمشة",
    description: "Golden crispy fries with special seasoning.",
    descriptionAr: "بطاطس ذهبية مقرمشة بتتبيلة خاصة.",
    imageUrl: "/assets/mock/products/fries.png",
    basePrice: 12,
    costPrice: 4,
    marginPercentage: 66.7,
    preparationTimeMinutes: 6,
    isAvailable: true,
    isActive: true,
    popularityScore: 91,
    stockStatus: "low_stock",
    tags: ["addon", "low_stock"]
  },
  {
    id: "prod_onion_rings",
    categoryId: "cat_sides",
    name: "Onion Rings",
    nameAr: "حلقات بصل",
    description: "Crispy onion rings with smoky dip.",
    descriptionAr: "حلقات بصل مقرمشة مع صوص سموكي.",
    imageUrl: "/assets/mock/products/onion-rings.png",
    basePrice: 15,
    costPrice: 6,
    marginPercentage: 60,
    preparationTimeMinutes: 7,
    isAvailable: true,
    isActive: true,
    popularityScore: 68,
    stockStatus: "in_stock",
    tags: ["addon"]
  },
  {
    id: "prod_cola",
    categoryId: "cat_drinks",
    name: "Cola",
    nameAr: "كولا",
    description: "Chilled soft drink.",
    descriptionAr: "مشروب غازي بارد.",
    imageUrl: "/assets/mock/products/cola.png",
    basePrice: 7,
    costPrice: 2,
    marginPercentage: 71.4,
    preparationTimeMinutes: 1,
    isAvailable: true,
    isActive: true,
    popularityScore: 87,
    stockStatus: "in_stock",
    tags: ["drink"]
  },
  {
    id: "prod_iced_tea",
    categoryId: "cat_drinks",
    name: "Iced Tea",
    nameAr: "آيس تي",
    description: "Fresh iced tea with lemon.",
    descriptionAr: "شاي مثلج منعش بالليمون.",
    imageUrl: "/assets/mock/products/iced-tea.png",
    basePrice: 14,
    costPrice: 5,
    marginPercentage: 64.3,
    preparationTimeMinutes: 3,
    isAvailable: true,
    isActive: true,
    popularityScore: 63,
    stockStatus: "in_stock",
    tags: ["drink", "fresh"]
  },
  {
    id: "prod_brownie",
    categoryId: "cat_desserts",
    name: "Smoked Chocolate Brownie",
    nameAr: "براوني شوكولاتة مدخن",
    description: "Warm brownie with smoked chocolate sauce.",
    descriptionAr: "براوني دافئ مع صوص شوكولاتة مدخن.",
    imageUrl: "/assets/mock/products/brownie.png",
    basePrice: 21,
    costPrice: 8,
    marginPercentage: 61.9,
    preparationTimeMinutes: 8,
    isAvailable: true,
    isActive: true,
    popularityScore: 73,
    stockStatus: "in_stock",
    tags: ["dessert", "upsell"]
  }
]
```

---

# 8. Product Modifiers

## 8.1 Modifier Groups

```ts
export const mockModifierGroups = [
  {
    id: "mod_group_size",
    name: "Size",
    nameAr: "الحجم",
    minSelect: 1,
    maxSelect: 1,
    isRequired: true
  },
  {
    id: "mod_group_cheese",
    name: "Cheese",
    nameAr: "الجبن",
    minSelect: 0,
    maxSelect: 2,
    isRequired: false
  },
  {
    id: "mod_group_sauce",
    name: "Sauce",
    nameAr: "الصوص",
    minSelect: 0,
    maxSelect: 3,
    isRequired: false
  },
  {
    id: "mod_group_spice",
    name: "Spice Level",
    nameAr: "درجة الحار",
    minSelect: 1,
    maxSelect: 1,
    isRequired: false
  }
]
```

## 8.2 Modifiers

```ts
export const mockModifiers = [
  {
    id: "mod_size_regular",
    groupId: "mod_group_size",
    name: "Regular",
    nameAr: "عادي",
    priceDelta: 0
  },
  {
    id: "mod_size_large",
    groupId: "mod_group_size",
    name: "Large",
    nameAr: "كبير",
    priceDelta: 8
  },
  {
    id: "mod_cheddar",
    groupId: "mod_group_cheese",
    name: "Extra Cheddar",
    nameAr: "شيدر إضافي",
    priceDelta: 5
  },
  {
    id: "mod_smoky_sauce",
    groupId: "mod_group_sauce",
    name: "Smoky Sauce",
    nameAr: "صوص سموكي",
    priceDelta: 3
  },
  {
    id: "mod_bbq",
    groupId: "mod_group_sauce",
    name: "BBQ Sauce",
    nameAr: "صوص باربكيو",
    priceDelta: 3
  },
  {
    id: "mod_spice_mild",
    groupId: "mod_group_spice",
    name: "Mild",
    nameAr: "خفيف",
    priceDelta: 0
  },
  {
    id: "mod_spice_hot",
    groupId: "mod_group_spice",
    name: "Hot",
    nameAr: "حار",
    priceDelta: 0
  }
]
```

---

# 9. Customers

## 9.1 Customer Segments

```ts
export const mockCustomerSegments = [
  {
    id: "seg_vip",
    name: "VIP Customers",
    nameAr: "عملاء VIP",
    count: 124,
    description: "High spending repeat customers."
  },
  {
    id: "seg_inactive",
    name: "Inactive Customers",
    nameAr: "عملاء غير نشطين",
    count: 438,
    description: "No orders in the last 45 days."
  },
  {
    id: "seg_direct_ordering",
    name: "Direct Ordering Customers",
    nameAr: "عملاء الطلب المباشر",
    count: 892,
    description: "Customers who ordered through the direct ordering page."
  },
  {
    id: "seg_high_aov",
    name: "High AOV",
    nameAr: "متوسط طلب مرتفع",
    count: 211,
    description: "Customers with average order value above 85 SAR."
  }
]
```

## 9.2 Customers

```ts
export const mockCustomers = [
  {
    id: "cust_001",
    name: "Mohammed Al-Anazi",
    nameAr: "محمد العنزي",
    phone: "+966577000001",
    email: "mohammed@example.com",
    city: "Riyadh",
    area: "Al Olaya",
    totalOrders: 18,
    totalSpent: 1420,
    averageOrderValue: 78.9,
    lastOrderAt: "2026-06-01T18:40:00.000Z",
    segmentIds: ["seg_vip", "seg_direct_ordering"],
    status: "active"
  },
  {
    id: "cust_002",
    name: "Reem Al-Harbi",
    nameAr: "ريم الحربي",
    phone: "+966577000002",
    email: "reem@example.com",
    city: "Jeddah",
    area: "Al Rawdah",
    totalOrders: 7,
    totalSpent: 489,
    averageOrderValue: 69.8,
    lastOrderAt: "2026-05-31T21:12:00.000Z",
    segmentIds: ["seg_direct_ordering"],
    status: "active"
  },
  {
    id: "cust_003",
    name: "Abdulaziz Al-Qahtani",
    nameAr: "عبدالعزيز القحطاني",
    phone: "+966577000003",
    email: "abdulaziz@example.com",
    city: "Dammam",
    area: "Al Faisaliyah",
    totalOrders: 3,
    totalSpent: 187,
    averageOrderValue: 62.3,
    lastOrderAt: "2026-04-18T20:05:00.000Z",
    segmentIds: ["seg_inactive"],
    status: "inactive"
  }
]
```

---

# 10. Orders

## 10.1 Order Statuses

```ts
export const ORDER_STATUSES = [
  "new",
  "accepted",
  "preparing",
  "ready",
  "served",
  "delivered",
  "cancelled",
  "refunded",
  "delayed"
] as const
```

## 10.2 Order Sources

```ts
export const ORDER_SOURCES = [
  "smart_order_desk",
  "whatsapp",
  "direct_ordering",
  "delivery_apps",
  "dine_in",
  "phone"
] as const
```

## 10.3 Order Modes

```ts
export const ORDER_MODES = [
  "dine_in",
  "takeaway",
  "delivery"
] as const
```

## 10.4 Orders List

```ts
export const mockOrders = [
  {
    id: "order_1001",
    orderNumber: "#1001",
    tenantId: "tenant_smoke_house",
    restaurantId: "rest_smoke_house",
    branchId: "branch_riyadh",
    customerId: "cust_001",
    customerName: "Mohammed Al-Anazi",
    customerNameAr: "محمد العنزي",
    source: "direct_ordering",
    mode: "delivery",
    status: "preparing",
    paymentStatus: "paid",
    fulfillmentStatus: "in_kitchen",
    subtotal: 71,
    discountTotal: 5,
    taxTotal: 9.9,
    deliveryFee: 8,
    total: 83.9,
    currency: "SAR",
    itemsCount: 2,
    createdAt: "2026-06-01T18:42:00.000Z",
    acceptedAt: "2026-06-01T18:44:00.000Z",
    preparingAt: "2026-06-01T18:47:00.000Z",
    readyAt: null,
    completedAt: null,
    isDelayed: false,
    estimatedReadyAt: "2026-06-01T19:00:00.000Z"
  },
  {
    id: "order_1002",
    orderNumber: "#1002",
    tenantId: "tenant_smoke_house",
    restaurantId: "rest_smoke_house",
    branchId: "branch_jeddah",
    customerId: "cust_002",
    customerName: "Reem Al-Harbi",
    customerNameAr: "ريم الحربي",
    source: "whatsapp",
    mode: "takeaway",
    status: "delayed",
    paymentStatus: "pending",
    fulfillmentStatus: "preparing",
    subtotal: 118,
    discountTotal: 0,
    taxTotal: 17.7,
    deliveryFee: 0,
    total: 135.7,
    currency: "SAR",
    itemsCount: 3,
    createdAt: "2026-06-01T18:20:00.000Z",
    acceptedAt: "2026-06-01T18:23:00.000Z",
    preparingAt: "2026-06-01T18:25:00.000Z",
    readyAt: null,
    completedAt: null,
    isDelayed: true,
    estimatedReadyAt: "2026-06-01T18:45:00.000Z"
  },
  {
    id: "order_1003",
    orderNumber: "#1003",
    tenantId: "tenant_smoke_house",
    restaurantId: "rest_smoke_house",
    branchId: "branch_riyadh",
    customerId: null,
    customerName: "Walk-in Customer",
    customerNameAr: "عميل داخل الفرع",
    source: "smart_order_desk",
    mode: "dine_in",
    status: "ready",
    paymentStatus: "paid",
    fulfillmentStatus: "ready",
    subtotal: 59,
    discountTotal: 0,
    taxTotal: 8.85,
    deliveryFee: 0,
    total: 67.85,
    currency: "SAR",
    itemsCount: 1,
    tableNumber: "T-12",
    createdAt: "2026-06-01T18:32:00.000Z",
    acceptedAt: "2026-06-01T18:32:00.000Z",
    preparingAt: "2026-06-01T18:34:00.000Z",
    readyAt: "2026-06-01T18:48:00.000Z",
    completedAt: null,
    isDelayed: false,
    estimatedReadyAt: "2026-06-01T18:50:00.000Z"
  }
]
```

## 10.5 Order Items

```ts
export const mockOrderItems = [
  {
    id: "order_item_1001_1",
    orderId: "order_1001",
    productId: "prod_smoke_combo",
    nameSnapshot: "Smoke Combo",
    nameArSnapshot: "كومبو سموك",
    quantity: 1,
    priceSnapshot: 59,
    subtotal: 59,
    notes: "No pickles",
    status: "preparing",
    modifiers: [
      {
        name: "Extra Cheddar",
        nameAr: "شيدر إضافي",
        priceDelta: 5
      }
    ]
  },
  {
    id: "order_item_1001_2",
    orderId: "order_1001",
    productId: "prod_cola",
    nameSnapshot: "Cola",
    nameArSnapshot: "كولا",
    quantity: 1,
    priceSnapshot: 7,
    subtotal: 7,
    notes: "",
    status: "ready",
    modifiers: []
  }
]
```

---

# 11. KDS / Kitchen Mock Data

## 11.1 Kitchen Stations

```ts
export const mockKitchenStations = [
  {
    id: "station_grill",
    branchId: "branch_riyadh",
    name: "Grill Station",
    nameAr: "محطة الشوي",
    code: "grill",
    isActive: true
  },
  {
    id: "station_fryer",
    branchId: "branch_riyadh",
    name: "Fryer Station",
    nameAr: "محطة القلي",
    code: "fryer",
    isActive: true
  },
  {
    id: "station_assembly",
    branchId: "branch_riyadh",
    name: "Assembly",
    nameAr: "التجميع",
    code: "assembly",
    isActive: true
  },
  {
    id: "station_drinks",
    branchId: "branch_riyadh",
    name: "Drinks",
    nameAr: "المشروبات",
    code: "drinks",
    isActive: true
  }
]
```

## 11.2 KDS Orders

```ts
export const mockKdsOrders = [
  {
    id: "kds_order_1001",
    orderId: "order_1001",
    orderNumber: "#1001",
    branchId: "branch_riyadh",
    mode: "delivery",
    tableNumber: null,
    status: "preparing",
    priority: "normal",
    createdAt: "2026-06-01T18:42:00.000Z",
    startedAt: "2026-06-01T18:47:00.000Z",
    elapsedMinutes: 11,
    estimatedReadyMinutes: 18,
    isDelayed: false,
    items: [
      {
        id: "kds_item_1",
        name: "Smoke Combo",
        nameAr: "كومبو سموك",
        quantity: 1,
        station: "assembly",
        status: "preparing",
        notes: "No pickles"
      },
      {
        id: "kds_item_2",
        name: "Cola",
        nameAr: "كولا",
        quantity: 1,
        station: "drinks",
        status: "ready",
        notes: ""
      }
    ]
  },
  {
    id: "kds_order_1002",
    orderId: "order_1002",
    orderNumber: "#1002",
    branchId: "branch_jeddah",
    mode: "takeaway",
    tableNumber: null,
    status: "delayed",
    priority: "high",
    createdAt: "2026-06-01T18:20:00.000Z",
    startedAt: "2026-06-01T18:25:00.000Z",
    elapsedMinutes: 33,
    estimatedReadyMinutes: 22,
    isDelayed: true,
    items: [
      {
        id: "kds_item_3",
        name: "Double Smoke Burger",
        nameAr: "دبل سموك برجر",
        quantity: 2,
        station: "grill",
        status: "preparing",
        notes: "Extra sauce"
      },
      {
        id: "kds_item_4",
        name: "Crispy Fries",
        nameAr: "بطاطس مقرمشة",
        quantity: 2,
        station: "fryer",
        status: "preparing",
        notes: ""
      }
    ]
  }
]
```

---

# 12. Dashboard Mock Data

## 12.1 Dashboard Summary

```ts
export const mockDashboardSummary = {
  date: "2026-06-01",
  currency: "SAR",
  revenueToday: 28450,
  revenueChangePercent: 12.4,
  ordersToday: 384,
  ordersChangePercent: 8.7,
  averageOrderValue: 74.1,
  averageOrderValueChangePercent: 4.2,
  directOrdersRevenue: 11890,
  directOrdersChangePercent: 19.5,
  delayedOrders: 12,
  delayedOrdersChangePercent: -6.1,
  netProfitEstimate: 9620,
  netProfitChangePercent: 10.2
}
```

## 12.2 Branch Performance

```ts
export const mockBranchPerformance = [
  {
    branchId: "branch_riyadh",
    branchName: "Riyadh Branch",
    branchNameAr: "فرع الرياض",
    revenue: 12840,
    orders: 162,
    delayedOrders: 3,
    healthScore: 92,
    status: "healthy"
  },
  {
    branchId: "branch_jeddah",
    branchName: "Jeddah Branch",
    branchNameAr: "فرع جدة",
    revenue: 9460,
    orders: 141,
    delayedOrders: 7,
    healthScore: 78,
    status: "needs_attention"
  },
  {
    branchId: "branch_dammam",
    branchName: "Dammam Branch",
    branchNameAr: "فرع الدمام",
    revenue: 6150,
    orders: 81,
    delayedOrders: 2,
    healthScore: 84,
    status: "stable"
  }
]
```

## 12.3 Sales Chart

```ts
export const mockSalesChart = [
  { date: "2026-05-26", revenue: 21400, orders: 292 },
  { date: "2026-05-27", revenue: 23800, orders: 311 },
  { date: "2026-05-28", revenue: 22950, orders: 305 },
  { date: "2026-05-29", revenue: 26300, orders: 344 },
  { date: "2026-05-30", revenue: 29780, orders: 398 },
  { date: "2026-05-31", revenue: 31120, orders: 421 },
  { date: "2026-06-01", revenue: 28450, orders: 384 }
]
```

## 12.4 Priority Alerts

```ts
export const mockPriorityAlerts = [
  {
    id: "alert_001",
    type: "operations",
    severity: "high",
    title: "Jeddah branch has 7 delayed orders",
    titleAr: "فرع جدة لديه ٧ طلبات متأخرة",
    description: "Kitchen speed dropped by 18% in the last hour.",
    descriptionAr: "سرعة المطبخ انخفضت بنسبة ١٨٪ خلال آخر ساعة.",
    actionLabel: "View KDS",
    actionLabelAr: "عرض شاشة المطبخ",
    href: "/app/kds?branch=branch_jeddah"
  },
  {
    id: "alert_002",
    type: "inventory",
    severity: "medium",
    title: "Fries stock may run out in 6 hours",
    titleAr: "مخزون البطاطس قد ينتهي خلال ٦ ساعات",
    description: "Current stock is below the recommended threshold.",
    descriptionAr: "المخزون الحالي أقل من الحد الموصى به.",
    actionLabel: "View Inventory",
    actionLabelAr: "عرض المخزون",
    href: "/app/inventory"
  },
  {
    id: "alert_003",
    type: "growth",
    severity: "low",
    title: "Smoke Combo is trending today",
    titleAr: "كومبو سموك يحقق أداءً قويًا اليوم",
    description: "AI recommends pushing it in tonight’s direct ordering offer.",
    descriptionAr: "ينصح AI بدفعه في عرض الطلب المباشر الليلة.",
    actionLabel: "Create Campaign",
    actionLabelAr: "إنشاء حملة",
    href: "/app/campaigns/new"
  }
]
```

---

# 13. AI Daily Brief Mock Data

```ts
export const mockAiDailyBrief = {
  id: "brief_2026_06_01",
  date: "2026-06-01",
  title: "Today's AI Brief",
  titleAr: "ملخص AI لليوم",
  summary: "Revenue is up 12.4%, but Jeddah branch needs attention due to delayed orders.",
  summaryAr: "الإيرادات ارتفعت بنسبة ١٢.٤٪، لكن فرع جدة يحتاج متابعة بسبب الطلبات المتأخرة.",
  confidence: 0.91,
  insights: [
    {
      id: "ai_insight_001",
      type: "operations",
      priority: "high",
      title: "Jeddah kitchen delay is affecting delivery orders",
      titleAr: "تأخير مطبخ جدة يؤثر على طلبات التوصيل",
      description: "7 orders are currently delayed, and average prep time increased from 17 to 24 minutes.",
      descriptionAr: "يوجد ٧ طلبات متأخرة حاليًا، وارتفع متوسط وقت التحضير من ١٧ إلى ٢٤ دقيقة.",
      suggestedAction: "Assign one extra staff member to assembly station for the next 90 minutes.",
      suggestedActionAr: "توجيه موظف إضافي لمحطة التجميع خلال الـ ٩٠ دقيقة القادمة.",
      actionType: "create_task",
      estimatedImpact: "Reduce delayed orders by 35%"
    },
    {
      id: "ai_insight_002",
      type: "growth",
      priority: "medium",
      title: "Smoke Combo is the highest profit item today",
      titleAr: "كومبو سموك هو أعلى منتج ربحًا اليوم",
      description: "It generated 28% of today's net profit with strong direct ordering conversion.",
      descriptionAr: "حقق ٢٨٪ من صافي ربح اليوم مع تحويل قوي عبر الطلب المباشر.",
      suggestedAction: "Launch a 3-hour direct ordering promo tonight.",
      suggestedActionAr: "إطلاق عرض طلب مباشر لمدة ٣ ساعات الليلة.",
      actionType: "create_campaign",
      estimatedImpact: "+9% revenue uplift"
    },
    {
      id: "ai_insight_003",
      type: "inventory",
      priority: "medium",
      title: "Fries stock is below safe threshold",
      titleAr: "مخزون البطاطس أقل من الحد الآمن",
      description: "Based on current demand, stock may run out before closing.",
      descriptionAr: "بناءً على الطلب الحالي، قد ينتهي المخزون قبل الإغلاق.",
      suggestedAction: "Create urgent purchase task for Riyadh branch.",
      suggestedActionAr: "إنشاء مهمة شراء عاجلة لفرع الرياض.",
      actionType: "create_purchase_task",
      estimatedImpact: "Avoid stockout during peak hour"
    }
  ]
}
```

---

# 14. Campaigns

## 14.1 Campaign Statuses

```ts
export const CAMPAIGN_STATUSES = [
  "draft",
  "scheduled",
  "live",
  "paused",
  "completed",
  "failed"
] as const
```

## 14.2 Campaigns List

```ts
export const mockCampaigns = [
  {
    id: "campaign_weekend_combo",
    name: "Weekend Smoke Combo Push",
    nameAr: "حملة كومبو سموك لنهاية الأسبوع",
    type: "direct_ordering",
    status: "live",
    goal: "increase_direct_orders",
    channel: "direct_ordering",
    budget: 1200,
    spend: 740,
    revenue: 6240,
    orders: 84,
    roas: 8.43,
    profitRoas: 3.6,
    startAt: "2026-05-30T16:00:00.000Z",
    endAt: "2026-06-02T02:00:00.000Z",
    ownerUserId: "user_marketing"
  },
  {
    id: "campaign_reactivation",
    name: "Inactive Customer Reactivation",
    nameAr: "إعادة تنشيط العملاء غير النشطين",
    type: "whatsapp",
    status: "scheduled",
    goal: "reactivate_customers",
    channel: "whatsapp",
    budget: 450,
    spend: 0,
    revenue: 0,
    orders: 0,
    roas: 0,
    profitRoas: 0,
    startAt: "2026-06-02T18:00:00.000Z",
    endAt: "2026-06-04T22:00:00.000Z",
    ownerUserId: "user_marketing"
  },
  {
    id: "campaign_new_branch",
    name: "Dammam Branch Launch Boost",
    nameAr: "دفعة افتتاح فرع الدمام",
    type: "paid_ads",
    status: "completed",
    goal: "new_branch_awareness",
    channel: "meta_ads",
    budget: 3000,
    spend: 2860,
    revenue: 14840,
    orders: 196,
    roas: 5.19,
    profitRoas: 2.4,
    startAt: "2026-05-15T10:00:00.000Z",
    endAt: "2026-05-25T23:59:00.000Z",
    ownerUserId: "user_marketing"
  }
]
```

---

# 15. Finance Mock Data

## 15.1 Finance Summary

```ts
export const mockFinanceSummary = {
  currency: "SAR",
  dateRange: "this_month",
  grossRevenue: 428900,
  netRevenue: 392450,
  estimatedProfit: 138600,
  foodCost: 119800,
  staffCost: 74200,
  adSpend: 18400,
  deliveryAppFees: 22600,
  refunds: 4200,
  supplierPaymentsDue: 38500,
  availablePayout: 92800,
  profitMarginPercent: 35.3
}
```

## 15.2 Transactions

```ts
export const mockTransactions = [
  {
    id: "txn_001",
    type: "income",
    source: "direct_ordering",
    description: "Direct ordering payments settlement",
    descriptionAr: "تسوية مدفوعات الطلب المباشر",
    amount: 18450,
    currency: "SAR",
    status: "completed",
    transactionDate: "2026-06-01T10:00:00.000Z"
  },
  {
    id: "txn_002",
    type: "expense",
    source: "supplier",
    description: "Meat supplier invoice payment",
    descriptionAr: "سداد فاتورة مورد اللحوم",
    amount: 12600,
    currency: "SAR",
    status: "completed",
    transactionDate: "2026-05-31T14:30:00.000Z"
  },
  {
    id: "txn_003",
    type: "expense",
    source: "ads",
    description: "Meta Ads campaign spend",
    descriptionAr: "مصروف حملة إعلانات ميتا",
    amount: 3200,
    currency: "SAR",
    status: "completed",
    transactionDate: "2026-05-31T20:00:00.000Z"
  },
  {
    id: "txn_004",
    type: "income",
    source: "delivery_apps",
    description: "Delivery app weekly payout",
    descriptionAr: "تحويل أسبوعي من تطبيقات التوصيل",
    amount: 27800,
    currency: "SAR",
    status: "pending",
    transactionDate: "2026-06-02T09:00:00.000Z"
  }
]
```

## 15.3 Invoices

```ts
export const mockInvoices = [
  {
    id: "inv_001",
    type: "supplier",
    supplierName: "Premium Meat Supplier",
    supplierNameAr: "مورد اللحوم الممتاز",
    invoiceNumber: "INV-2041",
    status: "due_soon",
    subtotal: 18200,
    taxTotal: 2730,
    total: 20930,
    currency: "SAR",
    dueDate: "2026-06-04",
    issuedAt: "2026-05-28"
  },
  {
    id: "inv_002",
    type: "supplier",
    supplierName: "Fresh Produce Co.",
    supplierNameAr: "شركة المنتجات الطازجة",
    invoiceNumber: "INV-2042",
    status: "overdue",
    subtotal: 7400,
    taxTotal: 1110,
    total: 8510,
    currency: "SAR",
    dueDate: "2026-05-30",
    issuedAt: "2026-05-23"
  }
]
```

---

# 16. Inventory Mock Data

## 16.1 Inventory Statuses

```ts
export const INVENTORY_STATUSES = [
  "healthy",
  "low_stock",
  "out_of_stock",
  "overstock",
  "expiring_soon"
] as const
```

## 16.2 Inventory Items

```ts
export const mockInventoryItems = [
  {
    id: "inv_item_beef_patty",
    name: "Beef Patty",
    nameAr: "قطعة لحم برجر",
    category: "meat",
    unit: "piece",
    currentStock: 840,
    minimumStock: 300,
    maximumStock: 1500,
    costPerUnit: 8,
    supplierId: "supplier_meat",
    status: "healthy",
    branchId: "branch_riyadh"
  },
  {
    id: "inv_item_fries",
    name: "Frozen Fries",
    nameAr: "بطاطس مجمدة",
    category: "frozen",
    unit: "kg",
    currentStock: 18,
    minimumStock: 40,
    maximumStock: 160,
    costPerUnit: 7,
    supplierId: "supplier_frozen",
    status: "low_stock",
    branchId: "branch_riyadh"
  },
  {
    id: "inv_item_buns",
    name: "Burger Buns",
    nameAr: "خبز برجر",
    category: "bakery",
    unit: "piece",
    currentStock: 220,
    minimumStock: 150,
    maximumStock: 700,
    costPerUnit: 1.2,
    supplierId: "supplier_bakery",
    status: "healthy",
    branchId: "branch_riyadh"
  },
  {
    id: "inv_item_ribs",
    name: "Smoked Ribs",
    nameAr: "ريبز مدخن",
    category: "meat",
    unit: "kg",
    currentStock: 0,
    minimumStock: 25,
    maximumStock: 100,
    costPerUnit: 42,
    supplierId: "supplier_meat",
    status: "out_of_stock",
    branchId: "branch_jeddah"
  }
]
```

## 16.3 Suppliers

```ts
export const mockSuppliers = [
  {
    id: "supplier_meat",
    name: "Premium Meat Supplier",
    nameAr: "مورد اللحوم الممتاز",
    contactName: "Hassan",
    phone: "+966588000001",
    status: "active"
  },
  {
    id: "supplier_frozen",
    name: "Frozen Goods Trading",
    nameAr: "مؤسسة المجمدات التجارية",
    contactName: "Majed",
    phone: "+966588000002",
    status: "active"
  },
  {
    id: "supplier_bakery",
    name: "Daily Bakery Co.",
    nameAr: "شركة المخبوزات اليومية",
    contactName: "Yousef",
    phone: "+966588000003",
    status: "active"
  }
]
```

---

# 17. Tasks & Notifications

## 17.1 Tasks

```ts
export const mockTasks = [
  {
    id: "task_001",
    title: "Assign extra staff to Jeddah assembly station",
    titleAr: "توجيه موظف إضافي لمحطة التجميع في جدة",
    description: "AI detected increased delay in order preparation.",
    descriptionAr: "اكتشف AI زيادة في تأخير تجهيز الطلبات.",
    status: "open",
    priority: "high",
    source: "ai_recommendation",
    sourceId: "ai_insight_001",
    branchId: "branch_jeddah",
    assignedToUserId: "user_branch_manager_jeddah",
    dueAt: "2026-06-01T20:00:00.000Z"
  },
  {
    id: "task_002",
    title: "Create urgent fries purchase request",
    titleAr: "إنشاء طلب شراء عاجل للبطاطس",
    description: "Fries stock may run out before closing.",
    descriptionAr: "مخزون البطاطس قد ينتهي قبل الإغلاق.",
    status: "open",
    priority: "medium",
    source: "inventory_alert",
    sourceId: "inv_item_fries",
    branchId: "branch_riyadh",
    assignedToUserId: "user_inventory",
    dueAt: "2026-06-01T21:00:00.000Z"
  }
]
```

## 17.2 Notifications

```ts
export const mockNotifications = [
  {
    id: "notif_001",
    type: "order_delayed",
    title: "Order #1002 is delayed",
    titleAr: "الطلب #1002 متأخر",
    message: "Jeddah branch order exceeded estimated prep time.",
    messageAr: "طلب فرع جدة تجاوز وقت التحضير المتوقع.",
    priority: "high",
    status: "unread",
    href: "/app/orders/order_1002",
    createdAt: "2026-06-01T18:50:00.000Z"
  },
  {
    id: "notif_002",
    type: "inventory_low",
    title: "Fries stock is low",
    titleAr: "مخزون البطاطس منخفض",
    message: "Current fries stock is below threshold.",
    messageAr: "مخزون البطاطس الحالي أقل من الحد المسموح.",
    priority: "medium",
    status: "unread",
    href: "/app/inventory",
    createdAt: "2026-06-01T18:30:00.000Z"
  },
  {
    id: "notif_003",
    type: "campaign_opportunity",
    title: "AI found a campaign opportunity",
    titleAr: "AI وجد فرصة حملة",
    message: "Smoke Combo can be pushed tonight through direct ordering.",
    messageAr: "يمكن دفع كومبو سموك الليلة عبر الطلب المباشر.",
    priority: "low",
    status: "read",
    href: "/app/ai",
    createdAt: "2026-06-01T17:40:00.000Z"
  }
]
```

---

# 18. Reports Mock Data

## 18.1 Channel Breakdown

```ts
export const mockChannelBreakdown = [
  {
    channel: "direct_ordering",
    label: "Direct Ordering",
    labelAr: "الطلب المباشر",
    revenue: 118900,
    orders: 1480,
    spend: 6200,
    profit: 42800,
    roas: 19.18,
    profitRoas: 6.9
  },
  {
    channel: "whatsapp",
    label: "WhatsApp",
    labelAr: "واتساب",
    revenue: 84200,
    orders: 1030,
    spend: 0,
    profit: 29100,
    roas: null,
    profitRoas: null
  },
  {
    channel: "delivery_apps",
    label: "Delivery Apps",
    labelAr: "تطبيقات التوصيل",
    revenue: 156400,
    orders: 2070,
    spend: 0,
    fees: 22600,
    profit: 47200,
    roas: null,
    profitRoas: null
  },
  {
    channel: "meta_ads",
    label: "Meta Ads",
    labelAr: "إعلانات ميتا",
    revenue: 69300,
    orders: 690,
    spend: 18400,
    profit: 19500,
    roas: 3.77,
    profitRoas: 1.06
  }
]
```

## 18.2 Product Performance

```ts
export const mockProductPerformance = [
  {
    productId: "prod_smoke_combo",
    name: "Smoke Combo",
    nameAr: "كومبو سموك",
    orders: 640,
    revenue: 37760,
    profit: 16940,
    marginPercentage: 57.6,
    trend: "up"
  },
  {
    productId: "prod_smoke_burger",
    name: "Smoke Burger",
    nameAr: "سموك برجر",
    orders: 528,
    revenue: 20592,
    profit: 12144,
    marginPercentage: 58.9,
    trend: "up"
  },
  {
    productId: "prod_fries",
    name: "Crispy Fries",
    nameAr: "بطاطس مقرمشة",
    orders: 820,
    revenue: 9840,
    profit: 6560,
    marginPercentage: 66.7,
    trend: "stable"
  }
]
```

---

# 19. Staff Scheduling Mock Data

## 19.1 Staff Shifts

```ts
export const mockStaffShifts = [
  {
    id: "shift_001",
    userId: "user_cashier_riyadh",
    userName: "Sara Al-Otaibi",
    userNameAr: "سارة العتيبي",
    role: "cashier",
    branchId: "branch_riyadh",
    date: "2026-06-01",
    startTime: "14:00",
    endTime: "22:00",
    status: "scheduled"
  },
  {
    id: "shift_002",
    userId: "user_kitchen_riyadh",
    userName: "Khaled Al-Mutairi",
    userNameAr: "خالد المطيري",
    role: "kitchen_staff",
    branchId: "branch_riyadh",
    date: "2026-06-01",
    startTime: "16:00",
    endTime: "01:00",
    status: "scheduled"
  }
]
```

---

# 20. Storefront / Customer Ordering Mock Data

## 20.1 Storefront Hero

```ts
export const mockStorefrontHero = {
  restaurantId: "rest_smoke_house",
  title: "Order Smoke House Direct",
  titleAr: "اطلب من سموك هاوس مباشرة",
  subtitle: "Exclusive combos, faster checkout, and better offers.",
  subtitleAr: "كومبوهات حصرية، طلب أسرع، وعروض أفضل.",
  heroImageUrl: "/assets/mock/storefront/hero-smoke-combo.png",
  ctaLabel: "Order Now",
  ctaLabelAr: "اطلب الآن"
}
```

## 20.2 Storefront Offers

```ts
export const mockStorefrontOffers = [
  {
    id: "offer_smoke_combo",
    title: "Smoke Combo Tonight",
    titleAr: "كومبو سموك الليلة",
    description: "Save 12 SAR on direct ordering.",
    descriptionAr: "وفر ١٢ ريال عند الطلب المباشر.",
    discountType: "fixed",
    discountValue: 12,
    productId: "prod_smoke_combo",
    startsAt: "2026-06-01T18:00:00.000Z",
    endsAt: "2026-06-01T23:59:00.000Z"
  }
]
```

---

# 21. Super Admin Mock Data

## 21.1 Tenants Overview

```ts
export const mockSuperAdminTenants = [
  {
    id: "tenant_smoke_house",
    name: "Smoke House Group",
    plan: "growth",
    status: "active",
    restaurants: 1,
    branches: 3,
    monthlyRevenue: 428900,
    aiCreditsUsed: 1240,
    createdAt: "2026-01-10T08:00:00.000Z"
  },
  {
    id: "tenant_pizza_lab",
    name: "Pizza Lab",
    plan: "starter",
    status: "trial",
    restaurants: 1,
    branches: 1,
    monthlyRevenue: 84200,
    aiCreditsUsed: 380,
    createdAt: "2026-05-02T10:30:00.000Z"
  }
]
```

---

# 22. Mock File Structure

ضع ملفات الـ mock data في:

```text
data/
  mock/
    tenant.ts
    restaurant.ts
    branches.ts
    users.ts
    roles.ts
    categories.ts
    products.ts
    modifiers.ts
    customers.ts
    orders.ts
    kds.ts
    dashboard.ts
    ai.ts
    campaigns.ts
    finance.ts
    inventory.ts
    tasks.ts
    notifications.ts
    reports.ts
    staff.ts
    storefront.ts
    super-admin.ts
    index.ts
```

---

# 23. Type Files Structure

ضع الـ types في:

```text
types/
  tenant.ts
  restaurant.ts
  branch.ts
  user.ts
  role.ts
  menu.ts
  order.ts
  kds.ts
  customer.ts
  campaign.ts
  finance.ts
  inventory.ts
  ai.ts
  report.ts
  notification.ts
  task.ts
  staff.ts
  storefront.ts
  super-admin.ts
```

---

# 24. Naming Rules

## 24.1 IDs

استخدم IDs واضحة:

```text
tenant_smoke_house
rest_smoke_house
branch_riyadh
prod_smoke_combo
order_1001
cust_001
campaign_weekend_combo
```

## 24.2 Arabic Fields

استخدم suffix:

```text
nameAr
descriptionAr
titleAr
messageAr
actionLabelAr
```

## 24.3 Status Fields

استخدم values ثابتة:

```text
active
inactive
draft
live
paused
completed
new
preparing
ready
delayed
paid
pending
failed
```

---

# 25. كيفية استخدام الـ Mock Data في أول 20 مهمة

## Dashboard

يستخدم:

```text
mockDashboardSummary
mockBranchPerformance
mockSalesChart
mockPriorityAlerts
mockAiDailyBrief
mockOrders
```

## Orders Page

يستخدم:

```text
mockOrders
mockCustomers
mockBranches
```

## Smart Order Desk

يستخدم:

```text
mockCategories
mockProducts
mockModifierGroups
mockModifiers
```

## KDS

يستخدم:

```text
mockKdsOrders
mockKitchenStations
```

## Menu Products

يستخدم:

```text
mockCategories
mockProducts
```

## AI Daily Brief

يستخدم:

```text
mockAiDailyBrief
mockTasks
```

## Finance

يستخدم:

```text
mockFinanceSummary
mockTransactions
mockInvoices
```

---

# 26. Prompt جاهز لإنشاء ملفات الـ Mock Data

```text
You are inside the RestoMind AI repository.

Use:
- RestoMind_AI_Mock_Data_Specification.md
- RestoMind_AI_Technical_Architecture_Pack.md
- .agents/skills/restaurant-domain-expert
- .agents/skills/database-schema-design
- .agents/skills/orders-domain
- .agents/skills/menu-inventory-domain
- .agents/skills/finance-cashflow

Task:
Create the mock data and TypeScript types for the MVP.

Create:
- types files under /types
- mock data files under /data/mock
- index exports

Rules:
- Use realistic Saudi restaurant data.
- Use Arabic and English fields where specified.
- Keep data consistent across IDs.
- Do not connect to APIs.
- Do not create database migrations yet.
- Ensure TypeScript compiles.
```

---

# 27. جودة الـ Mock Data المطلوبة

الـ Mock Data يجب أن تحقق:

```text
Realistic restaurant context
Enough data to make UI look full
Not too much data to slow development
Consistent IDs
Arabic + English labels
Different statuses
Different branches
Different channels
Different edge cases
```

## Edge Cases مطلوبة

يجب أن تشمل البيانات:

```text
Delayed order
Ready order
Paid order
Pending payment
Out of stock product
Low stock inventory item
High profit product
Inactive customer
Live campaign
Scheduled campaign
Overdue invoice
AI high-priority insight
Permission-related user roles
```

---

# 28. ما لا يجب فعله

لا تستخدم:

```text
Lorem ipsum
Product A
Customer 1
Random IDs
Inconsistent branch IDs
English-only data
One status only
One branch only
One order only
```

---

# 29. Summary

هذا الملف يحدد بيانات تجريبية قوية لبناء أول نسخة من RestoMind AI.

الهدف من هذه البيانات:

```text
إظهار الواجهات بقوة
تسهيل بناء الـ MVP
اختبار مكونات Dashboard / Orders / Smart Order Desk / KDS / Finance / AI
تحضير Seed Data لاحقًا
```

بعد إنشاء هذه البيانات، ستكون أول 20 مهمة كود أسهل وأسرع وأقوى.
