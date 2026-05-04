import React, { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + product.quantity }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: product.quantity }]);
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const removeFromCart = (id) => {
    const exist = cart.find((item) => item.id === id);

    if (!exist) return;

    if (exist.qty > 1) {
      setCart(
        cart.map((item) =>
          item.id === id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
      );
    } else {
      setCart(cart.filter((item) => item.id !== id));
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};