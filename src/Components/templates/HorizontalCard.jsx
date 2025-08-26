import React, { useEffect, useState } from "react";
import instance from "../../utils/Axios";

const HorizontalCard = () => {
  const [movies, setMovies] = useState([]);
  const [filter, setFilter] = useState("trending_now"); // UI only

  // Mapping filters to TMDB endpoints
  const filterUrls = {
    top_rated: "/movie/top_rated?language=en-US&page=1",
    upcoming: "/movie/upcoming?language=en-US&page=1",
    popular_tv: "/tv/popular?language=en-US&page=1",
    trending_now: "/trending/all/day?language=en-US&page=1", // ✅ correct key
  };
    const filterTitles = {
    top_rated: "⭐ Top Rated",
    upcoming: "🎬 Upcoming Movies",
    popular_tv: "📺 Popular TV Shows",
    trending_now: "📈 Trending Now",
  };


  const getMovies = async () => {
    try {
      if (!filter) return; // don't call API if no filter selected
      const url = filterUrls[filter];
      const { data } = await instance.get(url);
      setMovies(data.results);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getMovies();
  }, [filter]);

  return (
    <div className="px-5 py-3 mb-4">
      {/* Title + Dropdown */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xl font-semibold text-white">{filterTitles[filter]}</h2>

        {/* Modern Dropdown */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg border border-gray-700 
                     hover:border-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 
                     cursor-pointer transition duration-200 ease-in-out"
        >
          <option value="">Filter</option>
          <option value="trending_now">📈 Trending Now</option> 
          <option value="top_rated">⭐ Top Rated</option>
          <option value="upcoming">🎬 Upcoming Movies</option>
          <option value="popular_tv">📺 Popular TV Shows</option>
        </select>
      </div>

      {/* Movies List */}
      <div className="no-scrollbar flex overflow-x-scroll overflow-y-hidden scroll-smooth md:scroll-auto gap-3">
        {movies?.map((movie) => (
          <div
            key={movie.id}
            className="min-w-[150px] bg-gray-800 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition"
          >
            <img
              src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
              alt={movie.title || movie.name}
              className="w-full h-[225px] object-cover"
            />
            <p className="p-2 text-sm text-center text-white">
              {movie.title || movie.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HorizontalCard;
