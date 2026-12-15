
"use client";

function Field({ label, error, optional = false, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center justify-between text-sm font-semibold text-slate-800">
        {label}

        {optional && (
          <span className="text-xs font-normal text-slate-400">
            Optional
          </span>
        )}
      </span>

      {children}

      {error && (
        <span className="mt-1 block text-xs font-medium text-rose-600">
          {error}
        </span>
      )}
    </label>
  );
}

export default function OurDetails({ form, errors = {}, onChange }) {
  const inputClass = (error) =>
    `h-11 w-full rounded-md border bg-white px-3 text-base text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition ${
      error
        ? "border-rose-400 focus:ring-rose-200"
        : "border-[#d5d5d5] focus:border-[#134a8e] focus:ring-[#134a8e]/30"
    }`;

  return (
    <div className="grid gap-4 sm:grid-cols-2">

      {/* Full Name */}
      <div className="sm:col-span-2">
        <Field label="Full name" error={errors.name}>
          <input
            type="text"
            name="name"
            autoComplete="name"
            value={form.name || ""}
            onChange={(e) => onChange("name", e.target.value)}
            placeholder="Enter your full name"
            className={inputClass(errors.name)}
          />
        </Field>
      </div>

      {/* Mobile Number */}
      <Field label="Mobile number" error={errors.phone}>
        <div className="flex">
          <span className="flex h-11 items-center rounded-l-md border border-r-0 border-[#d5d5d5] bg-slate-50 px-3 text-sm font-medium text-slate-600">
            +91
          </span>

          <input
            type="tel"
            name="phone"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={10}
            value={form.phone || ""}
            onChange={(e) => {
              const phone = e.target.value
                .replace(/\D/g, "")
                .slice(0, 10);

              onChange("phone", phone);
            }}
            placeholder="Enter 10-digit mobile number"
            className={`${inputClass(errors.phone)} rounded-l-none`}
          />
        </div>
      </Field>

      {/* Email */}
      <Field label="Email" optional error={errors.email}>
        <input
          type="email"
          name="email"
          autoComplete="email"
          value={form.email || ""}
          onChange={(e) => onChange("email", e.target.value)}
          placeholder="you@example.com"
          className={inputClass(errors.email)}
        />
      </Field>

      {/* Notes */}
      <div className="sm:col-span-2">
        <Field label="Notes for the provider" optional>
          <textarea
            name="notes"
            rows={3}
            value={form.notes || ""}
            onChange={(e) => onChange("notes", e.target.value)}
            placeholder="Anything we should know?"
            className="w-full rounded-md border border-[#d5d5d5] bg-white px-3 py-2.5 text-base text-slate-800 placeholder:text-slate-400 focus:border-[#134a8e] focus:outline-none focus:ring-2 focus:ring-[#134a8e]/30"
          />
        </Field>
      </div>

    </div>
  );
}
