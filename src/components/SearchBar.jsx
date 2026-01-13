import React, { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';

const DEFAULT_PLACEHOLDER =
  'Cari wisata... (contoh: taman, curug, museum, kuliner)';

const SearchBar = ({ searchQuery, setSearchQuery, placeholder }) => {
  // Local state untuk input agar bisa debounce update ke parent
  const [localValue, setLocalValue] = useState(searchQuery || '');

  // Sync kalau parent berubah (misal klik reset)
  useEffect(() => {
    setLocalValue(searchQuery || '');
  }, [searchQuery]);

  // Debounce: update parent sedikit ditunda biar filtering/search tidak terlalu sering
  useEffect(() => {
    const t = setTimeout(() => {
      if (localValue !== searchQuery) setSearchQuery(localValue);
    }, 180);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localValue]);

  const effectivePlaceholder = useMemo(
    () => placeholder || DEFAULT_PLACEHOLDER,
    [placeholder]
  );

  const handleClear = () => {
    setLocalValue('');
    setSearchQuery('');
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          placeholder={effectivePlaceholder}
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          className="w-full pl-12 pr-12 py-4 rounded-xl border-2 border-gray-300 dark:border-gray-600 focus:border-custom-primary dark:focus:border-custom-accent focus:outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-300 shadow-md focus:shadow-lg"
        />

        {localValue && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
            aria-label="Clear search"
            title="Hapus pencarian"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {localValue && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 text-center">
          Mencari: "<span className="font-semibold">{localValue}</span>"
        </p>
      )}
    </div>
  );
};

export default SearchBar;
