"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useReveal } from "./Marquee";

const cats = [
  {
    label: "Jackets",
    sub: "Outerwear",
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900&q=85&auto=format&fit=crop",
    span: true,
  },
  {
    label: "Shirts",
    sub: "Tops",
    img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=85&auto=format&fit=crop",
  },
  {
    label: "Denim",
    sub: "Bottoms",
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=85&auto=format&fit=crop",
  },
  {
    label: "Essentials",
    sub: "Basics",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&q=85&auto=format&fit=crop",
  },
];

export default function Categories() {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className="px-14 py-20 bg-chalk">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ type: "spring", stiffness: 70, damping: 18 }}
        className="flex items-baseline justify-between mb-9 pb-4 border-b border-ink/10"
      >
        <h2 className="text-[40px] font-bold uppercase tracking-tight leading-none">
          Shop by <span className="font-medium italic">Category</span>
        </h2>
        <Link
          href="/shop"
          className="text-[12px] tracking-[0.22em] uppercase font-bold border-b border-ink pb-0.5 hover:opacity-50 transition-opacity cursor-none"
        >
          View All
        </Link>
      </motion.div>

      <div className="grid grid-cols-3 gap-0.5" style={{ height: 580 }}>
        {cats.map((cat, i) => (
          <motion.div
            key={cat.label}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={visible ? { opacity: 1, scale: 1 } : {}}
            transition={{
              type: "spring",
              stiffness: 60,
              damping: 18,
              delay: i * 0.09,
            }}
            className={`img-hover relative overflow-hidden cursor-none group ${cat.span ? "row-span-2" : ""} ${i === 3 ? "col-span-2" : ""}`}
          >
            <Image
              src={cat.img}
              alt={cat.label}
              fill
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/58 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-chalk">
              <p className="text-[16px] tracking-[0.3em] uppercase font-semibold opacity-70 mb-1.5">
                {cat.sub}
              </p>
              <p className="text-[22px] font-bold uppercase">{cat.label}</p>
              <motion.div
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="mt-2.5 w-9 h-9 border border-chalk/50 rounded-full flex items-center justify-center group-hover:bg-chalk group-hover:border-chalk transition-all duration-300"
              >
                <svg
                  className="group-hover:text-ink transition-colors duration-300"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
