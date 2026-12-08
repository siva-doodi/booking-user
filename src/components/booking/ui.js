"use client";

import { useState } from "react";
import { CheckIcon } from "./icons";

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
      className={`flex w-full items-center gap-3 rounded-md border p-3.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 sm:p-4 ${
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
    error ? "border-rose-400 focus:ring-rose-200" : "border-[#d5d5d5] focus:border-[#134a8e] focus:ring-[#134a8e]/30"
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