
import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, Wallet, CreditCard, Settings, LogOut, ShieldCheck } from 'lucide-react';

interface SidebarProps {
  onLogout: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onLogout, isMobileOpen, onCloseMobile }) => {
  const navItems = [
    { label: 'Overview', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Transactions', icon: Receipt, path: '/dashboard/transactions' },
    { label: 'Crypto', icon: Wallet, path: '/dashboard/crypto' },
    { label: 'Cards', icon: CreditCard, path: '/dashboard/cards' },
    { label: 'Settings', icon: Settings, path: '/dashboard/settings' },
  ];

  const content = (
    <div className="flex flex-col h-full bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-900 py-8 px-4">
      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <span className="text-2xl font-extrabold tracking-tight text-blue-900 dark:text-white italic">
          Paywell
        </span>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/dashboard'}
            onClick={onCloseMobile}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all group
              ${isActive 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white hover:bg-blue-50 dark:hover:bg-slate-900'}
            `}
          >
            {/* NavLink children as a function to correctly access isActive state */}
            {({ isActive }) => (
              <>
                <item.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-600'}`} />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-900">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-400/10 transition-all"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-72 h-screen sticky top-0">
        {content}
      </aside>

      {/* Mobile Sidebar */}
      <div className={`md:hidden fixed inset-0 z-50 transition-opacity duration-300 ${isMobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onCloseMobile} />
        <aside className={`absolute left-0 top-0 bottom-0 w-72 bg-white dark:bg-slate-950 transition-transform duration-300 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          {content}
        </aside>
      </div>
    </>
  );
};

export default Sidebar;
