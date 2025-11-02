import React from "react";

export const Header = () => {
  return (
    <div className="">
      <div className="bg-[url('/header_img.png')] h-50 md:h-[50vh] lg:h-[70vh] bg-cover bg-center bg-no-repeat w-full rounded-lg text-black flex flex-col justify-center p-6 relative">
        <div className="absolute flex flex-col items-start gap-8 max-w-[85%] md:max-w-[70%] lg:max-w-[50%] bottom-[10%] left-[6vw] animate-wiggle">
          <h2 className="font-medium text-white  text-3xl md:text-[4.5vw]">
            Order your favorite food here
          </h2>
          <p className="hidden md:flex text-white text-2xl lg:text-[1vw]">
            Choose from a diverse menu featuring a delectable array of dishes
            crafted with the finest ingredients and elevate your dining
            experience, one delicious meal at a time
          </p>
          <button className="text-[#747474] font-medium bg-white px-[2.3vw] py-[1vw] text-[max(1vw,13px)] rounded-[50px]">
            View Menu
          </button>
        </div>
      </div>
    </div>
  );
};
