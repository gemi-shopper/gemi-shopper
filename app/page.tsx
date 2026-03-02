"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProductGrid from "@/components/ProductGrid";
import CartSidebar from "@/components/CartSidebar";
import VoiceInterface from "@/components/VoiceInterface";
import { useShopStore } from "@/store/useShopStore";
import { mockProducts } from "@/lib/mockData";

export default function Home() {
  const { setProducts, toggleCart, isCartOpen } = useShopStore();
  const cart = useShopStore((state) => state.cart);
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  // Load initial products when the app starts
  useEffect(() => {
    setProducts(mockProducts);
  }, [setProducts]);

  return (
    <main className="min-h-screen bg-neutral-50 flex overflow-hidden">
      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto h-screen pb-32 custom-scrollbar relative">
        <header className="bg-white/80 backdrop-blur-xl sticky top-0 z-30 border-b border-neutral-200/60 px-6 sm:px-8 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Left: Logo */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-neutral-900 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm font-bold">G</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                  GemiShopper
                </h1>
              </div>
            </div>

            {/* Right: Cart Toggle Button */}
            <motion.button
              onClick={toggleCart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 transition-all duration-200 shadow-sm"
              aria-label={isCartOpen ? "장바구니 닫기" : "장바구니 열기"}
              aria-expanded={isCartOpen}
            >
              {/* Cart Icon */}
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>

              {/* Badge */}
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                    className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </header>

        <ProductGrid />
      </div>

      <CartSidebar />
      <VoiceInterface />
    </main>
  );
}
