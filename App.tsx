
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import LoginPage from './pages/LoginPage';
import DashboardOverview from './pages/DashboardOverview';
import TransactionsPage from './pages/TransactionsPage';
import CryptoPage from './pages/CryptoPage';
import CardsPage from './pages/CardsPage';
import SettingsPage from './pages/SettingsPage';
import { mockUser } from './mockData';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Initial theme setup
    const storedSettings = localStorage.getItem('nexus_settings');
    if (storedSettings) {
      const settings = JSON.parse(storedSettings);
      if (settings.theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } else {
      // Default to dark for this demo as before, or follow system
      document.documentElement.classList.add('dark');
    }

    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
    
    if (loggedIn && location.pathname === '/') {
      navigate('/dashboard');
    }
  }, [location, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    navigate('/');
  };

  const isDashboardRoute = location.pathname.startsWith('/dashboard');

  if (!isLoggedIn && isDashboardRoute) {
    return <Navigate to="/" />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {!isDashboardRoute ? (
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      ) : (
        <div className="flex h-screen overflow-hidden">
          <Sidebar onLogout={handleLogout} isMobileOpen={isMobileMenuOpen} onCloseMobile={() => setIsMobileMenuOpen(false)} />
          
          <div className="flex-1 flex flex-col overflow-hidden">
            <TopBar 
              user={mockUser} 
              onToggleMobileMenu={() => setIsMobileMenuOpen(true)} 
            />
            
            <main className="flex-1 overflow-y-auto overflow-x-hidden bg-slate-50 dark:bg-slate-950">
              <div className="max-w-[1440px] mx-auto p-4 md:p-8">
                <Routes>
                  <Route path="/dashboard" element={<DashboardOverview />} />
                  <Route path="/dashboard/transactions" element={<TransactionsPage />} />
                  <Route path="/dashboard/crypto" element={<CryptoPage />} />
                  <Route path="/dashboard/cards" element={<CardsPage />} />
                  <Route path="/dashboard/settings" element={<SettingsPage />} />
                </Routes>
              </div>
            </main>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
