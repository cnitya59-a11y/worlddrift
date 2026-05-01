export type Region = "Asia" | "Europe" | "Americas" | "Africa" | "Middle East" | "Oceania";

export interface DestinationMeta {
  slug: string;
  name: string;
  country: string;
  region: Region;
  tagline: string;
  vibe_score: { adventure: number; relaxation: number; culture: number; food: number };
  best_season: string;
  query: string;
  // CSS gradient used as fallback / tint over image
  accent: string;
}

export const DESTINATIONS: DestinationMeta[] = [
  {
    slug: "tokyo",
    name: "Tokyo",
    country: "Japan",
    region: "Asia",
    tagline: "Neon temples, 3am ramen, vending machines selling everything",
    vibe_score: { adventure: 7, relaxation: 4, culture: 9, food: 10 },
    best_season: "Spring / Autumn",
    query: "Tokyo, Japan",
    accent: "from-purple-900/70 to-pink-900/50",
  },
  {
    slug: "kyoto",
    name: "Kyoto",
    country: "Japan",
    region: "Asia",
    tagline: "1,600 Buddhist temples, geisha districts, bamboo at dawn",
    vibe_score: { adventure: 5, relaxation: 8, culture: 10, food: 8 },
    best_season: "March–April / November",
    query: "Kyoto, Japan",
    accent: "from-red-900/60 to-orange-900/40",
  },
  {
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "Asia",
    tagline: "Terraced rice paddies, Hindu fire ceremonies, perfect surf",
    vibe_score: { adventure: 8, relaxation: 9, culture: 8, food: 7 },
    best_season: "May–September (dry)",
    query: "Bali, Indonesia",
    accent: "from-green-900/60 to-teal-900/40",
  },
  {
    slug: "chiang-mai",
    name: "Chiang Mai",
    country: "Thailand",
    region: "Asia",
    tagline: "300 temples, night bazaars, jungle treks to hill tribe villages",
    vibe_score: { adventure: 7, relaxation: 7, culture: 8, food: 9 },
    best_season: "November–February",
    query: "Chiang Mai, Thailand",
    accent: "from-yellow-900/60 to-orange-900/40",
  },
  {
    slug: "marrakech",
    name: "Marrakech",
    country: "Morocco",
    region: "Africa",
    tagline: "A labyrinth of souks, spice mountains, and rooftop mint tea",
    vibe_score: { adventure: 7, relaxation: 5, culture: 10, food: 9 },
    best_season: "March–May / September–November",
    query: "Marrakech, Morocco",
    accent: "from-orange-900/70 to-red-900/50",
  },
  {
    slug: "cape-town",
    name: "Cape Town",
    country: "South Africa",
    region: "Africa",
    tagline: "Table Mountain drops into two oceans, penguins on the beach",
    vibe_score: { adventure: 9, relaxation: 7, culture: 7, food: 8 },
    best_season: "October–April",
    query: "Cape Town, South Africa",
    accent: "from-blue-900/60 to-cyan-900/40",
  },
  {
    slug: "santorini",
    name: "Santorini",
    country: "Greece",
    region: "Europe",
    tagline: "Whitewashed cubes, volcanic caldera, the world's best sunsets",
    vibe_score: { adventure: 4, relaxation: 9, culture: 7, food: 8 },
    best_season: "May–June / September",
    query: "Santorini, Greece",
    accent: "from-blue-900/60 to-indigo-900/40",
  },
  {
    slug: "dubrovnik",
    name: "Dubrovnik",
    country: "Croatia",
    region: "Europe",
    tagline: "Medieval walls above the Adriatic, the real King's Landing",
    vibe_score: { adventure: 5, relaxation: 8, culture: 9, food: 7 },
    best_season: "May–June / September",
    query: "Dubrovnik, Croatia",
    accent: "from-orange-900/60 to-amber-900/40",
  },
  {
    slug: "lisbon",
    name: "Lisbon",
    country: "Portugal",
    region: "Europe",
    tagline: "Seven hills, melancholy fado, custard tarts and Atlantic light",
    vibe_score: { adventure: 5, relaxation: 7, culture: 8, food: 9 },
    best_season: "March–May / September–October",
    query: "Lisbon, Portugal",
    accent: "from-yellow-900/60 to-orange-900/40",
  },
  {
    slug: "paris",
    name: "Paris",
    country: "France",
    region: "Europe",
    tagline: "Limestone at golden hour, black tobacco, steak tartare, no apologies",
    vibe_score: { adventure: 5, relaxation: 7, culture: 10, food: 9 },
    best_season: "May–June / September–October",
    query: "Paris, France",
    accent: "from-slate-900/60 to-zinc-900/40",
  },
  {
    slug: "rome",
    name: "Rome",
    country: "Italy",
    region: "Europe",
    tagline: "3,000 years of history, every cobblestone a story, cacio e pepe",
    vibe_score: { adventure: 5, relaxation: 6, culture: 10, food: 10 },
    best_season: "April–June / September–October",
    query: "Rome, Italy",
    accent: "from-amber-900/60 to-yellow-900/40",
  },
  {
    slug: "barcelona",
    name: "Barcelona",
    country: "Spain",
    region: "Europe",
    tagline: "Gaudí's hallucinations, beach at noon, tapas until 2am",
    vibe_score: { adventure: 6, relaxation: 7, culture: 9, food: 9 },
    best_season: "May / September–October",
    query: "Barcelona, Spain",
    accent: "from-red-900/60 to-yellow-900/40",
  },
  {
    slug: "amsterdam",
    name: "Amsterdam",
    country: "Netherlands",
    region: "Europe",
    tagline: "90 islands, 1,500 bridges, Rembrandt and stroopwafels",
    vibe_score: { adventure: 5, relaxation: 7, culture: 9, food: 7 },
    best_season: "April–May (tulips) / June–August",
    query: "Amsterdam, Netherlands",
    accent: "from-blue-900/60 to-teal-900/40",
  },
  {
    slug: "reykjavik",
    name: "Reykjavik",
    country: "Iceland",
    region: "Europe",
    tagline: "Aurora borealis, geysers, midnight sun, hot spring lagoons",
    vibe_score: { adventure: 10, relaxation: 6, culture: 7, food: 6 },
    best_season: "June–August (midnight sun) / Sep–Mar (aurora)",
    query: "Reykjavik, Iceland",
    accent: "from-teal-900/70 to-green-900/50",
  },
  {
    slug: "istanbul",
    name: "Istanbul",
    country: "Turkey",
    region: "Middle East",
    tagline: "Bridging two continents, the Bosphorus at dusk, the Grand Bazaar",
    vibe_score: { adventure: 7, relaxation: 6, culture: 10, food: 9 },
    best_season: "April–May / September–October",
    query: "Istanbul, Turkey",
    accent: "from-rose-900/60 to-purple-900/40",
  },
  {
    slug: "petra",
    name: "Petra",
    country: "Jordan",
    region: "Middle East",
    tagline: "A rose-red city carved into rose-red cliffs, half as old as time",
    vibe_score: { adventure: 8, relaxation: 4, culture: 10, food: 6 },
    best_season: "March–May / September–November",
    query: "Petra, Jordan",
    accent: "from-red-900/70 to-amber-900/50",
  },
  {
    slug: "dubai",
    name: "Dubai",
    country: "UAE",
    region: "Middle East",
    tagline: "The future built in the desert, gold souks beside glass towers",
    vibe_score: { adventure: 7, relaxation: 8, culture: 7, food: 8 },
    best_season: "October–April",
    query: "Dubai, UAE",
    accent: "from-amber-900/60 to-yellow-900/40",
  },
  {
    slug: "buenos-aires",
    name: "Buenos Aires",
    country: "Argentina",
    region: "Americas",
    tagline: "Midnight tango, grass-fed steak, art deco everywhere you look",
    vibe_score: { adventure: 6, relaxation: 6, culture: 9, food: 9 },
    best_season: "September–November / March–May",
    query: "Buenos Aires, Argentina",
    accent: "from-blue-900/60 to-white/10",
  },
  {
    slug: "havana",
    name: "Havana",
    country: "Cuba",
    region: "Americas",
    tagline: "1950s Chevrolets, crumbling grandeur, rum in the afternoon heat",
    vibe_score: { adventure: 6, relaxation: 6, culture: 10, food: 7 },
    best_season: "November–April",
    query: "Havana, Cuba",
    accent: "from-cyan-900/60 to-blue-900/40",
  },
  {
    slug: "new-york",
    name: "New York",
    country: "USA",
    region: "Americas",
    tagline: "The city that never sleeps, five boroughs, infinite layers",
    vibe_score: { adventure: 7, relaxation: 4, culture: 9, food: 10 },
    best_season: "April–June / September–November",
    query: "New York City, USA",
    accent: "from-slate-900/70 to-blue-900/50",
  },
];

export const REGIONS: Region[] = ["Asia", "Europe", "Americas", "Africa", "Middle East", "Oceania"];

export function findDestinationMeta(query: string): DestinationMeta | null {
  const q = query.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim();
  return (
    DESTINATIONS.find((d) => {
      const terms = [d.slug, d.name, d.query, d.country]
        .map((t) => t.toLowerCase().replace(/[^a-z0-9\s]/g, ""));
      return terms.some((t) => t.includes(q) || q.includes(t.split(" ")[0]));
    }) ?? null
  );
}
