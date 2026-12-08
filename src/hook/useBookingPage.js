
"use client";

import { useMemo, useState } from "react";
import useServiceStaff from "@/hook/useServiceStaff";
import useProviderSlots from "@/hook/useProviderSlots";
import { createBooking } from "@/services/businessDetails";
const getToday = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today;
};

const toISO = (date) => {
    if (!date) return null;

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

export const money = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN")}`;

export const formatTime = (time) => {
  if (!time) return "";

  // Handle API values that are objects
  if (typeof time === "object") {
    time = time.start_time || time.time || "";
  }

  const value = String(time).trim();

  // Already formatted: 11:00 AM
  const twelveHourMatch = value.match(
    /^(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)$/i
  );

  if (twelveHourMatch) {
    return `${twelveHourMatch[1]}:${twelveHourMatch[2]} ${twelveHourMatch[3].toUpperCase()}`;
  }

  // 24-hour format: 11:00 or 11:00:00
  const twentyFourHourMatch = value.match(
    /^(\d{1,2}):(\d{2})(?::\d{2})?$/
  );

  if (twentyFourHourMatch) {
    const hours = Number(twentyFourHourMatch[1]);
    const minutes = Number(twentyFourHourMatch[2]);

    if (hours > 23 || minutes > 59) return "";

    return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${
      hours >= 12 ? "PM" : "AM"
    }`;
  }

  return value;
};

export default function useBookingPage({
    branchId,
    initialData,
    onConfirmBooking,
}) {
    const [step, setStep] = useState(0);
    const [bookingResult, setBookingResult] = useState(null);
    const [service, setService] = useState(null);
    const [provider, setProvider] = useState(null);
    const [date, setDate] = useState(getToday);
    const [slot, setSlot] = useState(null);

    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        notes: "",
    });

    const [errors, setErrors] = useState({});
    const [bookingError, setBookingError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [pendingConfirmation, setPendingConfirmation] = useState(false);

    // Initial server data
    const business = initialData?.business || {};
    const services = initialData?.services || [];

    // Service staff API
    const {
        staff = [],
        loading: staffLoading,
        error: staffError,
    } = useServiceStaff(branchId, service?.service_id);

    // Available slots API
    const appointmentDate = toISO(date);

    const {
        slots = [],
        loading: slotsLoading,
        error: slotsError,
    } = useProviderSlots(
        branchId,
        provider?.id,
        service?.service_id,
        appointmentDate
    );

    // Selected service mapping
    const selectedService = useMemo(() => {
        if (!service) return null;

        return {
            ...service,
            id: service.service_id,
            name: service.service_name,
            price: Number(service.price || 0),
            duration: service.duration_minutes,
        };
    }, [service]);

    // Provider mapping
    const providers = useMemo(() => {
        return (Array.isArray(staff) ? staff : []).map((item) => ({
            ...item,
            id: item.staff_profile_id,
            name: item.staff_name,
            role: item.specialization,
            photo_url: item.photo_url,
            exp: item.experience_years
                ? `${item.experience_years} years`
                : "",
        }));
    }, [staff]);

    // Booking total
    const total = selectedService?.price || 0;

    // Date display
    const dateLong = date
        ? date.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        })
        : "";

    const dateShort = date
        ? date.toLocaleDateString("en-IN", {
            weekday: "short",
            day: "numeric",
            month: "short",
        })
        : "";

    // Customer form update
    const updateForm = (key, value) => {
        setForm((prev) => ({
            ...prev,
            [key]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [key]: "",
        }));
    };

    // Customer validation
    const validate = () => {
        const nextErrors = {};

        if (form.name.trim().length < 2) {
            nextErrors.name = "Enter your full name";
        }

        if (!/^[6-9]\d{9}$/.test(form.phone)) {
            nextErrors.phone = "Enter a valid 10-digit mobile number";
        }

        if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) {
            nextErrors.email = "Enter a valid email address";
        }

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    };

    // Step navigation
    const goTo = (index) => {
        setStep(index);

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const canContinue =
        step === 0
            ? !!service
            : step === 1
                ? !!provider && !staffLoading
                : step === 2
                    ? !!date && !!slot && !slotsLoading
                    : step === 3
                        ? true
                        : step === 4
                            ? true
                            : false;

    // Actual booking API callback
   


const submitBooking = async () => {
  const token = localStorage.getItem("access_token");

  if (!token) {
    setBookingError("Please log in to confirm your booking.");
    return;
  }

  const businessId =
    business?.business_id || initialData?.business_id;

  if (!businessId) {
    setBookingError("Business ID is missing. Please reload the page.");
    return;
  }

  if (!service?.service_id || !provider?.id || !slot || !appointmentDate) {
    setBookingError("Please select a service, provider, date and time slot.");
    return;
  }

  const payload = {
    business_id: businessId,
    branch_id: branchId,
    service_id: service.service_id,
    staff_id: provider.id,
    appointment_date: appointmentDate,
    slot_time: slot,
    full_name: form.name.trim(),
    mobile_number: form.phone.trim(),
    email: form.email.trim(),
    notes: form.notes.trim(),
  };

  setSubmitting(true);
  setBookingError("");
  setBookingResult(null);

  try {
    const response = await createBooking(payload, token);

    if (!response?.success) {
      throw new Error(response?.message || "Unable to create booking.");
    }

    setBookingResult(response.data);
    setPendingConfirmation(false);

    // Clear the saved booking draft after successful booking
    sessionStorage.removeItem(`booking-draft:${branchId}`);
  } catch (error) {
    setBookingError(
      error.response?.data?.detail ||
      error.response?.data?.message ||
      error.message ||
      "Unable to confirm your booking."
    );
  } finally {
    setSubmitting(false);
  }
};


    // Check login before submitting booking
    const handleConfirmBooking = async () => {
        if (submitting) return;

        const token = localStorage.getItem("access_token");

        if (!token) {
            setPendingConfirmation(true);
            setIsLoginOpen(true);
            return;
        }

        await submitBooking();
    };

    // Called after successful OTP login
    const handleLoginSuccess = async () => {
        setIsLoginOpen(false);

        if (pendingConfirmation) {
            await submitBooking();
        }
    };

    // Next step
    const next = async () => {
        if (submitting || !canContinue) return;

        if (step === 3 && !validate()) return;

        if (step === 4) {
            await handleConfirmBooking();
            return;
        }

        goTo(step + 1);
    };

    // Back step
    const back = () => {
        if (step > 0) {
            goTo(step - 1);
        }
    };

    // Service selection
    const selectService = (value) => {
        setService(value);
        setProvider(null);
        setSlot(null);
        setBookingError("");
    };

    // Provider selection
    const selectProvider = (value) => {
        setProvider(value);
        setSlot(null);
        setBookingError("");
    };

    // Date selection
    const selectDate = (value) => {
        setDate(value);
        setSlot(null);
    };

    // Login modal close
    const closeLogin = () => {
        setIsLoginOpen(false);
        setPendingConfirmation(false);
    };

    return {
        step,
        goTo,
        next,
        back,
        canContinue,

        business,
        services,
        service,
        selectedService,
        selectService,

        provider,
        providers,
        selectProvider,
        staffLoading,
        staffError,

        date,
        dateLong,
        dateShort,
        selectDate,
        appointmentDate,

        slot,
        setSlot,
        slots,
        slotsLoading,
        slotsError,

        form,
        errors,
        updateForm,

        total,
        bookingError,
        submitting,

        isLoginOpen,
        closeLogin,
        handleLoginSuccess,
        handleConfirmBooking,
        bookingResult,
        money,
        formatTime,
    };
}
