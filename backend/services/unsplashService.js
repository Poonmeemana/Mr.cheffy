// Finds a food photo on Unsplash. Never throws: falls back to a default photo
// so a missing image never breaks recipe generation.

const UNSPLASH_API_URL = "https://api.unsplash.com/search/photos";

const FALLBACK_IMAGE = {
  url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
  credit: null,
};

async function fetchFoodImage(query) {
  if (!process.env.UNSPLASH_ACCESS_KEY) {
    return FALLBACK_IMAGE;
  }

  try {
    const params = new URLSearchParams({
      query: `${query} food dish`,
      per_page: "1",
      orientation: "landscape",
    });

    const response = await fetch(`${UNSPLASH_API_URL}?${params}`, {
      headers: { Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}` },
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("Unsplash request failed:", response.status);
      return FALLBACK_IMAGE;
    }

    const data = await response.json();
    const photo = data.results?.[0];

    if (!photo?.urls?.regular) return FALLBACK_IMAGE;

    // Unsplash asks apps to credit the photographer.
    return {
      url: photo.urls.regular,
      credit: {
        name: photo.user?.name || "Unsplash",
        link: `${photo.user?.links?.html || "https://unsplash.com"}?utm_source=mr_cheffy&utm_medium=referral`,
      },
    };
  } catch (error) {
    console.error("Unsplash request failed:", error.name);
    return FALLBACK_IMAGE;
  }
}

module.exports = { fetchFoodImage };
