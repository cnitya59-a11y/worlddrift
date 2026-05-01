"use client";

import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MapPin, Sun, Bookmark, BookmarkCheck, Share2 } from "lucide-react";
import LoadingPassport from "@/components/LoadingPassport";
import ExperienceCard from "@/components/ExperienceCard";
import FoodCard from "@/components/FoodCard";
import VibeChart from "@/components/VibeChart";
import type { ExploreResponse } from "@/lib/claude";

type Tab = "experiences" | "food" | "gems" | "culture" | "phrases";

const TABS: { id: Tab; label: string; emoji: string }[] = [
  { id: "experiences", label: "Experiences", emoji: "✨" },
  { id: "food", label: "Food", emoji: "🍽️" },
  { id: "gems", label: "Hidden Gems", emoji: "💎" },
  { id: "culture", label: "Culture", emoji: "🏛️" },
  { id: "phrases", label: "Phrases", emoji: "💬" },
];

interface FullResponse extends ExploreResponse {
  photo: { url: string; alt: string; credit: string; creditUrl: string };
}

export default function ExplorePage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = params.destination as string;
  const displayName = searchParams.get("q") || slug;

  const [data, setData] = useState<FullResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("experiences");
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("worlddrift_visited") || "[]") as { slug: string }[];
    setPinned(saved.some((d) => d.slug === slug));
  }, [slug]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("/api/explore", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ destination: displayName }),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Failed to load");
        setData(json as FullResponse);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [displayName]);

  const handlePin = () => {
    if (!data) return;
    const key = "worlddrift_visited";
    const saved = JSON.parse(localStorage.getItem(key) || "[]") as object[];
    if (pinned) {
      const updated = saved.filter((d: { slug?: string }) => d.slug !== slug);
      localStorage.setItem(key, JSON.stringify(updated));
      setPinned(false);
    } else {
      saved.push({
        slug,
        name: displayName,
        visitedAt: new Date().toISOString(),
        country: data.country_name,
        capital: data.capital,
        vibeScore: data.vibe_score,
      });
      localStorage.setItem(key, JSON.stringify(saved));
      setPinned(true);
    }
  };

  if (loading) return <LoadingPassport destination={displayName} />;

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6">
        <p className="font-mono text-coral text-sm tracking-wider">DRIFT FAILED</p>
        <p className="font-playfair text-2xl text-sand/80 text-center">{error}</p>
        <Link href="/" className="font-mono text-xs text-sand/50 hover:text-coral transition-colors">
          ← Return Home
        </Link>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="min-h-screen bg-navy-300">
      {/* Hero */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <Image
          src={data.photo.url}
          alt={data.photo.alt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-300/40 via-transparent to-navy-300" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-300/60 to-transparent" />

        {/* Nav overlay */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-6 z-10">
          <Link
            href="/"
            className="flex items-center gap-2 glass px-4 py-2 rounded-full font-mono text-xs text-sand/80 hover:text-coral transition-colors"
          >
            <ArrowLeft size={14} />
            Home
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePin}
              className="flex items-center gap-2 glass px-4 py-2 rounded-full font-mono text-xs transition-colors hover:border-coral/30"
            >
              {pinned ? (
                <>
                  <BookmarkCheck size={14} className="text-coral" />
                  <span className="text-coral">Pinned</span>
                </>
              ) : (
                <>
                  <Bookmark size={14} className="text-sand/60" />
                  <span className="text-sand/60">Drop a Pin</span>
                </>
              )}
            </button>
            <Link
              href="/passport"
              className="glass px-4 py-2 rounded-full font-mono text-xs text-sand/60 hover:text-coral transition-colors"
            >
              My Passport
            </Link>
          </div>
        </div>

        {/* Hero text */}
        <div className="absolute bottom-0 left-0 px-6 md:px-12 pb-10 z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="font-mono text-coral/80 text-xs tracking-[0.4em] uppercase mb-2">
              Virtual Experience
            </p>
            <h1 className="font-playfair text-4xl md:text-6xl text-white mb-3">
              {data.country_name}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-sand/60">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} className="text-coral" />
                <span className="font-mono">{data.capital}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Sun size={14} className="text-yellow-400" />
                <span className="font-mono">{data.best_season}</span>
              </span>
            </div>
          </motion.div>
        </div>

        {/* Photo credit */}
        <a
          href={data.photo.creditUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 right-4 font-mono text-[10px] text-white/30 hover:text-white/60 z-10"
        >
          Photo: {data.photo.credit}
        </a>
      </div>

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-10">
        {/* Sensory description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-sand rounded-2xl p-6 mb-10"
        >
          <p className="font-playfair text-lg text-sand/90 leading-relaxed italic">
            &ldquo;{data.one_paragraph_sensory_description}&rdquo;
          </p>
        </motion.div>

        {/* Vibe scores */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-10"
        >
          <h2 className="font-playfair text-2xl text-sand mb-5">Vibe Check</h2>
          <VibeChart score={data.vibe_score} />
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex gap-1 mb-8 border-b border-white/10 overflow-x-auto pb-0 scrollbar-hide">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 font-mono text-sm shrink-0 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-coral text-coral"
                    : "border-transparent text-sand/40 hover:text-sand/70"
                }`}
              >
                <span>{tab.emoji}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === "experiences" && (
                <div className="space-y-4">
                  {data.top_5_experiences.map((exp, i) => (
                    <ExperienceCard key={i} experience={exp} index={i} />
                  ))}
                </div>
              )}

              {activeTab === "food" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {data.must_try_foods.map((food, i) => (
                    <FoodCard key={i} food={food} index={i} />
                  ))}
                </div>
              )}

              {activeTab === "gems" && (
                <div className="space-y-4">
                  {data.hidden_gems.map((gem, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="glass rounded-2xl p-6"
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <span className="text-2xl">💎</span>
                        <h3 className="font-playfair text-xl text-sand">{gem.name}</h3>
                      </div>
                      <p className="font-lato text-sm text-white/70 leading-relaxed pl-9">
                        {gem.story}
                      </p>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeTab === "culture" && (
                <div className="space-y-3">
                  {data.cultural_etiquette.map((rule, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className="flex items-start gap-4 glass rounded-xl p-4"
                    >
                      <span className="text-coral mt-0.5 shrink-0">
                        {rule.toLowerCase().startsWith("don") || rule.toLowerCase().startsWith("avoid") || rule.toLowerCase().startsWith("never") ? "✗" : "✓"}
                      </span>
                      <p className="font-lato text-sm text-white/80 leading-relaxed">{rule}</p>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeTab === "phrases" && (
                <div className="space-y-3">
                  {data.survival_phrases.map((p, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className="glass rounded-xl p-5 grid grid-cols-1 md:grid-cols-3 gap-3"
                    >
                      <div>
                        <p className="font-playfair text-xl text-sand">{p.phrase}</p>
                        <p className="font-mono text-xs text-coral/70 mt-1">[{p.pronunciation}]</p>
                      </div>
                      <div className="md:col-span-2">
                        <p className="font-lato text-sm text-white/70 leading-relaxed">{p.meaning}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center border-t border-white/5 pt-10">
          <p className="font-mono text-sand/30 text-xs tracking-widest mb-4">EXPLORE MORE</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-coral hover:bg-coral-light text-white font-lato font-bold px-8 py-3 rounded-xl transition-colors"
          >
            Drift Somewhere Else →
          </Link>
        </div>
      </div>
    </div>
  );
}
