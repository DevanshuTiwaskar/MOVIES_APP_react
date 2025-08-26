import React, { useEffect, useState } from "react";
import instance from "../../utils/Axios";

const TopNav = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]); // store API results
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Fetch search results from TMDB
  const getSearch = async () => {
    if (!query) {
      setResults([]);
      return;
    }

    try {
      const { data } = await instance.get(`/search/multi?query=${query}`);
      setResults(data.results || []); // store API results
    } catch (error) {
      console.log("Error in getSearch function", error);
    }
  };

  // Trigger search on query change
  useEffect(() => {
    const delay = setTimeout(() => {
      getSearch();
    }, 400); // debounce: wait 400ms before calling API
    return () => clearTimeout(delay);
  }, [query]);

  return (
    <div className="w-full h-[70px] bg-[#0F0F0F] border-b border-zinc-800 px-6 flex items-center justify-between relative">
      {/* Search Bar */}
      <div className="relative w-[40%]">
        <div className="flex items-center bg-zinc-900 text-zinc-400 px-4 py-2 rounded-lg">
          <i className="ri-search-line mr-2"></i>
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            placeholder="Search movies, shows, people..."
            className="bg-transparent outline-none w-full text-white placeholder-zinc-500"
          />
          {query && (
            <i
              className="ri-close-line ml-2 cursor-pointer text-zinc-400 hover:text-white"
              onClick={() => {
                setQuery("");
                setResults([]);
              }}
            ></i>
          )}
        </div>

        {/* Suggestion Dropdown */}
        {showSuggestions && query && (
          <div className="absolute top-[110%] left-0 w-full bg-zinc-900 border border-zinc-700 rounded-lg shadow-lg z-50 max-h-[300px] overflow-y-auto">
            {results.length > 0 ? (
              results.map((item) => (
                <div
                  key={item.id}
                  className="px-4 py-2 flex items-center gap-3 text-zinc-300 hover:bg-[#6556CD] hover:text-white cursor-pointer"
                  onClick={() => {
                    setQuery(item.title || item.name);
                    setShowSuggestions(false);
                  }}
                >
                  {/* Poster/Profile */}
                  {item.poster_path || item.profile_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w45${
                        item.poster_path || item.profile_path
                      }`}
                      alt={item.title || item.name}
                      className="w-8 h-10 object-cover rounded"
                    />
                  ) : (
                    <div className="w-8 h-10 bg-zinc-700 rounded"></div>
                  )}

                  {/* Title / Name */}
                  <span>{item.title || item.name}</span>
                </div>
              ))
            ) : (
              <div className="px-4 py-2 text-zinc-500">No results found</div>
            )}
          </div>
        )}
      </div>

      {/* Right - Icons */}
      <div className="flex items-center gap-6 text-xl text-zinc-400">
        <i className="ri-notification-3-line hover:text-white cursor-pointer transition"></i>
        <img
          src="https://i.pravatar.cc/40"
          alt="user"
          className="w-10 h-10 rounded-full cursor-pointer border-2 border-[#6556CD]"
        />
      </div>
    </div>
  );
};

export default TopNav;
