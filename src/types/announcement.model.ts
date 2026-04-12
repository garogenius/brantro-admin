export type AudienceRole = "USER" | "HOST" | "CREATOR";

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
