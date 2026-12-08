
"use client";

export default function Service({ services = [], selected, onSelect }) {
  if (!services.length) {
    return (
      <p className="rounded-md bg-slate-50 p-4 text-sm text-slate-500">
        No services available.
      </p>
    );
  }

  return (
    <div role="radiogroup" aria-label="Service" className="space-y-3">
      {services.map((service) => {
        const active = selected?.service_id === service.service_id;

        return (
          <button
            key={service.service_id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onSelect(service)}
            className={`flex w-full items-center gap-3 rounded-md border p-4 text-left transition ${
              active
                ? "border-[#134a8e] bg-[#f3f7fd] ring-1 ring-[#134a8e]"
                : "border-[#d5d5d5] bg-white hover:border-[#134a8e]"
            }`}
          >
            <div className="min-w-0 flex-1">
              <p className="font-bold text-slate-900">
                {service.service_name}
              </p>

              <p className="mt-0.5 text-[13px] text-slate-500">
                {service.description}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                ◷ {service.duration_minutes} min
              </p>
            </div>

            <span className="text-base font-bold">
              ₹{Number(service.price).toLocaleString("en-IN")}
            </span>

            <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
              active
                ? "border-[#134a8e] bg-[#134a8e] text-white"
                : "border-slate-300"
            }`}>
              {active && "✓"}
            </span>
          </button>
        );
      })}
    </div>
  );
}
