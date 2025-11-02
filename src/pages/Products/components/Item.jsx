import React from "react";
import { assets } from "@/assets/data";

export const Item = ({ product, addToCart = () => {} }) => {
  const size = product.sizes[0];
  const currency = "$";

  return (
    <div className="relative mt-24 group">
      <div className="mx-auto rounded-full absolute left-0 right-0 -top-21 h-[177px] w-[177px]">
        <img
          src={product.images[0]}
          alt=""
          height={177}
          width={177}
          className="absolute inset-0 h-full w-full object-cover opacity-100 group-hover:opacity-0 drop-shadow-md"
        />
        <img
          src={product.images[1] ? product.images[1] : product.images[0]}
          alt=""
          height={177}
          width={177}
          className="absolute inset-0 h-full w-full object-cover opacity-0 group-hover:opacity-100 drop-shadow-md"
        />
      </div>
      <div className="rounded-4xl bg-[#ecdad7] pt-20 overflow-hidden">
        <div className="p-3">
          <div className="flex justify-between items-center gap-1">
            <h4 className="text-lg line-clamp-1 mb-1 font-semibold">
              {product.title}
            </h4>
          </div>

          <div className="flex items-start justify-between pb-1">
            <h5 className="mb-1 font-medium">{product.category}</h5>
            <div className="flex items-center justify-start gap-x-1 ">
              <img src={assets.star} width={16} />
              <img src={assets.star} width={16} />
              <img src={assets.star} width={16} />
              <img src={assets.star} width={16} />
              <img src={assets.star} width={16} />
              <h5>5.0</h5>
            </div>
          </div>
          <p className="line-clamp-1 text-gray-500">{product.description}</p>
        </div>

        <div className="flex justify-between rounded-xl pl-5 text-[13px] font-semibold">
          <div className="flex justify-start gap-5">
            <div className="flex flex-col gap-1 relative bottom-1.5">
              <h5 className="font-semibold">Prep</h5>
              <p className="text-xs">5m</p>
            </div>
            <hr className="h-8 w-[1px ] bg-teal-700 border-none" />
            <div className="flex flex-col gap-1 relative bottom-1.5">
              <h5 className="font-semibold">Cook</h5>
              <p className="text-xs">20m</p>
            </div>
            <div className="flex flex-col gap-1 relative bottom-1.5">
              <h5 className="font-semibold">Price</h5>
              <p className="text-red-400 font-semibold flex justify-center items-center">
                {" "}
                {currency} {product.price[size]}
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <button
              className="bg-red-400 rounded p-3"
              onClick={() => addToCart(product)}
            >
              <img src={assets.cartAdd} alt="" width={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
