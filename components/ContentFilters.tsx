'use client';

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { Users, DollarSign, TrendingUp } from 'lucide-react';

const filterData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
  { name: 'Jul', value: 700 },
  { name: 'Aug', value: 1100 },
  { name: 'Sep', value: 950 },
  { name: 'Oct', value: 1200 },
  { name: 'Nov', value: 1000 },
  { name: 'Dec', value: 1300 },
];

const users = [
  { name: 'Amy Grotto', avatar: '👩', status: 'active', value: '$2,450' },
  { name: 'All Futures', avatar: '🚀', status: 'active', value: '$1,850' },
  { name: 'Ben Franks', avatar: '👨', status: 'inactive', value: '$1,650' },
  { name: 'Public Urges', avatar: '📊', status: 'active', value: '$3,200' },
];

export function ContentFilters() {
  return (
    <div className="space-y-6">
      {/* Content Filters Header */}
      <div className="dark-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">Content Filters</h3>
          <div className="text-2xl font-bold text-white">$19,608</div>
        </div>
        
        {/* Chart */}
        <div className="h-48 mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={filterData}>
              <XAxis 
                dataKey="name" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9ca3af', fontSize: 12 }}
              />
              <YAxis hide />
              <Bar 
                dataKey="value" 
                fill="#3b82f6"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Bottom Stats */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-gray-400">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            <span>EMC - Nano Coins</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400">
            <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
            <span>5.6m</span>
          </div>
        </div>
      </div>

      {/* User Settings */}
      <div className="dark-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">User Settings</h3>
          <button className="text-blue-400 text-sm hover:text-blue-300">
            Documents
          </button>
        </div>

        <div className="space-y-4">
          <div className="text-sm text-gray-400 mb-4">Game Recycling</div>
          
          {users.map((user, index) => (
            <div key={index} className="flex items-center justify-between py-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-sm">
                  {user.avatar}
                </div>
                <span className="text-white">{user.name}</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-white font-medium">{user.value}</span>
                <div className={`w-6 h-3 rounded-full ${
                  user.status === 'active' ? 'bg-blue-500' : 'bg-gray-500'
                } relative`}>
                  <div className={`w-3 h-3 bg-white rounded-full absolute top-0 transition-all ${
                    user.status === 'active' ? 'right-0' : 'left-0'
                  }`}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
