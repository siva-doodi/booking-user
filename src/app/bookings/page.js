"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

/* ---------------------------------- Data ---------------------------------- */

// Sample data. Replace with the user's bookings from your API.
// status: "upcoming" | "completed" | "cancelled"
const initialBookings = [
  {
    id: "BK482915",
    business: "Glow & Co. Salon",
    area: "Banjara Hills, Hyderabad",
    service: "Haircut",
    provider: "Ravi Kumar",
    date: "2026-12-05",
    time: "16:30",
    price: 299,
    status: "upcoming",
  },
  {
    id: "BK390274",
    business: "Apollo Spectra Hospital",
    area: "Jubilee Hills, Hyderabad",
    service: "General consultation",
    provider: "Dr. Meera Reddy",
    date: "2026-12-09",
    time: "10:00",
    price: 500,
    status: "upcoming",
  },
  {
    id: "BK275518",
    business: "ShineStop Car Care",
    area: "Gachibowli, Hyderabad",
    service: "Full car wash",
    provider: "Any available",
    date: "2026-11-24",
    time: "11:30",
    price: 349,
    status: "completed",
    rating: 5,
  },
  {
    id: "BK268840",
    business: "Fit Factory Gym",
    area: "Kondapur, Hyderabad",
    service: "Personal training",
    provider: "Anil Reddy",
    date: "2026-11-15",
    time: "07:00",
    price: 999,
    status: "completed",
  },
  {
    id: "BK241106",
    business: "Dr. Arjun Rao Dental",
    area: "Ameerpet, Hyderabad",
    service: "Teeth cleaning",
    provider: "Dr. Arjun Rao",
    date: "2026-11-02",
    time: "17:00",
    price: 350,
    status: "cancelled",
  },
];

