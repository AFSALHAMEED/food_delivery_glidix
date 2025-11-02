import React from "react";
import { assets } from "@/assets/assets";

export const FoodItem = ({ name, price, description, image }) => {
  return (
    <div className="w-full m-auto rounded-2xl shadow-xl animate-wiggle">
      <div className="relative ">
        <img
          src={image}
          alt={name}
          className="w-full rounded-[15px_15px_0px_0px]"
        />
      </div>
      <div className="p-5">
        <div className="flex justify-between items-center mb-2.5">
          <p className="text-[20px] font-medium">{name}</p>
          <img
            src={assets.rating_starts}
            alt="rating stars"
            className="w-[70px]"
          />
        </div>
        <p className="text-[#676767] text-[12px]">{description}</p>
        <p className="text-[tomato] text-[22px] font-medium my-2.5">${price}</p>
      </div>
    </div>
  );
};
