import axiosInstance from "@/lib/axios";

const AUTH_BASE_URL = "/api/v1/auth/login";

async function authRequest(endpoint, payload) {
  try {
    const response = await axiosInstance.post(
      `${AUTH_BASE_URL}/${endpoint}`,
      payload
    );

    const result = response.data;

    if (!result.success) {
      const validationMessage = Array.isArray(result.detail)
        ? result.detail
            .map((item) => item.msg)
            .filter(Boolean)
            .join(", ")
        : result.detail;

      throw new Error(
        validationMessage ||
          result.message ||
          "Something went wrong. Please try again."
      );
    }

    return result;
  } catch (error) {
    if (error.response) {
      const result = error.response.data;

      const validationMessage = Array.isArray(result.detail)
        ? result.detail
            .map((item) => item.msg)
            .filter(Boolean)
            .join(", ")
        : result.detail;

      throw new Error(
        validationMessage ||
          result.message ||
          "Something went wrong. Please try again."
      );
    }

    throw new Error(
      error.message || "Something went wrong. Please try again."
    );
  }
}

export async function requestLoginOtp(identifier) {
  return authRequest("request-otp", {
    identifier,
    role: "customer",
  });
}

export async function verifyLoginOtp(identifier, otp) {
  return authRequest("verify-otp", {
    identifier,
    role: "customer",
    otp,
  });
}