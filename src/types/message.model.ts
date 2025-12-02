export type ContactMessage = {
  id: number;
  name: string;
  phoneNumber?: string;
  emailAddress?: string;
  subject?: string;
  address?: string;
  message: string;
  status?: string;
  isRead?: boolean;
  createdAt?: string;
  updatedAt?: string;
  replies?: { subject: string; message: string; createdAt?: string }[] | null;
};

export type ContactReplyPayload = {
  subject: string;
  message: string;
};
