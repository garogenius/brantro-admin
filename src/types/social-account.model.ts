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
}



