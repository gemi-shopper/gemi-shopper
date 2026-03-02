"use client";

import { useShopStore } from "../store/useShopStore";
import { motion, AnimatePresence } from "framer-motion";

export default function CartSidebar() {
  const { cart, removeFromCart, isCartOpen, setIsCartOpen } = useShopStore();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-35"
          />

          {/* Cart Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            className="fixed right-0 top-0 h-full w-full sm:w-96 md:w-[380px] bg-white shadow-2xl flex flex-col z-40 pointer-events-auto shrink-0"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-neutral-200/60 flex items-center justify-between bg-white sticky top-0 z-10">
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg font-bold text-neutral-900">장바구니</h2>
                <span className="bg-neutral-900 text-white text-xs font-bold px-2 py-0.5 rounded-md">
                  {totalItems}
                </span>
              </div>

              {/* Close Button */}
              <motion.button
                onClick={() => setIsCartOpen(false)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="p-1.5 rounded-lg hover:bg-neutral-100 transition-colors"
                aria-label="장바구니 닫기"
              >
                <svg
                  className="w-5 h-5 text-neutral-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </motion.button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3 custom-scrollbar">
              <AnimatePresence>
                {cart.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-neutral-500"
                  >
                    <div className="w-16 h-16 mb-3 bg-neutral-100 rounded-2xl flex items-center justify-center">
                      <svg
                        className="w-8 h-8 text-neutral-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                        />
                      </svg>
                    </div>
                    <p className="text-sm font-medium">장바구니가 비어 있습니다</p>
                  </motion.div>
                ) : (
                  cart.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                      className="flex gap-3 items-center bg-neutral-50 p-3 rounded-xl border border-neutral-200/60 relative group hover:border-neutral-300 transition-colors"
                    >
                      {/* Item Image */}
                      <div className="w-14 h-14 bg-white rounded-lg overflow-hidden shrink-0 border border-neutral-200/60">
                        {item.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-neutral-100" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0 pr-6">
                        <h4 className="font-medium text-neutral-900 truncate text-sm">
                          {item.name}
                        </h4>
                        <p className="text-xs text-neutral-500 mt-0.5">
                          {item.color}
                        </p>

                        <div className="flex justify-between items-center mt-1.5">
                          <p className="font-semibold text-neutral-900 text-sm">
                            ₩{item.price.toLocaleString()}
                          </p>
                          <span className="text-xs font-medium text-neutral-600 bg-neutral-200/50 px-1.5 py-0.5 rounded">
                            × {item.quantity}
                          </span>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="absolute top-2 right-2 p-1 text-neutral-400 hover:text-red-500 hover:bg-white rounded-md transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                        aria-label="Remove item"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer / Total */}
            <div className="border-t border-neutral-200/60 bg-white p-6 sticky bottom-0">
              <div className="flex justify-between items-center mb-4">
                <span className="text-neutral-600 font-medium text-sm">총 결제 금액</span>
                <span className="text-2xl font-bold text-neutral-900">
                  ₩{totalPrice.toLocaleString()}
                </span>
              </div>
              <motion.button
                disabled={cart.length === 0}
                whileHover={cart.length > 0 ? { scale: 1.01 } : {}}
                whileTap={cart.length > 0 ? { scale: 0.99 } : {}}
                className="w-full bg-neutral-900 text-white font-semibold py-3.5 rounded-xl hover:bg-neutral-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-neutral-900 shadow-sm"
              >
                {cart.length > 0 ? "결제하기" : "장바구니가 비어있습니다"}
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
