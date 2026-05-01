"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { Experience } from "@/lib/claude";

export default function ExperienceCard({
  experience,
  index,
}: {
  experience: Experience;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="glass rounded-2xl p-6 hover:border-coral/20 transition-colors group"
    >
      <div className="flex items-start gap-4">
        <div className="text-3xl shrink-0 group-hover:scale-110 transition-transform">
          {experience.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-playfair text-xl text-sand mb-2">{experience.title}</h3>
          <p className="font-lato text-sm text-white/70 leading-relaxed mb-4">
            {experience.description}
          </p>
          <div className="border-t border-white/5 pt-3">
            <p className="font-mono text-xs text-coral/80 flex items-start gap-2">
              <span className="shrink-0 mt-0.5">💡</span>
              <span>{experience.local_tip}</span>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
