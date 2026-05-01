"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Download, Globe } from "lucide-react";
import PassportStamp, { type VisitedDestination } from "@/components/PassportStamp";

export default function PassportPage() {
  const [visited, setVisited] = useState<VisitedDestination[]>([]);
  const [mounted, setMounted] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const saved = JSON.parse(localStorage.getItem("worlddrift_visited") || "[]") as VisitedDestination[];
    setVisited(saved.sort((a, b) => new Date(b.visitedAt).getTime() - new Date(a.visitedAt).getTime()));
  }, []);

  const handleRemove = (slug: string) => {
    const updated = visited.filter((d) => d.slug !== slug);
    setVisited(updated);
    localStorage.setItem("worlddrift_visited", JSON.stringify(updated));
  };

  const handleShare = async () => {
    try {
      const html2canvas = (await import("html2canvas")).default;
      if (!gridRef.current) return;
      const canvas = await html2canvas(gridRef.current, {
        backgroundColor: "#0a0f1e",
        scale: 2,
      });
      const link = document.createElement("a");
      link.download = "my-worlddrift-passport.png";
      link.href = canvas.toDataURL();
      link.click();
    } catch {
      alert("Could not export passport. Try again.");
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-navy-300">
      {/* Header */}
      <div className="relative border-b border-white/5 px-6 md:px-12 py-6 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-mono text-sm text-sand/50 hover:text-coral transition-colors"
        >
          <ArrowLeft size={16} />
          Back
        </Link>

        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3">
          <span className="text-coral">🧭</span>
          <span className="font-playfair text-lg text-sand">WorldDrift</span>
        </div>

        {visited.length > 0 && (
          <button
            onClick={handleShare}
            className="flex items-center gap-2 glass px-4 py-2 rounded-full font-mono text-xs text-sand/60 hover:text-coral transition-colors"
          >
            <Download size={14} />
            Export
          </button>
        )}
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-12">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <p className="font-mono text-coral/60 text-xs tracking-[0.5em] uppercase mb-3">
            WorldDrift
          </p>
          <h1 className="font-playfair text-5xl md:text-6xl text-sand mb-3">My Passport</h1>
          <p className="font-mono text-sand/40 text-sm">
            {visited.length === 0
              ? "No drifts yet — start exploring"
              : `${visited.length} destination${visited.length !== 1 ? "s" : ""} visited`}
          </p>
        </motion.div>

        {/* Passport cover decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-sand rounded-3xl p-8 mb-8 relative overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-5">
            <svg viewBox="0 0 400 200" className="w-full h-full">
              <text
                x="200"
                y="140"
                textAnchor="middle"
                fontSize="120"
                fill="#e8d5b0"
                fontFamily="serif"
                opacity="0.3"
              >
                🌍
              </text>
            </svg>
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="font-mono text-sand/40 text-xs tracking-[0.4em] uppercase mb-1">
                WorldDrift Travel Document
              </p>
              <p className="font-playfair text-2xl text-sand">Virtual Passport</p>
              <p className="font-mono text-sand/30 text-xs mt-2 tracking-wider">
                VALID FOR ALL VIRTUAL DESTINATIONS
              </p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Globe size={40} className="text-coral/40" />
              <p className="font-mono text-coral/40 text-xs tracking-widest">WD</p>
            </div>
          </div>

          {/* Stats */}
          {visited.length > 0 && (
            <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-3 gap-4">
              {[
                { label: "Countries", value: visited.length },
                {
                  label: "Avg Adventure",
                  value:
                    Math.round(
                      visited.reduce((a, v) => a + v.vibeScore.adventure, 0) / visited.length
                    ) + "/10",
                },
                {
                  label: "Avg Food",
                  value:
                    Math.round(
                      visited.reduce((a, v) => a + v.vibeScore.food, 0) / visited.length
                    ) + "/10",
                },
              ].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <p className="font-playfair text-2xl text-coral">{value}</p>
                  <p className="font-mono text-xs text-sand/40 tracking-wider">{label}</p>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Stamps grid */}
        <div ref={gridRef}>
          <AnimatePresence>
            {visited.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <p className="text-6xl mb-6">🗺️</p>
                <p className="font-playfair text-2xl text-sand/50 mb-4">Your passport is empty</p>
                <p className="font-mono text-sm text-sand/30 mb-8">
                  Explore a destination and click &quot;Drop a Pin&quot; to stamp your passport
                </p>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 bg-coral text-white font-lato font-bold px-8 py-3 rounded-xl"
                >
                  Start Drifting →
                </Link>
              </motion.div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {visited.map((dest, i) => (
                  <PassportStamp
                    key={dest.slug}
                    destination={dest}
                    index={i}
                    onRemove={handleRemove}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>

        {visited.length > 0 && (
          <div className="text-center mt-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 glass px-8 py-3 rounded-xl font-mono text-sm text-sand/60 hover:text-coral transition-colors"
            >
              ← Explore More Destinations
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
