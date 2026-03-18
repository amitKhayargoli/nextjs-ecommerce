"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useReveal } from "./Marquee";

const stats = [
  { n: "12+", l: "Years of Craft" },
  { n: "94%", l: "Sustainable Fabrics" },
  { n: "180+", l: "Countries Shipped" },
  { n: "60k", l: "Happy Customers" },
];

export function Values() {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className="bg-ink px-14 py-20 grid grid-cols-4 gap-10">
      {stats.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 28 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{
            type: "spring",
            stiffness: 65,
            damping: 18,
            delay: i * 0.1,
          }}
          className="text-center"
        >
          <span className="block text-[52px] font-bold italic text-chalk leading-none mb-2">
            {s.n}
          </span>
          <span className="text-[14px] tracking-[0.3em] uppercase font-semibold text-taupe">
            {s.l}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

export function Newsletter() {
  const { ref, visible } = useReveal();
  return (
    <section
      ref={ref}
      className="bg-mist px-14 py-24 grid grid-cols-2 gap-20 items-center"
    >
      <motion.div
        initial={{ opacity: 0, x: -32 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ type: "spring", stiffness: 60, damping: 18 }}
      >
        <h2 className="text-[48px] font-bold uppercase leading-none tracking-tight mb-4">
          Stay
          <br />
          <span className="font-medium italic">In Season</span>
        </h2>
        <p className="text-[16px] text-stone leading-relaxed font-medium max-w-sm">
          Subscribe for early access to new arrivals, exclusive editorials, and
          members-only offers.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 32 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ type: "spring", stiffness: 60, damping: 18, delay: 0.1 }}
        className="flex flex-col gap-4"
      >
        <div className="flex border-b-2 border-ink">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-1 bg-transparent outline-none py-4 text-[16px] font-semibold text-taupe placeholder:text-taupe cursor-none"
          />
          <button className="text-[12px] tracking-[0.22em] uppercase font-bold pl-5 cursor-none hover:opacity-50 transition-opacity text-taupe">
            Subscribe →
          </button>
        </div>
        <p className="text-[16px] text-taupe font-medium">
          By subscribing you agree to our privacy policy. Unsubscribe anytime.
        </p>
      </motion.div>
    </section>
  );
}

const footerLinks = {
  Shop: ["Women", "Men", "New Arrivals", "Sale", "Gift Cards"],
  Help: [
    "Size Guide",
    "Shipping & Returns",
    "Order Status",
    "Contact Us",
    "FAQ",
  ],
  Company: [
    "About Luxera",
    "Sustainability",
    "Careers",
    "Press",
    "Privacy Policy",
  ],
};

export function Footer() {
  return (
    <footer className="bg-ink text-chalk px-14 pt-14 pb-8">
      <div className="grid grid-cols-4 gap-14 pb-12 border-b border-white/10 mb-8">
        <div>
          <p className="text-[24px] font-bold tracking-[0.36em] uppercase mb-4">
            LUXERA
          </p>
          <p className="text-[16px] text-taupe leading-relaxed font-medium max-w-[212px] mb-8">
            Modern luxury for those who believe that less, worn well, is always
            more.
          </p>
          <div className="flex gap-2.5"></div>
        </div>
        {Object.entries(footerLinks).map(([col, links]) => (
          <div key={col}>
            <p className="text-[12px] tracking-[0.32em] uppercase font-bold text-taupe mb-5">
              {col}
            </p>
            <ul className="space-y-2.5">
              {links.map((l) => (
                <li key={l}>
                  <Link
                    href="#"
                    className="text-[16px] text-white/65 font-medium hover:text-white transition-colors cursor-none"
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center text-[12px] text-white/30 tracking-[0.1em] font-semibold">
        <span>© 2025 Luxera. All rights reserved.</span>
      </div>
    </footer>
  );
}
