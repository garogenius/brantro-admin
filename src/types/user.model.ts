export interface UserAnalytics {
  users: number;
  hosts: number;
  designers: number;
  admins: number;
}

export interface UserModel {
  id: number;
  name: string;
  emailAddress: string;
  phoneNumber?: string;
  role: string;
  roles?: string[] | string;
  authProvider?: string;
  authToken?: string | null;
  avatarUrl?: string | null;
  coverUrl?: string | null;
  country?: string;
  state?: string;
  city?: string;
  address?: string;
  isVerified: boolean;
  status: string;
  averageRating?: number;
  totalLikes?: number;
  totalAdSlots?: number;
  lastLoginAt?: string | null;
  bio?: string | null;
  alias?: string | null;
  walletId?: number | null;
  referredId?: number | null;
  referredById?: number | null;
  createdById?: number | null;
  notificationToken?: string | null;
  notificationDeviceType?: string | null;
  rate?: string | null;
  createdAt?: string;
  //  priceRange?: string | null;
  updatedAt?: string;

  // Role Specific Info
  advertiserInfo?: any;
  hostInfo?: any;
  influencerInfo?: any;
  creativeInfo?: any;
  radioStationInfo?: any;
  tvStationInfo?: any;
  mediaHouseInfo?: any;
  artistInfo?: any;
  ugcCreatorInfo?: any;
  producerInfo?: any;
  talentManagerInfo?: any;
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
