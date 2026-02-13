
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { UserSettings } from '../types';
import { Card, Button, Input, Badge, Skeleton } from '../components/UI';
import { User, Bell, Shield, Palette, Save, CheckCircle, Moon, Sun } from 'lucide-react';

const SettingsPage: React.FC = () => {
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setLoading(true);
    const data = await api.getSettings();
    setSettings(data);
    setLoading(false);
  };

  const updateTheme = (theme: 'dark' | 'light') => {
    // 1. Update the DOM immediately for instant feedback
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // 2. Update local state
    setSettings(s => {
      if (!s) return null;
      const updated = { ...s, theme };
      
      // 3. Immediately persist to localStorage so it survives reloads even before "Save" is clicked
      const currentStorage = JSON.parse(localStorage.getItem('nexus_settings') || '{}');
      localStorage.setItem('nexus_settings', JSON.stringify({ ...currentStorage, theme }));
      
      return updated;
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    
    // Persist all settings (including name, email, etc.)
    await api.updateSettings(settings);
    
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return (
    <div className="max-w-4xl mx-auto p-8 space-y-6">
      <Skeleton className="h-10 w-48" />
      <Skeleton className="h-64 w-full rounded-2xl" />
      <div className="grid grid-cols-2 gap-8">
        <Skeleton className="h-48 w-full rounded-2xl" />
        <Skeleton className="h-48 w-full rounded-2xl" />
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Control your profile and account preferences</p>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        <Card className="p-8 shadow-sm">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-blue-600/10 text-blue-600 rounded-2xl">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Profile Details</h2>
              <p className="text-sm text-slate-500">Update your basic information</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Full Name</label>
              <Input 
                className="h-12"
                value={settings?.name} 
                onChange={(e) => setSettings(s => s ? {...s, name: e.target.value} : null)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Email Address</label>
              <Input 
                className="h-12"
                type="email" 
                value={settings?.email} 
                onChange={(e) => setSettings(s => s ? {...s, email: e.target.value} : null)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Currency</label>
              <select 
                className="w-full h-12 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 text-sm font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={settings?.currency}
                onChange={(e) => setSettings(s => s ? {...s, currency: e.target.value} : null)}
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="p-8 shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-indigo-600/10 text-indigo-600 rounded-2xl">
                <Palette className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Appearance</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button 
                type="button"
                className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all group
                  ${settings?.theme === 'light' 
                    ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-900/10' 
                    : 'border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900'}
                `}
                onClick={() => updateTheme('light')}
              >
                <Sun className={`w-8 h-8 transition-colors ${settings?.theme === 'light' ? 'text-blue-600' : 'text-slate-400 group-hover:text-blue-500'}`} />
                <span className={`text-xs font-bold ${settings?.theme === 'light' ? 'text-blue-600' : 'text-slate-500'}`}>Light Mode</span>
              </button>
              <button 
                type="button"
                className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all group
                  ${settings?.theme === 'dark' 
                    ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-900/10' 
                    : 'border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900'}
                `}
                onClick={() => updateTheme('dark')}
              >
                <Moon className={`w-8 h-8 transition-colors ${settings?.theme === 'dark' ? 'text-blue-500' : 'text-slate-400 group-hover:text-blue-400'}`} />
                <span className={`text-xs font-bold ${settings?.theme === 'dark' ? 'text-blue-500' : 'text-slate-500'}`}>Dark Mode</span>
              </button>
            </div>
          </Card>

          <Card className="p-8 shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-emerald-600/10 text-emerald-600 rounded-2xl">
                <Shield className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Security</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800">
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">2FA Verification</p>
                  <p className="text-xs text-slate-500 font-medium">Extra layer of protection</p>
                </div>
                <Badge variant="success">Active</Badge>
              </div>
              <Button variant="outline" className="w-full justify-between h-12 rounded-xl">
                Change Password
              </Button>
            </div>
          </Card>
        </div>

        <div className="sticky bottom-8 flex justify-end">
          <Button type="submit" size="lg" className="gap-2 shadow-2xl h-14" isLoading={saving}>
            {saved ? <CheckCircle className="w-5 h-5" /> : <Save className="w-5 h-5" />}
            {saved ? 'Changes Saved' : 'Save Profile'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SettingsPage;
