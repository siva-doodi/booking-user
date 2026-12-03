const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://eunoiait.com";

export async function getBusinesses({
  categoryName = "",
  search = "",
  page = 1,
  pageSize = 30,
} = {}) {
  try {
    const params = new URLSearchParams();

    if (categoryName) {
      params.set("category_name", categoryName);
    }

    if (search) {
      params.set("search", search);
    }

    params.set("page", String(page));
    params.set("page_size", String(pageSize));

    const response = await fetch(
      `${API_BASE_URL}/customer/businesses?${params.toString()}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error(`Businesses API failed: ${response.status}`);
    }

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || "Unable to fetch businesses");
    }

    return {
      businesses: result.data?.businesses || [],
      pagination: result.data?.pagination || null,
    };
  } catch (error) {
    console.error("Get businesses error:", error);

    return {
      businesses: [],
      pagination: null,
    };
  }
}

// Convert URL slug into the category name expected by the API.
// Example: beauty-parlour -> Beauty Parlour
export function getCategoryNameFromSlug(slug = "") {
  return decodeURIComponent(slug)
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}