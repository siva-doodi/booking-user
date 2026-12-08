
import axiosInstance from "@/lib/axios";

export async function getHomeSummary() {
  try {
    const response = await axiosInstance.get(
      "/customer/home-summary/",
      {
        params: {
          latitude: 17.443,
          longitude: 78.445,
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
      categories: result.data?.categories || [],
      nearbyBusinesses: result.data?.nearby_businesses || [],
      popularBusinesses: result.data?.popular_businesses || [],
    };
  } catch (error) {
    console.error(
      "Home summary API error:",
      error.response?.data || error.message
    );

    return {
      categories: [],
      nearbyBusinesses: [],
      popularBusinesses: [],
    };
  }
}
