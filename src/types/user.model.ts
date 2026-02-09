export interface UserAnalytics {
  users: number;
  hosts: number;
  designers: number;
  admins: number;
}

export interface UserModel {
  id: number;
  name: string;
  phoneNumber?: string;
  emailAddress: string;
  role: string;
  authProvider?: string;
  authToken?: string | null;
  avatarUrl?: string | null;
  country?: string;
  state?: string;
  city?: string;
  address?: string;
  isVerified: boolean;
  status: string;
  averageRating?: number;
  totalLikes?: number;
  lastLoginAt?: string | null;
  bio?: string | null;
  alias?: string | null;
  walletId?: number | null;
  referredId?: number | null;
  referredById?: number | null;
  notificationToken?: string | null;
  notificationDeviceType?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface UsersListResponsePayload {
  analytic: UserAnalytics;
  page: UserModel[];
  size: number;
  currentPage: number;
  totalPages: number;
}

export interface UserStatusUpdatePayload {
  status: string;
  statusReason: string;
  statusRemark: string;
}
