import type { TaskItem } from "@/types/task";

export const mockTasks: TaskItem[] = [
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
    dueAt: "2026-06-01T20:00:00.000Z",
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
    dueAt: "2026-06-01T21:00:00.000Z",
  },
];
