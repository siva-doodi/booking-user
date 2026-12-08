
"use client";

import { useRef, useState } from "react";

export function Svg({ children, className = "h-5 w-5", strokeWidth = 1.8 }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round"
      strokeLinejoin="round" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

export const CheckIcon = ({ className = "h-3.5 w-3.5" }) => (
  <Svg className={className} strokeWidth={3}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
);

export const ClockIcon = ({ className = "h-3.5 w-3.5" }) => (
  <Svg className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Svg>
);

export const ChevronLeft = ({ className = "h-4 w-4" }) => (
  <Svg className={className} strokeWidth={2}>
    <path d="m15 6-6 6 6 6" />
  </Svg>
);

export const UsersIcon = () => (
  <Svg className="h-5 w-5">
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M17 14a5 5 0 0 1 4.5 5" />
  </Svg>
);

export function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor"
      className="h-3.5 w-3.5 text-amber-500" aria-hidden="true">
      <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1 4.7 18l1.1-6L1.4 7.8l6-.8L10 1.5Z" />
    </svg>
  );
}

export function Photo({ src, alt = "", className = "", imgClassName = "" }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-[#e6edf9] to-[#cfdcf3] ${className}`}>
      {src && !failed && (
        <img src={src} alt={alt} loading="lazy"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`} />
      )}
    </div>
  );
}

export function Gallery({ images, name }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);

  const onScroll = () => {
    const el = ref.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  const show = (i) =>
    ref.current?.scrollTo({
      left: i * ref.current.clientWidth,
      behavior: "smooth",
    });

  return (
    <div className="mt-3">
      <div ref={ref} onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {images.map((src, i) => (
          <Photo key={src} src={src} alt={`${name} photo ${i + 1}`}
            className="aspect-[16/9] w-full shrink-0 snap-center" />
        ))}
      </div>

      <div className="mt-2 flex justify-center gap-1.5">
        {images.map((src, i) => (
          <button key={src} type="button"
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === index}
            onClick={() => show(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-5 bg-[#134a8e]" : "w-1.5 bg-slate-300 hover:bg-slate-400"
            }`} />
        ))}
      </div>
    </div>
  );
}

export function RadioDot({ selected }) {
  return (
    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-white transition ${
      selected ? "border-[#134a8e] bg-[#134a8e]" : "border-slate-300 bg-white"
    }`}>
      {selected && <CheckIcon className="h-3 w-3" />}
    </span>
  );
}

export function OptionCard({ selected, onClick, children }) {
  return (
    <button type="button" role="radio" aria-checked={selected}
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-md border p-3.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 sm:p-4 ${
        selected
          ? "border-[#134a8e] bg-[#f3f7fd] ring-1 ring-[#134a8e]"
          : "border-[#d5d5d5] bg-white hover:border-[#134a8e]/50"
      }`}>
      {children}
      <RadioDot selected={selected} />
    </button>
  );
}

export function Field({ label, error, optional, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center justify-between text-sm font-semibold text-slate-800">
        {label}
        {optional && <span className="text-xs font-normal text-slate-400">Optional</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-rose-600">{error}</span>}
    </label>
  );
}

export const inputClass = (error) =>
  `h-11 w-full rounded-md border bg-white px-3 text-base text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
    error
      ? "border-rose-400 focus:ring-rose-200"
      : "border-[#d5d5d5] focus:border-[#134a8e] focus:ring-[#134a8e]/30"
  }`;

export function SummaryRow({ label, value, muted }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className={`text-right font-semibold ${muted ? "font-medium text-slate-400" : "text-slate-900"}`}>
        {value}
      </span>
    </div>
  );
}
