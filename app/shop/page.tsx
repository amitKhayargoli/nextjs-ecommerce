"use client";
import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/PageSections";
import { products } from "@/lib/data";

const CATEGORIES = [
  "All",
  "Shirts",
  "Jackets",
  "Trousers",
  "Dresses",
  "Denim",
  "Knitwear",
];
const SIZES = ["XS", "S", "M", "L", "XL"];
const SORT_OPTS = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low → High", value: "price-asc" },
  { label: "Price: High → Low", value: "price-desc" },
  { label: "Popularity", value: "popular" },
];

export default function ShopPage() {
  const [activeCat, setActiveCat] = useState("All");
  const [activeSizes, setActiveSizes] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(500);
  const [sort, setSort] = useState("newest");
  const [sortOpen, setSortOpen] = useState(false);
  const [hoverId, setHoverId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeCat !== "All")
      list = list.filter((p) => p.category === activeCat);
    if (activeSizes.length)
      list = list.filter((p) => p.sizes.some((s) => activeSizes.includes(s)));
    list = list.filter((p) => p.price <= maxPrice);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "popular") list.sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [activeCat, activeSizes, maxPrice, sort]);

  const toggleSize = (s: string) =>
    setActiveSizes((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s],
    );

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-chalk">
        {/* Page header */}
        <div className="px-14 pt-12 pb-8 border-b border-ink/10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 70, damping: 18 }}
          >
            <p className="text-[12px] tracking-[0.28em] uppercase font-semibold text-stone mb-2">
              Collection
            </p>
            <h1 className="text-[52px] font-bold uppercase tracking-tight leading-none">
              All <span className="font-medium italic">Pieces</span>
            </h1>
          </motion.div>
        </div>

        <div className="flex">
          {/* ── Sidebar filters ── */}
          <aside className="w-56 flex-none px-8 py-10 border-r border-ink/10 sticky top-[97px] h-[calc(100vh-97px)] overflow-y-auto">
            {/* Category */}
            <div className="mb-8">
              <p className="text-[12px] tracking-[0.28em] uppercase font-bold text-stone mb-4">
                Category
              </p>
              <ul className="space-y-2">
                {CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => setActiveCat(cat)}
                      className={`text-[16px] font-semibold tracking-wide cursor-none transition-all w-full text-left flex items-center justify-between group ${
                        activeCat === cat
                          ? "text-ink"
                          : "text-stone hover:text-ink"
                      }`}
                    >
                      {cat}
                      {activeCat === cat && (
                        <motion.span
                          layoutId="cat-dot"
                          className="w-1.5 h-1.5 rounded-full bg-ink block"
                        />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Size */}
            <div className="mb-8">
              <p className="text-[12px] tracking-[0.28em] uppercase font-bold text-stone mb-4">
                Size
              </p>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    onClick={() => toggleSize(s)}
                    className={`w-9 h-9 text-[11px] font-bold border transition-all cursor-none ${
                      activeSizes.includes(s)
                        ? "bg-ink text-chalk border-ink"
                        : "border-ink/20 text-stone hover:border-ink hover:text-ink"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="mb-8">
              <p className="text-[12px] tracking-[0.28em] uppercase font-bold text-stone mb-4">
                Price - up to ${maxPrice}
              </p>
              <input
                type="range"
                min={50}
                max={500}
                step={10}
                value={maxPrice}
                onChange={(e) => setMaxPrice(+e.target.value)}
                className="w-full"
              />
              <div className="flex justify-between text-[12px] font-semibold text-stone mt-2">
                <span>$50</span>
                <span>$500</span>
              </div>
            </div>

            {/* Reset */}
            <button
              onClick={() => {
                setActiveCat("All");
                setActiveSizes([]);
                setMaxPrice(500);
              }}
              className="text-[12px] tracking-[0.2em] uppercase font-bold text-stone hover:text-ink transition-colors cursor-none border-b border-stone hover:border-ink pb-0.5"
            >
              Reset Filters
            </button>
          </aside>

          {/* ── Product grid ── */}
          <div className="flex-1 px-10 py-8">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-8">
              <p className="text-[14px] font-semibold text-stone tracking-wide">
                {filtered.length}{" "}
                {filtered.length === 1 ? "product" : "products"}
              </p>

              {/* Sort dropdown */}
              <div className="relative">
                <button
                  onClick={() => setSortOpen((o) => !o)}
                  className="flex items-center gap-2 text-[12px] tracking-[0.18em] uppercase font-bold cursor-none hover:opacity-60 transition-opacity"
                >
                  {SORT_OPTS.find((o) => o.value === sort)?.label}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{
                      transform: sortOpen ? "rotate(180deg)" : "none",
                      transition: "transform .2s",
                    }}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                <AnimatePresence>
                  {sortOpen && (
                    <motion.ul
                      initial={{ opacity: 0, y: -8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.97 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 28,
                      }}
                      className="absolute right-0 top-8 bg-chalk border border-ink/12 shadow-xl w-52 z-50 py-1"
                    >
                      {SORT_OPTS.map((opt) => (
                        <li key={opt.value}>
                          <button
                            onClick={() => {
                              setSort(opt.value);
                              setSortOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-[11px] font-semibold tracking-wide cursor-none transition-colors ${
                              sort === opt.value
                                ? "bg-ink text-chalk"
                                : "hover:bg-mist text-ink"
                            }`}
                          >
                            {opt.label}
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Grid */}
            <motion.div layout className="grid grid-cols-3 gap-x-6 gap-y-12">
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{
                      type: "spring",
                      stiffness: 60,
                      damping: 18,
                      delay: i * 0.04,
                    }}
                    className="group cursor-none"
                    onMouseEnter={() => setHoverId(p.id)}
                    onMouseLeave={() => setHoverId(null)}
                  >
                    <Link href={`/product/${p.id}`}>
                      {/* Image */}
                      <div
                        className="relative overflow-hidden bg-mist mb-4"
                        style={{ aspectRatio: "3/4" }}
                      >
                        <Image
                          src={
                            hoverId === p.id && p.images[1]
                              ? p.images[1]
                              : p.images[0]
                          }
                          alt={p.name}
                          fill
                          className="object-cover object-top transition-all duration-700"
                          sizes="(max-width:7612px) 50vw, 33vw"
                        />
                        {p.badge && (
                          <span className="absolute top-3 left-3 bg-ink text-chalk text-[12px] tracking-[0.2em] uppercase font-bold px-2.5 py-1">
                            {p.badge}
                          </span>
                        )}
                        <motion.div
                          initial={{ y: "100%" }}
                          animate={{ y: hoverId === p.id ? "0%" : "100%" }}
                          transition={{
                            type: "spring",
                            stiffness: 280,
                            damping: 28,
                          }}
                          className="absolute bottom-0 inset-x-0 bg-ink/90 text-chalk text-[12px] tracking-[0.22em] uppercase font-bold py-3.5 text-center backdrop-blur-sm"
                        >
                          View Product
                        </motion.div>
                      </div>

                      {/* Info */}
                      <p className="text-[12px] tracking-[0.22em] uppercase font-semibold text-stone mb-1">
                        {p.category}
                      </p>
                      <p className="text-[15px] font-bold mb-1.5 leading-tight">
                        {p.name}
                      </p>
                      <div className="flex items-center justify-between">
                        <p className="text-[14px] font-bold">${p.price}</p>
                        <div className="flex gap-1">
                          {p.colors.map((c, ci) => (
                            <span
                              key={ci}
                              className="w-3 h-3 rounded-full border border-ink/15"
                              style={{ background: c }}
                              title={p.colorNames[ci]}
                            />
                          ))}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-32 text-center">
                <p className="text-[32px] font-bold uppercase tracking-tight mb-3">
                  No Results
                </p>
                <p className="text-stone font-medium text-sm mb-8">
                  Try adjusting your filters
                </p>
                <button
                  onClick={() => {
                    setActiveCat("All");
                    setActiveSizes([]);
                    setMaxPrice(500);
                  }}
                  className="bg-ink text-chalk px-8 py-3.5 text-[12px] tracking-[0.22em] uppercase font-bold cursor-none hover:bg-stone transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
