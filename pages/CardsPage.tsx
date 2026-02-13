
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Card as ICard, Transaction } from '../types';
import { Card, Button, Badge, Skeleton } from '../components/UI';
import { Plus, Shield, ShieldOff, Eye, Settings, CreditCard, ArrowUpRight, ArrowDownRight, MoreHorizontal } from 'lucide-react';

const CardsPage: React.FC = () => {
  const [cards, setCards] = useState<ICard[]>([]);
  const [activeCard, setActiveCard] = useState<ICard | null>(null);
  const [cardTxs, setCardTxs] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [cardData, txData] = await Promise.all([api.getCards(), api.getTransactions()]);
    setCards(cardData);
    setActiveCard(cardData[0]);
    setCardTxs(txData.slice(0, 4));
    setLoading(false);
  };

  const toggleFreeze = async (id: string, currentStatus: boolean) => {
    const updated = await api.updateCard(id, { isFrozen: !currentStatus });
    setCards(cards.map(c => c.id === id ? updated : c));
    if (activeCard?.id === id) setActiveCard(updated);
  };

  const handleLimitChange = async (val: string) => {
    if (!activeCard) return;
    const limit = parseInt(val);
    const updated = await api.updateCard(activeCard.id, { spendingLimit: limit });
    setCards(cards.map(c => c.id === activeCard.id ? updated : c));
    setActiveCard(updated);
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">My Cards</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Manage your Paywell virtual and physical cards</p>
        </div>
        <Button variant="primary" className="gap-2">
          <Plus className="w-5 h-5" />
          Request New Card
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div className="flex gap-8 overflow-x-auto pb-6 scrollbar-hide snap-x">
            {loading ? (
              <Skeleton className="h-64 w-96 flex-shrink-0 rounded-3xl" />
            ) : (
              cards.map((card) => (
                <div 
                  key={card.id}
                  onClick={() => setActiveCard(card)}
                  className={`relative w-full max-w-[420px] h-64 rounded-3xl p-8 flex flex-col justify-between cursor-pointer transition-all border-4 snap-center flex-shrink-0
                    ${activeCard?.id === card.id ? 'border-blue-600 scale-105 shadow-2xl shadow-blue-500/30' : 'border-transparent opacity-60 hover:opacity-100'}
                    ${card.type === 'visa' ? 'bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900' : 'bg-gradient-to-br from-slate-800 via-slate-900 to-black'}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-white text-xl font-black italic tracking-tighter">PAYWELL</span>
                    <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center">
                      <CreditCard className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  
                  {card.isFrozen && (
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm rounded-[28px] flex items-center justify-center z-10">
                      <div className="flex items-center gap-2 bg-rose-600 text-white px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest shadow-xl">
                        <ShieldOff className="w-4 h-4" />
                        Card Frozen
                      </div>
                    </div>
                  )}

                  <div className="space-y-6">
                    <div className="flex gap-6">
                      <span className="text-white text-2xl font-mono tracking-widest font-bold">••••</span>
                      <span className="text-white text-2xl font-mono tracking-widest font-bold">••••</span>
                      <span className="text-white text-2xl font-mono tracking-widest font-bold">••••</span>
                      <span className="text-white text-2xl font-mono tracking-widest font-bold">{card.lastFour}</span>
                    </div>
                    <div className="flex items-center justify-between text-white/80 text-xs">
                      <div>
                        <p className="uppercase opacity-50 font-black mb-1">Card Holder</p>
                        <p className="font-bold tracking-wide">{card.cardHolder}</p>
                      </div>
                      <div className="text-right">
                        <p className="uppercase opacity-50 font-black mb-1">Expiry</p>
                        <p className="font-bold tracking-wide">{card.expiry}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 space-y-6 border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-3">
                <Settings className="w-5 h-5 text-blue-600" />
                Security Controls
              </h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Lock Card</p>
                    <p className="text-xs text-slate-500">Prevent new transactions</p>
                  </div>
                  <button 
                    onClick={() => activeCard && toggleFreeze(activeCard.id, activeCard.isFrozen)}
                    className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors focus:outline-none shadow-inner
                      ${activeCard?.isFrozen ? 'bg-rose-600' : 'bg-slate-300 dark:bg-slate-700'}
                    `}
                  >
                    <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform ${activeCard?.isFrozen ? 'translate-x-8' : 'translate-x-1'}`} />
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">View Details</p>
                    <p className="text-xs text-slate-500">Show card number & pin</p>
                  </div>
                  <Button variant="outline" size="sm" className="rounded-xl"><Eye className="w-5 h-5" /></Button>
                </div>
              </div>
            </Card>

            <Card className="p-8 space-y-6 border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Spending Limit</h3>
                <span className="text-lg font-extrabold text-blue-600">${activeCard?.spendingLimit.toLocaleString()}</span>
              </div>
              <div className="space-y-6">
                <input 
                  type="range" 
                  min="0" 
                  max="10000" 
                  step="500"
                  className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full appearance-none cursor-pointer accent-blue-600"
                  value={activeCard?.spendingLimit || 0}
                  onChange={(e) => handleLimitChange(e.target.value)}
                />
                <div className="flex justify-between text-[10px] text-slate-400 uppercase font-black tracking-widest">
                  <span>$0</span>
                  <span>$5,000</span>
                  <span>$10,000</span>
                </div>
                <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-800/20">
                   <p className="text-xs text-slate-600 dark:text-slate-400 font-bold">Spent this period: <span className="text-blue-700 dark:text-blue-400">$1,240.20</span></p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="space-y-8">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Activity</h2>
            <Button variant="ghost" size="sm" className="rounded-full"><MoreHorizontal className="w-6 h-6" /></Button>
          </div>
          <div className="space-y-4">
            {cardTxs.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-md transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center border border-slate-100 dark:border-slate-800">
                    {tx.type === 'inflow' ? <ArrowUpRight className="w-5 h-5 text-emerald-500" /> : <ArrowDownRight className="w-5 h-5 text-rose-500" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{tx.merchant}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase">{new Date(tx.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <p className={`text-sm font-extrabold ${tx.type === 'inflow' ? 'text-emerald-500' : 'text-slate-900 dark:text-slate-100'}`}>
                  {tx.type === 'inflow' ? '+' : '-'}${tx.amount.toFixed(2)}
                </p>
              </div>
            ))}
            <Button variant="secondary" className="w-full h-12 rounded-2xl">Statements History</Button>
          </div>

          <Card className="p-8 bg-blue-600 text-white border-none shadow-blue-500/20 shadow-xl rounded-3xl">
            <div className="flex flex-col gap-6">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <Shield className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-xl font-extrabold">Advanced Security</h4>
                <p className="text-sm text-blue-100 mt-2 leading-relaxed font-medium">Your Paywell cards are protected by continuous AI fraud monitoring and 3D Secure verification.</p>
              </div>
              <button className="text-white text-sm font-bold underline underline-offset-4 hover:text-blue-200 transition-colors">Manage Protection Settings</button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CardsPage;
