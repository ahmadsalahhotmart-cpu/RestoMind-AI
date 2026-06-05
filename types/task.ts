export type TaskStatus = "open" | "in_progress" | "completed";
export type TaskPriority = "low" | "medium" | "high";

export type TaskItem = {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  status: TaskStatus;
  priority: TaskPriority;
  source: string;
  sourceId: string;
  branchId: string;
  assignedToUserId: string;
  dueAt: string;
};
