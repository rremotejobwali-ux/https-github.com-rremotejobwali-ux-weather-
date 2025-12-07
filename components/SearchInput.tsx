import React, { useState } from 'react';
import { Icons } from './Icons';

interface SearchInputProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
}

const SearchInput: React.FC<SearchInputProps> = ({ onSearch, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSearch(input.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto relative z-10">
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur opacity-50 group-hover:opacity-75 transition duration-200"></div>
        <div className="relative flex items-center bg-white rounded-full shadow-xl">
          <input
            type="text"
            className="flex-grow p-4 pl-6 rounded-l-full outline-none text-slate-700 placeholder-slate-400"
            placeholder="Enter a city name (e.g., Paris, Tokyo)..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="p-4 pr-6 rounded-r-full text-blue-500 hover:text-blue-600 transition-colors disabled:opacity-50"
          >
            {isLoading ? (
              <Icons.Loader className="w-6 h-6 animate-spin" />
            ) : (
              <Icons.Search className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>
    </form>
  );
};

export default SearchInput;