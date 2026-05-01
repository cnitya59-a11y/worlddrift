"use client";

import { motion, AnimatePresence } from "framer-motion";

export default function LoadingPassport({ destination }: { destination: string }) {
  return (
    <div className="min-h-screen bg-navy-300 flex flex-col items-center justify-center gap-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <p className="font-mono text-sand/60 text-sm tracking-[0.3em] uppercase mb-8">
          Preparing your journey to
        </p>
        <h2 className="font-playfair text-4xl md:text-5xl text-sand capitalize mb-12">
          {destination}
        </h2>
      </motion.div>

      {/* Passport stamp animation */}
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Background circle pulses */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-coral/20"
            initial={{ width: 60, height: 60, opacity: 0.8 }}
            animate={{ width: 180, height: 180, opacity: 0 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.65,
              ease: "easeOut",
            }}
          />
        ))}

        {/* Passport book */}
        <motion.div
          className="relative w-28 h-36 rounded-r-lg overflow-hidden"
          animate={{ rotateY: [0, -15, 0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ perspective: 800 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a3a2a] to-[#0d2218] rounded-r-lg border border-white/10" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 p-3">
            <div className="text-sand/80 text-2xl">🌍</div>
            <div className="font-mono text-sand/60 text-[8px] tracking-widest uppercase">
              WorldDrift
            </div>
            <div className="font-mono text-sand/40 text-[7px] tracking-wider uppercase">
              Passport
            </div>
          </div>
          {/* Spine */}
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-[#0d2218] to-[#1a3a2a]" />
        </motion.div>

        {/* Stamp swooping in */}
        <motion.div
          className="absolute top-0 right-0"
          initial={{ y: -60, x: 20, opacity: 0, rotate: -30, scale: 1.5 }}
          animate={{
            y: [null, 10, 10, 10],
            x: [null, -10, -10, -10],
            opacity: [null, 1, 1, 0],
            rotate: [null, -5, -5, -5],
            scale: [null, 1, 1, 0.8],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatDelay: 1,
            times: [0, 0.3, 0.7, 1],
          }}
        >
          <div className="w-12 h-12 rounded-full border-2 border-coral flex items-center justify-center bg-coral/10">
            <span className="text-coral font-mono font-bold text-[8px] tracking-wider text-center leading-tight">
              DRIFT
              <br />
              ✈
            </span>
          </div>
        </motion.div>
      </div>

      {/* Loading dots */}
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-coral"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>

      <p className="font-mono text-sand/40 text-xs tracking-[0.2em]">
        Curating local experiences...
      </p>
    </div>
  );
}
