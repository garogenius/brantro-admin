export type LikeTargetType = "TEMPLATE" | "LOCATION" | "USER" | "DESIGNER" | "HOST";

export interface LikeModel {
  id: number;
  targetType: LikeTargetType;
  targetId: number;
  userId: number;
  createdAt?: string;
}

export interface LikeAnalyticsPayload {
  targetType: LikeTargetType;
  targetId: number;
  count: number;
}

export interface UserLikeStatsPayload {
  totalLikes: number;
  templateLikes?: number;
  locationLikes?: number;
  userLikes?: number;
  designerLikes?: number;
  hostLikes?: number;
}

export interface LikesPagePayload<T = LikeModel> {
  page: T[];
  size: number;
  currentPage: number;
  totalPages: number;
}
