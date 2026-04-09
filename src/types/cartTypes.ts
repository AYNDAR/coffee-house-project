// src/types/cartTypes.ts
import type { Coffee } from "./coffeeTypes";

export interface CartItem extends Coffee {
  quantity: number;
}

export interface CartContextType {
  cart: CartItem[];
  addToCart: (coffee: Coffee, quantity?: number) => void;
  removeFromCart: (coffeeId: string) => void;
  updateQuantity: (coffeeId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getItemCount: () => number;
}
