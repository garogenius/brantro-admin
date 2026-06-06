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

export interface WithdrawalAccountModel {
  id: number;
  userId: number;
  bankName: string;
  accountNumber: string;
  accountName: string;
  isDefault: boolean;
  status: string;
  remark?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface WithdrawalRequestModel {
  id: number;
  walletId: number;
  amount: number;
  status: string;
  paymentReference?: string;
  withdrawalAccount?: WithdrawalAccountModel;
  createdAt?: string;
  updatedAt?: string;
}
