
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  currency: string;
}

export interface AccountSummary {
  totalBalance: number;
  monthlySpend: number;
  savings: number;
  cryptoTotalValue: number;
  balanceHistory: { date: string; amount: number }[];
}

export type TransactionStatus = 'completed' | 'pending' | 'failed';
export type TransactionCategory = 'shopping' | 'food' | 'transport' | 'entertainment' | 'utilities' | 'crypto' | 'transfer';

export interface Transaction {
  id: string;
  merchant: string;
  category: TransactionCategory;
  amount: number;
  date: string;
  status: TransactionStatus;
  type: 'inflow' | 'outflow';
}

export interface CryptoHolding {
  id: string;
  symbol: string;
  name: string;
  amount: number;
  priceUsd: number;
  change24h: number;
  color: string;
}

export interface Card {
  id: string;
  type: 'visa' | 'mastercard';
  lastFour: string;
  expiry: string;
  isFrozen: boolean;
  spendingLimit: number;
  cardHolder: string;
  balance: number;
}

export interface UserSettings {
  name: string;
  email: string;
  currency: string;
  theme: 'dark' | 'light';
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
}
