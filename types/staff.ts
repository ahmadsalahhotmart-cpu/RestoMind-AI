import type { RoleCode } from "@/types/role";

export type StaffShiftStatus = "scheduled" | "completed" | "cancelled";

export type StaffShift = {
  id: string;
  userId: string;
  userName: string;
  userNameAr: string;
  role: RoleCode;
  branchId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: StaffShiftStatus;
};
