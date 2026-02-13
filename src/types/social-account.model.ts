export interface SocialAccount {
  id: number;
  platform: string;
  handle: string;
  profileUrl: string;
  followers: number;
  isPrimary: boolean;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
  user?: {
    id: number;
    name: string;
    avatarUrl?: string | null;
    emailAddress?: string;
    phoneNumber?: string;
  };
}






