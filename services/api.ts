
import { mockUser, mockAccountSummary, mockTransactions, mockCryptoHoldings, mockCards, mockSettings } from '../mockData';
import { User, AccountSummary, Transaction, CryptoHolding, Card, UserSettings } from '../types';

const STORAGE_KEYS = {
  TRANSACTIONS: 'nexus_transactions',
  CRYPTO: 'nexus_crypto',
  CARDS: 'nexus_cards',
  SETTINGS: 'nexus_settings',
};

// Initialize localStorage if empty
const initStorage = () => {
  if (!localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)) localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(mockTransactions));
  if (!localStorage.getItem(STORAGE_KEYS.CRYPTO)) localStorage.setItem(STORAGE_KEYS.CRYPTO, JSON.stringify(mockCryptoHoldings));
  if (!localStorage.getItem(STORAGE_KEYS.CARDS)) localStorage.setItem(STORAGE_KEYS.CARDS, JSON.stringify(mockCards));
  if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(mockSettings));
};

initStorage();

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  getOverview: async (): Promise<AccountSummary> => {
    await delay(600);
    return mockAccountSummary;
  },

  getTransactions: async (params?: { search?: string; status?: string; category?: string; days?: number }): Promise<Transaction[]> => {
    await delay(500);
    let txs = JSON.parse(localStorage.getItem(STORAGE_KEYS.TRANSACTIONS) || '[]');
    
    if (params?.search) {
      txs = txs.filter((t: Transaction) => t.merchant.toLowerCase().includes(params.search!.toLowerCase()));
    }
    if (params?.status && params.status !== 'all') {
      txs = txs.filter((t: Transaction) => t.status === params.status);
    }
    if (params?.category && params.category !== 'all') {
      txs = txs.filter((t: Transaction) => t.category === params.category);
    }
    if (params?.days) {
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - params.days);
      txs = txs.filter((t: Transaction) => new Date(t.date) >= cutoff);
    }
    
    return txs.sort((a: Transaction, b: Transaction) => new Date(b.date).getTime() - new Date(a.date).getTime());
  },

  getCrypto: async (): Promise<CryptoHolding[]> => {
    await delay(600);
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CRYPTO) || '[]');
  },

  convertCrypto: async (fromSymbol: string, toSymbol: string, amount: number): Promise<CryptoHolding[]> => {
    await delay(800);
    const holdings: CryptoHolding[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CRYPTO) || '[]');
    // Mock conversion logic
    const updated = holdings.map(h => {
      if (h.symbol === fromSymbol) return { ...h, amount: h.amount - amount };
      if (h.symbol === toSymbol) return { ...h, amount: h.amount + (amount * (Math.random() * 2)) }; // Dummy rate
      return h;
    });
    localStorage.setItem(STORAGE_KEYS.CRYPTO, JSON.stringify(updated));
    return updated;
  },

  getCards: async (): Promise<Card[]> => {
    await delay(400);
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CARDS) || '[]');
  },

  updateCard: async (id: string, updates: Partial<Card>): Promise<Card> => {
    await delay(300);
    const cards: Card[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.CARDS) || '[]');
    const index = cards.findIndex(c => c.id === id);
    cards[index] = { ...cards[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.CARDS, JSON.stringify(cards));
    return cards[index];
  },

  getSettings: async (): Promise<UserSettings> => {
    await delay(300);
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || '[]');
  },

  updateSettings: async (updates: Partial<UserSettings>): Promise<UserSettings> => {
    await delay(500);
    const current = JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || '{}');
    const updated = { ...current, ...updates };
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
    return updated;
  }
};
