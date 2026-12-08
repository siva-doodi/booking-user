
"use client";

import { useRef, useState } from "react";

// Summary row
function SummaryRow({ label, value, muted = false }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5 text-sm">
      <span className="shrink-0 text-slate-500">
        {label}
      </span>

      <span
        className={`text-right font-semibold ${
          muted
            ? "font-medium text-slate-400"
            : "text-slate-900"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

// Business image gallery
function Gallery({ images = [], name }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);

  const validImages = images.filter(Boolean);

  const show = (i) => {
    if (!ref.current) return;

    ref.current.scrollTo({
      left: i * ref.current.clientWidth,
      behavior: "smooth",
    });

    setIndex(i);
  };

  if (!validImages.length) {
    return (
      <div className="mt-3 flex aspect-[16/9] items-center justify-center rounded-md bg-slate-100 text-sm text-slate-400">
        No business images available
      </div>
    );
  }

  return (
    <div className="mt-3">
      <div
        ref={ref}
        onScroll={(e) => {
          const el = e.currentTarget;

          if (el.clientWidth) {
            setIndex(
              Math.round(el.scrollLeft / el.clientWidth)
            );
          }
        }}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {validImages.map((src, i) => (
          <img
            key={`${src}-${i}`}
            src={src}
            alt={`${name || "Business"} photo ${i + 1}`}
            loading="lazy"
            className="aspect-[16/9] w-full shrink-0 snap-center object-cover"
          />
        ))}
      </div>

      {validImages.length > 1 && (
        <div className="mt-2 flex justify-center gap-1.5">
          {validImages.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
              onClick={() => show(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index
                  ? "w-5 bg-[#134a8e]"
                  : "w-1.5 bg-slate-300"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Main booking summary
export default function BookingSummary({
  business,
  service,
  provider,
  date,
  slot,
  total = 0,
  money,
}) {
  const businessName =
    business?.name || "Business";

  const images = (business?.gallery || [])
    .map((image) =>
      typeof image === "string"
        ? image
        : image?.url || image?.image_url
    )
    .filter(Boolean);

  const serviceName =
    service?.name || "Not selected";

  const providerName =
    provider?.name || "Not selected";

  const duration = service?.duration;

  const formatMoney =
    money || ((value) => `₹${Number(value || 0).toLocaleString("en-IN")}`);

  return (
    <aside className="hidden rounded-md border border-[#DAE2EC] bg-white p-5 lg:sticky lg:top-6 lg:block">

      {/* Heading */}
      <h2 className="text-base font-bold text-slate-900">
        Booking summary
      </h2>

      <p className="text-[13px] text-slate-500">
        {businessName}
      </p>

      {/* Business gallery */}
      <Gallery
        images={images}
        name={businessName}
      />

      {/* Selected booking details */}
      <div className="mt-3 divide-y divide-slate-100 border-t border-slate-100">

        <SummaryRow
          label="Service"
          value={serviceName}
          muted={!service}
        />

        <SummaryRow
          label="Provider"
          value={providerName}
          muted={!provider}
        />

        <SummaryRow
          label="Date"
          value={date || "Not selected"}
          muted={!date}
        />

        <SummaryRow
          label="Time"
          value={slot || "Not selected"}
          muted={!slot}
        />

        <SummaryRow
          label="Duration"
          value={
            duration
              ? `${duration} min`
              : "-"
          }
          muted={!service}
        />

      </div>

      {/* Total */}
      <div className="mt-2 flex items-center justify-between border-t border-dashed border-slate-200 pt-4">
        <span className="text-sm font-semibold text-slate-700">
          Total
        </span>

        <span className="text-xl font-bold text-[#134a8e]">
          {formatMoney(total)}
        </span>
      </div>

      {/* Payment information */}
      <p className="mt-1 text-xs text-slate-500">
        Pay at the venue after your service.
      </p>

    </aside>
  );
}
