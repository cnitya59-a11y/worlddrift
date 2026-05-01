"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { Food } from "@/lib/claude";

export default function FoodCard({ food, index }: { food: Food; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
      className="glass rounded-2xl p-5 group hover:border-yellow-500/20 transition-colors"
    >
      <h3 className="font-playfair text-lg text-sand mb-2 group-hover:text-yellow-300 transition-colors">
        {food.name}
      </h3>
      <p className="font-lato text-sm text-white/70 leading-relaxed mb-3">{food.description}</p>
      <div className="flex items-center gap-2 mt-auto">
        <span className="text-yellow-400/60 text-xs">📍</span>
        <span className="font-mono text-xs text-yellow-400/70">{food.where_to_find}</span>
      </div>
    </motion.div>
  );
}
