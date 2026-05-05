export interface Service {
  id: number;
  categoryId?: number;
  title: string;
  description?: string;
  type: string;
  price: number;
  discount?: number;
  pricingUnit?: string;
  deliveryTime: number;
  deliveryTimeUnit: string;
  durationDays?: number;
  revisionCount?: number;
  deliveryFormats?: string[];
  features?: string[] | string;
  requirements?: string[];
  sampleUrl?: string;
  thumbnail?: string;
  gallery?: string[];
  specifications?: string;
  coverageAreas?: string[];
  estimatedReach?: number;
  tags?: string | string[];
  createdAt?: string;
  updatedAt?: string;
}
