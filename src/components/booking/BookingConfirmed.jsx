
"use client";

import Link from "next/link";
import { CheckIcon } from "./icons";
import { Photo, SummaryRow } from "./ui";
import { fmt12, money } from "./utils";

export default function BookingConfirmed({
  business,
  service,
  provider,
  dateLong,
  slot,
  email,
  bookingId,
  customer,
}) {
  const customerName = customer?.full_name || "";
  const customerEmail = customer?.email || email || "";
  const customerPhone = customer?.mobile_number || "";

  return (
    <main className="w-full bg-[#f6f8fc] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto w-full max-w-xl rounded-md border border-[#DAE2EC] bg-white p-6 text-center sm:p-8">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckIcon className="h-8 w-8" />
        </span>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
          Booking confirmed
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          We have sent the details to your mobile number
          {customerEmail ? " and email" : ""}.
        </p>

        <p className="mx-auto mt-5 w-fit rounded-md border border-dashed border-[#134a8e]/50 bg-[#f3f7fd] px-4 py-1.5 text-sm text-slate-600">
          Booking ID{" "}
          <span className="font-bold tracking-wider text-[#134a8e]">
            {bookingId}
          </span>
        </p>

        <div className="mt-6 flex items-center gap-3 rounded-md bg-[#f3f7fd] p-3 text-left">
          <Photo
            src={service.image}
            alt={service.name}
            className="h-14 w-14 shrink-0 rounded-md"
          />

          <div className="min-w-0">
            <p className="truncate font-bold text-slate-900">
              {service.name}
            </p>
            <p className="truncate text-[13px] text-slate-500">
              {business.name}
            </p>
          </div>
        </div>

        {/* Customer Details */}
        <div className="mt-4 rounded-md border border-[#DAE2EC] px-4 text-left">
          <h2 className="border-b border-slate-100 py-3 text-sm font-bold text-slate-900">
            Customer Details
          </h2>

          {customerName && (
            <SummaryRow label="Name" value={customerName} />
          )}

          {customerEmail && (
            <SummaryRow label="Email" value={customerEmail} />
          )}

          {customerPhone && (
            <SummaryRow label="Phone" value={customerPhone} />
          )}
        </div>

        {/* Appointment Details */}
        <div className="mt-3 divide-y divide-slate-100 rounded-md border border-[#DAE2EC] px-4 text-left">
          <SummaryRow label="Business" value={business.name} />
          <SummaryRow label="Service" value={service.name} />
          <SummaryRow label="Provider" value={provider.name} />
          <SummaryRow label="Date" value={dateLong} />
          <SummaryRow label="Time" value={fmt12(slot)} />
          <SummaryRow label="Pay at venue" value={money(service.price)} />
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/bookings"
            className="flex h-11 items-center justify-center rounded-md bg-[#134a8e] px-6 text-sm font-semibold text-white transition hover:bg-[#0f3b72]"
          >
            View my bookings
          </Link>

          <Link
            href="/"
            className="flex h-11 items-center justify-center rounded-md border border-[#134a8e] px-6 text-sm font-semibold text-[#134a8e] transition hover:bg-[#e8eef9]"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
