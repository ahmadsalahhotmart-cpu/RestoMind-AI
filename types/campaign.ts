export type CampaignStatus =
  | "draft"
  | "scheduled"
  | "live"
  | "paused"
  | "completed"
  | "failed";

export type CampaignType = "direct_ordering" | "whatsapp" | "paid_ads";
export type CampaignGoal =
  | "increase_direct_orders"
  | "reactivate_customers"
  | "new_branch_awareness";
export type CampaignChannel = "direct_ordering" | "whatsapp" | "meta_ads";

export type Campaign = {
  id: string;
  name: string;
  nameAr: string;
  type: CampaignType;
  status: CampaignStatus;
  goal: CampaignGoal;
  channel: CampaignChannel;
  budget: number;
  spend: number;
  revenue: number;
  orders: number;
  roas: number;
  profitRoas: number;
  startAt: string;
  endAt: string;
  ownerUserId: string;
};
