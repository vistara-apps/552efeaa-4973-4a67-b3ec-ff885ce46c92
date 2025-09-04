'use client';

import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name } from '@coinbase/onchainkit/identity';
import { SearchBar } from './SearchBar';

interface DashboardHeaderProps {
  onSearch: (query: string) => void;
}

export function DashboardHeader({ onSearch }: DashboardHeaderProps) {
  return (
    <div className="flex items-center justify-between p-6 bg-white/5 backdrop-blur-md border-b border-white/10">
      <div className="flex items-center space-x-6">
        <div>
          <h1 className="text-2xl font-bold text-white">ChronoFilter</h1>
          <p className="text-gray-300 text-sm">Universal Liquidity Aggregator</p>
        </div>
        <SearchBar onSearch={onSearch} />
      </div>
      
      <div className="flex items-center space-x-4">
        <Wallet>
          <ConnectWallet className="cyber-button">
            <Name />
          </ConnectWallet>
        </Wallet>
      </div>
    </div>
  );
}
