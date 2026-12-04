import axiosInstance from "@/lib/axios";

export async function getHomeSummary() {
  try {
    const response = await axiosInstance.get(
      "/customer/home-summary/",
      {
        params: {
          latitude: "17.4430000",
          longitude: "78.4450000",
          radius_km: "2",
        },
      }
    );

    const result = response.data;

    if (!result?.success) {
      throw new Error(
        result?.message || "Failed to fetch home data"
      );
    }

    return {
      nearbyBusinesses: result.data?.nearby_businesses || [],
      trendingBusinesses: result.data?.trending_businesses || [],
    };
  } catch (error) {
    console.error(
      "Home summary API error:",
      error.response?.data || error.message
    );

    return {
      nearbyBusinesses: [],
      trendingBusinesses: [],
    };
  }
}