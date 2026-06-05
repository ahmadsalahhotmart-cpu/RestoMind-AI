export type CustomerStatus = "active" | "inactive";

export type CustomerSegment = {
  id: string;
  name: string;
  nameAr: string;
  count: number;
  description: string;
};

export type Customer = {
  id: string;
  name: string;
  nameAr: string;
  phone: string;
  email: string;
  city: string;
  area: string;
  totalOrders: number;
  totalSpent: number;
  averageOrderValue: number;
  lastOrderAt: string;
  segmentIds: string[];
  status: CustomerStatus;
};
