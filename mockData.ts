
import { User, AccountSummary, Transaction, CryptoHolding, Card, UserSettings } from './types';

export const mockUser: User = {
  id: 'usr_1',
  name: 'Alex Rivera',
  email: 'alex.rivera@example.com',
  avatar: 'https://picsum.photos/seed/alex/200',
  currency: 'USD',
};

export const mockAccountSummary: AccountSummary = {
  totalBalance: 42500.65,
  monthlySpend: 3240.20,
  savings: 12400.00,
  cryptoTotalValue: 15850.45,
  balanceHistory: [
    { date: '2023-08-01', amount: 38000 },
    { date: '2023-08-05', amount: 37500 },
    { date: '2023-08-10', amount: 39000 },
    { date: '2023-08-15', amount: 41000 },
    { date: '2023-08-20', amount: 40500 },
    { date: '2023-08-25', amount: 42000 },
    { date: '2023-08-30', amount: 42500 },
  ],
};

export const mockTransactions: Transaction[] = [
  { id: 'tx_1', merchant: 'Apple Store', category: 'shopping', amount: 1299.00, date: '2023-11-20T10:30:00Z', status: 'completed', type: 'outflow' },
  { id: 'tx_2', merchant: 'Starbucks', category: 'food', amount: 6.50, date: '2023-11-19T08:15:00Z', status: 'completed', type: 'outflow' },
  { id: 'tx_3', merchant: 'Binance', category: 'crypto', amount: 500.00, date: '2023-11-18T14:45:00Z', status: 'completed', type: 'outflow' },
  { id: 'tx_4', merchant: 'Salary Deposit', category: 'transfer', amount: 4500.00, date: '2023-11-15T09:00:00Z', status: 'completed', type: 'inflow' },
  { id: 'tx_5', merchant: 'Netflix', category: 'entertainment', amount: 15.99, date: '2023-11-14T00:00:00Z', status: 'completed', type: 'outflow' },
  { id: 'tx_6', merchant: 'Uber', category: 'transport', amount: 24.50, date: '2023-11-13T18:20:00Z', status: 'completed', type: 'outflow' },
  { id: 'tx_7', merchant: 'Amazon', category: 'shopping', amount: 89.99, date: '2023-11-12T11:30:00Z', status: 'completed', type: 'outflow' },
  { id: 'tx_8', merchant: 'Rent', category: 'utilities', amount: 1800.00, date: '2023-11-01T10:00:00Z', status: 'completed', type: 'outflow' },
  { id: 'tx_9', merchant: 'Whole Foods', category: 'food', amount: 156.20, date: '2023-11-10T16:45:00Z', status: 'pending', type: 'outflow' },
  { id: 'tx_10', merchant: 'Coinbase Sell', category: 'crypto', amount: 250.00, date: '2023-11-09T13:10:00Z', status: 'completed', type: 'inflow' },
  { id: 'tx_11', merchant: 'Shell Gas', category: 'transport', amount: 55.00, date: '2023-11-08T07:20:00Z', status: 'completed', type: 'outflow' },
  { id: 'tx_12', merchant: 'Airbnb', category: 'shopping', amount: 450.00, date: '2023-11-05T20:15:00Z', status: 'failed', type: 'outflow' },
];

export const mockCryptoHoldings: CryptoHolding[] = [
  { id: 'cr_1', symbol: 'BTC', name: 'Bitcoin', amount: 0.25, priceUsd: 43250.50, change24h: 2.45, color: '#F7931A' },
  { id: 'cr_2', symbol: 'ETH', name: 'Ethereum', amount: 4.2, priceUsd: 2280.15, change24h: -1.20, color: '#627EEA' },
  { id: 'cr_3', symbol: 'SOL', name: 'Solana', amount: 45, priceUsd: 65.40, change24h: 5.12, color: '#14F195' },
  { id: 'cr_4', symbol: 'DOT', name: 'Polkadot', amount: 120, priceUsd: 7.20, change24h: 0.50, color: '#E6007A' },
];

export const mockCards: Card[] = [
  { id: 'card_1', type: 'visa', lastFour: '4582', expiry: '12/26', isFrozen: false, spendingLimit: 5000, cardHolder: 'Alex Rivera', balance: 12500.00 },
  { id: 'card_2', type: 'mastercard', lastFour: '8821', expiry: '09/25', isFrozen: true, spendingLimit: 2000, cardHolder: 'Alex Rivera', balance: 3400.00 },
];

export const mockSettings: UserSettings = {
  name: 'Alex Rivera',
  email: 'alex.rivera@example.com',
  currency: 'USD',
  theme: 'dark',
  notifications: {
    email: true,
    push: true,
    sms: false,
  },
};
