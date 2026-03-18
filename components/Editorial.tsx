"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useReveal } from "./Marquee";

const eds = [
  {
    eyebrow: "Editorial 25/26",
    title: ["The New", "Masculine"],
    body: "Effortless tailoring meets utilitarian sensibility. This season we explore the quiet confidence of refined menswear garments built to move with you, not against you.",
    cta: "Explore Men",
    img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1000&q=85&auto=format&fit=crop",
    bg: "#F2EDE6",
    reverse: false,
  },
  {
    eyebrow: "Editorial 25/26",
    title: ["Feminine", "Form"],
    body: "Soft silhouettes in breathable natural fabrics. The women's collection celebrates ease elegant yet unfussy, designed for every moment from morning to midnight.",
    cta: "Explore Women",
    img: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=1000&q=85&auto=format&fit=crop",
    bg: "#EDE7DC",
    reverse: true,
  },
];

function Block({ ed }: { ed: (typeof eds)[0] }) {
  const { ref, visible } = useReveal(0.15);
  return (
    <div ref={ref} className="grid grid-cols-2 min-h-[580px]">
      <div
        className={`img-hover relative overflow-hidden ${ed.reverse ? "order-2" : "order-1"}`}
      >
        <Image
          src={ed.img}
          alt={ed.title.join(" ")}
          fill
          className="object-cover"
        />
      </div>
      <motion.div
        initial={{ opacity: 0, x: ed.reverse ? -40 : 40 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ type: "spring", stiffness: 55, damping: 18 }}
        className={`flex flex-col justify-center px-16 py-16 ${ed.reverse ? "order-1" : "order-2"}`}
        style={{ background: ed.bg }}
      >
        <p className="flex items-center gap-3 text-[14px] tracking-[0.34em] uppercase font-semibold text-stone mb-6">
          {ed.eyebrow}
        </p>
        <h2 className="text-[48px] font-bold uppercase leading-none tracking-tight mb-1">
          {ed.title[0]}
        </h2>
        <h2 className="text-[48px] font-medium italic leading-none tracking-tight mb-6">
          {ed.title[1]}
        </h2>
        <p className="text-[18px] text-stone leading-relaxed font-medium max-w-sm mb-10 tracking-wide">
          {ed.body}
        </p>
        <Link
          href="/shop"
          className="inline-block bg-ink text-chalk px-9 py-4 text-[12px] tracking-[0.24em] uppercase font-bold self-start hover:bg-stone transition-colors cursor-none hover:-translate-y-0.5 transform duration-200"
        >
          {ed.cta}
        </Link>
      </motion.div>
    </div>
  );
}

export default function Editorial() {
  return (
    <>
      {eds.map((ed, i) => (
        <Block key={i} ed={ed} />
      ))}
    </>
  );
}
