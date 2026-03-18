"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

const spring = { type: "spring", stiffness: 55, damping: 20, mass: 1 } as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.13, delayChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: 36 },
    show: { opacity: 1, y: 0, transition: spring },
  };

  return (
    <section
      ref={ref}
      className="relative h-[96vh] overflow-hidden flex items-end"
    >
      <motion.div
        style={{ y: imgY }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&q=90&auto=format&fit=crop&crop=top"
          alt="LUXERA New Season"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-ink/68 via-ink/12 to-transparent" />

      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 px-16 pb-20 w-full"
      >
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="flex items-center gap-4 text-white text-[14px] tracking-[0.36em] uppercase font-semibold mb-6"
          >
            <span className="w-8 h-[2px] bg-white" />
            Spring / Summer 2025
          </motion.p>

          <motion.h1
            variants={item}
            className="text-white font-bold uppercase leading-none"
            style={{
              fontSize: "clamp(72px, 9.5vw, 124px)",
              letterSpacing: "-0.025em",
            }}
          >
            NEW
          </motion.h1>
          <motion.h1
            variants={item}
            className="text-white font-medium italic leading-none mb-5"
            style={{
              fontSize: "clamp(72px, 9.5vw, 124px)",
              letterSpacing: "-0.025em",
            }}
          >
            Season
          </motion.h1>

          <motion.p
            variants={item}
            className="text-white text-md tracking-[0.18em] uppercase font-semibold mb-11"
          >
            Spring / Summer Collection
          </motion.p>

          <motion.div variants={item} className="flex gap-4 flex-wrap">
            <Link
              href="/shop"
              className="bg-white text-ink px-11 py-4 text-[12px] tracking-[0.25em] uppercase font-bold hover:bg-bone transition-all duration-200 hover:-translate-y-0.5 cursor-none inline-block"
            >
              Shop Women
            </Link>
            <Link
              href="/shop"
              className="border-[1.5px] border-white/55 text-white px-11 py-4 text-[12px] tracking-[0.25em] uppercase font-bold hover:border-white hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5 cursor-none inline-block"
            >
              Shop Men
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 right-14 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-white text-[12px] tracking-[0.3em] uppercase font-semibold [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="block w-[2px] h-12 bg-white scroll-line origin-top" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute left-14 bottom-10 z-10 text-white/40 text-[12px] tracking-[0.22em] uppercase font-bold"
      >
        01 / 03
      </motion.div>
    </section>
  );
}
