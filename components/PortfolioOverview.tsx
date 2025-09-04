'use client';

import { TrendingUp, TrendingDown, DollarSign, BarChart3 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { CHART_DATA } from '@/lib/constants';

export function PortfolioOverview() {
  const totalValue = 3556;
  const change24h = 12.5;
  const isPositive = change24h > 0;

  return (
    <div className="dark-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">ChronoFilter</h2>
          <p className="text-gray-400">Coordinate filters on Universe</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-orange-400">
            <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
            <span className="text-sm">Solana</span>
            <span className="font-semibold">32.7%</span>
          </div>
          <div className="flex items-center space-x-2 text-blue-400">
            <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
            <span className="text-sm">6,679</span>
            <TrendingUp size={16} />
          </div>
        </div>
      </div>

      {/* Portfolio Value */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <div className="text-4xl font-bold text-white">${totalValue.toLocaleString()}</div>
          <div className={`flex items-center space-x-1 px-3 py-1 rounded-full ${
            isPositive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
          }`}>
            {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            <span className="font-semibold">{Math.abs(change24h)}%</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={CHART_DATA}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9ca3af', fontSize: 12 }}
            />
            <YAxis hide />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#3b82f6"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-slate-700/50 rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1">Experience</div>
          <div className="text-white font-semibold">£14.4 / platform</div>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1">Status</div>
          <div className="text-white font-semibold">11,906</div>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1">Accounts</div>
          <div className="text-white font-semibold">$365,695...</div>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1">Reward</div>
          <div className="text-white font-semibold">$11.4M</div>
        </div>
      </div>
    </div>
  );
}
