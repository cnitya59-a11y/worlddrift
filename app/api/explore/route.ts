import { NextRequest, NextResponse } from "next/server";
import { generateExperience } from "@/lib/claude";
import { STATIC_EXPLORE_DATA } from "@/lib/destinations-static";

const addPhoto = (data: object, slug: string) => ({
  ...data,
  photo: {
    url: `https://picsum.photos/seed/${slug}/1600/900`,
    alt: slug,
    credit: "Unsplash via Picsum",
    creditUrl: "https://picsum.photos",
  },
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const raw: string = (body.query ?? body.destination ?? "").trim();
    const query = raw.toLowerCase();
    const cityOnly = query.split(",")[0].trim();
    const slugified = cityOnly.replace(/\s+/g, "-");

    if (STATIC_EXPLORE_DATA[query])
      return NextResponse.json(addPhoto(STATIC_EXPLORE_DATA[query], query));

    if (STATIC_EXPLORE_DATA[cityOnly])
      return NextResponse.json(addPhoto(STATIC_EXPLORE_DATA[cityOnly], cityOnly));

    if (STATIC_EXPLORE_DATA[slugified])
      return NextResponse.json(addPhoto(STATIC_EXPLORE_DATA[slugified], slugified));

    const countryMatch = Object.entries(STATIC_EXPLORE_DATA).find(
      ([, d]) => d.country_name.toLowerCase() === query
    );
    if (countryMatch)
      return NextResponse.json(addPhoto(countryMatch[1], countryMatch[0]));

    const partialMatch = Object.entries(STATIC_EXPLORE_DATA).find(
      ([key]) => query.includes(key) || key.includes(cityOnly)
    );
    if (partialMatch)
      return NextResponse.json(addPhoto(partialMatch[1], partialMatch[0]));

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "No static data found and no ANTHROPIC_API_KEY set." },
        { status: 400 }
      );
    }

    const result = await generateExperience(raw);
    return NextResponse.json(result);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[/api/explore] Error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}