// src/context/CartContext.tsx
import React, { createContext, useState, useEffect } from "react"; // 👈 Add React here
import type { ReactNode } from "react";
import type { Coffee } from "../types/coffeeTypes";
import type { CartItem, CartContextType } from "../types/cartTypes";

// Create context
// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext<CartContextType | undefined>(
  undefined,
);

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider = ({ children }: CartProviderProps) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add item
  const addToCart = (coffee: Coffee, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === coffee.id);

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === coffee.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [...prevCart, { ...coffee, quantity }];
    });
  };

  // Remove item
  const removeFromCart = (coffeeId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== coffeeId));
  };

  // Update quantity
  const updateQuantity = (coffeeId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(coffeeId);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === coffeeId ? { ...item, quantity } : item,
      ),
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Total price
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // Total items
  const getItemCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const value: CartContextType = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getItemCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;
