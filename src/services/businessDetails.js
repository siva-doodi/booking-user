import axiosInstance from "@/lib/axios";

export async function getBusinessDetails(branchId) {
  try {
    if (!branchId) {
      throw new Error("Branch ID is required");
    }

    const response = await axiosInstance.get(
      "/customer/business-details",
      {
        params: {
          branch_id: branchId,
        },
      }
    );

    const result = response.data;

    if (!result?.success) {
      throw new Error(
        result?.message || "Unable to fetch business details"
      );
    }

    return result.data;
  } catch (error) {
    console.error(
      "Business Details API Error:",
      error.response?.data || error.message
    );

    throw error;
  }
}