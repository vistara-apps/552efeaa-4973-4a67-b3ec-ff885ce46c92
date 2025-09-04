'use client';

import { useState } from 'react';
import { 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  Zap, 
  Database,
  ChevronRight,
  ToggleLeft
} from 'lucide-react';

interface SettingItem {
  id: string;
  label: string;
  icon: any;
  value: string | boolean;
  type: 'toggle' | 'select' | 'navigation';
}

export function SettingsPanel() {
  const [settings, setSettings] = useState<SettingItem[]>([
    { id: 'notifications', label: 'Notifications', icon: Bell, value: true, type: 'toggle' },
    { id: 'security', label: 'Security', icon: Shield, value: 'Advanced', type: 'navigation' },
    { id: 'theme', label: 'Theme Mode', icon: Palette, value: true, type: 'toggle' },
    { id: 'language', label: 'Language', icon: Globe, value: 'English', type: 'navigation' },
    { id: 'performance', label: 'Performance', icon: Zap, value: true, type: 'toggle' },
    { id: 'storage', label: 'Data Storage', icon: Database, value: 'Cloud', type: 'navigation' },
  ]);

  const toggleSetting = (id: string) => {
    setSettings(prev => prev.map(setting => 
      setting.id === id && setting.type === 'toggle'
        ? { ...setting, value: !setting.value }
        : setting
    ));
  };

  return (
    <div className="dark-card p-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white">Settings</h2>
        <div className="text-2xl font-bold text-white">$3,556</div>
      </div>

      <div className="space-y-4">
        {settings.map((setting) => {
          const Icon = setting.icon;
          return (
            <div
              key={setting.id}
              className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors cursor-pointer"
              onClick={() => setting.type === 'toggle' && toggleSetting(setting.id)}
            >
              <div className="flex items-center space-x-3">
                <Icon className="text-gray-400" size={20} />
                <span className="text-white font-medium">{setting.label}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                {setting.type === 'toggle' ? (
                  <div className={`w-12 h-6 rounded-full relative transition-colors ${
                    setting.value ? 'bg-blue-500' : 'bg-gray-600'
                  }`}>
                    <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${
                      setting.value ? 'right-0.5' : 'left-0.5'
                    }`}></div>
                  </div>
                ) : setting.type === 'select' ? (
                  <span className="text-gray-400">{setting.value as string}</span>
                ) : (
                  <>
                    <span className="text-gray-400">{setting.value as string}</span>
                    <ChevronRight className="text-gray-400" size={16} />
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Additional Settings Sections */}
      <div className="mt-8 space-y-4">
        <div className="border-t border-slate-700/50 pt-6">
          <h3 className="text-lg font-semibold text-white mb-4">Account</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Connected Wallets</span>
              <span className="text-white">3 Active</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">API Keys</span>
              <span className="text-white">2 Keys</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Backup Status</span>
              <span className="text-green-400">✓ Synced</span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700/50 pt-6">
          <h3 className="text-lg font-semibold text-white mb-4">Preferences</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Default Currency</span>
              <span className="text-white">USD</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Refresh Rate</span>
              <span className="text-white">30s</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Chart Type</span>
              <span className="text-white">Candlestick</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
