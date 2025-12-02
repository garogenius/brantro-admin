export interface Service {
  id: number;
  title: string;
  description?: string;
  type: string;
  price: number;
  durationDays: number;
  sampleUrl?: string;
  thumbnail?: string;
  tags?: string;
  createdAt?: string;
  updatedAt?: string;
}
