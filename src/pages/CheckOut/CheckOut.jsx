import React from "react";
import { useStoreContext } from "@/context/useStoreContext";
import { assets } from "@/assets/assets";

export const CheckOut = () => {
  const { cartItems, addToCart, removeFromCart, getCartAmount, getCartCount } =
    useStoreContext();
  const currency = "$";

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row mt-16">
        <div className="flex-1 max-w-4xl">
          <h1 className="text-3xl font-medium mb-6">
            Place Order{" "}
            <span className="text-sm text-primary">{getCartCount()} Items</span>
          </h1>

          <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
            <p className="text-left">Product Details</p>
            <p className="text-center">Subtotal</p>
            <p className="text-center">Action</p>
          </div>

          {cartItems.map((product) => (
            <div
              key={product._id}
              className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3"
            >
              <div className="flex items-center md:gap-6 gap-3">
                <div className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded">
                  <img
                    className="max-w-full h-full object-cover"
                    src={product.images[0]}
                    alt={product.title}
                  />
                </div>
                <div>
                  <p className="hidden md:block font-semibold">
                    {product.name}
                  </p>
                  <div className="font-normal text-gray-500/70">
                    <div className="flex items-center">
                      <p>{product.title}</p>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-center">
                {currency}
                {product.count * product.price.H}
              </p>

              <div className=" flex items-center justify-center gap-2.5 p-1.5 rounded-[50px] bg-white">
                <img
                  src={assets.remove_icon_red}
                  alt="removed"
                  onClick={() => removeFromCart(product)}
                  className="cursor-pointer w-8"
                />
                {product.count}
                <img
                  src={assets.add_icon_green}
                  alt="add-icon"
                  onClick={() => addToCart(product)}
                  className="cursor-pointer w-8"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70">
          <h2 className="text-xl md:text-xl font-medium">Order Summary</h2>
          <hr className="border-gray-300 my-5" />

          <div className="mb-6">
            <p className="text-sm font-medium uppercase">Delivery Address</p>
            <div className="relative flex justify-between items-start mt-2">
              <p className="text-gray-500">"No address found"</p>
              <button className="text-primary hover:underline cursor-pointer">
                Change
              </button>
            </div>

            <p className="text-sm font-medium uppercase mt-6">Payment Method</p>

            <select className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none">
              <option value="COD">Cash On Delivery</option>
              <option value="Online">Online Payment</option>
            </select>
          </div>

          <hr className="border-gray-300" />

          <div className="text-gray-500 mt-4 space-y-2">
            <p className="flex justify-between">
              <span>Price</span>
              <span>{getCartAmount()}</span>
            </p>
            <p className="flex justify-between">
              <span>Shipping Fee</span>
              <span className="text-green-600">Free</span>
            </p>
            <p className="flex justify-between">
              <span>Tax (2%)</span>
              <span>
                {currency} {(getCartAmount() * 2) / 100}{" "}
              </span>
            </p>
            <p className="flex justify-between text-lg font-medium mt-3">
              <span>Total Amount:</span>
              <span>
                {currency} {getCartAmount() + (getCartAmount() * 2) / 100}{" "}
              </span>
            </p>
          </div>

          <button className="w-full py-3 mt-6 cursor-pointer bg-[tomato] text-white font-medium hover:bg-primary-dull transition">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};
