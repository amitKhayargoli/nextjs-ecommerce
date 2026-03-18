"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/store";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { count, setOpen } = useCart();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <div className="bg-ink text-chalk text-center py-2.5 text-[12px] tracking-[0.28em] uppercase font-semibold">
        New Season Arrivals - Free Shipping on Orders Over $250
      </div>
      <motion.nav
        className="sticky top-0 z-50 bg-chalk grid grid-cols-3 items-center h-[60px] px-10 border-b border-ink/10"
        animate={{
          boxShadow: scrolled ? "0 2px 32px rgba(10,10,10,0.09)" : "none",
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center gap-8">
          {[
            ["Women", "/shop"],
            ["Men", "/shop"],
            ["New In", "/shop"],
            ["Sale", "/shop"],
          ].map(([l, h]) => (
            <Link
              key={l}
              href={h}
              className="text-[14px] tracking-[0.2em] uppercase font-semibold text-ink relative group cursor-none"
            >
              {l}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-ink transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <Link
          href="/"
          className="text-center text-[20px] tracking-[0.42em] uppercase font-bold text-ink cursor-none"
        >
          LUXERA
        </Link>

        <div className="flex items-center justify-end gap-4">
          <button className="p-1.5 cursor-none hover:opacity-55 transition-opacity">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
          <button className="p-1.5 cursor-none hover:opacity-55 transition-opacity">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </button>
          <button
            onClick={() => setOpen(true)}
            className="p-1.5 cursor-none hover:opacity-55 transition-opacity relative"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key="b"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 bg-ink text-chalk text-[8px] w-[17px] h-[17px] rounded-full flex items-center justify-center font-bold"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>
    </>
  );
}
