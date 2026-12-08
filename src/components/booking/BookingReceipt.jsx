"use client";

import Link from "next/link";
import { useEffect } from "react";

function Row({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 py-1">
      <span className="text-slate-500">{label}</span>
      <span className="text-right font-semibold text-slate-900">{value}</span>
    </div>
  );
}

// Torn zigzag edge at the bottom of the receipt
function TornEdge() {
  return (
    <svg
      className="block w-full"
      height="10"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id="receipt-teeth"
          width="12"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <polygon points="0,0 12,0 6,10" fill="#ffffff" />
        </pattern>
      </defs>
      <rect width="100%" height="10" fill="url(#receipt-teeth)" />
    </svg>
  );
}

export default function BookingReceipt({ open, onClose, result, money }) {
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open || !result) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Booking receipt"
    >
      <div
        className="my-auto w-full max-w-sm drop-shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Receipt body */}
        <div className="bg-white px-6 pb-5 pt-6 font-mono text-[13px]">
          {/* Header */}
          <div className="text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-2xl font-bold text-emerald-600">
              ✓
            </span>
            <h3 className="mt-3 text-base font-bold uppercase tracking-widest text-[#134a8e]">
              Booking Confirmed
            </h3>
            <p className="mt-1 text-[11px] text-slate-500">
              Show this token at the venue
            </p>
          </div>

          {/* Token number */}
          <div className="mt-4 overflow-hidden rounded-md border-2 border-dashed border-[#134a8e]/40 bg-[#f6f8fc] py-3 text-center">
            <p className="text-[10px] uppercase tracking-widest text-slate-500">
              Token No.
            </p>
            <p className="mt-0.5 max-w-full break-all px-2 text-sm font-bold tracking-normal text-[#134a8e] sm:text-base">
              {result.appointment_number}
            </p>
          </div>

          <div className="my-4 border-t border-dashed border-slate-300" />

          {/* Details */}
          <div>
            <Row label="Service" value={result.service_name} />
            <Row label="Provider" value={result.staff_name} />
            <Row label="Date" value={result.appointment_date} />
            <Row label="Time" value={result.slot_time} />
          </div>

          <div className="my-4 border-t border-dashed border-slate-300" />

          {/* Total */}
          <div className="flex items-center justify-between text-base font-bold text-slate-900">
            <span className="uppercase tracking-wider">Total</span>
            <span className="text-[#134a8e]">
              {money(result.total_amount)}
            </span>
          </div>

          <div className="my-4 border-t border-dashed border-slate-300" />

          <p className="text-center text-[11px] text-slate-400">
            Thank you for booking with us!
          </p>
        </div>

        {/* Torn bottom edge */}
        <TornEdge />
      </div>
    </div>
  );
}