const tabs = [
  { key: "upcoming", label: "Upcoming" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
];

const statusStyle = {
  upcoming: { label: "Confirmed", chip: "bg-[#e8eef9] text-[#134a8e]", tile: "bg-[#e8eef9] text-[#134a8e]", dot: "bg-[#134a8e]" },
  completed: { label: "Completed", chip: "bg-emerald-50 text-emerald-700", tile: "bg-slate-100 text-slate-600", dot: "bg-emerald-500" },
  cancelled: { label: "Cancelled", chip: "bg-rose-50 text-rose-600", tile: "bg-rose-50 text-rose-500", dot: "bg-rose-500" },
};

const cancelReasons = [
  "Change of plans",
  "Booked by mistake",
  "Found a better option",
  "Provider unavailable",
  "Other",
];

/* --------------------------------- Helpers -------------------------------- */

const money = (n) => `₹${n.toLocaleString("en-IN")}`;
const pad = (n) => String(n).padStart(2, "0");

const fmt12 = (t) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${pad(m)} ${h >= 12 ? "PM" : "AM"}`;
};

const parse = (iso) => new Date(`${iso}T00:00:00`);
const part = (iso, opts) => parse(iso).toLocaleDateString("en-IN", opts);

/* ---------------------------------- Icons --------------------------------- */

function Svg({ children, className = "h-4 w-4", strokeWidth = 1.8 }) {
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

const ClockIcon = () => (
  <Svg>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Svg>
);

const PinIcon = () => (
  <Svg>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Svg>
);

const UserIcon = () => (
  <Svg>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </Svg>
);

const CalendarIcon = ({ className = "h-10 w-10" }) => (
  <Svg className={className} strokeWidth={1.5}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </Svg>
);

function Star({ filled, className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 1.8l2.5 5.3 5.8.8-4.2 4.1 1 5.8L10 15l-5.1 2.8 1-5.8L1.700 7.900l5.800-.8L10 1.800Z" />
    </svg>
  );
}

/* ------------------------------- Rating stars ------------------------------ */

function RateStars({ value, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[13px] font-medium text-slate-600">
        {value ? "Your rating" : "Rate your visit"}
      </span>
      <div className="flex" role="radiogroup" aria-label="Rate your visit">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            onClick={() => onChange(n)}
            className={`rounded p-0.5 transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 ${
              n <= (value || 0) ? "text-amber-500" : "text-slate-300 hover:text-amber-400"
            }`}
          >
            <Star filled={n <= (value || 0)} />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------- Booking card ------------------------------ */

const outlineBtn =
  "flex h-9 flex-1 items-center justify-center rounded-md border px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 sm:flex-none";

function BookingCard({ b, onCancel, onRate }) {
  const s = statusStyle[b.status];

  return (
    <article className="flex flex-col rounded-md border border-[#DAE2EC] bg-white transition hover:shadow-[0_12px_28px_-16px_rgba(19,74,142,0.35)]">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-2.5">
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${s.chip}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
          {s.label}
        </span>
        <span className="text-xs text-slate-500">
          ID <span className="font-semibold tracking-wide text-slate-700">{b.id}</span>
        </span>
      </div>

      {/* Body */}
      <div className="flex gap-4 p-4">
        <div className={`flex h-[72px] w-16 shrink-0 flex-col items-center justify-center rounded-md ${s.tile}`}>
          <span className="text-[11px] font-semibold uppercase tracking-wide opacity-80">
            {part(b.date, { weekday: "short" })}
          </span>
          <span className="text-2xl font-bold leading-none">{parse(b.date).getDate()}</span>
          <span className="mt-0.5 text-[11px] font-medium opacity-80">{part(b.date, { month: "short" })}</span>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-bold text-slate-900">{b.business}</h3>
          <p className="mt-0.5 line-clamp-1 text-sm text-slate-600">{b.service}</p>

          <ul className="mt-2 space-y-1 text-[13px] text-slate-500">
            <li className="flex items-center gap-1.5">
              <ClockIcon />
              <span>
                {part(b.date, { month: "short", day: "numeric", year: "numeric" })}, {fmt12(b.time)}
              </span>
            </li>
            <li className="flex items-center gap-1.5">
              <UserIcon />
              <span className="truncate">{b.provider}</span>
            </li>
            <li className="flex items-center gap-1.5">
              <PinIcon />
              <span className="truncate">{b.area}</span>
            </li>
          </ul>

          <p className="mt-2.5 text-sm text-slate-500">
            {b.status === "upcoming" ? "Pay at venue " : "Amount "}
            <span className="font-bold text-slate-900">{money(b.price)}</span>
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-4 py-3">
        {b.status === "upcoming" && (
          <div className="flex w-full gap-2 sm:w-auto">
            <Link
              href={`/booking?reschedule=${b.id}`}
              className={`${outlineBtn} border-[#134a8e] text-[#134a8e] hover:bg-[#e8eef9]`}
            >
              Reschedule
            </Link>
            <button
              type="button"
              onClick={() => onCancel(b.id)}
              className={`${outlineBtn} border-rose-200 text-rose-600 hover:bg-rose-50`}
            >
              Cancel
            </button>
          </div>
        )}

        {b.status === "completed" && (
          <>
            <RateStars value={b.rating} onChange={(n) => onRate(b.id, n)} />
            <Link
              href="/booking"
              className="flex h-9 w-full items-center justify-center rounded-md bg-[#134a8e] px-5 text-sm font-semibold text-white transition hover:bg-[#0f3b72] sm:w-auto"
            >
              Book again
            </Link>
          </>
        )}

        {b.status === "cancelled" && (
          <>
            <p className="text-[13px] text-slate-500">This booking was cancelled.</p>
            <Link
              href="/booking"
              className="flex h-9 w-full items-center justify-center rounded-md bg-[#134a8e] px-5 text-sm font-semibold text-white transition hover:bg-[#0f3b72] sm:w-auto"
            >
              Book again
            </Link>
          </>
        )}
      </div>
    </article>
  );
}

/* ---------------------------------- Page ---------------------------------- */

