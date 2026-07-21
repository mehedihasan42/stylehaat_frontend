import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);

  const fetchCartCount = async () => {
    try {
      const res = await api.get("/cart/");

      // use total_items from your API
      setCartCount(res.data.total_items);
    } catch (err) {
      setCartCount(0);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("access");

  if (token) {
    fetchCartCount();
  }
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartCount,
        fetchCartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);