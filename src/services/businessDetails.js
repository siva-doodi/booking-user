import axiosInstance from "@/lib/axios";

const LATITUDE = 17.4430000;
const LONGITUDE = 78.4450000;
const RADIUS_KM = 2;

export async function getBusinessDetails(businessId) {
  const response = await axiosInstance.get(
    `/customer/business-details/${businessId}`,
    {
      params: {
        latitude: LATITUDE,
        longitude: LONGITUDE,
        radius_km: RADIUS_KM,
      },
    }
  );

  const result = response.data;

  if (!result.success) {
    throw new Error(
      result.message || "Unable to fetch business details"
    );
  }

  return result.data;
}