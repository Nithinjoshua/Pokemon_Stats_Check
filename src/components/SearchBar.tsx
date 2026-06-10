import React, { useState, type FormEvent } from 'react';
import { Search, Shuffle, Loader2 } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onRandom: () => void;
  isLoading: boolean;
  initialValue?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  onRandom,
  isLoading,
  initialValue = '',
}) => {
  const [query, setQuery] = useState(initialValue);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim().toLowerCase());
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl mx-auto px-4 mb-8 flex flex-col sm:flex-row gap-3 items-stretch animate-fade-in"
    >
      <div className="relative flex-1 group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-400 transition-colors duration-300">
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Search className="w-5 h-5" />
          )}
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by Pokémon name or ID..."
          disabled={isLoading}
          className="w-full pl-12 pr-4 py-3.5 bg-slate-900/60 backdrop-blur-xl border border-slate-700/60 hover:border-slate-600 focus:border-indigo-500 rounded-2xl text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-lg shadow-black/10 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-base font-medium"
        />
      </div>

      <div className="flex gap-3 justify-stretch">
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="flex-1 sm:flex-none px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:from-slate-800 disabled:to-slate-800 text-white font-semibold rounded-2xl shadow-lg shadow-indigo-600/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2"
        >
          <span>Search</span>
        </button>

        <button
          type="button"
          onClick={onRandom}
          disabled={isLoading}
          title="Randomize Pokemon"
          className="px-5 py-3.5 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/50 hover:border-slate-600 text-indigo-400 hover:text-indigo-300 rounded-2xl shadow-lg shadow-black/10 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group/btn"
        >
          <Shuffle className="w-5 h-5 group-hover/btn:rotate-180 transition-transform duration-500 ease-out" />
          <span className="sm:hidden font-semibold">Random</span>
        </button>
      </div>
    </form>
  );
};
