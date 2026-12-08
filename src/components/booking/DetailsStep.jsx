"use client";

import { Field, inputClass } from "./ui";

export function validateDetails(form) {
  const e = {};
  if (form.name.trim().length < 2) e.name = "Enter your full name";
  if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "Enter a valid 10-digit mobile number";
  if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address";
  return e;
}

export default function DetailsStep({ form, errors, onChange }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Field label="Full name" error={errors.name}>
          <input
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => onChange("name", e.target.value)}
            placeholder="Enter your full name"
            className={inputClass(errors.name)}
          />
        </Field>
      </div>

      <Field label="Mobile number" error={errors.phone}>
        <div className="flex">
          <span className="flex h-11 items-center rounded-l-md border border-r-0 border-[#d5d5d5] bg-slate-50 px-3 text-sm font-medium text-slate-600">
            +91
          </span>
          <input
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={10}
            value={form.phone}
            onChange={(e) => onChange("phone", e.target.value.replace(/\D/g, ""))}
            placeholder="10-digit number"
            className={`${inputClass(errors.phone)} rounded-l-none`}
          />
        </div>
      </Field>

      <Field label="Email" optional error={errors.email}>
        <input
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => onChange("email", e.target.value)}
          placeholder="you@example.com"
          className={inputClass(errors.email)}
        />
      </Field>

      <div className="sm:col-span-2">
        <Field label="Notes for the provider" optional>
          <textarea
            rows={3}
            value={form.notes}
            onChange={(e) => onChange("notes", e.target.value)}
            placeholder="Anything we should know?"
            className="w-full rounded-md border border-[#d5d5d5] bg-white px-3 py-2.5 text-base text-slate-800 placeholder:text-slate-400 focus:border-[#134a8e] focus:outline-none focus:ring-2 focus:ring-[#134a8e]/30"
          />
        </Field>
      </div>
    </div>
  );
}