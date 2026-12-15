
"use client";

import Link from "next/link";
import { useEffect } from "react";

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
      aria-hidden="true"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-3 last:border-0">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="max-w-[65%] break-words text-right text-sm font-semibold text-slate-900">
        {value || "Not available"}
      </span>
    </div>
  );
}

export default function BookingReceipt({
  open,
  onClose,
  result,
  money,
  businessName,
}) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (!open || !result) return null;

  const bookingId =
    result.appointment_number ||
    result.booking_id ||
    result.id ||
    "Confirmed";

  const serviceName = result.service_name || "Appointment";
  const providerName =
    result.staff_name ||
    result.provider_name ||
    "Any available";

  const appointmentDate =
    result.appointment_date ||
    result.date ||
    "Not available";

  const appointmentTime =
    result.slot_time ||
    result.appointment_time ||
    "Not available";

  const amount =
    result.total_amount ?? result.amount ?? 0;

  const formattedAmount =
    typeof money === "function"
      ? money(amount)
      : `₹${amount}`;

  return (
    <section className="fixed inset-x-0 bottom-0 top-16 z-40 flex min-h-0 items-start justify-center overflow-y-auto bg-[#f6f8fc] px-4 py-8 sm:items-center sm:py-10">

      {/* Confirmation Card */}
      <div className="my-auto w-full max-w-[525px] rounded-md border border-[#dfe3e8] bg-white px-5 py-7 shadow-sm sm:px-7 sm:py-8">

        {/* Success Header */}
        <div className="text-center">

          <div className="mx-auto flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#d1fae5] text-[#059669]">
            <CheckIcon />
          </div>

          <h2 className="mt-4 text-xl font-bold tracking-tight text-slate-900">
            Booking confirmed
          </h2>

          <p className="mt-1.5 text-sm leading-5 text-slate-500">
            We have sent the details to your mobile number and email.
          </p>

          {/* Booking ID */}
          <div className="mt-5 inline-flex items-center gap-1.5 rounded-md border border-dashed border-slate-400 bg-[#f8fafc] px-3 py-2">
            <span className="text-xs text-slate-600">
              Booking ID
            </span>

            <span className="text-sm font-bold text-[#134a8e]">
              {bookingId}
            </span>
          </div>
        </div>

        {/* Business and Service */}
        <div className="mt-6 rounded-md bg-[#f2f5fb] px-3 py-3.5">
          <h3 className="text-sm font-bold text-slate-900">
            {serviceName}
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            {businessName || result.business_name || result.branch_name || "Business"}
          </p>
        </div>

        {/* Booking Information */}
        <div className="mt-3 rounded-md border border-slate-200 px-3.5 py-1">

          <Row
            label="Business"
            value={
              businessName ||
              result.business_name ||
              result.branch_name
            }
          />

          <Row
            label="Service"
            value={serviceName}
          />

          <Row
            label="Provider"
            value={providerName}
          />

          <Row
            label="Date"
            value={appointmentDate}
          />

          <Row
            label="Time"
            value={appointmentTime}
          />

          <Row
            label="Pay at venue"
            value={formattedAmount}
          />

        </div>

        {/* Action Buttons */}
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">

          <Link
            href="/bookings"
            className="inline-flex h-10 items-center justify-center rounded-md bg-[#134a8e] px-5 text-sm font-semibold text-white transition hover:bg-[#103b73]"
          >
            View my bookings
          </Link>

          <Link
            href="/"
            onClick={onClose}
            className="inline-flex h-10 items-center justify-center rounded-md border border-[#134a8e] bg-white px-5 text-sm font-semibold text-[#134a8e] transition hover:bg-[#f0f4fa]"
          >
            Back to home
          </Link>

        </div>
      </div>
    </section>
  );
}
