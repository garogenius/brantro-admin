export interface Service {
  id: number;
  title: string;
  description?: string;
  type: string;
  price: number;
  discount?: number;
  pricingUnit?: string;
  deliveryDays: number;
  durationDays?: number;
  revisionCount?: number;
  deliveryFormats?: string[];
  features?: string[] | string;
  requirements?: string[];
  sampleUrl?: string;
  thumbnail?: string;
  gallery?: string[];
  tags?: string | string[];
  createdAt?: string;
  updatedAt?: string;
}
