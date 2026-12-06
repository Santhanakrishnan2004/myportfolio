"use client";

import { motion } from "framer-motion";

export function Marquee({
  items,
  speed = 30,
  reverse = false,
}: {
  items: string[];
  speed?: number;
  reverse?: boolean;
}) {
  return (
    <div className="relative overflow-hidden border-y border-[var(--border)] py-4">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: reverse ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="font-display text-2xl text-[var(--muted)] md:text-3xl"
          >
            {item}
            <span className="mx-4 text-[var(--premium)]">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}