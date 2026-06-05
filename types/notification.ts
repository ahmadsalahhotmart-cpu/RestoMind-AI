export type NotificationPriority = "low" | "medium" | "high";
export type NotificationStatus = "read" | "unread";

export type NotificationItem = {
  id: string;
  type: string;
  title: string;
  titleAr: string;
  message: string;
  messageAr: string;
  priority: NotificationPriority;
  status: NotificationStatus;
  href: string;
  createdAt: string;
};
