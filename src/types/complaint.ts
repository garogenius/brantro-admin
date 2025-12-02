export interface ComplaintModel {
  id: number;
  title: string;
  description: string;
  department: string;
  code?: string | number;
  status?: string;
  priority?: string | null;
  resolutionNote?: string | null;
  photos?: string[];
  createdAt?: string;
  updatedAt?: string;
  closedAt?: string | null;
}
