"use client";
import { useState } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/PageSections";
import { products, reviews } from "@/lib/data";
import { useCart } from "@/lib/store";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={i <= Math.round(rating) ? "#0A0A0A" : "none"}
          stroke="#0A0A0A"
          strokeWidth="1.5"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);
  if (!product) notFound();

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);
  const fallback = products.filter((p) => p.id !== product.id).slice(0, 4);
  const relatedProducts = related.length ? related : fallback;

  const [activeImg, setActiveImg] = useState(0);
  const [activeColor, setActiveColor] = useState(0);
  const [activeSize, setActiveSize] = useState<string | null>(null);
  const [sizeErr, setSizeErr] = useState(false);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const handleAdd = () => {
    if (!activeSize) {
      setSizeErr(true);
      setTimeout(() => setSizeErr(false), 1800);
      return;
    }
    addItem(
      product,
      activeSize,
      product.colors[activeColor],
      product.colorNames[activeColor],
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const ratingBreakdown = [
    { stars: 5, pct: 72 },
    { stars: 4, pct: 18 },
    { stars: 3, pct: 7 },
    { stars: 2, pct: 2 },
    { stars: 1, pct: 1 },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-chalk min-h-screen">
        {/* Breadcrumb */}
        <div className="px-14 pt-6 pb-0">
          <p className="text-[12px] tracking-[0.2em] uppercase font-semibold text-stone flex items-center gap-2">
            <Link
              href="/"
              className="hover:text-ink transition-colors cursor-none"
            >
              Home
            </Link>
            <span className="text-sand">→</span>
            <Link
              href="/shop"
              className="hover:text-ink transition-colors cursor-none"
            >
              Shop
            </Link>
            <span className="text-sand">→</span>
            <span className="text-ink">{product.name}</span>
          </p>
        </div>

        {/* Main grid */}
        <div className="px-14 py-10 grid grid-cols-2 gap-16 items-start">
          {/* ── Left: Images ── */}
          <div className="flex gap-4 sticky top-[97px]">
            {/* Thumbnails */}
            <div className="flex flex-col gap-3 w-16 flex-none">
              {product.images.map((img, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  whileHover={{ scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  className={`relative aspect-square overflow-hidden border-2 transition-colors cursor-none ${
                    activeImg === i ? "border-ink" : "border-transparent"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} ${i + 1}`}
                    fill
                    className="object-cover object-top"
                  />
                </motion.button>
              ))}
            </div>

            {/* Main image */}
            <div
              className="flex-1 relative overflow-hidden bg-mist"
              style={{ aspectRatio: "3/4" }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImg}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={product.images[activeImg]}
                    alt={product.name}
                    fill
                    className="object-cover object-top"
                    sizes="50vw"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
              {product.badge && (
                <span className="absolute top-4 left-4 bg-ink text-chalk text-[8px] tracking-[0.2em] uppercase font-bold px-2.5 py-1 z-10">
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          {/* ── Right: Details ── */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 60, damping: 18 }}
            className="pt-2"
          >
            <p className="text-[12px] tracking-[0.28em] uppercase font-semibold text-stone mb-3">
              {product.category}
            </p>
            <h1 className="text-[42px] font-bold uppercase leading-none tracking-tight mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <Stars rating={product.rating} />
              <span className="text-[16px] font-semibold text-stone">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <p className="text-[28px] font-bold mb-4">${product.price}</p>

            <p className="text-[16px] text-stone leading-relaxed font-medium mb-4 max-w-2xl">
              {product.description}
            </p>

            {/* Color */}
            <div className="mb-7">
              <p className="text-[12px] tracking-[0.22em] uppercase font-bold mb-3">
                Color -{" "}
                <span className="text-stone font-semibold">
                  {product.colorNames[activeColor]}
                </span>
              </p>
              <div className="flex gap-3">
                {product.colors.map((c, i) => (
                  <motion.button
                    key={i}
                    onClick={() => setActiveColor(i)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className={`w-9 h-9 rounded-full border-2 cursor-none transition-colors ${
                      activeColor === i
                        ? "border-ink scale-110"
                        : "border-ink/20 hover:border-ink/50"
                    }`}
                    style={{ background: c }}
                    title={product.colorNames[i]}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[12px] tracking-[0.22em] uppercase font-bold">
                  Size
                </p>
                <button className="text-[12px] tracking-[0.15em] uppercase font-semibold text-stone hover:text-ink transition-colors cursor-none underline underline-offset-2">
                  Size Guide
                </button>
              </div>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((s) => (
                  <motion.button
                    key={s}
                    onClick={() => setActiveSize(s)}
                    whileTap={{ scale: 0.93 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className={`h-11 px-4 text-[15px] font-bold border-2 transition-all cursor-none ${
                      activeSize === s
                        ? "bg-ink text-chalk border-ink"
                        : "border-ink/20 text-ink hover:border-ink"
                    }`}
                  >
                    {s}
                  </motion.button>
                ))}
              </div>
              <AnimatePresence>
                {sizeErr && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[15px] font-semibold text-red-500 mt-2"
                  >
                    Please select a size
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3 mb-10">
              <motion.button
                onClick={handleAdd}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 text-[15px] tracking-[0.25em] uppercase font-bold cursor-none transition-all duration-300 ${
                  added
                    ? "bg-stone text-chalk"
                    : "bg-ink text-chalk hover:bg-stone"
                }`}
              >
                {added ? "✓ Added to Bag" : "Add to Bag"}
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="w-full border-2 border-ink text-ink py-4 text-[15px] tracking-[0.25em] uppercase font-bold cursor-none hover:bg-ink hover:text-chalk transition-all duration-300"
              >
                Buy Now
              </motion.button>
            </div>

            {/* Accordion info */}
            {["Materials & Care", "Shipping & Returns", "Sustainability"].map(
              (label) => (
                <details
                  key={label}
                  className="border-t border-ink/10 py-4 group"
                >
                  <summary className="flex items-center justify-between cursor-none list-none text-[16px] tracking-[0.18em] uppercase font-bold hover:opacity-60 transition-opacity">
                    {label}
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="group-open:rotate-180 transition-transform duration-200"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <p className="text-[15px] text-stone leading-relaxed font-medium mt-3">
                    Premium natural materials, ethically sourced. Machine wash
                    cold, lay flat to dry. Free returns within 30 days. Crafted
                    in Portugal.
                  </p>
                </details>
              ),
            )}
          </motion.div>
        </div>

        {/* ── Related Products ── */}
        <section className="px-14 py-20 border-t border-ink/10">
          <div className="flex items-baseline justify-between mb-9 pb-4 border-b border-ink/10">
            <h2 className="text-[36px] font-bold uppercase tracking-tight leading-none">
              You May <span className="font-medium italic">Also Like</span>
            </h2>
            <Link
              href="/shop"
              className="text-[12px] tracking-[0.22em] uppercase font-bold border-b border-ink pb-0.5 hover:opacity-50 transition-opacity cursor-none"
            >
              View All
            </Link>
          </div>
          <div
            className="flex gap-6 overflow-x-auto no-scrollbar"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {relatedProducts.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 60,
                  damping: 18,
                  delay: i * 0.08,
                }}
                className="flex-none w-64 cursor-none group"
                style={{ scrollSnapAlign: "start" }}
              >
                <Link href={`/product/${p.id}`}>
                  <div
                    className="img-hover relative overflow-hidden bg-mist mb-3"
                    style={{ height: 300 }}
                  >
                    <Image
                      src={p.images[0]}
                      alt={p.name}
                      fill
                      className="object-cover object-top"
                    />
                    {p.badge && (
                      <span className="absolute top-3 left-3 bg-ink text-chalk text-[8px] tracking-[0.2em] uppercase font-bold px-2.5 py-1">
                        {p.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[9px] tracking-[0.22em] uppercase font-semibold text-stone mb-1">
                    {p.category}
                  </p>
                  <p className="text-[15px] font-bold mb-1">{p.name}</p>
                  <p className="text-sm font-semibold">${p.price}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Reviews ── */}
        <section className="px-14 py-20 bg-mist border-t border-ink/10">
          <h2 className="text-[36px] font-bold uppercase tracking-tight leading-none mb-12">
            Customer <span className="font-medium italic">Reviews</span>
          </h2>
          <div className="grid grid-cols-2 gap-16">
            {/* Rating breakdown */}
            <div>
              <div className="flex items-end gap-5 mb-8">
                <span className="text-[64px] font-bold leading-none">
                  {product.rating}
                </span>
                <div className="pb-2">
                  <Stars rating={product.rating} />
                  <p className="text-[15px] font-semibold text-stone mt-1">
                    {product.reviews} reviews
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                {ratingBreakdown.map(({ stars, pct }) => (
                  <div key={stars} className="flex items-center gap-3">
                    <span className="text-[15px] font-bold w-4 text-right">
                      {stars}
                    </span>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="#0A0A0A"
                      className="flex-none"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    <div className="flex-1 h-1.5 bg-sand/50 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{
                          type: "spring",
                          stiffness: 50,
                          damping: 16,
                          delay: 0.3,
                        }}
                        className="h-full bg-ink"
                      />
                    </div>
                    <span className="text-[15px] font-semibold text-stone w-8">
                      {pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Review list */}
            <div className="space-y-8">
              {reviews.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 65,
                    damping: 18,
                    delay: i * 0.1,
                  }}
                  className="pb-8 border-b border-ink/10 last:border-none"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-bone rounded-full flex items-center justify-center text-[15px] font-bold">
                        {r.name[0]}
                      </div>
                      <div>
                        <p className="text-[13px] font-bold">{r.name}</p>
                        <p className="text-[12px] text-stone font-semibold">
                          {r.date}
                        </p>
                      </div>
                    </div>
                    <Stars rating={r.rating} />
                  </div>
                  <p className="text-[15px] text-stone leading-relaxed font-medium">
                    {r.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
