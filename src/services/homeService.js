
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://eunoiait.com";

export async function getHomeSummary() {
  try {
    const params = new URLSearchParams({
      latitude: "17.4430000",
      longitude: "78.4450000",
      radius_km: "2",
    });

    const response = await fetch(
      `${API_BASE_URL}/customer/home-summary/?${params.toString()}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error(
        `Home API failed with status: ${response.status}`
      );
    }

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || "Failed to fetch home data");
    }

    return {
      nearbyBusinesses: result.data?.nearby_businesses || [],
      trendingBusinesses: result.data?.trending_businesses || [],
    };
  } catch (error) {
    console.error("Home summary API error:", error);

    return {
      nearbyBusinesses: [],
      trendingBusinesses: [],
    };
  }
}
