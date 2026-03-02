"use client";

import { useShopStore } from "../store/useShopStore";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "../lib/mockData";

export default function ProductGrid() {
  const { products, addToCart } = useShopStore();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6 sm:p-8 w-full max-w-7xl mx-auto">
      <AnimatePresence>
        {products.map((product: Product) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex flex-col bg-white rounded-xl overflow-hidden border border-neutral-200/60 hover:border-neutral-300 hover:shadow-lg transition-all duration-200 group"
          >
            {/* Image Placeholder */}
            <div className="aspect-square bg-neutral-100 flex items-center justify-center relative overflow-hidden">
              {product.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
                />
              ) : (
                <span className="text-neutral-400 text-sm">
                  {product.name}
                </span>
              )}

              <div className="absolute top-3 right-3 bg-neutral-900/80 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[11px] font-medium text-white">
                {product.category}
              </div>
            </div>

            {/* Product Details */}
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="font-semibold text-neutral-900 text-base leading-tight line-clamp-2 mb-1">
                {product.name}
              </h3>

              <p className="text-xs text-neutral-500 mb-3">{product.color}</p>

              <div className="mt-auto flex items-center justify-between gap-3">
                <span className="text-lg font-bold text-neutral-900">
                  ₩{product.price.toLocaleString()}
                </span>
                <motion.button
                  onClick={() => addToCart(product)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-neutral-900 text-white hover:bg-neutral-800 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
                >
                  담기
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {products.length === 0 && (
        <div className="col-span-full py-20 flex flex-col items-center justify-center text-neutral-500">
          <div className="w-16 h-16 mb-4 bg-neutral-100 rounded-2xl flex items-center justify-center">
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
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
              />
            </svg>
          </div>
          <p className="text-base font-medium">조회된 상품이 없습니다.</p>
        </div>
      )}
    </div>
  );
}
