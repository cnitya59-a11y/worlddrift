"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import DestinationGallery from "@/components/DestinationGallery";

const FLOATING_DESTINATIONS = [
  { name: "JAPAN", x: "8%", y: "15%", delay: 0 },
  { name: "BRAZIL", x: "82%", y: "20%", delay: 0.5 },
  { name: "EGYPT", x: "15%", y: "70%", delay: 1 },
  { name: "NORWAY", x: "75%", y: "65%", delay: 1.5 },
  { name: "INDIA", x: "50%", y: "82%", delay: 0.8 },
  { name: "PERU", x: "88%", y: "45%", delay: 0.3 },
  { name: "MOROCCO", x: "3%", y: "45%", delay: 1.2 },
  { name: "NEW ZEALAND", x: "40%", y: "10%", delay: 0.7 },
];

export default function HomePage() {
  return (
    <>
    <div className="relative min-h-screen overflow-hidden bg-navy-300 flex flex-col">
      {/* Radial gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-radial from-[#141d33] via-navy-300 to-navy-300 opacity-80" />

      {/* Floating destination labels */}
      {FLOATING_DESTINATIONS.map((dest) => (
        <motion.div
          key={dest.name}
          className="absolute font-mono text-xs tracking-[0.4em] text-sand/10 select-none pointer-events-none"
          style={{ left: dest.x, top: dest.y }}
          animate={{ y: [0, -12, 0], opacity: [0.07, 0.14, 0.07] }}
          transition={{
            duration: 7 + Math.random() * 3,
            repeat: Infinity,
            delay: dest.delay,
            ease: "easeInOut",
          }}
        >
          {dest.name}
        </motion.div>
      ))}

      {/* Globe SVG */}
      <div className="absolute right-[-8%] top-[10%] opacity-5 pointer-events-none">
        <motion.svg
          width="600"
          height="600"
          viewBox="0 0 600 600"
          fill="none"
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        >
          <circle cx="300" cy="300" r="280" stroke="#e8d5b0" strokeWidth="1.5" />
          <ellipse cx="300" cy="300" rx="160" ry="280" stroke="#e8d5b0" strokeWidth="1" />
          <ellipse cx="300" cy="300" rx="280" ry="100" stroke="#e8d5b0" strokeWidth="1" />
          <ellipse cx="300" cy="300" rx="280" ry="180" stroke="#e8d5b0" strokeWidth="0.5" />
          <line x1="20" y1="300" x2="580" y2="300" stroke="#e8d5b0" strokeWidth="0.5" />
          <line x1="300" y1="20" x2="300" y2="580" stroke="#e8d5b0" strokeWidth="0.5" />
        </motion.svg>
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6">
        <div className="flex items-center gap-3">
          <span className="text-coral text-xl">🧭</span>
          <span className="font-playfair text-xl text-sand tracking-wide">WorldDrift</span>
        </div>
        <Link
          href="/passport"
          className="font-mono text-xs tracking-widest text-sand/50 hover:text-coral transition-colors uppercase flex items-center gap-2"
        >
          <span>My Passport</span>
          <span>→</span>
        </Link>
      </nav>

      {/* Hero content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="font-mono text-sand/40 text-xs tracking-[0.5em] uppercase mb-6">
            Virtual Travel Experiences
          </p>
          <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl text-white leading-[1.05] mb-6">
            Drift
            <br />
            <span className="text-gradient">Anywhere.</span>
          </h1>
          <p className="font-lato text-lg text-sand/60 max-w-lg mx-auto leading-relaxed mb-12">
            AI-powered immersive virtual travel. Explore sights, flavors, culture, and hidden gems
            from any destination on Earth — in seconds.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full"
        >
          <SearchBar />
        </motion.div>

        {/* Quick picks */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap gap-2 justify-center mt-10"
        >
          {["Tokyo", "Marrakech", "Patagonia", "Istanbul", "Bali"].map((dest) => (
            <Link
              key={dest}
              href={`/explore/${dest.toLowerCase()}?q=${encodeURIComponent(dest)}`}
              className="glass px-4 py-2 rounded-full font-mono text-xs text-sand/50 hover:text-coral hover:border-coral/30 transition-colors tracking-wide"
            >
              {dest}
            </Link>
          ))}
        </motion.div>
      </div>

      {/* Bottom tagline */}
      <div className="relative z-10 text-center pb-8">
        <p className="font-mono text-sand/20 text-xs tracking-[0.4em]">
          197 COUNTRIES · INFINITE DRIFTS
        </p>
      </div>

      {/* Divider */}
      <div className="relative z-10 flex items-center gap-6 px-6 md:px-12 pb-16">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-sand/10 to-transparent" />
        <span className="font-mono text-[10px] tracking-[0.5em] text-sand/20 uppercase">
          Or browse below
        </span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-sand/10 to-transparent" />
      </div>
    </div>

    {/* Destination gallery */}
    <DestinationGallery />
    </>
  );
}
