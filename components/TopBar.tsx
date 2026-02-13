
import React from 'react';
import { Search, Bell, Menu } from 'lucide-react';
import { Input } from './UI';

interface TopBarProps {
  onToggleMobileMenu: () => void;
  user: { name: string; avatar: string };
}

const TopBar: React.FC<TopBarProps> = ({ onToggleMobileMenu, user }) => {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-20 px-4 md:px-8 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-900">
      <div className="flex items-center gap-4 flex-1">
        <button onClick={onToggleMobileMenu} className="p-2 md:hidden text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
          <Menu className="w-6 h-6" />
        </button>
        <div className="hidden md:flex relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input placeholder="Search your wallet..." className="pl-10 h-10 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50" />
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <button className="relative p-2 text-slate-500 hover:text-blue-600 dark:hover:text-slate-100 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-950" />
        </button>

        <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{user.name}</p>
            <p className="text-xs font-medium text-slate-400">Verified Account</p>
          </div>
          <button className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 overflow-hidden hover:ring-2 hover:ring-blue-600 transition-all">
            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
