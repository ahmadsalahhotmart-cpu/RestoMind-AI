import type { StaffShift } from "@/types/staff";

export const mockStaffShifts: StaffShift[] = [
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
    status: "scheduled",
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
    status: "scheduled",
  },
];
