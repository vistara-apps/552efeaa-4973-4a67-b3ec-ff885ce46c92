'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { Sidebar } from '@/components/Sidebar';
import { DashboardHeader } from '@/components/DashboardHeader';
import { PortfolioOverview } from '@/components/PortfolioOverview';
import { ContentFilters } from '@/components/ContentFilters';
import { SettingsPanel } from '@/components/SettingsPanel';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const { setFrameReady } = useMiniKit();

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    console.log('Searching for:', query);
  };

  const renderMainContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <PortfolioOverview />
            </div>
            <div className="space-y-6">
              <ContentFilters />
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="max-w-4xl">
            <SettingsPanel />
          </div>
        );
      case 'search':
        return (
          <div className="dark-card p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Universal Asset Search</h2>
            <p className="text-gray-400 mb-4">
              Search across all connected platforms and discover new opportunities.
            </p>
            {searchQuery && (
              <div className="mt-4 p-4 bg-blue-500/20 rounded-lg">
                <p className="text-blue-400">Searching for: "{searchQuery}"</p>
              </div>
            )}
          </div>
        );
      case 'portfolio':
        return (
          <div className="dark-card p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Portfolio Management</h2>
            <p className="text-gray-400">
              Manage your assets across multiple platforms from one unified interface.
            </p>
          </div>
        );
      case 'analytics':
        return (
          <div className="dark-card p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Advanced Analytics</h2>
            <p className="text-gray-400">
              Deep insights into your portfolio performance and market trends.
            </p>
          </div>
        );
      case 'platforms':
        return (
          <div className="dark-card p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Connected Platforms</h2>
            <p className="text-gray-400">
              Manage your connections to various DeFi platforms and exchanges.
            </p>
          </div>
        );
      default:
        return (
          <div className="dark-card p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Coming Soon</h2>
            <p className="text-gray-400">
              This feature is under development.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-cyber-gradient">
      <div className="flex">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        
        <div className="flex-1">
          <DashboardHeader onSearch={handleSearch} />
          
          <main className="p-6">
            <div className="animate-fade-in">
              {renderMainContent()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
