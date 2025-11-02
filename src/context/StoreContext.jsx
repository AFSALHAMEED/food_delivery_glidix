import { createContext, useState } from "react";
import { food_list } from "@/assets/assets";
import { dummyProducts } from "@/assets/data";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const isLoggedIn = localStorage.getItem("userName");
  const getData = localStorage.getItem("data");
  const [cartItems, setCartItems] = useState(
    getData ? JSON.parse(getData) : []
  );

  const addToCart = (data) => {
    setCartItems((prev) => {
      const index = prev.findIndex((item) => item._id === data._id);
      let updatedCart = prev;
      if (index !== -1) {
        updatedCart = prev.map((item, i) =>
          i === index ? { ...item, count: item.count + 1 } : item
        );
      } else {
        updatedCart = [...prev, { ...data, count: 1 }];
      }
      localStorage.setItem("data", JSON.stringify(updatedCart));
      return updatedCart;
    });
  };
  console.log({ cartItems });

  const removeFromCart = (data) => {
    setCartItems((prev) => {
      const index = prev.findIndex((item) => item._id === data._id);
      if (index !== -1) {
        const item = prev[index];
        if (item.count === 1) {
          return prev.filter((_, i) => i !== index);
        }
        return prev.map((item, i) =>
          i === index ? { ...item, count: item.count - 1 } : item
        );
      }
      return prev;
    });
  };

  const getCartCount = () => {
    const total = cartItems.reduce((acc, curr) => acc + curr.count, 0);
    return total;
  };

  const getCartAmount = () => {
    let totalAmount = 0;
    totalAmount = cartItems.reduce(
      (acc, curr) => acc + curr.count * curr.price.H,
      0
    );
    return Math.floor(totalAmount * 100) / 100;
  };

  return (
    <StoreContext.Provider
      value={{
        food_list,
        addToCart,
        cartItems,
        isLoggedIn,
        dummyProducts,
        removeFromCart,
        getCartCount,
        getCartAmount,
      }}
    >
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
