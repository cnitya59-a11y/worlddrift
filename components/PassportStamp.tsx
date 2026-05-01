"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, X } from "lucide-react";

export interface VisitedDestination {
  slug: string;
  name: string;
  visitedAt: string;
  country: string;
  capital: string;
  vibeScore: { adventure: number; relaxation: number; culture: number; food: number };
}

export default function PassportStamp({
  destination,
  index,
  onRemove,
}: {
  destination: VisitedDestination;
  index: number;
  onRemove: (slug: string) => void;
}) {
  const date = new Date(destination.visitedAt);
  const formatted = date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: -2 + ((index % 3) - 1) * 2 }}
      whileHover={{ scale: 1.04, rotate: 0, zIndex: 10 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="relative glass-sand rounded-xl p-5 stamp-rotate group"
    >
      {/* Remove button */}
      <button
        onClick={() => onRemove(destination.slug)}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-500/30"
      >
        <X size={12} className="text-white/60" />
      </button>

      {/* Stamp circle */}
      <div className="absolute -top-3 -right-3 w-14 h-14 rounded-full border-2 border-coral/60 flex flex-col items-center justify-center bg-navy-300/80 animate-stamp">
        <span className="text-coral font-mono font-bold text-[8px] tracking-wider leading-none">
          DRIFT
        </span>
        <span className="text-coral/80 text-xs">✈</span>
        <span className="text-coral/60 font-mono text-[7px]">
          {date.getFullYear()}
        </span>
      </div>

      <Link
        href={`/explore/${destination.slug}?q=${encodeURIComponent(destination.name)}`}
        className="block"
      >
        <div className="mb-3">
          <h3 className="font-playfair text-lg text-sand leading-tight mb-0.5">
            {destination.name}
          </h3>
          <p className="font-mono text-xs text-sand/50">{destination.capital}</p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-sand/40 mb-4">
          <MapPin size={10} />
          <span className="font-mono">{formatted}</span>
        </div>

        {/* Mini vibe bars */}
        <div className="space-y-1">
          {(["adventure", "culture", "food"] as const).map((v) => (
            <div key={v} className="flex items-center gap-2">
              <span className="font-mono text-[9px] text-sand/30 w-14 capitalize">{v}</span>
              <div className="flex-1 h-1 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-coral/60"
                  style={{ width: `${(destination.vibeScore[v] / 10) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Link>
    </motion.div>
  );
}
