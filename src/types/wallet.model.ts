export interface WalletModel {
  id: number;
  userId: number;
  balance: number;
  currency: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface WalletTransactionModel {
  id: number;
  walletId: number;
  type: string;
  amount: number;
  reference: string;
  description?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}
