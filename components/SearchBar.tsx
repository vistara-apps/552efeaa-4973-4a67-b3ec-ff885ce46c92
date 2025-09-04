'use client';

import { useState } from 'react';
import { Search, Mic, Plus } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

export function SearchBar({ onSearch, placeholder = "Search assets, platforms, or strategies..." }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <div className="relative w-full max-w-2xl">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center">
          <Search className="absolute left-4 text-gray-400" size={20} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full pl-12 pr-20 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <div className="absolute right-2 flex items-center space-x-2">
            <button
              type="button"
              className="p-2 text-gray-400 hover:text-white transition-colors"
            >
              <Mic size={18} />
            </button>
            <button
              type="button"
              className="p-2 text-gray-400 hover:text-white transition-colors"
            >
              <Plus size={18} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
