import React from "react";
import { useStoreContext } from "@/context/useStoreContext";
import { FoodItem } from ".";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";

export const FoodDisplay = ({ category }) => {
  const { dummyProducts } = useStoreContext();
  const navigate = useNavigate();

  return (
    <div className="mt-7" id="food-display">
      <h2 className="text-[max(2vw,24px)] font-semibold">
        Top dishes near you
      </h2>
      <motion.div
        initial={{ opacity: 0, y: 0 }}
        whileInView={{ opacity: 1, y: 20 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] mt-7 gap-7 gap-y-7"
      >
        {dummyProducts.slice(0, 6).map((item) => {
          if (category === "All" || category === item.category) {
            return (
              <FoodItem
                key={item._id}
                id={item._id}
                name={item.title}
                description={item.description}
                image={item.images[0]}
                price={item.price.H}
              />
            );
          }
        })}
      </motion.div>
      <div className="flex items-center justify-center">
        <button
          className="bg-[tomato] p-2 px-3 rounded-lg my-5 text-white"
          onClick={() => navigate("/products")}
        >
          More Items
        </button>
      </div>
    </div>
  );
};
