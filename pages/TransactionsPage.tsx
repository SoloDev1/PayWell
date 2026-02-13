
import React, { useState, useEffect, useMemo } from 'react';
import { api } from '../services/api';
import { Transaction, TransactionCategory, TransactionStatus } from '../types';
import { Card, Input, Button, Badge, Skeleton, Modal } from '../components/UI';
import { Search, Filter, ChevronDown, Download, Receipt, ExternalLink, Calendar, MapPin, CreditCard } from 'lucide-react';

const TransactionsPage: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<TransactionStatus | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<TransactionCategory | 'all'>('all');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const fetchTransactions = async () => {
    setLoading(true);
    const data = await api.getTransactions({ 
      search: search || undefined, 
      status: statusFilter === 'all' ? undefined : statusFilter,
      category: categoryFilter === 'all' ? undefined : categoryFilter
    });
    setTransactions(data);
    setLoading(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTransactions();
    }, 300);
    return () => clearTimeout(timer);
  }, [search, statusFilter, categoryFilter]);

  const stats = useMemo(() => {
    return {
      total: transactions.reduce((acc, tx) => acc + (tx.type === 'inflow' ? tx.amount : -tx.amount), 0),
      outflow: transactions.filter(tx => tx.type === 'outflow').reduce((acc, tx) => acc + tx.amount, 0),
      count: transactions.length
    };
  }, [transactions]);

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Transactions</h1>
          <p className="text-slate-500 text-sm">Review and manage your spending history</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="w-4 h-4" />
          Export Statement
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 border-l-4 border-l-indigo-500">
          <p className="text-xs text-slate-500 uppercase font-semibold">Net Movement</p>
          <p className="text-xl font-bold text-slate-100">${stats.total.toLocaleString()}</p>
        </Card>
        <Card className="p-4 border-l-4 border-l-rose-500">
          <p className="text-xs text-slate-500 uppercase font-semibold">Total Expenses</p>
          <p className="text-xl font-bold text-slate-100">${stats.outflow.toLocaleString()}</p>
        </Card>
        <Card className="p-4 border-l-4 border-l-emerald-500">
          <p className="text-xs text-slate-500 uppercase font-semibold">Total Items</p>
          <p className="text-xl font-bold text-slate-100">{stats.count}</p>
        </Card>
      </div>

      <Card className="p-2">
        <div className="p-4 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <Input 
              placeholder="Search merchants, categories..." 
              className="pl-10" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <select 
              className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
            <select 
              className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as any)}
            >
              <option value="all">All Categories</option>
              <option value="shopping">Shopping</option>
              <option value="food">Food</option>
              <option value="entertainment">Entertainment</option>
              <option value="crypto">Crypto</option>
              <option value="transport">Transport</option>
              <option value="utilities">Utilities</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-900/50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Transaction</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {loading ? (
                [...Array(6)].map((_, i) => (
                  <tr key={i}>
                    <td colSpan={5} className="px-6 py-4"><Skeleton className="h-10 w-full" /></td>
                  </tr>
                ))
              ) : transactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center gap-2 text-slate-500">
                      <Receipt className="w-10 h-10 opacity-20" />
                      <p>No transactions found matching your criteria</p>
                    </div>
                  </td>
                </tr>
              ) : (
                transactions.map((tx) => (
                  <tr 
                    key={tx.id} 
                    onClick={() => setSelectedTx(tx)}
                    className="hover:bg-indigo-600/5 cursor-pointer transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-indigo-400 transition-colors">
                          <Receipt className="w-5 h-5" />
                        </div>
                        <span className="font-semibold text-slate-100">{tx.merchant}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-400 capitalize">{tx.category}</span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={tx.status === 'completed' ? 'success' : tx.status === 'pending' ? 'warning' : 'error'}>
                        {tx.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {new Date(tx.date).toLocaleDateString()}
                    </td>
                    <td className={`px-6 py-4 text-right font-bold ${tx.type === 'inflow' ? 'text-emerald-500' : 'text-slate-100'}`}>
                      {tx.type === 'inflow' ? '+' : '-'}${tx.amount.toFixed(2)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Detail Modal */}
      <Modal 
        isOpen={!!selectedTx} 
        onClose={() => setSelectedTx(null)} 
        title="Transaction Details"
      >
        {selectedTx && (
          <div className="space-y-6">
            <div className="flex flex-col items-center gap-4 py-4 border-b border-slate-800">
              <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center text-indigo-400">
                <Receipt className="w-10 h-10" />
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-slate-100">{selectedTx.merchant}</h3>
                <p className={`text-xl font-bold mt-1 ${selectedTx.type === 'inflow' ? 'text-emerald-500' : 'text-slate-100'}`}>
                  {selectedTx.type === 'inflow' ? '+' : '-'}${selectedTx.amount.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-y-6">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-slate-500" />
                <div>
                  <p className="text-[10px] text-slate-500 uppercase">Date</p>
                  <p className="text-sm font-medium">{new Date(selectedTx.date).toLocaleString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Filter className="w-5 h-5 text-slate-500" />
                <div>
                  <p className="text-[10px] text-slate-500 uppercase">Category</p>
                  <p className="text-sm font-medium capitalize">{selectedTx.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-slate-500" />
                <div>
                  <p className="text-[10px] text-slate-500 uppercase">Payment Method</p>
                  <p className="text-sm font-medium">Nexus Virtual •••• 4582</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-slate-500" />
                <div>
                  <p className="text-[10px] text-slate-500 uppercase">Location</p>
                  <p className="text-sm font-medium">San Francisco, CA</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 flex gap-3">
              <Button variant="outline" className="flex-1 gap-2">
                <ExternalLink className="w-4 h-4" />
                Receipt
              </Button>
              <Button variant="danger" className="flex-1">
                Report Issue
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TransactionsPage;
