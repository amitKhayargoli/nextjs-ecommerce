"use client";
import { useRef, useEffect, useState } from "react";

export function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

const ITEMS = [
  "New Season",
  "Spring Collection",
  "Effortless Style",
  "Curated Pieces",
  "Editorial Luxury",
  "Free Returns",
  "New Season",
  "Spring Collection",
  "Effortless Style",
  "Curated Pieces",
  "Editorial Luxury",
  "Free Returns",
];

export default function Marquee() {
  return (
    <div className="bg-ink overflow-hidden py-3.5">
      <div className="marquee-inner flex whitespace-nowrap">
        {ITEMS.map((item, i) => (
          <span
            key={i}
            className="text-chalk text-[18px] font-semibold px-9 inline-flex items-center gap-9"
          >
            {item}
            <span className="text-[18px]">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
