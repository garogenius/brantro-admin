export interface CreativeModel {
  id: number;
  categoryId?: number;
  title: string;
  description?: string;
  type: string;
  format: string;
  fileUrl?: string;
  thumbnail?: string | null;
  durationInSeconds?: number;
  width?: number | null;
  height?: number | null;
  fileSizeMB?: number | null;
  price?: number;
  discount?: number;
  approvalStatus?: string;
  tags?: [];
  features?: [];
  status?: string;
  ownerId?: number;
  createdAt?: string;
  updatedAt?: string;
  owner?: any;
}
