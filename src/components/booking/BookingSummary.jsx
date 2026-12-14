"use client";

import { CheckIcon } from "../booking/BookingUI";

export default function BookingSummary({
  business,
  service,
  provider,
  date,
  slot,
  total = 0,
  money,
  onRemoveService,
  onRemoveProvider,
  onRemoveDate,
  onRemoveSlot,
  step = 0,
  totalSteps = 5,
}) {
  const formatMoney =
    money || ((value) => `₹${Number(value || 0).toLocaleString("en-IN")}`);

  const progress = ((step + 1) / totalSteps) * 100;

  const providerName =
    provider?.provider_name || provider?.name || provider?.staff_name;

  const serviceName = service?.service_name || service?.name;

  const duration = service?.duration_minutes ?? service?.duration;

  const rows = [
    { label: "Service", value: serviceName, onRemove: onRemoveService },
    { label: "Provider", value: providerName, onRemove: onRemoveProvider },
    { label: "Date", value: date, onRemove: onRemoveDate },
    { label: "Time", value: slot, onRemove: onRemoveSlot },
    { label: "Duration", value: duration ? `${duration} min` : null },
  ];

  return (
    <aside className="hidden min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24 lg:block xl:col-start-3 xl:row-start-2">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-slate-900">Booking summary</h2>
          <p className="mt-0.5 truncate text-xs text-slate-500">
            {business?.name || "Business"}
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-[#f3f7fd] px-2.5 py-1 text-[11px] font-semibold text-[#134a8e]">
          Step {step + 1} of {totalSteps}
        </span>
      </div>

      {/* Progress */}
      <div className="mt-4 h-1 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-[#134a8e] transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Selections */}
      <dl className="mt-5 divide-y divide-slate-100 text-sm">
        {rows.map(({ label, value, onRemove }) => (
          <div key={label} className="flex items-center justify-between gap-3 py-2.5">
            <dt className="text-slate-500">{label}</dt>
            <dd className="flex min-w-0 items-center gap-2">
              {value ? (
                <>
                  <span className="truncate font-medium text-slate-900">{value}</span>
                  {onRemove && (
                    <button
                      type="button"
                      onClick={onRemove}
                      aria-label={`Remove ${label}`}
                      className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                      ✕
                    </button>
                  )}
                </>
              ) : (
                <span className="text-slate-300">—</span>
              )}
            </dd>
          </div>
        ))}
      </dl>

      {/* Price */}
      <div className="mt-2 space-y-2 border-t border-slate-100 pt-4 text-sm">
        <div className="flex justify-between">
          <span className="text-slate-500">Service amount</span>
          <span className="font-medium text-slate-800">{formatMoney(total)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Booking fee</span>
          <span className="font-medium text-emerald-600">Free</span>
        </div>
      </div>

      {/* Total */}
      <div className="mt-4 flex items-center justify-between rounded-xl bg-[#f3f7fd] px-4 py-3.5">
        <span className="text-sm font-medium text-slate-600">Total payable</span>
        <span className="text-xl font-bold tracking-tight text-[#134a8e]">
          {formatMoney(total)}
        </span>
      </div>

      {/* Note */}
      <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
        <CheckIcon className="h-3.5 w-3.5 text-emerald-600" />
        Pay at the venue. No advance payment needed.
      </p>
    </aside>
  );
}