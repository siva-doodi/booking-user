"use client";

import { ClockIcon } from "../booking/BookingUI";

export default function Service({ services = [], selected, onSelect }) {
  if (!services.length) {
    return (
      <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
        No services available.
      </p>
    );
  }

  return (
    <div role="radiogroup" aria-label="Service" className="grid gap-3 md:grid-cols-2">
      {services.map((service) => {
        const isSelected = selected?.service_id === service.service_id;

        return (
          <button
            key={service.service_id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onSelect(service)}
            className={`flex w-full flex-col rounded-xl border p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
              isSelected
                ? "border-blue-700 bg-blue-50 ring-1 ring-blue-700"
                : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <p className="text-[15px] font-semibold leading-snug text-slate-900">
              {service.service_name}
            </p>

            <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-slate-500">
              {service.description || "Professional service"}
            </p>

            <div className="mt-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                <ClockIcon /> {service.duration_minutes} min
              </span>
              <span
                className={`text-lg font-bold ${
                  isSelected ? "text-blue-800" : "text-slate-900"
                }`}
              >
                ₹{Number(service.price || 0).toLocaleString("en-IN")}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}