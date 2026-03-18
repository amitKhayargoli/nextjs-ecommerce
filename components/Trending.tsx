"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useReveal } from "./Marquee";
import { products } from "@/lib/data";

export default function Trending() {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className="py-20 bg-chalk">
      <div className="px-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ type: "spring", stiffness: 70, damping: 18 }}
          className="flex items-baseline justify-between mb-9 pb-4 border-b border-ink/10"
        >
          <h2 className="text-[40px] font-bold uppercase tracking-tight leading-none">
            <span className="font-medium italic">Trending</span> Now
          </h2>
          <Link
            href="/shop"
            className="text-[12px] tracking-[0.22em] uppercase font-bold border-b border-ink pb-0.5 hover:opacity-50 transition-opacity cursor-none"
          >
            Shop All
          </Link>
        </motion.div>
      </div>
      <div
        className="flex gap-5 overflow-x-auto no-scrollbar pl-15 mx-12 pr-8"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {products.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 32 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{
              type: "spring",
              stiffness: 60,
              damping: 18,
              delay: i * 0.06,
            }}
            className="flex-none w-64 cursor-none group"
            style={{ scrollSnapAlign: "start" }}
          >
            <Link href={`/product/${p.id}`}>
              <div className="img-hover relative h-[360px] overflow-hidden bg-mist mb-3">
                <Image
                  src={p.images[0]}
                  alt={p.name}
                  fill
                  className="object-cover object-top"
                />
                {p.badge && (
                  <span className="absolute top-3 left-3 bg-ink text-chalk text-[9px] tracking-[0.2em] uppercase font-bold px-2.5 py-1">
                    {p.badge}
                  </span>
                )}
                <motion.div
                  initial={{ y: "100%" }}
                  whileHover={{ y: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  className="absolute bottom-0 inset-x-0 bg-ink text-chalk text-[9px] tracking-[0.22em] uppercase font-bold py-3.5 text-center"
                >
                  Quick Add
                </motion.div>
              </div>
              <p className="text-[12px] tracking-[0.22em] uppercase font-semibold text-stone mb-1">
                {p.category}
              </p>
              <p className="text-[15px] font mb-1">{p.name}</p>
              <p className="text-sm font">${p.price}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
