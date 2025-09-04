'use client';

import { useState } from 'react';
import { 
  Home, 
  Search, 
  TrendingUp, 
  Wallet, 
  Settings, 
  BarChart3, 
  Layers,
  User,
  Bell,
  HelpCircle
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const sidebarItems = [
  { id: 'dashboard', icon: Home, label: 'Dashboard' },
  { id: 'search', icon: Search, label: 'Asset Search' },
  { id: 'portfolio', icon: Wallet, label: 'Portfolio' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics' },
  { id: 'platforms', icon: Layers, label: 'Platforms' },
  { id: 'trending', icon: TrendingUp, label: 'Trending' },
];

const bottomItems = [
  { id: 'profile', icon: User, label: 'Profile' },
  { id: 'notifications', icon: Bell, label: 'Notifications' },
  { id: 'help', icon: HelpCircle, label: 'Help' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <div className="w-64 h-screen bg-slate-900/95 backdrop-blur-md border-r border-slate-700/50 flex flex-col">
      {/* User Profile */}
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold">D</span>
          </div>
          <div>
            <p className="text-white font-medium">Dan Coaching</p>
            <p className="text-gray-400 text-sm">Premium User</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 py-6">
        <nav className="space-y-2 px-4">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`sidebar-item w-full ${
                  activeTab === item.id ? 'active' : ''
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Items */}
      <div className="border-t border-slate-700/50 py-4">
        <nav className="space-y-2 px-4">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`sidebar-item w-full ${
                  activeTab === item.id ? 'active' : ''
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
