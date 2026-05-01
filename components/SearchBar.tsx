"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";

const POPULAR_DESTINATIONS = [
  "Tokyo, Japan",
  "Marrakech, Morocco",
  "Santorini, Greece",
  "Kyoto, Japan",
  "Buenos Aires, Argentina",
  "Cape Town, South Africa",
  "Istanbul, Turkey",
  "Bali, Indonesia",
  "Havana, Cuba",
  "Reykjavik, Iceland",
  "Lisbon, Portugal",
  "Chiang Mai, Thailand",
  "Dubrovnik, Croatia",
  "Cartagena, Colombia",
  "Vienna, Austria",
  "Petra, Jordan",
  "New Orleans, USA",
  "Queenstown, New Zealand",
  "Tbilisi, Georgia",
  "Hoi An, Vietnam",
];

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [focused, setFocused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (query.length < 1) {
      setSuggestions(focused ? POPULAR_DESTINATIONS.slice(0, 6) : []);
      return;
    }
    const filtered = POPULAR_DESTINATIONS.filter((d) =>
      d.toLowerCase().includes(query.toLowerCase())
    );
    setSuggestions(filtered.length > 0 ? filtered.slice(0, 6) : []);
    setSelectedIndex(-1);
  }, [query, focused]);

  const navigate = (dest: string) => {
    const slug = dest.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    router.push(`/explore/${slug}?q=${encodeURIComponent(dest)}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dest = selectedIndex >= 0 ? suggestions[selectedIndex] : query;
    if (dest.trim()) navigate(dest.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!suggestions.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, -1));
    } else if (e.key === "Escape") {
      setFocused(false);
    }
  };

  const showDropdown = focused && suggestions.length > 0;

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-2xl mx-auto">
      <motion.div
        animate={{ boxShadow: focused ? "0 0 40px rgba(255, 107, 71, 0.25)" : "none" }}
        className="relative glass rounded-2xl overflow-visible"
      >
        <div className="flex items-center gap-3 px-5 py-4">
          <Search size={20} className="text-coral shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}
            onKeyDown={handleKeyDown}
            placeholder="Where do you want to drift today?"
            className="flex-1 bg-transparent text-white placeholder-sand/40 font-lato text-lg outline-none"
            autoComplete="off"
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-coral text-white px-5 py-2.5 rounded-xl font-lato font-bold text-sm tracking-wide shrink-0"
          >
            Drift <ArrowRight size={16} />
          </motion.button>
        </div>

        <AnimatePresence>
          {showDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
              className="absolute top-full left-0 right-0 mt-2 glass rounded-xl overflow-hidden z-50"
            >
              {query.length === 0 && (
                <p className="font-mono text-sand/40 text-xs tracking-widest uppercase px-5 py-3 border-b border-white/5">
                  Popular Destinations
                </p>
              )}
              {suggestions.map((dest, i) => (
                <button
                  key={dest}
                  type="button"
                  onMouseDown={() => navigate(dest)}
                  className={`w-full text-left px-5 py-3 font-lato text-sm transition-colors flex items-center gap-3 ${
                    i === selectedIndex
                      ? "bg-coral/20 text-coral"
                      : "text-sand/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="text-coral/60">→</span>
                  {dest}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Hint */}
      <p className="text-center font-mono text-sand/30 text-xs mt-4 tracking-widest">
        Type any city, country, or region
      </p>
    </form>
  );
}
