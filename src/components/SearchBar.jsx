import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  return (
    <div className="w-full max-w-2xl mx-auto mb-12 relative group animate-pop">
      <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative glass-pop p-1 bg-white/40 flex items-center pr-4">
        <input 
          type="text" 
          placeholder="Filter notes by topic or content..."
          className="bg-transparent border-none outline-none flex-grow p-4 text-lg font-medium placeholder:text-text-muted/50"
          onChange={(e) => onSearch(e.target.value)}
        />
        <Search className="text-text-muted" size={20} />
      </div>
    </div>
  );
};

export default SearchBar;
