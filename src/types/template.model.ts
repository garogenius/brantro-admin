export interface Template {
  id: number;
  title: string;
  description: string;
  categoryId: number;
  category: any;
  type: string;
  designUrl: string;
  fileUrl: string;
  thumbnail: string;
  price?: number;
  discount?: number;
  ratingCount?: number;
  ratingSum: number;
  downloads?: number;
  likes?: number;
  reviews?: number;
  tags?: string;
  status: string;
  updateHistory: any[];
  createdById: any;
  createdBy?: any;
  createdAt: string;
  updatedAt: string;
}
