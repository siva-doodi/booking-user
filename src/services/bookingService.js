
import axiosInstance from "@/lib/axios";

export const getCustomerBookings = async ({
  bookingFilter = "upcoming",
  page = 1,
  pageSize = 20,
} = {}) => {
  const response = await axiosInstance.get("/customer/bookings", {
    params: {
      booking_filter: bookingFilter,
      page,
      page_size: pageSize,
    },
  });

  return {
    bookings: response.data?.data?.bookings || [],
    counts: response.data?.data?.counts || {
      upcoming: 0,
      completed: 0,
      cancelled: 0,
    },
    pagination: response.data?.data?.pagination || null,
  };
};
