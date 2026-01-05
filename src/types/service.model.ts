export interface Service {
  id: number;
  title: string;
  description?: string;
  type: string;
  price: number;
  discount?: number;
  pricingUnit?: string;
  deliveryDays: number;
  revisionCount?: number;
  deliveryFormats?: string[];
  features?: string[];
  requirements?: string[];
  sampleUrl?: string;
  thumbnail?: string;
  gallery?: string[];
  tags?: string | string[];
  createdAt?: string;
  updatedAt?: string;
}
