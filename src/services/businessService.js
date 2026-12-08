
import axiosInstance from "@/lib/axios";

export async function getBusinesses({
  categoryName = "",
  search = "",
} = {}) {
  try {
    const params = {};

    if (categoryName) {
      params.category_name = categoryName;
    }

    if (search) {
      params.search = search;
    }

    const response = await axiosInstance.get(
      "/customer/businesses",
      { params }
    );

    const result = response.data;

    if (!result?.success) {
      throw new Error(
        result?.message || "Unable to fetch businesses"
      );
    }

    return {
      businesses: Array.isArray(result.data)
        ? result.data
        : result.data?.data || [],
    };
  } catch (error) {
    console.error(
      "Get businesses error:",
      error.response?.data || error.message
    );

    return {
      businesses: [],
    };
  }
}

// beauty-parlour -> Beauty Parlour
export function getCategoryNameFromSlug(slug = "") {
  return decodeURIComponent(slug)
    .split("-")
    .filter(Boolean)
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
}
