import React from "react";
import { Link } from "react-router";

const SideNav = () => {
  return (
    <div className="w-[18%] h-screen bg-[#0F0F0F] border-r border-zinc-800 p-6 flex flex-col">
      {/* Logo */}
      <h1 className="text-2xl font-extrabold text-white flex items-center gap-2 mb-10">
        <i className="text-[#6556CD] ri-tv-fill"></i>
        <span>Movies<span className="text-[#6556CD]">App</span></span>
      </h1>

      {/* New Feed */}
      <nav className="flex flex-col gap-2 text-lg">
        <h2 className="text-zinc-400 uppercase tracking-wide text-sm mb-3">
          New Feed
        </h2>
        <Link className="flex items-center gap-3 px-4 py-2 rounded-lg text-zinc-300 hover:bg-[#6556CD] hover:text-white transition">
          <i className="ri-fire-fill"></i> Trending
        </Link>
        <Link className="flex items-center gap-3 px-4 py-2 rounded-lg text-zinc-300 hover:bg-[#6556CD] hover:text-white transition">
          <i className="ri-movie-2-ai-fill"></i> Movies
        </Link>
        <Link className="flex items-center gap-3 px-4 py-2 rounded-lg text-zinc-300 hover:bg-[#6556CD] hover:text-white transition">
          <i className="ri-bard-fill"></i> Popular
        </Link>
        <Link className="flex items-center gap-3 px-4 py-2 rounded-lg text-zinc-300 hover:bg-[#6556CD] hover:text-white transition">
          <i className="ri-tv-2-fill"></i> TV Shows
        </Link>
        <Link className="flex items-center gap-3 px-4 py-2 rounded-lg text-zinc-300 hover:bg-[#6556CD] hover:text-white transition">
          <i className="ri-team-fill"></i> Peoples
        </Link>
      </nav>

      {/* Divider */}
      <hr className="my-8 border-zinc-800" />

      {/* Website Info */}
      <nav className="flex flex-col gap-2 text-lg">
        <h2 className="text-zinc-400 uppercase tracking-wide text-sm mb-3">
          Website Info
        </h2>
        <Link className="flex items-center gap-3 px-4 py-2 rounded-lg text-zinc-300 hover:bg-[#6556CD] hover:text-white transition">
          <i className="ri-user-fill"></i> About
        </Link>
        <Link className="flex items-center gap-3 px-4 py-2 rounded-lg text-zinc-300 hover:bg-[#6556CD] hover:text-white transition">
          <i className="ri-customer-service-2-fill"></i> Contact
        </Link>
      </nav>
    </div>
  );
};

export default SideNav;
