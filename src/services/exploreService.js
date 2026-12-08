
import axiosInstance from "@/lib/axios";

export async function getExploreBusinesses({
  type = "nearby",
  latitude = 17.443,
  longitude = 78.445,
} = {}) {
  try {
    const response = await axiosInstance.get("/customer/", {
      params: {
        latitude,
        longitude,
        type,
      },
    });

    const result = response.data;

    if (!result?.success) {
      throw new Error(
        result?.message || "Unable to fetch businesses"
      );
    }

    return Array.isArray(result.data)
      ? result.data
      : result.data?.data || [];
  } catch (error) {
    console.error(
      "Explore businesses API error:",
      error.response?.data || error.message
    );

    return [];
  }
}
