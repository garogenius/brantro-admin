export interface Category {
  id: number;
  name: string;
  type: "TEMPLATE" | "LOCATION" | "OTHER";
  description?: string;
  status: "ACTIVE" | "INACTIVE";
  createdById: number;
  updateHistory?: string | null;
  createdAt: string;
  updatedAt: string;
}
