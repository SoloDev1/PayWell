
import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { AccountSummary, Transaction } from '../types';
import { Card, Skeleton, Badge, Button } from '../components/UI';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, PiggyBank, Bitcoin, Send, Plus, ArrowLeftRight } from 'lucide-react';

const DashboardOverview: React.FC = () => {
  const [data, setData] = useState<AccountSummary | null>(null);
  const [recentTx, setRecentTx] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const [summary, txs] = await Promise.all([api.getOverview(), api.getTransactions()]);
      setData(summary);
      setRecentTx(txs.slice(0, 5));
      setLoading(false);
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-2xl" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Skeleton className="h-96 lg:col-span-2 rounded-2xl" />
          <Skeleton className="h-96 rounded-2xl" />
        </div>
      </div>
    );
  }

  const stats = [
    { label: 'Total Balance', value: data?.totalBalance, icon: Wallet, color: 'text-blue-600', trend: '+12.5%' },
    { label: 'Monthly Spend', value: data?.monthlySpend, icon: TrendingUp, color: 'text-rose-500', trend: '-2.4%' },
    { label: 'Savings', value: data?.savings, icon: PiggyBank, color: 'text-emerald-500', trend: '+8.2%' },
    { label: 'Crypto Value', value: data?.cryptoTotalValue, icon: Bitcoin, color: 'text-amber-500', trend: '+45.0%' },
  ];

  return (
    <div className="space-y-8 pb-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="p-6 flex flex-col justify-between hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-900 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-500' : 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-500'}`}>
                {stat.trend}
              </span>
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">${stat.value?.toLocaleString()}</h3>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-2">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Performance</h2>
              <p className="text-sm text-slate-500">Your financial activity over time</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 text-xs font-bold rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-600/10 dark:text-blue-500">1W</button>
              <button className="px-3 py-1.5 text-xs font-bold rounded-lg bg-blue-600 text-white shadow-sm">1M</button>
              <button className="px-3 py-1.5 text-xs font-bold rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">1Y</button>
            </div>
          </div>
          <Card className="p-6 h-96">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.balanceHistory}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                  dataKey="date" 
                  stroke="#94a3b8" 
                  fontSize={12} 
                  tickFormatter={(val) => new Date(val).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  stroke="#94a3b8" 
                  fontSize={12} 
                  tickFormatter={(val) => `$${val/1000}k`}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                  itemStyle={{ color: '#1e293b', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="amount" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Send Money</h2>
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="flex-col h-24 gap-2 text-xs py-4 rounded-3xl border-slate-200 dark:border-slate-800">
                <Send className="w-6 h-6 text-blue-600" />
                Send
              </Button>
              <Button variant="outline" className="flex-col h-24 gap-2 text-xs py-4 rounded-3xl border-slate-200 dark:border-slate-800">
                <ArrowLeftRight className="w-6 h-6 text-emerald-500" />
                Transfer
              </Button>
              <Button variant="outline" className="flex-col h-24 gap-2 text-xs py-4 rounded-3xl border-slate-200 dark:border-slate-800">
                <Plus className="w-6 h-6 text-amber-500" />
                Top up
              </Button>
              <Button variant="outline" className="flex-col h-24 gap-2 text-xs py-4 rounded-3xl border-slate-200 dark:border-slate-800">
                <div className="w-6 h-6 text-rose-500"><svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg></div>
                Bills
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Activity</h2>
              <button className="text-xs font-bold text-blue-600 hover:underline">View all</button>
            </div>
            <div className="space-y-3">
              {recentTx.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-md transition-all cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center border border-slate-100 dark:border-slate-800">
                      {tx.type === 'inflow' ? <ArrowUpRight className="w-5 h-5 text-emerald-500" /> : <ArrowDownRight className="w-5 h-5 text-rose-500" />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{tx.merchant}</p>
                      <p className="text-xs text-slate-500 font-medium capitalize">{tx.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-extrabold ${tx.type === 'inflow' ? 'text-emerald-500' : 'text-slate-900 dark:text-slate-100'}`}>
                      {tx.type === 'inflow' ? '+' : '-'}${tx.amount.toFixed(2)}
                    </p>
                    <p className="text-[10px] font-bold text-slate-400">{new Date(tx.date).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
