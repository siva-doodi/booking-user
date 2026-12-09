"use client";

import { ChevronLeft } from "./icons";

export function BackButton({ onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer flex h-11 items-center justify-center gap-1 rounded-md border border-[#d5d5d5] bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-[#134a8e] hover:text-[#134a8e] ${className}`}
    >
      <ChevronLeft /> Back
    </button>
  );
}

export function ContinueButton({ onClick, disabled, label, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={` cursor-pointer h-11 whitespace-nowrap rounded-md bg-[#134a8e] px-6 text-sm font-semibold text-white transition hover:bg-[#0f3b72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 focus-visible:ring-offset-2 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:active:scale-100 ${className}`}
    >
      {label}
    </button>
  );
}