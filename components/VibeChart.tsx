"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { VibeScore } from "@/lib/claude";

const VIBE_CONFIG = [
  { key: "adventure", label: "Adventure", emoji: "🏔️", color: "#ff6b47" },
  { key: "relaxation", label: "Relaxation", emoji: "🌊", color: "#7ec8e3" },
  { key: "culture", label: "Culture", emoji: "🏛️", color: "#e8d5b0" },
  { key: "food", label: "Food", emoji: "🍜", color: "#f4b942" },
] as const;

export default function VibeChart({ score }: { score: VibeScore }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="grid grid-cols-2 gap-4">
      {VIBE_CONFIG.map(({ key, label, emoji, color }) => {
        const value = score[key];
        const pct = (value / 10) * 100;

        return (
          <div key={key} className="glass rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-lg">{emoji}</span>
                <span className="font-lato text-sm text-sand/70">{label}</span>
              </div>
              <motion.span
                className="font-mono text-xl font-bold"
                style={{ color }}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.3 }}
              >
                {value}
                <span className="text-xs text-sand/40">/10</span>
              </motion.span>
            </div>

            <div className="h-2 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: color }}
                initial={{ width: 0 }}
                animate={inView ? { width: `${pct}%` } : {}}
                transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
