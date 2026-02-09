export interface CreativeModel {
  id: number;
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
  approvalStatus?: string;
  status?: string;
  ownerId?: number;
  createdAt?: string;
  updatedAt?: string;
  owner?: any;
}
