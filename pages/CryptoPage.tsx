
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { CryptoHolding } from '../types';
import { Card, Button, Badge, Skeleton, Input, Modal } from '../components/UI';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, ArrowLeftRight, Bitcoin, Wallet, Zap, Coins } from 'lucide-react';

const CryptoPage: React.FC = () => {
  const [holdings, setHoldings] = useState<CryptoHolding[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCoin, setSelectedCoin] = useState<CryptoHolding | null>(null);
  const [isConvertOpen, setIsConvertOpen] = useState(false);
  const [convertAmount, setConvertAmount] = useState('100');

  useEffect(() => {
    loadHoldings();
  }, []);

  const loadHoldings = async () => {
    setLoading(true);
    const data = await api.getCrypto();
    setHoldings(data);
    setSelectedCoin(data[0]);
    setLoading(false);
  };

  const handleConvert = async () => {
    if (!selectedCoin) return;
    setLoading(true);
    const updated = await api.convertCrypto(selectedCoin.symbol, 'USD', parseFloat(convertAmount));
    setHoldings(updated);
    setIsConvertOpen(false);
    setLoading(false);
  };

  const totalValue = holdings.reduce((acc, h) => acc + (h.amount * h.priceUsd), 0);
  const avgChange = holdings.reduce((acc, h) => acc + h.change24h, 0) / holdings.length;

  // Mock chart data for selected coin
  const chartData = Array.from({ length: 20 }, (_, i) => ({
    time: i,
    price: (selectedCoin?.priceUsd || 0) * (1 + (Math.random() - 0.5) * 0.05)
  }));

  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Crypto Portfolio</h1>
          <p className="text-slate-500 text-sm">Track and manage your digital assets</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" onClick={() => setIsConvertOpen(true)}>
            <ArrowLeftRight className="w-4 h-4" />
            Convert
          </Button>
          <Button variant="primary" className="gap-2">
            <Zap className="w-4 h-4" />
            Invest
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Main Portfolio Summary */}
          <Card className="p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-widest mb-1">Portfolio Balance</p>
                <h2 className="text-4xl font-bold text-slate-100">${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h2>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant={avgChange >= 0 ? 'success' : 'error'}>
                    {avgChange >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                    {avgChange.toFixed(2)}% (24h)
                  </Badge>
                  <span className="text-xs text-slate-500">+$2,430.20 today</span>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="text-right">
                  <p className="text-xs text-slate-500">Staked Rewards</p>
                  <p className="text-lg font-bold text-emerald-500">+$124.50</p>
                </div>
                <div className="w-px h-10 bg-slate-800" />
                <div className="text-right">
                  <p className="text-xs text-slate-500">Asset Count</p>
                  <p className="text-lg font-bold text-slate-100">{holdings.length} Assets</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Price Chart */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-950 flex items-center justify-center border border-slate-800">
                  <Coins className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-100">{selectedCoin?.name} Price</h3>
                  <p className="text-xs text-slate-500">Historical performance - 24h</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-slate-100">${selectedCoin?.priceUsd.toLocaleString()}</p>
                <p className={`text-xs ${selectedCoin && selectedCoin.change24h >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {selectedCoin?.change24h}%
                </p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                  <XAxis hide dataKey="time" />
                  <YAxis hide domain={['auto', 'auto']} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                    itemStyle={{ color: '#f1f5f9' }}
                    labelStyle={{ display: 'none' }}
                  />
                  <Line type="monotone" dataKey="price" stroke="#6366f1" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Assets Sidebar */}
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-slate-100">Your Assets</h2>
          <div className="space-y-3">
            {loading ? (
              [...Array(4)].map((_, i) => <Skeleton key={i} className="h-20 w-full" />)
            ) : (
              holdings.map((holding) => (
                <div 
                  key={holding.id}
                  onClick={() => setSelectedCoin(holding)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between
                    ${selectedCoin?.id === holding.id ? 'bg-indigo-600/10 border-indigo-500/50' : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'}
                  `}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: holding.color }}>
                      {holding.symbol[0]}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-100">{holding.name}</p>
                      <p className="text-xs text-slate-500">{holding.amount} {holding.symbol}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-100">${(holding.amount * holding.priceUsd).toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
                    <p className={`text-xs ${holding.change24h >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {holding.change24h >= 0 ? '+' : ''}{holding.change24h}%
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
          
          <Card className="p-6 bg-indigo-600">
            <div className="flex flex-col gap-4 text-white">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <Wallet className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold">Earn up to 12% APY</h4>
                <p className="text-sm text-white/80">Stake your SOL or DOT assets to start earning daily rewards automatically.</p>
              </div>
              <Button className="bg-white text-indigo-600 hover:bg-white/90 focus:ring-white">Start Staking</Button>
            </div>
          </Card>
        </div>
      </div>

      <Modal isOpen={isConvertOpen} onClose={() => setIsConvertOpen(false)} title="Convert Crypto">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm text-slate-400">Sell</label>
            <div className="flex items-center gap-3 p-3 bg-slate-950 border border-slate-800 rounded-xl">
               <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-amber-500 text-white">B</div>
               <Input 
                className="flex-1 border-none focus:ring-0 text-lg font-bold bg-transparent p-0" 
                value={convertAmount}
                onChange={(e) => setConvertAmount(e.target.value)}
              />
               <span className="font-bold text-slate-300">BTC</span>
            </div>
          </div>
          
          <div className="flex justify-center -my-4 relative z-10">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white border-4 border-slate-900 shadow-xl">
              <ArrowLeftRight className="w-4 h-4 rotate-90" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-400">Receive (Estimated)</label>
            <div className="flex items-center gap-3 p-3 bg-slate-950 border border-slate-800 rounded-xl">
               <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-indigo-500 text-white">$</div>
               <div className="flex-1 text-lg font-bold text-slate-100">
                {(parseFloat(convertAmount) * 43250).toLocaleString()}
               </div>
               <span className="font-bold text-slate-300">USD</span>
            </div>
          </div>

          <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800">
             <div className="flex justify-between text-xs mb-2">
                <span className="text-slate-500">Exchange Rate</span>
                <span className="text-slate-300">1 BTC = $43,250.00</span>
             </div>
             <div className="flex justify-between text-xs">
                <span className="text-slate-500">Network Fee</span>
                <span className="text-emerald-500">Free</span>
             </div>
          </div>

          <Button className="w-full h-12 text-lg" onClick={handleConvert} isLoading={loading}>
            Confirm Conversion
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default CryptoPage;
