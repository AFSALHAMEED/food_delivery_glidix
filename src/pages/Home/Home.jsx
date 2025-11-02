import React, { useState } from "react";
import { ExploreMenu, FoodDisplay, Header } from "./components";

export const Home = () => {
  const [category, setCategory] = useState("All");

  return (
    <div className="px-4 md:px-16 lg:px-24 xl:px-32">
      <Header />
      <ExploreMenu category={category} setCategory={setCategory} />
      <FoodDisplay category={category} setCategory={setCategory} />
    </div>
  );
};
