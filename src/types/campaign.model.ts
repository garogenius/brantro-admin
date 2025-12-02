export interface CampaignModel {
  id: number;
  title: string;
  description?: string | null;
  objective: string;
  type?: string;
  status?: string;
  state?: string;
  rateUnit: string;
  rateAmount: number;
  startDate: string;
  endDate: string;
  totalBudget?: number | null;
  totalSpent?: number;
  totalBookedSlots?: number;
  impressions?: number;
  userId?: number;
  createdAt?: string;
  updatedAt?: string;
  creatives?: any[];
}
