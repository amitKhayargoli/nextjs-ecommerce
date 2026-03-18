"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/store";

export default function CartDrawer() {
  const { items, open, setOpen, removeItem, updateQty, total, count } =
    useCart();
  const shipping = total > 250 ? 0 : 18;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            className="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.div
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 35 }}
            className="fixed top-0 right-0 h-full w-[420px] bg-chalk z-[500] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-ink/10">
              <div>
                <h2 className="text-[18px] font-bold uppercase tracking-tight">
                  Your Bag
                </h2>
                <p className="text-[12px] tracking-[0.2em] uppercase text-stone font-semibold mt-0.5">
                  {count} {count === 1 ? "item" : "items"}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="cursor-none p-2 hover:opacity-50 transition-opacity"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-8 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="text-sand"
                  >
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                  <p className="text-stone font-semibold text-sm">
                    Your bag is empty
                  </p>
                  <button
                    onClick={() => setOpen(false)}
                    className="text-[12px] tracking-[0.22em] uppercase font-bold border-b border-ink pb-0.5 cursor-none"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <AnimatePresence>
                  {items.map((item, i) => (
                    <motion.div
                      key={`${item.product.id}-${item.size}-${item.color}`}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 24, height: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                        delay: i * 0.05,
                      }}
                      className="flex gap-4 py-5 border-b border-ink/8"
                    >
                      {/* Image */}
                      <div className="relative w-20 h-24 flex-none bg-mist overflow-hidden">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[13px] font-bold leading-tight">
                            {item.product.name}
                          </p>
                          <button
                            onClick={() =>
                              removeItem(item.product.id, item.size, item.color)
                            }
                            className="cursor-none text-stone hover:text-ink transition-colors flex-none mt-0.5"
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path d="M18 6 6 18M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                        <p className="text-[12px] tracking-[0.15em] uppercase text-stone font-semibold mt-1">
                          {item.colorName} · Size {item.size}
                        </p>
                        <div className="flex items-center justify-between mt-3">
                          {/* Qty */}
                          <div className="flex items-center border border-ink/15">
                            <button
                              onClick={() =>
                                updateQty(
                                  item.product.id,
                                  item.size,
                                  item.color,
                                  item.qty - 1,
                                )
                              }
                              className="w-7 h-7 flex items-center justify-center text-ink hover:bg-bone transition-colors cursor-none text-sm font-bold"
                            >
                              −
                            </button>
                            <span className="w-7 h-7 flex items-center justify-center text-[16px] font-bold">
                              {item.qty}
                            </span>
                            <button
                              onClick={() =>
                                updateQty(
                                  item.product.id,
                                  item.size,
                                  item.color,
                                  item.qty + 1,
                                )
                              }
                              className="w-7 h-7 flex items-center justify-center text-ink hover:bg-bone transition-colors cursor-none text-sm font-bold"
                            >
                              +
                            </button>
                          </div>
                          <p className="text-[13px] font-bold">
                            ${(item.product.price * item.qty).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Summary */}
            {items.length > 0 && (
              <div className="px-8 py-6 border-t border-ink/10 bg-mist">
                <div className="space-y-2.5 mb-5">
                  <div className="flex justify-between text-[16px] font-semibold">
                    <span className="text-stone">Subtotal</span>
                    <span>${total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[16px] font-semibold">
                    <span className="text-stone">Shipping</span>
                    <span>
                      {shipping === 0 ? (
                        <span className="text-green-700">Free</span>
                      ) : (
                        `$${shipping}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-[15px] font-bold pt-2.5 border-t border-ink/10">
                    <span>Total</span>
                    <span>${(total + shipping).toLocaleString()}</span>
                  </div>
                </div>
                {shipping > 0 && (
                  <p className="text-[12px] text-stone font-semibold mb-4 text-center">
                    Add ${(250 - total).toLocaleString()} more for free shipping
                  </p>
                )}
                <button className="w-full bg-ink text-chalk py-4 text-[11px] tracking-[0.25em] uppercase font-bold hover:bg-stone transition-colors cursor-none mb-2.5">
                  Checkout
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="w-full border border-ink/20 text-ink py-4 text-[11px] tracking-[0.25em] uppercase font-bold hover:border-ink transition-colors cursor-none"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
