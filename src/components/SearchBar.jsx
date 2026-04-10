import { useState, useEffect } from 'react';
import { FiSearch } from 'react-icons/fi';
import { useDebounce } from '../hooks/useDebounce';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    onSearch(debouncedQuery);
  }, [debouncedQuery, onSearch]);

  return (
    <div className="relative mb-6">
      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
        <FiSearch className="text-slate-400 text-xl" />
      </div>
      <input
        type="text"
        className="block w-full pl-14 pr-4 py-4 border border-white/10 rounded-2xl leading-5 bg-white/5 backdrop-blur-md text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] transition-all hover:bg-white/10 font-medium"
        placeholder="Search transactions by title or notes..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
