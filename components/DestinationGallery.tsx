"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { DESTINATIONS, REGIONS, type Region } from "@/lib/destinations-meta";

const ALL_REGIONS = ["All", ...REGIONS] as const;
type FilterRegion = (typeof ALL_REGIONS)[number];

export default function DestinationGallery() {
  const [active, setActive] = useState<FilterRegion>("All");

  const filtered =
    active === "All" ? DESTINATIONS : DESTINATIONS.filter((d) => d.region === active);

  return (
    <section className="relative z-10 pb-28 px-6 md:px-12">
      {/* Section header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <p className="font-mono text-coral/50 text-xs tracking-[0.4em] uppercase mb-2">
            Curated Destinations
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl text-white">
            Explore the World
          </h2>
        </div>

        {/* Region filters */}
        <div className="flex flex-wrap gap-2">
          {ALL_REGIONS.map((region) => (
            <button
              key={region}
              onClick={() => setActive(region)}
              className={`font-mono text-xs tracking-widest px-4 py-2 rounded-full border transition-all duration-200 ${active === region
                  ? "bg-coral text-white border-coral"
                  : "glass text-sand/50 hover:text-coral hover:border-coral/30"
                }`}
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="col-span-full py-20 text-center"
            >
              <p className="font-mono text-sand/30 text-sm tracking-widest">
                NO DESTINATIONS YET IN THIS REGION
              </p>
            </motion.div>
          ) : (
            filtered.map((dest, i) => (
              <motion.div
                key={dest.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.035 }}
              >
                <Link
                  href={`/explore/${dest.slug}?q=${encodeURIComponent(dest.query)}`}
                  className="group relative flex h-72 flex-col overflow-hidden rounded-2xl border border-white/5 hover:border-coral/40 transition-colors duration-300"
                >
                  {/* Photo */}
                  <Image
                    src={`https://picsum.photos/seed/${dest.slug}/600/400`}
                    alt={dest.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />

                  {/* Color tint overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${dest.accent} opacity-60`}
                  />

                  {/* Dark bottom gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-300 via-navy-300/40 to-transparent" />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-5">
                    {/* Region / season */}
                    <p className="font-mono text-[10px] tracking-[0.3em] text-sand/35 uppercase mb-2">
                      {dest.region}&nbsp;&nbsp;·&nbsp;&nbsp;{dest.best_season}
                    </p>

                    <div className="flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-playfair text-xl text-white leading-tight truncate">
                          {dest.name}
                        </h3>
                        <p className="font-mono text-xs text-sand/45">{dest.country}</p>
                      </div>

                      {/* Vibe bars: culture / food / adventure */}
                      <div className="flex items-end gap-[3px] shrink-0 pb-0.5">
                        {(
                          [
                            dest.vibe_score.culture,
                            dest.vibe_score.food,
                            dest.vibe_score.adventure,
                          ] as number[]
                        ).map((score, j) => (
                          <div
                            key={j}
                            className="w-[3px] rounded-full bg-coral/80"
                            style={{ height: `${score * 2.4}px` }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Tagline */}
                    <p className="font-lato text-xs text-sand/40 mt-2 leading-relaxed line-clamp-2">
                      {dest.tagline}
                    </p>

                    {/* Hover CTA */}
                    <div className="mt-3 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="flex items-center gap-2 font-mono text-xs tracking-widest text-coral">
                        Drift Here
                        <svg
                          width="14"
                          height="10"
                          viewBox="0 0 14 10"
                          fill="none"
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        >
                          <path
                            d="M1 5h12M9 1l4 4-4 4"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
