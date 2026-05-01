import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || "dummy-key",
});

export interface Experience {
  title: string;
  emoji: string;
  description: string;
  local_tip: string;
}

export interface Food {
  name: string;
  description: string;
  where_to_find: string;
}

export interface HiddenGem {
  name: string;
  story: string;
}

export interface Phrase {
  phrase: string;
  pronunciation: string;
  meaning: string;
}

export interface VibeScore {
  adventure: number;
  relaxation: number;
  culture: number;
  food: number;
}

export interface ExploreResponse {
  country_name: string;
  capital: string;
  best_season: string;
  top_5_experiences: Experience[];
  must_try_foods: Food[];
  hidden_gems: HiddenGem[];
  cultural_etiquette: string[];
  survival_phrases: Phrase[];
  vibe_score: VibeScore;
  one_paragraph_sensory_description: string;
}

const SYSTEM_PROMPT = `You are a world-class travel curator and cultural expert with deep knowledge of every destination on Earth. When given a destination, respond ONLY with a valid JSON object (no markdown, no backticks, no explanation) following this exact schema:

{
  "country_name": "string - full country or region name",
  "capital": "string - capital or main city",
  "best_season": "string - best time to visit with brief reason",
  "top_5_experiences": [
    {
      "title": "string - evocative experience name",
      "emoji": "string - single relevant emoji",
      "description": "string - 2-3 vivid sentences",
      "local_tip": "string - insider advice a tourist wouldn't know"
    }
  ],
  "must_try_foods": [
    {
      "name": "string - dish name in local language if applicable",
      "description": "string - sensory description of taste, texture, aroma",
      "where_to_find": "string - specific type of venue or neighborhood"
    }
  ],
  "hidden_gems": [
    {
      "name": "string - place or experience name",
      "story": "string - why it's special and how to find it"
    }
  ],
  "cultural_etiquette": ["string - specific do or don't with brief explanation"],
  "survival_phrases": [
    {
      "phrase": "string - phrase in local language",
      "pronunciation": "string - phonetic pronunciation",
      "meaning": "string - English meaning and when to use it"
    }
  ],
  "vibe_score": {
    "adventure": "number 0-10",
    "relaxation": "number 0-10",
    "culture": "number 0-10",
    "food": "number 0-10"
  },
  "one_paragraph_sensory_description": "string - evocative paragraph covering sights, smells, sounds, and feelings of being there"
}

Requirements:
- top_5_experiences must have exactly 5 items
- must_try_foods must have 4-6 items
- hidden_gems must have 2-3 items, always include at least one truly surprising and non-obvious gem
- cultural_etiquette must have 4-6 items
- survival_phrases must have 5-7 items
- vibe_score values are integers 0-10
- Be vivid, specific, and authentic. Include real local knowledge, avoid tourist clichés
- Respond ONLY with the JSON object, nothing else`;

export async function generateExperience(destination: string): Promise<ExploreResponse> {
  const message = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `Generate a virtual travel experience for: ${destination}`,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== "text") {
    throw new Error("Unexpected response type from Claude");
  }

  const text = content.text.trim();
  const parsed = JSON.parse(text) as ExploreResponse;
  return parsed;
}