export default function BookingsPage() {
  const [bookings, setBookings] = useState(initialBookings);
  const [tab, setTab] = useState("upcoming");
  const [cancelId, setCancelId] = useState(null);
  const [reason, setReason] = useState("");
  const [toast, setToast] = useState("");

  const counts = useMemo(
    () => ({
      upcoming: bookings.filter((b) => b.status === "upcoming").length,
      completed: bookings.filter((b) => b.status === "completed").length,
      cancelled: bookings.filter((b) => b.status === "cancelled").length,
    }),
    [bookings]
  );

  const list = useMemo(() => {
    const items = bookings.filter((b) => b.status === tab);
    // Upcoming: soonest first. Others: most recent first.
    return items.sort((a, b) =>
      tab === "upcoming"
        ? `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)
        : `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`)
    );
  }, [bookings, tab]);

  const cancelTarget = bookings.find((b) => b.id === cancelId);

  const closeModal = () => {
    setCancelId(null);
    setReason("");
  };

  const confirmCancel = () => {
    // TODO: call your cancel API here with cancelId and reason
    setBookings((all) => all.map((b) => (b.id === cancelId ? { ...b, status: "cancelled" } : b)));
    closeModal();
    setToast("Booking cancelled");
  };

  const rate = (id, n) => {
    // TODO: save rating through your API
    setBookings((all) => all.map((b) => (b.id === id ? { ...b, rating: n } : b)));
    setToast("Thanks for your rating");
  };

  useEffect(() => {
    if (!cancelId) return;
    const onKey = (e) => e.key === "Escape" && closeModal();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cancelId]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const emptyText = {
    upcoming: ["No upcoming bookings", "When you book a service, it will show up here."],
    completed: ["No completed bookings yet", "Your past appointments will appear here."],
    cancelled: ["No cancelled bookings", "Nothing here. That is a good thing."],
  }[tab];

  return (
    <main className="w-full bg-[#f6f8fc] pb-12">
      <div className="mx-auto w-full max-w-[1628px] px-4 pt-5 sm:px-6 sm:pt-8 lg:px-20">
        {/* Heading */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">My bookings</h1>
            <p className="mt-1 text-sm text-slate-500">Manage your appointments in one place.</p>
          </div>
          <Link
            href="/"
            className="hidden h-10 shrink-0 items-center rounded-md bg-[#134a8e] px-5 text-sm font-semibold text-white transition hover:bg-[#0f3b72] sm:flex"
          >
            Book a service
          </Link>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Booking status"
          className="mt-5 grid grid-cols-3 gap-1 rounded-md border border-[#DAE2EC] bg-white p-1 sm:inline-grid sm:min-w-[440px]"
        >
          {tabs.map((t) => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.key)}
                className={`flex h-10 items-center justify-center gap-1.5 rounded-[5px] px-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 ${
                  active ? "bg-[#134a8e] text-white" : "text-slate-600 hover:bg-[#f3f7fd]"
                }`}
              >
                {t.label}
                <span
                  className={`min-w-5 rounded-full px-1.5 text-[11px] font-bold leading-5 ${
                    active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {counts[t.key]}
                </span>
              </button>
            );
          })}
        </div>

        {/* List */}
        <div role="tabpanel" className="mt-5">
          {list.length > 0 ? (
            <div className="grid gap-4 lg:grid-cols-2">
              {list.map((b) => (
                <BookingCard key={b.id} b={b} onCancel={setCancelId} onRate={rate} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-md border border-dashed border-[#c9d6ea] bg-white px-6 py-14 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-md bg-[#e8eef9] text-[#134a8e]">
                <CalendarIcon />
              </span>
              <h2 className="mt-4 text-lg font-bold text-slate-900">{emptyText[0]}</h2>
              <p className="mt-1 text-sm text-slate-500">{emptyText[1]}</p>
              <Link
                href="/"
                className="mt-5 flex h-10 items-center rounded-md bg-[#134a8e] px-6 text-sm font-semibold text-white transition hover:bg-[#0f3b72]"
              >
                Book a service
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Cancel dialog */}
      {cancelTarget && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-4 sm:items-center"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-md bg-white p-5 shadow-xl sm:p-6"
          >
            <h2 id="cancel-title" className="text-lg font-bold text-slate-900">
              Cancel this booking?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {cancelTarget.service} at {cancelTarget.business} on{" "}
              {part(cancelTarget.date, { weekday: "short", day: "numeric", month: "short" })},{" "}
              {fmt12(cancelTarget.time)}.
            </p>

            <label className="mt-4 block">
              <span className="mb-1.5 flex items-center justify-between text-sm font-semibold text-slate-800">
                Reason
                <span className="text-xs font-normal text-slate-400">Optional</span>
              </span>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="h-11 w-full rounded-md border border-[#d5d5d5] bg-white px-3 text-base text-slate-800 focus:border-[#134a8e] focus:outline-none focus:ring-2 focus:ring-[#134a8e]/30"
              >
                <option value="">Select a reason</option>
                {cancelReasons.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>

            <p className="mt-3 rounded-md bg-[#f3f7fd] px-3 py-2.5 text-[13px] text-slate-600">
              Nothing was paid online, so there is nothing to refund.
            </p>

            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeModal}
                className="h-11 rounded-md border border-[#d5d5d5] px-5 text-sm font-semibold text-slate-700 transition hover:border-[#134a8e] hover:text-[#134a8e]"
              >
                Keep booking
              </button>
              <button
                type="button"
                onClick={confirmCancel}
                className="h-11 rounded-md bg-rose-600 px-5 text-sm font-semibold text-white transition hover:bg-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2"
              >
                Yes, cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </main>
  );
}