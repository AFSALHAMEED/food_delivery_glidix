import React from "react";
import { assets } from "@/assets/data";

export const SearchInput = ({ query, setSearchQuery }) => {
  return (
    <div className="py-4">
      <div className="text-center">
        <div className="inline-flex items-center justify-between px-3 py-1.5 rounded-full bg-white ring-1 focus:outline-none w-full">
          <input
            type="text"
            placeholder="Search here..."
            value={query}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="focus:outline-none"
          />
          <img src={assets.search} alt="serach" />
        </div>
      </div>
    </div>
  );
};
