export interface VettingPlanModel {
  id: number;
  title: string;
  description: string;
  price: number;
  durationHours: number;
  durationDays?: number;
  note?: string;
  createdAt?: string;
  updatedAt?: string;
}


