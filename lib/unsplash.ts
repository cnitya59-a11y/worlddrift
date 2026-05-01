export interface UnsplashPhoto {
  url: string;
  alt: string;
  credit: string;
  creditUrl: string;
}

export async function getDestinationPhoto(destination: string): Promise<UnsplashPhoto> {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;

  if (!accessKey) {
    return getFallbackPhoto(destination);
  }

  try {
    const query = encodeURIComponent(`${destination} landscape travel`);
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${query}&per_page=1&orientation=landscape`,
      {
        headers: { Authorization: `Client-ID ${accessKey}` },
        next: { revalidate: 86400 },
      }
    );

    if (!res.ok) return getFallbackPhoto(destination);

    const data = await res.json();
    const photo = data.results?.[0];
    if (!photo) return getFallbackPhoto(destination);

    return {
      url: photo.urls.regular,
      alt: photo.alt_description || `${destination} landscape`,
      credit: photo.user.name,
      creditUrl: photo.user.links.html,
    };
  } catch {
    return getFallbackPhoto(destination);
  }
}

function getFallbackPhoto(destination: string): UnsplashPhoto {
  const encoded = encodeURIComponent(destination);
  return {
    url: `https://placehold.co/1600x900/0a0f1e/e8d5b0?text=${encoded}`,
    alt: destination,
    credit: "WorldDrift",
    creditUrl: "#",
  };
}
