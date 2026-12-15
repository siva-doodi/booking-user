

import axiosInstance from "@/lib/axios";

// 1. Business details and services
export const getBusinessDetails = async (branchId, signal) => {
  const response = await axiosInstance.get("/customer/business-details", {
    params: { branch_id: branchId },
    signal,
  });

  return response.data.data;
};

// 2. Staff available for selected service
export const getServiceStaff = async (
  branchId,
  serviceId,
  signal
) => {
  const response = await axiosInstance.get("/customer/service-staff", {
    params: {
      branch_id: branchId,
      service_id: serviceId,
    },
    signal,
  });

  return response.data.data;
};

// 3. Provider available time slots
export const getProviderAvailableSlots = async (
  branchId,
  providerId,
  serviceId,
  appointmentDate,
  signal
) => {
  const response = await axiosInstance.get(
    "/customer/provider-available-slots",
    {
      params: {
        branch_id: branchId,
        provider_id: providerId,
        service_id: serviceId,
        appointment_date: appointmentDate,
      },
      signal,
    }
  );

  return response.data.data;
};
// 4. Create appointment booking
export const createBooking = async (bookingData, token) => {
  const response = await axiosInstance.post(
    "/customer/booking",
    bookingData,
    {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};


export const cancelCustomerBooking = async (
  appointmentId,
  reason,
  token
) => {
  const response = await axiosInstance.delete(
    `/customer/booking/${encodeURIComponent(appointmentId)}/cancel`,
    {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      data: {
        reason,
      },
    }
  );

  return response.data;
};

export const getCustomerProfile = async (token) => {
  const response = await axiosInstance.get("/customer/my-profile", {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};