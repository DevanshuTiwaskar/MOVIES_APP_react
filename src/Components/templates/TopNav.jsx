import React, { useState } from "react";

const TopNav = () => {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Dummy suggestions (later you can fetch from API)
  const suggestions = [
    "Inception",
    "Interstellar",
    "The Dark Knight",
    "Avengers: Endgame",
    "Stranger Things",
    "Breaking Bad",
    "Peaky Blinders",
  ];

  // Filtered suggestions
  const filtered = suggestions.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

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
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)} // hide with delay so click works
            placeholder="Search movies, shows, people..."
            className="bg-transparent outline-none w-full text-white placeholder-zinc-500"
          />
          {query && (
            <i
              className="ri-close-line ml-2 cursor-pointer text-zinc-400 hover:text-white"
              onClick={() => setQuery("")}
            ></i>
          )}
        </div>

        {/* Suggestion Dropdown */}
        {showSuggestions && query && (
          <div className="absolute top-[110%] left-0 w-full bg-zinc-900 border border-zinc-700 rounded-lg shadow-lg z-50">
            {filtered.length > 0 ? (
              filtered.map((item, index) => (
                <div
                  key={index}
                  className="px-4 py-2 text-zinc-300 hover:bg-[#6556CD] hover:text-white cursor-pointer"
                  onClick={() => {
                    setQuery(item);
                    setShowSuggestions(false);
                  }}
                >
                  {item}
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
