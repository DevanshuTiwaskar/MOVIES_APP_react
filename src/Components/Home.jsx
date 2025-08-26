import React, { useEffect, useState } from "react";
import SideNav from "./templates/SideNav";
import TopNav from "./templates/TopNav";
import instance from "../utils/Axios";
import Header from "./templates/Header";
import HorizontalCard from "./templates/HorizontalCard";

const Home = () => {
  document.title = "Movies APP | Home Page";
  const [wallpaper, setWallpaper] = useState(null);

  const getAllHeaderWallpaper = async () => {
    try {
      const { data } = await instance.get(`/trending/all/day`);
      let randomdata =
        data.results[Math.floor(Math.random() * data.results.length)];
      setWallpaper(randomdata);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    !wallpaper && getAllHeaderWallpaper();
  }, []);

  return wallpaper ? (
    <div className=" flex h-screen  w-screen overflow-hidden">
      <SideNav />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav />

        <main  className="no-scrollbar flex-1 overflow-y-auto overflow-x-hidden">
          <Header data={wallpaper} />

          <HorizontalCard  />
          
        </main>
       </div> {/*----for topNav */}
    </div>// --for sidenav
  ) : (
    <h1>Loading...</h1>
  );
};

export default Home;
