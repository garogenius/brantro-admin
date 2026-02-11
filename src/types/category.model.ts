export interface Category {
  id: number;
  name: string;
  type: "TEMPLATE" | "LOCATION" | "SERVICE" | "CREATIVE" | "OTHER";
  description?: string;
  status: "ACTIVE" | "INACTIVE";
  createdById: number;
  updateHistory?: string | null;
  createdAt: string;
  updatedAt: string;
}
