import React from "react";
import { useStoreContext } from "@/context/useStoreContext";
import { useNavigate } from "react-router-dom";

export const Cart = () => {
  const { cartItems } = useStoreContext();
  const navigate = useNavigate();
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold mb-4">Cart Items</h1>
        {cartItems.length > 0 && (
          <button
            onClick={() => navigate("/checkout")}
            className="bg-[tomato] rounded-2xl p-2 text-white font-semibold"
          >
            Place Order
          </button>
        )}
      </div>

      <div className="overflow-x-auto shadow-md rounded-2xl border border-gray-200">
        {cartItems.length > 0 ? (
          <table className="min-w-full text-sm text-left border-collapse">
            <thead className="bg-gray-100 text-gray-700 uppercase text-sm font-semibold">
              <tr>
                <th className="px-4 py-3 border-b">Sl:No</th>
                <th className="px-4 py-3 border-b">Title</th>
                <th className="px-4 py-3 border-b">Type</th>
                <th className="px-4 py-3 border-b">Price</th>
                <th className="px-4 py-3 border-b">Total</th>
                <th className="px-4 py-3 border-b text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {cartItems.map((item, i) => (
                <tr
                  key={item._id}
                  className="hover:bg-gray-50 even:bg-gray-50/50 transition-colors"
                >
                  <td className="px-4 py-3 border-b">{i + 1}</td>
                  <td className="px-4 py-3 border-b font-medium text-gray-800">
                    <div className="cursor-pointer h-24 w-54 flex items-center justify-center border border-gray-300 rounded">
                      <img
                        className="max-w-full h-full object-cover"
                        src={item.images[0]}
                        alt={item.title}
                      />
                      <p>{item.title}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 border-b">{item.type}</td>
                  <td className="px-4 py-3 border-b">₹{item.price.H}</td>
                  <td className="px-4 py-3 border-b">
                    ₹{item.price.H * item.count}
                  </td>
                  <td className="px-4 py-3 border-b text-center">
                    <div className="inline-flex items-center gap-2">
                      <button className="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded-md text-sm">
                        −
                      </button>
                      <span className="font-semibold">{item.count}</span>
                      <button className="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded-md text-sm">
                        +
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="h-24  border-2 flex justify-center items-center">
            <p>No Data Available</p>
          </div>
        )}
      </div>
    </div>
  );
};
