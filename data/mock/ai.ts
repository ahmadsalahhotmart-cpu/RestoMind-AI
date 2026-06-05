import type { AiDailyBrief } from "@/types/ai";

export const mockAiDailyBrief: AiDailyBrief = {
  id: "brief_2026_06_01",
  date: "2026-06-01",
  title: "Today's AI Brief",
  titleAr: "ملخص AI لليوم",
  summary:
    "Revenue is up 12.4%, and Jeddah branch needs attention because one takeaway order is currently delayed.",
  summaryAr:
    "الإيرادات ارتفعت بنسبة ١٢.٤٪، لكن فرع جدة يحتاج متابعة لأن هناك طلب استلام واحد متأخر حاليًا.",
  confidence: 0.91,
  insights: [
    {
      id: "ai_insight_001",
      type: "operations",
      priority: "high",
      title: "Jeddah takeaway order needs kitchen follow-up",
      titleAr: "طلب الاستلام في فرع جدة يحتاج متابعة من المطبخ",
      description:
        "One takeaway order in Jeddah is currently delayed, and the fryer/grill flow needs attention before the delay expands.",
      descriptionAr:
        "يوجد طلب استلام واحد متأخر حاليًا في فرع جدة، ويحتاج سير العمل بين القلي والشوي إلى متابعة قبل توسع التأخير.",
      suggestedAction:
        "Check fryer and grill handoff, then assign one extra team member if the delay continues.",
      suggestedActionAr:
        "مراجعة تسليم الطلب بين محطتي القلي والشوي، ثم توجيه موظف إضافي إذا استمر التأخير.",
      actionType: "create_task",
      estimatedImpact: "Prevent the current delay from spilling into the next orders",
    },
    {
      id: "ai_insight_002",
      type: "growth",
      priority: "medium",
      title: "Smoke Combo is the highest profit item today",
      titleAr: "كومبو سموك هو أعلى منتج ربحًا اليوم",
      description:
        "It generated 28% of today's net profit with strong direct ordering conversion.",
      descriptionAr:
        "حقق ٢٨٪ من صافي ربح اليوم مع تحويل قوي عبر الطلب المباشر.",
      suggestedAction: "Launch a 3-hour direct ordering promo tonight.",
      suggestedActionAr: "إطلاق عرض طلب مباشر لمدة ٣ ساعات الليلة.",
      actionType: "create_campaign",
      estimatedImpact: "+9% revenue uplift",
    },
    {
      id: "ai_insight_003",
      type: "inventory",
      priority: "medium",
      title: "Fries stock is below safe threshold",
      titleAr: "مخزون البطاطس أقل من الحد الآمن",
      description:
        "Based on current demand, stock may run out before closing.",
      descriptionAr: "بناءً على الطلب الحالي، قد ينتهي المخزون قبل الإغلاق.",
      suggestedAction: "Create urgent purchase task for Riyadh branch.",
      suggestedActionAr: "إنشاء مهمة شراء عاجلة لفرع الرياض.",
      actionType: "create_purchase_task",
      estimatedImpact: "Avoid stockout during peak hour",
    },
  ],
};
