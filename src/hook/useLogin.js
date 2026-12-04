"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  requestLoginOtp,
  verifyLoginOtp,
} from "@/services/authService";

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

const EMPTY_OTP = Array(OTP_LENGTH).fill("");

export default function useLogin({ open, onClose, onSuccess }) {
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(EMPTY_OTP);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const phoneRef = useRef(null);
  const otpRefs = useRef([]);

  const resetLogin = useCallback(() => {
    setStep("phone");
    setPhone("");
    setOtp(EMPTY_OTP);
    setError("");
    setLoading(false);
    setSeconds(0);
  }, []);

  // Reset when modal closes
  useEffect(() => {
    if (!open) {
      resetLogin();
    }
  }, [open, resetLogin]);

  // Lock body scroll and close with Escape
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  // Focus input when modal step changes
  useEffect(() => {
    if (!open) return;

    const timer = setTimeout(() => {
      if (step === "phone") {
        phoneRef.current?.focus();
      } else {
        otpRefs.current[0]?.focus();
      }
    }, 60);

    return () => clearTimeout(timer);
  }, [open, step]);

  // OTP resend countdown
  useEffect(() => {
    if (!open || step !== "otp" || seconds <= 0) return;

    const timer = setTimeout(() => {
      setSeconds((current) => current - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [open, step, seconds]);

  // Phone input
  const handlePhoneChange = (value) => {
    setPhone(value.replace(/\D/g, "").slice(0, 10));
    setError("");
  };

  // Request OTP
  const sendOtp = async (event) => {
    event?.preventDefault();

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await requestLoginOtp(phone);

      setOtp([...EMPTY_OTP]);
      setSeconds(RESEND_SECONDS);
      setStep("otp");
    } catch (error) {
      setError(error.message || "Could not send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Fill OTP from pasted text
  const fillOtp = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, OTP_LENGTH);
    const nextOtp = [...EMPTY_OTP];

    digits.split("").forEach((digit, index) => {
      nextOtp[index] = digit;
    });

    setOtp(nextOtp);
    setError("");

    const nextIndex = Math.min(digits.length, OTP_LENGTH - 1);
    otpRefs.current[nextIndex]?.focus();
  };

  // Individual OTP input
  const handleOtpChange = (index, value) => {
    const digits = value.replace(/\D/g, "");

    if (digits.length > 1) {
      fillOtp(digits);
      return;
    }

    const digit = digits.slice(-1);

    setOtp((current) =>
      current.map((item, currentIndex) =>
        currentIndex === index ? digit : item
      )
    );

    setError("");

    if (digit && index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  // OTP keyboard navigation
  const handleOtpKeyDown = (index, event) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();

      setOtp((current) =>
        current.map((item, currentIndex) =>
          currentIndex === index - 1 ? "" : item
        )
      );
    }

    if (event.key === "ArrowLeft" && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  // OTP paste
  const handleOtpPaste = (event) => {
    event.preventDefault();
    fillOtp(event.clipboardData.getData("text"));
  };

  // Verify OTP
  const submitOtp = async (event) => {
    event.preventDefault();

    const code = otp.join("");

    if (code.length !== OTP_LENGTH) {
      setError(`Enter the ${OTP_LENGTH}-digit OTP.`);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await verifyLoginOtp(phone, code);

      if (!result.access_token || !result.refresh_token) {
        throw new Error("Login succeeded but authentication tokens were not returned.");
      }

      // Store authentication data in browser localStorage
      localStorage.setItem("access_token", result.access_token);
      localStorage.setItem("refresh_token", result.refresh_token);

      if (result.user) {
        localStorage.setItem("user", JSON.stringify(result.user));
      }

      onSuccess?.(result);
      onClose?.();
    } catch (error) {
      setError(error.message || "Incorrect OTP. Please try again.");
      setOtp([...EMPTY_OTP]);
      otpRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const resendOtp = async () => {
    if (seconds > 0 || loading) return;

    setLoading(true);
    setError("");

    try {
      await requestLoginOtp(phone);

      setOtp([...EMPTY_OTP]);
      setSeconds(RESEND_SECONDS);
      otpRefs.current[0]?.focus();
    } catch (error) {
      setError(error.message || "Could not resend OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Change phone number
  const changeNumber = () => {
    setStep("phone");
    setOtp([...EMPTY_OTP]);
    setError("");
    setSeconds(0);
  };

  return {
    step,
    phone,
    otp,
    error,
    loading,
    seconds,
    phoneRef,
    otpRefs,
    otpLength: OTP_LENGTH,
    handlePhoneChange,
    sendOtp,
    handleOtpChange,
    handleOtpKeyDown,
    handleOtpPaste,
    submitOtp,
    resendOtp,
    changeNumber,
  };
}