export type ReviewTargetType = "TEMPLATE" | "LOCATION" | "USER" | "DESIGNER" | "HOST" | "SERVICE";

export interface ReviewModel {
  id: number;
  targetType: ReviewTargetType;
  targetId: number;
  userId?: number;
  user?: {
    id?: number;
    name?: string;
    emailAddress?: string;
    avatarUrl?: string | null;
  } | null;
  rating: number; // 0-5
  title?: string | null;
  comment?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ReviewAnalyticsPayload {
  averageRating: number;
  totalReviews: number;
  fiveStar?: number;
  fourStar?: number;
  threeStar?: number;
  twoStar?: number;
  oneStar?: number;
}

export interface ReviewsPagePayload<T = ReviewModel> {
  page: T[];
  currentPage: number;
  totalPages: number;
  size: number;
}
