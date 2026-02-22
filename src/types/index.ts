// Type definitions for the banking application

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  zipCode?: string | null;
  isAdmin: boolean;
  isActive: boolean;
  createdAt: Date;
}

export interface Account {
  id: string;
  userId: string;
  accountNumber: string;
  accountType: 'checking' | 'savings' | 'investment';
  accountName: string;
  balance: number;
  currency: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Transaction {
  id: string;
  fromAccountId?: string | null;
  toAccountId?: string | null;
  type: 'deposit' | 'withdrawal' | 'transfer';
  amount: number;
  balanceBefore: number;
  balanceAfter: number;
  description?: string | null;
  reference?: string | null;
  status: 'pending' | 'completed' | 'failed';
  createdAt: Date;
}

export interface TransactionWithDetails extends Transaction {
  fromAccount?: {
    accountNumber: string;
    accountName: string;
  } | null;
  toAccount?: {
    accountNumber: string;
    accountName: string;
  } | null;
}

export interface DepositRequest {
  accountId: string;
  amount: number;
  description?: string;
}

export interface WithdrawalRequest {
  accountId: string;
  amount: number;
  description?: string;
}

export interface TransferRequest {
  fromAccountId: string;
  toAccountId: string;
  amount: number;
  description?: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
