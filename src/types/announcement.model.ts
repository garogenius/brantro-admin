export type AudienceRole = "USER" | "HOST" | "DESIGNER";

export interface Announcement {
  id: number;
  title: string;
  description: string;
  actionURL?: string;
  actionText?: string;
  audience: AudienceRole;
  category?: string;
  createdAt?: string;
  updatedAt?: string;
}
