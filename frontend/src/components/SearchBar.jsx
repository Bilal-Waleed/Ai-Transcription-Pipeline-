import { useState, useContext } from 'react';
import { ThemeContext } from '../ThemeContext';
import { FaSearch } from 'react-icons/fa';

const SearchBar = ({ setSearchResults }) => {
  const { theme } = useContext(ThemeContext);
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!query || isSearching) return;
    setIsSearching(true);
    try {
      const res = await fetch(`http://localhost:8000/api/search?query=${encodeURIComponent(query)}`);
      const data = await res.json();
      setSearchResults(data);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="mt-6 w-full max-w-md mx-auto flex relative">
  <input
    type="text"
    value={query}
    onChange={(e) => {
      setQuery(e.target.value);
      if (e.target.value === '') {
        setSearchResults([]);
      }
    }}
    placeholder="Search in transcript..."
    className={`flex-1 p-2 sm:p-3 pr-8 sm:pr-10 border rounded-lg text-sm sm:text-base ${
      theme === 'light' ? 'bg-gray-50 border-gray-300' : 'bg-gray-700 border-gray-600 text-white'
    } focus:outline-none focus:ring-2 focus:ring-blue-500`}
    disabled={isSearching}
  />
  <button
    onClick={handleSearch}
    disabled={isSearching || !query}
    className={`ml-2 px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm sm:text-base transition ${
      theme === 'light' ? 'bg-blue-500 hover:bg-blue-600' : 'bg-blue-600 hover:bg-blue-700'
    } text-white disabled:opacity-50 disabled:cursor-not-allowed`}
  >
    {isSearching ? (
      <svg
        className="animate-spin h-4 w-4 sm:h-5 sm:w-5 text-white"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    ) : (
      <FaSearch size={14} />
    )}
    Search
  </button>
</div>
  );
};

export default SearchBar;