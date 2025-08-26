import React from "react";
import { Link } from "react-router";

const Header = ({ data }) => {
  if (!data) return null;

  return (
    <>
    <div
      style={{
        background: `linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.3)), 
        url(https://image.tmdb.org/t/p/original${data.backdrop_path || data.poster_path})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
      className="w-full h-[70vh]  relative flex items-end p-10 text-white"
    >
      <div className="max-w-2xl">
        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          {data.title || data.name}
        </h1>

        {/* Release date */}
        <p className="text-gray-300 mb-3">
          {data.release_date || data.first_air_date}
        </p>

        {/* Overview */}
        <p className="text-sm md:text-base text-gray-200 line-clamp-3">
          {data.overview}
        </p>

        {/* Buttons */}
        <div className="flex gap-4 mt-6">
          <Link className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white font-semibold">
            ▶ Play
          </Link>
          <Link className="px-6 py-2 bg-gray-700 hover:bg-gray-800 rounded-lg text-white font-semibold">
            + My List
          </Link>

        </div>
      </div>
    </div>
    
    
    </>
  );
};

export default Header;
