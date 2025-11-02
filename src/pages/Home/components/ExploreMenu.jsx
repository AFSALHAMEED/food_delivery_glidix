import React from "react";
import { menu_list } from "@/assets/assets";
import { motion } from "motion/react";

export const ExploreMenu = ({ category, setCategory }) => {
  return (
    <motion.div className="flex flex-col gap-5 mt-2.5" id="explore-menu">
      <h1 className="font-medium text-[#262626] text-3xl">Explore our menu</h1>
      <p className="md:max-w-5xl lg:max-w-[60%] text-[#808080]">
        Choose from a diverse menu featuring a delectable array of dishes.Our
        mission is to satisfy your craving and elevate your dining experience,
        one delicious meal at a time
      </p>
      <motion.div className="flex justify-between items-center gap-8 text-center my-5 overflow-x-scroll [&::-webkit-scrollbar]:hidden">
        {menu_list.map((item, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            key={i}
            className="cursor-pointer"
            onClick={() =>
              setCategory((prev) =>
                prev === item.menu_name ? "All" : item.menu_name
              )
            }
          >
            <img
              src={item.menu_image}
              alt={item.menu_name}
              className={`w-[7.5vw] min-w-20  rounded-[50%] ease-[0.2s]  ${
                category === item.menu_name
                  ? "border-4 border-solid border-[tomato] p-0.5"
                  : ""
              }`}
            />
            <motion.p className="mt-2.5 text-[#747474] text-[max(1.4vw,16px)]">
              {item.menu_name}
            </motion.p>
          </motion.div>
        ))}
      </motion.div>
      <hr className="my-2.5 h-0.5 bg-[#e2e2e2] border-none" />
    </motion.div>
  );
};
