import { create } from "zustand";
import { Product } from "../lib/mockData";

export interface CartItem extends Product {
  quantity: number;
}

interface ShopState {
  products: Product[];
  cart: CartItem[];
  isListening: boolean;
  aiMessage: string;
  isLoading: boolean;
  isCartOpen: boolean;

  setProducts: (products: Product[]) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  setIsListening: (isListening: boolean) => void;
  setAiMessage: (message: string) => void;
  setIsLoading: (isLoading: boolean) => void;
  clearCart: () => void;
  toggleCart: () => void;
  setIsCartOpen: (isOpen: boolean) => void;
}

export const useShopStore = create<ShopState>((set) => ({
  products: [],
  cart: [],
  isListening: false,
  aiMessage: "",
  isLoading: false,
  isCartOpen: false,

  setProducts: (products) => set({ products }),
  addToCart: (product) =>
    set((state) => {
      const existingItem = state.cart.find((item) => item.id === product.id);
      if (existingItem) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
          isCartOpen: true,
        };
      }
      return {
        cart: [...state.cart, { ...product, quantity: 1 }],
        isCartOpen: true,
      };
    }),
  removeFromCart: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== productId),
    })),
  setIsListening: (isListening) => set({ isListening }),
  setAiMessage: (aiMessage) => set({ aiMessage }),
  setIsLoading: (isLoading) => set({ isLoading }),
  clearCart: () => set({ cart: [] }),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  setIsCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
}));
