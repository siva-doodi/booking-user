"use client";

import { useState } from "react";

export function Svg({ children, className = "h-5 w-5", strokeWidth = 1.8 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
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

export const ChevronRight = ({ className = "h-4 w-4" }) => (
  <Svg className={className} strokeWidth={2}>
    <path d="m9 6 6 6-6 6" />
  </Svg>
);

export const CloseIcon = ({ className = "h-5 w-5" }) => (
  <Svg className={className} strokeWidth={2}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
);

export function StarIcon({ className = "h-3.5 w-3.5 text-amber-500" }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1 4.7 18l1.1-6L1.4 7.8l6-.8L10 1.5Z" />
    </svg>
  );
}

export function RadioDot({ selected }) {
  return (
    <span
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-white transition ${
        selected ? "border-[#134a8e] bg-[#134a8e]" : "border-slate-300 bg-white"
      }`}
    >
      {selected && <CheckIcon className="h-3 w-3" />}
    </span>
  );
}

export function OptionCard({ selected, onClick, children }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={`group flex w-full cursor-pointer items-center gap-3 rounded-lg border p-3 text-left shadow-[0_2px_8px_-6px_rgba(15,35,75,0.25)] transition duration-200 hover:-translate-y-[1px] hover:shadow-[0_8px_18px_-12px_rgba(15,35,75,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 sm:gap-4 sm:p-3.5 ${
        selected
          ? "border-[#134a8e] bg-[#f3f7fd] ring-1 ring-[#134a8e]"
          : "border-[#d5d5d5] bg-white hover:border-[#134a8e]/50"
      }`}
    >
      {children}
      <RadioDot selected={selected} />
    </button>
  );
}

export function Photo({ src, alt = "", className = "", imgClassName = "" }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-[#e6edf9] to-[#cfdcf3] ${className}`}>
      {src && !failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}