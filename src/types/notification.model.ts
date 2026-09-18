export interface AppNotification {
  id: number;
  to: string;
  subject: string;
  body: string;
  status: string; // UNREAD, READ
  createdAt: string;
  updatedAt?: string;
}

export interface NotificationCreatePayload {
  to: string;
  subject: string;
  body: string;
}
